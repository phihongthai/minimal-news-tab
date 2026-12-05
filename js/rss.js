/**
 * RSS / Atom Feed Fetcher, Parser & Optional Permission Helpers
 */

import { cleanText, sanitizeHttpUrl } from './utils.js';

export async function hasAllRssPermissions() {
  if (typeof chrome === 'undefined' || !chrome.permissions) return true;
  return new Promise((resolve) => {
    chrome.permissions.contains({ origins: ['*://*/*'] }, (granted) => {
      resolve(Boolean(granted));
    });
  });
}

export async function requestAllRssPermissions() {
  if (typeof chrome === 'undefined' || !chrome.permissions) return true;
  return new Promise((resolve) => {
    chrome.permissions.request({ origins: ['*://*/*'] }, (granted) => {
      resolve(Boolean(granted));
    });
  });
}

export async function requestOriginPermission(rawUrl) {
  if (typeof chrome === 'undefined' || !chrome.permissions) return true;
  const safeUrl = sanitizeHttpUrl(rawUrl);
  if (!safeUrl) return false;
  try {
    const { origin } = new URL(safeUrl);
    const pattern = `${origin}/*`;
    const already = await new Promise((resolve) =>
      chrome.permissions.contains({ origins: [pattern] }, (ok) => resolve(Boolean(ok)))
    );
    if (already) return true;
    return await new Promise((resolve) =>
      chrome.permissions.request({ origins: [pattern] }, (ok) => resolve(Boolean(ok)))
    );
  } catch {
    return false;
  }
}

export async function fetchSingleFeed(feed) {
  const safeFeedUrl = sanitizeHttpUrl(feed.url);
  if (!safeFeedUrl) {
    return { items: [], ok: false, error: 'Invalid URL' };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);

  try {
    const res = await fetch(safeFeedUrl, {
      signal: controller.signal,
      headers: {
        Accept: 'application/rss+xml, application/atom+xml, text/xml, application/xml'
      }
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      return { items: [], ok: false, error: `HTTP ${res.status}` };
    }

    const text = await res.text();
    const doc = new DOMParser().parseFromString(text, 'text/xml');

    if (doc.querySelector('parsererror')) {
      return { items: [], ok: false, error: 'XML Parser Error' };
    }

    const isAtom = doc.querySelector('feed') !== null;
    const rawItems = isAtom
      ? Array.from(doc.querySelectorAll('entry')).slice(0, 20)
      : Array.from(doc.querySelectorAll('item')).slice(0, 20);

    const items = rawItems
      .map((el, idx) => {
        const title = cleanText(el.querySelector('title')?.textContent);
        let link = '';
        let dateStr = '';
        let commentsUrl = '';

        if (isAtom) {
          const linkNode = el.querySelector('link[rel="alternate"]') || el.querySelector('link');
          link = linkNode ? (linkNode.getAttribute('href') || linkNode.textContent.trim()) : '';
          dateStr = el.querySelector('published')?.textContent || el.querySelector('updated')?.textContent;
        } else {
          link = el.querySelector('link')?.textContent?.trim() || '';
          dateStr = el.querySelector('pubDate')?.textContent || el.querySelector('dc\\:date')?.textContent;
          commentsUrl = el.querySelector('comments')?.textContent?.trim() || '';
        }

        const safeLink = sanitizeHttpUrl(link);
        if (!safeLink) return null;

        let timestamp = Date.parse(dateStr);
        if (isNaN(timestamp)) timestamp = Date.now() - idx * 60000;

        const rawSnippet =
          el.querySelector('encoded')?.textContent ||
          el.querySelector('description')?.textContent ||
          el.querySelector('summary')?.textContent ||
          '';
        let snippet = cleanText(rawSnippet);
        if (snippet.length > 250) snippet = snippet.slice(0, 245) + '...';

        let imageUrl = '';
        const mediaContent =
          el.getElementsByTagNameNS('http://search.yahoo.com/mrss/', 'content')[0] ||
          el.querySelector('content[url], media\\:content');
        if (mediaContent?.getAttribute('url')) {
          imageUrl = mediaContent.getAttribute('url');
        }

        if (!imageUrl) {
          const mediaThumb =
            el.getElementsByTagNameNS('http://search.yahoo.com/mrss/', 'thumbnail')[0] ||
            el.querySelector('thumbnail[url], media\\:thumbnail');
          if (mediaThumb?.getAttribute('url')) {
            imageUrl = mediaThumb.getAttribute('url');
          }
        }

        if (!imageUrl) {
          const enc = el.querySelector('enclosure');
          if (enc) {
            const encUrl = enc.getAttribute('url') || '';
            const encType = enc.getAttribute('type') || '';
            if (encType.startsWith('image/') || /\.(jpe?g|png|webp|gif)/i.test(encUrl)) {
              imageUrl = encUrl;
            }
          }
        }

        if (!imageUrl && rawSnippet) {
          const imgMatch =
            rawSnippet.match(/<img[^>]+src=["'](https?:\/\/[^"']+\.(?:png|jpe?g|webp|gif)[^"']*)["']/i) ||
            rawSnippet.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i);
          if (imgMatch && imgMatch[1] && !imgMatch[1].includes('1x1') && !imgMatch[1].includes('feedburner')) {
            imageUrl = imgMatch[1];
          }
        }

        return {
          id: `${feed.id}_${timestamp}_${idx}`,
          feedId: feed.id,
          feedName: feed.name,
          badge: feed.badge,
          category: feed.category,
          title: title || 'Untitled',
          link: safeLink,
          commentsUrl: sanitizeHttpUrl(commentsUrl),
          snippet: snippet || '',
          imageUrl: sanitizeHttpUrl(imageUrl),
          timestamp
        };
      })
      .filter(Boolean);

    return { items, ok: true, error: '' };
  } catch (err) {
    clearTimeout(timeoutId);
    const msg = err?.name === 'AbortError' ? 'Timeout' : (err?.message || 'Network error');
    return { items: [], ok: false, error: msg };
  }
}

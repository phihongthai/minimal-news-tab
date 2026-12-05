/**
 * Security, Sanitization, Formatting, and URL Utilities
 */

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

/**
 * Escapes untrusted text before inserting into HTML template strings.
 */
export function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, ch => HTML_ESCAPE_MAP[ch]);
}

/**
 * Allows only http: and https: URLs; returns '' for javascript:, data:, etc.
 */
export function sanitizeHttpUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch {
    return '';
  }
  return '';
}

/**
 * Strips HTML tags safely using DOMParser (does not execute inline handlers or load subresources).
 */
export function cleanText(raw) {
  if (!raw) return '';
  try {
    const doc = new DOMParser().parseFromString(String(raw), 'text/html');
    return (doc.body?.textContent || '').replace(/\s+/g, ' ').trim();
  } catch {
    return String(raw).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }
}

/**
 * Formats a relative timestamp in EN or VI.
 */
export function timeAgo(timestamp, lang = 'en') {
  if (!timestamp || isNaN(timestamp)) return '';
  const diffSec = Math.floor((Date.now() - timestamp) / 1000);
  if (diffSec < 60) return lang === 'vi' ? 'vừa xong' : 'just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}h`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 30) return `${diffDay}d`;
  return `${Math.floor(diffDay / 30)}mo`;
}

/**
 * Normalizes Substack profile/publication URLs to their RSS /feed endpoint.
 */
export function normalizeFeedUrl(inputUrl) {
  const url = (inputUrl || '').trim();
  try {
    const parsed = new URL(url);
    if (parsed.hostname.endsWith('substack.com')) {
      if (parsed.pathname.startsWith('/@')) {
        const username = parsed.pathname.replace(/^\/@/, '').split('/')[0];
        return `https://${username}.substack.com/feed`;
      }
      if (!parsed.pathname.endsWith('/feed')) {
        parsed.pathname = parsed.pathname.replace(/\/+$/, '') + '/feed';
        return parsed.toString();
      }
    }
  } catch {
    // Keep raw URL if invalid; caller validates with sanitizeHttpUrl
  }
  return url;
}

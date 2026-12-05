/**
 * Minimal News Tab - Editorial High-Craft Engine
 */

const DEFAULT_FEEDS = [
  // 1. Substack Cá Nhân Của Bạn (Trích xuất từ lịch sử đọc thực tế)
  {
    id: 'econominh',
    category: 'Substack & Analysis',
    name: 'Jogging Minh (Econominh)',
    badge: 'MINH',
    url: 'https://econominh.substack.com/feed',
    enabled: true
  },
  {
    id: 'sonykieu',
    category: 'Substack & Analysis',
    name: 'Sony Kieu',
    badge: 'SONY',
    url: 'https://sonykieu.substack.com/feed',
    enabled: true
  },
  {
    id: 'ascension',
    category: 'Substack & Analysis',
    name: 'Ascension Investment',
    badge: 'ASC',
    url: 'https://ascensioninvesment.substack.com/feed',
    enabled: true
  },
  {
    id: 'vnhacker',
    category: 'Substack & Analysis',
    name: 'thaidn | VNHacker',
    badge: 'VNACK',
    url: 'https://vnhacker.substack.com/feed',
    enabled: true
  },
  {
    id: 'hoikydautu',
    category: 'Substack & Analysis',
    name: 'Hồi ký đầu tư',
    badge: 'HKDT',
    url: 'https://hoikydautu.substack.com/feed',
    enabled: true
  },
  {
    id: 'hungdev',
    category: 'Substack & Analysis',
    name: 'hung.dev Tiếng Việt',
    badge: 'HUNG',
    url: 'https://hungdevvn.substack.com/feed',
    enabled: true
  },
  {
    id: 'ruben',
    category: 'Substack & Analysis',
    name: 'Ruben Hassid (How to AI)',
    badge: 'RUBEN',
    url: 'https://ruben.substack.com/feed',
    enabled: true
  },
  {
    id: 'truongdacnguyen',
    category: 'Substack & Analysis',
    name: 'Trương Đắc Nguyên',
    badge: 'TDN',
    url: 'https://truongdacnguyen.substack.com/feed',
    enabled: true
  },
  {
    id: 'viettalk',
    category: 'Substack & Analysis',
    name: 'r/VietTalk',
    badge: 'VTALK',
    url: 'https://viettalk.substack.com/feed',
    enabled: true
  },
  {
    id: 'tonyvux',
    category: 'Substack & Analysis',
    name: 'Nhật ký CFO (Tony Vu)',
    badge: 'CFO',
    url: 'https://tonyvux.substack.com/feed',
    enabled: true
  },
  {
    id: 'bachhoavienvong',
    category: 'Substack & Analysis',
    name: 'Bách Hóa Viển Vông',
    badge: 'BHVV',
    url: 'https://bachhoavienvong.substack.com/feed',
    enabled: true
  },
  {
    id: 'vonhaicac',
    category: 'Substack & Analysis',
    name: 'Vô Nhai Các',
    badge: 'VNAC',
    url: 'https://vonhaicac.substack.com/feed',
    enabled: true
  },
  {
    id: 'dangphu',
    category: 'Substack & Analysis',
    name: 'Ví của bạn hôm nay (Đặng Phú)',
    badge: 'PHU',
    url: 'https://dangphu.substack.com/feed',
    enabled: true
  },
  {
    id: 'anhmle',
    category: 'Substack & Analysis',
    name: 'Anh Le, PhD',
    badge: 'LE',
    url: 'https://anhmle.substack.com/feed',
    enabled: true
  },

  // 2. Kiếm Tiền Online, Solopreneur & Indie Hacking
  {
    id: 'tonydinh',
    category: 'Kiếm tiền & Solopreneur',
    name: 'Tony Dinh (Indie Dev $50k/mo)',
    badge: 'TONY',
    url: 'https://news.tonydinh.com/feed',
    enabled: true
  },
  {
    id: 'linhphan',
    category: 'Kiếm tiền & Solopreneur',
    name: 'Linh Phan (Solo Expert Biz)',
    badge: 'SOLO',
    url: 'https://linhphan.substack.com/feed',
    enabled: true
  },
  {
    id: 'nichepursuits',
    category: 'Kiếm tiền & Solopreneur',
    name: 'Niche Pursuits (MMO & Affiliate)',
    badge: 'MMO',
    url: 'https://www.nichepursuits.com/feed/',
    enabled: true
  },
  {
    id: 'levelsio',
    category: 'Kiếm tiền & Solopreneur',
    name: 'Pieter Levels (Levels.io Solo)',
    badge: 'NOMAD',
    url: 'https://levels.io/rss/',
    enabled: true
  },

  {
    id: 'pragmatic',
    category: 'Substack & Analysis',
    name: 'Pragmatic Engineer',
    badge: 'PRAG',
    url: 'https://newsletter.pragmaticengineer.com/feed',
    enabled: true
  },
  {
    id: 'bytebytego',
    category: 'Substack & Analysis',
    name: 'ByteByteGo',
    badge: 'BBGO',
    url: 'https://blog.bytebytego.com/feed',
    enabled: true
  },
  {
    id: 'cloudflare',
    category: 'Substack & Analysis',
    name: 'Cloudflare Blog',
    badge: 'CF',
    url: 'https://blog.cloudflare.com/rss/',
    enabled: true
  },

  // 2b. AI Agents, Math/Visuals & First-Principles Analysis
  {
    id: 'simonwillison',
    category: 'Engineering & Craft',
    name: 'Simon Willison',
    badge: 'SIMON',
    url: 'https://simonwillison.net/atom/entries/',
    enabled: true
  },
  {
    id: 'latentspace',
    category: 'Substack & Analysis',
    name: 'Latent Space',
    badge: 'LATENT',
    url: 'https://www.latent.space/feed',
    enabled: true
  },
  {
    id: 'oneusefulthing',
    category: 'Substack & Analysis',
    name: 'One Useful Thing',
    badge: 'MOLLICK',
    url: 'https://www.oneusefulthing.org/feed',
    enabled: true
  },
  {
    id: 'quantamagazine',
    category: 'Engineering & Craft',
    name: 'Quanta Magazine',
    badge: 'QUANTA',
    url: 'https://www.quantamagazine.org/feed/',
    enabled: true
  },
  {
    id: 'flowingdata',
    category: 'Engineering & Craft',
    name: 'FlowingData',
    badge: 'DATA',
    url: 'https://flowingdata.com/feed',
    enabled: true
  },
  {
    id: 'ciechanowski',
    category: 'Engineering & Craft',
    name: 'Bartosz Ciechanowski',
    badge: 'BART',
    url: 'https://ciechanow.ski/atom.xml',
    enabled: true
  },
  {
    id: 'creatorscience',
    category: 'Kiếm tiền & Solopreneur',
    name: 'Creator Science',
    badge: 'CREATOR',
    url: 'https://creatorscience.com/feed/',
    enabled: true
  },
  {
    id: 'damodaran',
    category: 'Substack & Analysis',
    name: 'Aswath Damodaran',
    badge: 'VALU',
    url: 'https://aswathdamodaran.blogspot.com/feeds/posts/default',
    enabled: true
  },
  {
    id: 'astralcodexten',
    category: 'Substack & Analysis',
    name: 'Astral Codex Ten',
    badge: 'ACX',
    url: 'https://astralcodexten.substack.com/feed',
    enabled: true
  },

  // 2. Systems & Security
  {
    id: 'hn',
    category: 'Systems & Security',
    name: 'Hacker News',
    badge: 'HN',
    url: 'https://news.ycombinator.com/rss',
    enabled: true
  },
  {
    id: 'ars',
    category: 'Systems & Security',
    name: 'Ars Technica',
    badge: 'ARS',
    url: 'https://feeds.arstechnica.com/arstechnica/index',
    enabled: true
  },
  {
    id: 'reg',
    category: 'Systems & Security',
    name: 'The Register',
    badge: 'REG',
    url: 'https://www.theregister.com/headlines.atom',
    enabled: true
  },
  {
    id: 'krebs',
    category: 'Systems & Security',
    name: 'Krebs on Security',
    badge: 'KREBS',
    url: 'https://krebsonsecurity.com/feed/',
    enabled: true
  },
  {
    id: 'danluu',
    category: 'Systems & Security',
    name: 'Dan Luu',
    badge: 'DAN',
    url: 'https://danluu.com/atom.xml',
    enabled: true
  },
  {
    id: 'mitchellh',
    category: 'Systems & Security',
    name: 'Mitchell Hashimoto',
    badge: 'MITCH',
    url: 'https://mitchellh.com/feed.xml',
    enabled: true
  },
  {
    id: '404media',
    category: 'Systems & Security',
    name: '404 Media',
    badge: '404',
    url: 'https://www.404media.co/rss/',
    enabled: true
  },

  // 3. Markets & Macro
  {
    id: 'mw',
    category: 'Markets & Macro',
    name: 'MarketWatch',
    badge: 'MW',
    url: 'https://feeds.content.dowjones.io/public/rss/mw_realtimeheadlines',
    enabled: true
  },
  {
    id: 'wsj',
    category: 'Markets & Macro',
    name: 'WSJ World',
    badge: 'WSJ',
    url: 'https://feeds.a.dj.com/rss/RSSWorldNews.xml',
    enabled: true
  }
];

const CATEGORY_COLORS = {
  'Substack & Analysis': { badgeClass: 'source-tag-amber' },
  'Systems & Security': { badgeClass: 'source-tag-blue' },
  'Markets & Macro': { badgeClass: 'source-tag-emerald' },
  'Engineering & Craft': { badgeClass: 'source-tag-purple' }
};

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 mins
const STORAGE_KEY_FEEDS = 'mnt_feeds';
const STORAGE_KEY_CACHE = 'mnt_cache';
const STORAGE_KEY_READ = 'mnt_read_links';
const STORAGE_KEY_WEATHER = 'mnt_weather';

// State
let currentFeeds = [];
let cachedArticles = [];
let readLinks = new Set();
let isRefreshing = false;
let activeRailTab = 'systems';

// Storage Wrapper
const storage = {
  get(keys) {
    return new Promise(resolve => {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(keys, resolve);
      } else {
        const result = {};
        for (const k of (Array.isArray(keys) ? keys : [keys])) {
          try {
            const val = localStorage.getItem(k);
            if (val !== null) result[k] = JSON.parse(val);
          } catch { /* ignore */ }
        }
        resolve(result);
      }
    });
  },
  set(items) {
    return new Promise(resolve => {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set(items, resolve);
      } else {
        for (const [k, v] of Object.entries(items)) {
          try {
            localStorage.setItem(k, JSON.stringify(v));
          } catch { /* ignore */ }
        }
        resolve();
      }
    });
  }
};

/* -------------------------------------------------------------
 * Text & Date Helpers
 * ----------------------------------------------------------- */
function cleanText(raw) {
  if (!raw) return '';
  const div = document.createElement('div');
  div.innerHTML = raw;
  return (div.textContent || div.innerText || '').replace(/\s+/g, ' ').trim();
}

function timeAgo(timestamp) {
  if (!timestamp || isNaN(timestamp)) return '';
  const now = Date.now();
  const diffSec = Math.floor((now - timestamp) / 1000);

  if (diffSec < 60) return 'vừa xong';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}h`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 30) return `${diffDay}d`;
  return `${Math.floor(diffDay / 30)}mo`;
}

function normalizeFeedUrl(inputUrl) {
  let url = inputUrl.trim();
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
  } catch (e) { /* keep as is */ }
  return url;
}

function updateClock() {
  const now = new Date();
  const clockEl = document.getElementById('clock');
  const dateEl = document.getElementById('date');

  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  if (clockEl) clockEl.textContent = `${hours}:${minutes}`;

  const options = { weekday: 'short', month: 'numeric', day: 'numeric' };
  if (dateEl) dateEl.textContent = now.toLocaleDateString('vi-VN', options);
}

/* -------------------------------------------------------------
 * RSS / Atom Parser with Excerpts & Thumbnails
 * ----------------------------------------------------------- */
async function fetchSingleFeed(feed) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);

  try {
    const res = await fetch(feed.url, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/rss+xml, application/atom+xml, text/xml, application/xml'
      }
    });
    clearTimeout(timeoutId);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    const doc = new DOMParser().parseFromString(text, 'text/xml');

    if (doc.querySelector('parsererror')) {
      throw new Error('XML Parser Error');
    }

    const isAtom = doc.querySelector('feed') !== null;
    const items = isAtom
      ? Array.from(doc.querySelectorAll('entry')).slice(0, 20)
      : Array.from(doc.querySelectorAll('item')).slice(0, 20);

    return items.map((el, idx) => {
      let title = cleanText(el.querySelector('title')?.textContent);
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

      let timestamp = Date.parse(dateStr);
      if (isNaN(timestamp)) timestamp = Date.now() - (idx * 60000);

      // Excerpt extraction
      let rawSnippet = el.querySelector('encoded')?.textContent
        || el.querySelector('description')?.textContent
        || el.querySelector('summary')?.textContent
        || '';
      let snippet = cleanText(rawSnippet);
      if (snippet.length > 250) snippet = snippet.slice(0, 245) + '...';

      // Thumbnail extraction
      let imageUrl = '';
      const mediaContent = el.getElementsByTagNameNS('http://search.yahoo.com/mrss/', 'content')[0]
        || el.querySelector('content[url], media\\:content');
      if (mediaContent && mediaContent.getAttribute('url')) {
        imageUrl = mediaContent.getAttribute('url');
      }

      if (!imageUrl) {
        const mediaThumb = el.getElementsByTagNameNS('http://search.yahoo.com/mrss/', 'thumbnail')[0]
          || el.querySelector('thumbnail[url], media\\:thumbnail');
        if (mediaThumb && mediaThumb.getAttribute('url')) {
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
        const imgMatch = rawSnippet.match(/<img[^>]+src=["'](https?:\/\/[^"']+\.(?:png|jpe?g|webp|gif)[^"']*)["']/i)
          || rawSnippet.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i);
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
        title: title || 'Không có tiêu đề',
        link: link || '#',
        commentsUrl: commentsUrl || '',
        snippet: snippet || '',
        imageUrl: imageUrl || '',
        timestamp
      };
    }).filter(it => it.link && it.link !== '#');

  } catch (err) {
    console.warn(`[Minimal News] Lỗi tải nguồn ${feed.name}:`, err.message);
    return [];
  }
}

/* -------------------------------------------------------------
 * Feed Refresh
 * ----------------------------------------------------------- */
async function refreshAllFeeds(force = false) {
  if (isRefreshing) return;
  isRefreshing = true;

  const refreshIcon = document.getElementById('refresh-icon');
  if (refreshIcon) refreshIcon.classList.add('spinning');

  const activeFeeds = currentFeeds.filter(f => f.enabled !== false);
  let totalArticles = [];

  const promises = activeFeeds.map(async (feed) => {
    try {
      const items = await fetchSingleFeed(feed);
      totalArticles.push(...items);
    } catch { /* ignore */ }
  });

  await Promise.allSettled(promises);

  if (totalArticles.length > 0) {
    cachedArticles = totalArticles;
    const cacheData = {
      timestamp: Date.now(),
      articles: totalArticles
    };
    await storage.set({ [STORAGE_KEY_CACHE]: cacheData });
    renderEditorialLayout();
  }

  if (refreshIcon) refreshIcon.classList.remove('spinning');
  isRefreshing = false;
}

/* -------------------------------------------------------------
 * Editorial Layout Rendering (Hero + Deep Dives + Wire)
 * ----------------------------------------------------------- */
function renderEditorialLayout(query = '') {
  const spotlightContainer = document.getElementById('spotlight-container');
  const deepdivesGrid = document.getElementById('deepdives-grid');
  const railListSystems = document.getElementById('rail-list-systems');
  const railListMarkets = document.getElementById('rail-list-markets');
  const railListMmo = document.getElementById('rail-list-mmo');
  const noResultsEl = document.getElementById('no-results');

  const countDeepdives = document.getElementById('count-deepdives');
  const countSystems = document.getElementById('count-systems');
  const countMarkets = document.getElementById('count-markets');
  const countMmo = document.getElementById('count-mmo');

  if (!spotlightContainer || !deepdivesGrid) return;

  const q = query.toLowerCase().trim();

  // Filter articles
  const filtered = cachedArticles.filter(it => {
    if (!q) return true;
    return (
      it.title.toLowerCase().includes(q) ||
      it.feedName.toLowerCase().includes(q) ||
      it.badge.toLowerCase().includes(q) ||
      it.snippet.toLowerCase().includes(q)
    );
  });

  if (filtered.length === 0 && cachedArticles.length > 0) {
    noResultsEl.classList.remove('hidden');
    spotlightContainer.innerHTML = '';
    deepdivesGrid.innerHTML = '';
    if (railListSystems) railListSystems.innerHTML = '';
    if (railListMarkets) railListMarkets.innerHTML = '';
    if (railListMmo) railListMmo.innerHTML = '';
    return;
  }
  noResultsEl.classList.add('hidden');

  // Split into editorial buckets
  const deepDives = filtered.filter(it =>
    it.category === 'Substack & Analysis' ||
    it.category === 'Kiếm tiền & Solopreneur' ||
    it.category === 'Engineering & Craft' ||
    it.feedName.includes('Tony Dinh') ||
    it.feedName.includes('Linh Phan') ||
    it.feedName.includes('Niche Pursuits') ||
    it.feedName.includes('Levels.io') ||
    it.feedName.includes('Pragmatic') ||
    it.feedName.includes('ByteByteGo') ||
    it.feedName.includes('Cloudflare')
  ).sort((a, b) => b.timestamp - a.timestamp);

  const systems = filtered.filter(it => it.category === 'Systems & Security')
    .sort((a, b) => b.timestamp - a.timestamp);

  const markets = filtered.filter(it => it.category === 'Markets & Macro')
    .sort((a, b) => b.timestamp - a.timestamp);

  const mmoArticles = filtered.filter(it =>
    it.category === 'Kiếm tiền & Solopreneur' ||
    it.badge === 'TONY' ||
    it.badge === 'SOLO' ||
    it.badge === 'MMO' ||
    it.badge === 'NOMAD' ||
    it.badge === 'LE' ||
    it.badge === 'PHU' ||
    it.feedName.toLowerCase().includes('tony') ||
    it.feedName.toLowerCase().includes('linh') ||
    it.feedName.toLowerCase().includes('mmo') ||
    it.title.toLowerCase().includes('kiếm tiền') ||
    it.title.toLowerCase().includes('kinh doanh') ||
    it.title.toLowerCase().includes('solopreneur')
  ).sort((a, b) => b.timestamp - a.timestamp);

  // Update counter badges
  if (countDeepdives) countDeepdives.textContent = `${deepDives.length} bài`;
  if (countSystems) countSystems.textContent = systems.length;
  if (countMarkets) countMarkets.textContent = markets.length;
  if (countMmo) countMmo.textContent = mmoArticles.length;

  // 1. RENDER HERO & SPOTLIGHT (Lead + 2 Secondaries)
  spotlightContainer.innerHTML = '';

  // Select Hero: preferably one with an image and a rich snippet
  const heroCandidateIdx = deepDives.findIndex(it => it.imageUrl) !== -1
    ? deepDives.findIndex(it => it.imageUrl)
    : 0;

  const heroItem = deepDives[heroCandidateIdx] || filtered[0];
  const secondaryItems = deepDives.filter((_, i) => i !== heroCandidateIdx).slice(0, 2);

  if (heroItem) {
    const isHeroRead = readLinks.has(heroItem.link);
    const heroEl = document.createElement('div');
    heroEl.className = `hero-card ${isHeroRead ? 'is-read' : ''}`;
    heroEl.innerHTML = `
      ${heroItem.imageUrl ? `
        <div class="hero-img-wrap">
          <img src="${heroItem.imageUrl}" class="hero-img" loading="eager" alt="" onerror="this.parentElement.remove()">
        </div>
      ` : ''}
      <div class="hero-content">
        <div class="hero-meta-top">
          <span class="source-tag source-tag-amber">${heroItem.badge}</span>
          <span style="font-size: 12.5px; color: var(--text-faint); font-family: var(--font-mono);">${heroItem.feedName}</span>
        </div>
        <a href="${heroItem.link}" target="_blank" rel="noopener noreferrer" class="hero-title">
          ${heroItem.title}
        </a>
        <p class="hero-excerpt">${heroItem.snippet || 'Nhấn để xem toàn bộ bài phân tích gốc trên ' + heroItem.feedName}</p>
        <div class="hero-meta-bottom">
          <span>🕒 ${timeAgo(heroItem.timestamp)}</span>
          <span>•</span>
          <span style="color: var(--accent-amber);">Bài tiêu điểm</span>
        </div>
      </div>
    `;

    heroEl.querySelector('.hero-title').addEventListener('click', () => {
      readLinks.add(heroItem.link);
      heroEl.classList.add('is-read');
      storage.set({ [STORAGE_KEY_READ]: Array.from(readLinks) });
    });

    spotlightContainer.appendChild(heroEl);
  }

  // Secondary Column
  if (secondaryItems.length > 0) {
    const subCol = document.createElement('div');
    subCol.className = 'spotlight-sub-col';

    secondaryItems.forEach(item => {
      const isSubRead = readLinks.has(item.link);
      const card = document.createElement('div');
      card.className = `sub-hero-card ${isSubRead ? 'is-read' : ''}`;
      card.innerHTML = `
        <div class="sub-hero-body">
          <div style="display: flex; gap: 8px; align-items: center;">
            <span class="source-tag source-tag-amber">${item.badge}</span>
            <span style="font-size: 12px; color: var(--text-faint); font-family: var(--font-mono);">${item.feedName}</span>
            <span style="font-size: 12px; color: var(--text-faint); margin-left: auto; font-family: var(--font-mono);">${timeAgo(item.timestamp)}</span>
          </div>
          <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="sub-hero-title">${item.title}</a>
          <p class="sub-hero-excerpt">${item.snippet || ''}</p>
        </div>
        ${item.imageUrl ? `<img src="${item.imageUrl}" class="sub-hero-thumb" loading="lazy" alt="" onerror="this.remove()">` : ''}
      `;

      card.querySelector('.sub-hero-title').addEventListener('click', () => {
        readLinks.add(item.link);
        card.classList.add('is-read');
        storage.set({ [STORAGE_KEY_READ]: Array.from(readLinks) });
      });

      subCol.appendChild(card);
    });

    spotlightContainer.appendChild(subCol);
  }

  // 2. RENDER DEEP DIVES GRID
  deepdivesGrid.innerHTML = '';
  // Skip the items already rendered in spotlight
  const gridItems = deepDives.filter(it => it !== heroItem && !secondaryItems.includes(it)).slice(0, 10);

  gridItems.forEach(item => {
    const isRead = readLinks.has(item.link);
    const card = document.createElement('div');
    card.className = `deepdive-card ${isRead ? 'is-read' : ''}`;
    card.innerHTML = `
      <div class="deepdive-body">
        <div style="display: flex; gap: 8px; align-items: center;">
          <span class="source-tag source-tag-amber">${item.badge}</span>
          <span style="font-size: 12.5px; color: var(--text-faint); font-family: var(--font-mono);">${item.feedName}</span>
          <span style="font-size: 12px; color: var(--text-faint); margin-left: auto; font-family: var(--font-mono);">${timeAgo(item.timestamp)}</span>
        </div>
        <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="deepdive-title">${item.title}</a>
        <p class="deepdive-excerpt">${item.snippet || ''}</p>
      </div>
      ${item.imageUrl ? `<img src="${item.imageUrl}" class="deepdive-thumb" loading="lazy" alt="" onerror="this.remove()">` : ''}
    `;

    card.querySelector('.deepdive-title').addEventListener('click', () => {
      readLinks.add(item.link);
      card.classList.add('is-read');
      storage.set({ [STORAGE_KEY_READ]: Array.from(readLinks) });
    });

    deepdivesGrid.appendChild(card);
  });

  // 3. RENDER RIGHT RAIL WIRE (Systems, Markets & MMO)
  renderRailList(railListSystems, systems, 'source-tag-blue');
  renderRailList(railListMarkets, markets, 'source-tag-emerald');
  renderRailList(railListMmo, mmoArticles, 'source-tag-mmo');
}

function renderRailList(container, items, badgeClass) {
  if (!container) return;
  container.innerHTML = '';

  if (items.length === 0) {
    container.innerHTML = `<div style="padding: 20px; color: var(--text-faint); font-size: 12px; text-align: center;">Chưa có tin tức mới.</div>`;
    return;
  }

  items.slice(0, 30).forEach(item => {
    const isRead = readLinks.has(item.link);
    const row = document.createElement('div');
    row.className = `rail-item ${isRead ? 'is-read' : ''}`;

    row.innerHTML = `
      <span class="rail-time">${timeAgo(item.timestamp)}</span>
      <div class="rail-content">
        <div class="rail-title-row">
          <span class="source-tag ${badgeClass}">${item.badge}</span>
          <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="rail-link">${item.title}</a>
        </div>
        <div class="rail-meta">
          <span>${item.feedName}</span>
          ${item.commentsUrl ? `
            <span>•</span>
            <a href="${item.commentsUrl}" target="_blank" rel="noopener noreferrer" class="hn-comments-link">
              💬 Thảo luận HN
            </a>
          ` : ''}
        </div>
      </div>
    `;

    row.querySelector('.rail-link').addEventListener('click', () => {
      readLinks.add(item.link);
      row.classList.add('is-read');
      storage.set({ [STORAGE_KEY_READ]: Array.from(readLinks) });
    });

    container.appendChild(row);
  });
}

/* -------------------------------------------------------------
 * Ambient Weather Bar (Open-Meteo Hanoi)
 * ----------------------------------------------------------- */
const WEATHER_SVGS = {
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" width="100%" height="100%"><circle cx="12" cy="12" r="5" fill="#f59e0b"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  'sun-cloud': `<svg viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" width="100%" height="100%"><circle cx="8" cy="8" r="4" fill="#f59e0b" stroke="#f59e0b"/><path d="M17 19H7a5 5 0 0 1 0-10 6 6 0 0 1 11.5 2A4.5 4.5 0 0 1 17 19z" fill="#1e293b"/></svg>`,
  cloud: `<svg viewBox="0 0 24 24" fill="#1e293b" stroke="#94a3b8" stroke-width="2" width="100%" height="100%"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`,
  rain: `<svg viewBox="0 0 24 24" fill="#0f172a" stroke="#38bdf8" stroke-width="2" width="100%" height="100%"><path d="M19 12h-1.26A6 6 0 1 0 9 18h10a4 4 0 0 0 0-8z"/><line x1="8" y1="20" x2="7" y2="24"/><line x1="12" y1="20" x2="11" y2="24"/><line x1="16" y1="20" x2="15" y2="24"/></svg>`,
  thunder: `<svg viewBox="0 0 24 24" fill="#0f172a" stroke="#c084fc" stroke-width="2" width="100%" height="100%"><path d="M19 11h-1.26A6 6 0 1 0 9 17h10a4 4 0 0 0 0-8z"/><polygon points="13 14 10 19 14 19 11 24" fill="#fbbf24" stroke="#fbbf24"/></svg>`
};

function getWeatherInfo(code) {
  if (code === 0) return { label: 'Quang đãng', icon: 'sun' };
  if (code <= 2) return { label: 'Ít mây / Nắng', icon: 'sun-cloud' };
  if (code === 3) return { label: 'Nhiều mây', icon: 'cloud' };
  if (code >= 51 && code <= 82) return { label: 'Mưa rải rác', icon: 'rain' };
  if (code >= 95) return { label: 'Giông bão', icon: 'thunder' };
  return { label: 'Nhiều mây', icon: 'cloud' };
}

const VN_DAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

async function fetchHanoiWeather(force = false) {
  if (!force) {
    const stored = await storage.get(STORAGE_KEY_WEATHER);
    const cached = stored[STORAGE_KEY_WEATHER];
    if (cached && (Date.now() - cached.timestamp < 30 * 60 * 1000)) {
      renderWeather(cached.data);
      return;
    }
  }

  try {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=21.0285&longitude=105.8542&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FBangkok&forecast_days=7';
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    await storage.set({
      [STORAGE_KEY_WEATHER]: { timestamp: Date.now(), data }
    });
    renderWeather(data);
  } catch (err) {
    console.warn('[Minimal News] Lỗi tải thời tiết:', err.message);
  }
}

function renderWeather(data) {
  if (!data || !data.current || !data.daily) return;

  const current = data.current;
  const currentInfo = getWeatherInfo(current.weather_code);

  const elTemp = document.getElementById('wc-temp');
  const elCond = document.getElementById('wc-condition');
  const elMetaSub = document.getElementById('wc-meta-sub');
  const elIcon = document.getElementById('wc-icon');

  if (elTemp) elTemp.textContent = Math.round(current.temperature_2m);
  if (elCond) elCond.textContent = currentInfo.label;
  if (elMetaSub) {
    elMetaSub.textContent = `Cảm giác: ${Math.round(current.apparent_temperature)}° • Ẩm: ${current.relative_humidity_2m}% • Gió: ${Math.round(current.wind_speed_10m)}km/h`;
  }
  if (elIcon) elIcon.innerHTML = WEATHER_SVGS[currentInfo.icon] || WEATHER_SVGS['cloud'];

  // Render 7-day compact forecast chips
  const forecastContainer = document.getElementById('wc-forecast');
  if (forecastContainer && data.daily) {
    forecastContainer.innerHTML = '';
    const daily = data.daily;
    const todayStr = new Date().toISOString().slice(0, 10);

    daily.time.forEach((dateStr, idx) => {
      const [y, m, dNum] = dateStr.split('-').map(Number);
      const d = new Date(y, m - 1, dNum);
      const isToday = idx === 0 || dateStr === todayStr;
      const dayLabel = isToday ? 'Nay' : VN_DAYS[d.getDay()];
      const maxT = Math.round(daily.temperature_2m_max[idx]);
      const minT = Math.round(daily.temperature_2m_min[idx]);
      const rainProb = daily.precipitation_probability_max[idx] || 0;

      const chip = document.createElement('div');
      chip.className = `wc-chip ${isToday ? 'is-today' : ''}`;
      chip.title = `${dateStr}: Nhiệt độ ${maxT}°C / ${minT}°C, Xác suất mưa: ${rainProb}%`;
      chip.innerHTML = `
        <span class="wc-chip-day">${dayLabel}</span>
        <span class="wc-chip-temps">${maxT}°<span class="wc-chip-min">/${minT}°</span></span>
        ${rainProb > 25 ? `<span style="color: var(--accent-blue);">💧</span>` : ''}
      `;
      forecastContainer.appendChild(chip);
    });
  }
}

/* -------------------------------------------------------------
 * Settings & Feeds Management
 * ----------------------------------------------------------- */
function setupSettingsModal() {
  const modal = document.getElementById('modal-settings');
  const btnSettings = document.getElementById('btn-settings');
  const btnClose = document.getElementById('btn-close-modal');
  const formAdd = document.getElementById('form-add-feed');
  const feedList = document.getElementById('feed-list');
  const feedCount = document.getElementById('feed-count');
  const btnReset = document.getElementById('btn-reset-feeds');
  const btnExport = document.getElementById('btn-export-config');
  const btnImport = document.getElementById('btn-import-config');
  const fileImport = document.getElementById('file-import-config');
  const btnBulkAdd = document.getElementById('btn-bulk-add');
  const textareaBulk = document.getElementById('bulk-substacks');

  function openModal() {
    renderModalFeedList();
    modal.classList.remove('hidden');
  }

  function closeModal() {
    modal.classList.add('hidden');
  }

  btnSettings.addEventListener('click', openModal);
  btnClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  function renderModalFeedList() {
    feedList.innerHTML = '';
    feedCount.textContent = currentFeeds.length;

    currentFeeds.forEach((feed, idx) => {
      const row = document.createElement('div');
      row.className = 'feed-row';
      row.innerHTML = `
        <div class="feed-row-info">
          <span class="source-tag source-tag-blue">${feed.badge}</span>
          <div>
            <div class="feed-row-title">${feed.name} <span class="feed-row-cat">(${feed.category})</span></div>
            <div class="feed-row-url">${feed.url}</div>
          </div>
        </div>
        <button class="btn-remove-feed" data-idx="${idx}" title="Xóa nguồn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      `;

      row.querySelector('.btn-remove-feed').addEventListener('click', async () => {
        currentFeeds.splice(idx, 1);
        await storage.set({ [STORAGE_KEY_FEEDS]: currentFeeds });
        renderModalFeedList();
        renderEditorialLayout();
      });

      feedList.appendChild(row);
    });
  }

  // Single Add Feed Form
  formAdd.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btnSubmit = document.getElementById('btn-submit-feed');
    btnSubmit.disabled = true;
    btnSubmit.textContent = 'Kiểm tra link...';

    const category = document.getElementById('feed-category').value.trim();
    const name = document.getElementById('feed-name').value.trim();
    const badge = document.getElementById('feed-badge').value.trim().toUpperCase();
    const rawUrl = document.getElementById('feed-url').value.trim();
    const url = normalizeFeedUrl(rawUrl);

    const newFeed = {
      id: 'feed_' + Date.now(),
      category: category || 'Substack & Analysis',
      name,
      badge: badge || 'RSS',
      url,
      enabled: true
    };

    const testItems = await fetchSingleFeed(newFeed);
    if (testItems.length === 0) {
      alert('Không thể nạp dữ liệu RSS/Atom từ URL này. Vui lòng kiểm tra lại link.');
      btnSubmit.disabled = false;
      btnSubmit.textContent = '+ Thêm nguồn';
      return;
    }

    currentFeeds.push(newFeed);
    await storage.set({ [STORAGE_KEY_FEEDS]: currentFeeds });

    cachedArticles.unshift(...testItems);
    await storage.set({
      [STORAGE_KEY_CACHE]: { timestamp: Date.now(), articles: cachedArticles }
    });

    formAdd.reset();
    btnSubmit.disabled = false;
    btnSubmit.textContent = '+ Thêm nguồn';

    renderModalFeedList();
    renderEditorialLayout();
  });

  // Bulk Add Substack Links
  if (btnBulkAdd && textareaBulk) {
    btnBulkAdd.addEventListener('click', async () => {
      const text = textareaBulk.value.trim();
      if (!text) return;

      const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
      let count = 0;
      const existingUrls = new Set(currentFeeds.map(f => f.url));

      lines.forEach((line, idx) => {
        let feedUrl = normalizeFeedUrl(line);
        if (!existingUrls.has(feedUrl)) {
          let host = '';
          try { host = new URL(feedUrl).hostname.replace('.substack.com', '').replace('newsletter.', '').replace('www.', ''); } catch { host = 'SUB'; }
          const name = host.charAt(0).toUpperCase() + host.slice(1);
          const badge = host.slice(0, 4).toUpperCase();

          currentFeeds.push({
            id: 'feed_bulk_' + Date.now() + '_' + idx,
            category: 'Substack & Analysis',
            name,
            badge,
            url: feedUrl,
            enabled: true
          });
          existingUrls.add(feedUrl);
          count++;
        }
      });

      if (count > 0) {
        await storage.set({ [STORAGE_KEY_FEEDS]: currentFeeds });
        textareaBulk.value = '';
        renderModalFeedList();
        refreshAllFeeds(true);
        alert(`Đã thêm thành công ${count} kênh Substack!`);
      } else {
        alert('Các link này đã tồn tại trong danh sách.');
      }
    });
  }

  // Reset to Defaults
  btnReset.addEventListener('click', async () => {
    if (confirm('Khôi phục danh sách nguồn tin về mặc định?')) {
      currentFeeds = JSON.parse(JSON.stringify(DEFAULT_FEEDS));
      await storage.set({ [STORAGE_KEY_FEEDS]: currentFeeds });
      renderModalFeedList();
      refreshAllFeeds(true);
    }
  });

  // Export JSON
  btnExport.addEventListener('click', () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(currentFeeds, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', 'radar-news-feeds.json');
    dlAnchor.click();
  });

  // Import JSON / OPML
  btnImport.addEventListener('click', () => fileImport.click());
  fileImport.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target.result;
      try {
        if (file.name.endsWith('.json') || content.trim().startsWith('[')) {
          const imported = JSON.parse(content);
          if (Array.isArray(imported) && imported.length > 0 && imported[0].url) {
            const hasOtherCategories = imported.some(f => f.category && f.category !== 'Substack & Analysis');
            if (hasOtherCategories) {
              currentFeeds = imported;
            } else {
              const existingUrls = new Set(currentFeeds.map(f => f.url));
              const uniqueNew = imported.filter(f => !existingUrls.has(f.url));
              currentFeeds.push(...uniqueNew);
            }
            await storage.set({ [STORAGE_KEY_FEEDS]: currentFeeds });
            renderModalFeedList();
            refreshAllFeeds(true);
            alert(`Đã nạp ${imported.length} nguồn tin từ file JSON!`);
            return;
          }
        }

        // OPML / XML
        const xmlDoc = new DOMParser().parseFromString(content, 'text/xml');
        const outlines = Array.from(xmlDoc.querySelectorAll('outline[xmlUrl]'));

        if (outlines.length > 0) {
          const newFeeds = outlines.map((node, i) => {
            const feedUrl = node.getAttribute('xmlUrl');
            const feedTitle = node.getAttribute('title') || node.getAttribute('text') || 'Substack Author';
            const badge = feedTitle.split(/\s+/).map(w => w[0]).join('').slice(0, 5).toUpperCase() || 'SUB';
            return {
              id: 'feed_opml_' + Date.now() + '_' + i,
              category: 'Substack & Analysis',
              name: feedTitle,
              badge,
              url: feedUrl,
              enabled: true
            };
          });

          const existingUrls = new Set(currentFeeds.map(f => f.url));
          const uniqueNew = newFeeds.filter(f => !existingUrls.has(f.url));
          currentFeeds.push(...uniqueNew);

          await storage.set({ [STORAGE_KEY_FEEDS]: currentFeeds });
          renderModalFeedList();
          refreshAllFeeds(true);
          alert(`Đã nhập thành công ${uniqueNew.length} kênh Substack từ file OPML!`);
          return;
        }

        alert('Không nhận diện được định dạng file (hỗ trợ .json hoặc .opml).');
      } catch (err) {
        alert('Lỗi đọc file: ' + err.message);
      }
    };
    reader.readAsText(file);
  });
}

/* -------------------------------------------------------------
 * Search & Wire Tabs Navigation
 * ----------------------------------------------------------- */
function setupSearchAndNavigation() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderEditorialLayout(e.target.value);
    });
  }

  // Keybindings
  window.addEventListener('keydown', (e) => {
    if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key === 'k')) && document.activeElement !== searchInput) {
      e.preventDefault();
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    }
    if (e.key === 'Escape') {
      const modal = document.getElementById('modal-settings');
      if (modal && !modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
        return;
      }
      if (searchInput && document.activeElement === searchInput) {
        searchInput.value = '';
        renderEditorialLayout('');
        searchInput.blur();
      }
    }
  });

  // Right Rail Tabs
  const railTabs = document.querySelectorAll('.rail-tab');
  const listSystems = document.getElementById('rail-list-systems');
  const listMarkets = document.getElementById('rail-list-markets');
  const listMmo = document.getElementById('rail-list-mmo');

  railTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      railTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const targetTab = tab.getAttribute('data-rail-tab');
      if (listSystems) listSystems.classList.toggle('hidden', targetTab !== 'systems');
      if (listMarkets) listMarkets.classList.toggle('hidden', targetTab !== 'markets');
      if (listMmo) listMmo.classList.toggle('hidden', targetTab !== 'mmo');
    });
  });
}

/* -------------------------------------------------------------
 * App Initialization
 * ----------------------------------------------------------- */
const STORAGE_KEY_VERSION = 'mnt_version';
const CURRENT_VERSION = 'v3_mmo_and_large_typography';

async function init() {
  updateClock();
  setInterval(updateClock, 1000);

  // Hanoi Weather
  fetchHanoiWeather(false);

  // Load Feeds & Read Links
  const stored = await storage.get([STORAGE_KEY_FEEDS, STORAGE_KEY_CACHE, STORAGE_KEY_READ, STORAGE_KEY_VERSION]);

  const isBlockedFeed = (f) =>
    f.id === 'viethustler' ||
    (f.url && f.url.toLowerCase().includes('viethustler.substack.com')) ||
    (f.name && f.name.toLowerCase().includes('viet hustler'));

  let feedsUpdated = false;
  // If version doesn't match, force upgrade to default feeds
  if (stored[STORAGE_KEY_VERSION] !== CURRENT_VERSION) {
    currentFeeds = JSON.parse(JSON.stringify(DEFAULT_FEEDS));
    await storage.set({
      [STORAGE_KEY_FEEDS]: currentFeeds,
      [STORAGE_KEY_VERSION]: CURRENT_VERSION
    });
    feedsUpdated = true;
  } else if (stored[STORAGE_KEY_FEEDS] && Array.isArray(stored[STORAGE_KEY_FEEDS])) {
    currentFeeds = stored[STORAGE_KEY_FEEDS].filter(f => !isBlockedFeed(f));
    if (currentFeeds.length !== stored[STORAGE_KEY_FEEDS].length) {
      feedsUpdated = true;
    }
    const existingUrls = new Set(currentFeeds.map(f => f.url));
    const missingDefaults = DEFAULT_FEEDS.filter(f => !existingUrls.has(f.url));
    if (missingDefaults.length > 0) {
      currentFeeds.push(...missingDefaults);
      feedsUpdated = true;
    }
    if (feedsUpdated) {
      await storage.set({ [STORAGE_KEY_FEEDS]: currentFeeds });
    }
  } else {
    currentFeeds = JSON.parse(JSON.stringify(DEFAULT_FEEDS));
    await storage.set({
      [STORAGE_KEY_FEEDS]: currentFeeds,
      [STORAGE_KEY_VERSION]: CURRENT_VERSION
    });
    feedsUpdated = true;
  }

  if (stored[STORAGE_KEY_READ] && Array.isArray(stored[STORAGE_KEY_READ])) {
    readLinks = new Set(stored[STORAGE_KEY_READ]);
  }

  // Setup UI components
  setupSearchAndNavigation();
  setupSettingsModal();

  const btnRefresh = document.getElementById('btn-refresh');
  if (btnRefresh) {
    btnRefresh.addEventListener('click', () => {
      fetchHanoiWeather(true);
      refreshAllFeeds(true);
    });
  }

  // Check Cache & Render
  const cacheData = stored[STORAGE_KEY_CACHE];
  const hasSubstackInCache = cacheData?.articles?.some(it => it.category === 'Substack & Analysis');

  if (!feedsUpdated && hasSubstackInCache && cacheData && Array.isArray(cacheData.articles) && cacheData.articles.length > 0) {
    cachedArticles = cacheData.articles.filter(it =>
      it.feedId !== 'viethustler' &&
      !(it.link && it.link.toLowerCase().includes('viethustler.substack.com')) &&
      !(it.feedName && it.feedName.toLowerCase().includes('viet hustler'))
    );
    renderEditorialLayout();

    if (Date.now() - cacheData.timestamp > CACHE_TTL_MS) {
      refreshAllFeeds(false);
    }
  } else {
    // Force immediate fetch to pull all 15 Substack feeds!
    refreshAllFeeds(true);
  }
}

document.addEventListener('DOMContentLoaded', init);

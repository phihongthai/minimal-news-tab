/**
 * Minimal News Tab - Main Entry & Editorial UI Controller
 */

import { storage, STORAGE_KEYS, CURRENT_VERSION, CACHE_TTL_MS, pruneReadLinks } from './storage.js';
import { escapeHtml, sanitizeHttpUrl, timeAgo, normalizeFeedUrl } from './utils.js';
import { DEFAULT_CITY, DEFAULT_FEEDS, STARTER_PACKS } from './presets.js';
import { fetchSingleFeed, hasAllRssPermissions, requestAllRssPermissions, requestOriginPermission } from './rss.js';
import { fetchWeather, searchCities } from './weather.js';
import { t } from './i18n.js';

let currentFeeds = [];
let cachedArticles = [];
let readLinks = new Set();
let feedStatus = {}; // { [feedId]: { ok: boolean, error: string } }
let currentCity = DEFAULT_CITY;
let currentLang = 'en';
let isRefreshing = false;

/* -------------------------------------------------------------
 * Clock & Localization
 * ----------------------------------------------------------- */
function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const locale = currentLang === 'vi' ? 'vi-VN' : 'en-US';
  const dateStr = now.toLocaleDateString(locale, { weekday: 'short', day: '2-digit', month: '2-digit' });

  const clockEl = document.getElementById('clock');
  const dateEl = document.getElementById('date');
  if (clockEl) clockEl.textContent = timeStr;
  if (dateEl) dateEl.textContent = dateStr;
}

function applyI18n() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.placeholder = t('searchPlaceholder', currentLang);

  const btnRefresh = document.getElementById('btn-refresh');
  if (btnRefresh) btnRefresh.title = t('refreshTitle', currentLang);

  const mapText = [
    ['label-feeds-btn', 'feedsBtn'],
    ['label-section-deepdives', 'sectionDeepDives'],
    ['label-tab-systems', 'tabSystems'],
    ['label-tab-markets', 'tabMarkets'],
    ['label-tab-indie', 'tabIndie'],
    ['label-no-results', 'noResults'],
    ['perm-banner-text', 'permBannerText'],
    ['btn-grant-rss-perm', 'permBannerBtn'],
    ['label-settings-title', 'settingsTitle'],
    ['label-weather-title', 'weatherCityTitle'],
    ['btn-city-search', 'weatherCityBtn'],
    ['label-lang-title', 'languageLabel'],
    ['label-packs-title', 'starterPacksTitle'],
    ['label-add-single', 'addSingleTitle'],
    ['label-feed-category', 'categoryLabel'],
    ['label-feed-name', 'nameLabel'],
    ['label-feed-badge', 'badgeLabel'],
    ['label-feed-url', 'urlLabel'],
    ['btn-submit-feed', 'addBtn'],
    ['label-bulk-substacks', 'bulkLabel'],
    ['btn-bulk-add', 'bulkBtn'],
    ['label-current-feeds', 'currentFeedsTitle'],
    ['btn-reset-feeds', 'resetBtn'],
    ['label-backup-title', 'backupTitle'],
    ['btn-export-config', 'exportBtn'],
    ['btn-import-config', 'importBtn']
  ];

  mapText.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(key, currentLang);
  });

  const cityInput = document.getElementById('input-city-search');
  if (cityInput) cityInput.placeholder = t('weatherCityPlaceholder', currentLang);
}

/* -------------------------------------------------------------
 * Feed Refresh & Permission Check
 * ----------------------------------------------------------- */
async function updatePermissionBanner() {
  const banner = document.getElementById('rss-permission-banner');
  if (!banner) return;
  const granted = await hasAllRssPermissions();
  banner.classList.toggle('hidden', granted);
}

async function refreshAllFeeds(force = false) {
  if (isRefreshing) return;
  isRefreshing = true;

  const refreshIcon = document.getElementById('refresh-icon');
  if (refreshIcon) refreshIcon.classList.add('spinning');

  const activeFeeds = currentFeeds.filter(f => f.enabled !== false);
  const totalArticles = [];

  const promises = activeFeeds.map(async (feed) => {
    const result = await fetchSingleFeed(feed);
    feedStatus[feed.id] = { ok: result.ok, error: result.error };
    if (result.items.length > 0) {
      totalArticles.push(...result.items);
    }
  });

  await Promise.allSettled(promises);

  if (totalArticles.length > 0) {
    cachedArticles = totalArticles;
    await storage.set({
      [STORAGE_KEYS.CACHE]: {
        timestamp: Date.now(),
        articles: totalArticles
      }
    });
    renderEditorialLayout(document.getElementById('search-input')?.value || '');
  } else if (force) {
    renderEditorialLayout(document.getElementById('search-input')?.value || '');
  }

  if (refreshIcon) refreshIcon.classList.remove('spinning');
  isRefreshing = false;
}

function markAsRead(link, cardEl) {
  readLinks.add(link);
  if (cardEl) cardEl.classList.add('is-read');
  const pruned = pruneReadLinks(readLinks);
  readLinks = new Set(pruned);
  storage.set({ [STORAGE_KEYS.READ]: pruned });
}

/* -------------------------------------------------------------
 * Editorial Layout Rendering
 * ----------------------------------------------------------- */
function renderEditorialLayout(query = '') {
  const spotlightContainer = document.getElementById('spotlight-container');
  const deepdivesGrid = document.getElementById('deepdives-grid');
  const railListSystems = document.getElementById('rail-list-systems');
  const railListMarkets = document.getElementById('rail-list-markets');
  const railListIndie = document.getElementById('rail-list-indie');
  const noResultsEl = document.getElementById('no-results');

  const countDeepdives = document.getElementById('count-deepdives');
  const countSystems = document.getElementById('count-systems');
  const countMarkets = document.getElementById('count-markets');
  const countIndie = document.getElementById('count-indie');

  if (!spotlightContainer || !deepdivesGrid) return;

  const enabledFeedIds = new Set(currentFeeds.filter(f => f.enabled !== false).map(f => f.id));
  const q = query.toLowerCase().trim();

  const filtered = cachedArticles.filter(it => {
    if (it.feedId && !enabledFeedIds.has(it.feedId)) return false;
    if (!q) return true;
    return (
      it.title.toLowerCase().includes(q) ||
      it.feedName.toLowerCase().includes(q) ||
      it.badge.toLowerCase().includes(q) ||
      it.snippet.toLowerCase().includes(q)
    );
  });

  if (filtered.length === 0 && cachedArticles.length > 0 && q) {
    noResultsEl.classList.remove('hidden');
    spotlightContainer.innerHTML = '';
    deepdivesGrid.innerHTML = '';
    if (railListSystems) railListSystems.innerHTML = '';
    if (railListMarkets) railListMarkets.innerHTML = '';
    if (railListIndie) railListIndie.innerHTML = '';
    return;
  }
  noResultsEl.classList.add('hidden');

  const deepDives = filtered.filter(it =>
    it.category === 'Substack & Analysis' ||
    it.category === 'Engineering & Craft' ||
    it.category === 'Indie & Creator'
  ).sort((a, b) => b.timestamp - a.timestamp);

  const systems = filtered.filter(it => it.category === 'Systems & Security')
    .sort((a, b) => b.timestamp - a.timestamp);

  const markets = filtered.filter(it => it.category === 'Markets & Macro')
    .sort((a, b) => b.timestamp - a.timestamp);

  const indieArticles = filtered.filter(it =>
    it.category === 'Indie & Creator' ||
    it.badge === 'TONY' ||
    it.badge === 'NOMAD' ||
    it.badge === 'CREATOR' ||
    it.badge === 'MMO'
  ).sort((a, b) => b.timestamp - a.timestamp);

  if (countDeepdives) countDeepdives.textContent = `${deepDives.length} ${t('articlesUnit', currentLang)}`;
  if (countSystems) countSystems.textContent = systems.length;
  if (countMarkets) countMarkets.textContent = markets.length;
  if (countIndie) countIndie.textContent = indieArticles.length;

  // 1. HERO & SPOTLIGHT
  spotlightContainer.innerHTML = '';
  const heroCandidateIdx = deepDives.findIndex(it => it.imageUrl) !== -1
    ? deepDives.findIndex(it => it.imageUrl)
    : 0;

  const heroItem = deepDives[heroCandidateIdx] || filtered[0];
  const secondaryItems = deepDives.filter((_, i) => i !== heroCandidateIdx).slice(0, 2);

  if (heroItem) {
    const isHeroRead = readLinks.has(heroItem.link);
    const heroEl = document.createElement('div');
    heroEl.className = `hero-card ${isHeroRead ? 'is-read' : ''}`;
    const safeImg = sanitizeHttpUrl(heroItem.imageUrl);
    const safeLink = sanitizeHttpUrl(heroItem.link) || '#';

    heroEl.innerHTML = `
      ${safeImg ? `
        <div class="hero-img-wrap">
          <img src="${escapeHtml(safeImg)}" class="hero-img" loading="eager" alt="">
        </div>
      ` : ''}
      <div class="hero-content">
        <div class="hero-meta-top">
          <span class="source-tag source-tag-amber">${escapeHtml(heroItem.badge)}</span>
          <span style="font-size: 12.5px; color: var(--text-faint); font-family: var(--font-mono);">${escapeHtml(heroItem.feedName)}</span>
        </div>
        <a href="${escapeHtml(safeLink)}" target="_blank" rel="noopener noreferrer" class="hero-title">
          ${escapeHtml(heroItem.title)}
        </a>
        <p class="hero-excerpt">${escapeHtml(heroItem.snippet || `${t('readOriginal', currentLang)} ${heroItem.feedName}`)}</p>
        <div class="hero-meta-bottom">
          <span>🕒 ${escapeHtml(timeAgo(heroItem.timestamp, currentLang))}</span>
          <span>•</span>
          <span style="color: var(--accent-amber);">${escapeHtml(t('leadTag', currentLang))}</span>
        </div>
      </div>
    `;

    const heroImg = heroEl.querySelector('.hero-img');
    if (heroImg) heroImg.addEventListener('error', () => heroImg.parentElement?.remove());
    heroEl.querySelector('.hero-title')?.addEventListener('click', () => markAsRead(heroItem.link, heroEl));
    spotlightContainer.appendChild(heroEl);
  }

  if (secondaryItems.length > 0) {
    const subCol = document.createElement('div');
    subCol.className = 'spotlight-sub-col';

    secondaryItems.forEach(item => {
      const isSubRead = readLinks.has(item.link);
      const card = document.createElement('div');
      card.className = `sub-hero-card ${isSubRead ? 'is-read' : ''}`;
      const safeImg = sanitizeHttpUrl(item.imageUrl);
      const safeLink = sanitizeHttpUrl(item.link) || '#';

      card.innerHTML = `
        <div class="sub-hero-body">
          <div style="display: flex; gap: 8px; align-items: center;">
            <span class="source-tag source-tag-amber">${escapeHtml(item.badge)}</span>
            <span style="font-size: 12px; color: var(--text-faint); font-family: var(--font-mono);">${escapeHtml(item.feedName)}</span>
            <span style="font-size: 12px; color: var(--text-faint); margin-left: auto; font-family: var(--font-mono);">${escapeHtml(timeAgo(item.timestamp, currentLang))}</span>
          </div>
          <a href="${escapeHtml(safeLink)}" target="_blank" rel="noopener noreferrer" class="sub-hero-title">${escapeHtml(item.title)}</a>
          <p class="sub-hero-excerpt">${escapeHtml(item.snippet || '')}</p>
        </div>
        ${safeImg ? `<img src="${escapeHtml(safeImg)}" class="sub-hero-thumb" loading="lazy" alt="">` : ''}
      `;

      const img = card.querySelector('.sub-hero-thumb');
      if (img) img.addEventListener('error', () => img.remove());
      card.querySelector('.sub-hero-title')?.addEventListener('click', () => markAsRead(item.link, card));
      subCol.appendChild(card);
    });

    spotlightContainer.appendChild(subCol);
  }

  // 2. DEEP DIVES GRID
  deepdivesGrid.innerHTML = '';
  const gridItems = deepDives.filter(it => it !== heroItem && !secondaryItems.includes(it)).slice(0, 12);

  gridItems.forEach(item => {
    const isRead = readLinks.has(item.link);
    const card = document.createElement('div');
    card.className = `deepdive-card ${isRead ? 'is-read' : ''}`;
    const safeImg = sanitizeHttpUrl(item.imageUrl);
    const safeLink = sanitizeHttpUrl(item.link) || '#';

    card.innerHTML = `
      <div class="deepdive-body">
        <div style="display: flex; gap: 8px; align-items: center;">
          <span class="source-tag source-tag-amber">${escapeHtml(item.badge)}</span>
          <span style="font-size: 12.5px; color: var(--text-faint); font-family: var(--font-mono);">${escapeHtml(item.feedName)}</span>
          <span style="font-size: 12px; color: var(--text-faint); margin-left: auto; font-family: var(--font-mono);">${escapeHtml(timeAgo(item.timestamp, currentLang))}</span>
        </div>
        <a href="${escapeHtml(safeLink)}" target="_blank" rel="noopener noreferrer" class="deepdive-title">${escapeHtml(item.title)}</a>
        <p class="deepdive-excerpt">${escapeHtml(item.snippet || '')}</p>
      </div>
      ${safeImg ? `<img src="${escapeHtml(safeImg)}" class="deepdive-thumb" loading="lazy" alt="">` : ''}
    `;

    const img = card.querySelector('.deepdive-thumb');
    if (img) img.addEventListener('error', () => img.remove());
    card.querySelector('.deepdive-title')?.addEventListener('click', () => markAsRead(item.link, card));
    deepdivesGrid.appendChild(card);
  });

  // 3. RIGHT RAIL
  renderRailList(railListSystems, systems, 'source-tag-blue');
  renderRailList(railListMarkets, markets, 'source-tag-emerald');
  renderRailList(railListIndie, indieArticles, 'source-tag-mmo');
}

function renderRailList(container, items, badgeClass) {
  if (!container) return;
  container.innerHTML = '';

  if (items.length === 0) {
    container.innerHTML = `<div style="padding: 20px; color: var(--text-faint); font-size: 13px; text-align: center;">${escapeHtml(t('noRailItems', currentLang))}</div>`;
    return;
  }

  items.slice(0, 30).forEach(item => {
    const isRead = readLinks.has(item.link);
    const row = document.createElement('div');
    row.className = `rail-item ${isRead ? 'is-read' : ''}`;
    const safeLink = sanitizeHttpUrl(item.link) || '#';
    const safeComments = sanitizeHttpUrl(item.commentsUrl);

    row.innerHTML = `
      <span class="rail-time">${escapeHtml(timeAgo(item.timestamp, currentLang))}</span>
      <div class="rail-content">
        <div class="rail-title-row">
          <span class="source-tag ${escapeHtml(badgeClass)}">${escapeHtml(item.badge)}</span>
          <a href="${escapeHtml(safeLink)}" target="_blank" rel="noopener noreferrer" class="rail-link">${escapeHtml(item.title)}</a>
        </div>
        <div class="rail-meta">
          <span>${escapeHtml(item.feedName)}</span>
          ${safeComments ? `
            <span>•</span>
            <a href="${escapeHtml(safeComments)}" target="_blank" rel="noopener noreferrer" class="hn-comments-link">
              💬 ${escapeHtml(t('hnComments', currentLang))}
            </a>
          ` : ''}
        </div>
      </div>
    `;

    row.querySelector('.rail-link')?.addEventListener('click', () => markAsRead(item.link, row));
    container.appendChild(row);
  });
}

/* -------------------------------------------------------------
 * Search & Navigation
 * ----------------------------------------------------------- */
function setupSearchAndNavigation() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderEditorialLayout(e.target.value);
    });
  }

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

  const railTabs = document.querySelectorAll('.rail-tab');
  const listSystems = document.getElementById('rail-list-systems');
  const listMarkets = document.getElementById('rail-list-markets');
  const listIndie = document.getElementById('rail-list-indie');

  railTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      railTabs.forEach(tEl => tEl.classList.remove('active'));
      tab.classList.add('active');

      const targetTab = tab.getAttribute('data-rail-tab');
      if (listSystems) listSystems.classList.toggle('hidden', targetTab !== 'systems');
      if (listMarkets) listMarkets.classList.toggle('hidden', targetTab !== 'markets');
      if (listIndie) listIndie.classList.toggle('hidden', targetTab !== 'indie');
    });
  });
}

/* -------------------------------------------------------------
 * Settings Modal (Feeds, Packs, Weather City, Language, Backup)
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
  const selectLang = document.getElementById('select-lang');
  const packsContainer = document.getElementById('starter-packs-list');
  const inputCity = document.getElementById('input-city-search');
  const btnCitySearch = document.getElementById('btn-city-search');
  const cityResults = document.getElementById('city-search-results');

  function openModal() {
    renderStarterPacks();
    renderModalFeedList();
    if (selectLang) selectLang.value = currentLang;
    modal.classList.remove('hidden');
  }

  function closeModal() {
    modal.classList.add('hidden');
  }

  btnSettings?.addEventListener('click', openModal);
  btnClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Language switch
  selectLang?.addEventListener('change', async (e) => {
    currentLang = e.target.value === 'vi' ? 'vi' : 'en';
    await storage.set({ [STORAGE_KEYS.LANG]: currentLang });
    applyI18n();
    updateClock();
    fetchWeather(currentCity, true, currentLang);
    renderEditorialLayout(document.getElementById('search-input')?.value || '');
  });

  // City search
  async function handleCitySearch() {
    if (!inputCity || !cityResults) return;
    const results = await searchCities(inputCity.value);
    cityResults.innerHTML = '';
    if (results.length === 0) {
      cityResults.innerHTML = `<div class="city-result-empty">No city found.</div>`;
      return;
    }
    results.forEach(city => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'city-result-btn';
      btn.textContent = `${city.name}${city.country ? `, ${city.country}` : ''}`;
      btn.addEventListener('click', async () => {
        currentCity = city;
        await storage.set({ [STORAGE_KEYS.WEATHER_CITY]: currentCity });
        cityResults.innerHTML = '';
        inputCity.value = '';
        fetchWeather(currentCity, true, currentLang);
      });
      cityResults.appendChild(btn);
    });
  }

  btnCitySearch?.addEventListener('click', handleCitySearch);
  inputCity?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCitySearch();
    }
  });

  // Starter Packs
  function renderStarterPacks() {
    if (!packsContainer) return;
    packsContainer.innerHTML = '';
    const existingUrls = new Set(currentFeeds.map(f => f.url));

    STARTER_PACKS.forEach(pack => {
      const missing = pack.feeds.filter(f => !existingUrls.has(f.url));
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secondary btn-sm';
      btn.disabled = missing.length === 0;
      btn.textContent = missing.length > 0
        ? `+ ${pack.label} (${missing.length})`
        : `✓ ${pack.label}`;
      btn.addEventListener('click', async () => {
        currentFeeds.push(...missing.map(f => ({ ...f })));
        await storage.set({ [STORAGE_KEYS.FEEDS]: currentFeeds });
        renderStarterPacks();
        renderModalFeedList();
        refreshAllFeeds(true);
      });
      packsContainer.appendChild(btn);
    });
  }

  function renderModalFeedList() {
    if (!feedList || !feedCount) return;
    feedList.innerHTML = '';
    feedCount.textContent = currentFeeds.length;

    currentFeeds.forEach((feed, idx) => {
      const status = feedStatus[feed.id];
      const isEnabled = feed.enabled !== false;
      const statusClass = !isEnabled
        ? 'status-paused'
        : status
          ? (status.ok ? 'status-ok' : 'status-err')
          : 'status-idle';
      const statusTitle = !isEnabled
        ? 'Paused'
        : status
          ? (status.ok ? 'OK' : status.error)
          : 'Pending';

      const row = document.createElement('div');
      row.className = `feed-row ${isEnabled ? '' : 'feed-row-disabled'}`;
      row.innerHTML = `
        <div class="feed-row-info">
          <span class="feed-status-dot ${statusClass}" title="${escapeHtml(statusTitle)}"></span>
          <label class="feed-toggle-wrap" title="Enable / Disable">
            <input type="checkbox" class="feed-toggle" ${isEnabled ? 'checked' : ''}>
          </label>
          <span class="source-tag source-tag-blue">${escapeHtml(feed.badge)}</span>
          <div>
            <div class="feed-row-title">${escapeHtml(feed.name)} <span class="feed-row-cat">(${escapeHtml(feed.category)})</span></div>
            <div class="feed-row-url">${escapeHtml(feed.url)}</div>
          </div>
        </div>
        <button class="btn-remove-feed" data-idx="${idx}" title="Remove source">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      `;

      row.querySelector('.feed-toggle')?.addEventListener('change', async (e) => {
        currentFeeds[idx].enabled = e.target.checked;
        await storage.set({ [STORAGE_KEYS.FEEDS]: currentFeeds });
        renderModalFeedList();
        renderEditorialLayout(document.getElementById('search-input')?.value || '');
      });

      row.querySelector('.btn-remove-feed')?.addEventListener('click', async () => {
        currentFeeds.splice(idx, 1);
        await storage.set({ [STORAGE_KEYS.FEEDS]: currentFeeds });
        renderStarterPacks();
        renderModalFeedList();
        renderEditorialLayout(document.getElementById('search-input')?.value || '');
      });

      feedList.appendChild(row);
    });
  }

  // Add Single Feed
  formAdd?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btnSubmit = document.getElementById('btn-submit-feed');
    btnSubmit.disabled = true;
    btnSubmit.textContent = '...';

    const category = document.getElementById('feed-category').value.trim();
    const name = document.getElementById('feed-name').value.trim();
    const badge = document.getElementById('feed-badge').value.trim().toUpperCase();
    const rawUrl = document.getElementById('feed-url').value.trim();
    const url = sanitizeHttpUrl(normalizeFeedUrl(rawUrl));

    if (!url) {
      alert('Invalid HTTP/HTTPS URL.');
      btnSubmit.disabled = false;
      btnSubmit.textContent = t('addBtn', currentLang);
      return;
    }

    await requestOriginPermission(url);

    const newFeed = {
      id: 'feed_' + Date.now(),
      category: category || 'Substack & Analysis',
      name,
      badge: badge || 'RSS',
      url,
      enabled: true
    };

    const result = await fetchSingleFeed(newFeed);
    if (!result.ok || result.items.length === 0) {
      alert(`Could not load RSS/Atom feed (${result.error || 'No items'}).`);
      btnSubmit.disabled = false;
      btnSubmit.textContent = t('addBtn', currentLang);
      return;
    }

    currentFeeds.push(newFeed);
    feedStatus[newFeed.id] = { ok: true, error: '' };
    await storage.set({ [STORAGE_KEYS.FEEDS]: currentFeeds });

    cachedArticles.unshift(...result.items);
    await storage.set({
      [STORAGE_KEYS.CACHE]: { timestamp: Date.now(), articles: cachedArticles }
    });

    formAdd.reset();
    btnSubmit.disabled = false;
    btnSubmit.textContent = t('addBtn', currentLang);

    renderStarterPacks();
    renderModalFeedList();
    renderEditorialLayout();
  });

  // Bulk Add
  btnBulkAdd?.addEventListener('click', async () => {
    if (!textareaBulk) return;
    const text = textareaBulk.value.trim();
    if (!text) return;

    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    let count = 0;
    const existingUrls = new Set(currentFeeds.map(f => f.url));

    lines.forEach((line, idx) => {
      const feedUrl = sanitizeHttpUrl(normalizeFeedUrl(line));
      if (feedUrl && !existingUrls.has(feedUrl)) {
        let host = 'SUB';
        try {
          host = new URL(feedUrl).hostname.replace('.substack.com', '').replace('newsletter.', '').replace('www.', '');
        } catch { /* ignore */ }
        const name = host.charAt(0).toUpperCase() + host.slice(1);
        const badge = host.slice(0, 5).toUpperCase();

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
      await storage.set({ [STORAGE_KEYS.FEEDS]: currentFeeds });
      textareaBulk.value = '';
      renderStarterPacks();
      renderModalFeedList();
      refreshAllFeeds(true);
    }
  });

  // Reset Defaults
  btnReset?.addEventListener('click', async () => {
    currentFeeds = JSON.parse(JSON.stringify(DEFAULT_FEEDS));
    await storage.set({ [STORAGE_KEYS.FEEDS]: currentFeeds });
    renderStarterPacks();
    renderModalFeedList();
    refreshAllFeeds(true);
  });

  // Export JSON
  btnExport?.addEventListener('click', () => {
    const data = JSON.stringify({ feeds: currentFeeds, city: currentCity }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'minimal-news-tab-config.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  // Import JSON / OPML
  btnImport?.addEventListener('click', () => fileImport?.click());
  fileImport?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const content = ev.target.result;
        if (file.name.endsWith('.json') || content.trim().startsWith('[') || content.trim().startsWith('{')) {
          const parsed = JSON.parse(content);
          const importedFeeds = Array.isArray(parsed) ? parsed : parsed.feeds;
          if (Array.isArray(importedFeeds)) {
            currentFeeds = importedFeeds
              .map(f => ({ ...f, url: sanitizeHttpUrl(f.url) }))
              .filter(f => f.url);
            if (parsed.city && typeof parsed.city.latitude === 'number') {
              currentCity = parsed.city;
              await storage.set({ [STORAGE_KEYS.WEATHER_CITY]: currentCity });
              fetchWeather(currentCity, true, currentLang);
            }
            await storage.set({ [STORAGE_KEYS.FEEDS]: currentFeeds });
            renderStarterPacks();
            renderModalFeedList();
            refreshAllFeeds(true);
            return;
          }
        }

        if (file.name.endsWith('.opml') || file.name.endsWith('.xml') || content.includes('<opml')) {
          const doc = new DOMParser().parseFromString(content, 'text/xml');
          const outlines = Array.from(doc.querySelectorAll('outline[xmlUrl]'));
          const existingUrls = new Set(currentFeeds.map(f => f.url));
          let added = 0;

          outlines.forEach((o, i) => {
            const xmlUrl = sanitizeHttpUrl(o.getAttribute('xmlUrl'));
            const title = (o.getAttribute('title') || o.getAttribute('text') || 'Substack').trim();
            if (xmlUrl && !existingUrls.has(xmlUrl)) {
              const badge = title.split(/\s+/).map(w => w[0]).join('').slice(0, 5).toUpperCase() || 'RSS';
              currentFeeds.push({
                id: 'opml_' + Date.now() + '_' + i,
                category: 'Substack & Analysis',
                name: title,
                badge,
                url: xmlUrl,
                enabled: true
              });
              existingUrls.add(xmlUrl);
              added++;
            }
          });

          if (added > 0) {
            await storage.set({ [STORAGE_KEYS.FEEDS]: currentFeeds });
            renderStarterPacks();
            renderModalFeedList();
            refreshAllFeeds(true);
          }
          return;
        }

        alert('Unsupported file format (.json or .opml).');
      } catch (err) {
        alert('Import error: ' + err.message);
      }
    };
    reader.readAsText(file);
  });
}

/* -------------------------------------------------------------
 * Initialization
 * ----------------------------------------------------------- */
async function init() {
  const stored = await storage.get([
    STORAGE_KEYS.FEEDS,
    STORAGE_KEYS.CACHE,
    STORAGE_KEYS.READ,
    STORAGE_KEYS.WEATHER_CITY,
    STORAGE_KEYS.LANG,
    STORAGE_KEYS.VERSION
  ]);

  currentLang = stored[STORAGE_KEYS.LANG] === 'vi' ? 'vi' : 'en';
  if (stored[STORAGE_KEYS.WEATHER_CITY] && typeof stored[STORAGE_KEYS.WEATHER_CITY].latitude === 'number') {
    currentCity = stored[STORAGE_KEYS.WEATHER_CITY];
  }

  applyI18n();
  updateClock();
  setInterval(updateClock, 1000);
  fetchWeather(currentCity, false, currentLang);

  let feedsUpdated = false;
  if (stored[STORAGE_KEYS.FEEDS] && Array.isArray(stored[STORAGE_KEYS.FEEDS]) && stored[STORAGE_KEYS.FEEDS].length > 0) {
    currentFeeds = stored[STORAGE_KEYS.FEEDS];
  } else {
    currentFeeds = JSON.parse(JSON.stringify(DEFAULT_FEEDS));
    await storage.set({
      [STORAGE_KEYS.FEEDS]: currentFeeds,
      [STORAGE_KEYS.VERSION]: CURRENT_VERSION
    });
    feedsUpdated = true;
  }

  if (stored[STORAGE_KEYS.READ] && Array.isArray(stored[STORAGE_KEYS.READ])) {
    readLinks = new Set(stored[STORAGE_KEYS.READ]);
  }

  setupSearchAndNavigation();
  setupSettingsModal();
  await updatePermissionBanner();

  document.getElementById('btn-grant-rss-perm')?.addEventListener('click', async () => {
    const granted = await requestAllRssPermissions();
    if (granted) {
      await updatePermissionBanner();
      refreshAllFeeds(true);
    }
  });

  document.getElementById('btn-refresh')?.addEventListener('click', () => {
    fetchWeather(currentCity, true, currentLang);
    refreshAllFeeds(true);
  });

  const cacheData = stored[STORAGE_KEYS.CACHE];
  if (!feedsUpdated && cacheData && Array.isArray(cacheData.articles) && cacheData.articles.length > 0) {
    cachedArticles = cacheData.articles;
    renderEditorialLayout();
    if (Date.now() - cacheData.timestamp > CACHE_TTL_MS) {
      refreshAllFeeds(false);
    }
  } else {
    refreshAllFeeds(true);
  }
}

document.addEventListener('DOMContentLoaded', init);

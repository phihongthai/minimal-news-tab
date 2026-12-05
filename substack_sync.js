/**
 * Minimal News Tab - Substack Auto Sync
 * Runs directly inside Substack web pages with user's active session.
 */
(async function() {
  try {
    const res = await fetch('https://substack.com/api/v1/subscriptions', {
      credentials: 'include'
    });
    if (!res.ok) return;

    const data = await res.json();
    const list = data.subscriptions || (Array.isArray(data) ? data : []);
    if (!list || list.length === 0) return;

    const blockedSubdomains = new Set(['viethustler']);

    const newFeeds = list
      .filter(s => {
        const pub = s.publication || s;
        const sub = (pub.subdomain || '').toLowerCase();
        const domain = (pub.custom_domain || '').toLowerCase();
        return !blockedSubdomains.has(sub) && !domain.includes('viethustler');
      })
      .map((s, i) => {
      const pub = s.publication || s;
      const base = pub.custom_domain ? `https://${pub.custom_domain}` : `https://${pub.subdomain}.substack.com`;
      const name = pub.name || pub.subdomain || 'Substack';
      const badge = name.split(/\s+/).map(w => w[0]).join('').slice(0, 5).toUpperCase() || 'SUB';

      return {
        id: 'sub_auto_' + (pub.id || i),
        category: 'Substack & Analysis',
        name,
        badge,
        url: base.replace(/\/+$/, '') + '/feed',
        enabled: true
      };
    });

    chrome.storage.local.get(['mnt_feeds'], (stored) => {
      const existing = stored.mnt_feeds || [];
      const existingUrls = new Set(existing.map(f => f.url));
      const toAdd = newFeeds.filter(f => !existingUrls.has(f.url));

      if (toAdd.length > 0) {
        const updated = [...existing, ...toAdd];
        // Save feeds and clear cache so New Tab refreshes fresh articles
        chrome.storage.local.set({ mnt_feeds: updated }, () => {
          chrome.storage.local.remove(['mnt_cache'], () => {
            showSyncNotification(toAdd.length);
          });
        });
      }
    });
  } catch (err) {
    console.warn('[Minimal News Tab] Substack sync error:', err);
  }

  function showSyncNotification(count) {
    const toast = document.createElement('div');
    toast.textContent = `✓ Minimal News Tab: Đã đồng bộ ${count} kênh Substack mới!`;
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #0e1524;
      color: #38bdf8;
      border: 1px solid #19253c;
      box-shadow: 0 10px 25px rgba(0,0,0,0.5);
      padding: 12px 18px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      font-family: -apple-system, sans-serif;
      z-index: 999999;
      animation: fadeIn 0.3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4500);
  }
})();

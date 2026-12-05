/**
 * Storage Abstraction & Cache/History Pruning
 */

export const STORAGE_KEYS = {
  FEEDS: 'mnt_feeds',
  CACHE: 'mnt_cache',
  READ: 'mnt_read_links',
  WEATHER_CACHE: 'mnt_weather_cache',
  WEATHER_CITY: 'mnt_weather_city',
  LANG: 'mnt_lang',
  VERSION: 'mnt_version'
};

export const CURRENT_VERSION = '1.1.0';
export const CACHE_TTL_MS = 10 * 60 * 1000;
export const WEATHER_CACHE_TTL_MS = 30 * 60 * 1000;
const MAX_READ_LINKS = 500;

export const storage = {
  async get(keys) {
    return new Promise((resolve) => {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(keys, (res) => resolve(res || {}));
      } else {
        const res = {};
        for (const k of keys) {
          try {
            const val = localStorage.getItem(k);
            if (val !== null) res[k] = JSON.parse(val);
          } catch { /* ignore */ }
        }
        resolve(res);
      }
    });
  },

  async set(obj) {
    return new Promise((resolve) => {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set(obj, () => resolve());
      } else {
        for (const [k, v] of Object.entries(obj)) {
          try {
            localStorage.setItem(k, JSON.stringify(v));
          } catch { /* ignore */ }
        }
        resolve();
      }
    });
  }
};

/**
 * Keeps only the most recent MAX_READ_LINKS entries so storage does not grow unboundedly.
 */
export function pruneReadLinks(readSet) {
  const arr = Array.from(readSet);
  if (arr.length <= MAX_READ_LINKS) return arr;
  return arr.slice(arr.length - MAX_READ_LINKS);
}

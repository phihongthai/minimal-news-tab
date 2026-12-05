/**
 * Weather & City Geocoding (Open-Meteo)
 */

import { storage, STORAGE_KEYS, WEATHER_CACHE_TTL_MS } from './storage.js';
import { DEFAULT_CITY } from './presets.js';
import { escapeHtml } from './utils.js';
import { t } from './i18n.js';

const WEATHER_SVGS = {
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" width="100%" height="100%"><circle cx="12" cy="12" r="5" fill="#f59e0b"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  'sun-cloud': `<svg viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" width="100%" height="100%"><circle cx="8" cy="8" r="4" fill="#f59e0b" stroke="#f59e0b"/><path d="M17 19H7a5 5 0 0 1 0-10 6 6 0 0 1 11.5 2A4.5 4.5 0 0 1 17 19z" fill="#1e293b"/></svg>`,
  cloud: `<svg viewBox="0 0 24 24" fill="#1e293b" stroke="#94a3b8" stroke-width="2" width="100%" height="100%"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`,
  rain: `<svg viewBox="0 0 24 24" fill="#0f172a" stroke="#38bdf8" stroke-width="2" width="100%" height="100%"><path d="M19 12h-1.26A6 6 0 1 0 9 18h10a4 4 0 0 0 0-8z"/><line x1="8" y1="20" x2="7" y2="24"/><line x1="12" y1="20" x2="11" y2="24"/><line x1="16" y1="20" x2="15" y2="24"/></svg>`,
  thunder: `<svg viewBox="0 0 24 24" fill="#0f172a" stroke="#c084fc" stroke-width="2" width="100%" height="100%"><path d="M19 11h-1.26A6 6 0 1 0 9 17h10a4 4 0 0 0 0-8z"/><polygon points="13 14 10 19 14 19 11 24" fill="#fbbf24" stroke="#fbbf24"/></svg>`
};

function getWeatherInfo(code, lang = 'en') {
  const isVi = lang === 'vi';
  if (code === 0) return { label: isVi ? 'Quang đãng' : 'Clear sky', icon: 'sun' };
  if (code <= 2) return { label: isVi ? 'Ít mây / Nắng' : 'Partly cloudy', icon: 'sun-cloud' };
  if (code === 3) return { label: isVi ? 'Nhiều mây' : 'Overcast', icon: 'cloud' };
  if (code >= 51 && code <= 82) return { label: isVi ? 'Mưa rải rác' : 'Rain', icon: 'rain' };
  if (code >= 95) return { label: isVi ? 'Giông bão' : 'Thunderstorm', icon: 'thunder' };
  return { label: isVi ? 'Nhiều mây' : 'Cloudy', icon: 'cloud' };
}

export async function searchCities(query) {
  const q = (query || '').trim();
  if (q.length < 2) return [];
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en&format=json`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results || []).map(r => ({
      name: r.name,
      country: r.country || r.admin1 || '',
      latitude: r.latitude,
      longitude: r.longitude
    }));
  } catch {
    return [];
  }
}

export async function fetchWeather(city = DEFAULT_CITY, force = false, lang = 'en') {
  const activeCity = city && typeof city.latitude === 'number' ? city : DEFAULT_CITY;
  const cityEl = document.getElementById('wc-city-label');
  if (cityEl) cityEl.textContent = activeCity.name.toUpperCase();

  try {
    const stored = await storage.get([STORAGE_KEYS.WEATHER_CACHE]);
    const cache = stored[STORAGE_KEYS.WEATHER_CACHE];
    const sameCity = cache && cache.cityName === activeCity.name;

    if (!force && sameCity && Date.now() - cache.timestamp < WEATHER_CACHE_TTL_MS && cache.data) {
      renderWeather(cache.data, lang);
      return;
    }

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(activeCity.latitude)}&longitude=${encodeURIComponent(activeCity.longitude)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Weather API error');
    const data = await res.json();

    await storage.set({
      [STORAGE_KEYS.WEATHER_CACHE]: {
        timestamp: Date.now(),
        cityName: activeCity.name,
        data
      }
    });
    renderWeather(data, lang);
  } catch (err) {
    console.warn('[Minimal News] Weather error:', err.message);
  }
}

function renderWeather(data, lang = 'en') {
  if (!data || !data.current) return;
  const cur = data.current;
  const daily = data.daily;

  const currentInfo = getWeatherInfo(cur.weather_code, lang);
  const elTemp = document.getElementById('wc-temp');
  const elCond = document.getElementById('wc-condition');
  const elMeta = document.getElementById('wc-meta-sub');
  const elIcon = document.getElementById('wc-icon');

  if (elTemp) elTemp.textContent = Math.round(cur.temperature_2m);
  if (elCond) elCond.textContent = currentInfo.label;
  if (elMeta) {
    elMeta.textContent = `${t('feelsLike', lang)} ${Math.round(cur.apparent_temperature)}° • ${t('humidity', lang)} ${cur.relative_humidity_2m}% • ${t('wind', lang)} ${Math.round(cur.wind_speed_10m)}km/h`;
  }
  if (elIcon) elIcon.innerHTML = WEATHER_SVGS[currentInfo.icon] || WEATHER_SVGS.cloud;

  const forecastContainer = document.getElementById('wc-forecast');
  if (forecastContainer && daily && daily.time) {
    forecastContainer.innerHTML = '';
    const dayNames = lang === 'vi'
      ? ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    daily.time.forEach((dateStr, idx) => {
      const dateObj = new Date(dateStr + 'T00:00:00');
      const isToday = idx === 0;
      const dayLabel = isToday ? t('today', lang) : dayNames[dateObj.getDay()];
      const maxT = Math.round(daily.temperature_2m_max[idx]);
      const minT = Math.round(daily.temperature_2m_min[idx]);
      const rainProb = daily.precipitation_probability_max[idx] || 0;

      const chip = document.createElement('div');
      chip.className = `wc-chip ${isToday ? 'is-today' : ''}`;
      chip.title = `${dateStr}: ${maxT}°C / ${minT}°C (${rainProb}%)`;
      chip.innerHTML = `
        <span class="wc-chip-day">${escapeHtml(dayLabel)}</span>
        <span class="wc-chip-temps">${maxT}°<span class="wc-chip-min">/${minT}°</span></span>
        ${rainProb > 25 ? '<span style="color: var(--accent-blue);">💧</span>' : ''}
      `;
      forecastContainer.appendChild(chip);
    });
  }
}

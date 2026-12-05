# Minimal News Tab

High-signal, zero-bloat New Tab RSS/Substack reader and local weather dashboard built for Chrome (Manifest V3).

## Features
- **Editorial Layout**: Hero Spotlight, 2-column Deep Dives grid with excerpts, and a tabbed right rail (`Systems & Dev`, `Markets & Macro`, `Indie & Creator`).
- **Curated Starter Packs**: 1-click packs for Systems & Engineering, AI & LLM Engineering, Science/Math Visuals, Finance & Valuation, and Indie Hacking.
- **Local Weather Strip**: Live temperature, condition, and 7-day forecast via Open-Meteo with customizable city search.
- **Privacy-First & CWS-Ready**: Zero trackers, zero backend servers, `optional_host_permissions` granted on demand, XSS-sanitized rendering, and EN/VI localization.
- **Backup & Restore**: Import/Export JSON configs and OPML feed lists, plus per-feed enable/disable toggles and live fetch status dots.

## Architecture
- `manifest.json` — Manifest V3 with `_locales` (`en`, `vi`), `storage`, and `optional_host_permissions`.
- `newtab.html` / `newtab.css` — New Tab dashboard UI.
- `js/newtab.js` — App initialization, editorial renderer, settings modal.
- `js/rss.js` — RSS/Atom parser, timeout handling, and optional host permission requests.
- `js/weather.js` — Open-Meteo weather & geocoding client.
- `js/presets.js` — Curated Starter Packs.
- `js/storage.js` — `chrome.storage.local` wrapper with read-history pruning.
- `js/utils.js` — HTML escaping, HTTP/HTTPS URL sanitization, safe HTML stripping.
- `js/i18n.js` — EN/VI UI strings.

## Package for Chrome Web Store
```bash
zip -r minimal-news-tab.zip manifest.json newtab.html newtab.css icons/ _locales/ js/
```

/**
 * Curated Starter Packs & Default Feeds (Public / CWS-Ready)
 */

export const DEFAULT_CITY = {
  name: 'Hanoi',
  country: 'Vietnam',
  latitude: 21.0285,
  longitude: 105.8542
};

export const STARTER_PACKS = [
  {
    id: 'tech_systems',
    label: 'Systems & Engineering',
    feeds: [
      { id: 'hn', category: 'Systems & Security', name: 'Hacker News', badge: 'HN', url: 'https://news.ycombinator.com/rss', enabled: true },
      { id: 'ars', category: 'Systems & Security', name: 'Ars Technica', badge: 'ARS', url: 'https://feeds.arstechnica.com/arstechnica/index', enabled: true },
      { id: 'reg', category: 'Systems & Security', name: 'The Register', badge: 'REG', url: 'https://www.theregister.com/headlines.atom', enabled: true },
      { id: 'krebs', category: 'Systems & Security', name: 'Krebs on Security', badge: 'KREBS', url: 'https://krebsonsecurity.com/feed/', enabled: true },
      { id: 'danluu', category: 'Systems & Security', name: 'Dan Luu', badge: 'DAN', url: 'https://danluu.com/atom.xml', enabled: true },
      { id: 'mitchellh', category: 'Systems & Security', name: 'Mitchell Hashimoto', badge: 'MITCH', url: 'https://mitchellh.com/feed.xml', enabled: true },
      { id: '404media', category: 'Systems & Security', name: '404 Media', badge: '404', url: 'https://www.404media.co/rss/', enabled: true },
      { id: 'pragmatic', category: 'Substack & Analysis', name: 'Pragmatic Engineer', badge: 'PRAG', url: 'https://newsletter.pragmaticengineer.com/feed', enabled: true },
      { id: 'bytebytego', category: 'Substack & Analysis', name: 'ByteByteGo', badge: 'BBGO', url: 'https://blog.bytebytego.com/feed', enabled: true },
      { id: 'cloudflare', category: 'Substack & Analysis', name: 'Cloudflare Blog', badge: 'CF', url: 'https://blog.cloudflare.com/rss/', enabled: true }
    ]
  },
  {
    id: 'ai_engineering',
    label: 'AI & LLM Engineering',
    feeds: [
      { id: 'simonwillison', category: 'Engineering & Craft', name: 'Simon Willison', badge: 'SIMON', url: 'https://simonwillison.net/atom/entries/', enabled: true },
      { id: 'latentspace', category: 'Substack & Analysis', name: 'Latent Space', badge: 'LATENT', url: 'https://www.latent.space/feed', enabled: true },
      { id: 'oneusefulthing', category: 'Substack & Analysis', name: 'One Useful Thing', badge: 'MOLLICK', url: 'https://www.oneusefulthing.org/feed', enabled: true }
    ]
  },
  {
    id: 'science_visuals',
    label: 'Science, Math & Visuals',
    feeds: [
      { id: 'quantamagazine', category: 'Engineering & Craft', name: 'Quanta Magazine', badge: 'QUANTA', url: 'https://www.quantamagazine.org/feed/', enabled: true },
      { id: 'flowingdata', category: 'Engineering & Craft', name: 'FlowingData', badge: 'DATA', url: 'https://flowingdata.com/feed', enabled: true },
      { id: 'ciechanowski', category: 'Engineering & Craft', name: 'Bartosz Ciechanowski', badge: 'BART', url: 'https://ciechanow.ski/atom.xml', enabled: true }
    ]
  },
  {
    id: 'finance_macro',
    label: 'Finance, Valuation & Macro',
    feeds: [
      { id: 'damodaran', category: 'Substack & Analysis', name: 'Aswath Damodaran', badge: 'VALU', url: 'https://aswathdamodaran.blogspot.com/feeds/posts/default', enabled: true },
      { id: 'astralcodexten', category: 'Substack & Analysis', name: 'Astral Codex Ten', badge: 'ACX', url: 'https://astralcodexten.substack.com/feed', enabled: true },
      { id: 'mw', category: 'Markets & Macro', name: 'MarketWatch', badge: 'MW', url: 'https://feeds.content.dowjones.io/public/rss/mw_realtimeheadlines', enabled: true },
      { id: 'wsj', category: 'Markets & Macro', name: 'WSJ World', badge: 'WSJ', url: 'https://feeds.a.dj.com/rss/RSSWorldNews.xml', enabled: true }
    ]
  },
  {
    id: 'indie_creator',
    label: 'Indie Hacking & Solopreneur',
    feeds: [
      { id: 'tonydinh', category: 'Indie & Creator', name: 'Tony Dinh', badge: 'TONY', url: 'https://news.tonydinh.com/feed', enabled: true },
      { id: 'levelsio', category: 'Indie & Creator', name: 'Pieter Levels', badge: 'NOMAD', url: 'https://levels.io/rss/', enabled: true },
      { id: 'creatorscience', category: 'Indie & Creator', name: 'Creator Science', badge: 'CREATOR', url: 'https://creatorscience.com/feed/', enabled: true },
      { id: 'nichepursuits', category: 'Indie & Creator', name: 'Niche Pursuits', badge: 'MMO', url: 'https://www.nichepursuits.com/feed/', enabled: true }
    ]
  }
];

export const DEFAULT_FEEDS = STARTER_PACKS.flatMap(pack => pack.feeds);

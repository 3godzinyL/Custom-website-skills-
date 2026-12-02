#!/usr/bin/env node
// Site census for competitor research — Node 18+, no dependencies.
//
// For each public site it fetches ONLY the home page, robots.txt and the sitemap files
// (≤ 30 requests per site, polite delay) and reports:
//   - stack: shop/CMS platform, payment, shipping, consent, chat, review, analytics and
//     marketing scripts seen on the home page
//   - metadata: title, description, language, hreflang count, Open Graph, JSON-LD @types,
//     llms.txt, AI-crawler rules in robots.txt
//   - sitemap census: URL count, share by first path segment, share by PAGE TYPE (blog,
//     product, category, location, pricing, comparison, case study, help, legal…),
//     content freshness (share of URLs with lastmod in the last 90 days)
// Turns "this competitor has a lot of content" into numbers. Signatures are heuristics:
// confirm anything important in the browser (view-source, Network tab, BuiltWith).
//
// Usage:
//   node site-census.mjs https://competitor.pl https://leader.com [--out census.json]
//                        [--delay 400] [--max-urls 30000]
//   node site-census.mjs --selftest

import http from 'node:http';
import zlib from 'node:zlib';
import fs from 'node:fs';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 && args[i + 1] !== undefined ? args[i + 1] : d; };
const DELAY = Number(opt('--delay', 400));
const MAX_URLS = Number(opt('--max-urls', 30000));
const UA = 'website-strategist/site-census (public pages only; research)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// [name, regex tested on lowercase HTML + response headers]
const SIG = {
  platform: [
    ['Shopify', /cdn\.shopify\.com|shopify\.theme|x-shopid|x-shopify-stage|myshopify\.com/],
    ['WooCommerce', /wp-content\/plugins\/woocommerce|class=["'][^"']*woocommerce|woocommerce_/],
    ['PrestaShop', /name=["']generator["'] content=["']prestashop|var prestashop\s*=|\/modules\/ps_|\/themes\/[\w-]+\/assets\/cache\/(theme|bottom)-/],
    ['Shoper', /shoper\.pl|shopercdn|dshop\.pl|data-shoper|shoper-?(store|theme)/],
    ['IdoSell (IAI-Shop)', /idosell|iai-shop|\/gfx\/(pol|eng)\//],
    ['Sky-Shop', /sky-shop/],
    ['Magento', /magento_|\/static\/version\d+|mage\/cookies/],
    ['BigCommerce', /bigcommerce\.com|cdn11\.bigcommerce/],
    ['Wix', /wixstatic\.com|x-wix-|wix\.com\/website/],
    ['Squarespace', /squarespace\.com|static1\.squarespace/],
    ['Webflow', /webflow\.com|data-wf-(page|site)/],
    ['Medusa / Saleor (headless)', /medusajs|saleor/],
    ['WordPress', /wp-content|wp-includes|name=["']generator["'] content=["']wordpress/],
    ['Next.js', /\/_next\/|__next_data__/],
    ['Nuxt', /\/_nuxt\/|__nuxt__/],
    ['Astro', /astro-island|data-astro/],
    ['Gatsby', /gatsby-/],
  ],
  payment: [
    ['Przelewy24', /przelewy24|p24\./], ['PayU', /payu\./], ['Tpay', /tpay\./], ['Autopay / Blue Media', /autopay|bluemedia/], ['PayNow (mBank)', /paynow\./], ['imoje (ING)', /imoje/],
    ['BLIK', /blik/], ['Stripe', /js\.stripe\.com|stripe\.com\/v3/], ['PayPal', /paypal\.com|paypalobjects/], ['Apple Pay / Google Pay', /apple-pay|applepay|google\.com\/pay|googlepay/],
    ['Klarna', /klarna/], ['PayPo', /paypo/], ['Twisto', /twisto/], ['mRaty / Santander Raty', /mraty|santander.*raty|raty/],
  ],
  shipping: [
    ['InPost (Paczkomaty)', /inpost|geowidget|easypack/], ['DPD', /dpd\./], ['Furgonetka', /furgonetka/], ['Apaczka', /apaczka/], ['Orlen Paczka', /orlen.?paczka/], ['DHL', /dhl\./], ['UPS', /ups\.com/], ['Packeta', /packeta|zasilkovna/],
  ],
  consent: [
    ['Cookiebot', /cookiebot/], ['Usercentrics', /usercentrics/], ['OneTrust', /onetrust|cookielaw/], ['CookieYes', /cookieyes/], ['Complianz', /complianz/], ['iubenda', /iubenda/], ['CookieFirst', /cookiefirst/], ['Cookie Script', /cookie-script/], ['CookieHub', /cookiehub/],
  ],
  chat: [
    ['Tidio', /tidio/], ['Intercom', /intercom/], ['Crisp', /crisp\.chat/], ['LiveChat', /livechatinc|livechat/], ['Zendesk', /zendesk|zdassets/], ['HubSpot', /hubspot|hs-scripts/], ['Tawk.to', /tawk\.to/], ['Drift', /drift\.com/], ['Freshchat', /freshchat/],
  ],
  reviews: [
    ['TrustMate', /trustmate/], ['Opineo', /opineo/], ['Trusted Shops', /trustedshops/], ['Ceneo', /ceneo/], ['Yotpo', /yotpo/], ['Judge.me', /judge\.me/], ['Loox', /loox/], ['Okendo', /okendo/], ['Trustpilot', /trustpilot/], ['Google reviews widget', /elfsight|google.*reviews/],
  ],
  analytics: [
    ['Google Tag Manager', /googletagmanager\.com\/gtm/], ['Google Analytics / gtag', /gtag\/js|google-analytics\.com/], ['Meta Pixel', /connect\.facebook\.net|fbq\(/], ['TikTok Pixel', /analytics\.tiktok/], ['Hotjar', /hotjar/], ['Microsoft Clarity', /clarity\.ms/], ['Plausible', /plausible\.io/], ['Matomo', /matomo|piwik/], ['PostHog', /posthog/], ['Klaviyo', /klaviyo/], ['SALESmanago', /salesmanago/], ['FreshMail', /freshmail/], ['GetResponse', /getresponse/], ['MailerLite', /mailerlite/], ['SMSAPI', /smsapi/],
  ],
};

const PAGE_TYPES = [
  ['produkt', /\/(produkt|product|products|item|towar|oferta)\/|\/p\/[\w-]+|-p\d+(\.|$)/i],
  ['kategoria', /\/(kategori[ae]|category|categories|collections?|kolekcje|c)\/|\/(sklep|shop)\/[^/]+\/?$/i],
  ['blog / poradnik', /\/(blog|artykul[iy]?|poradnik[i]?|aktualnosci|news|magazyn|baza-wiedzy|knowledge|articles?|guides?|wiedza|porady)\//i],
  ['lokalizacja / miasto', /\/(lokalizacje|miasta|oddzialy|salony|stores?|locations?|cities|w-miescie|obszar|zasieg)\//i],
  ['cennik / plany', /\/(cennik|pricing|plans?|prices?|oferta-cenowa|koszty)(\/|$)/i],
  ['porównanie / alternatywy', /(\/|-)(vs|versus|alternatyw\w*|alternatives?|porownanie|comparison|compare)(\/|-|$)/i],
  ['realizacje / case study', /\/(realizacje|portfolio|case-?stud\w*|referencje|klienci|customers?|projekty|przed-i-po)(\/|$)/i],
  ['pomoc / FAQ / docs', /\/(faq|pomoc|help|support|docs?|dokumentacja|centrum-pomocy|jak-kupowac)(\/|$)/i],
  ['prawne', /\/(regulamin|polityka|privacy|terms|cookies?|rodo|zwroty|reklamacje|odstapienie|dostawa-i-platnosc|warunki)/i],
  ['o nas / kontakt', /\/(o-nas|about|kontakt|contact|zespol|team|kariera|careers)(\/|$)/i],
];

async function get(url, ms = 12000) {
  const ac = new AbortController(); const t = setTimeout(() => ac.abort(), ms);
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,application/xml,*/*' }, redirect: 'follow', signal: ac.signal });
    let buf = Buffer.from(await r.arrayBuffer());
    if (buf.length > 2 && buf[0] === 0x1f && buf[1] === 0x8b) { try { buf = zlib.gunzipSync(buf); } catch { /* keep raw */ } }
    return { status: r.status, headers: Object.fromEntries(r.headers), text: buf.subarray(0, 4_000_000).toString('utf8'), url: r.url };
  } catch (e) { return { status: 0, headers: {}, text: '', error: String(e.message || e), url }; } finally { clearTimeout(t); }
}

function detect(group, hay) { return SIG[group].filter(([, re]) => re.test(hay)).map(([n]) => n); }

async function census(site) {
  const origin = new URL(site.includes('://') ? site : `https://${site}`).origin;
  const out = { site: origin, requests: 0, notes: [] };
  const fetchPoliteSleep = async (u) => { out.requests++; const r = await get(u); await sleep(DELAY); return r; };
  const home = await fetchPoliteSleep(origin + '/');
  if (!home.status) { out.notes.push(`home page not reachable: ${home.error}`); return out; }
  const html = home.text; const hay = (html + '\n' + JSON.stringify(home.headers)).toLowerCase();
  out.finalUrl = home.url; out.status = home.status;
  out.stack = {}; for (const g of Object.keys(SIG)) out.stack[g] = detect(g, hay);
  const m = (re) => (html.match(re) || [])[1]?.trim();
  out.meta = {
    title: m(/<title[^>]*>([^<]{0,200})</i), description: m(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']{0,300})/i) || m(/<meta[^>]+content=["']([^"']{0,300})["'][^>]+name=["']description["']/i),
    lang: m(/<html[^>]+lang=["']([^"']+)/i), hreflang: (html.match(/hreflang=/gi) || []).length, openGraph: /property=["']og:title["']/i.test(html),
    jsonLdTypes: [...new Set([...html.matchAll(/"@type"\s*:\s*"([A-Za-z]+)"/g)].map((x) => x[1]))].slice(0, 15),
    generator: m(/<meta[^>]+name=["']generator["'][^>]+content=["']([^"']+)/i),
  };
  const robots = await fetchPoliteSleep(origin + '/robots.txt');
  const sitemaps = robots.status === 200 ? [...robots.text.matchAll(/^\s*sitemap:\s*(\S+)/gim)].map((x) => x[1]) : [];
  const ai = ['GPTBot', 'ClaudeBot', 'anthropic-ai', 'CCBot', 'Google-Extended', 'PerplexityBot', 'Bytespider'];
  out.robots = { present: robots.status === 200, aiCrawlersBlocked: robots.status === 200 ? ai.filter((b) => new RegExp(`user-agent:\\s*${b}[\\s\\S]{0,80}?disallow:\\s*/\\s*$`, 'im').test(robots.text)) : [] };
  const llms = await fetchPoliteSleep(origin + '/llms.txt'); out.llmsTxt = llms.status === 200 && !/<html/i.test(llms.text.slice(0, 200));
  // sitemaps
  const queue = sitemaps.length ? sitemaps.slice(0, 4) : [origin + '/sitemap.xml', origin + '/sitemap_index.xml'];
  const urls = []; const seenMaps = new Set(); let files = 0;
  while (queue.length && files < 8 && urls.length < MAX_URLS && out.requests < 30) {
    const u = queue.shift(); if (seenMaps.has(u)) continue; seenMaps.add(u);
    let origin2; try { origin2 = new URL(u).origin; } catch { continue; } if (origin2 !== origin && !u.startsWith(origin)) continue;
    const r = await fetchPoliteSleep(u); if (r.status !== 200 || !/<(urlset|sitemapindex)/i.test(r.text)) continue; files++;
    if (/<sitemapindex/i.test(r.text)) { for (const x of r.text.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) queue.push(x[1]); continue; }
    for (const x of r.text.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const loc = (x[1].match(/<loc>\s*([^<\s]+)\s*<\/loc>/) || [])[1]; if (!loc) continue;
      urls.push({ loc, lastmod: (x[1].match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/) || [])[1] });
      if (urls.length >= MAX_URLS) break;
    }
  }
  out.sitemap = { files, urls: urls.length };
  if (urls.length) {
    const seg = {}; const types = {}; let fresh = 0; let dated = 0; const now = Date.now();
    for (const { loc, lastmod } of urls) {
      let p; try { p = new URL(loc).pathname; } catch { continue; }
      const s = '/' + (p.split('/')[1] || ''); seg[s] = (seg[s] || 0) + 1;
      const t = (PAGE_TYPES.find(([, re]) => re.test(p)) || ['inne'])[0]; types[t] = (types[t] || 0) + 1;
      if (lastmod) { dated++; const d = Date.parse(lastmod); if (d && now - d < 90 * 86400000) fresh++; }
    }
    const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => ({ key: k, n: v, pct: Math.round((v / urls.length) * 100) }));
    out.sitemap.topSegments = top(seg, 12); out.sitemap.pageTypes = top(types, 12);
    out.sitemap.lastmodCoverage = Math.round((dated / urls.length) * 100); out.sitemap.freshPct90d = dated ? Math.round((fresh / dated) * 100) : null;
  } else out.notes.push('no sitemap found or empty (the site may use another path — check robots.txt and the page source)');
  return out;
}

function print(r) {
  console.log(`\n# ${r.site}${r.finalUrl && r.finalUrl !== r.site + '/' ? ` → ${r.finalUrl}` : ''} (${r.requests} requests)`);
  if (!r.stack) { r.notes.forEach((n) => console.log('  ' + n)); return; }
  const row = (k, v) => v && v.length && console.log(`  ${k.padEnd(11)} ${Array.isArray(v) ? v.join(', ') : v}`);
  row('platform', r.stack.platform); row('payments', r.stack.payment); row('shipping', r.stack.shipping); row('consent', r.stack.consent);
  row('chat', r.stack.chat); row('reviews', r.stack.reviews); row('analytics', r.stack.analytics);
  console.log(`  meta        ${r.meta.title || '(no title)'} · lang ${r.meta.lang || '?'} · hreflang ${r.meta.hreflang} · OG ${r.meta.openGraph ? 'yes' : 'no'} · JSON-LD ${r.meta.jsonLdTypes.join('/') || 'none'}`);
  console.log(`  ai/robots   llms.txt ${r.llmsTxt ? 'yes' : 'no'} · AI crawlers blocked: ${r.robots.aiCrawlersBlocked.join(', ') || 'none'}`);
  if (r.sitemap?.urls) {
    console.log(`  sitemap     ${r.sitemap.urls} URLs in ${r.sitemap.files} file(s) · lastmod on ${r.sitemap.lastmodCoverage}% · updated in last 90 days: ${r.sitemap.freshPct90d ?? 'n/a'}%`);
    console.log('  page types  ' + r.sitemap.pageTypes.map((t) => `${t.key} ${t.n} (${t.pct}%)`).join(' · '));
    console.log('  sections    ' + r.sitemap.topSegments.slice(0, 8).map((t) => `${t.key} ${t.n}`).join(' · '));
  }
  r.notes.forEach((n) => console.log('  note: ' + n));
}

async function selftest() {
  const gz = zlib.gzipSync(Buffer.from(`<?xml version="1.0"?><urlset>${Array.from({ length: 6 }, (_, i) => `<url><loc>http://x/blog/post-${i}</loc><lastmod>${new Date(Date.now() - i * 86400000).toISOString()}</lastmod></url>`).join('')}</urlset>`));
  const srv = http.createServer((req, res) => {
    const base = `http://127.0.0.1:${srv.address().port}`;
    const send = (type, body, h = {}) => { res.writeHead(200, { 'content-type': type, ...h }); res.end(body); };
    if (req.url === '/') return send('text/html', '<html lang="pl"><head><title>Sklep testowy</title><meta name="description" content="opis"><script src="https://cdn.shopify.com/s/x.js"></script><script src="https://js.stripe.com/v3/"></script><script>geowidget inpost przelewy24 blik</script><script src="https://cdn.cookiebot.com/uc.js"></script><script type="application/ld+json">{"@type":"Product"}</script></head><body>Tidio</body></html>', { 'x-shopid': '1' });
    if (req.url === '/robots.txt') return send('text/plain', `User-agent: GPTBot\nDisallow: /\n\nSitemap: ${base}/sitemap_index.xml\n`);
    if (req.url === '/sitemap_index.xml') return send('application/xml', `<sitemapindex><sitemap><loc>${base}/s1.xml</loc></sitemap><sitemap><loc>${base}/s2.xml.gz</loc></sitemap></sitemapindex>`);
    if (req.url === '/s1.xml') return send('application/xml', `<urlset>${['/products/a', '/products/b', '/products/c', '/collections/x', '/cennik/', '/regulamin', '/poradnik/jak', '/alternatives/foo-vs-bar'].map((p) => `<url><loc>${base}${p}</loc><lastmod>2020-01-01</lastmod></url>`).join('')}</urlset>`);
    if (req.url === '/s2.xml.gz') { res.writeHead(200, { 'content-type': 'application/gzip' }); return res.end(gz); }
    res.writeHead(404); res.end('no');
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  try {
    const r = await census(`http://127.0.0.1:${srv.address().port}`);
    print(r);
    const has = (g, n) => r.stack[g].includes(n);
    const types = Object.fromEntries((r.sitemap.pageTypes || []).map((t) => [t.key, t.n]));
    const checks = [
      ['Shopify detected', has('platform', 'Shopify')], ['Stripe and BLIK detected', has('payment', 'Stripe') && has('payment', 'BLIK')], ['Przelewy24 detected', has('payment', 'Przelewy24')],
      ['InPost detected', has('shipping', 'InPost (Paczkomaty)')], ['Cookiebot detected', has('consent', 'Cookiebot')], ['Tidio detected', has('chat', 'Tidio')],
      ['JSON-LD Product', r.meta.jsonLdTypes.includes('Product')], ['GPTBot block read from robots', r.robots.aiCrawlersBlocked.includes('GPTBot')],
      ['sitemap index + gz followed (14 URLs)', r.sitemap.urls === 14], ['page types counted', types['produkt'] === 3 && types['cennik / plany'] === 1 && types['prawne'] === 1 && types['porównanie / alternatywy'] === 1],
      ['freshness computed', r.sitemap.freshPct90d > 0 && r.sitemap.freshPct90d < 100],
    ];
    console.log('\nSELF-TEST'); for (const [n, p] of checks) console.log(`  ${p ? 'PASS' : 'FAIL'}  ${n}`);
    process.exitCode = checks.every(([, p]) => p) ? 0 : 1;
  } finally { srv.close(); }
}

(async () => {
  if (flag('--selftest')) return selftest();
  const sites = args.filter((a, i) => !a.startsWith('--') && !['--out', '--delay', '--max-urls'].includes(args[i - 1]));
  if (!sites.length) { console.error('Usage: node site-census.mjs <url> [<url> …] [--out census.json] [--delay 400] [--max-urls 30000]\n       node site-census.mjs --selftest'); process.exit(1); }
  const results = [];
  for (const s of sites) { const r = await census(s); print(r); results.push(r); }
  if (opt('--out', null)) { fs.writeFileSync(opt('--out'), JSON.stringify(results, null, 2)); console.log(`\nwrote ${opt('--out')}`); }
  console.log('\nSignatures are heuristics; confirm key findings in the browser. Dates: ' + new Date().toISOString().slice(0, 10));
})();

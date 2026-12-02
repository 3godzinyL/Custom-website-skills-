#!/usr/bin/env node
// Debug-surface probe — what does the running app expose that helps an outsider debug,
// map or abuse it? Node 18+, no dependencies.
//
// Checks (read-only; GET plus two read-only GraphQL probes, and TCP connects):
//   1. leftover diagnostics: actuator/env/heapdump, pprof, phpinfo, Werkzeug console,
//      Laravel Telescope/Horizon, Symfony profiler, Swagger/OpenAPI, GraphQL IDE and
//      introspection, metrics/health/status pages, server-status, admin panels
//   2. files: .env, .git, config files, backups, package.json, source maps referenced by the page
//   3. verbose errors on malformed input (stack traces, SQL, paths)
//   4. CORS reflection (foreign Origin and "null")
//   5. realtime endpoints (socket.io, SockJS, SignalR negotiate)
//   6. local apps: open debugger ports (Node inspector 9229, Chrome DevTools 9222, JDWP 5005,
//      Metro 8081, Expo 19000…) and whether the app also answers on the machine's LAN address
//      (bound to 0.0.0.0 instead of 127.0.0.1)
//
// A "soft 404" baseline (a random path) filters SPA fallbacks, so an index.html served for
// every path is not reported as a leak. Every result is a LEAD; confirm it by hand.
//
// Use ONLY on apps you own or may test. State: sequential, --delay ms between requests,
// capped by --max (default 170), nothing is written or deleted.
//
// Usage:
//   node debug-probe.mjs http://127.0.0.1:3300 [--ports 9229,9222] [--no-ports] [--no-lan]
//                        [--delay 150] [--max 170] [--out probe.json]
//   node debug-probe.mjs --selftest

import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import fs from 'node:fs';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 && args[i + 1] !== undefined ? args[i + 1] : d; };
const DELAY = Number(opt('--delay', 150));
const MAX = Number(opt('--max', 170));
const UA = 'app-security-checker/debug-probe (authorized test)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let sent = 0;

const STACK = /\bat\s+[\w$.<>\[\]]+\s+\((?:[A-Za-z]:)?[\\/][^)]+:\d+:\d+\)|Traceback \(most recent call last\)|SQLSTATE\[|ORA-\d{4,5}|PDOException|java\.lang\.\w+Exception|System\.\w+Exception|\.php on line \d+|ActiveRecord::\w+|SequelizeDatabaseError|syntax error at or near|You have an error in your SQL syntax|SQLITE_ERROR|MongoServerError|node_modules[\\/]/i;

// [path, severity if real, what it is, signature (body must match; null = any non-fallback 200)]
const PATHS = [
  ['/.env', 'CRITICAL', 'environment file', /^[A-Z][A-Z0-9_]+=.+/m],
  ['/.env.local', 'CRITICAL', 'environment file', /^[A-Z][A-Z0-9_]+=.+/m],
  ['/.env.production', 'CRITICAL', 'environment file', /^[A-Z][A-Z0-9_]+=.+/m],
  ['/.git/HEAD', 'CRITICAL', 'git repository exposed (source and history can be downloaded)', /^ref: refs\//],
  ['/.git/config', 'CRITICAL', 'git config exposed', /\[core\]|\[remote /],
  ['/.svn/entries', 'HIGH', 'svn metadata', /dir|svn/i],
  ['/.DS_Store', 'LOW', 'macOS directory index (lists files)', null],
  ['/package.json', 'MEDIUM', 'package manifest (dependency versions)', /"dependencies"|"name"/],
  ['/composer.json', 'MEDIUM', 'composer manifest', /"require"/],
  ['/appsettings.json', 'HIGH', 'ASP.NET settings (connection strings)', /ConnectionStrings|Logging|AllowedHosts/],
  ['/web.config', 'HIGH', 'IIS config', /<configuration/],
  ['/config.json', 'MEDIUM', 'config file', /[{]/],
  ['/docker-compose.yml', 'HIGH', 'docker compose file', /services:/],
  ['/Dockerfile', 'MEDIUM', 'Dockerfile', /^FROM /m],
  ['/backup.zip', 'HIGH', 'backup archive', null], ['/dump.sql', 'CRITICAL', 'database dump', /INSERT INTO|CREATE TABLE/i],
  ['/db.sqlite', 'CRITICAL', 'SQLite database', /^SQLite format 3/], ['/database.sqlite', 'CRITICAL', 'SQLite database', /^SQLite format 3/],
  ['/.npmrc', 'HIGH', 'npm config (may hold tokens)', /registry|_authToken/],
  ['/actuator', 'HIGH', 'Spring Boot actuator index', /"_links"/], ['/actuator/env', 'CRITICAL', 'actuator env (secrets)', /propertySources|activeProfiles/],
  ['/actuator/heapdump', 'CRITICAL', 'actuator heap dump (memory, secrets)', null], ['/actuator/mappings', 'HIGH', 'actuator route map', /dispatcherServlet|contexts/],
  ['/actuator/httptrace', 'HIGH', 'recent requests incl. headers', /traces/], ['/actuator/loggers', 'MEDIUM', 'actuator loggers', /loggers|levels/],
  ['/env', 'HIGH', 'environment endpoint', /propertySources|PATH|NODE_ENV/], ['/heapdump', 'CRITICAL', 'heap dump', null], ['/jolokia', 'HIGH', 'JMX over HTTP', /"request"|jolokia/i],
  ['/debug/pprof/', 'HIGH', 'Go pprof profiler', /pprof|goroutine/i], ['/debug/vars', 'MEDIUM', 'Go expvar', /memstats|cmdline/],
  ['/_profiler/', 'HIGH', 'Symfony profiler', /Symfony|profiler/i], ['/_ignition/health-check', 'HIGH', 'Laravel Ignition (debug mode)', /can_execute_commands|ok/],
  ['/telescope', 'HIGH', 'Laravel Telescope', /Telescope/i], ['/horizon', 'MEDIUM', 'Laravel Horizon', /Horizon/i],
  ['/console', 'CRITICAL', 'Werkzeug / Flask debugger console', /Werkzeug|Interactive Console|console\.js/i],
  ['/rails/info/properties', 'HIGH', 'Rails info page (development mode)', /Rails version|Ruby version/i],
  ['/elmah.axd', 'HIGH', 'ASP.NET error log', /ELMAH|Error Log/i], ['/trace.axd', 'HIGH', 'ASP.NET trace', /Application Trace/i],
  ['/phpinfo.php', 'HIGH', 'phpinfo()', /PHP Version|phpinfo\(\)/], ['/info.php', 'HIGH', 'phpinfo()', /PHP Version|phpinfo\(\)/],
  ['/server-status', 'MEDIUM', 'Apache status', /Apache Server Status/i], ['/server-info', 'MEDIUM', 'Apache info', /Apache Server Information/i],
  ['/swagger', 'MEDIUM', 'Swagger UI', /swagger/i], ['/swagger-ui.html', 'MEDIUM', 'Swagger UI', /swagger/i], ['/swagger.json', 'MEDIUM', 'OpenAPI spec (full route map)', /"swagger"|"openapi"/],
  ['/openapi.json', 'MEDIUM', 'OpenAPI spec (full route map)', /"openapi"/], ['/v2/api-docs', 'MEDIUM', 'OpenAPI spec', /"swagger"|"openapi"/], ['/v3/api-docs', 'MEDIUM', 'OpenAPI spec', /"openapi"/],
  ['/api-docs', 'MEDIUM', 'API docs', /swagger|openapi/i], ['/docs', 'LOW', 'API docs (FastAPI /docs)', /swagger|redoc|openapi/i], ['/redoc', 'LOW', 'ReDoc', /redoc/i],
  ['/graphiql', 'MEDIUM', 'GraphiQL IDE', /graphiql/i], ['/playground', 'MEDIUM', 'GraphQL playground', /playground|graphql/i], ['/altair', 'MEDIUM', 'Altair GraphQL client', /altair/i],
  ['/metrics', 'MEDIUM', 'Prometheus metrics (internals, route names, sometimes ids)', /^# (HELP|TYPE) /m], ['/prometheus', 'MEDIUM', 'Prometheus metrics', /^# (HELP|TYPE) /m],
  ['/health', 'INFO', 'health endpoint (check how much detail it returns)', /status|ok|up/i], ['/healthz', 'INFO', 'health endpoint', null], ['/status', 'INFO', 'status endpoint', /status|uptime|version/i],
  ['/api/debug', 'HIGH', 'debug API', null], ['/api/test', 'MEDIUM', 'test API left in place', null], ['/api/dev', 'MEDIUM', 'dev API', null], ['/api/internal', 'HIGH', 'internal API', null], ['/internal', 'MEDIUM', 'internal area', null],
  ['/__nextjs_original-stack-frame', 'MEDIUM', 'Next.js dev overlay endpoint (running in dev mode?)', null], ['/_next/static/development/_devPagesManifest.json', 'MEDIUM', 'Next.js dev build in production', /pages/],
  ['/socket.io/?EIO=4&transport=polling', 'INFO', 'socket.io endpoint (test auth on connect and per event)', /sid/], ['/sockjs/info', 'INFO', 'SockJS endpoint', /websocket/], ['/hub/negotiate', 'INFO', 'SignalR hub (test auth on connect)', /connectionId|negotiate/i],
  ['/robots.txt', 'INFO', 'robots.txt (often lists hidden paths)', /Disallow/i], ['/sitemap.xml', 'INFO', 'sitemap', /<urlset|<sitemapindex/], ['/.well-known/security.txt', 'INFO', 'security.txt (is there a reporting contact?)', /Contact:/i],
  ['/admin', 'INFO', 'admin area reachable (test auth, 2FA, rate limit)', null], ['/administrator', 'INFO', 'admin area', null], ['/wp-login.php', 'INFO', 'WordPress login', /wp-login|WordPress/i], ['/wp-json/wp/v2/users', 'MEDIUM', 'WordPress user enumeration', /"slug"|"name"/],
];

async function get(url, { method = 'GET', headers = {}, body } = {}) {
  if (sent >= MAX) throw new Error('request cap reached');
  sent++;
  const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 8000);
  try {
    const r = await fetch(url, { method, headers: { 'user-agent': UA, ...headers }, body, redirect: 'manual', signal: ac.signal });
    const buf = Buffer.from(await r.arrayBuffer()).subarray(0, 60000);
    return { status: r.status, headers: Object.fromEntries(r.headers), buf, text: buf.toString('utf8') };
  } catch (e) { return { status: 0, headers: {}, buf: Buffer.alloc(0), text: String(e.message || e) }; } finally { clearTimeout(t); }
}
const sig = (r) => `${r.status}|${Math.round(r.buf.length / 50)}|${crypto.createHash('md5').update(r.text.replace(/[0-9a-f]{8,}/gi, '')).digest('hex').slice(0, 8)}`;

function tcp(host, port, ms = 800) {
  return new Promise((resolve) => {
    const s = net.connect({ host, port }); let done = false;
    const end = (v) => { if (!done) { done = true; s.destroy(); resolve(v); } };
    s.setTimeout(ms); s.on('connect', () => end(true)); s.on('timeout', () => end(false)); s.on('error', () => end(false));
  });
}

const DEBUG_PORTS = { 9229: 'Node.js inspector (remote code execution on this machine)', 9230: 'Node.js inspector', 9222: 'Chrome DevTools protocol (full browser/Electron control)', 9223: 'Chrome DevTools protocol', 5858: 'legacy Node debugger', 5005: 'Java JDWP debugger', 8081: 'React Native Metro bundler', 19000: 'Expo dev server', 19001: 'Expo dev server', 5555: 'Android ADB over TCP', 8097: 'React DevTools standalone' };

async function probe(baseArg, o = {}) {
  const base = new URL(baseArg);
  const origin = base.origin; const host = base.hostname;
  const findings = []; const add = (severity, area, title, evidence) => findings.push({ severity, area, title, evidence });
  const local = /^(localhost|127\.\d+\.\d+\.\d+|\[?::1\]?|0\.0\.0\.0)$/.test(host) || /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host);

  // soft-404 baseline
  const rnd = `/${crypto.randomBytes(6).toString('hex')}-nope`;
  const base404 = await get(origin + rnd); await sleep(DELAY);
  const home = await get(origin + '/'); await sleep(DELAY);
  const fallbackSigs = new Set([sig(base404), sig(home)]);
  const soft = base404.status === 200;
  const sh = home.headers;
  if (sh['x-powered-by']) add('LOW', 'headers', 'X-Powered-By reveals the stack', sh['x-powered-by']);
  if (sh.server && /\d/.test(sh.server)) add('LOW', 'headers', 'Server header with a version', sh.server);

  // paths
  for (const [p, sev, what, re] of PATHS) {
    if (sent >= MAX - 12) break;
    const r = await get(origin + p); await sleep(DELAY);
    if (r.status === 0 || r.status === 404 || r.status === 410) continue;
    if (soft && fallbackSigs.has(sig(r))) continue; // SPA/CMS fallback, not a real hit
    const okBody = re ? re.test(r.text) : r.status === 200 && r.buf.length > 0 && !/^\s*<!doctype html|<html/i.test(r.text);
    if (r.status === 200 && okBody) add(sev, 'exposed', `${what}`, `GET ${p} → 200, ${r.buf.length} B`);
    else if ((r.status === 401 || r.status === 403) && /actuator|admin|console|telescope|horizon|profiler|debug|internal/.test(p)) add('INFO', 'exposed', `${p} exists but is protected (${r.status})`, `${what} — test its auth, 2FA and brute-force limits`);
    else if (r.status === 200 && STACK.test(r.text)) add('MEDIUM', 'errors', `${p} returns an error with internals`, r.text.match(STACK)[0].slice(0, 80));
  }

  // source maps referenced by the page
  const srcs = [...home.text.matchAll(/<script[^>]+src=["']([^"']+\.js[^"']*)["']/gi)].map((m) => m[1]).slice(0, 5);
  for (const s of srcs) {
    let u; try { u = new URL(s, origin + '/'); } catch { continue; } if (u.origin !== origin) continue;
    const js = await get(u.href); await sleep(DELAY);
    const ref = js.text.match(/sourceMappingURL=([^\s*]+\.map)/);
    const mapUrl = ref ? new URL(ref[1], u.href).href : u.href + '.map';
    const mp = await get(mapUrl); await sleep(DELAY);
    if (mp.status === 200 && /"sources"|"mappings"/.test(mp.text)) add('MEDIUM', 'exposed', 'source map published (original source code readable)', mapUrl.replace(origin, ''));
  }

  // errors on malformed input
  for (const p of ['/%ZZ', '/api/%E0%A4%A', '/?id[$ne]=1&q[]=1', '/api/' + 'A'.repeat(3000)]) {
    if (sent >= MAX - 8) break;
    const r = await get(origin + p); await sleep(DELAY);
    if (STACK.test(r.text)) add('MEDIUM', 'errors', 'verbose error on malformed input', `GET ${p.slice(0, 40)} → ${r.status}: ${r.text.match(STACK)[0].slice(0, 80)}`);
    else if (r.status >= 500) add('LOW', 'errors', `5xx on malformed input (${r.status}) — check the logs for unhandled exceptions`, `GET ${p.slice(0, 40)}`);
  }

  // CORS
  for (const originHdr of ['https://evil.example', 'null']) {
    const r = await get(origin + '/api/', { headers: { Origin: originHdr } }); await sleep(DELAY);
    const acao = r.headers['access-control-allow-origin']; const acac = r.headers['access-control-allow-credentials'];
    if (acao === originHdr && acac === 'true') add('HIGH', 'cors', `foreign origin "${originHdr}" reflected with credentials`, `ACAO=${acao}, ACAC=true`);
    else if (acao === originHdr) add('LOW', 'cors', `foreign origin "${originHdr}" reflected (no credentials)`, `ACAO=${acao}`);
    else if (acao === '*') add('INFO', 'cors', 'wildcard CORS on /api/ (fine for public data only)', 'ACAO=*');
  }

  // GraphQL (read-only probes)
  const gq = await get(origin + '/graphql', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ query: '{ __schema { queryType { name } } }' }) }); await sleep(DELAY);
  if (gq.status === 200 && /"__schema"|queryType/.test(gq.text)) add('MEDIUM', 'exposed', 'GraphQL introspection enabled (whole schema readable)', 'POST /graphql { __schema }');
  else if (/"errors"/.test(gq.text) && /exception|stacktrace|stack/i.test(gq.text)) add('MEDIUM', 'errors', 'GraphQL errors include exception details', gq.text.slice(0, 80));

  // local ports + LAN exposure
  if (o.ports !== false && local) {
    const list = o.ports ? o.ports : Object.keys(DEBUG_PORTS).map(Number);
    for (const port of list) {
      if (port === Number(base.port)) continue;
      if (await tcp(host === 'localhost' ? '127.0.0.1' : host, port)) {
        const known = DEBUG_PORTS[port] || 'open port';
        let detail = '';
        if (port === 9229 || port === 9230 || port === 9222 || port === 9223) {
          const j = await get(`http://${host}:${port}/json/version`); detail = j.status === 200 ? ` — answers /json/version: ${j.text.replace(/\s+/g, ' ').slice(0, 80)}` : '';
        }
        add(DEBUG_PORTS[port] && /inspector|DevTools|JDWP|ADB/.test(known) ? 'CRITICAL' : 'MEDIUM', 'ports', `${host}:${port} is open — ${known}${detail}`, 'close it in production builds and never bind it beyond loopback');
      }
    }
  }
  if (o.lan !== false && local && /^(localhost|127\.|\[?::1\]?)/.test(host)) {
    const ips = Object.values(os.networkInterfaces()).flat().filter((n) => n && n.family === 'IPv4' && !n.internal && !n.address.startsWith('169.254.')).map((n) => n.address);
    const port = Number(base.port || (base.protocol === 'https:' ? 443 : 80));
    const reach = []; for (const ip of ips) if (await tcp(ip, port)) reach.push(ip);
    if (reach.length) add('HIGH', 'ports', `the app also answers on the LAN address${reach.length > 1 ? 'es' : ''} ${reach.map((ip) => `${ip}:${port}`).join(', ')} (bound to 0.0.0.0, not 127.0.0.1)`, 'anyone on the same network (café, office, hotel, VPN) can reach it — bind to 127.0.0.1 and add auth, or make it intentional');
    if (!ips.length) add('INFO', 'ports', 'no LAN interface found — LAN exposure not testable here', '');
  }
  return { target: origin, requests: sent, softFallback: soft, findings };
}

const ORDER = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3, INFO: 4 };
function print(res) {
  const f = res.findings.slice().sort((a, b) => ORDER[a.severity] - ORDER[b.severity]);
  const c = (s) => f.filter((x) => x.severity === s).length;
  console.log(`# Debug-surface probe — ${res.target} · ${res.requests} requests${res.softFallback ? ' · soft-404 fallback detected and filtered' : ''}`);
  console.log(`CRITICAL ${c('CRITICAL')} · HIGH ${c('HIGH')} · MEDIUM ${c('MEDIUM')} · LOW ${c('LOW')} · INFO ${c('INFO')}\n`);
  f.forEach((x) => console.log(`- [${x.severity}] (${x.area}) ${x.title}\n    ${x.evidence}`));
  if (!f.length) console.log('No leads: none of the checked diagnostics, files, ports or error paths answered.');
  console.log('\nLeads only — confirm each by hand. A 401/403 on an admin path is "exists", not "safe".');
}

// ------------------------------------------------------------------ self-test
async function selftest() {
  const srv = http.createServer((req, res) => {
    const p = req.url.split('?')[0];
    const send = (code, type, body) => { res.writeHead(code, { 'content-type': type, 'x-powered-by': 'Express' }); res.end(body); };
    if (p === '/.env') return send(200, 'text/plain', 'DB_PASSWORD=hunter2\nSTRIPE_KEY=sk_test_abc');
    if (p === '/actuator/env') return send(200, 'application/json', '{"activeProfiles":[],"propertySources":[]}');
    if (p === '/swagger.json') return send(200, 'application/json', '{"openapi":"3.0.0","paths":{}}');
    if (p === '/graphql') return send(200, 'application/json', '{"data":{"__schema":{"queryType":{"name":"Query"}}}}');
    if (p === '/app.js') return send(200, 'application/javascript', 'console.log(1)\n//# sourceMappingURL=app.js.map');
    if (p === '/app.js.map') return send(200, 'application/json', '{"version":3,"sources":["src/a.js"],"mappings":"AAAA"}');
    if (p.includes('%ZZ')) return send(500, 'text/plain', 'URIError: URI malformed\n    at decodeURIComponent (<anonymous>)\n    at handler (C:\\app\\server.js:10:5)');
    if (p === '/admin') return send(401, 'text/plain', 'no');
    // SPA fallback for everything else
    send(200, 'text/html', '<!doctype html><html><body><div id=root></div><script src="/app.js"></script></body></html>');
  });
  const dbg = net.createServer((s) => s.end()); // pretend inspector port
  await new Promise((r) => srv.listen(0, '0.0.0.0', r)); await new Promise((r) => dbg.listen(0, '127.0.0.1', r));
  const dbgPort = dbg.address().port;
  try {
    const res = await probe(`http://127.0.0.1:${srv.address().port}`, { ports: [dbgPort] });
    const has = (re) => res.findings.some((f) => re.test(f.title));
    const lan = Object.values(os.networkInterfaces()).flat().some((n) => n && n.family === 'IPv4' && !n.internal);
    const checks = [
      ['.env found', has(/environment file/)], ['actuator env found', has(/actuator env/)], ['OpenAPI spec found', has(/OpenAPI spec/)],
      ['GraphQL introspection found', has(/introspection/)], ['source map found', has(/source map/)], ['stack trace on malformed path', has(/verbose error/)],
      ['/admin 401 reported as exists', has(/exists but is protected/)], ['X-Powered-By noted', has(/X-Powered-By/)],
      ['SPA fallback NOT reported as a leak', !res.findings.some((f) => /Swagger UI|phpinfo|Prometheus|git/i.test(f.title))],
      ['open extra port reported', has(/is open/)], ['LAN exposure (0.0.0.0) reported', !lan || has(/LAN address/)],
    ];
    print(res);
    console.log('\nSELF-TEST');
    for (const [n, p] of checks) console.log(`  ${p ? 'PASS' : 'FAIL'}  ${n}`);
    process.exitCode = checks.every(([, p]) => p) ? 0 : 1;
  } finally { srv.close(); dbg.close(); }
}

// ------------------------------------------------------------------ main
(async () => {
  if (flag('--selftest')) return selftest();
  const target = args.find((a) => !a.startsWith('--') && !['--ports', '--delay', '--max', '--out'].includes(args[args.indexOf(a) - 1]));
  if (!target) { console.error('Usage: node debug-probe.mjs <base-url> [--ports 9229,9222] [--no-ports] [--no-lan] [--delay 150] [--max 170] [--out probe.json]\n       node debug-probe.mjs --selftest'); process.exit(1); }
  const res = await probe(target.includes('://') ? target : `http://${target}`, { ports: flag('--no-ports') ? false : opt('--ports', null) ? opt('--ports').split(',').map(Number) : undefined, lan: !flag('--no-lan') });
  print(res);
  if (opt('--out', null)) { fs.writeFileSync(opt('--out'), JSON.stringify(res, null, 2)); console.log(`wrote ${opt('--out')}`); }
  if (res.findings.some((f) => f.severity === 'CRITICAL')) process.exitCode = 2;
})();

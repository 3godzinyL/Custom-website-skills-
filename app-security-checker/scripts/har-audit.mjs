#!/usr/bin/env node
// HAR audit — what does the app's own traffic reveal? Node 18+, no dependencies, OFFLINE.
//
// Reads a HAR file (browser DevTools → Network → "Save all as HAR with content", Playwright
// recordHar, mitmproxy/Charles export, an Electron or mobile capture through a proxy) and
// reports what the SERVER tells the client that it should not, and what the CLIENT sends
// that the server should own:
//   - endpoint inventory (normalised paths), first- and third-party origins, noisy calls
//   - secrets, hashes, tokens, internal fields and other people's PII in responses
//   - over-fetching (fields the UI never uses, with --ui-fields)
//   - stack traces, SQL, file paths, framework banners, debug headers
//   - tokens in URLs, credentials sent to third parties, JWT claims and lifetimes
//   - client-sent price / role / status / owner fields (feeds logic-probe.mjs)
//   - GraphQL introspection and verbose errors, WebSocket messages (Chrome HARs)
//   - cookie flags, CORS, caching of authenticated responses, security headers on pages
//   - shadow / unused endpoints against an OpenAPI file (--openapi)
//   - two captures made as different users (--compare): identical bodies, shared e-mails
//
// It sends NOTHING anywhere. Every result is a LEAD to confirm; secrets are masked.
//
// Usage:
//   node har-audit.mjs capture.har [--first-party app.example.com,api.example.com]
//        [--ui-fields fields.txt] [--openapi openapi.json] [--compare other.har]
//        [--out audit.json] [--max-examples 4]
//   node har-audit.mjs --selftest [--write-sample sample.har]   (self-test; optionally saves the synthetic capture)
//
// fields.txt: one field name per line = the fields the UI really shows or uses.
// Redact captures before sharing them; HAR files contain cookies and tokens.

import fs from 'node:fs';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 && args[i + 1] !== undefined ? args[i + 1] : d; };

// ------------------------------------------------------------------ patterns
const SECRET_FIELD = /^(password|passwd|pwd|pass_?hash|password_?hash|hashed_?password|hash|salt|secret|client_?secret|private_?key|api_?key|apikey|access_?token|refresh_?token|id_?token|session_?id|otp|totp|mfa_?secret|two_?factor_?secret|recovery_?codes?|reset_?token|verification_?token|ssn|pesel|iban|account_?number|card_?number|cvv|cvc|webhook_?secret|signing_?key|service_?role|db_?password|connection_?string)$/i;
const INTERNAL_FIELD = /^(cost|cost_?price|purchase_?price|margin|supplier(_?id|_?price)?|internal[_a-z]*|admin_?notes?|staff_?notes?|is_?admin|is_?staff|is_?superuser|permissions?|stripe_?customer(_?id)?|created_?by_?ip|last_?ip|ip_?address|user_?agent|deleted_?at|debug|_debug|trace|stack)$/i;
const SERVER_OWNED_REQ = /^(price|unit_?price|total|subtotal|amount|discount(_?percent)?|shipping(_?cost)?|tax|vat|currency|role|roles|is_?admin|admin|plan|tier|status|paid|verified|user_?id|owner_?id|org_?id|tenant_?id|account_?id|points|credits?|balance|stock|created_?at|updated_?at)$/i;
const VALUE_PATTERNS = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key', 'CRITICAL'],
  [/sk_live_[A-Za-z0-9]{10,}/, 'Stripe live secret key', 'CRITICAL'],
  [/\bwhsec_[A-Za-z0-9]{10,}/, 'Stripe webhook secret', 'HIGH'],
  [/AKIA[0-9A-Z]{16}/, 'AWS access key id', 'HIGH'],
  [/\bsk-ant-[A-Za-z0-9_-]{20,}/, 'Anthropic API key', 'CRITICAL'],
  [/\bsk-[A-Za-z0-9]{32,}/, 'OpenAI-style API key', 'CRITICAL'],
  [/\bgh[pousr]_[A-Za-z0-9]{30,}/, 'GitHub token', 'CRITICAL'],
  [/\bxox[baprs]-[A-Za-z0-9-]{10,}/, 'Slack token', 'HIGH'],
  [/\bAIza[0-9A-Za-z_-]{35}/, 'Google API key (check its restrictions)', 'MEDIUM'],
  [/\$2[aby]\$\d{2}\$[./A-Za-z0-9]{50,}|\$argon2(id|i|d)\$/, 'password hash', 'HIGH'],
  [/\bsb_secret_[A-Za-z0-9_-]{10,}/, 'Supabase secret key', 'CRITICAL'],
];
const JWT = /eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]*/g;
const STACK = /\bat\s+[\w$.<>\[\]]+\s+\((?:[A-Za-z]:)?[\\/][^)]+:\d+:\d+\)|Traceback \(most recent call last\)|SQLSTATE\[|ORA-\d{4,5}|PDOException|org\.hibernate|java\.lang\.\w+Exception|System\.\w+Exception|\.php on line \d+|ActiveRecord::\w+|Sequelize\w*Error|prisma\.\w+\.\w+\(\)|SequelizeDatabaseError|syntax error at or near|You have an error in your SQL syntax|SQLITE_ERROR|MongoServerError|node_modules[\\/]/i;
const PATH_LEAK = /\b[A-Za-z]:\\(?:Users|inetpub|xampp|wamp|projects?|www|app|home)[\\\w .-]+|\/(?:var\/www|home\/[\w-]+|usr\/src|app\/src|srv|opt)\/[\w./-]+\.(?:js|ts|py|php|rb|java|go)/;
const DEBUG_HEADER = /^(x-debug[\w-]*|x-powered-by|x-aspnet(mvc)?-version|x-runtime|x-version|x-served-by|x-backend[\w-]*|x-envoy-upstream[\w-]*|x-trace[\w-]*|x-sql[\w-]*|x-query[\w-]*|x-django[\w-]*|x-laravel[\w-]*|x-symfony[\w-]*|x-drupal[\w-]*|x-generator|server-timing)$/i;
const SEC_HEADERS = ['content-security-policy', 'x-content-type-options', 'referrer-policy'];
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const URL_SECRET_PARAM = /^(token|access_?token|id_?token|auth|authorization|key|api_?key|apikey|secret|password|passwd|pwd|session|sid|jwt|code|otp|signature|sig)$/i;

const mask = (v) => { const s = String(v); return s.length <= 8 ? '***' : `${s.slice(0, 3)}…${s.slice(-2)} (${s.length} chars)`; };
const b64url = (s) => Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');
function decodeJwt(t) { try { const [h, p] = t.split('.'); return { header: JSON.parse(b64url(h)), payload: JSON.parse(b64url(p)) }; } catch { return null; } }

// ------------------------------------------------------------------ HAR helpers
function normPath(p) {
  return p.split('/').map((seg) => {
    if (!seg) return seg;
    if (/^\d+$/.test(seg)) return ':id';
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(seg)) return ':uuid';
    if (/^[0-9a-f]{24}$/i.test(seg)) return ':oid';
    if (seg.length >= 20 && /^[A-Za-z0-9_-]+$/.test(seg) && /\d/.test(seg)) return ':token';
    return seg;
  }).join('/');
}
const hdr = (list, name) => (list || []).find((h) => h.name.toLowerCase() === name)?.value;
const hdrs = (list) => Object.fromEntries((list || []).map((h) => [h.name.toLowerCase(), h.value]));
function bodyOf(content) {
  if (!content || content.text === undefined || content.text === null) return '';
  return content.encoding === 'base64' ? Buffer.from(content.text, 'base64').toString('utf8') : String(content.text);
}
function walk(node, cb, path = '', depth = 0, budget = { n: 5000 }) {
  if (budget.n-- <= 0 || depth > 9) return;
  cb(node, path);
  if (Array.isArray(node)) node.slice(0, 200).forEach((x, i) => walk(x, cb, `${path}[]`, depth + 1, budget));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) walk(v, cb, path ? `${path}.${k}` : k, depth + 1, budget);
}

// ------------------------------------------------------------------ analysis
function analyse(har, o) {
  const entries = (har.log?.entries || []).map((e, i) => {
    let url; try { url = new URL(e.request.url); } catch { return null; }
    const rh = hdrs(e.request.headers); const sh = hdrs(e.response.headers);
    const mime = (e.response.content?.mimeType || '').toLowerCase();
    const text = bodyOf(e.response.content);
    let json; if (/json/.test(mime) || /^[\[{]/.test(text.trim())) { try { json = JSON.parse(text); } catch { json = undefined; } }
    const post = e.request.postData?.text;
    let reqJson; if (post && /json/.test(e.request.postData?.mimeType || '')) { try { reqJson = JSON.parse(post); } catch { /* ignore */ } }
    return { i, e, url, method: e.request.method, status: e.response.status, rh, sh, mime, text, json, post, reqJson, ws: e._webSocketMessages || [] };
  }).filter(Boolean);

  const findings = []; const seen = new Set();
  const add = (severity, category, title, evidence, entry) => {
    const key = `${category}|${title}|${evidence}`; if (seen.has(key)) return; seen.add(key);
    findings.push({ severity, category, title, evidence, where: entry ? `${entry.method} ${entry.url.origin}${normPath(entry.url.pathname)}` : '' });
  };

  // first party
  let first = new Set((o.firstParty || '').split(',').map((s) => s.trim()).filter(Boolean));
  if (!first.size) {
    const doc = entries.find((x) => /html/.test(x.mime));
    const counts = {}; entries.forEach((x) => { counts[x.url.host] = (counts[x.url.host] || 0) + 1; });
    first.add(doc ? doc.url.host : Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0]);
    // an api. sibling of the page host counts as first party
    for (const h of Object.keys(counts)) { const root = [...first][0]?.split('.').slice(-2).join('.'); if (root && h.endsWith(root)) first.add(h); }
  }
  const isFirst = (u) => first.has(u.host);

  // inventory
  const inv = new Map();
  for (const x of entries) {
    const k = `${x.method} ${x.url.origin}${normPath(x.url.pathname)}`;
    const r = inv.get(k) || { key: k, n: 0, statuses: {}, mimes: new Set(), auth: false, bytes: 0 };
    r.n++; r.statuses[x.status] = (r.statuses[x.status] || 0) + 1; r.mimes.add(x.mime.split(';')[0] || '-');
    r.auth = r.auth || !!(x.rh.authorization || x.rh.cookie); r.bytes += x.e.response.content?.size || x.text.length;
    inv.set(k, r);
  }

  const thirdParties = new Map();
  const jwtSeen = new Map();
  const emailsPerResponse = [];
  const uiFields = o.uiFields ? new Set(o.uiFields) : null;
  const extraFields = new Map(); // endpoint -> Set(fields not in UI list)

  for (const x of entries) {
    const where = x;
    const first1 = isFirst(x.url);
    // third parties
    if (!first1) {
      const t = thirdParties.get(x.url.host) || { n: 0, authSent: false, cookieSent: false, queryKeys: new Set() };
      t.n++; t.authSent = t.authSent || !!x.rh.authorization; t.cookieSent = t.cookieSent || !!x.rh.cookie;
      for (const k of x.url.searchParams.keys()) t.queryKeys.add(k);
      thirdParties.set(x.url.host, t);
      if (x.rh.authorization) add('HIGH', 'credentials', 'Authorization header sent to a third-party origin', `${x.url.host} (${mask(x.rh.authorization)})`, where);
    }
    // tokens and secrets in URL
    for (const [k, v] of x.url.searchParams) {
      if (URL_SECRET_PARAM.test(k) && v.length >= 6) add('MEDIUM', 'url-secrets', `"${k}" in the URL query (ends up in logs, history and Referer)`, `${k}=${mask(v)}`, where);
      if (JWT.test(v)) add('MEDIUM', 'url-secrets', 'JWT in the URL', `${k}=${mask(v)}`, where);
      JWT.lastIndex = 0;
      if (EMAIL.test(v)) add('LOW', 'url-secrets', 'e-mail address in the URL query', `${k}=${mask(v)}`, where);
      EMAIL.lastIndex = 0;
    }
    // JWT in headers / cookies
    for (const raw of [x.rh.authorization, x.rh.cookie]) {
      for (const t of String(raw || '').match(JWT) || []) {
        const d = decodeJwt(t); if (!d) continue;
        const id = t.slice(-12); if (jwtSeen.has(id)) continue; jwtSeen.set(id, d);
        const { header, payload } = d; const life = payload.exp && payload.iat ? payload.exp - payload.iat : null;
        if (/^none$/i.test(header.alg)) add('CRITICAL', 'jwt', 'JWT with alg "none"', mask(t), where);
        if (/^HS/i.test(header.alg)) add('INFO', 'jwt', `JWT signed with ${header.alg} (shared secret) — check the secret strength and that the server pins the algorithm`, mask(t), where);
        if (!payload.exp) add('MEDIUM', 'jwt', 'JWT without expiry', JSON.stringify(Object.keys(payload)), where);
        else if (life && life > 7 * 86400) add('LOW', 'jwt', `JWT lives ${Math.round(life / 86400)} days`, `exp-iat=${life}s`, where);
        if (payload.role || payload.roles || payload.is_admin || payload.admin || payload.plan) add('INFO', 'jwt', 'JWT carries role/plan claims — the server must not accept a client-refreshed or edited token', JSON.stringify({ role: payload.role, roles: payload.roles, plan: payload.plan }), where);
        if (payload.role === 'service_role') add('CRITICAL', 'secrets', 'Supabase service_role JWT in the client traffic', mask(t), where);
      }
    }
    // request body: server-owned fields
    const walkReq = (obj) => walk(obj, (n, p) => {
      if (n && typeof n === 'object' && !Array.isArray(n)) for (const k of Object.keys(n)) if (SERVER_OWNED_REQ.test(k) && typeof n[k] !== 'object') add(/(order|checkout|cart|pay|subscribe|buy|purchase|invoice|coupon)/i.test(x.url.pathname) ? 'MEDIUM' : 'LOW', 'client-owned', `client sends "${k}" — a field the server should own`, `${p ? p + '.' : ''}${k}=${String(n[k]).slice(0, 30)}`, where);
    });
    if (x.reqJson) walkReq(x.reqJson);
    else if (x.post && /x-www-form-urlencoded/.test(x.e.request.postData?.mimeType || '')) walkReq(Object.fromEntries(new URLSearchParams(x.post)));
    // GraphQL
    if (/graphql/i.test(x.url.pathname) && x.reqJson) {
      const q = JSON.stringify(x.reqJson);
      if (/__schema|__type/.test(q)) add('MEDIUM', 'graphql', 'GraphQL introspection used against this server', x.url.pathname, where);
      if (Array.isArray(x.reqJson)) add('LOW', 'graphql', 'GraphQL batching (brute-force amplification) is accepted', x.url.pathname, where);
    }
    // response headers
    for (const [k, v] of Object.entries(x.sh)) if (DEBUG_HEADER.test(k) && first1) add(/server-timing|x-request-id/i.test(k) ? 'INFO' : 'LOW', 'headers', `informative header "${k}"`, String(v).slice(0, 80), where);
    if (x.sh['access-control-allow-origin'] === '*' && (x.rh.authorization || x.rh.cookie) && first1) add('MEDIUM', 'cors', 'Access-Control-Allow-Origin: * on an authenticated call', x.url.pathname, where);
    if (x.sh['access-control-allow-credentials'] === 'true' && x.rh.origin && x.sh['access-control-allow-origin'] === x.rh.origin && !first.has(new URL(x.rh.origin).host)) add('HIGH', 'cors', 'credentials allowed for a foreign origin that was reflected', `${x.rh.origin}`, where);
    for (const c of x.e.response.cookies || []) {
      const name = c.name; const sess = /sess|sid|token|auth|jwt|login/i.test(name);
      if (sess && !c.httpOnly) add('MEDIUM', 'cookies', `session-like cookie "${name}" readable by JavaScript (no HttpOnly)`, `${name}`, where);
      if (x.url.protocol === 'https:' && !c.secure) add('MEDIUM', 'cookies', `cookie "${name}" without Secure on HTTPS`, name, where);
      if (sess && !c.sameSite) add('LOW', 'cookies', `session-like cookie "${name}" without SameSite`, name, where);
    }
    if (first1 && x.json !== undefined && (x.rh.authorization || x.rh.cookie) && x.status === 200 && x.method === 'GET' && !/no-store|private/.test(x.sh['cache-control'] || '')) add('LOW', 'caching', 'authenticated JSON without Cache-Control: no-store/private', x.url.pathname, where);
    if (first1 && /html/.test(x.mime) && x.status === 200) for (const h of SEC_HEADERS) if (!x.sh[h]) add('LOW', 'headers', `page without ${h}`, x.url.pathname, where);

    // response body
    const body = x.text;
    if (STACK.test(body)) add(x.status >= 500 || x.status >= 400 ? 'MEDIUM' : 'MEDIUM', 'verbose-errors', `stack trace / SQL / framework error in the response (HTTP ${x.status})`, body.match(STACK)[0].slice(0, 80), where);
    if (PATH_LEAK.test(body)) add('MEDIUM', 'verbose-errors', 'server file path in the response', body.match(PATH_LEAK)[0].slice(0, 80), where);
    if (x.json && /"(debug|trace|stack|sql|query|exception)"\s*:/.test(body.slice(0, 20000))) add('LOW', 'verbose-errors', 'debug-like field in a JSON response', x.url.pathname, where);
    for (const [re, name, sev] of VALUE_PATTERNS) { const m = body.match(re); if (m && first1) add(sev, 'secrets', `${name} in a response`, mask(m[0]), where); }
    for (const t of body.match(JWT) || []) { const d = decodeJwt(t); if (d?.payload?.role === 'service_role') add('CRITICAL', 'secrets', 'Supabase service_role JWT in a response', mask(t), where); }
    if (x.json !== undefined && first1) {
      const emails = new Set(); let objects = 0; const fieldsHere = new Set(); let maxFields = 0; let arrayMax = 0;
      walk(x.json, (n, p) => {
        if (Array.isArray(n)) arrayMax = Math.max(arrayMax, n.length);
        if (n && typeof n === 'object' && !Array.isArray(n)) {
          objects++; const ks = Object.keys(n); maxFields = Math.max(maxFields, ks.length);
          for (const k of ks) {
            fieldsHere.add(k);
            const v = n[k];
            if (SECRET_FIELD.test(k) && v !== null && v !== '' && typeof v !== 'boolean') add(/pass|hash|salt|secret|private|mfa|otp|recovery|reset|card|cvv|ssn|pesel/i.test(k) ? 'HIGH' : 'MEDIUM', 'response-exposure', `response contains "${k}"`, `${p ? p + '.' : ''}${k}=${mask(typeof v === 'object' ? JSON.stringify(v) : v)}`, where);
            else if (INTERNAL_FIELD.test(k) && v !== null && v !== '') add('LOW', 'response-exposure', `internal-looking field "${k}" returned to the client`, `${p ? p + '.' : ''}${k}`, where);
            if (typeof v === 'string') { const m = v.match(EMAIL); if (m) m.forEach((e) => emails.add(e.toLowerCase())); }
          }
        }
      });
      if (emails.size >= 3) add('HIGH', 'response-exposure', `${emails.size} distinct e-mail addresses in one response — other users' data?`, [...emails].slice(0, 2).map(mask).join(', '), where);
      emailsPerResponse.push({ key: `${x.method} ${normPath(x.url.pathname)}`, emails });
      if (maxFields > 30) add('LOW', 'over-fetching', `objects with ${maxFields} fields — does the UI need them all?`, x.url.pathname, where);
      if (arrayMax >= 100 && x.method === 'GET') add('LOW', 'over-fetching', `a list of ${arrayMax}+ items returned at once (pagination / limits?)`, x.url.pathname, where);
      if (uiFields) {
        const extra = [...fieldsHere].filter((k) => !uiFields.has(k));
        if (extra.length) { const key = `${x.method} ${normPath(x.url.pathname)}`; const s = extraFields.get(key) || new Set(); extra.forEach((f) => s.add(f)); extraFields.set(key, s); }
      }
    }
    // websocket messages
    for (const m of x.ws.slice(0, 200)) {
      const d = String(m.data || '');
      for (const [re, name, sev] of VALUE_PATTERNS) if (m.type === 'receive' && re.test(d)) add(sev, 'secrets', `${name} in a WebSocket message`, mask(d.match(re)[0]), where);
      if (m.type === 'receive' && STACK.test(d)) add('MEDIUM', 'verbose-errors', 'stack trace in a WebSocket message', d.slice(0, 60), where);
    }
  }

  // noise: duplicates, polling, failing calls, big payloads
  const byUrl = new Map(); entries.forEach((x) => { const k = `${x.method} ${x.url.href}`; byUrl.set(k, (byUrl.get(k) || 0) + 1); });
  for (const [k, n] of byUrl) if (n >= 4 && k.startsWith('GET')) add('INFO', 'noise', `the same GET ${n} times in one capture (cache, polling, N+1?)`, k.slice(0, 120), null);
  for (const r of inv.values()) {
    const bad = Object.entries(r.statuses).filter(([s]) => +s >= 400).reduce((a, [, c]) => a + c, 0);
    if (bad >= 3) add('INFO', 'noise', `${bad} failing responses on one endpoint`, `${r.key} ${JSON.stringify(r.statuses)}`, null);
    if (r.bytes > 1_500_000) add('LOW', 'over-fetching', `${Math.round(r.bytes / 1024)} KB transferred by one endpoint`, r.key, null);
  }
  // sequential ids
  const idPaths = new Map();
  for (const x of entries) { const m = x.url.pathname.match(/\/(\d{1,9})(?:\/|$)/); if (m && isFirst(x.url) && x.method === 'GET') { const k = normPath(x.url.pathname); const s = idPaths.get(k) || new Set(); s.add(+m[1]); idPaths.set(k, s); } }
  for (const [k, s] of idPaths) if (s.size >= 1 && /\/:id/.test(k) && /(order|invoice|user|account|document|file|message|ticket|booking|profile|address|payment|cart)/i.test(k)) add('INFO', 'idor-leads', 'object endpoint with numeric ids — test with a second account (IDOR / BOLA)', `${k} (ids seen: ${[...s].slice(0, 4).join(', ')})`, null);

  // OpenAPI diff
  let spec = null;
  if (o.openapi) {
    const sp = JSON.parse(fs.readFileSync(o.openapi, 'utf8')); const defined = new Set();
    for (const [p, ops] of Object.entries(sp.paths || {})) for (const m of Object.keys(ops)) if (/^(get|post|put|patch|delete)$/i.test(m)) defined.add(`${m.toUpperCase()} ${p.replace(/\{[^}]+\}/g, ':id')}`);
    const seenNorm = new Set(); for (const r of inv.values()) { const u = new URL(r.key.split(' ')[1]); if (first.has(u.host)) seenNorm.add(`${r.key.split(' ')[0]} ${normPath(u.pathname)}`); }
    const base = (sp.servers?.[0]?.url || '').replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '');
    const stripBase = (s) => { const [m, p] = s.split(' '); return `${m} ${p.startsWith(base) && base ? p.slice(base.length) || '/' : p}`; };
    const seenRel = new Set([...seenNorm].map(stripBase));
    const definedNorm = new Set([...defined].map((d) => d.replace(/:id/g, ':id')));
    const shadow = [...seenRel].filter((s) => ![...definedNorm].some((d) => d === s || d.replace(/:[a-z]+/g, ':id') === s.replace(/:[a-z]+/g, ':id')));
    const unused = [...definedNorm].filter((d) => ![...seenRel].some((s) => s.replace(/:[a-z]+/g, ':id') === d.replace(/:[a-z]+/g, ':id')));
    spec = { defined: defined.size, shadow, unused };
    shadow.slice(0, 40).forEach((s) => add('MEDIUM', 'shadow-endpoints', 'endpoint used by the client but missing from the OpenAPI spec (undocumented / shadow API)', s, null));
  }

  // two-user comparison
  let compare = null;
  if (o.compare) {
    const other = analyseLight(JSON.parse(fs.readFileSync(o.compare, 'utf8')), first);
    const mine = analyseLight(har, first);
    const identical = [];
    for (const [k, h] of mine.bodies) if (other.bodies.get(k) === h && mine.auth.has(k)) identical.push(k);
    const sharedEmails = [...mine.emails].filter((e) => other.emails.has(e)).length;
    compare = { identicalAuthenticatedBodies: identical, sharedEmailCount: sharedEmails };
    identical.slice(0, 30).forEach((k) => add('LOW', 'compare', 'identical response body for two different sessions on an authenticated endpoint — public data, or missing per-user scoping?', k, null));
    if (sharedEmails > 2) add('MEDIUM', 'compare', `${sharedEmails} e-mail addresses appear in both captures (each should see only its own data)`, 'check endpoints returning user lists', null);
  }

  const extra = [...extraFields].map(([k, s]) => ({ endpoint: k, fieldsNotInUi: [...s].slice(0, 40) }));
  return { first: [...first], entries: entries.length, inventory: [...inv.values()].map((r) => ({ ...r, mimes: [...r.mimes] })).sort((a, b) => b.n - a.n), thirdParties: [...thirdParties].map(([host, t]) => ({ host, n: t.n, authSent: t.authSent, cookieSent: t.cookieSent, queryKeys: [...t.queryKeys].slice(0, 12) })), jwts: [...jwtSeen.values()].map((d) => ({ alg: d.header.alg, claims: Object.keys(d.payload) })), findings, extraFields: extra, spec, compare };
}

function analyseLight(har, first) {
  const bodies = new Map(); const auth = new Set(); const emails = new Set();
  for (const e of har.log?.entries || []) {
    let u; try { u = new URL(e.request.url); } catch { continue; }
    if (!first.has(u.host) || e.request.method !== 'GET' || e.response.status !== 200) continue;
    const text = bodyOf(e.response.content); if (!/^[\[{]/.test(text.trim())) continue;
    const k = `GET ${u.origin}${normPath(u.pathname)}${u.search}`;
    bodies.set(k, crypto.createHash('sha1').update(text).digest('hex'));
    if ((e.request.headers || []).some((h) => /^(authorization|cookie)$/i.test(h.name))) auth.add(k);
    (text.match(EMAIL) || []).forEach((m) => emails.add(m.toLowerCase()));
  }
  return { bodies, auth, emails };
}

// ------------------------------------------------------------------ output
const ORDER = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3, INFO: 4 };
function print(res, maxEx) {
  const f = res.findings.slice().sort((a, b) => ORDER[a.severity] - ORDER[b.severity]);
  const cnt = (s) => f.filter((x) => x.severity === s).length;
  console.log(`# HAR audit — ${res.entries} requests · first party: ${res.first.join(', ')}`);
  console.log(`CRITICAL ${cnt('CRITICAL')} · HIGH ${cnt('HIGH')} · MEDIUM ${cnt('MEDIUM')} · LOW ${cnt('LOW')} · INFO ${cnt('INFO')}\n`);
  const groups = new Map(); f.forEach((x) => { const g = groups.get(x.category) || []; g.push(x); groups.set(x.category, g); });
  for (const [cat, list] of [...groups].sort((a, b) => ORDER[a[1][0].severity] - ORDER[b[1][0].severity])) {
    console.log(`## ${cat} (${list.length})`);
    list.slice(0, maxEx).forEach((x) => console.log(`- [${x.severity}] ${x.title}\n    ${x.where ? x.where + ' — ' : ''}${x.evidence}`));
    if (list.length > maxEx) console.log(`  … ${list.length - maxEx} more (see --out)`);
    console.log('');
  }
  console.log('## Third-party origins');
  if (!res.thirdParties.length) console.log('none');
  res.thirdParties.sort((a, b) => b.n - a.n).slice(0, 25).forEach((t) => console.log(`- ${t.host} · ${t.n} calls${t.cookieSent ? ' · cookies sent' : ''}${t.authSent ? ' · AUTH SENT' : ''}${t.queryKeys.length ? ' · query keys: ' + t.queryKeys.join(',') : ''}`));
  console.log('\n## Endpoint inventory (top 25 by calls)');
  res.inventory.slice(0, 25).forEach((r) => console.log(`- ${String(r.n).padStart(3)}× ${r.key}  ${JSON.stringify(r.statuses)}${r.auth ? ' [auth]' : ''}`));
  if (res.extraFields.length) { console.log('\n## Fields returned but not in --ui-fields (candidates to remove from the response)'); res.extraFields.slice(0, 15).forEach((x) => console.log(`- ${x.endpoint}: ${x.fieldsNotInUi.join(', ')}`)); }
  if (res.spec) console.log(`\n## OpenAPI: ${res.spec.defined} operations defined · ${res.spec.shadow.length} used but undocumented · ${res.spec.unused.length} documented but not seen in this capture`);
  if (res.compare) console.log(`\n## Compare: ${res.compare.identicalAuthenticatedBodies.length} identical authenticated bodies · ${res.compare.sharedEmailCount} shared e-mails`);
  console.log('\nEvery line above is a lead; confirm with a request. Secrets are masked.');
}

// ------------------------------------------------------------------ self-test
function selftest() {
  const E = (method, url, o = {}) => ({ request: { method, url, headers: Object.entries(o.rh || {}).map(([name, value]) => ({ name, value })), postData: o.post ? { mimeType: 'application/json', text: JSON.stringify(o.post) } : undefined }, response: { status: o.status || 200, headers: Object.entries(o.sh || {}).map(([name, value]) => ({ name, value })), cookies: o.cookies || [], content: { mimeType: o.mime || 'application/json', text: typeof o.body === 'string' ? o.body : JSON.stringify(o.body ?? {}) } } });
  const jwt = (p) => `${Buffer.from('{"alg":"HS256","typ":"JWT"}').toString('base64url')}.${Buffer.from(JSON.stringify(p)).toString('base64url')}.sig_sig_sig`;
  const har = { log: { entries: [
    E('GET', 'https://app.test/', { mime: 'text/html', body: '<html></html>' }),
    E('GET', 'https://app.test/api/users', { rh: { cookie: 'sid=abcdef123456' }, sh: { 'x-powered-by': 'Express', 'access-control-allow-origin': '*' }, body: [{ id: 1, email: 'a@x.com', password_hash: '$2b$10$' + 'a'.repeat(53), is_admin: true }, { id: 2, email: 'b@x.com' }, { id: 3, email: 'c@x.com' }] }),
    E('GET', 'https://app.test/api/orders/1042', { rh: { cookie: 'sid=abcdef123456' }, body: { id: 1042, cost_price: 40, total: 100 } }),
    E('POST', 'https://app.test/api/checkout', { rh: { cookie: 'sid=abcdef123456' }, post: { items: [{ productId: 17, quantity: 1, price: 100 }], total: 100 }, body: { ok: true } }),
    E('GET', 'https://app.test/api/crash', { status: 500, body: 'TypeError: x is not a function\n    at handler (C:\\Users\\dev\\app\\server.js:42:13)\n' }),
    E('GET', 'https://app.test/api/config', { body: { stripe: 'sk_live_' + 'A1b2C3d4E5f6G7h8', note: 'x' } }),
    E('GET', 'https://app.test/api/me?token=abcdef1234567890', { rh: { authorization: 'Bearer ' + jwt({ sub: 1, role: 'admin' }) }, body: { id: 1 }, cookies: [{ name: 'session', httpOnly: false, secure: false }] }),
    E('GET', 'https://track.example/collect?id=1', { rh: { authorization: 'Bearer abcdefghijkl' }, body: {} }),
    E('POST', 'https://app.test/graphql', { post: { query: '{ __schema { types { name } } }' }, body: { data: {} } }),
  ] } };
  if (opt('--write-sample', null)) { fs.writeFileSync(opt('--write-sample'), JSON.stringify(har, null, 2)); console.log(`sample HAR written to ${opt('--write-sample')}`); }
  const res = analyse(har, { firstParty: 'app.test', uiFields: ['id', 'total'] });
  const has = (re) => res.findings.some((f) => re.test(f.title));
  const checks = [
    ['password hash in a response', has(/"password_hash"|password hash/)],
    ['e-mails of several users in one response', has(/distinct e-mail addresses/)],
    ['Stripe live key', has(/Stripe live secret key/)],
    ['stack trace and path', has(/stack trace/) && has(/file path/)],
    ['token in URL', has(/in the URL query/)],
    ['auth header to a third party', has(/third-party origin/)],
    ['client-owned price / total', has(/client sends "price"/) && has(/client sends "total"/)],
    ['GraphQL introspection', has(/introspection/)],
    ['non-HttpOnly session cookie', has(/readable by JavaScript/)],
    ['JWT role claim noted', has(/role\/plan claims/)],
    ['CORS * on authenticated call', has(/Access-Control-Allow-Origin: \*/)],
    ['over-fetch vs ui-fields', res.extraFields.length > 0],
  ];
  console.log('HAR AUDIT SELF-TEST');
  for (const [n, p] of checks) console.log(`  ${p ? 'PASS' : 'FAIL'}  ${n}`);
  process.exitCode = checks.every(([, p]) => p) ? 0 : 1;
}

// ------------------------------------------------------------------ main
if (flag('--selftest')) selftest();
else {
  const file = args.find((a) => !a.startsWith('--') && !['--first-party', '--ui-fields', '--openapi', '--compare', '--out', '--max-examples'].includes(args[args.indexOf(a) - 1]));
  if (!file) { console.error('Usage: node har-audit.mjs capture.har [--first-party hosts] [--ui-fields fields.txt] [--openapi spec.json] [--compare other.har] [--out audit.json]\n       node har-audit.mjs --selftest'); process.exit(1); }
  const har = JSON.parse(fs.readFileSync(file, 'utf8'));
  const uiFields = opt('--ui-fields', null) ? fs.readFileSync(opt('--ui-fields'), 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean) : null;
  const res = analyse(har, { firstParty: opt('--first-party', ''), uiFields, openapi: opt('--openapi', null), compare: opt('--compare', null) });
  print(res, Number(opt('--max-examples', 4)));
  if (opt('--out', null)) { fs.writeFileSync(opt('--out'), JSON.stringify(res, null, 2)); console.log(`wrote ${opt('--out')}`); }
  if (res.findings.some((f) => f.severity === 'CRITICAL')) process.exitCode = 2;
}

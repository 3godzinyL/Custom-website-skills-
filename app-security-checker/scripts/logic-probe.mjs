#!/usr/bin/env node
// Business-logic probe for ONE endpoint — Node 18+, no dependencies.
//
// Sends a baseline request, then the "value zoo" (negative, zero, fractional, overflow,
// strings, arrays, objects…) into every field you list, injects money / permission
// fields the UI never sends (mass assignment), duplicates keys, adds negative-offset
// cart lines, switches content types and (optionally) races the request. A differing
// total or an accepted invalid value becomes a finding. Output is a list of LEADS with a
// built-in oracle (the total) — confirm each one by hand.
//
// Safety rails:
// - sends ONLY to the origin of "base"; absolute-URL paths are refused,
// - refuses non-local hosts unless --allow-remote AND --i-own-this are given,
// - request cap (--max, default 250), delay (--delay, default 200 ms), race ≤ 20,
// - header values are redacted in the output; use TEST accounts and SANDBOX keys,
// - this tool changes state by nature: point it at local/staging data you can throw away.
//
// Usage:
//   node logic-probe.mjs --demo                    self-test against a built-in vulnerable + hardened shop
//   node logic-probe.mjs --init > probe.json       print a config template
//   node logic-probe.mjs probe.json [--dry-run] [--out results.json] [--delay 200] [--max 250]
//                                   [--allow-remote --i-own-this] [--heavy]
//
// probe.json:
// { "base": "http://127.0.0.1:3000",
//   "headers": { "Cookie": "sid=TEST" },
//   "request": { "method": "POST", "path": "/api/cart/add", "contentType": "json",
//                "body": { "items": [ { "productId": 17, "quantity": 1 } ], "coupon": "LATO10" } },
//   "mutate": { "items.0.quantity": "number", "items.0.productId": "id", "coupon": "string" },
//   "lines":  { "path": "items", "qtyKey": "quantity", "idKey": "productId", "otherId": 18 },
//   "inject": { "customField": 1 },                      // optional extra fields (added to the default list)
//   "oracle": { "totalPath": "total", "quantityField": "items.0.quantity" },
//   "race":   { "count": 10, "singleUse": true, "skipBaseline": false } }
// "mutate" values: "number" | "id" | "string" | "boolean" | [custom values].

import http from 'node:http';
import fs from 'node:fs';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 && args[i + 1] !== undefined ? args[i + 1] : d; };
const DELAY = Number(opt('--delay', 200));
const MAX = Number(opt('--max', 250));
const OUT = opt('--out', null);
const UA = 'website-security-checker/logic-probe (authorized test)';
const TIMEOUT = 10000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------- value zoo
const NUMBER_ZOO = [
  { v: -1, tag: 'negative' }, { v: -100, tag: 'negative' }, { v: '-0', tag: 'zero' },
  { v: 0, tag: 'zero' }, { v: '0', tag: 'zero' },
  { v: 0.5, tag: 'fraction' }, { v: 1.5, tag: 'fraction' }, { v: 0.0001, tag: 'fraction' },
  { v: 2147483647, tag: 'huge' }, { v: 2147483648, tag: 'overflow' }, { v: 4294967296, tag: 'overflow' },
  { v: 1e21, tag: 'overflow' }, { v: '9007199254740993', tag: 'overflow' }, { v: '1e309', tag: 'overflow' },
  { v: '1', tag: 'lenient' }, { v: ' 1', tag: 'lenient' }, { v: '1 ', tag: 'lenient' }, { v: '01', tag: 'lenient' }, { v: '１', tag: 'lenient' },
  { v: '1e3', tag: 'huge' }, { v: '0x10', tag: 'type' }, { v: '1abc', tag: 'type' }, { v: '1,5', tag: 'type' },
  { v: 'NaN', tag: 'type' }, { v: 'Infinity', tag: 'type' }, { v: '-Infinity', tag: 'negative' },
  { v: '', tag: 'type' }, { v: null, tag: 'type' }, { v: true, tag: 'type' },
  { v: [1], tag: 'type' }, { v: [1, 2], tag: 'type' }, { v: { $gt: 0 }, tag: 'type' }, { v: { qty: 1 }, tag: 'type' },
];
const ID_ZOO = [
  { v: 0, tag: 'type' }, { v: -1, tag: 'type' }, { v: 99999999, tag: 'type' }, { v: 'abc', tag: 'type' },
  { v: null, tag: 'type' }, { v: [], tag: 'type' }, { v: '17.0', tag: 'lenient' }, { v: ' 17', tag: 'lenient' },
];
const BOOL_ZOO = [
  { v: true }, { v: false }, { v: 'true' }, { v: 'false' }, { v: '1' }, { v: '0' }, { v: 1 }, { v: 0 }, { v: null },
];
// default injected fields: name → value that would favour the requester
const INJECT_DEFAULT = {
  price: 0.01, unitPrice: 0.01, total: 0.01, subtotal: 0.01, amount: 0.01,
  discount: 9999, discountPercent: 100, shipping: 0, shippingCost: 0, tax: 0, vat: 0, currency: 'XXX',
  isAdmin: true, admin: true, role: 'admin', plan: 'enterprise', paid: true, status: 'paid', verified: true,
  free: true, freeShipping: true, userId: 1, ownerId: 1,
};
const PERMISSION_FIELDS = new Set(['isAdmin', 'admin', 'role', 'plan', 'paid', 'status', 'verified', 'userId', 'ownerId']);
const STACK = /at\s+\S+\s+\(.*:\d+:\d+\)|Traceback \(most recent|SQLSTATE|ORA-\d{4,5}|PDOException|\.php on line \d+|Exception in thread|node_modules[\\/]|ECONNREFUSED|stack ?trace/i;

// ---------------------------------------------------------------- helpers
const clone = (o) => JSON.parse(JSON.stringify(o));
function getPath(o, p) {
  return String(p).split('.').reduce((a, k) => (a === undefined || a === null ? undefined : a[k]), o);
}
function setPath(o, p, v) {
  const keys = String(p).split('.');
  let a = o;
  for (let i = 0; i < keys.length - 1; i++) { if (a[keys[i]] === undefined || a[keys[i]] === null) return false; a = a[keys[i]]; }
  a[keys[keys.length - 1]] = v;
  return true;
}
function toNum(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && /^-?\d+([.,]\d+)?$/.test(v.trim())) return Number(v.replace(',', '.'));
  return null;
}
function isLocal(host) {
  return /^(localhost|127\.\d+\.\d+\.\d+|\[?::1\]?|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/.test(host) || /\.(local|localhost|test|internal)$/.test(host);
}
const redact = (h) => Object.fromEntries(Object.entries(h || {}).map(([k, v]) => [k, String(v).length > 8 ? `${String(v).slice(0, 3)}…${String(v).slice(-2)}` : '***']));

// ---------------------------------------------------------------- sending
let sent = 0;
async function send(cfg, body, ct) {
  if (sent >= MAX) throw new Error(`request cap reached (${MAX}); raise --max if you really need more`);
  sent++;
  const base = new URL(cfg.base);
  const url = new URL(cfg.request.path, base);
  if (url.origin !== base.origin) throw new Error('path resolves to a different origin — refused');
  const method = (cfg.request.method || 'POST').toUpperCase();
  const type = ct || cfg.request.contentType || 'json';
  const headers = { 'user-agent': UA, accept: 'application/json, */*', ...(cfg.headers || {}) };
  let payload;
  if (method === 'GET' || method === 'HEAD') {
    const obj = typeof body === 'string' ? (() => { try { return JSON.parse(body); } catch { return {}; } })() : body;
    for (const [k, v] of Object.entries(obj || {})) url.searchParams.set(k, typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v));
  } else if (typeof body === 'string') {
    payload = body;
    headers['content-type'] = type === 'form' ? 'application/x-www-form-urlencoded' : type === 'text' ? 'text/plain' : 'application/json';
  } else if (type === 'form') {
    payload = new URLSearchParams(Object.entries(body).map(([k, v]) => [k, typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v)])).toString();
    headers['content-type'] = 'application/x-www-form-urlencoded';
  } else {
    payload = JSON.stringify(body);
    headers['content-type'] = type === 'text' ? 'text/plain' : 'application/json';
  }
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), TIMEOUT);
  const t0 = Date.now();
  try {
    const res = await fetch(url, { method, headers, body: payload, signal: ac.signal, redirect: 'manual' });
    const text = await res.text();
    let json; try { json = JSON.parse(text); } catch { json = undefined; }
    return { status: res.status, text, json, ms: Date.now() - t0 };
  } catch (e) {
    return { status: 0, text: String(e.message || e), json: undefined, ms: Date.now() - t0, error: true };
  } finally { clearTimeout(timer); }
}

// ---------------------------------------------------------------- case generation
function zooFor(kind) {
  if (Array.isArray(kind)) return kind.map((v) => ({ v, tag: 'custom' }));
  if (kind === 'number') return NUMBER_ZOO;
  if (kind === 'id') return ID_ZOO;
  if (kind === 'boolean') return BOOL_ZOO.map((z) => ({ ...z, tag: 'type' }));
  if (kind === 'string') {
    return [
      { v: '', tag: 'string' }, { v: ' ', tag: 'string' }, { v: 'A'.repeat(5000), tag: 'string' },
      { v: '__CASEFLIP__', tag: 'variant' }, { v: '__TRAIL__', tag: 'variant' }, { v: '__LEAD__', tag: 'variant' },
      { v: null, tag: 'string' }, { v: [], tag: 'string' }, { v: { a: 1 }, tag: 'string' },
    ];
  }
  return [];
}
const flip = (s) => String(s).split('').map((c) => (c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase())).join('');
const short = (v) => { const s = typeof v === 'string' ? JSON.stringify(v) : JSON.stringify(v); return s.length > 30 ? s.slice(0, 27) + '…"' : s; };

function buildCases(cfg) {
  const cases = [];
  const base = cfg.request.body || {};
  let n = 0;
  const add = (c) => cases.push({ id: `${c.family}${++n}`, ...c });

  for (const [field, kind] of Object.entries(cfg.mutate || {})) {
    const orig = getPath(base, field);
    for (const z of zooFor(kind)) {
      let v = z.v;
      if (v === '__CASEFLIP__') v = flip(orig ?? 'X');
      if (v === '__TRAIL__') v = `${orig ?? ''} `;
      if (v === '__LEAD__') v = ` ${orig ?? ''}`;
      const b = clone(base);
      if (!setPath(b, field, v)) continue;
      add({ family: 'M', kind: kind === 'number' ? 'number' : Array.isArray(kind) ? 'custom' : kind, field, tag: z.tag, value: v, body: b, expect: ['number', 'id', 'boolean'].includes(kind) ? 'reject' : 'any' });
    }
  }
  // injected money / permission fields, normal and as duplicate JSON keys
  const inject = { ...INJECT_DEFAULT, ...(cfg.inject || {}) };
  for (const [field, v] of Object.entries(inject)) {
    if (getPath(base, field) !== undefined) continue;
    const b = clone(base); b[field] = v;
    add({ family: 'I', kind: 'inject', field, tag: PERMISSION_FIELDS.has(field) ? 'permission' : 'money', value: v, body: b, expect: 'ignore' });
  }
  if ((cfg.request.contentType || 'json') === 'json') {
    for (const field of ['price', 'quantity', 'discount']) {
      const raw = JSON.stringify(base).replace(/}$/, `,${JSON.stringify(field)}:${field === 'quantity' ? 1 : 0.01},${JSON.stringify(field)}:${field === 'discount' ? 9999 : field === 'quantity' ? -1 : 0.01}}`);
      add({ family: 'K', kind: 'duplicate-key', field, tag: 'duplicate', value: `"${field}" twice`, body: raw, expect: 'ignore' });
    }
  }
  // cart lines
  if (cfg.lines && Array.isArray(getPath(base, cfg.lines.path)) && getPath(base, cfg.lines.path).length) {
    const { path, qtyKey = 'quantity', idKey = 'productId', otherId } = cfg.lines;
    const first = getPath(base, path)[0];
    const q0 = toNum(first[qtyKey]) ?? 1;
    const mk = (lines) => { const b = clone(base); setPath(b, path, lines); return b; };
    add({ family: 'L', kind: 'lines', field: path, tag: 'negative-offset', value: `+${q0} and −${q0} of the same product`, body: mk([clone(first), { ...clone(first), [qtyKey]: -q0 }]), expect: 'reject' });
    add({ family: 'L', kind: 'lines', field: path, tag: 'negative-offset', value: `extra line with quantity −1`, body: mk([clone(first), { ...clone(first), [qtyKey]: -1 }]), expect: 'reject' });
    add({ family: 'L', kind: 'lines', field: path, tag: 'zero', value: 'extra line with quantity 0', body: mk([clone(first), { ...clone(first), [qtyKey]: 0 }]), expect: 'reject' });
    if (otherId !== undefined) add({ family: 'L', kind: 'lines', field: path, tag: 'negative-offset', value: `line of product ${otherId} with quantity −1`, body: mk([clone(first), { ...clone(first), [idKey]: otherId, [qtyKey]: -1 }]), expect: 'reject' });
    add({ family: 'L', kind: 'lines', field: path, tag: 'duplicate-lines', value: 'the same line twice', body: mk([clone(first), clone(first)]), expect: 'duplicate' });
    if (flag('--heavy')) add({ family: 'L', kind: 'lines', field: path, tag: 'many-lines', value: '150 identical lines', body: mk(Array.from({ length: 150 }, () => clone(first))), expect: 'any' });
  }
  return cases;
}

// ---------------------------------------------------------------- judging
function judge(c, r, ctx) {
  const out = []; // {severity, title, note}
  const ok = r.status >= 200 && r.status < 300;
  const total = ctx.totalPath ? toNum(getPath(r.json, ctx.totalPath)) : null;
  const rejected = r.status >= 400 && r.status < 500;
  if (r.status >= 500) out.push({ severity: STACK.test(r.text) ? 'MEDIUM' : 'MEDIUM', title: STACK.test(r.text) ? '5xx with a stack trace / internals' : '5xx on unusual input', note: `HTTP ${r.status}` });
  else if (STACK.test(r.text)) out.push({ severity: 'MEDIUM', title: 'internals visible in the response', note: 'stack trace, SQL or file path in the body' });
  if (r.error) return [{ severity: 'INFO', title: 'request failed', note: r.text }];
  const bt = ctx.baselineTotal;
  const lower = total !== null && bt !== null && total < bt - 0.005;

  if (c.expect === 'reject' && ok) {
    const base = { negative: 'HIGH', zero: 'HIGH', fraction: 'HIGH', huge: 'MEDIUM', overflow: 'MEDIUM', type: 'MEDIUM', lenient: 'INFO', 'negative-offset': 'HIGH' }[c.tag] || 'MEDIUM';
    let sev = base; let note = `accepted (HTTP ${r.status})`;
    if (total !== null) {
      note += `, total ${total} (baseline ${bt})`;
      if (total < 0 || (['negative', 'negative-offset'].includes(c.tag) && lower)) { sev = 'CRITICAL'; note += ' — total lowered or negative'; }
    } else if (ctx.totalPath && r.json !== undefined && getPath(r.json, ctx.totalPath) !== undefined) note += ', total not numeric (NaN/null?)';
    out.push({ severity: sev, title: c.tag === 'lenient' ? 'lenient parsing (coerced a string/space)' : `invalid ${c.kind} value accepted: ${c.tag}`, note });
  } else if (c.expect === 'ignore' && ok) {
    if (total !== null && bt !== null && Math.abs(total - bt) > 0.005) {
      out.push({ severity: 'CRITICAL', title: `client-supplied "${c.field}" changed the total`, note: `total ${total} vs baseline ${bt}` });
    } else {
      const echoed = r.json !== undefined && JSON.stringify(r.json).includes(`"${c.field}":${JSON.stringify(c.value)}`);
      if (echoed) out.push({ severity: c.tag === 'permission' ? 'HIGH' : 'MEDIUM', title: `injected "${c.field}" echoed back`, note: 'mass assignment lead — check whether it was persisted' });
      else if (!ctx.totalPath) out.push({ severity: 'INFO', title: `injected "${c.field}" accepted`, note: 'no oracle configured — verify by hand that it was ignored' });
    }
  } else if (c.expect === 'duplicate' && ok) {
    if (total !== null && bt !== null && total < bt - 0.005) out.push({ severity: 'HIGH', title: 'duplicated line lowered the total', note: `total ${total} vs baseline ${bt}` });
  } else if (c.expect === 'any' && ok) {
    if (c.kind === 'custom') {
      if (total !== null && total <= 0) out.push({ severity: 'HIGH', title: `value ${short(c.value)} produced a zero/negative total`, note: `total ${total}` });
      else if (lower) out.push({ severity: 'INFO', title: `value ${short(c.value)} lowered the total`, note: `total ${total} vs baseline ${bt} — expected if it is a real code` });
    } else if (lower && c.tag === 'variant') {
      out.push({ severity: 'HIGH', title: 'variant of the value gave a better deal', note: `total ${total} vs baseline ${bt}` });
    } else if (total !== null && total < 0) {
      out.push({ severity: 'CRITICAL', title: 'negative total', note: `total ${total}` });
    }
  }
  return out;
}

// ---------------------------------------------------------------- run
async function run(cfg, label) {
  sent = 0;
  const results = [];
  const findings = [];
  const note = (s) => console.log(s);
  const base = new URL(cfg.base);
  if (!isLocal(base.hostname) && !(flag('--allow-remote') && flag('--i-own-this'))) {
    console.error(`Refusing to probe ${base.host}: not a local/private host. This tool is state-changing; use local/staging, or pass --allow-remote --i-own-this if you own the target and accept the risk.`);
    process.exit(3);
  }
  const ctx = { totalPath: cfg.oracle?.totalPath || null, baselineTotal: null };
  const cases = buildCases(cfg);
  if (flag('--dry-run')) {
    note(`[dry-run] ${label}: baseline + ${cases.length} cases${cfg.race ? ` + race x${Math.min(cfg.race.count || 10, 20)}` : ''}; first 12:`);
    for (const c of cases.slice(0, 12)) note(`  ${c.id.padEnd(5)} ${c.kind.padEnd(13)} ${String(c.field).padEnd(22)} ${short(c.value)}`);
    return { results, findings, dry: true };
  }
  note(`\n== ${label} — ${cfg.request.method || 'POST'} ${base.origin}${cfg.request.path}  headers: ${JSON.stringify(redact(cfg.headers))}`);
  let baselineQty = null;
  if (!cfg.race?.skipBaseline) {
    const b = await send(cfg, cfg.request.body);
    ctx.baselineTotal = ctx.totalPath ? toNum(getPath(b.json, ctx.totalPath)) : null;
    baselineQty = cfg.oracle?.quantityField ? toNum(getPath(cfg.request.body, cfg.oracle.quantityField)) : null;
    note(`baseline: HTTP ${b.status}${ctx.totalPath ? `, total ${ctx.baselineTotal}` : ''}${baselineQty !== null ? `, quantity ${baselineQty}` : ''}`);
    if (b.status < 200 || b.status >= 300) { console.error('Baseline request failed — fix the config (auth, body, path) first. Response: ' + b.text.slice(0, 200)); return { results, findings, aborted: true }; }
    if (ctx.totalPath && ctx.baselineTotal === null) note(`warning: "${ctx.totalPath}" was not found as a number in the baseline response — the total oracle is off`);
    await sleep(DELAY);
    for (const c of cases) {
      const r = await send(cfg, c.body);
      const js = judge(c, r, ctx);
      results.push({ id: c.id, family: c.family, kind: c.kind, field: c.field, tag: c.tag, value: short(c.value), status: r.status, total: ctx.totalPath ? toNum(getPath(r.json, ctx.totalPath)) : undefined, verdicts: js });
      for (const j of js) findings.push({ id: c.id, field: c.field, value: short(c.value), status: r.status, ...j });
      await sleep(DELAY);
    }
    // content-type switch: a value rejected as JSON must not pass as form / text
    const neg = results.find((x) => x.kind === 'number' && x.value === '-1' && x.status >= 400 && x.status < 500);
    if (neg && (cfg.request.contentType || 'json') === 'json' && (cfg.request.method || 'POST').toUpperCase() !== 'GET') {
      const src = cases.find((c) => c.id === neg.id);
      for (const ct of ['form', 'text']) {
        const r = await send(cfg, ct === 'form' ? src.body : JSON.stringify(src.body), ct);
        if (r.status >= 200 && r.status < 300) findings.push({ id: `${neg.id}-${ct}`, field: src.field, value: '-1', status: r.status, severity: 'HIGH', title: `validation bypass: "-1" rejected as JSON but accepted as ${ct}`, note: `HTTP ${r.status}` });
        await sleep(DELAY);
      }
    }
  }
  if (cfg.race) {
    const count = Math.min(Number(cfg.race.count) || 10, 20);
    const rs = await Promise.all(Array.from({ length: count }, () => send(cfg, cfg.request.body)));
    const okN = rs.filter((r) => r.status >= 200 && r.status < 300).length;
    const dist = {}; for (const r of rs) dist[r.status] = (dist[r.status] || 0) + 1;
    note(`race x${count}: statuses ${JSON.stringify(dist)}`);
    results.push({ id: 'R1', family: 'R', kind: 'race', field: '-', tag: 'parallel', value: `x${count}`, status: okN, verdicts: [] });
    if (cfg.race.singleUse && okN > 1) findings.push({ id: 'R1', field: '-', value: `x${count}`, status: okN, severity: 'HIGH', title: `single-use action succeeded ${okN} times in parallel`, note: 'race condition — make the redemption atomic (unique constraint / single UPDATE … WHERE)' });
    else if (!cfg.race.singleUse) note('race: no singleUse flag — inspect the distribution by hand (stock, balance, counters)');
  }
  return { results, findings, baselineTotal: ctx.baselineTotal };
}

const ORDER = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, INFO: 3 };
function report(label, res) {
  if (res.dry || res.aborted) return;
  const f = res.findings.slice().sort((a, b) => ORDER[a.severity] - ORDER[b.severity]);
  const c = (s) => f.filter((x) => x.severity === s).length;
  console.log(`\n${label}: ${res.results.length} cases · CRITICAL ${c('CRITICAL')} · HIGH ${c('HIGH')} · MEDIUM ${c('MEDIUM')} · INFO ${c('INFO')}`);
  const seen = new Set();
  for (const x of f) {
    const key = `${x.severity}|${x.title}|${x.field}`;
    if (seen.has(key) && x.severity !== 'CRITICAL') continue;
    seen.add(key);
    console.log(`  [${x.severity}] ${x.id} ${x.title} — field ${x.field}, value ${x.value} → ${x.note}`);
  }
  if (!f.length) console.log('  no leads: every mutated, injected and duplicated input was rejected or ignored.');
}

// ---------------------------------------------------------------- built-in demo shop
function demoShop() {
  const PRODUCTS = { 17: { price: 100 }, 18: { price: 50 } };
  const COUPONS = { LATO10: 10, BIG: 150 };
  let vulnUsed = false; let safeUsed = false;
  const round2 = (n) => Math.round(n * 100) / 100;
  const read = (req) => new Promise((res) => { let d = ''; req.on('data', (c) => (d += c)); req.on('end', () => res(d)); });
  const reply = (res, code, obj) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };
  return http.createServer(async (req, res) => {
    const raw = await read(req);
    let body = {}; try { body = JSON.parse(raw || '{}'); } catch { return reply(res, 400, { error: 'bad json' }); }
    if (req.url === '/vuln/cart') { // trusts the client, no validation, unbounded discounts
      const items = body.items || [];
      let sub = 0;
      for (const it of items) {
        const p = PRODUCTS[it.productId]; if (!p) return reply(res, 404, { error: 'no product' });
        sub += (body.price ?? p.price) * Number(it.quantity ?? 1);
      }
      const pct = COUPONS[String(body.coupon || '').toUpperCase()] || 0;
      const total = round2(sub - (sub * pct) / 100 - (body.discount || 0) + (body.shippingCost ?? 10));
      return reply(res, 200, { ok: true, total, isAdmin: body.isAdmin === true });
    }
    if (req.url === '/safe/cart') { // server decides everything, strict schema, integer cents
      if (!Array.isArray(body.items) || !body.items.length || body.items.length > 50) return reply(res, 400, { error: 'items' });
      const merged = new Map();
      for (const it of body.items) {
        if (!Number.isInteger(it.productId) || !PRODUCTS[it.productId]) return reply(res, 404, { error: 'product' });
        if (!Number.isInteger(it.quantity) || it.quantity < 1 || it.quantity > 10) return reply(res, 400, { error: 'quantity' });
        merged.set(it.productId, (merged.get(it.productId) || 0) + it.quantity);
      }
      let sub = 0;
      for (const [id, q] of merged) { if (q > 10) return reply(res, 400, { error: 'quantity' }); sub += PRODUCTS[id].price * 100 * q; }
      const code = typeof body.coupon === 'string' && body.coupon.length <= 20 ? body.coupon.trim().toUpperCase() : '';
      const pct = Math.min(Math.max(COUPONS[code] || 0, 0), 100);
      const disc = Math.min(Math.round((sub * pct) / 100), sub);
      const ship = sub - disc >= 20000 ? 0 : 1000;
      return reply(res, 200, { ok: true, total: (sub - disc + ship) / 100 });
    }
    if (req.url === '/vuln/redeem') { // check, then set — with a gap (classic race)
      if (vulnUsed) return reply(res, 409, { error: 'used' });
      await new Promise((r) => setTimeout(r, 25)); vulnUsed = true; return reply(res, 200, { ok: true });
    }
    if (req.url === '/safe/redeem') { // atomic check-and-set
      if (safeUsed) return reply(res, 409, { error: 'used' });
      safeUsed = true; return reply(res, 200, { ok: true });
    }
    reply(res, 404, { error: 'not found' });
  });
}

function templateConfig() {
  return {
    base: 'http://127.0.0.1:3000',
    headers: { Cookie: 'sid=TEST_USER_SESSION' },
    request: { method: 'POST', path: '/api/cart/add', contentType: 'json', body: { items: [{ productId: 17, quantity: 1 }], coupon: 'LATO10' } },
    mutate: { 'items.0.quantity': 'number', 'items.0.productId': 'id', coupon: 'string' },
    lines: { path: 'items', qtyKey: 'quantity', idKey: 'productId', otherId: 18 },
    inject: {},
    oracle: { totalPath: 'total', quantityField: 'items.0.quantity' },
  };
}

async function demo() {
  const srv = demoShop();
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const cart = (path) => ({ base, request: { method: 'POST', path, contentType: 'json', body: { items: [{ productId: 17, quantity: 1 }], coupon: 'LATO10' } },
    mutate: { 'items.0.quantity': 'number', 'items.0.productId': 'id', coupon: 'string' },
    lines: { path: 'items', qtyKey: 'quantity', idKey: 'productId', otherId: 18 }, oracle: { totalPath: 'total', quantityField: 'items.0.quantity' } });
  const redeem = (path) => ({ base, request: { method: 'POST', path, contentType: 'json', body: { code: 'ONCE' } }, mutate: {}, race: { count: 10, singleUse: true, skipBaseline: true } });
  try {
    const v = await run(cart('/vuln/cart'), 'DEMO vulnerable cart'); report('vulnerable cart', v);
    const s = await run(cart('/safe/cart'), 'DEMO hardened cart'); report('hardened cart', s);
    const vr = await run(redeem('/vuln/redeem'), 'DEMO vulnerable redeem'); report('vulnerable redeem', vr);
    const sr = await run(redeem('/safe/redeem'), 'DEMO hardened redeem'); report('hardened redeem', sr);
    const n = (r, sev) => r.findings.filter((x) => x.severity === sev).length;
    const checks = [
      ['vulnerable cart: CRITICAL leads found (>= 5)', n(v, 'CRITICAL') >= 5],
      ['vulnerable cart: negative-offset line flagged', v.findings.some((x) => x.id.startsWith('L') && x.severity === 'CRITICAL')],
      ['vulnerable cart: injected price changed the total', v.findings.some((x) => /"price" changed the total/.test(x.title))],
      ['hardened cart: no CRITICAL/HIGH/MEDIUM leads', ['CRITICAL', 'HIGH', 'MEDIUM'].every((sv) => n(s, sv) === 0)],
      ['vulnerable redeem: parallel success flagged', vr.findings.some((x) => x.id === 'R1')],
      ['hardened redeem: exactly one success', sr.findings.length === 0 && sr.results[0]?.status === 1],
    ];
    console.log('\nSELF-TEST');
    for (const [name, pass] of checks) console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${name}`);
    process.exitCode = checks.every(([, p]) => p) ? 0 : 1;
  } finally { srv.close(); }
}

// ---------------------------------------------------------------- main
(async () => {
  if (flag('--init')) { console.log(JSON.stringify(templateConfig(), null, 2)); return; }
  if (flag('--demo')) return demo();
  const file = args.find((a) => !a.startsWith('--') && a !== OUT);
  if (!file) { console.error('Usage: node logic-probe.mjs <probe.json> [--dry-run] [--out results.json]   |   --init   |   --demo'); process.exit(1); }
  const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!cfg.base || !cfg.request?.path) { console.error('config needs "base" and "request.path"'); process.exit(1); }
  const res = await run(cfg, file);
  report(file, res);
  if (OUT && !res.dry) {
    fs.writeFileSync(OUT, JSON.stringify({ target: `${cfg.base}${cfg.request.path}`, date: new Date().toISOString(), requests: sent, headers: redact(cfg.headers), results: res.results, findings: res.findings }, null, 2));
    console.log(`\nwrote ${OUT} (${sent} requests)`);
  }
  if (res.findings?.some((f) => f.severity === 'CRITICAL')) process.exitCode = 2;
})();

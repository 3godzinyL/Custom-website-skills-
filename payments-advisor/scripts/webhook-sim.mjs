#!/usr/bin/env node
// Payment webhook simulator — checks that a local receiver verifies signatures and is idempotent.
// Node 18+, no dependencies. Local or private hosts only unless --allow-remote --i-own-this.
//
//   node webhook-sim.mjs --url http://localhost:3000/api/webhooks/x --secret TEST_SECRET [--json '{"eventId":"e1","orderId":"o1","amount":1000,"currency":"PLN","status":"paid"}']
//                        [--payload file.json] [--algo sha256|sha384|sha512|md5] [--header Signature] [--prefix "sha256="] [--encoding hex|base64]
//   node webhook-sim.mjs --demo        built-in vulnerable and hardened receivers
//   node webhook-sim.mjs --selftest
//
// Sends: (1) valid signed request, (2) bad signature, (3) tampered amount with the old signature, (4) the valid request twice.
// Expected: 1 accepted, 2 and 3 rejected (4xx), 4 must not apply the effect twice (verify in your database).

import http from 'node:http';
import net from 'node:net';
import { createHmac, timingSafeEqual } from 'node:crypto';
import fs from 'node:fs';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 && args[i + 1] !== undefined ? args[i + 1] : d; };

const sign = (body, secret, algo, enc) => createHmac(algo, secret).update(body).digest(enc);

function isLocalHost(h) {
  if (h === 'localhost' || h === '::1' || h === '[::1]') return true;
  if (net.isIPv4(h)) { const [a, b] = h.split('.').map(Number); return a === 127 || a === 10 || (a === 192 && b === 168) || (a === 172 && b >= 16 && b <= 31); }
  return false;
}

async function post(url, body, headers) {
  const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body });
  const text = await res.text().catch(() => '');
  return { status: res.status, text: text.slice(0, 120) };
}

export async function simulate({ url, secret, payloadObj, algo = 'sha256', header = 'Signature', prefix = '', encoding = 'hex' }) {
  const good = JSON.stringify(payloadObj);
  const sig = prefix + sign(good, secret, algo, encoding);
  const bad = prefix + sign(good, secret + 'x', algo, encoding);
  const tampered = JSON.stringify({ ...payloadObj, amount: (Number(payloadObj.amount) || 100) * 100 || 1 });
  const out = [];
  out.push(['valid', await post(url, good, { [header]: sig })]);
  out.push(['bad-signature', await post(url, good, { [header]: bad })]);
  out.push(['tampered-body-old-signature', await post(url, tampered, { [header]: sig })]);
  out.push(['replay-1', await post(url, good, { [header]: sig })]);
  out.push(['replay-2', await post(url, good, { [header]: sig })]);
  const ok2 = (s) => s >= 200 && s < 300; const rej = (s) => s >= 400 && s < 500;
  const verdicts = [
    ['valid request accepted', ok2(out[0][1].status)],
    ['bad signature rejected (4xx)', rej(out[1][1].status)],
    ['tampered body rejected (4xx)', rej(out[2][1].status)],
    ['replays answered without error (idempotent receivers return 2xx and do nothing twice)', ok2(out[3][1].status) && ok2(out[4][1].status)],
  ];
  return { out, verdicts };
}

function receiver({ secret, hardened, algo = 'sha256', header = 'signature', encoding = 'hex' }) {
  const state = { effects: 0, seen: new Set() };
  const server = http.createServer((req, res) => {
    const chunks = []; req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      let evt; try { evt = JSON.parse(raw); } catch { res.statusCode = 400; return res.end('bad json'); }
      if (hardened) {
        const exp = Buffer.from(sign(raw, secret, algo, encoding)); const got = Buffer.from(String(req.headers[header] || ''));
        if (exp.length !== got.length || !timingSafeEqual(exp, got)) { res.statusCode = 401; return res.end('bad signature'); }
        if (state.seen.has(evt.eventId)) { res.statusCode = 200; return res.end('duplicate'); }
        state.seen.add(evt.eventId);
      }
      state.effects += 1; res.statusCode = 200; res.end('ok');
    });
  });
  return { server, state };
}
const listen = (server) => new Promise((r) => server.listen(0, '127.0.0.1', () => r(server.address().port)));

async function demo() {
  const secret = 'demo-secret'; const payloadObj = { eventId: 'evt_1', orderId: 'o1', amount: 1000, currency: 'PLN', status: 'paid' };
  const result = {};
  for (const hardened of [false, true]) {
    const { server, state } = receiver({ secret, hardened });
    const port = await listen(server);
    const r = await simulate({ url: `http://127.0.0.1:${port}/hook`, secret, payloadObj, header: 'signature' });
    server.close();
    result[hardened ? 'hardened' : 'vulnerable'] = { ...r, effects: state.effects };
    console.log(`\n${hardened ? 'HARDENED' : 'VULNERABLE'} receiver — effects applied: ${state.effects}`);
    for (const [name, v] of r.verdicts) console.log(`  ${v ? '✓' : '✗'} ${name}`);
  }
  return result;
}

async function selftest() {
  let ok = 0; let bad = 0;
  const t = (n, c) => { if (c) { ok++; console.log('  ✓ ' + n); } else { bad++; console.log('  ✗ ' + n); } };
  console.log('webhook-sim selftest');
  const r = await demo.call(null);
  t('vulnerable receiver fails at least two checks', r.vulnerable.verdicts.filter(([, v]) => !v).length >= 2);
  t('vulnerable receiver applies the effect more than once', r.vulnerable.effects > 1);
  t('hardened receiver passes all checks', r.hardened.verdicts.every(([, v]) => v));
  t('hardened receiver applies the effect exactly once', r.hardened.effects === 1);
  t('local host check', isLocalHost('localhost') && isLocalHost('192.168.1.5') && !isLocalHost('example.com') && !isLocalHost('8.8.8.8'));
  t('hmac is deterministic', sign('a', 'k', 'sha256', 'hex') === sign('a', 'k', 'sha256', 'hex'));
  console.log(`\n${ok} ok, ${bad} failed`);
  return bad === 0;
}

(async () => {
  if (flag('--selftest')) process.exit((await selftest()) ? 0 : 1);
  if (flag('--demo')) { await demo(); return; }
  const url = opt('--url'); const secret = opt('--secret');
  if (!url || !secret) { console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 13).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); process.exit(2); }
  const u = new URL(url);
  if (!isLocalHost(u.hostname) && !(flag('--allow-remote') && flag('--i-own-this'))) { console.error('Refusing a non-local host. Use --allow-remote --i-own-this only for systems you own.'); process.exit(2); }
  let payloadObj;
  try { payloadObj = opt('--payload') ? JSON.parse(fs.readFileSync(opt('--payload'), 'utf8')) : JSON.parse(opt('--json', '{"eventId":"evt_sim_1","orderId":"o-sim","amount":1000,"currency":"PLN","status":"paid"}')); }
  catch (e) { console.error('Payload is not valid JSON: ' + e.message); process.exit(2); }
  const r = await simulate({ url, secret, payloadObj, algo: opt('--algo', 'sha256'), header: opt('--header', 'Signature'), prefix: opt('--prefix', ''), encoding: opt('--encoding', 'hex') });
  for (const [name, res] of r.out) console.log(`${name.padEnd(30)} → ${res.status} ${res.text}`);
  console.log('');
  for (const [name, v] of r.verdicts) console.log(`${v ? '✓' : '✗'} ${name}`);
  console.log('\nNow check the database: the replay must not have applied the effect twice.');
  process.exit(r.verdicts.every(([, v]) => v) ? 0 : 1);
})();

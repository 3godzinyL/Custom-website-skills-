#!/usr/bin/env node
// Pack checker — validates the whole skills pack before a release or after any edit.
// Node 18+, no dependencies (uses js-yaml only if it can find one, otherwise a built-in heuristic).
//
//   node tools/check-pack.mjs              run every check (including script self-tests)
//   node tools/check-pack.mjs --fast       skip the script self-tests
//   node tools/check-pack.mjs --selftest   check the checker itself
//
// Checks: SKILL.md front matter (name matches folder, description <= 1024 chars, YAML-safe), files named in
// SKILL.md exist, shared reference files are identical across skills, inline scripts of HTML assets parse,
// every script with --selftest passes.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const FAST = args.includes('--fast');

const results = []; // {level:'ok'|'warn'|'fail', msg}
const tokens = []; // [skill, approx tokens of SKILL.md]
const ok = (m) => results.push({ level: 'ok', msg: m });
const warn = (m) => results.push({ level: 'warn', msg: m });
const fail = (m) => results.push({ level: 'fail', msg: m });

// groups of files that must stay byte-identical
const SHARED = [
  ['website-design/references/design-tokens-contract.md', 'website-maker/references/design-tokens-contract.md'],
  ['website-design/references/inspiration.md', 'website-maker/references/inspiration.md'],
  ['website-design/references/skill-routing.md', 'website-maker/references/skill-routing.md', 'website-strategist/references/skill-routing.md', 'website-start/references/skill-routing.md', 'payments-advisor/references/skill-routing.md', 'app-strategist/references/skill-routing.md'],
  ['payments-advisor/references/integration-recipes.md', 'website-maker/references/integration-recipes.md'],
  ['payments-advisor/scripts/webhook-sim.mjs', 'website-maker/scripts/webhook-sim.mjs'],
  ['website-design/references/existing-site-intake.md', 'website-maker/references/existing-site-intake.md'],
  ['website-strategist/scripts/brief-lint.mjs', 'app-strategist/scripts/brief-lint.mjs'],
  ['website-security-checker/references/logic-lab.md', 'app-security-checker/references/logic-lab.md'],
  ['website-security-checker/references/checks.md', 'app-security-checker/references/checks.md'],
  ['website-security-checker/references/code-review.md', 'app-security-checker/references/code-review.md'],
  ['website-security-checker/references/business-flows.md', 'app-security-checker/references/business-flows.md'],
  ['website-security-checker/scripts/map-routes.mjs', 'app-security-checker/scripts/map-routes.mjs'],
  ['website-security-checker/scripts/endpoint-matrix.mjs', 'app-security-checker/scripts/endpoint-matrix.mjs'],
  ['website-security-checker/scripts/logic-probe.mjs', 'app-security-checker/scripts/logic-probe.mjs'],
];

function loadYaml() {
  const candidates = [
    'js-yaml',
    path.join(process.env.APPDATA || '', 'npm/node_modules/electron-builder/node_modules/js-yaml'),
    path.join(process.env.APPDATA || '', 'npm/node_modules/js-yaml'),
  ];
  for (const c of candidates) { try { return createRequire(import.meta.url)(c); } catch { /* next */ } }
  return null;
}
const YAML = loadYaml();

function frontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return m ? m[1] : null;
}

function checkSkill(dir) {
  const skillFile = path.join(ROOT, dir, 'SKILL.md');
  const text = fs.readFileSync(skillFile, 'utf8');
  const fm = frontMatter(text);
  if (!fm) { fail(`${dir}/SKILL.md: brak front matter`); return; }
  let name; let description;
  if (YAML) {
    try { const o = YAML.load(fm); name = o.name; description = o.description; ok(`${dir}: front matter parsuje się jako YAML`); }
    catch (e) { fail(`${dir}/SKILL.md: YAML nie parsuje się: ${String(e.message).split('\n')[0]}`); return; }
  } else {
    name = (fm.match(/^name:\s*(.+)$/m) || [])[1];
    const raw = (fm.match(/^description:\s*(.+)$/m) || [])[1] || '';
    description = raw.replace(/^"([\s\S]*)"$/, '$1');
    if (!/^"/.test(raw) && /: /.test(raw)) fail(`${dir}/SKILL.md: opis bez cudzysłowu zawiera ": " (YAML go zepsuje)`);
    warn(`${dir}: brak js-yaml, użyto heurystyki zamiast parsera YAML`);
  }
  if (name !== dir) fail(`${dir}/SKILL.md: name "${name}" różni się od nazwy folderu`);
  if (!description) fail(`${dir}/SKILL.md: brak description`);
  else {
    if (description.length > 1024) fail(`${dir}/SKILL.md: description ma ${description.length} znaków (limit 1024)`);
    else ok(`${dir}: description ${description.length}/1024 znaków`);
  }
  // files named in SKILL.md
  const body = text.slice(text.indexOf('---', 3) + 3);
  tokens.push([dir, Math.round(text.length / 4)]);
  const refs = new Set();
  for (const m of body.matchAll(/`((?:references|scripts|assets)\/[A-Za-z0-9_.\-/]+\.(?:md|mjs|html|json))`/g)) refs.add(m[1]);
  let missing = 0;
  for (const r of refs) { if (!fs.existsSync(path.join(ROOT, dir, r))) { fail(`${dir}/SKILL.md wskazuje na brakujący plik ${r}`); missing++; } }
  if (!missing) ok(`${dir}: wszystkie ${refs.size} pliki wskazane w SKILL.md istnieją`);
  // every reference file should be mentioned in SKILL.md (so the model can find it)
  const refDir = path.join(ROOT, dir, 'references');
  if (fs.existsSync(refDir)) {
    const unlisted = fs.readdirSync(refDir).filter((f) => f.endsWith('.md') && !body.includes(f));
    if (unlisted.length) warn(`${dir}: pliki w references/ niewymienione w SKILL.md: ${unlisted.join(', ')}`);
  }
}

function sha(p) { return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'); }
function checkShared() {
  for (const group of SHARED) {
    const present = group.filter((g) => fs.existsSync(path.join(ROOT, g)));
    if (present.length !== group.length) { fail(`wspólne pliki: brakuje ${group.filter((g) => !present.includes(g)).join(', ')}`); continue; }
    const hashes = new Set(group.map((g) => sha(path.join(ROOT, g))));
    if (hashes.size === 1) ok(`identyczne: ${path.basename(group[0])} (${group.length} kopie)`);
    else fail(`RÓŻNE kopie ${path.basename(group[0])}: ${group.join(' · ')}`);
  }
}

function checkHtmlScripts() {
  const files = [];
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (['node_modules', '.git'].includes(e.name)) continue;
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p); else if (/\.html$/i.test(e.name) && p.includes(`${path.sep}assets${path.sep}`)) files.push(p);
    }
  })(ROOT);
  for (const f of files) {
    const rel = path.relative(ROOT, f).split(path.sep).join('/');
    const html = fs.readFileSync(f, 'utf8');
    const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
    let bad = false;
    for (const code of scripts) {
      try { new vm.Script(code.replace(/@@[A-Z_]+@@/g, '[]')); } catch (e) { fail(`${rel}: błąd składni w skrypcie: ${e.message}`); bad = true; }
    }
    if (!bad) ok(`${rel}: ${scripts.length} skrypt(y) bez błędów składni`);
    if (/DATA@\*\//.test(html) && !/\/\*@END@\*\//.test(html)) fail(`${rel}: znacznik @DATA@ bez @END@`);
  }
}

function runSelftests() {
  const scripts = [];
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (['node_modules', '.git'].includes(e.name)) continue;
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.mjs$/.test(e.name) && p.includes(`${path.sep}scripts${path.sep}`) && fs.readFileSync(p, 'utf8').includes('--selftest')) scripts.push(p);
    }
  })(ROOT);
  const seen = new Set();
  for (const s of scripts) {
    const h = sha(s); const rel = path.relative(ROOT, s).split(path.sep).join('/');
    if (seen.has(h)) continue; seen.add(h);          // identical copies run once
    const r = spawnSync(process.execPath, [s, '--selftest'], { encoding: 'utf8', timeout: 180000, cwd: path.dirname(s) });
    if (r.status === 0) ok(`samotest przechodzi: ${rel}`);
    else fail(`samotest NIE przechodzi: ${rel}\n${(r.stdout || '').split('\n').slice(-6).join('\n')}${r.stderr || ''}`);
  }
}

function selftest() {
  let n = 0; let bad = 0;
  const t = (name, c) => { n++; if (!c) { bad++; console.log('  ✗ ' + name); } else console.log('  ✓ ' + name); };
  console.log('check-pack selftest');
  t('front matter jest wykrywany', frontMatter('---\nname: x\n---\nbody') === 'name: x');
  t('brak front matter → null', frontMatter('# x') === null);
  t('sha jest stabilne', sha(fileURLToPath(import.meta.url)) === sha(fileURLToPath(import.meta.url)));
  t('wspólne grupy mają ≥ 2 pliki', SHARED.every((g) => g.length >= 2));
  console.log(`\n${n - bad}/${n} ok`);
  return bad === 0;
}

if (args.includes('--selftest')) process.exit(selftest() ? 0 : 1);

const skills = fs.readdirSync(ROOT, { withFileTypes: true }).filter((e) => e.isDirectory() && fs.existsSync(path.join(ROOT, e.name, 'SKILL.md'))).map((e) => e.name).sort();
console.log(`Zestaw: ${skills.length} skilli (${skills.join(', ')})\n`);
for (const s of skills) checkSkill(s);
checkShared();
checkHtmlScripts();
if (!FAST) runSelftests();

const TOKEN_WARN = 6500;
for (const [d, t] of tokens) if (t > TOKEN_WARN) warn(`${d}/SKILL.md ma ok. ${t} tokenów (zalecane ≤ ${TOKEN_WARN}): przenieś szczegóły do references/`);
const sym = { ok: '✓', warn: '!', fail: '✗' };
for (const r of results) if (r.level !== 'ok' || args.includes('--verbose')) console.log(`${sym[r.level]} ${r.msg}`);
console.log('Orientacyjny koszt wczytania SKILL.md (tokeny ≈ znaki/4): ' + tokens.map(([d, t]) => `${d} ${t}`).join(' · ') + '\n');
const f = results.filter((r) => r.level === 'fail').length; const w = results.filter((r) => r.level === 'warn').length; const o = results.filter((r) => r.level === 'ok').length;
console.log(`\n${o} sprawdzeń ok, ${w} uwag, ${f} błędów${f ? ' — popraw przed wydaniem' : ''}`);
process.exit(f ? 1 : 0);

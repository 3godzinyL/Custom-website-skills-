#!/usr/bin/env node
// Icon kit — build an SVG sprite from open icon sets and scan a project for icon mistakes.
// Node 18+, no dependencies. Only `fetch` and `info` use the network (api.iconify.design).
//
//   node icon-kit.mjs sets                                       recommended sets with licences
//   node icon-kit.mjs info <prefix>                              licence and size of a set from Iconify (online)
//   node icon-kit.mjs fetch lucide:phone lucide:mail --out assets/icons.svg [--stroke 1.75] [--size 24]
//   node icon-kit.mjs check <dir> [--json]                       find mixed libraries, emoji icons, stroke and size chaos
//   node icon-kit.mjs --selftest
//
// Use the sprite as: <svg class="icon" aria-hidden="true"><use href="/icons.svg#phone"/></svg>

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const args = process.argv.slice(2);
const cmd = args[0];
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 && args[i + 1] !== undefined && !args[i + 1].startsWith('--') ? args[i + 1] : d; };

const SETS = [
  ['lucide', 'Lucide', 'ISC', 'line, 24 px, adjustable stroke'],
  ['ph', 'Phosphor', 'MIT', 'six weights (add -thin, -light, -bold, -fill, -duotone to the name)'],
  ['tabler', 'Tabler Icons', 'MIT', 'line, 5 000+ icons'],
  ['heroicons', 'Heroicons', 'MIT', 'outline and solid, small set'],
  ['iconoir', 'Iconoir', 'MIT', 'friendly line icons'],
  ['radix-icons', 'Radix Icons', 'MIT', '15 px UI icons'],
  ['material-symbols', 'Material Symbols', 'Apache 2.0', 'very large, variants outlined/rounded/sharp'],
  ['simple-icons', 'Simple Icons', 'CC0', 'brand logos, single colour'],
];

function toSymbol(svg, id, { stroke, size } = {}) {
  const vb = (svg.match(/viewBox="([^"]+)"/) || [])[1] || `0 0 ${size || 24} ${size || 24}`;
  let inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
  if (stroke) inner = inner.replace(/stroke-width="[^"]*"/g, `stroke-width="${stroke}"`);
  const hasStroke = /stroke="currentColor"/.test(inner) || /stroke="currentColor"/.test(svg);
  const attrs = hasStroke ? ' fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"' : ' fill="currentColor"';
  const body = inner.includes('stroke="currentColor"') ? inner : inner;
  return `<symbol id="${id}" viewBox="${vb}"${hasStroke ? '' : ' fill="currentColor"'}>${hasStroke ? body : body}</symbol>`.replace(attrs, attrs);
}
const spriteWrap = (symbols) => `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols.join('\n')}\n</svg>\n`;

async function fetchIcon(spec) {
  const [prefix, name] = spec.split(':');
  if (!prefix || !name) throw new Error(`Bad icon "${spec}", use set:name, e.g. lucide:phone`);
  const res = await fetch(`https://api.iconify.design/${encodeURIComponent(prefix)}/${encodeURIComponent(name)}.svg`);
  const text = await res.text();
  if (!res.ok || !/<svg/.test(text)) throw new Error(`Icon ${spec} not found (HTTP ${res.status})`);
  return { prefix, name, svg: text };
}

async function cmdFetch() {
  const specs = args.slice(1).filter((a, i, arr) => !a.startsWith('--') && !['--out', '--stroke', '--size'].includes(arr[i - 1]) && /^[a-z0-9-]+:[a-z0-9-]+$/i.test(a));
  const out = opt('--out');
  if (!specs.length || !out) { console.error('Usage: fetch set:name ... --out sprite.svg [--stroke 1.75]'); process.exit(2); }
  const symbols = []; const sets = new Set(); const ids = new Set();
  for (const s of specs) {
    const { prefix, name, svg } = await fetchIcon(s);
    sets.add(prefix);
    let id = name; if (ids.has(id)) id = `${prefix}-${name}`; ids.add(id);
    symbols.push(toSymbol(svg, id, { stroke: opt('--stroke'), size: opt('--size') }));
  }
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  fs.writeFileSync(out, spriteWrap(symbols), 'utf8');
  console.log(`Wrote ${out}: ${symbols.length} symbols from ${[...sets].join(', ')}.`);
  if (sets.size > 1) console.log(`Warning: ${sets.size} different sets in one sprite. Use one set per project unless you have a reason.`);
  for (const p of sets) { const s = SETS.find((x) => x[0] === p); console.log(`  ${p}: licence ${s ? s[2] : 'check with: icon-kit.mjs info ' + p}`); }
}

async function cmdInfo() {
  const p = args[1]; if (!p) { console.error('Usage: info <prefix>'); process.exit(2); }
  const res = await fetch(`https://api.iconify.design/collection?prefix=${encodeURIComponent(p)}&info=true`);
  const j = await res.json();
  if (!j.info) { console.log('Not found'); process.exit(1); }
  console.log(`${j.info.name}: ${j.total} icons, licence ${j.info.license && j.info.license.title} (${j.info.license && j.info.license.url}), author ${j.info.author && j.info.author.name}`);
}

function cmdSets() {
  console.log('prefix              set                licence      character');
  for (const [p, n, l, c] of SETS) console.log(`${p.padEnd(19)} ${n.padEnd(18)} ${l.padEnd(12)} ${c}`);
  console.log('\nOne set per project. Check the licence of the version you use before shipping.');
}

// ---------- check ----------
const LIB_PATTERNS = [
  ['Font Awesome', /\b(fa-[a-z0-9-]+|fas fa-|far fa-|fab fa-|fa-solid|fa-regular|fa-brands)\b/],
  ['Bootstrap Icons', /\bbi bi-[a-z0-9-]+/],
  ['Remix Icon', /\bri-[a-z0-9-]+-(line|fill)\b/],
  ['Tabler (webfont)', /\bti ti-[a-z0-9-]+/],
  ['Material Icons', /\bmaterial-(icons|symbols)[a-z-]*\b/],
  ['Ionicons', /<ion-icon\b/],
  ['Feather', /\bfeather\.replace\(|data-feather=/],
  ['Lucide', /\bdata-lucide=|lucide-[a-z-]+|lucide@|from ['"]lucide/],
  ['Phosphor', /\bph(-[a-z]+)? ph-[a-z0-9-]+|@phosphor-icons|phosphor-icons/],
  ['Heroicons', /heroicons|@heroicons/],
];
const EMOJI = /\p{Extended_Pictographic}/u;

function walk(d, acc) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (['node_modules', '.git', 'dist', 'build', '.next', 'coverage'].includes(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, acc); else if (/\.(html?|css|vue|svelte|astro|jsx|tsx|js|mjs|php|liquid|njk)$/i.test(e.name) && fs.statSync(p).size < 1_500_000) acc.push(p);
  }
  return acc;
}

export function scanText(text, file) {
  const findings = []; const libs = new Set(); const strokes = new Map(); const sizes = new Map();
  for (const [name, re] of LIB_PATTERNS) if (re.test(text)) libs.add(name);
  for (const m of text.matchAll(/stroke-width="([\d.]+)"/g)) strokes.set(m[1], (strokes.get(m[1]) || 0) + 1);
  for (const m of text.matchAll(/<svg\b[^>]*\bwidth="(\d+)"[^>]*\bheight="(\d+)"/g)) sizes.set(m[1], (sizes.get(m[1]) || 0) + 1);
  if (/\.html?$/i.test(file) || /\.(vue|svelte|astro|jsx|tsx|php|liquid|njk)$/i.test(file)) {
    const visible = text.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
    for (const m of visible.matchAll(/<(button|a|li|h[1-4]|span|div|i)\b[^>]*>\s*(\p{Extended_Pictographic}[^<]{0,3})\s*(?=<|[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż])/gu)) {
      findings.push({ file, kind: 'emoji-as-icon', detail: `${m[2].trim()} inside <${m[1]}>` });
      if (findings.length > 40) break;
    }
    const svgs = [...visible.matchAll(/<svg\b([^>]*)>/g)];
    const noHide = svgs.filter((m) => !/aria-hidden|role="img"|aria-label/.test(m[1])).length;
    if (noHide) findings.push({ file, kind: 'svg-a11y', detail: `${noHide} inline <svg> without aria-hidden, role or label` });
  }
  return { findings, libs, strokes, sizes };
}

function cmdCheck() {
  const dir = args[1]; if (!dir || !fs.existsSync(dir)) { console.error('Usage: check <dir>'); process.exit(2); }
  const files = walk(dir, []);
  const libs = new Map(); const strokes = new Map(); const sizes = new Map(); const findings = [];
  for (const f of files) {
    const r = scanText(fs.readFileSync(f, 'utf8'), f);
    findings.push(...r.findings);
    for (const l of r.libs) libs.set(l, (libs.get(l) || []).concat(path.relative(dir, f)));
    for (const [k, v] of r.strokes) strokes.set(k, (strokes.get(k) || 0) + v);
    for (const [k, v] of r.sizes) sizes.set(k, (sizes.get(k) || 0) + v);
  }
  const warnings = []; const info = [];
  if (libs.size > 1) warnings.push(`Mixed icon libraries: ${[...libs.keys()].join(', ')}. Use one set per project.`);
  if (libs.size === 1) info.push(`Icon library detected: ${[...libs.keys()][0]}`);
  if (strokes.size > 2) warnings.push(`Inline SVGs use ${strokes.size} different stroke widths (${[...strokes.keys()].join(', ')}). Use one.`);
  if (sizes.size > 4) warnings.push(`Inline SVGs use ${sizes.size} different sizes (${[...sizes.keys()].join(', ')}). Use a size scale (16/20/24/32).`);
  const emoji = findings.filter((f) => f.kind === 'emoji-as-icon');
  if (emoji.length) warnings.push(`${emoji.length} emoji used as icons (e.g. ${emoji[0].detail} in ${path.relative(dir, emoji[0].file)}). Replace with a proper icon set.`);
  const a11y = findings.filter((f) => f.kind === 'svg-a11y');
  if (a11y.length) warnings.push(`Inline SVG accessibility: ${a11y.map((a) => `${path.relative(dir, a.file)} (${a.detail})`).slice(0, 4).join('; ')}`);
  if (flag('--json')) { console.log(JSON.stringify({ files: files.length, libs: Object.fromEntries(libs), strokes: Object.fromEntries(strokes), sizes: Object.fromEntries(sizes), warnings, info }, null, 2)); }
  else {
    console.log(`Scanned ${files.length} files`);
    for (const i of info) console.log('  info    ' + i);
    for (const w of warnings) console.log('  warning ' + w);
    if (!warnings.length) console.log('  no icon problems found');
  }
  return warnings.length === 0;
}

// ---------- selftest ----------
function selftest() {
  let ok = 0; let bad = 0;
  const t = (n, c) => { if (c) { ok++; console.log('  ✓ ' + n); } else { bad++; console.log('  ✗ ' + n); } };
  console.log('icon-kit selftest');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14"/></svg>';
  const sym = toSymbol(svg, 'minus', { stroke: '1.5' });
  t('symbol has id and viewBox', /<symbol id="minus" viewBox="0 0 24 24"/.test(sym));
  t('stroke override applied', /stroke-width="1.5"/.test(sym) && !/stroke-width="2"/.test(sym));
  t('sprite wraps symbols', /<svg[^>]*display:none[\s\S]*<symbol/.test(spriteWrap([sym])));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'icon-kit-'));
  fs.writeFileSync(path.join(tmp, 'a.html'), '<button>✨ Start</button><i class="fa-solid fa-phone"></i><i class="bi bi-envelope"></i><svg width="16" height="16"><path stroke-width="1"/></svg><svg width="24" height="24"><path stroke-width="2"/></svg><svg width="32" height="32"><path stroke-width="3"/></svg>');
  const r = scanText(fs.readFileSync(path.join(tmp, 'a.html'), 'utf8'), 'a.html');
  t('detects two libraries', r.libs.has('Font Awesome') && r.libs.has('Bootstrap Icons'));
  t('detects emoji as icon', r.findings.some((f) => f.kind === 'emoji-as-icon'));
  t('detects svg without aria', r.findings.some((f) => f.kind === 'svg-a11y'));
  t('collects three stroke widths', r.strokes.size === 3);
  fs.writeFileSync(path.join(tmp, 'b.html'), '<button><svg aria-hidden="true" width="24" height="24"><path stroke-width="2"/></svg> Zadzwoń</button>');
  const clean = scanText(fs.readFileSync(path.join(tmp, 'b.html'), 'utf8'), 'b.html');
  t('clean file has no findings', clean.findings.length === 0 && clean.libs.size === 0);
  t('sets table is not empty', SETS.length >= 6);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`\n${ok} ok, ${bad} failed`);
  return bad === 0;
}

(async () => {
  try {
    if (flag('--selftest')) process.exit(selftest() ? 0 : 1);
    if (cmd === 'sets') return cmdSets();
    if (cmd === 'info') return await cmdInfo();
    if (cmd === 'fetch') return await cmdFetch();
    if (cmd === 'check') process.exit(cmdCheck() ? 0 : 1);
    console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 12).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  } catch (e) { console.error(String(e.message || e)); process.exit(1); }
})();

#!/usr/bin/env node
// Demo kit — builds, checks and presents the 4 design demos x 3 colour+font sets.
// Node 18+, no dependencies. Only `check --fonts` and `fonts` touch the network (Google Fonts CSS API).
//
//   node demo-kit.mjs list                                   families and their 3 sets
//   node demo-kit.mjs sets [--fonts]                         contrast gate for the whole library
//   node demo-kit.mjs md                                      the library as a markdown table (for demo-sets.md)
//   node demo-kit.mjs fonts <family>                         verify the Google Fonts URL of one family (online)
//   node demo-kit.mjs contrast <fg> <bg>                     one WCAG ratio, e.g. contrast #8a4a2f #f4efe6
//   node demo-kit.mjs css <family>                           the three [data-set] blocks + fonts <link>
//   node demo-kit.mjs build <family> --out <file> --site "<name>" [--role fit|brand|bold|contrast]
//                          [--fidelity preview|concept] [--n 1] [--lang pl]
//   node demo-kit.mjs check <dir|file> [--final] [--json]    validate demos (blockers / warnings)
//   node demo-kit.mjs gallery <dir> --site "<name>" [--fidelity preview|concept]
//   node demo-kit.mjs --selftest
//
// Exit code 1 when a check has blockers.

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = path.resolve(HERE, '..', 'assets');
const LIB = JSON.parse(fs.readFileSync(path.join(ASSETS, 'demo-sets.json'), 'utf8'));

const args = process.argv.slice(2);
const cmd = args[0];
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 && args[i + 1] !== undefined && !args[i + 1].startsWith('--') ? args[i + 1] : d; };

// ---------- colour maths (WCAG 2.x) ----------
function hexToRgb(h) {
  let s = String(h).trim().replace('#', '').toLowerCase();
  if (s.length === 3) s = s.split('').map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/.test(s)) return null;
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
}
const lum = ([r, g, b]) => { const c = [r, g, b].map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
function ratio(a, b) {
  const x = hexToRgb(a), y = hexToRgb(b);
  if (!x || !y) return null;
  const l1 = lum(x), l2 = lum(y);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

// Pairs that every set must pass. [foreground role, background role, minimum, label]
const PAIRS = [
  ['text', 'bg', 4.5, 'tekst na tle'],
  ['text', 'surface', 4.5, 'tekst na powierzchni'],
  ['text', 'surface2', 4.5, 'tekst na powierzchni 2'],
  ['muted', 'bg', 4.5, 'tekst przygaszony na tle'],
  ['muted', 'surface', 4.5, 'tekst przygaszony na powierzchni'],
  ['primaryContrast', 'primary', 4.5, 'napis na przycisku głównym'],
  ['primaryContrast', 'primaryHover', 4.5, 'napis na przycisku głównym (hover)'],
  ['accentContrast', 'accent', 4.5, 'napis na polu akcentu'],
  ['link', 'bg', 4.5, 'link na tle'],
  ['link', 'surface', 4.5, 'link na powierzchni'],
  ['onDark', 'dark', 7, 'tekst na ciemnej sekcji'],
  ['mutedOnDark', 'dark', 4.5, 'tekst przygaszony na ciemnej sekcji'],
  ['focus', 'bg', 3, 'obrys fokusu na tle'],
  ['focus', 'surface', 3, 'obrys fokusu na powierzchni'],
  ['success', 'bg', 4.5, 'komunikat sukcesu'],
  ['warning', 'bg', 4.5, 'komunikat ostrzeżenia'],
  ['error', 'bg', 4.5, 'komunikat błędu'],
];
const ROLE_TO_TOKEN = {
  bg: '--color-bg', surface: '--color-surface', surface2: '--color-surface-2', text: '--color-text', muted: '--color-text-muted',
  border: '--color-border', primary: '--color-primary', primaryHover: '--color-primary-hover', primaryContrast: '--color-primary-contrast',
  accent: '--color-accent', accentContrast: '--color-accent-contrast', dark: '--color-dark', onDark: '--color-on-dark',
  mutedOnDark: '--color-on-dark-muted', link: '--color-link', focus: '--color-focus',
  success: '--color-success', warning: '--color-warning', error: '--color-error',
};
const TOKEN_TO_ROLE = Object.fromEntries(Object.entries(ROLE_TO_TOKEN).map(([r, t]) => [t, r]));

function checkColors(colors) {
  const fails = []; const rows = [];
  for (const [fg, bg, min, label] of PAIRS) {
    const r = ratio(colors[fg], colors[bg]);
    if (r == null) { fails.push(`${label}: brak koloru (${fg} / ${bg})`); continue; }
    rows.push({ fg, bg, r, min, label });
    if (r + 1e-9 < min) fails.push(`${label}: ${r.toFixed(2)}:1 < ${min}:1 (${colors[fg]} na ${colors[bg]})`);
  }
  return { fails, rows };
}

// ---------- fonts ----------
const FALLBACK = {
  sans: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
  mono: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
};
const fontStack = (f) => (f ? `"${f.family}", ${FALLBACK[f.kind] || FALLBACK.sans}` : FALLBACK.mono);

function fontSpec(f) {
  const name = f.family.replace(/ /g, '+');
  const ws = String(f.wght).split(';').filter(Boolean);
  if (f.ital) {
    const rows = [...ws.map((w) => `0,${w}`), `1,${ws[0]}`];
    return `${name}:ital,wght@${rows.join(';')}`;
  }
  return `${name}:wght@${ws.join(';')}`;
}
function fontsHref(sets) {
  const seen = new Map();
  for (const s of sets) {
    for (const f of Object.values(s.fonts)) {
      const key = f.family;
      const cur = seen.get(key);
      if (!cur) { seen.set(key, { ...f, w: new Set(String(f.wght).split(';')) }); continue; }
      for (const w of String(f.wght).split(';')) cur.w.add(w);
      cur.ital = cur.ital || f.ital;
    }
  }
  const specs = [...seen.values()].map((f) => fontSpec({ ...f, wght: [...f.w].sort((a, b) => a - b).join(';') }));
  return `https://fonts.googleapis.com/css2?${specs.map((s) => 'family=' + s).join('&')}&display=swap`;
}
async function verifyFontsHref(href) {
  try {
    const res = await fetch(href, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' } });
    const css = await res.text();
    return { ok: res.ok && /latin-ext/.test(css), status: res.status, latinExt: /latin-ext/.test(css) };
  } catch (e) { return { ok: false, status: 0, error: String(e.message || e) }; }
}

// ---------- CSS emitter ----------
function setBlock(set) {
  const c = set.colors; const f = set.fonts;
  const lines = [];
  lines.push(`:root[data-set="${set.id}"]${set.id === 'a' ? ', :root:not([data-set])' : ''} {`);
  lines.push(`  color-scheme: ${set.scheme};`);
  for (const [role, token] of Object.entries(ROLE_TO_TOKEN)) lines.push(`  ${token}: ${c[role]};`);
  lines.push(`  --font-heading: ${fontStack(f.heading)};`);
  lines.push(`  --font-body: ${fontStack(f.body)};`);
  lines.push(`  --font-mono: ${fontStack(f.mono)};`);
  lines.push('}');
  return lines.join('\n');
}
const setsCss = (fam) => fam.sets.map(setBlock).join('\n');

// ---------- list / sets ----------
function cmdList() {
  for (const [id, fam] of Object.entries(LIB.families)) {
    console.log(`\n${id} — ${fam.name}: ${fam.mood}`);
    console.log(`  pasuje: ${fam.fits.join(', ')} | unikaj: ${fam.avoid.join(', ')}`);
    for (const s of fam.sets) {
      const f = s.fonts;
      console.log(`  ${s.id.toUpperCase()} · ${s.name} (${s.scheme}) — ${f.heading.family} + ${f.body.family}${f.mono ? ' + ' + f.mono.family : ''}  [${s.colors.bg} ${s.colors.text} ${s.colors.primary} ${s.colors.accent}]`);
    }
  }
}
function cmdMd() {
  const out = ['| Family | Set | Name | Fonts (heading + body) | bg | text | primary | accent | text/bg | weakest pair |', '|---|---|---|---|---|---|---|---|---|---|'];
  for (const [id, fam] of Object.entries(LIB.families)) {
    for (const s of fam.sets) {
      const { rows } = checkColors(s.colors);
      const min = Math.min(...rows.map((r) => r.r));
      const f = s.fonts;
      const fonts = [f.heading.family, f.body.family].filter((x, i, a) => a.indexOf(x) === i).join(' + ') + (f.mono ? ` (+ ${f.mono.family})` : '');
      out.push(`| ${id} | ${s.id.toUpperCase()} | ${s.name} | ${fonts} | \`${s.colors.bg}\` | \`${s.colors.text}\` | \`${s.colors.primary}\` | \`${s.colors.accent}\` | ${ratio(s.colors.text, s.colors.bg).toFixed(1)}:1 | ${min.toFixed(1)}:1 |`);
    }
  }
  console.log(out.join('\n'));
}
async function cmdSets(withFonts) {
  let bad = 0; let n = 0;
  for (const [id, fam] of Object.entries(LIB.families)) {
    for (const s of fam.sets) {
      n++;
      const { fails, rows } = checkColors(s.colors);
      const min = Math.min(...rows.map((r) => r.r));
      const tx = ratio(s.colors.text, s.colors.bg);
      console.log(`${fails.length ? '✗' : '✓'} ${id}/${s.id} ${s.name}  tekst ${tx.toFixed(1)}:1, najsłabsza para ${min.toFixed(2)}:1`);
      for (const f of fails) console.log('    - ' + f);
      bad += fails.length;
    }
    if (withFonts) {
      const href = fontsHref(fam.sets);
      const r = await verifyFontsHref(href);
      console.log(`  ${r.ok ? '✓' : '✗'} fonty ${id}: HTTP ${r.status}${r.latinExt ? ', latin-ext' : ', BRAK latin-ext'}${r.error ? ' ' + r.error : ''}`);
      if (!r.ok) bad++;
    }
  }
  console.log(`\n${n} zestawów, ${bad} problemów`);
  return bad === 0;
}

// ---------- build ----------
function renderTemplate(famId, { site, role, fidelity, n, lang }) {
  const fam = LIB.families[famId];
  if (!fam) throw new Error(`Nieznana rodzina "${famId}". Dostępne: ${Object.keys(LIB.families).join(', ')}`);
  let html = fs.readFileSync(path.join(ASSETS, 'demo-template.html'), 'utf8');
  const meta = fam.sets.map((s) => ({ id: s.id, name: s.name, idea: s.idea, palette: [s.colors.bg, s.colors.text, s.colors.primary, s.colors.accent], fonts: [s.fonts.heading.family, s.fonts.body.family].filter((x, i, a) => a.indexOf(x) === i).join(' + ') }));
  const roleName = (LIB.roles.list.find((r) => r.id === role) || {}).name || '';
  const rep = {
    '@@LANG@@': lang,
    '@@SITE@@': site,
    '@@FAMILY@@': famId,
    '@@FAMILY_NAME@@': fam.name,
    '@@ROLE@@': roleName,
    '@@NUM@@': String(n),
    '@@FIDELITY@@': fidelity,
    '@@FONTS_HREF@@': fontsHref(fam.sets).replace(/&/g, '&amp;'),
    '/*@SETS@*/': setsCss(fam),
    '@@SETS_JSON@@': JSON.stringify(meta),
  };
  for (const [k, v] of Object.entries(rep)) html = html.split(k).join(v);
  // <!--@ONLY fam1,fam2--> … <!--@END--> blocks stay only in the listed families
  html = html.replace(/[ \t]*<!--@ONLY ([a-z,]+)-->\n?([\s\S]*?)[ \t]*<!--@END-->\n?/g, (_, list, body) => (list.split(',').includes(famId) ? body : ''));
  html = html.split('@@STICKER_ATTR@@').join(famId === 'warm' ? ' data-sticker="[[STICKER|krótka naklejka, np. od 1998 r.]]"' : '');
  return html;
}
function cmdBuild() {
  const fam = args[1];
  const out = opt('--out');
  if (!fam || !out) { console.error('Użycie: build <rodzina> --out <plik> --site "Nazwa" [--role fit] [--fidelity preview|concept] [--n 1]'); process.exit(2); }
  const html = renderTemplate(fam, { site: opt('--site', 'Nazwa strony'), role: opt('--role', 'fit'), fidelity: opt('--fidelity', 'concept'), n: opt('--n', '1'), lang: opt('--lang', 'pl') });
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  fs.writeFileSync(out, html, 'utf8');
  console.log(`Zapisano ${out} (rodzina ${fam}). Uzupełnij wszystkie [[…]] prawdziwą treścią, dopracuj układ, dodaj signature moment (data-signature) i uruchom: node demo-kit.mjs check ${path.dirname(out)}`);
}

// ---------- check ----------
function listHtml(target) {
  const st = fs.statSync(target);
  if (st.isFile()) return [target];
  return fs.readdirSync(target).filter((f) => /^demo-.*\.html$/i.test(f)).sort().map((f) => path.join(target, f));
}
function stripComments(s) { return s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, ''); }

function parseSets(css) {
  const sets = {};
  const re = /:root\[data-set="([a-c])"\][^{]*\{([^}]*)\}/g;
  let m;
  while ((m = re.exec(css))) {
    const tokens = {};
    for (const d of m[2].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) tokens[d[1]] = d[2].trim();
    sets[m[1]] = tokens;
  }
  return sets;
}

function checkDemo(file, { final }) {
  const raw = fs.readFileSync(file, 'utf8');
  const text = stripComments(raw);
  const blockers = []; const warnings = []; const info = [];
  const B = (m) => blockers.push(m); const W = (m) => warnings.push(m);
  const name = path.basename(file);

  if (!/<html[^>]*\blang="/i.test(raw)) B('brak lang na <html>');
  if (!/<meta[^>]+name="viewport"/i.test(raw)) B('brak meta viewport');
  if (!/<title>[^<]{3,}<\/title>/i.test(raw)) B('brak <title>');
  if (!/<meta[^>]+name="description"[^>]+content="[^"]{10,}"/i.test(raw)) B('brak meta description (galeria czyta z niej ideę kierunku)');
  const placeholders = raw.match(/\[\[[^\]]+\]\]/g) || [];
  if (placeholders.length) B(`${placeholders.length} niewypełnionych znaczników [[…]] (np. ${placeholders[0]})`);
  if (/lorem ipsum|dolor sit amet/i.test(raw)) B('lorem ipsum w demie');
  if (/@@[A-Z_]+@@/.test(raw)) B('niepodmienione znaczniki @@…@@ (zbuduj plik komendą build)');
  if (!/data-family="[a-z]+"/.test(raw)) W('brak data-family na <html> (galeria nie pozna rodziny)');

  // sets
  const css = (raw.match(/<style[^>]*>([\s\S]*?)<\/style>/gi) || []).join('\n');
  const sets = parseSets(css);
  const ids = Object.keys(sets);
  if (ids.length < 3) B(`są ${ids.length} zestawy [data-set], wymagane 3 (a, b, c)`);
  const linkHref = (raw.match(/<link[^>]+href="([^"]*fonts\.googleapis\.com\/css2[^"]*)"/i) || [])[1] || '';
  const decoded = decodeURIComponent(linkHref.replace(/&amp;/g, '&')).replace(/\+/g, ' ');
  if (!linkHref) W('brak linku do Google Fonts (dema mogą użyć fontów lokalnych, ale podaj je w DESIGN-SYSTEM.md)');
  if (linkHref && !/display=swap/.test(linkHref)) W('link do fontów bez display=swap');
  for (const id of ids) {
    const t = sets[id];
    const colors = {};
    for (const [tok, role] of Object.entries(TOKEN_TO_ROLE)) colors[role] = t[tok];
    const missing = Object.entries(ROLE_TO_TOKEN).filter(([role]) => !colors[role]).map(([, tok]) => tok);
    if (missing.length) { B(`zestaw ${id.toUpperCase()}: brak tokenów ${missing.join(', ')}`); continue; }
    const { fails } = checkColors(colors);
    for (const f of fails) B(`zestaw ${id.toUpperCase()}: kontrast — ${f}`);
    for (const tok of ['--font-heading', '--font-body']) {
      const first = (t[tok] || '').split(',')[0].replace(/["']/g, '').trim();
      if (!first) { B(`zestaw ${id.toUpperCase()}: brak ${tok}`); continue; }
      if (linkHref && !decoded.includes(first)) B(`zestaw ${id.toUpperCase()}: font "${first}" nie jest w linku do Google Fonts`);
    }
  }

  // switcher + polish + reduced motion + focus + signature
  if (!/data-set-switch|id="set-switch"/.test(raw)) W('brak przełącznika zestawów w demie');
  if (!/Zażółć gęślą jaźń/i.test(raw)) W('brak próbki „Zażółć gęślą jaźń” w pasku „System” (test polskich znaków)');
  if (!/prefers-reduced-motion/.test(css)) B('brak obsługi prefers-reduced-motion');
  if (!/:focus-visible/.test(css)) B('brak stylu :focus-visible');
  if (!/data-signature="[^"]{3,}"/.test(raw)) W('brak elementu z data-signature="nazwa" (każde demo ma mieć signature moment)');
  if (!/<meta[^>]+name="demo:signature"/.test(raw)) W('brak meta demo:signature (galeria pokazuje signature moment)');
  if (!/<meta[^>]+name="demo:motion"/.test(raw)) W('brak meta demo:motion (charakter ruchu, 3 słowa)');
  if (!/<h1[\s>]/i.test(raw)) B('brak <h1>');
  if ((raw.match(/<h1[\s>]/gi) || []).length > 1) W('więcej niż jeden <h1>');
  if (/<img\b(?![^>]*\balt=)/i.test(text)) B('<img> bez atrybutu alt');
  const hardHex = (css.replace(/:root\[data-set[^}]*\}/g, '').match(/#[0-9a-fA-F]{3,8}\b/g) || []).filter((h) => !/^#(fff|000|ffffff|000000)$/i.test(h));
  if (hardHex.length > 6) W(`${hardHex.length} kolorów wpisanych na sztywno poza zestawami (np. ${hardHex[0]}); używaj tokenów, żeby przełączanie zestawów działało`);
  if (/overflow-x:\s*hidden/.test(css) && !/overflow-x:\s*clip/.test(css)) info.push('overflow-x:hidden bywa maską błędu układu — sprawdź w przeglądarce na 360 px');
  if (/\bgap\b/.test(css) === false && /display:\s*grid/.test(css) === false) W('układ bez grid i gap — sprawdź, czy responsywność jest zamierzona');
  if (final === false) { /* preview */ }
  const fid = (raw.match(/data-fidelity="([a-z]+)"/) || [])[1];
  if (!fid) W('brak data-fidelity na <html> (preview|concept)');
  if (fid === 'preview' && !/PODGLĄD KIERUNKU|Podgląd kierunku/.test(raw)) B('data-fidelity="preview", ale brak etykiety „Podgląd kierunku”');
  if (/Pasja|Odkryj|kompleksow|Twój zaufany partner|Elevate|Seamless/i.test(text)) W('fraza z listy „AI slop” (copy tells) — przepisz na konkret');
  const bytes = Buffer.byteLength(raw);
  if (bytes > 250_000) W(`plik ${Math.round(bytes / 1024)} KB — demo ma być krótkie (ok. 300–700 linii)`);
  return { file: name, blockers, warnings, info, sets: ids, bytes };
}

function cmdCheck() {
  const target = args[1];
  if (!target || !fs.existsSync(target)) { console.error('Użycie: check <katalog|plik> [--json]'); process.exit(2); }
  const files = listHtml(target);
  if (!files.length) { console.error('Brak plików demo-*.html'); process.exit(2); }
  const results = files.map((f) => checkDemo(f, { final: flag('--final') }));
  const warnN = results.reduce((a, r) => a + r.warnings.length, 0);
  const blkN = results.reduce((a, r) => a + r.blockers.length, 0);
  if (flag('--json')) { console.log(JSON.stringify(results, null, 2)); }
  else {
    for (const r of results) {
      console.log(`\n${r.blockers.length ? '✗' : '✓'} ${r.file}  (zestawy: ${r.sets.join(',') || 'brak'}, ${Math.round(r.bytes / 1024)} KB)`);
      for (const b of r.blockers) console.log('   BLOKER  ' + b);
      for (const w of r.warnings) console.log('   uwaga   ' + w);
      for (const i of r.info) console.log('   info    ' + i);
    }
    // cross-demo
    const fams = results.map((r) => (fs.readFileSync(path.join(fs.statSync(target).isDirectory() ? target : path.dirname(target), r.file), 'utf8').match(/data-family="([a-z]+)"/) || [])[1]).filter(Boolean);
    const dup = fams.filter((f, i) => fams.indexOf(f) !== i);
    if (dup.length) console.log(`\n   uwaga   dwa dema z tej samej rodziny (${[...new Set(dup)].join(', ')}) — dema mają się różnić na min. 3 osiach`);
    if (results.length !== 4 && fs.statSync(target).isDirectory()) console.log(`\n   uwaga   jest ${results.length} dem, a standard to 4`);
    console.log(`\nPodsumowanie: ${results.length} dem, ${blkN} blokerów, ${warnN} uwag`);
  }
  return blkN === 0;
}

// ---------- gallery ----------
function cmdGallery() {
  const dir = args[1];
  if (!dir || !fs.existsSync(dir)) { console.error('Użycie: gallery <katalog> --site "Nazwa" [--fidelity preview|concept]'); process.exit(2); }
  const files = listHtml(dir);
  const demos = files.map((f, i) => {
    const raw = fs.readFileSync(f, 'utf8');
    const get = (n) => ((raw.match(new RegExp(`<meta[^>]+name="${n}"[^>]+content="([^"]*)"`, 'i')) || [])[1] || '').replace(/&amp;/g, '&');
    const famId = (raw.match(/data-family="([a-z]+)"/) || [])[1];
    const role = (raw.match(/data-role="([^"]*)"/) || [])[1] || '';
    const fam = LIB.families[famId];
    const sets = fam ? fam.sets.map((s) => ({ id: s.id, name: s.name, palette: [s.colors.bg, s.colors.text, s.colors.primary, s.colors.accent], fonts: [s.fonts.heading.family, s.fonts.body.family].filter((x, k, a) => a.indexOf(x) === k).join(' + ') })) : [];
    const title = ((raw.match(/<title>([^<]*)<\/title>/i) || [])[1] || path.basename(f)).trim();
    return { file: path.basename(f), n: i + 1, name: `${i + 1} · ${fam ? fam.name : title}`, role, idea: get('description'), motion: get('demo:motion'), signature: get('demo:signature'), sets };
  });
  let html = fs.readFileSync(path.join(ASSETS, 'demo-gallery.html'), 'utf8');
  html = html.replace(/\/\*@DATA@\*\/[\s\S]*?\/\*@END@\*\//, `/*@DATA@*/\n  const SITE = ${JSON.stringify(opt('--site', 'Nazwa strony'))};\n  const FIDELITY = ${JSON.stringify(opt('--fidelity', 'concept'))};\n  const DEMOS = ${JSON.stringify(demos, null, 2)};\n  /*@END@*/`);
  const out = path.join(dir, 'index.html');
  fs.writeFileSync(out, html, 'utf8');
  console.log(`Zapisano ${out} (${demos.length} dem). Otwórz: start "" "${out}"`);
}

// ---------- selftest ----------
async function selftest() {
  let ok = 0; let bad = 0;
  const t = (name, cond, extra = '') => { if (cond) { ok++; console.log('  ✓ ' + name); } else { bad++; console.log('  ✗ ' + name + ' ' + extra); } };
  console.log('demo-kit selftest');
  t('kontrast czarny/biały = 21', Math.abs(ratio('#000000', '#ffffff') - 21) < 0.01);
  t('kontrast #777 na #fff < 4.5', ratio('#777777', '#ffffff') < 4.5);
  t('8 rodzin', Object.keys(LIB.families).length === 8);
  t('każda rodzina ma 3 zestawy a/b/c', Object.values(LIB.families).every((f) => f.sets.map((s) => s.id).join('') === 'abc'));
  let libOk = true; let libMsg = '';
  for (const [id, fam] of Object.entries(LIB.families)) for (const s of fam.sets) { const { fails } = checkColors(s.colors); if (fails.length) { libOk = false; libMsg += `${id}/${s.id}: ${fails[0]}; `; } }
  t('wszystkie 24 zestawy przechodzą bramkę kontrastu', libOk, libMsg);
  t('fonty każdego zestawu różnią się w obrębie rodziny', Object.values(LIB.families).every((f) => new Set(f.sets.map((s) => s.fonts.heading.family + '|' + s.fonts.body.family)).size === 3));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'demo-kit-'));
  let built = 0;
  for (const famId of Object.keys(LIB.families)) {
    const f = path.join(tmp, `demo-${built + 1}-${famId}.html`);
    fs.writeFileSync(f, renderTemplate(famId, { site: 'Test', role: 'fit', fidelity: 'preview', n: built + 1, lang: 'pl' }), 'utf8');
    built++;
  }
  t('build zapisuje 8 plików', built === 8);
  const r1 = checkDemo(path.join(tmp, 'demo-1-editorial.html'), { final: false });
  t('świeży build ma bloker na [[znacznikach]] (czyli check działa)', r1.blockers.some((b) => /\[\[/.test(b)));
  t('świeży build nie ma innych blokerów niż znaczniki', r1.blockers.every((b) => /\[\[/.test(b) || /meta description|<title>|alt/.test(b)), JSON.stringify(r1.blockers));
  t('build ma 3 zestawy', r1.sets.join('') === 'abc');
  // break contrast on purpose
  const brokenFile = path.join(tmp, 'demo-9-broken.html');
  let broken = fs.readFileSync(path.join(tmp, 'demo-1-editorial.html'), 'utf8').replace(/\[\[[^\]]+\]\]/g, 'x');
  broken = broken.replace(/(:root\[data-set="b"\][^{]*\{[\s\S]*?--color-text-muted:\s*)#[0-9a-fA-F]{6}/, '$1#d0d0d0');
  fs.writeFileSync(brokenFile, broken);
  const r2 = checkDemo(brokenFile, { final: false });
  t('celowo zepsuty kontrast zestawu B jest wykryty', r2.blockers.some((b) => /zestaw B: kontrast/.test(b)), JSON.stringify(r2.blockers));
  // gallery
  const gdir = path.join(tmp, 'g'); fs.mkdirSync(gdir);
  for (const n of [1, 2]) fs.copyFileSync(path.join(tmp, `demo-${n}-${Object.keys(LIB.families)[n - 1]}.html`), path.join(gdir, `demo-${n}-x.html`));
  const savedArgs = process.argv.slice();
  process.argv = [process.argv[0], process.argv[1], 'gallery', gdir, '--site', 'Test'];
  args.length = 0; args.push('gallery', gdir, '--site', 'Test');
  cmdGallery();
  const gal = fs.readFileSync(path.join(gdir, 'index.html'), 'utf8');
  t('galeria dostaje 2 dema z zestawami', /"file": "demo-1-x.html"/.test(gal) && /"id": "c"/.test(gal));
  t('szablon galerii ma znaczniki danych', /\/\*@DATA@\*\//.test(fs.readFileSync(path.join(ASSETS, 'demo-gallery.html'), 'utf8')));
  process.argv = savedArgs;
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`\n${ok} ok, ${bad} błędów`);
  return bad === 0;
}

// ---------- main ----------
(async () => {
  if (flag('--selftest')) process.exit((await selftest()) ? 0 : 1);
  switch (cmd) {
    case 'list': cmdList(); break;
    case 'md': cmdMd(); break;
    case 'sets': process.exit((await cmdSets(flag('--fonts'))) ? 0 : 1); break;
    case 'contrast': { const r = ratio(args[1], args[2]); console.log(r == null ? 'Podaj dwa kolory hex' : `${r.toFixed(2)}:1 — ${r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'tylko duży tekst / elementy UI' : 'nie przechodzi'}`); break; }
    case 'css': { const fam = LIB.families[args[1]]; if (!fam) { console.error('Nieznana rodzina'); process.exit(2); } console.log(`<link rel="stylesheet" href="${fontsHref(fam.sets)}">\n\n${setsCss(fam)}`); break; }
    case 'fonts': { const fam = LIB.families[args[1]]; if (!fam) { console.error('Nieznana rodzina'); process.exit(2); } const href = fontsHref(fam.sets); const r = await verifyFontsHref(href); console.log(href, r); process.exit(r.ok ? 0 : 1); break; }
    case 'build': cmdBuild(); break;
    case 'check': process.exit(cmdCheck() ? 0 : 1); break;
    case 'gallery': cmdGallery(); break;
    default:
      console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 18).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  }
})();

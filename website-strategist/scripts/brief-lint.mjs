#!/usr/bin/env node
// Brief gate — checks that APP-BRIEF.md or SITE-BRIEF.md is complete enough to hand to a builder.
// Node 18+, no dependencies, offline.
//
// Blockers (must fix): missing numbered sections, unfilled <placeholders>, lorem ipsum / TBD /
// TODO, too few invariants / roles / slices, sources without dates, no "Odrzucone" section.
// Warnings (show to the user): thin evidence, ledger rows without confidence, few sources,
// no assumptions list, sales detected but no section 10b (site briefs).
//
// Usage:
//   node brief-lint.mjs APP-BRIEF.md            (type detected from the title)
//   node brief-lint.mjs SITE-BRIEF.md --type site [--json]
//   node brief-lint.mjs --selftest

import fs from 'node:fs';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i > -1 && args[i + 1] !== undefined ? args[i + 1] : d; };

const HTML_TAGS = /^\/?(br|p|a|b|i|u|em|strong|code|pre|ul|ol|li|div|span|img|table|thead|tbody|tr|td|th|h[1-6]|kbd|sub|sup|details|summary|hr|small|section|main|nav|header|footer|button|input|label|form|svg|path|picture|source|video|audio|script|style|link|meta|title|head|body|html)(\s|\/|$)/i;
const SEP_ROW = /^\|[\s:|-]+\|?\s*$/;
const DATE = /\b20\d{2}-\d{2}-\d{2}\b|\b\d{1,2}\.\d{1,2}\.20\d{2}\b/;
const CONFIDENCE = /(potwierdzone|prawdopodobne|założenie|zalozenie|sprzeczne)/i;

const REQUIRED = {
  app: Array.from({ length: 20 }, (_, i) => String(i)),
  site: [...Array.from({ length: 17 }, (_, i) => String(i))],
};

function parse(text) {
  const lines = text.split(/\r?\n/);
  const sections = new Map(); let cur = null; let fence = false;
  const outside = []; // lines outside code fences with their index
  lines.forEach((ln, i) => {
    if (/^\s*(```|~~~)/.test(ln)) { fence = !fence; if (cur) cur.lines.push({ ln, i, fence: true }); return; }
    const m = !fence && ln.match(/^##\s+(\d+[a-z]?)\.\s+(.*)$/);
    if (m) { cur = { num: m[1], title: m[2], start: i, lines: [] }; sections.set(m[1], cur); return; }
    if (cur) cur.lines.push({ ln, i, fence });
    if (!fence) outside.push({ ln, i });
  });
  return { lines, sections, outside };
}

function tableRows(sec) {
  if (!sec) return [];
  const rows = []; let inTable = false; let header = false;
  for (const { ln, fence } of sec.lines) {
    if (fence) continue;
    const isRow = /^\s*\|/.test(ln);
    if (!isRow) { inTable = false; header = false; continue; }
    if (SEP_ROW.test(ln.trim())) { continue; }
    if (!inTable) { inTable = true; header = true; continue; } // header row
    const cells = ln.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
    const filled = cells.some((c) => c && c !== '…' && c !== '...' && !/^<[^>]*>$/.test(c));
    if (filled && !cells.every((c) => !c || /<[^>]{2,}>/.test(c))) rows.push(cells.join(' | '));
  }
  return rows;
}

function placeholders(outside) {
  const found = [];
  for (const { ln, i } of outside) {
    const cleaned = ln.replace(/`[^`]*`/g, '');
    for (const m of cleaned.matchAll(/<([^<>\n]{3,80})>/g)) {
      const inner = m[1];
      if (HTML_TAGS.test(inner) || /^[a-z]+\s+[a-z-]+=/i.test(inner) || /^https?:/i.test(inner) || /^!--/.test(inner)) continue;
      found.push({ line: i + 1, text: m[0] });
    }
  }
  return found;
}

function lint(text, type) {
  const { sections, outside, lines } = parse(text);
  const blockers = []; const warnings = []; const info = [];
  const B = (m) => blockers.push(m); const W = (m) => warnings.push(m); const I = (m) => info.push(m);
  const sec = (n) => sections.get(n);
  const body = (n) => (sec(n) ? sec(n).lines.map((x) => x.ln).join('\n') : '');

  const missing = REQUIRED[type].filter((n) => !sec(n));
  if (missing.length) B(`missing sections: ${missing.map((n) => '§' + n).join(', ')}`);

  const ph = placeholders(outside);
  if (ph.length) B(`${ph.length} unfilled placeholder(s), e.g. line ${ph[0].line} ${ph[0].text}${ph.length > 1 ? `, line ${ph[1].line} ${ph[1].text}` : ''}`);
  const bad = outside.filter(({ ln }) => /lorem ipsum|\bTBD\b|\bTODO\b|\bXXX\b|\?\?\?/i.test(ln));
  if (bad.length) B(`${bad.length} placeholder word(s) (lorem ipsum / TBD / TODO / XXX / ???), first at line ${bad[0].i + 1}`);

  const all = lines.join('\n');
  if (!/odrzucon/i.test(all)) B('no "Odrzucone" (rejected ideas) section — the builder must know what NOT to propose');
  if (!/zaakceptowan|accepted/i.test(all)) W('no accepted-ideas list found — were the owner\'s decisions recorded?');
  if (!/ZAŁOŻENIE:|ZALOZENIE:/i.test(all)) W('no "ZAŁOŻENIE:" entries — either everything is known or the assumptions are hidden');

  const srcSec = sec(type === 'app' ? '19' : '16');
  const srcRows = tableRows(srcSec);
  if (srcSec) {
    if (!srcRows.length) B(`§${type === 'app' ? 19 : 16} (sources) has no filled rows`);
    else {
      const dated = srcRows.filter((r) => DATE.test(r)).length;
      if (dated < srcRows.length) B(`${srcRows.length - dated} of ${srcRows.length} sources have no date (every source needs the date it was seen)`);
      if (srcRows.length < 8) W(`only ${srcRows.length} sources — a light radar normally cites 10–25`);
    }
  }

  if (type === 'app') {
    const inv = tableRows(sec('12')).length + (body('12').match(/^\s*[-*]?\s*I\d+[\s.:)]/gm) || []).length;
    if (inv < 15) B(`§12 has ${inv} invariants — at least 15 are needed for the security audit`);
    const roles = tableRows(sec('6')).length;
    if (roles < 4) B(`§6 roles/permissions matrix has ${roles} row(s) — at least 4 actions are needed`);
    const slices = (body('15').match(/^###\s+Wycinek\s+\d+/gim) || []).length;
    if (slices < 3) B(`§15 has ${slices} build slice(s) — at least 3 are needed`);
    else if ((body('15').match(/Definicja uko[ńn]czenia/gi) || []).length < slices) W('some slices have no "Definicja ukończenia"');
    const ledger = tableRows(sec('3'));
    if (ledger.length < 8) W(`§3 must-have ledger has ${ledger.length} row(s) (expect 8+ for a real category)`);
    const noConf = ledger.filter((r) => !CONFIDENCE.test(r)).length;
    if (ledger.length && noConf) W(`${noConf} ledger row(s) without a confidence label (Potwierdzone / Prawdopodobne / Założenie / Sprzeczne)`);
    if (!/north star/i.test(body('14') + body('1'))) W('no North Star metric found (§1 or §14)');
    if (!/won'?t|nie w mvp|linia ci[ęe]cia/i.test(body('5'))) W('§5 has no cut line / "not in MVP" list');
    if (!/\b20\d{2}\b/.test(body('11'))) W('§11 (monetization and store rules) carries no verification date');
    if (!/state|stan|przej[śs]ci/i.test(body('7'))) W('§7 has no state machines');
  } else {
    const led = tableRows(sec('4'));
    if (led.length < 8) W(`§4 must-have ledger has ${led.length} row(s) (expect 8+)`);
    const pulse = tableRows(sec('5'));
    if (pulse.length < 3) W(`§5 pulse/trends table has ${pulse.length} row(s) (expect 3+ dated signals)`);
    const specs = (body('8').match(/^###\s+/gm) || []).length;
    if (specs < 3) W(`§8 page specifications: ${specs} page(s) specified (expect the key pages)`);
    if (/sklep internetowy|e-?commerce|koszyk|checkout|płatno[śs]ci online/i.test(all) && !sec('10b')) W('sales detected but no "## 10b. Sprzedaż i połączenie ze sklepem" section');
    if (!/\b(wersja|v)\s*2/i.test(lines.slice(0, 6).join('\n'))) I('header has no version marker');
  }
  const score = Math.max(0, 100 - blockers.length * 15 - warnings.length * 4);
  return { type, sections: sections.size, score, blockers, warnings, info };
}

function selftest() {
  const rows = (n, mk) => Array.from({ length: n }, (_, i) => mk(i + 1)).join('\n');
  const good = ['# APP-BRIEF — Testowa', 'Data: 2026-12-01', ''];
  for (let n = 0; n <= 19; n++) {
    good.push(`## ${n}. Sekcja ${n}`);
    if (n === 3) good.push('| # | Element | Klasa | Dowód | Pewność | Źródła |', '|---|---|---|---|---|---|', rows(9, (i) => `| ${i} | element ${i} | MUSI | liderzy | Potwierdzone | 1 |`));
    if (n === 4) good.push('### 4.1 Zaakceptowane pomysły', 'pomysł 1', '### 4.3 Odrzucone — nie proponować ponownie', 'pomysł X');
    if (n === 5) good.push('Linia cięcia i lista „nie w MVP”: …');
    if (n === 6) good.push('| Zasób.akcja | gość | użytkownik | admin |', '|---|---|---|---|', rows(5, (i) => `| project.act${i} | deny | own | allow |`));
    if (n === 7) good.push('Maszyna stanów: created → paid (przejścia dozwolone)');
    if (n === 11) good.push('Reguły sklepów sprawdzone 2026-12-01.');
    if (n === 12) good.push('| # | Niezmiennik | Źródło | Jak testować |', '|---|---|---|---|', rows(16, (i) => `| I${i} | niezmiennik ${i} | macierz | test |`));
    if (n === 14) good.push('North Star: tygodniowo aktywne zespoły.');
    if (n === 15) good.push(rows(3, (i) => `### Wycinek ${i} — nazwa\nDefinicja ukończenia: ✔ działa`));
    if (n === 18) good.push('- ZAŁOŻENIE: użytkownicy mają Androida');
    if (n === 19) good.push('| # | Źródło | Co | Klasa | Data |', '|---|---|---|---|---|', rows(8, (i) => `| ${i} | https://example.com/${i} | fakt | A | 2026-11-${String(10 + i).padStart(2, '0')} |`));
    good.push('');
  }
  const bad = good.join('\n').replace('## 12. Sekcja 12', '## 12x. Sekcja 12').replace(/\| I1[0-6] .*\n/g, '').replace('Definicja ukończenia: ✔ działa', 'TODO').replace(/\| 2026-11-1\d \|/g, '|') + '\nTekst z polem <nazwa aplikacji> i lorem ipsum.\n';
  const g = lint(good.join('\n'), 'app'); const b = lint(bad, 'app');
  const checks = [
    ['complete APP brief has no blockers', g.blockers.length === 0],
    ['complete APP brief scores ≥ 90', g.score >= 90],
    ['broken brief: missing §12 detected', b.blockers.some((x) => /missing sections.*§12/.test(x))],
    ['broken brief: unfilled placeholder detected', b.blockers.some((x) => /placeholder\(s\)/.test(x))],
    ['broken brief: lorem ipsum / TODO detected', b.blockers.some((x) => /placeholder word/.test(x))],
    ['broken brief: undated sources detected', b.blockers.some((x) => /no date/.test(x))],
    ['site brief: sections 0–16 required', lint('# SITE-BRIEF — x\n## 0. a\n', 'site').blockers.some((x) => /missing sections/.test(x))],
  ];
  console.log('BRIEF-LINT SELF-TEST'); for (const [n, p] of checks) console.log(`  ${p ? 'PASS' : 'FAIL'}  ${n}`);
  process.exitCode = checks.every(([, p]) => p) ? 0 : 1;
}

if (flag('--selftest')) selftest();
else {
  const file = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--type');
  if (!file) { console.error('Usage: node brief-lint.mjs <APP-BRIEF.md|SITE-BRIEF.md> [--type app|site] [--json]\n       node brief-lint.mjs --selftest'); process.exit(1); }
  const text = fs.readFileSync(file, 'utf8');
  const type = opt('--type', null) || (/APP-BRIEF/i.test(text.slice(0, 300)) ? 'app' : /SITE-BRIEF/i.test(text.slice(0, 300)) ? 'site' : null);
  if (!type) { console.error('Cannot detect the brief type; pass --type app|site'); process.exit(1); }
  const r = lint(text, type);
  if (flag('--json')) console.log(JSON.stringify(r, null, 2));
  else {
    console.log(`# Brief gate — ${file} (${type.toUpperCase()}-BRIEF) · ${r.sections} numbered sections · score ${r.score}/100`);
    console.log(r.blockers.length ? `\nBLOCKERS (${r.blockers.length}) — fix before handoff:` : '\nNo blockers.');
    r.blockers.forEach((x) => console.log('  ✖ ' + x));
    if (r.warnings.length) { console.log(`\nWARNINGS (${r.warnings.length}) — show to the owner:`); r.warnings.forEach((x) => console.log('  ! ' + x)); }
    r.info.forEach((x) => console.log('  i ' + x));
  }
  process.exitCode = r.blockers.length ? 1 : 0;
}

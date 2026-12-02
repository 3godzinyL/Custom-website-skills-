# Demo workflow: four HTML design demos, three sets each

The demos let the owner *see* options instead of imagining them from descriptions. They must be
honest previews of the real site: real content, real structure, real responsiveness. The standard
is **four demos**, each with **three colour+font sets** (twelve looks from one component system).
The owner picks a direction and a set: "demo 2, zestaw C".

## Contents
1. Two situations: new site vs existing site
2. Choose the four directions
3. Build with the demo kit
4. What every demo contains
5. Technical rules
6. Make each demo genuinely good (the part the kit cannot do)
7. Check, gallery, present
8. The choice: pick, mix, or "AI wybiera"
9. After the choice: the final site is better than the demo
10. Fallback without the kit

## 1. Two situations: new site vs existing site

**Existing site: the path question comes first** (skip it if the prompt or `PROJECT-STATE.md` already answers): full path (the strategist checks the
category, the competitors and the standard of such a site, then the demos and additions) or **demos only** (B2). In B2 you write a 5-sentence
site profile into `PROJECT-STATE.md` (what the site is, what it does, for whom, the main actions, what is weak), without competitor research, and
build the demos with extra care: besides the hero and key sections, **each demo shows the main functional screen of the site** (the chart, the
product page, the booking form, the dashboard) so the owner judges the system on the real thing. When the demos are ready, say so and wait.

| | **New site** (no site yet) | **Existing site** (look change, "podgląd kierunku") |
|---|---|---|
| Content | draft copy from the brief or the prompt, never lorem ipsum; invented facts marked | the site's **real** copy, images, prices, navigation and structure |
| Fidelity label | `--fidelity concept` → „Demo koncepcji” | `--fidelity preview` → **„Podgląd kierunku”**, shown in every demo's top bar and in the gallery |
| What the label says | a sketch of a direction on sample content | polished preview of a direction; **not the finished design**; after the choice every page and state is rebuilt and everything that worked keeps working |
| Constraints | the chosen build option | the platform and the "must not break" list (`existing-site-intake.md`) |
| Intake | brief §9 or a quick look at 3–5 leaders | `existing-site-intake.md` first, `EXISTING-SITE-MAP.md` written |

Existing-site demos are still done with full care: they must look good, because the owner decides on them. What the
label promises is honesty about scope, not lower quality.

## 2. Choose the four directions

Roles and the choice table are in `style-playbooks.md` §1: **Bliski marce · Najlepsze dopasowanie · Odważniejszy ·
Kontrast**, four different families on at least three axes (typography voice, palette, layout character, motion).
Read the brief (§9 candidates, rejected looks) and `site-type-design.md`. If the brief names two or three visual
directions, they become demos; the remaining demos fill the other roles.

For each demo write one line: family, role, the idea for **this** business, motion personality (three words), the
signature moment. Show the plan to nobody yet; build.

## 3. Build with the demo kit

```
node scripts/demo-kit.mjs list                                  # families and their sets
node scripts/demo-kit.mjs build industrial --out design-demos/demo-1-industrial.html --site "Czysta Kostka" \
     --role fit --fidelity preview --n 1                         # one starter per demo
node scripts/demo-kit.mjs check design-demos                     # blockers and warnings
node scripts/demo-kit.mjs gallery design-demos --site "Czysta Kostka" --fidelity preview
```

`build` writes a working file: the family's base CSS, **three `[data-set]` blocks with checked contrast**, the Google
Fonts link for all three fonts pairs, the top bar with the fidelity label and the A/B/C switcher, a header with a
working mobile menu, a hero with a before/after slider, offer cards, reviews, process steps, a CTA band, a footer and
the "System" strip (swatches, type sample with „Zażółć gęślą jaźń”, buttons with states, a field with an error, a card,
a badge). Every place for your content is a `[[KEY|hint]]` marker; `check` blocks until all are filled.

With a fixed brand, edit the colour roles of set A to the brand colours and derive B and C (`demo-sets.md`) before
filling the content; rerun `check` (it validates contrast of the CSS actually in the file).

## 4. What every demo contains

Same order in all four so the comparison is fair:
1. Header: logo, real page names, primary CTA; mobile menu that works.
2. Hero: the real headline (or an improved draft clearly based on it), supporting line, CTAs, real image or a labelled
   placeholder, proof snippet if real.
3. The most important content section with real items and prices.
4. Trust block: real reviews with source, or clearly marked placeholders.
5. A secondary section showing rhythm (process, gallery, about).
6. CTA band. 7. Footer with real contact data.
8. The **System** strip.
Keep each demo to one screen of each section, about 300–700 lines of your own markup on top of the kit's CSS.

## 5. Technical rules

- One self-contained file per demo (inline `<style>` and a small inline `<script>`), Google Fonts via CSS2 with
  `display=swap` (the `latin-ext` subset is served automatically). Demos only: production self-hosts fonts.
- Tokens use the contract names; colours only through tokens (so set switching works).
- Images: the site's own by relative path or URL; otherwise labelled placeholders (`[ZDJĘCIE: …]`).
- Responsive: fluid type and space, works at 360 and 1440 px without horizontal scroll.
- Accessibility: semantic landmarks, alt text, visible focus, `prefers-reduced-motion`.
- Each demo has its **motion personality** (three words in `<meta name="demo:motion">`) and one **signature
  moment** (`data-signature="…"` on the element and `<meta name="demo:signature">`), a different one per demo
  (`motion-system.md` §3, §6). The kit's before/after slider is an example: keep it only where it fits the business.
- `<meta name="description">` carries the direction's one-line idea (the gallery reads it).
- `?reveal=0` shows all scroll-revealed sections at once (screenshots, print); `?set=b` opens a set; `?embed=1` is
  used by the gallery.

## 6. Make each demo genuinely good

The kit gives structure and a family base; the design is yours. For each demo:
1. Read its playbook (`style-playbooks.md`): signature moves, type, colour logic, layout, imagery, pitfalls.
2. Apply `design-principles-2026.md` (first screen, hierarchy, type scale, space) and pick patterns from
   `site-patterns.md` that match the brief's leaders.
3. Replace the generic structure where the business asks for it: the hero, the offer layout and the signature
   moment are the three places a demo becomes specific.
4. Use real content; check the longest name, the longest review, a long Polish word.
5. Different demos use different section shapes, not the same cards in four colours.
6. Run the craft pass (`craft-pass.md`) and the slop scan (`critique.md`).

## 7. Check, gallery, present

1. `node scripts/demo-kit.mjs check design-demos` → zero blockers (placeholders, contrast per set, fonts present in
   the link, reduced motion, focus style, alt, label for preview demos).
2. Look at each demo at 390 and 1440 px in each set (browser tool or Playwright; `?reveal=0` for full-page shots).
   Without a browser, say that the visual check was not done.
3. `node scripts/demo-kit.mjs gallery design-demos --site "<nazwa>" --fidelity <preview|concept>` writes
   `design-demos/index.html`: the four demos side by side, a Komputer/Telefon toggle, per-card set chips, a global
   "Zestaw dla wszystkich" switch, an „Otwórz” link, a „Wybieram” button and a copyable answer.
4. Open the gallery for the owner (`start "" design-demos\index.html` on Windows, `open` on macOS, `xdg-open` on
   Linux, or the session's preview tool).
5. In the chat, for each demo: name and role, idea (1 line), motion and signature moment, and for each set its name,
   palette and fonts; who it suits; what it changes vs the current site (existing site). Put the full text in the
   chat, not only a link to the gallery.
6. End with: „Wybierz demo i zestaw, np. »2, zestaw C«. Możesz też połączyć, np. »kolory z 2A, typografia z 3«. Jeśli
   wolisz, napisz »AI wybiera«.”
7. For an existing site add one honest line: „To są podglądy kierunku, a nie ostateczny projekt. Po wyborze
   przebuduję wszystkie strony i stany tak, żeby wszystko, co dziś działa, nadal działało.”

## 8. The choice: pick, mix, or "AI wybiera"

- **Pick**: "demo 2, zestaw C". Confirm in one line.
- **Mix**: "kolory z 2A, typografia z 3, ruch z 1". Build one refined `demo-final.html` (kit `build`, then merge tokens
  and the chosen signature), show it, confirm.
- **AI wybiera** (`skill-routing.md` §5): choose the demo and set that fit best by these rules, in order:
  (1) category fit and the audience's expectations from the brief or the site type; (2) contrast with the leaders
  where the brief asks to stand out; (3) legibility for the audience (older audience → calm or Swiss, larger text);
  (4) feasibility on the platform (`EXISTING-SITE-MAP.md`); (5) the brand's existing colours (set A when the brand is
  strong). State the choice and the reason in three lines, record `Tryb decyzji: AI` in `DESIGN-SYSTEM.md`, then
  continue; the owner can still swap sets in a minute (a token swap).
- A change after the choice ("jednak zestaw B") is a token swap and a font change, not a rebuild.

## 9. After the choice: the final site is better than the demo

**Ask the second question first** (existing site, B2; skip on the full path, where it was already done): „Czy sprawdzić, co dodatkowo mają
konkurenci, i zaproponować dodatki do wybranego kierunku?”
- **Yes** → strategist Mode E (additions scoped to what this site does, a short board with "Widziane na" and ★ picks); the owner picks or "AI wybiera";
  the additions are built into the final.
- **No** → build the final **only from what the site already has**, with a good design. Do not add functions the site lacks (a chart site does not get an
  order-book heatmap because competitors have one). **Light enrichment** is allowed when the site is thin: clearer sections, honest empty, loading and
  error states, a trust block from real data, an FAQ draft, better microcopy, consistent icons, a phone or browser frame with a real screenshot
  (`showcase-recipes.md`). Nothing functional, no invented numbers or claims. List every addition as „dodane przez AI” in the hand-off.

The demo is a direction, not a spec. The final site must be better in every way and must not lose anything.
1. Write `DESIGN-SYSTEM.md` (chosen demo and set, tokens, components, motion spec) and `styles/tokens.css` (the
   chosen set becomes `:root`; the other sets are dropped; fonts self-hosted).
2. Follow `migration-playbook.md` for an existing site or build from the system for a new one: tokens → base →
   components → sections → every page and state → motion → cleanup.
3. **Parity list** (existing site): every page, form, menu, script, analytics event, URL and piece of SEO markup from
   `EXISTING-SITE-MAP.md` works as before; before/after screenshots of every page at 390 and 1440 px.
4. Run the craft pass and the verification gates (`responsive-system.md`, `motion-system.md` §8–9,
   `consistency-audit.mjs`), and the slop scan again on the real pages.
5. Keep `design-demos/` as the record of the decision (add to `.gitignore` only if the owner wants).

## 10. Fallback without the kit

If Node is not available or the kit is missing: write each demo by hand as one file with the same structure, three
`:root[data-set="a|b|c"]` token blocks (contract names, contrast checked by hand with `consistency-audit.mjs` or a
contrast tool), a Google Fonts link covering all three pairs, a small switcher (`document.documentElement.dataset.set`)
and the preview label for existing sites. Build the gallery from `assets/demo-gallery.html` by filling its `DEMOS`
array. Say that the automatic checks did not run.

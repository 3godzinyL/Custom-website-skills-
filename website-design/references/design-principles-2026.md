# Modern design principles: the rules behind every demo and every final page

Use this file in three moments: (1) before the demos, to set the brief for each of the four
styles; (2) while building, as the checklist behind every decision; (3) in the craft pass, as
the source of "why is this wrong". Style-specific execution lives in `style-playbooks.md`;
section patterns taken from the best sites live in `site-patterns.md`; motion in
`motion-system.md`. Numbers below are defaults that work; break one only with a reason tied
to the business.

## Contents
1. The ten rules that matter most
2. First screen and hierarchy
3. Typography
4. Colour
5. Space, grid and rhythm
6. Imagery, icons and media
7. Components
8. Copy and microcopy
9. Page architecture and conversion
10. Modern CSS and UX techniques (progressive enhancement)
11. Performance as design
12. Taste tests (run on every demo and page)
13. Failure modes and their causes

## 1. The ten rules that matter most

1. **One idea per site.** Every colour, font, image and motion is explainable by the business.
   "Looks modern" is not a reason; "the product is a precise instrument" is.
2. **Hierarchy before decoration.** Size, weight, contrast and space carry the structure. If a
   page only works with borders, shadows and cards, the hierarchy is missing (Refactoring UI).
3. **One focal point per screen, one primary action per viewport.**
4. **Two type families at most**, one with character for headings, one readable for text; a mono
   only for data or labels. Scale, not random sizes.
5. **One accent colour** used for actions and the one thing that matters; neutrals are tinted
   toward the brand, never a neutral grey ladder.
6. **Space groups, lines separate, cards are last.** Related things closer than unrelated ones.
7. **Real content first.** Real photos, real prices, real names; marked placeholders when real
   ones do not exist yet. No invented reviews, numbers or logos.
8. **Specifics beat adjectives.** "200 m² dziennie, gwarancja 12 miesięcy" beats "profesjonalnie
   i solidnie".
9. **Designed for thumb and for mouse.** Mobile is reordered and reachable, desktop is not a
   stretched phone.
10. **Every state exists**: hover, focus, active, disabled, error, empty, loading, long text,
    missing image. A site is judged on the states nobody drew.

## 2. First screen and hierarchy

- The 5-second test: a stranger must say what is offered, for whom, why to trust it and what to do
  next. Hero checklist: **promise** (6–12 words, outcome + audience or time), **proof** (a number,
  a rating that is real, a photo of the real work), **action** (one primary button, one secondary
  at most), **orientation** (navigation, location or category).
- Size ratio: h1 at least 3x body size on desktop (4–6x for editorial, Swiss, bold), h2 about
  1.6–2.2x body, h3 1.2–1.5x. Between levels change two properties (size and weight, or size and
  colour), not just one.
- Eyebrow (small uppercase label) only when it adds information (category, area), never as
  decoration above every heading.
- The first screen on mobile is designed separately: headline and primary action visible without
  scrolling, the image below or beside, never a full-height image pushing text under the fold.
- Visual weight order: image or product → headline → primary action → proof → navigation.
  Squint at the page: the three heaviest blobs should be the three things that matter most.

## 3. Typography

**Scale.** Modular, fluid with `clamp()`. Ratios: 1.2 (calm, text-heavy), 1.25 (default), 1.333
(editorial, big headlines), 1.5 (poster, bold). Seven steps (`--step--1` … `--step-5`) are enough.

| Element | Size | Line height | Tracking | Weight |
|---|---|---|---|---|
| Body | 16–18 px (`1rem`–`1.125rem`) | 1.5–1.7 | 0 | 400 |
| Small / labels | 12–14 px | 1.4 | +0.04–0.12em if uppercase | 500–600 |
| h3 | 1.2–1.5x body | 1.2–1.3 | −0.005em | 600 |
| h2 | 1.8–3x body | 1.1–1.2 | −0.01 to −0.02em | 500–700 |
| h1 / display | 3–6x body | 0.95–1.1 | −0.02 to −0.04em | per style |

- **Measure:** 45–75 characters (`max-width: 60–68ch`); headlines 10–16 characters per line looks
  deliberate, 25+ looks like a paragraph. `text-wrap: balance` on headings, `text-wrap: pretty`
  on paragraphs.
- **Negative tracking needs word-spacing.** Very tight display type merges words; add
  `word-spacing: .04–.08em` when tracking goes below −0.02em.
- **Pairing:** contrast in structure, harmony in proportion. Good pairs: serif display + humanist
  sans; geometric grotesque + neutral sans; condensed display + a calm text sans; one superfamily
  with a wide weight range. Bad pairs: two similar serifs, two display faces, a trendy pair used on
  every project. Set both fonts to the same x-height feel (check at 16 px, not at 80 px).
- **Weights:** use 2–3 per family (400/600 for text, 500–800 for headings). Light weights only at
  display sizes, never below 20 px.
- **Numerals:** `font-variant-numeric: tabular-nums` in prices, tables, counters; `lining-nums`
  next to capitals; old-style figures only in editorial running text.
- **Uppercase:** only for short labels and, in industrial/bold styles, headings; add tracking
  (+0.04–0.12em). Never set a sentence in uppercase.
- **Italics and small caps:** one signature use (an emphasised word in the h1, a quote). Real
  italics from the family, never synthetic.
- **Polish:** Latin Extended-A in every weight used (verify with „Zażółć gęślą jaźń ŁÓDŹ”);
  `lang="pl"` and `hyphens: manual` for headings, `hyphens: auto` for narrow columns of body text;
  non-breaking space after single-letter words (w, z, i, a, o, u) and before units (`12&nbsp;m²`);
  „polskie cudzysłowy”; a spaced en dash for ranges and asides.
- **Loading:** `font-display: swap`, subset `latin` + `latin-ext`, preload the heading font file,
  a fallback with `size-adjust` so the swap does not shift layout. Demos may use Google Fonts links;
  production self-hosts (privacy and speed).

## 4. Colour

- **Roles, not swatches:** bg, surface, surface-2, text, text-muted, border, primary (+hover,
  contrast), accent (+contrast), dark (+on-dark), link, focus, success, warning, error. Component
  code uses roles only, so a set can be swapped without touching components (this is what makes
  the 3 sets per demo possible).
- **60 / 30 / 10:** about 60 % dominant neutral (tinted), 30 % secondary surface or brand tone,
  10 % accent. If the accent is on more than ~10 % of the screen it stops being an accent.
- **Tinted neutrals:** warm or cool the greys toward the brand hue (chroma 0.005–0.02 in OKLCH);
  pure `#000` on `#fff` is harsh, near-black on a slightly warm white reads as designed.
- **Contrast gate (WCAG 2.2 AA):** text 4.5:1, large text (≥ 24 px, or ≥ 18.66 px bold) 3:1, UI
  boundaries and focus rings 3:1. Muted text still needs 4.5:1. Check every pair, including text on
  accent fills and on photos (add a scrim or place text on a solid area). `scripts/demo-kit.mjs
  contrast <fg> <bg>` and `consistency-audit.mjs` do it.
- **Accent legibility:** a bright accent (yellow, lime, orange) is a fill with dark text, not a
  text colour on a light background. Give links their own darker token (`--color-link`).
- **Gradients and effects:** allowed when they carry meaning (a product's real material, a
  deliberate duotone image). Blobs, aurora backgrounds, glow, gradient text and glassmorphism as
  filler are slop (`critique.md`).
- **Dark designs:** not an inversion. Raise surfaces with lightness steps (bg → surface → surface-2
  differ by 3–6 % lightness), lower saturation of accents, keep text at 85–92 % lightness, not
  pure white, and give borders instead of shadows.
- **Status colours** are separate from brand colours and never the only signal (add icon or text).
- **Derive from the business:** material (stone, brick, wood, coffee), place (sea, forest, port
  city), craft. Build ramps in OKLCH so lightness steps look even.

## 5. Space, grid and rhythm

- **Scale:** 4 or 8 px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Fluid at the large end
  (`--section-y: clamp(3.5rem, 8vw, 7rem)`).
- **Proximity rule:** the gap inside a group is at most half the gap between groups
  (label–field 6–8 px, field–field 16–24 px, group–group 40–64 px).
- **Grid:** 12 columns desktop (content 1100–1320 px max, text 60–68ch), 6 tablet, 4 or 1 phone,
  gutters 16–24 px mobile and 24–32 px desktop. Components align to the grid or break it on
  purpose, once.
- **Rhythm:** a page is a sequence with contrast, not eight identical blocks. Alternate dense and
  airy, light and dark, wide and narrow, image-led and text-led. Vary section padding with
  importance (hero and final CTA get the most).
- **Alignment:** left-aligned text on a strong left edge reads as confident; centre only for short
  statements and luxury layouts. Optical alignment: pull large type left by its side bearing, align
  icons to the cap height, align numbers to a baseline.
- **Whitespace is a price signal.** Premium and luxury use more; utility, catalogue and B2B
  use less. Density is chosen per site type (`site-type-design.md`), not left to default.
- **Radii:** one family. Concentric: inner radius = outer radius − padding. Square (0–3 px) says
  precise or luxe, 8–14 px says product, 20–32 px says friendly and tactile.

## 6. Imagery, icons and media

- **Art direction beats quality.** One light direction, one colour grade, one crop logic, a fixed
  aspect-ratio set per context (hero 3:2 or 16:9, cards 4:3 or 1:1, portraits 4:5). Mixed grading is
  the fastest way to look cheap.
- **Real over stock.** Real work, real people (with consent), real place. Where photos do not exist
  yet, design the layout so empty slots look intentional, mark them `[ZDJĘCIE: …]`, and give the
  owner a shot list.
- **Product and before/after** photos: same camera position, same light, a neutral background.
- **Hero image:** the LCP element; `fetchpriority="high"`, AVIF/WebP, `srcset`, explicit
  `width`/`height`; text over images only on a solid area or with a measured scrim (contrast
  checked on the lightest part).
- **Icons:** one library, one stroke width, one size scale, aligned to the text baseline; icons
  support text, they do not replace it. No emoji as icons.
- **Illustration** only as a coherent custom system tied to the brand; never generic flat people.
- **Video:** muted loop under 5 MB for atmosphere, poster image always, pause off-screen and for
  reduced motion; never autoplay with sound.
- **Logos:** SVG, a clear-space rule, a minimum size; client logos only when real and permitted.

## 7. Components

- **Buttons:** 44 px minimum height (48–56 px for primary on mobile), horizontal padding about
  1.25–1.75x the height, label 15–18 px, weight 600. Primary: one per viewport. Secondary: outline
  or tonal. Tertiary: text link with underline. States: hover (darken or lift 4–8 %), focus-visible
  ring 3 px with offset, active (1 px press), disabled (reduced contrast but readable, `aria-disabled`),
  loading (spinner and label stay). Label = verb + object ("Zamów wycenę"), not "Kliknij" or "Dalej"
  where context can be named.
- **Forms:** labels above fields, never placeholder-only; field height 44–52 px; error text under
  the field with the fix ("Podaj numer w formacie 600 100 200"), validate on blur, summary at the
  top after submit, success state saying what happens next and when; the right `inputmode` and
  `autocomplete`.
- **Cards:** only for repeatable items with their own action. Grouping by space and rules first. A
  card has one primary link area (the whole card clickable via a stretched link on the title).
- **Navigation:** at most 5–7 top items, current page marked, a primary action on the right, a
  mobile menu with 48 px rows and a visible close, search when more than ~50 pages or products.
- **Tables and data:** tabular numerals, right-aligned numbers, sticky header, zebra or rules (not
  both), a mobile pattern (cards or horizontal scroll with a visible hint).
- **Badges and chips:** carry information (status, count), not decoration; never above every
  heading.
- **Shadows:** one light source, two or three elevations, layered (a tight dark and a wide soft
  shadow), low opacity; flat styles use borders and tone instead.
- **Focus ring:** designed, not default (`:focus-visible`, 3 px, 3:1 against both the element and
  the page), same on every interactive element.

## 8. Copy and microcopy

- **Headline formula:** outcome + audience or time + proof. "Kostka jak nowa. Wycena w dwie
  godziny, termin w tym tygodniu." Test: could a competitor print it unchanged? If yes, rewrite.
- **Subhead:** one or two sentences with a number, a term or a guarantee.
- **CTA text** names the result or the action ("Sprawdź cenę", "Umów wizytę"); secondary CTA lowers
  the commitment ("Zobacz cennik").
- **Tone** fits the audience: formal "Państwo" for law, finance, older audiences; direct "Ty" for
  consumer brands, tools and communities; stay consistent within the site.
- **Numbers:** Polish format (`1 234,56 zł`, `12 m²`, `od 49 zł/mies.`), the unit next to the number,
  ranges with an en dash.
- **Slop to avoid** (`critique.md` and `design-playbook.md`): „Odkryj”, „kompleksowe rozwiązania”,
  „pasja i profesjonalizm”, „Twój zaufany partner”, "Elevate", "Seamless", triplets of vague
  adjectives, rhetorical questions in every heading, exclamation marks.
- **Microcopy:** empty states say what to do, errors say how to fix, confirmations say what happens
  next; buttons never say "Submit".

## 9. Page architecture and conversion

- **Order that works for most sites:** hero (promise, proof, action) → proof strip or key numbers
  → offer with prices → how it works → reviews and real work → objections (FAQ) → final CTA →
  footer with every contact path. Reorder by the brief's direction and the leaders' teardown cards.
- **Trust** sits next to the decision, not only in a separate "Opinie" block: rating by the CTA,
  guarantee by the price, address and phone in the footer and on mobile in a sticky bar.
- **Price clarity** raises conversion and filters bad leads: show "od X zł" or a calculator rather
  than "zapytaj o ofertę" wherever the law and the business allow.
- **One conversion path** per page type; secondary paths do not compete with it.
- **Mobile:** sticky action bar (call, quote, buy) when the conversion is urgent; thumb-reach
  controls; no hover-only information; forms with 3–5 fields.
- **Navigation of intent:** a visitor from search lands on the page that answers the query, with
  the same promise as the snippet; unique content per city or service page, not copies.

## 10. Modern CSS and UX techniques (progressive enhancement)

Each is optional, has a fallback and is used because it improves the result, not to show off.

- `clamp()` fluid type and space; `min()`/`max()` for container widths.
- Container queries (`@container`) so a component adapts to its slot, not the viewport.
- `:has()` for state-based styling (a card with an image, a field with an error) without JS.
- `color-mix(in oklab, …)` for tints and hover states from tokens; `light-dark()` for themed values.
- `text-wrap: balance | pretty`, `hanging-punctuation` where supported.
- Subgrid for aligned card internals; `aspect-ratio`; logical properties.
- `@starting-style` and `transition-behavior: allow-discrete` for menus and dialogs (motion-system §4.1).
- Scroll-driven animations and View Transitions for storytelling and list → detail transitions
  (motion-system §4.3–4.5), always behind `prefers-reduced-motion`.
- `dvh`/`svh` units for mobile full-height sections; `scroll-margin-top` under sticky headers.
- `prefers-reduced-motion`, `prefers-contrast`, `prefers-color-scheme`, `forced-colors` respected.
- Native elements first: `<details>` for FAQ, `<dialog>` for modals, `popover` for menus, `<button>`
  for actions, `<a>` for navigation.

## 11. Performance as design

- A slow site looks cheap. Budgets: LCP < 2.5 s, INP < 200 ms, CLS < 0.1 on a mid-range phone.
- Fonts: two families, three to four files, preloaded; images: AVIF/WebP, correct sizes, lazy-load
  below the fold, no layout shift (`width`/`height`); no animation library when CSS does the job.
- Motion only on `transform` and `opacity`; no blocking scripts above the fold.

## 12. Taste tests (run on every demo and page)

| Test | How | Pass condition |
|---|---|---|
| Squint | blur or squint | the three heaviest shapes are the three things that matter |
| Grayscale | desaturate the screenshot | hierarchy survives without colour |
| Swap | replace the logo with a competitor's | it looks wrong (the design is specific) |
| 5 seconds | show for 5 s, ask what, for whom, what next | all three answered |
| Remove one | delete the most "designed" element | the page is better or equal |
| Zoom 200 % and 360 px | browser zoom, narrow window | no overlap, no horizontal scroll |
| Long text | longest service name, 3-line review, long Polish word | layout holds |
| No image | remove every photo | slots look intentional |
| Keyboard | tab through | visible focus, logical order, no traps |
| Slop scan | `critique.md` §2 | zero hits, or each one deliberate |

## 13. Failure modes and their causes

| Symptom | Usual cause | Fix |
|---|---|---|
| "Looks like a template" | default type, uniform sections, centred everything, stock | choose a style playbook, vary rhythm, real photos |
| "Flat, nothing leads the eye" | similar sizes and weights, no focal point | enlarge the one thing, reduce the rest, add space |
| "Busy, cheap" | too many colours, mixed radii, mixed photo grading, decoration | tokens, one radius family, one grade, delete ornaments |
| "Hard to read" | long lines, light grey text, tight leading, small body | 16–18 px, 60–68ch, 1.5–1.7, contrast 4.5:1 |
| "Good on desktop, broken on phone" | desktop-first stack, fixed widths, hover-only info | mobile-first layout, reorder, container queries |
| "Fonts jump on load" | no fallback metrics, late font load | preload, `size-adjust`, fewer files |
| "Slow" | hero image 3 MB, many fonts, scripts above the fold | optimise LCP image, trim fonts, defer scripts |
| "Doesn't feel premium" | tight spacing, heavy shadows, saturated colours, bouncy motion | more space, hairlines, restrained palette, slow soft motion |
| "Doesn't feel trustworthy" | no real faces, no address, no prices, fake proof | real people and place, visible contact, honest prices |

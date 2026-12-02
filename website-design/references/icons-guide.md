# Icons: where to get good ones, when to use them, how not to look like AI slop

Icon licences and counts change; check the project's LICENSE file before shipping and date what you rely on. The
research behind the list below was done on 2026-12-02 (library docs and comparison sites). Use `scripts/icon-kit.mjs` to
fetch icons into one sprite, to see each set's licence, and to scan a project for icon mistakes.

## Contents
1. When icons help and when they are slop
2. Choosing one set
3. Libraries (with licences and character)
4. Brand logos and payment marks
5. Illustrations, photos and mockups (where to look)
6. Using icons well: size, stroke, colour, alignment
7. Accessibility
8. Delivery: sprite, inline, components
9. Making a custom icon set
10. Checklist and slop scan

## 1. When icons help and when they are slop

**Use icons to speed up scanning, never to carry meaning alone.**
- Good: navigation and actions with a label (search, cart, phone, calendar), status (check, warning, error), lists of facts
  where the icon is a recognisable symbol (clock for hours, pin for address, truck for delivery), form helpers (eye for
  password, clear), file and payment types, a feature list where the icon names the thing (not "star = quality").
- Slop: an icon in a coloured rounded square above every feature title (the "three identical cards" tell); a different
  icon style per section; emoji as icons; icons that illustrate nothing ("rocket" for "fast", "lightbulb" for "ideas");
  decorative icon confetti; duotone gradient icons on a flat design; oversized icons used as illustration; icon + label +
  tooltip all saying the same thing.
- Rule: **if you cannot name what the icon means in one word without the label, drop the icon** or replace it with a
  number, a photo or a diagram.

## 2. Choosing one set

One set per project. Choose by the style family (`style-playbooks.md`) and the density:
| Family | Good icon character | Candidates |
|---|---|---|
| editorial, luxe | thin, quiet, few icons | Phosphor (thin/light), Lucide at 1.25–1.5 stroke, Iconoir |
| swiss, tech | precise, geometric, consistent stroke | Lucide, Tabler, Radix Icons, Geist-style line icons |
| industrial, calm | clear, slightly heavier | Phosphor (regular/bold), Tabler, Material Symbols (outlined) |
| warm | rounded, friendly | Phosphor (rounded), Iconoir, Lucide with round caps |
| bold | heavy or filled, used big and few | Phosphor (bold/fill), Remix (check licence), Tabler filled |

Test the set on your **ten needed icons** before committing: missing icons are the usual reason to mix sets, which is
the thing to avoid.

## 3. Libraries

| Library | Licence | Character and size | Source |
|---|---|---|---|
| **Lucide** | ISC (MIT-like) | open fork of Feather, line, 24 px grid, about 1 500–2 000 icons, adjustable stroke | lucide.dev |
| **Phosphor** | MIT | six weights (thin, light, regular, bold, fill, duotone), thousands of icons, a very flexible set | phosphoricons.com |
| **Tabler Icons** | MIT | line, 24 px, 5 000+ icons, great for dashboards and broad coverage | tabler.io/icons |
| **Heroicons** | MIT | outline and solid, by the Tailwind team, small set | heroicons.com |
| **Iconoir** | MIT | friendly line icons, good variety | iconoir.com |
| **Radix Icons** | MIT | 15 px crisp UI icons | radix-ui.com/icons |
| **Material Symbols** | Apache 2.0 | variable font with weight/fill/grade axes, very large | fonts.google.com/icons |
| **Remix Icon** | Apache 2.0 up to 4.8, a custom licence from 4.9 (no logo use) | pairs of line and fill | remixicon.com: **read the licence of the version you use** |
| **Bootstrap Icons, Carbon, Fluent UI Icons, Ionicons** | MIT / Apache 2.0 | large, system-flavoured | each project's repo |
| **Font Awesome Free** | mixed (icons CC BY 4.0, fonts OFL, code MIT) | familiar, but a look that signals "template" | fontawesome.com: attribution rules apply |
| **Simple Icons** | CC0 | **brand logos** as single-colour SVG | simpleicons.org |
| **Iconify** | aggregator of 200+ sets, each with its own licence | one API to fetch any icon as SVG | iconify.design, api.iconify.design |
| **SVG Repo, Flaticon, Noun Project** | varies, attribution often required | huge, inconsistent | use only with the stated licence; avoid for a consistent set |

Avoid: Feather (unmaintained), emoji, random icon packs from marketplaces with unclear licences, mixing outline and filled sets
without a rule.

## 4. Brand logos and payment marks

- **Social and tool logos:** Simple Icons (CC0) in one colour (`currentColor`); never recolour a logo against its brand rules
  when you show a partner or integration; use the official kit when the logo is the point.
- **Payment methods:** take marks from the **operators' official brand kits** (BLIK, Visa, Mastercard, Apple Pay, Google Pay,
  PayPal, Przelewy24, PayU, Tpay, Autopay, Paynow). Each has size, clear-space and colour rules; Apple Pay and Google Pay have
  strict button guidelines. Keep payment marks in one row, same height (24–32 px), neutral or full colour but not mixed.
- **Real client logos** only with permission (website-design `critique.md` "fake proof").

## 5. Illustrations, photos and mockups (where to look)

- **Photos:** real ones first. When stock is unavoidable: Unsplash, Pexels, Pixabay (check licence per image), choose images
  with one grade and no handshake clichés.
- **Illustration:** commission or build one coherent style; avoid generic flat "people with laptops" packs. Open sets worth a
  look for specific uses: unDraw (flat, recognisable, use sparingly), Open Peeps and similar hand-drawn sets (character-heavy),
  Storyset: check licences and recognisability.
- **Textures and patterns:** subtle, from the business's real materials.
- **Device frames and mockups:** build them in CSS with your real screenshots (`showcase-recipes.md`).
- **Inspiration galleries** for icon and illustration usage: Awwwards, Godly, Land-book, Mobbin, Refero (`inspiration.md`).

## 6. Using icons well: size, stroke, colour, alignment

- **Grid and size:** 16, 20, 24 px for UI; 32–48 px only for feature lists with labels. Never scale a 24 px icon to 64 px
  (strokes become heavy); use a set that offers the size or draw at that size.
- **Stroke:** one stroke width site-wide (1.5 px for editorial and luxe, 2 px default, 2.5 px for bold and industrial);
  `stroke-linecap` and `linejoin` the same everywhere.
- **Colour:** `currentColor`; icons inherit text colour, accent only for the active state or one signal. Muted icons still
  pass 3:1 against the background (non-text contrast).
- **Alignment:** centre on the text's x-height or cap height, `vertical-align: -0.125em` or flex with `align-items: center`;
  keep a consistent gap (0.5em) to the label.
- **Targets:** icon buttons are at least 44 px (24 px minimum in WCAG 2.2 AA) with padding, not 16 px hit areas.
- **Pairing with type:** thin type with thin icons, heavy type with heavy icons; icons and text should look like one
  family.
- **Fewer is better:** a page with eight icons reads better than one with forty.

## 7. Accessibility

- Decorative icons: `aria-hidden="true"` and `focusable="false"`.
- Icon buttons: a visible or hidden text label (`aria-label` or visually hidden text), not only a tooltip.
- Meaningful standalone icons (status): add text or `role="img"` with a label.
- Never rely on colour alone (error icon + text); respect forced-colors (`currentColor` helps).

## 8. Delivery: sprite, inline, components

- **SVG sprite** (default for static and server-rendered sites): one file of `<symbol>` elements, used with
  `<svg class="icon"><use href="/icons.svg#phone"/></svg>`; cached once. Build it with `node scripts/icon-kit.mjs fetch lucide:phone
  lucide:mail --out assets/icons.svg`.
- **Inline SVG** for a handful of critical icons (header, hero) to avoid a flash.
- **Component libraries** (React/Vue): import only the icons used (tree-shaking), never the whole set.
- **Icon fonts:** avoid (accessibility and rendering problems).
- Base CSS: `.icon { width: 1.25em; height: 1.25em; stroke: currentColor; fill: none; stroke-width: var(--icon-stroke, 1.75); flex: none; }`.

## 9. Making a custom icon set

Only for brands that need it: a 24 px grid with 2 px padding, one stroke width, the same corner radius and cap style,
optical balance (round shapes slightly larger than square ones), a limited vocabulary of 20–40 icons, a name list
before drawing, tested at 16 px and at 200 % zoom. Export clean SVG (no groups of transforms, `currentColor`, a
`viewBox` only). Review them side by side in one grid.

## 10. Checklist and slop scan

- [ ] One set, one stroke, one size scale.
- [ ] Every icon has a clear meaning and a label where needed.
- [ ] No emoji as icons; no icon-in-a-coloured-square above every card.
- [ ] Contrast of icons ≥ 3:1; icon buttons ≥ 44 px; labels and `aria-hidden` handled.
- [ ] Payment and brand marks from official kits, same height.
- [ ] Sprite or tree-shaken imports; no whole-library imports.
- [ ] `node scripts/icon-kit.mjs check <dir>` reports no mixed libraries, no emoji icons, consistent strokes.

# Demo sets: three colour + font sets inside every demo

Every demo carries **three selectable sets** (A, B, C). A set is a complete swap of colour roles and
font pair; layout, components and motion stay the same. The owner therefore chooses on two levels:
the **direction** (which of the four demos) and the **set** (which of its three colour/font
variants): "demo 2, zestaw C". Four demos × three sets = twelve looks, from one set of components.

## How it works

- Each set is a block of CSS custom properties on `:root[data-set="a|b|c"]` using the contract
  token names (`design-tokens-contract.md`) plus three demo extras: `--color-accent-contrast`,
  `--color-link`, `--color-on-dark-muted`. Components only use tokens, so switching the attribute
  restyles everything, including fonts.
- The demo has a small switcher in its top bar (A / B / C and the set name), reads `?set=b` from the
  URL and listens for a message from the gallery, so the gallery can switch all demos at once.
- The Google Fonts `<link>` of a demo loads the fonts of **all three sets**, so switching is instant.
  Production loads only the chosen set's fonts, self-hosted.
- `assets/demo-sets.json` is the library: 8 families × 3 sets, every one passing the contrast gate.
  `node scripts/demo-kit.mjs css <family>` prints the three blocks and the font link;
  `build <family>` writes a starter demo with them already in.

## Building the three sets for a real business

Start from the library set of the chosen family, then adapt. Keep the three sets different on
**hue family and typography**, not on tiny shifts; the owner must see three real alternatives.

| Set | Role | Rule |
|---|---|---|
| **A** | Faithful | Closest to the brand and to the category expectations. With fixed brand colours, A uses them **exactly** (logo colour as primary or accent), with neutrals tinted toward them. |
| **B** | Neighbour | A different hue family or temperature that still fits the business (warm → cool, earthy → fresh), another font pair of the same voice. |
| **C** | Contrast | The boldest alternative within the family: a stronger accent, a darker or lighter ground, a more distinctive display face. Still on-brand for the audience. |

Rules:
1. **Fixed brand colours:** never recolour the logo; set A keeps the brand, B and C vary the neutrals,
   the accent and the typography around it. If the brand colours fail contrast as text, keep them as
   fills and use a darkened variant for text and links (`--color-link`).
2. **Font pairs differ in every set** (heading or body or both). Each font must include Latin Extended-A:
   verify with `node scripts/demo-kit.mjs sets --fonts` (it asks the Google Fonts CSS API for the
   `latin-ext` subset) and test „Zażółć gęślą jaźń ŁÓDŹ” in the System strip of the demo.
3. **Contrast gate:** every set passes (text 4.5:1 and in practice ≥ 12:1, muted 4.5:1, button label
   4.5:1 on its fill, links 4.5:1, focus ring 3:1, dark sections 7:1). `node scripts/demo-kit.mjs check
   <dir>` validates the CSS of the real demo files, so edits to hex values cannot slip through.
4. **Same roles, same tokens.** Adding a role in one set means adding it to all three.
5. **Light and dark may mix inside a family** only when the family supports it (luxe set B is dark,
   the other two are light); a dark set needs its own surface steps and status colours, not an inversion.
6. **Name the sets** for the mood ("Papier i terakota", "Atrament i len"), not "wariant 2".
7. **Existing site:** derive A from the site's real palette and fonts (from `consistency-audit.mjs`
   output), then B and C as above. If the site's fonts lack Polish glyphs, say so and replace them in all sets.

## The library

Contrast values come from `node scripts/demo-kit.mjs md`. "Weakest pair" includes the focus ring (minimum
3:1); all text pairs are ≥ 4.5:1.

| Family | Set | Name | Fonts (heading + body) | bg | text | primary | accent | text/bg | weakest pair |
|---|---|---|---|---|---|---|---|---|---|
| editorial | A | Papier i terakota | Fraunces + Source Sans 3 | `#f4efe6` | `#1e1c19` | `#8a4a2f` | `#5f6b4a` | 14.8:1 | 5.5:1 |
| editorial | B | Atrament i len | Newsreader + Manrope | `#f1ede4` | `#17202a` | `#234a6b` | `#b5532c` | 14.1:1 | 4.2:1 |
| editorial | C | Śliwka i puder | Instrument Serif + Instrument Sans | `#f6ece6` | `#2a1820` | `#6b2c43` | `#1f3d36` | 14.4:1 | 5.4:1 |
| swiss | A | Biel i czerwień sygnałowa | Inter Tight + Inter | `#ffffff` | `#111111` | `#d4231a` | `#111111` | 18.9:1 | 5.2:1 |
| swiss | B | Kobalt i limonka | Instrument Sans + Public Sans | `#fafaf7` | `#0e1116` | `#1f4bd8` | `#e3fb4c` | 18.1:1 | 4.5:1 |
| swiss | C | Grafit i pomarańcz | Schibsted Grotesk + Hanken Grotesk | `#f3f1ec` | `#161513` | `#161513` | `#ff6a2b` | 16.2:1 | 5.0:1 |
| industrial | A | Cegła i grafit | Archivo + IBM Plex Sans | `#f3efe8` | `#23262a` | `#a8481f` | `#23262a` | 13.3:1 | 5.4:1 |
| industrial | B | Stal i bursztyn | Barlow Condensed + Barlow | `#eef0f1` | `#14202b` | `#1d4e89` | `#f2a900` | 14.5:1 | 4.1:1 |
| industrial | C | Żółty znak | Oswald + Work Sans | `#f2f0ea` | `#141414` | `#141414` | `#ffd23f` | 16.2:1 | 5.4:1 |
| warm | A | Chleb i musztarda | DM Serif Display + DM Sans | `#fbf5ea` | `#2b1d14` | `#7a3e2b` | `#e0a03a` | 15.0:1 | 5.8:1 |
| warm | B | Szałwia i brzoskwinia | Fraunces + Nunito Sans | `#f4f1e6` | `#26301f` | `#3f5f3a` | `#ee9a6c` | 12.2:1 | 5.1:1 |
| warm | C | Retro: butelka i pomarańcz | Young Serif + Rubik | `#f1e4cc` | `#2e2a26` | `#1f5d50` | `#c24714` | 11.3:1 | 5.0:1 |
| bold | A | Pomarańcz i atrament | Bricolage Grotesque + DM Sans | `#fff2e0` | `#1a1a1a` | `#1a1a1a` | `#ff5a1f` | 15.8:1 | 5.2:1 |
| bold | B | Kobalt i róż | Unbounded + Manrope | `#f4efe4` | `#101426` | `#2438ff` | `#ff9ec4` | 15.9:1 | 4.5:1 |
| bold | C | Limonka i czerń | Archivo Black + Albert Sans | `#f3f2ec` | `#101010` | `#101010` | `#d4ff3a` | 17.0:1 | 5.5:1 |
| tech | A | Grafit i limonka | Space Grotesk + Inter (+ JetBrains Mono) | `#111214` | `#ecebe8` | `#c6f432` | `#7aa2ff` | 15.7:1 | 6.9:1 |
| tech | B | Granat i błękit | Geist (+ Geist Mono) | `#0b1220` | `#e8edf5` | `#5aa2ff` | `#ffb86b` | 15.9:1 | 7.2:1 |
| tech | C | Czerń i bursztyn | Sora + Hanken Grotesk (+ IBM Plex Mono) | `#0e0d0b` | `#efe9de` | `#f0a93a` | `#6bd0b5` | 16.1:1 | 6.8:1 |
| luxe | A | Kość słoniowa i złoto | Cormorant Garamond + Manrope | `#f2ede4` | `#111111` | `#111111` | `#7d5d25` | 16.2:1 | 5.2:1 |
| luxe | B | Czerń i szampan | Bodoni Moda + Jost | `#0e0e0e` | `#f2ede4` | `#f2ede4` | `#b08d57` | 16.6:1 | 6.2:1 |
| luxe | C | Zieleń i écru | Playfair Display + Red Hat Display | `#efeadd` | `#12201a` | `#123a2e` | `#7b5f2c` | 14.0:1 | 5.0:1 |
| calm | A | Morski turkus | Plus Jakarta Sans + Source Sans 3 | `#ffffff` | `#14232b` | `#0f6e6e` | `#e9a23b` | 16.1:1 | 5.9:1 |
| calm | B | Błękit i mięta | Onest | `#f7fafc` | `#10243a` | `#1a56a0` | `#35b58b` | 15.0:1 | 4.5:1 |
| calm | C | Szałwia i piasek | Figtree + Literata | `#f6f5ef` | `#1d2a24` | `#2f6b4f` | `#d68a4a` | 13.6:1 | 5.4:1 |

## From the chosen set to the real site

After the owner picks ("demo 2, zestaw C"), only that set survives: its block becomes `:root` in
`styles/tokens.css`, the other two are dropped, fonts are self-hosted (latin + latin-ext, `font-display:
swap`), and `DESIGN-SYSTEM.md` records "wybrane demo: 2 · zestaw C · zmiany: …". A mixed choice
("kolory z A, fonty z C") is built as one refined demo, not guessed.

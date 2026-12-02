# Style playbooks: eight families, how to execute each one

The four demos are four **roles** (close to the current brand · best fit for the business · bolder ·
contrast). Each role is realised in one **style family** from this file, and each family comes
with three colour+font sets (`demo-sets.md`, `assets/demo-sets.json`). A playbook tells you what
makes the family recognisable and how to build it well, so the demo is a good piece of design and
not a coloured template. The starter file from `node scripts/demo-kit.mjs build <family>` already
carries the family's base CSS (radius, headline voice, hero layout, card style, button shape); the
playbook says what to add and what to keep restrained.

References name sites and designers to learn **principles** from. Sites change, so look at the
current version before citing a detail, and never copy a layout, asset or brand one to one
(`inspiration.md` §7).

## Contents
1. Choosing the four
2. Editorial (`editorial`)
3. Swiss (`swiss`)
4. Industrial / workshop (`industrial`)
5. Warm and human (`warm`)
6. Bold and graphic (`bold`)
7. Dark product (`tech`)
8. Luxe minimal (`luxe`)
9. Clean and calm (`calm`)
10. Mixing, and what every family shares

## 1. Choosing the four

1. **Fit** = the family the site type and the category leaders point to (table below, first column;
   `site-type-design.md` explains the why).
2. **Brand-close** = the family nearest to the existing logo, colours and feel. Its set A uses the
   brand colours exactly. If it is the same family as Fit, take the second-best fit for Fit.
3. **Bolder** = a family with more voice than Fit that still suits the audience (see "Avoid" in
   each playbook).
4. **Contrast** = opposite to Fit on at least three axes: light ↔ dark, serif ↔ grotesque, airy ↔
   dense, soft ↔ sharp, quiet ↔ loud.
5. Four different families, never two from the same one. If two roles want the same family, vary
   the second pick until the four differ on typography voice, palette, layout character and motion.

| Site type | Fit | Good bolder | Good contrast |
|---|---|---|---|
| Local services (cleaning, paving, renovation, plumbing) | industrial | bold | editorial or calm |
| Beauty, barber, wellness | editorial | warm or luxe | tech (dark) or swiss |
| Health, clinic, physio, psychology | calm | warm | swiss or editorial |
| Restaurant, café, bakery | warm | bold | luxe or swiss |
| Fashion shop | luxe or editorial | bold | swiss or tech |
| Cosmetics, food and consumables shop | editorial or warm | bold | tech or swiss |
| Electronics, furniture, high-consideration | swiss or tech | bold | warm or editorial |
| Small brand, handmade | warm | bold | editorial or luxe |
| SaaS, app, developer tool | tech or swiss | bold | warm or editorial |
| Crypto, trading, bots | tech | bold | swiss or calm |
| Agency, portfolio, creative | tech or editorial | bold | swiss or warm |
| Coach, personal brand, courses | warm or editorial | bold | swiss or calm |
| Real estate, developer | luxe or calm | editorial | swiss or tech |
| Hotel, tourism | editorial or luxe | warm | swiss or bold |
| Fitness, sports, dance | bold | industrial | calm or editorial |
| B2B, industrial, engineering | swiss or industrial | tech | warm or editorial |
| NGO, foundation | warm or calm | bold | swiss or editorial |
| Blog, media | editorial | bold | swiss or tech |
| Public office, school, club | calm | warm | swiss or bold |

Check the leaders from the SITE-BRIEF (§3.2 teardown cards, §9 design language): if every leader
uses the Fit family, the contrast role is where the business can stand out, and the brief's
"how to differ from the leaders" says which axis to push.

---

## 2. Editorial (`editorial`)

**Essence:** a well-made magazine. Quiet confidence, typographic hierarchy, generous white space,
photography with room to breathe. **Feel:** considered, literate, warm.
**Wins for:** cosmetics, wellness, boutique hotels, interiors, bakeries and cafés with a story,
content and media, premium handmade. **Avoid for:** discount shops, urgent services.

**Signature moves**
- Large serif headline (400–500 weight) with one emphasised word in italic and the primary colour.
- Eyebrow with a short rule before it; small-caps or uppercase labels with +0.12em tracking.
- Offer as a **list with rules** (name left, description, price right), not a card grid.
- Asymmetric hero (about 65/35), tall portrait image (4:5), caption under the image.
- Thin 1 px rules as dividers, numbered sections (01, 02), pull quotes set large.

**Type:** heading serif 400–600 at 1.04 line height, tracking −0.015em; body humanist sans 17–18 px,
1.6 leading, measure 60–66ch; italic reserved for emphasis and captions.
**Colour logic:** warm paper background, near-black text, one muted accent (terracotta, ink blue,
plum) for links and the primary action, a second quiet colour for details. Sets: A paper and terracotta,
B linen and ink blue, C blush and plum.
**Layout:** 12-col grid with deliberate empty columns; alternate text-left/image-right with full-bleed
image bands; spacing 96–160 px between major sections.
**Imagery:** natural light, muted grade, generous crops, detail shots; one grade for the whole site.
**Components:** square-ish radii (2–4 px), underlined text buttons as secondary, form fields with a
bottom border style or a thin outline, no shadows; footer as a quiet index.
**Motion:** slow, soft fades 400–600 ms, image reveal with scale 1.04 → 1, slight parallax on one image
at most. **Signature moment ideas:** an ingredient or material detail that slides in beside the text; a
"read the story" expansion; a gentle image crossfade between product and context.
**Pitfalls:** grey text on cream, serif too thin at small sizes, too many italics, photography that is
not up to it (the style magnifies weak photos).
**Study:** Aesop (restraint, warm palette, product text as editorial), Kinfolk and Cereal magazine
(grids, white space, caption craft), Monocle (typographic density done calmly), good independent
hotel and bakery sites. Take the rhythm and the typographic discipline, not the logos.

## 3. Swiss (`swiss`)

**Essence:** rational, grid-driven, typographic; information as design. **Feel:** precise, honest,
confident, a little severe. **Wins for:** B2B, SaaS, architecture, engineering, consulting, finance,
data-heavy sites. **Avoid for:** cosy local food, children, handmade.

**Signature moves**
- Giant left-aligned headline on a visible 12-column grid; lead text and actions placed in
  specific columns under a thick rule.
- Index numbers (01, 02…), hairline and 2 px rules, tables instead of cards, big tabular numerals.
- One saturated signal colour (red, cobalt, orange) only for actions and one marker.
- Radius 0, no shadows, no gradients; photographs hard-cropped, often monochrome.

**Type:** neo-grotesque (Inter Tight, Instrument Sans, Schibsted Grotesk) 600–700 at 0.98 line height,
tracking −0.02em (add word-spacing); body 16–17 px; numerals tabular; flush-left ragged-right.
**Colour logic:** white or cool paper, black text, grey rules, a single signal colour. Sets: A white +
signal red, B cool paper + cobalt + lime highlighter, C warm grey + black buttons + orange.
**Layout:** strict columns, modular spacing, content blocks sized in column multiples; tables for
prices and specs; sticky section index on desktop.
**Imagery:** documentary, black-and-white or one consistent grade; diagrams and real UI.
**Components:** square buttons with 2 px borders, links underlined, form fields boxed, data tables with
rules; nothing rounded.
**Motion:** snappy 150–250 ms, line-draw, number counters of real data only, hover underline sweeps.
**Signature moment ideas:** a price or capacity calculator that updates a big number; a table that
filters live; an index that highlights the section in view.
**Pitfalls:** cold and unfriendly without warmth in copy; walls of grid without focal point; tracking so
tight that words merge.
**Study:** Vercel (grid precision, monochrome system), Stripe (precise copy, tables, restrained
illustration), Pentagram and Experimental Jetset (Swiss-influenced identity sites), Vignelli's
Canon as principles. Take the discipline; leave the developer jargon.

## 4. Industrial / workshop (`industrial`)

**Essence:** strong, honest, hands-on, like a well-kept company van. **Feel:** reliable, direct,
no-nonsense. **Wins for:** local trades (paving, cleaning, renovation, plumbing), construction,
automotive, logistics, workwear. **Avoid for:** luxury beauty, fine dining.

**Signature moves**
- Uppercase heavy or condensed headlines (800), dark hero band with a thick accent line under the header.
- **Phone number and primary action always visible** (header, sticky mobile bar).
- Before/after as the hero image; price-from cards with an 8 px accent top border; huge step numbers.
- Stripe, tape or plate details used once (a hazard-stripe divider), never as wallpaper.

**Type:** Archivo 800, Barlow Condensed 700 or Oswald 700 uppercase, line height 0.98; body a sturdy sans
(IBM Plex Sans, Barlow, Work Sans) 16–17 px; labels uppercase with +0.06em.
**Colour logic:** stone or steel light neutrals, graphite or black dark band, one work colour (brick,
amber, safety yellow) for fills; yellow and amber are fills with dark text, never text on light. Sets:
A brick and graphite, B steel blue and amber, C black and sign yellow.
**Layout:** bold blocks, dark/light alternation, dense price table, big map of the service area, sticky
bottom action bar on phones (call + quote).
**Imagery:** real jobs, consistent angles, wet/dry, before/after; no stock handshakes.
**Components:** 3.5 rem buttons, uppercase labels, square corners (2–4 px), thick borders on cards or a
thick top rule; forms with large fields and a photo upload.
**Motion:** mechanical and quick, wipes and slider reveals, counters of real numbers (m² done, years).
**Signature moment ideas:** before/after slider; a quote calculator (m² × service); an area map that
highlights the city on hover.
**Pitfalls:** shouting (everything uppercase and huge), fake urgency, decorative stripes, yellow text on cream.
**Study:** Caterpillar and DeWalt (yellow-black identity discipline), Milwaukee Tool (red-black product
focus), Carhartt (workwear voice and photography), Bellroy for clear explainers. Take the confidence and
the clarity of the action, not the corporate scale.

## 5. Warm and human (`warm`)

**Essence:** handmade, friendly, local; photos lead and shapes are soft. **Feel:** welcoming, tactile,
characterful. **Wins for:** bakeries, cafés, roasters, handmade, local food, craft beer, barbers,
community and family businesses. **Avoid for:** corporate B2B, medicine.

**Signature moves**
- Soft display serif or a quirky text-serif, big and friendly; sentence-case headlines.
- Rounded containers (20–32 px), pill buttons, a rotated sticker or badge on the hero image (one only).
- Section backgrounds as rounded blocks inside the page, slightly tinted surfaces.
- Cards that lift slightly on hover; paper texture at most 4 % noise; real packaging inspires the colours.

**Type:** DM Serif Display, Fraunces (soft, 500–700) or Young Serif with DM Sans, Nunito Sans or Rubik;
body 17–18 px; headlines 1.06 leading, tracking −0.01em.
**Colour logic:** cream paper, roasted brown or moss green as the base action, mustard, peach or orange as
fills with dark text. Sets: A bread and mustard, B sage and peach, C retro bottle green and orange.
**Layout:** photo-led, slightly irregular grids, big product shots, a story strip, opening hours near
the top; mobile: menu or product first.
**Imagery:** warm light, hands, steam, materials, process; faces welcome.
**Components:** pill buttons 52 px, rounded cards with soft layered shadows, tags that look like labels.
**Motion:** gentle spring on hover (small amplitude), product tilt, stickers that wobble once; nothing
fast or sharp. **Signature moment ideas:** an "ile pieczemy dziś" counter from real data; a drag-to-build
box or bundle; a hand-lettered underline that draws once.
**Pitfalls:** cartoon clip-art, over-cute everything, too many rotations, low-contrast mustard text.
**Study:** Graza (packaging-led playfulness), Our Place (colour and lifestyle), Oatly (voice and lettering),
Mailchimp's heritage identity (character in type and illustration). Take the warmth of voice and shape.

## 6. Bold and graphic (`bold`)

**Essence:** loud, confident, memorable; colour fields, oversized type, thick outlines. **Feel:**
energetic, playful, slightly rebellious. **Wins for:** drinks, streetwear, events, brands for young
audiences, consumer start-ups, clubs. **Avoid for:** medicine, law, personal finance.

**Signature moves**
- Oversized heavy headline (800, line height 0.94) with one word highlighted on an accent block (`<mark>`).
- 2.5 px ink outlines, hard offset shadows (`5px 5px 0 ink`) that "press" on click, alternating accent cards.
- A marquee strip used **once**, below the hero; stickers and tags as real UI.
- Big colour fields as sections (accent, paper, dark), tight system of where each colour appears.

**Type:** Bricolage Grotesque, Unbounded or Archivo Black for display, a clean sans (DM Sans, Manrope,
Albert Sans) for text; text sizes stay normal, display is the only loud thing.
**Colour logic:** paper background, ink black, one or two saturated accents as fills with ink text.
Sets: A orange and ink, B cobalt and pink, C lime and black.
**Layout:** colour blocks, big cut-out product shots, strict repetition of the card and button system.
**Imagery:** cut-outs, flash photography, high-contrast; real brand assets.
**Components:** chunky buttons with hard shadows, outlined inputs, badges as stickers; consistent 2.5 px
border everywhere.
**Motion:** short and punchy: pop-in scale 0.95 → 1, button press, marquee (paused for reduced motion and
on hover). **Signature moment ideas:** a product picker that swaps colour fields; a sticker pack the visitor
can drag; a hover that "prints" a shadow.
**Pitfalls:** this is the easiest family to turn into slop. Keep a tight system, real brand assets and one
loud moment per screen, not five.
**Study:** Liquid Death (voice), Gumroad (neo-brutalist UI clarity), Gymshark (drop energy, mobile
catalogue), Figma's large-type marketing pages. Take the system discipline.

## 7. Dark product (`tech`)

**Essence:** precise and technical; the product is the hero, the interface is the image. **Feel:**
focused, fast, engineered. **Wins for:** SaaS, developer tools, trading and crypto tools, bots, games,
agencies and portfolios. **Avoid for:** local services, clinics, anything where trust through warmth sells.

**Signature moves**
- Dark surfaces stepped by lightness, hairline 1 px borders, no shadows; one luminous accent used sparingly.
- Mono for labels, numbers and tags; product frames with real screenshots (or a clearly marked
  `[ZRZUT PRODUKTU]` placeholder); never a fake dashboard.
- **Bento** feature grid with one wide hero tile; keyboard-shortcut chips and command-palette hints.
- Hero with a headline, one line, two actions, and the product directly below.

**Type:** Space Grotesk, Geist or Sora at 600 with tracking −0.035em; body Inter, Geist or Hanken Grotesk
16–17 px; mono (JetBrains Mono, Geist Mono, IBM Plex Mono) for data.
**Colour logic:** near-black with a slight hue (graphite, midnight, warm black), text at about 90 %
lightness, muted at about 65 %, accent lime, sky blue or amber; links get a lighter dedicated token. Sets:
A graphite and lime, B midnight and sky blue, C warm black and amber.
**Layout:** centred or left-aligned hero over a wide product frame, bento grid, pricing table with a
highlighted plan, changelog and docs as marketing.
**Imagery:** the real UI, short loops of real use, diagrams; no stock, no abstract blobs.
**Components:** 10 px radii, 1 px borders, tonal secondary buttons, command-palette style search,
tabs and segmented controls.
**Motion:** smooth 300–500 ms, scroll-linked reveals of the product, subtle border-glow on hover (not
glow blobs). **Signature moment ideas:** the product UI animating through one real task; a terminal or
command palette demo; a live chart of real data.
**Pitfalls:** neon on dark for a non-tech business, glassmorphism, purple-blue gradients, fake metrics,
dark mode that is merely inverted.
**Study:** Linear (type, hairlines, restraint), Vercel (grid and monochrome), Raycast (product demos),
Resend and Supabase (dark with one accent, docs as marketing). Take the restraint and the product focus.

## 8. Luxe minimal (`luxe`)

**Essence:** quiet luxury; space, precision, very few elements per screen. **Feel:** calm, exclusive,
unhurried. **Wins for:** jewellery, premium fashion, premium real estate, weddings, fine dining,
galleries. **Avoid for:** discount shops, urgent services, dense catalogues.

**Signature moves**
- Centred composition used deliberately: logo above centred navigation, a huge image first, the headline
  under it, small tracked uppercase labels.
- Display serif (Cormorant, Bodoni Moda, Playfair) at 400, large; body a light grotesque.
- Outlined buttons with +0.16em tracked uppercase labels, hairline dividers, almost no colour.
- Section spacing 120–160 px; one full-bleed image per screen.

**Type:** Cormorant Garamond, Bodoni Moda or Playfair Display for display only (their small sizes are
weak), Manrope, Jost or Red Hat Display for text; display sizes bigger than usual to compensate small
x-height.
**Colour logic:** ivory/black/écru, text near-black, a muted gold or brass used as a line or small label
(darkened enough for text use), no more than two colours. Sets: A ivory and gold, B black and champagne,
C écru and deep green.
**Layout:** large photography, few elements, thin lines, plenty of silence; product pages as a gallery
with a quiet description.
**Imagery:** high quality is non-negotiable: art-directed, consistent, large. Weak photos kill this style.
**Components:** square, outlined, tracked uppercase labels, minimal forms (underline fields).
**Motion:** slow 600–900 ms fades and image crossfades; no bounce; page transitions via View Transitions.
**Signature moment ideas:** a slow full-screen image sequence on scroll; a product detail that unveils on
hover; a "private appointment" request that feels like a letter.
**Pitfalls:** low contrast gold text, thin serif at small size, empty because there is no content (luxe
needs real, excellent photos and copy).
**Study:** Aesop (also an editorial reference), The Row and Loewe (restraint), Bang & Olufsen (product
as sculpture, precise type). Take the restraint, not the logos.

## 9. Clean and calm (`calm`)

**Essence:** trustworthy, clear, easy; large targets, booking always at hand. **Feel:** safe, kind,
competent. **Wins for:** clinics, dentists, physio, psychologists, schools, public offices, friendly
fintech. **Avoid for:** youth brands, streetwear, nightlife.

**Signature moves**
- A **booking or search card** inside the hero (service, date, button), plus a phone number.
- Large type (17–18 px body), 52 px buttons and fields, generous contrast, plain language.
- Specialist cards with real photos and credentials, prices and preparation info on the page, FAQ
  prominent, location with a map.
- Soft but not decorative surfaces: very light tinted blocks, 12–26 px radii, gentle shadows.

**Type:** Plus Jakarta Sans, Onest or Figtree for headings at 700, a readable text face (Source Sans 3,
Onest, Literata for long articles); headings 1.12 leading.
**Colour logic:** white or very light tint, deep teal, blue or sage as the action colour, a warm accent for
the secondary action; always AA, usually AAA for body. Sets: A sea teal, B hospital blue and mint, C sage
and sand.
**Layout:** clear sections, service cards, team, steps ("jak wygląda wizyta"), reviews with source, sticky
call/booking bar on phones.
**Imagery:** real staff and rooms, natural light; no stethoscope clichés.
**Components:** big fields with visible labels, progressive booking forms, accessible accordions, clear
status messages.
**Motion:** minimal; feedback only (button press, field focus, success).
**Signature moment ideas:** an "umów w 30 sekund" booking stepper; a visit explainer with three steps; a
live "najbliższy wolny termin".
**Pitfalls:** sterile and cold, pastel low contrast, stock doctors, tiny text for older audiences.
**Study:** GOV.UK and NHS (clarity and accessibility as design), Doctolib and ZnanyLekarz (booking-first
flows and Polish conventions), Zocdoc. Take the clarity and the booking flow.

---

## 10. Mixing, and what every family shares

- Mix carefully: one base family plus **one** borrowed element (typography from editorial on a
  premium industrial site; the colour field logic of bold on a calm site). Mixed choices after the
  gallery ("kolory z 2, typografia z 3") are built as one refined demo first.
- **Every family:** a tokenised system, all component states, AA contrast, Polish glyphs, a reduced-motion
  version, a designed mobile layout, one signature moment, real content or marked placeholders, and zero
  slop hits.
- **Every family needs real content to look good.** The demo copy is a draft from the real business (or the
  brief), never lorem ipsum; where photos are missing, the placeholder is labelled and the layout still
  works.

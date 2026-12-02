# Idea board and directions: what the user decides (or the AI decides for them)

The radar produces evidence; the idea board turns it into decisions. Ideas about **features**, **information**
and **look and motion** go on one board, each showing where it was seen. Either the user accepts or rejects
them and picks a direction, or the AI chooses what it considers right (the default, `skill-routing.md` §5). Then
the SITE-BRIEF is written. The maker builds what was accepted and never re-proposes what was rejected.

## Contents
1. Generate ideas through twelve lenses
2. Idea card (features and information)
3. Design ideas (look and motion)
4. Directions (2–3, with a visual direction each)
5. The board message: full in the chat, plus an optional designed page
6. Decision mode and how the AI picks
7. Recording decisions (SITE-BRIEF §6)

## 1. Generate ideas through twelve lenses

Raw material: the radar's standard, differentiators, gaps and pulse, and the **feature and design harvest**
(`feature-harvest.md`): the product research, the leaders, adjacent and international sites, best-in-class
from other industries. For each lens ask: *what would make a visitor from this category think "this one gets it"?*

| Lens | Typical ideas |
|---|---|
| 1. Proof | interactive demo in the browser, before/after, live counters of real data, case study with numbers, video of the real work |
| 2. Try before committing | calculator, configurator, quote in 30 seconds, free tool, sample, sandbox |
| 3. Price clarity | visible prices or ranges, "ile kosztuje" explainer, comparison with alternatives, no-surprise guarantee |
| 4. Speed and convenience | one-field signup, booking in two taps, BLIK / Apple Pay, WhatsApp or callback, delivery date shown |
| 5. Trust and risk reversal | real team and address, guarantees, transparent data and AI use, certificates, response-time promise |
| 6. Content and search | answers to top audience questions, comparison pages, guides, facts AI answers can quote (GEO), local pages with unique content |
| 7. Community and social proof | waitlist with referrals, reviews with photos, user stories, partner logos (real) |
| 8. Personalisation | quiz or finder, "dla kogo" segments, language/region, saved preferences |
| 9. Retention | accounts that give value, reminders, subscriptions, loyalty, follow-up e-mails |
| 10. Signature moment | one memorable interaction tied to the concept (website-design turns it into motion and layout) |
| 11. Product information | what buyers must know and compare: specs, sizing, compatibility, materials, care, certifications, alternatives (from the product research) |
| 12. Look and motion | visual language, layout patterns and interactions the leaders and the best sites use (see §3) |

Filter every idea through the transfer test (`feature-harvest.md` §6): same job, same scale, honest, maintainable,
measurable; plus legal and dark-pattern risk (fake urgency, fake reviews and pre-ticked consents are illegal in the EU)
and impact on the main conversion.

## 2. Idea card (features and information)

| # | Pomysł | Widziane na (+ data) | Dla odbiorcy, bo… | Typ | Opcja makera | Nakład | Wpływ | AI |
|---|---|---|---|---|---|---|---|---|

- **Widziane na**: the sites (with how many of the leaders) or "z badania produktu"; the proof of the idea, in the
  user's eyes the answer to "skąd ten pomysł?".
- **Typ**: **Standard** (category must-have) · **Fala** (rides a current signal) · **Wyróżnik** (beats the leaders) ·
  **Odważne** (bold bet, higher risk or effort).
- **Opcja makera**: the smallest website-maker option that can deliver it (1 front, 2 backend, 3 panel + payments, 4 ultimate).
- **Nakład**: S (hours) / M (1–3 days) / L (a week+). **Wpływ**: niski / średni / wysoki, with a one-line reason.
- **AI**: **★** = the AI's pick, with a reason in the idea text ("★ — 5 z 7 liderów ma, a klienci pytają o cenę").

## 3. Design ideas (look and motion)

Design ideas are proposed next to feature ideas, because the owner decides on both. Harvest them from the leaders
and from design galleries (`feature-harvest.md` §5); each names the mechanism, not a copyable look.

| # | Pomysł wizualny | Widziane na | Efekt dla odbiorcy | Rodzina stylu | Koszt | AI |
|---|---|---|---|---|---|---|
| D1 | hero z suwakiem przed/po zamiast zdjęcia stockowego | 5 z 7 firm lokalnych (lista) | dowód wizualny w 3 sekundy | `industrial` / `calm` | S | ★ |
| D2 | pasek rezerwacji w hero + numer telefonu | Doctolib, ZnanyLekarz | akcja obok obietnicy | `calm` | S | |
| D3 | duże zdjęcia i spokojny układ redakcyjny | Aesop (zasada, nie wygląd) | wrażenie jakości i spokoju | `editorial` | M | |

Rules: 6–10 design ideas at most; at least one that matches the category convention and one that differs from
the leaders; tie each to a style family so `website-design` can turn it into demos; mark honest cost (photos needed?).

## 4. Directions (2–3, with a visual direction each)

A direction is a positioning choice: it changes what the site puts first, how it talks and what it sells
hardest, **and how it looks**. Every direction must be buildable with the same product.

```markdown
### Kierunek A — <nazwa> („<jedno zdanie obietnicy>”)
- Wygrywa u: … · Traci u: …
- Co się zmienia na stronie: obietnica w hero, 3 pierwsze sekcje, oferta/ceny, ton, CTA
- Wygląd: rodzina stylu, nastrój, 2–3 mechanizmy z kart designu (D1, D3), kolory w zarysie, kandydat na signature moment
- Potrzebne pomysły: #…, D…
- Przykład z radaru: <kto robi podobnie i gdzie>
- Ryzyko: …
```

Typical directions to adapt: premium expert · najszybszy i najprostszy · najtańszy i przejrzysty · specjalista od
jednej niszy · lokalny bohater · społeczność · narzędzie najpierw (darmowe narzędzie jako wejście) · autorytet treści.

When the radar shows a product opportunity (a neglected segment, a pricing model the leaders don't offer, a B2B
version, a bundle), add up to three **Kierunki rozwoju produktu**, clearly labelled as product ideas, not site features.

## 5. The board message: full in the chat, plus an optional designed page

The **full board is in the chat message** (the owner must be able to decide from the message alone; a link is never the
only place). When it helps, also write the designed page `IDEA-BOARD.html` from `assets/idea-board.html`: cards with
"Widziane na", ★ AI picks pre-selected, TAK/NIE/MOŻE toggles, direction choice, and a button that copies the answer
("TAK 1, 2, 5; NIE 3; MOŻE 6; kierunek B"). Open it for the user (`start "" IDEA-BOARD.html`); it needs no server.

```markdown
## Radar kategorii — w skrócie
<5–8 punktów: teza, typ kategorii, liderzy, najważniejsze sygnały, największa luka>

## O produkcie (jeśli strona coś sprzedaje)
<co kupujący musi wiedzieć i porównać; 5 najczęstszych obiekcji; źródła>

## W pakiecie (standard kategorii — dodam, chyba że coś wykreślisz)
- …

## Pomysły funkcji i treści
| # | Pomysł | Widziane na | Dlaczego | Typ | Opcja | Nakład | AI |
|---|---|---|---|---|---|---|---|

## Pomysły wyglądu i ruchu
| # | Pomysł | Widziane na | Efekt | Rodzina | Koszt | AI |
|---|---|---|---|---|---|---|

## Kierunki
**A** … · **B** … · **C** …

## Mój wybór (tryb: AI wybiera)
★ funkcje: #…, #… · ★ wygląd: D…, D… · ★ kierunek: B — <powód w jednym zdaniu>

## Jeszcze kilka pytań
<najwyżej 5 pytań z discovery-interview, na które radar nie odpowiedział>

Chcesz coś zmienić? Odpisz np.: „TAK 1, 2, 5; NIE 3; MOŻE 6; kierunek B” — albo „dalej”, a przyjmę mój wybór.
```

Rules:
- At most ~15 feature ideas and ~8 design ideas to decide; the category standard goes in the package by default, so the
  user spends attention on real choices.
- Every idea shows its source. An idea without "Widziane na" or "z badania produktu" is labelled "pomysł własny".

## 6. Decision mode and how the AI picks

**Tryb decyzji** is `AI wybiera` (default) or `Wybieram sam` (`skill-routing.md` §5). Say which one applies in the
message and record it in the brief.

**AI wybiera.** Show the full board (§5) with the ★ picks, then continue to the brief without waiting, unless a hard
stop applies: unknown business facts that cannot be assumed (what exactly is sold, where, for whom), money or legal
risk (shop platform and payments, regulated claims, YMYL), or the user asked to see the ideas first. The picks are
visible, reasoned and reversible: after the brief the message says "Napisz numery, a przebuduję brief" and the brief
is re-issued as a new version.

**Wybieram sam.** Show the board and stop; partial answer → ★ defaults for the rest, said aloud.

**How the AI chooses** (apply in this order, write the reason per pick):
1. **Standard first:** everything in the category standard that the leaders share and the law requires.
2. **Impact on the main conversion** per effort: prefer S/M ideas with high impact; at most one L idea, only if it is the
   differentiator.
3. **Evidence and fit:** seen on ≥ 60 % of leaders or answers a top audience objection; matches the audience and the market.
4. **Variety:** at least one differentiator (or a bold bet if the category is crowded) and one quick win; no five variants of
   the same idea.
5. **Budget fit:** the picks fit the maker option you recommend; do not pick Option 4 features for an Option 1 recommendation
   without saying what moves the project up.
6. **Risk filter:** drop anything that needs an unconfirmed assumption, a licence or data the owner does not have, or that
   is a dark pattern; move it to "Później" with the reason.
7. **Direction:** the one that best serves the audience and either matches the category convention (when trust sells) or
   differs from the leaders on the axis the radar found open (when the category is crowded).
8. **Look:** choose design ideas that belong to one family or two compatible ones; leave the final visual choice to the
   website-design demos (four demos × three sets) and pass the picks as seeds.
Cap the picks: about 5–8 feature ideas (plus the standard), 2–3 design ideas, one direction.

## 7. Recording decisions (SITE-BRIEF §6)

- Every decision row has a **Źródło**: `AI` or `właściciel`. An owner decision overrides an AI pick; an AI pick never
  overrides an owner decision.
- **Zaakceptowane** → become requirements with their maker option and acceptance criteria.
- **Później** (MOŻE) → listed as upgrades the maker may offer at the end of the build, not as new proposals.
- **Odrzucone — nie proponować ponownie** → kept with the reason if the user gave one.
- **Kierunek** → drives the hero promise, section order and tone; website-design gets it, with the accepted design ideas and
  their families, as the seed for the four demos.
- **Tryb decyzji** → written at the top of §6 so the maker and the designer follow the same mode.

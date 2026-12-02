# Feature and design harvest: where good ideas come from

The idea board (`idea-board.md`) is only as good as its raw material. This step finds that
material **outside the user's head and outside the obvious competitors**: the product itself,
the sites around it, the best sites of other industries, and the way the best sites look and
behave. Run it inside the radar (`research-playbook.md` loop, after the leaders and the census),
before the board is written.

## Contents
1. What the harvest produces
2. Four fields to research
3. Method
4. Feature cards (what to record)
5. Design cards (what to record)
6. The transfer test
7. Starter prompts by archetype
8. Output into the idea board

## 1. What the harvest produces

- **Feature cards**: concrete things other sites do that this site could do ("kalkulator metrażu w hero —
  widziany na 4 z 7 liderów", "konfigurator zestawu — Huel, Bellroy"), each with evidence and a transfer verdict.
- **Design cards**: looks, layouts and interactions worth borrowing as a mechanism ("zdjęcie przed/po jako hero",
  "pasek rezerwacji w hero", "ciemny motyw z jednym akcentem").
- **Product facts** (when the site sells a product): what buyers must know, compare and trust.
- **Category conventions** (what every leader does, so the site must too) and **gaps** (what none does).
All of it feeds the board with a "Widziane na" column, so every idea shows where it comes from.

## 2. Four fields to research

| Field | What to look at | Why |
|---|---|---|
| **1. The product or service itself** (if the site sells something) | variants and options, specifications that matter, sizing, compatibility, ingredients or materials, certifications, usage and care, alternatives and substitutes, common mistakes, seasonality, price drivers, what buyers ask before buying (forums, reviews, Q&A, returns reasons) | decides which information, filters, comparisons and trust elements the site needs |
| **2. Direct competitors and leaders** | the 5–10 sites from the radar: sitemap page types, home page sections, offer and price presentation, interactive tools, trust signals, checkout or booking flow | the category standard and the visible gaps |
| **3. Adjacent and international sites** | the same product in other countries and markets; marketplaces that sell it (Allegro, Amazon, Etsy…); neighbouring categories with the same buyer; DTC brands that sell the product online with a strong site | features Polish competitors do not have yet; vocabulary; price and delivery expectations |
| **4. Best-in-class from other industries** | sites with the same *job* (comparing, configuring, booking, subscribing, proving results) in any industry: Wise (calculator), Airbnb (search), Doctolib (booking), Bellroy (explainers), Huel (subscription and bundles), IKEA (planners), Linear/Stripe (pricing and docs as marketing) | the transferable mechanism that makes a small site feel like a leader |

Add one more source for the **look**: the design galleries in `website-design/references/inspiration.md` and the
leaders' own visual language (typography voice, palette, imagery, density, motion) — not to copy, but to see
what is convention and where to differ.

## 3. Method

1. **Define the jobs of the site** in five words each ("porównać ceny", "zamówić termin", "wybrać rozmiar",
   "zaufać firmie", "zapłacić BLIK"). Ideas are searched per job.
2. **Product research (field 1)** when anything is sold: two to four searches in the audience's language and in English
   ("jak wybrać <produkt>", "<produkt> porównanie", "<produkt> forum problemy", "<product> buying guide"); read the
   questions, not the marketing. Record the buying criteria and the top five objections.
3. **Site selection**: from the radar's leaders (field 2) add 2–3 adjacent/international sites (field 3) and 2–3
   cross-industry sites for the jobs that matter (field 4). Cap at 12–15 sites; depth beats breadth.
4. **Look at each site's real pages**: home, an offer or product page, pricing, the conversion flow, a mobile view
   (browser tool or screenshots; the census script `site-census.mjs` for stack, payments, page types). Note
   what is *distinctive*, what is *shared*, what is *annoying*.
5. **Fill the matrix**: rows = features and design mechanisms, columns = sites (✓ / partial / ✗), plus the share of
   leaders that have it. ≥ 60–70 % of leaders → category standard (a MUST candidate); 20–50 % → differentiator;
   0–10 % but seen in another industry → gap or bold bet.
6. **Run the transfer test** (below) for each candidate and write the card.
7. **Date everything** (sites change) and grade the evidence (`research-playbook.md` source grades and confidence
   labels). Without web access, say so and mark every card "do weryfikacji".

## 4. Feature cards

| Field | Content |
|---|---|
| **Pomysł** | one sentence in plain words |
| **Widziane na** | sites (at least one, with date) and how many of the leaders; or "z badania produktu" |
| **Co dokładnie robi** | the mechanism: input → output → what the visitor gets |
| **Dla odbiorcy, bo…** | the audience's job or objection it serves |
| **Typ** | Standard · Fala · Wyróżnik · Odważne |
| **Opcja makera** | 1 front · 2 backend · 3 panel + płatności · 4 ultimate (smallest that can deliver it) |
| **Nakład / Wpływ** | S/M/L and niski/średni/wysoki with a reason |
| **Ryzyko** | legal (consumer law, RODO, health claims), dark pattern, security, maintenance |
| **Pewność** | Potwierdzone / Prawdopodobne / Założenie / Sprzeczne |

## 5. Design cards

| Field | Content |
|---|---|
| **Pomysł wizualny** | "hero z suwakiem przed/po", "ciepły redakcyjny układ z dużymi zdjęciami", "ciemny interfejs produktu" |
| **Widziane na** | sites and what exactly is borrowed (the mechanism or the principle) |
| **Efekt** | what it does for trust, clarity, desirability or speed |
| **Rodzina stylu** | the website-design family it belongs to (`editorial`, `swiss`, `industrial`, `warm`, `bold`, `tech`, `luxe`, `calm`) |
| **Pasuje, bo… / Ryzyko** | fit to the audience; slop, legibility or performance risks |
| **Koszt** | S/M/L |

Three to five **visual directions** come out of the design cards for the board (each = a family + a mood + two or three
signature mechanisms + the leaders' language to match or to differ from). The design skill later turns the accepted
ones into the four demos.

## 6. The transfer test

A feature or pattern is proposed only if it passes all five:
1. **Same job**: the visitor of this site has the job the feature serves (not just "it looks cool elsewhere").
2. **Same scale**: it can be delivered at this business's size and budget, or a smaller version exists (a three-step
   quiz instead of a recommendation engine).
3. **Honest**: no fake urgency, fake reviews, hidden costs or unsupported claims; legal in the market.
4. **Maintainable**: someone can keep it true (stock, prices, opening hours, answers).
5. **Measurable**: you can say which number should move (enquiries, conversion, average order, time to contact).

A feature that fails one is either shrunk to a version that passes, put under "Później", or dropped with the reason
recorded.

## 7. Starter prompts by archetype

Ideas to look for (not a checklist to dump on the user):
- **Product shop**: size or fit finder, compare, bundle builder, subscribe & save, gift finder, ingredients or
  materials explained, care instructions, delivery date by postcode, reviews with photos, back-in-stock alert,
  Paczkomaty and BLIK first, return window shown, "kupione razem", restock reminders, B2B price list.
- **Local service**: calculator by area or scope, before/after gallery, photo-based quote, service-area map, online
  booking with a deposit, price list visible, response-time promise, guarantee page, per-city pages with real jobs,
  Google reviews embed, seasonal offers (real).
- **Clinic or personal service**: online booking stepper, specialist cards with credentials, price list, "jak wygląda
  wizyta", preparation checklist, insurance information, reminders by SMS, patient FAQ, location with parking.
- **Restaurant, café, bakery**: HTML menu with allergens, order and reserve, daily specials from real data, events,
  gift vouchers, catering form, story of suppliers.
- **SaaS or app**: interactive product demo, pricing with a comparison table, changelog and roadmap, integrations
  directory, templates by job, security and uptime page, in-product onboarding preview, docs as marketing.
- **Crypto, trading, bots**: risk statement and methodology above the fold, dated track record with fees included,
  paper-trading mode, security and custody page, exchange integrations, transparent pricing, status page.
- **Content, club, community**: member preview, event calendar, referral or waitlist, newsletter with a clear
  promise, searchable archive, pinned "start here" path.
- **B2B**: RFQ form with attachments, datasheet downloads, catalogue search, case studies with numbers, certifications,
  sample request, account manager contact.

## 8. Output into the idea board

- Feature cards become board rows with the **Widziane na** column.
- Design cards become the **Wygląd i ruch** table and the 2–3 **visual directions**.
- Product facts become "W pakiecie" items (information the site must carry) and FAQ/content ideas.
- Conventions become the category standard; gaps become Wyróżnik/Odważne ideas.
- Everything keeps its source, date and confidence; the SITE-BRIEF §3 and §5 carry the matrix and the pulse.

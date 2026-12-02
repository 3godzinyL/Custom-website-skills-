# Research playbook: any topic, good information, honest confidence

The strategist must be able to take a topic it has never seen — a clinic, a crypto
bot, a funeral home, a B2B valve manufacturer, a Tarot app, a kayak rental, a municipal
office — and in an hour know **what must be on that site, what wins in that category now,
and what is legally and commercially required**. This file is the method that works for
any topic; `topic-archetypes.md` gives starting points; `niche-benchmarks.md` and
`trends-2026.md` are the built-in baseline that research confirms, updates or overrides.

## Contents
1. Principles
2. Classify the topic (5 minutes)
3. The research loop (12 steps, time-boxed)
4. Query toolbox (Polish and English)
5. Source hierarchy and credibility checks
6. Triangulation and conflicting sources
7. Extracting "what must be on this site"
8. Novel, niche or leader-less topics
9. Local, national and global research
10. Tools and the census script
11. Outputs: must-have ledger and research log
12. Quick mode: "co musi być na stronie o X?" in 15 minutes
13. Anti-patterns

---

## 1. Principles

1. **Primary before secondary.** A law, a regulator's guidance, a standard, the leader's own
   page, a product's changelog, an official statistic beat any article *about* them.
2. **Two independent sources, or one primary.** A trend, number or rule that rests on one
   blog is a lead, not a finding.
3. **Date everything.** Every claim carries its source and the date it was seen; every
   source carries the date it was published or last updated. Anything older than 12 months
   in a fast category (AI, crypto, e-commerce tooling, platforms) is "do weryfikacji".
4. **Escalate for high-stakes topics (YMYL).** Health, money, law, children, safety, housing,
   elections: stricter sources (regulators, professional bodies, peer-reviewed or official
   data), expert and credential signals become *requirements* of the site, disclaimers and
   editorial standards are part of the brief.
5. **Search in the audience's language *and* in English.** They surface different leaders,
   different regulation and different vocabulary.
6. **AI summaries and "top 10" listicles are leads, never evidence.** Click through to the
   primary source or discard. Be most suspicious of confident round numbers.
7. **Label confidence.** `Potwierdzone` (primary or ≥ 2 independent sources) · `Prawdopodobne`
   (one good source or consistent weak ones) · `Założenie` (reasoning only) · `Sprzeczne`
   (sources disagree — say how). Never present the last three as the first.
8. **Law is a build checklist, not legal advice.** Say what the rule appears to require, cite
   the source, flag "potwierdź z prawnikiem", and check whether the rule is *in force yet*
   (laws are announced, delayed, withdrawn and reissued).
9. **Observe leaders, don't copy them.** Learn the structure and the proof they use; never
   reuse their copy, images or design; look for what they all miss.
10. **Stop when more research stops changing decisions.** The goal is a brief a builder can
    execute without asking, not a literature review.

## 2. Classify the topic (5 minutes)

Write down, before any search:

| Question | Why it matters |
|---|---|
| **Archetype** (`topic-archetypes.md`): local service, shop, SaaS, marketplace, publisher, community, nonprofit, public institution, portfolio… | picks the page types, conversions and legal hooks |
| **YMYL / regulated?** health · finance & crypto · law · insurance · children · food & supplements · gambling · alcohol/tobacco · real estate · employment · public sector · AI that decides about people | raises source standards, adds disclaimers, credentials, regulator checks |
| **Buyer vs user**, B2C / B2B / B2G, one-time vs recurring | different proof and conversion |
| **Market**: city / region / country / EU / global; language(s) | different leaders, law, payments, search behaviour |
| **Maturity**: established (clear leaders) · crowded · emerging (few) · new category · leader-less niche | decides how to research (§3 vs §8) |
| **Conversion**: call, form, quote, booking, purchase, sign-up, donation, application | decides what the site is *for* |
| **Time-sensitivity**: seasonal, event-driven, fast-moving tech, stable | decides the freshness window of sources |

If the topic can't be classified, ask at most 3 questions; otherwise state your reading and
continue.

## 3. The research loop (12 steps, time-boxed)

Light radar ≈ 45–90 min of tool work; deep radar ≈ 2–3 h. Log every step in the research log
(§11).

| # | Step | Output | Time |
|---|---|---|---|
| 1 | **Vocabulary**: how do people name the thing, the problem, the solution, the comparison? Autocomplete, "people also ask", related searches, forum titles, YouTube titles, app-store categories, marketplace categories | keyword map (4 rings, 2 languages) | 8 min |
| 2 | **Search results census**: top 10 organic results for 5–8 head and long-tail queries in both languages; who appears repeatedly; what *types* of pages rank (guides, comparisons, category pages, tools, local packs, forums, AI overviews) | the page types the category must have | 10 min |
| 3 | **Leaders and risers**: market leaders, fast risers (launches, funding, new apps, growing channels), design benchmarks, 3–5 strongest local competitors if local | 5–10 sites with a reason each | 10 min |
| 4 | **Site census** of 3–6 leaders: platform, payments, shipping, consent tool, schema, sitemap structure, content velocity (`scripts/site-census.mjs`) | page-type census and stack table | 10 min |
| 5 | **Teardown** of the real pages: home, pricing/offer, product/service, about, one guide, start of signup/checkout; desktop + mobile | teardown cards + feature matrix | 20–40 min |
| 6 | **Voice of the customer**: 1–3★ reviews (Google Maps, App Store, G2, Trustpilot, Opineo, Ceneo), Reddit/forum threads, Facebook-group questions, support pages of leaders, YouTube comments | complaints, objections, unanswered questions | 10 min |
| 7 | **Rules**: laws, regulators, standards, platform policies, professional codes that touch the category; check status and effective dates | legal and compliance list (with dates) | 10 min |
| 8 | **Money and numbers**: typical prices, plans, anchors, conversion norms, AOV, commission, costs of the main channels — from primary pages and reputable benchmarks only | price/offer frame; KPIs (labelled) | 10 min |
| 9 | **Pulse**: last 3–6 months of news, launches, pricing changes, incidents, regulation, platform shifts (`trend-radar.md` §4) | ride / answer / avoid list with dates | 10 min |
| 10 | **AI-search visibility**: what ChatGPT/Perplexity/Google AI Overviews say about the category and *which sources they cite*; which questions they answer without a click | the answers the site must own; schema/FAQ plan | 8 min |
| 11 | **Synthesis**: must / should / could ledger; differentiators; gaps; conventions to keep or break (§7) | the ledger | 15 min |
| 12 | **Gap check**: list what is still unknown, what is assumed, what only the owner can answer | open questions (≤ 5) | 5 min |

## 4. Query toolbox (Polish and English)

Replace `<k>` with the category, `<city>` with the city, `<y>` with the current year. Run the
pairs; don't stop at the first language.

**Leaders and alternatives:** `best <k> <y>` · `top <k> companies/apps/sites` · `<leader>
alternatives` · `<leader> vs <leader2>` · „najlepszy <k> <y>” · „ranking <k>” · „<k> opinie”
· „<k> <city>” · „<k> cennik” · „ile kosztuje <k>” · `<k> pricing`.

**What the site must contain:** `what to include on a <k> website` · `<k> website must have`
· `<k> landing page examples` · `<k> homepage best practices` · „co powinna zawierać strona
<k>” · „strona <k> wzór” · `site:reddit.com <k> what do you look for` · `<k> checklist before
choosing`.

**Voice of the customer:** `<k> complaints` · `<leader> reviews 1 star` · „<leader> negatywne
opinie” · `site:reddit.com "<leader>" problem` · `<k> red flags` · `<k> mistakes to avoid` ·
„na co uważać wybierając <k>”.

**Rules and standards:** „<k> przepisy” · „<k> wymogi prawne strona internetowa” ·
„<k> obowiązki informacyjne” · `<k> regulations EU` · `<k> advertising rules` ·
`<k> certification required` · site:gov.pl / site:uokik.gov.pl / site:eur-lex.europa.eu /
site:isap.sejm.gov.pl / the sector regulator (KNF, URPL, GIS, UODO, UKE, PIP…).

**Trends and pulse:** `<k> trends <y>` · `<k> news` (past 6 months) · `<k> raises` / „pozyskał
finansowanie” · `<k> launches` · „<k> nowe przepisy <y>” · Product Hunt / Hacker News / Google
Trends for the keyword (12 months, right country, rising queries).

**Evidence for design and conversion:** `Baymard <k/page-type>` · `NN/g <topic>` · `Google
Think with Google <k>` · „badanie <k> konsumenci Polska” · `<k> conversion rate benchmark`
(treat benchmarks as ranges, label the source).

**Tech and stack of leaders:** BuiltWith / Wappalyzer / view-source; `<leader> API`,
`<leader> integrations` pages; job posts reveal the stack; `site-census.mjs`.

## 5. Source hierarchy and credibility checks

| Tier | Sources | Use |
|---|---|---|
| **A — primary** | law texts (Dziennik Ustaw, EUR-Lex), regulators and ministries, standards bodies (W3C, ISO), official statistics (GUS, Eurostat), the leader's own pages/pricing/changelog/terms, platform documentation (Google, Apple, Stripe, Shopify), court rulings | facts, rules, prices, features |
| **B — established secondary** | peer-reviewed or institute research (Baymard, NN/g), industry bodies and associations, reputable trade and business press, audited market reports, official app-store and marketplace data | trends, norms, benchmarks |
| **C — signal** | reviews, forums, Reddit, Facebook groups, YouTube/TikTok comments, Q&A sites, social posts | needs, objections, vocabulary — **never facts** |
| **D — lead only** | vendor blogs selling the solution, SEO listicles, affiliate "best of", AI summaries, anonymous stats pages, undated posts | find primary sources, then discard |

Credibility checklist (3 of 5 must pass for tier B/D claims): named author with a track
record · date within the freshness window · method or sample stated · no obvious interest
in the conclusion (a vendor measuring its own category) · corroborated by another source.

## 6. Triangulation and conflicting sources

- A fact needs a primary source or two independent ones. "Independent" means they don't cite
  each other — three articles quoting one press release are one source.
- **When sources disagree** (this happens with fresh law: an EU directive applies on a date
  but the national act is delayed or withdrawn; a platform announces a change and rolls it
  back): prefer the primary and the most recent; write the conflict down explicitly
  ("UE: od 19.06.2026; polska ustawa wdrażająca: projekt wycofany, stan do weryfikacji
  [data, źródła]"); mark `Sprzeczne`; tell the builder to make the safe choice (implement
  the feature if it is cheap and beneficial anyway) and tell the owner to confirm with a
  lawyer.
- **Numbers**: report ranges and their source; never average sources of different method;
  never invent a statistic, traffic figure, conversion uplift or market size; label
  estimates „szacunek” with the method.
- **Recency traps**: search results are biased to old, SEO-strong pages; always add the year,
  use date filters, and check the page's own "updated" stamp or the Wayback Machine.

## 7. Extracting "what must be on this site"

Run seven lenses over the evidence; every ledger row records which lenses support it.

1. **SERP lens** — the page types that rank for the category's head queries (guides,
   comparisons, calculators, category pages) are the content the site needs to compete.
2. **Leader lens** — what ≥ 60–70 % of leaders show (nav items, sections, proof, tools,
   policies): *category standard*. Use the site census for the sitemap/page-type counts.
3. **Rules lens** — what the law, regulator or platform requires (`conditional-requirements.md`
   plus the sector rules found in step 7).
4. **Question lens** — "people also ask", forum and review questions, support pages:
   each recurring question is a FAQ item, guide or comparison page.
5. **Complaint lens** — what customers hate in the category: each repeated complaint is a
   differentiator if the site solves it visibly (price shown, real availability, response
   time, guarantee in writing).
6. **Job lens (JTBD)** — "when I… I want to… so I can…" for the visitor and the buyer; the
   site must let them finish that job faster than any alternative, including the
   alternatives that are not websites (phone call, WhatsApp, spreadsheet, marketplace).
7. **Evidence lens** — what conversion research supports for this page type (Baymard,
   NN/g, Google): checkout friction, trust, form length, search, mobile.

Classify each row: **MUSI** (standard + law, missing = loss of trust or legal risk) ·
**POWINNO** (supported by ≥ 2 lenses or many leaders) · **MOŻE** (differentiator or trend,
needs the owner's decision). Only MOŻE items go to the idea board; MUSI and POWINNO go into
"W pakiecie".

## 8. Novel, niche or leader-less topics

When no clear leaders exist:
1. **Name the substitutes** people use today (spreadsheet, WhatsApp group, phone call,
   marketplace listing, a competitor from a neighbouring market) — they are the real
   competition.
2. **Borrow from three analogues**: the nearest category with leaders (e.g. "klub
   strzelecki" → gym + shooting range + sports club), a foreign market where it is mature,
   an adjacent category with the same buyer. Keep a table: what transfers, what doesn't.
3. **Go where the audience is**: subreddits, Discord/Telegram/Facebook groups, forums,
   marketplaces' Q&A; note their words, fears and price expectations.
4. **First-principles job map**: who decides, who pays, who uses; what they must believe to
   act; what proof they need; what stops them. The page order follows the belief order.
5. **Expert shortcut**: ask the owner 5 questions only they can answer (what customers ask
   on the phone, what they refuse to buy, what went wrong last time, what they are proud of,
   what they never want on the site).
6. **Plan the learning**: ship the smallest site that can measure the key behaviour; list
   the 3 hypotheses to test after launch and the data that decides them.

## 9. Local, national and global research

- **Local service**: Google Maps results and reviews in the city (the *map pack* is the
  competition), local directories, Facebook groups of the town, municipal rules (permits,
  zones), seasonality; per-town landing pages only where they add genuine information.
- **Poland/EU**: UOKiK (consumer law), UODO (data protection), gov.pl and ISAP/Dziennik
  Ustaw, EUR-Lex, GUS, KNF/URPL/GIS/UKE for regulated sectors; Allegro, Ceneo, OLX, Booksy,
  Znany Lekarz, Otodom, Pracuj.pl as marketplaces that define expectations; BLIK, P24, PayU,
  Tpay, InPost, Allegro Smart as table stakes; Gemius/Mediapanel, IAB Polska,
  Izba Gospodarki Elektronicznej for audience data; Google Trends PL.
- **Global/English**: G2, Capterra, Product Hunt, Hacker News, Reddit, Trustpilot,
  Similarweb, Ahrefs/Semrush/DataForSEO (when available), Statista (check primary behind it),
  Mobbin (app flows), Awwwards/Godly/Land-book (design), Wayback Machine (history),
  BuiltWith/Wappalyzer (stack).
- **Cross-border**: VAT OSS, local consumer law of each target country, languages with
  hreflang, local payment methods, shipping, returns.

## 10. Tools and the census script

`node scripts/site-census.mjs <url> [<url> …] --out census.json` fetches only public pages
(home, `robots.txt`, `sitemap.xml` files; ≤ 30 requests per site, polite delay) and returns
for each site:
- **stack**: CMS/shop platform (Shopify, WooCommerce, PrestaShop, Shoper, IdoSell, Magento,
  BigCommerce, Wix, Squarespace, Webflow, WordPress, Next.js…), payment, shipping, consent,
  chat, review, analytics and marketing scripts seen on the page;
- **metadata**: title, description, language, `hreflang` count, Open Graph, JSON-LD
  `@type`s, `llms.txt`, AI-crawler rules in `robots.txt`;
- **sitemap census**: number of URLs, share by first path segment, share by page type
  (blog/guide, product, category, city/location, pricing, comparison/alternatives, case
  study, FAQ, docs, legal), and **content freshness** (share of URLs updated in the last 90
  days).
Use it in step 4 to turn "this competitor has a lot of content" into "412 guides, 38 city
pages, 9 comparison pages, 61 % updated this quarter, WooCommerce + Przelewy24 + InPost".
Browser, Firecrawl/Exa MCP and Playwright (`mcp-toolkit.md`) remain the way to see layouts
and interactions; the census is the cheap quantitative layer.

## 11. Outputs: must-have ledger and research log

**Must-have ledger** (goes to SITE-BRIEF §4 and §0):

```markdown
| # | Element / funkcja / treść | Klasa (MUSI / POWINNO / MOŻE) | Dowód (soczewki: SERP · liderzy · prawo · pytania · skargi · JTBD · badania) | Pewność | Źródła (nr) |
|---|---|---|---|---|---|
| 1 | Cena „od” przy każdej usłudze | MUSI | liderzy 8/10 · skargi „brak cen” w 14 opiniach · pytania „ile kosztuje” | Potwierdzone | 3, 7, 12 |
```

**Research log** (goes to SITE-BRIEF §16 as sources, plus the working file):

```markdown
| # | Data zobaczenia | Zapytanie / URL | Co wzięto | Warstwa (A/B/C/D) | Pewność |
```
Record queries that returned nothing useful too — the next session shouldn't repeat them.

## 12. Quick mode: "co musi być na stronie o X?" in 15 minutes

When the user only asks what a site about X should contain (no brief wanted):
1. Classify (§2) in two lines.
2. Run steps 1–3 and 7 of the loop (vocabulary, SERP census, leaders, rules) and one
   teardown of the best leader.
3. Answer in one message: **Musi być** (≤ 12 items, each with a one-line reason and
   source), **Powinno być** (≤ 8), **Wyróżniki** (≤ 5), **Prawo i zgodność** (with dates and
   confidence), **Czego unikać**, **3 pytania do Ciebie**, and the offer: „Mam rozwinąć to
   w pełny radar i brief dla website-maker?”
Say how deep the research was and what was not checked.

## 13. Anti-patterns

- Copying the leader's page order because it is the leader's — check it against complaints.
- Treating a listicle or an AI answer as a source; quoting a vendor's survey of its own
  category as market fact.
- Missing the law: an old rule that changed, a new rule not yet in force, a regulated sector
  treated like retail.
- Trend-chasing: adding a chatbot, 3D or a quiz because it is "trending", without a buyer
  question it answers.
- Generic output ("popraw UX", "dodaj opinie") instead of the specific element with its
  evidence.
- Ignoring the non-website competition (the phone, WhatsApp, a marketplace listing).
- Stale research reused across projects; every project re-dates its sources.
- Inventing numbers to fill a table. An empty cell with "brak danych" is a good cell.

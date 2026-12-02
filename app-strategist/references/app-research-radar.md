# App market radar: from an idea to what wins in the category right now

The radar turns "aplikacja do planowania dnia głosem" or "bot, który kopiuje transakcje" into
evidence: what the category is, who leads it, how the leaders' flows actually work, what users
complain about, what moved in the last months, which rules apply, and where the gaps are.
Everything the strategist proposes later must trace back to this output or to the user's own
data. The general method, source grades and confidence labels are those of
`website-strategist/references/research-playbook.md`; this file adapts the loop for apps.

## Contents
1. Decode the idea (5 minutes)
2. Vocabulary and demand
3. Leaders, risers and substitutes
4. Where to look, by app type
5. Flow teardowns (the heart of the app radar)
6. Voice of the customer
7. Pricing and business-model teardown
8. The pulse: news, platform and regulation changes
9. Technology signals
10. Synthesis: ledger, differentiators, gaps
11. Evidence rules and time budget
12. Output block

---

## 1. Decode the idea (5 minutes, before any search)

- **Teza produktu**: „<Aplikacja> pomaga <komu> <zrobić co> bez <bólu>, inaczej niż <alternatywa>.”
- **Job to be done**: "Kiedy <sytuacja>, chcę <motywacja>, żeby <rezultat>."
- **Category and sub-category** in the market's words and in English ("planer dnia z AI" →
  *AI daily planner, time blocking, auto-scheduling*; "kopiowanie transakcji" → *copy trading,
  mirror trading, trade replication*).
- **Who decides / pays / uses** (often three different people: employee, manager, company).
- **Substitutes** — the real competition: spreadsheet, notes app, WhatsApp group, a human
  assistant, a competitor's free tier, doing nothing.
- **Platform hypothesis** and **archetype** (`app-archetypes.md`); **YMYL/regulated flags**.
- **Category type** — new (explain the problem + demo) · crowded (prove the difference) ·
  prosumer/developer (docs and trust) · B2B workflow (integration and security) · consumer habit
  (retention loop) · regulated (compliance first) · utility (speed and price).

## 2. Vocabulary and demand

Four rings in both languages: **category** (what the thing is called), **problem** ("jak
przestać zapominać", "slow invoices"), **solution/feature** ("voice to tasks", "auto-reschedule"),
**comparison** ("X alternative", "X vs Y", "best X app 2026", „opinie”, „cennik”). Sources:
store search suggestions and category names, Google autocomplete / "people also ask" / Trends
(12 months, right country), Reddit/forum titles, YouTube titles, G2/Capterra categories,
GitHub topics for developer tools. Direction (↑ ↓ →) is enough without a keyword tool; with
DataForSEO/Ahrefs/Semrush add volume. The output table: keyword → intent → where it will matter
(store listing title/subtitle/keywords, landing page, in-app copy).

## 3. Leaders, risers and substitutes

Run, in both languages and restricted to the last 12 months where possible:
`best <k> app 2026`, `<k> alternatives`, `<leader> vs`, „najlepsza aplikacja do <k>”, „ranking”,
`<k> open source`, `<k> self-hosted`.

- **Leaders**: store top charts for the category (App Store / Google Play), G2/Capterra grid
  leaders, GitHub stars for developer tools, Chrome Web Store/Slack/Shopify app directories,
  Trustpilot, the number and recency of reviews.
- **Fast risers**: Product Hunt top launches of the year in the category, funding news
  ("raises", „pozyskał”), new entries climbing charts, accounts growing on X/YouTube/TikTok,
  Hacker News "Show HN".
- **Design/flow benchmarks**: Mobbin (flows), Page Flows, SaaS-specific galleries, Dribbble is
  *not* evidence of a working flow.
- **Substitutes**: what people actually use now (they will be named in reviews and forums).

Choose 5–10: 3–5 leaders, 2–3 risers, 1–2 flow benchmarks, plus the main substitute; say why
each is on the list. Open-source alternatives and "build it yourself" posts count — they define
the price ceiling.

## 4. Where to look, by app type

| App type | Primary places |
|---|---|
| Consumer mobile | App Store / Google Play (listing, screenshots, "What's new", reviews, in-app purchases list, privacy labels / data safety), Mobbin, Reddit, TikTok/YouTube reviews |
| B2B SaaS | product site (pricing, security, integrations, changelog, status), G2/Capterra, LinkedIn jobs (roles reveal strategy and stack), docs |
| Developer tools / APIs | docs, GitHub (stars, issues, release cadence), Hacker News, npm/PyPI downloads, pricing/limits page |
| Browser extensions | Chrome Web Store/Firefox Add-ons (users, reviews, permissions), site, privacy policy |
| Bots and chat apps | Telegram/Discord bot directories, top.gg, Slack App Directory, community servers |
| Desktop | vendor site, downloads page, release notes, Reddit, Product Hunt |
| AI apps | product pages (limits, credits, data policy), model-provider terms, benchmarks *with method*, Reddit/X power-user threads |
| Internal tools | what the team uses now; vendor tools (Retool, Airtable, Notion, Zapier) as substitutes |

## 5. Flow teardowns (the heart of the app radar)

For each leader, **use the product** (sign up with a test account, free tier) or its public
demos/videos/Mobbin recordings, and write one card per app:

```markdown
### <Nazwa> — <URL / sklep> · sprawdzone <RRRR-MM-DD> · <lider / wschodzący / substytut>
- Obietnica w sklepie/na stronie (dosłownie + tłumaczenie): …
- Pierwsze uruchomienie: kroki do „aha” (liczba ekranów, pytania, pola, uprawnienia, rejestracja przed czy po wartości?): …
- Moment „aha” i czas do niego: …
- Pętla rdzeniowa (co użytkownik robi co dzień/tydzień i co go cofa): …
- Powiadomienia i e-maile (kiedy, o czym, jak zachęcają): …
- Cennik i paywall: plany, kotwice, trial/freemium, moment prośby o płatność, limity: …
- Ustawienia, import/eksport, integracje, konto, usuwanie danych: …
- Puste stany, błędy, tryb offline, ładowanie: …
- Zaufanie i prywatność (uprawnienia, polityka, certyfikaty — prawdziwe?): …
- Język designu (1 zdanie): …
- Najlepsze, co robią: … · Słaby punkt: …
```

Then the **feature matrix** (rows = features, flows, content, integrations, proof; columns = the
apps + the user's concept; cells ✓ / ✗ / częściowo; last column = share of leaders that have
it). Count the steps and the time to the aha moment for each leader: the fastest sets the bar.

## 6. Voice of the customer

1–3★ reviews of the leaders in the stores and on G2/Capterra, Reddit/forum threads, support
and community pages, GitHub issues, YouTube comments. Cluster complaints (price shock,
sync failures, battery, privacy, onboarding friction, missing integration, support silence,
subscription traps, ads) and unanswered requests ("I wish it could…"). The most repeated
complaint about a leader is the cheapest differentiator; the most repeated request is the
cheapest roadmap item. Keep verbatim quotes short, sourced and dated, for analysis only.

## 7. Pricing and business-model teardown

For each leader: model (free, freemium, trial, paid upfront, subscription, usage-based, seats,
marketplace commission, ads, B2B contract), plans and limits, anchors and discounts, annual vs
monthly, what is free forever, the paywall trigger, regional prices, refund/cancel path, and how
they handle store rules (in-app purchase vs web checkout). Note price changes in the last year.
Derive the **price frame** (what users accept) and the **value metric** (what the price scales
with: seats, projects, usage, outcomes). Estimates of revenue or users are labelled „szacunek”
with the method; never cite unsourced figures.

## 8. The pulse: news, platform and regulation changes

Look back 3–6 months (12 in slow categories):
- launches, pricing changes, acquisitions, shutdowns, outages and breaches in the category;
- **platform and store changes**: App Store / Google Play policy updates, new API requirements
  and deadlines (target SDK/API levels, privacy manifests, data-safety labels), review
  guideline changes, rules on external payments and linking out (US and EU rules differ and
  have moved repeatedly — verify the market you ship to), notification and background limits,
  browser extension manifest changes;
- **regulation**: GDPR/UODO decisions, EU AI Act obligations and dates, Digital Services Act
  and platform rules, Data Act, consumer-law updates (withdrawal, subscription cancellation),
  sector rules (health apps and medical-device software, payments and crypto: PSD2/MiCA, kids'
  data and age assurance, accessibility);
- **technology**: new on-device models, API pricing shifts, protocol changes that open or close
  a category.
Record each signal: **what, source, date, affected audience, how the app should use it**:
**Ride** · **Answer** (an objection created by the wave: "czy moje dane trafiają do AI?") ·
**Avoid**. Status: Sprawdzone · Rosnące · Moda · Gaśnie. A trend needs two independent sources
within the window or one primary source.

## 9. Technology signals

What the leaders run (job posts, engineering blogs, open-source repos, `site-census.mjs` on
their sites, store SDK lists via public privacy labels), what the audience's devices and
networks are (mobile-first markets, low-end Android, offline requirements), and what the
substitutes cost to integrate. This feeds `platform-choice.md`; don't pick a stack from fashion.

## 10. Synthesis: ledger, differentiators, gaps

- **Standard kategorii** — present in ≥ 60–70 % of leaders or expected by every user; missing it
  costs trust (e.g. account deletion, export, notifications settings, offline, privacy page,
  dark mode only if the category expects it).
- **Wyróżniki** — what the best 1–3 do and others don't.
- **Luki** — complaints, unanswered requests, forced conventions that frustrate: the biggest
  opportunities.
- **Pytania i obawy użytkowników** — privacy, cost, lock-in, data ownership, reliability → in-app
  copy, onboarding, FAQ, store listing.
- **Konwencje** — onboarding length, paywall timing, navigation pattern (tab bar, sidebar,
  command palette), terminology.
- **Must-have ledger**: rows MUSI / POWINNO / MOŻE, each with evidence lenses (leaders, store
  rules, law, reviews, JTBD, research) and confidence.

## 11. Evidence rules and time budget

- Every claim has a source and a date; the list becomes APP-BRIEF §19.
- Never invent traffic, downloads, ratings counts, revenue, retention or market-size figures.
- Quote competitors only to analyse; the product's copy and UI are original.
- Without web access: say so, use `app-archetypes.md` as the baseline, mark findings
  „do weryfikacji”, suggest research MCPs once.
- **Light radar** (default): 60–120 minutes of tool work, 5–8 apps, 15–25 sources, 2–3 full
  flow teardowns. **Deep radar** (user asks, large/competitive/regulated project): 3–4 hours,
  10–15 apps, 30+ sources, all flows with screenshots.

## 12. Output block (chat summary and APP-BRIEF §0, §2, §3)

```markdown
## Radar rynku — <kategoria> (<RRRR-MM-DD>, <lekki / głęboki>, <n> źródeł)
**Teza produktu:** …  **JTBD:** …  **Typ kategorii:** … → produkt musi najpierw: …
**Słowa kluczowe (top 10):** …
**Liderzy / wschodzący / substytuty:** <nazwa — dlaczego> × 5–10
**Przepływy liderów:** czas do „aha”: <min–max>, kroki: <min–max>, moment prośby o płatność: …
**Puls (3–6 mies.):** | sygnał | źródło, data | status | jak wykorzystać |
**Reguły sklepów i prawo:** | reguła | źródło, data | pewność | wpływ na produkt |
**Standard kategorii (musi być):** …
**Wyróżniki liderów:** …   **Luki do zajęcia:** …
**Obawy i pytania użytkowników:** …
```

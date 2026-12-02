# Changelog

## 3.2.0 — 2026-12-02

Goal: a reliable start for every task, money knowledge for every skill, and a path that respects what the owner wants for an existing site.

### 🚦 website-start (new) and PROJECT-STATE.md
- A dispatcher skill: one pass over the request, a ≤ 60-line `PROJECT-STATE.md` (kind, concerns, topic, selling and seller status, existing-site access, route A–J, depth,
  decision mode, decisions with their source, state, next step), at most one question, then the first skill of the route.
- `skill-routing.md` v2 (six identical copies): §0 intake and the state template, route J (sales and payments), the new path for existing sites, **§10 context budget**
  (read order, no cross-reading, summaries instead of documents, scripts for mechanical work).
- `tools/check-pack.mjs` now also reports the approximate token cost of each `SKILL.md` and warns above 6 500.

### 💳 payments-advisor (new)
- `decision-guide.md` (ten product questions, classes S1–S8, route matrix R1–R9, build vs ready-made vs payment link, the recommendation block), `no-company.md`
  (unregistered activity: 10 813,50 zł per quarter in 2026, 60-month condition, 7 days to register after exceeding; who accepts payments: Shoper Płatności × Autopay in
  unregistered mode with transfers and BLIK, Tpay no, Stripe Poland not confirmed, merchant-of-record and support platforms to verify; **HotPay unverified**; Shopee closed in
  Poland in January 2023), `payment-methods-pl.md`, `platforms-ready-made.md`, `integration-recipes.md` (shared with the maker), `legal-tax-quick.md`, `app-monetization.md`.
- `scripts/webhook-sim.mjs` (selftest): signed, badly signed, tampered and replayed webhook requests against a local receiver; built-in vulnerable and hardened receivers.
- All vendor facts are dated and graded; fees are orientation only.
- Strategists call it in their commerce and monetisation step; the maker builds gateways from its recipes; design draws the flow with `payment-ux.md`.

### 🧭 website-strategist and app-strategist
- **Mode D** (site profile, no competitor research) and **Mode E** (additions from competitors, scoped to what the site does, for the chosen direction).
- The commerce decision starts with a product analysis and the seller's status; app-strategist calls the advisor for monetisation.

### 🎨 website-design
- **Existing site, look only: one question first** (full path or demos only). Demos-only: site profile, extra-careful demos that also show the main functional screen, a
  second question after the pick, **light enrichment** rules, additions listed as "dodane przez AI".
- `icons-guide.md` (sets with licences, when icons help and when they are slop, size, stroke, accessibility, sprite, custom sets), `scripts/icon-kit.mjs` (`fetch`, `info`, `check`,
  selftest), `payment-ux.md`, `showcase-recipes.md` (CSS phone and browser frames, an auto-scrolling screenshot using container query units; rendered and checked in Chrome).

### 🏗️ website-maker
- Reads `PROJECT-STATE.md` first; `integration-recipes.md` and `webhook-sim.mjs` (identical copies); the money questions follow the advisor's block.

## 3.1.0 — 2026-12-02

Goal of this release: make the three website skills hand work to each other reliably in every situation (new site, existing site, look only,
features only), let the AI choose when the user prefers, and bring the design skill up to the level of its siblings.

### 🧩 Routing between the skills (all three website skills)
- **`references/skill-routing.md`** (identical copy in strategist, maker and design): the set in one table, how to decide the route, routes A–I,
  hand-off files with validity checks and fallbacks, the **"AI wybiera / wybieram sam"** convention, what to do when a skill is not installed,
  precedence rules (latest user instruction > brief decisions > design system > existing-site contract > current code), stop points, recovery table.
- A **look-only request on an existing site** now goes to **website-design alone** (no strategist, no maker). Features and fixes go to the maker in a new
  **existing-site mode** (change list with sizes, slices, regression of untouched flows). New sites keep strategist → maker → design.
- **`references/existing-site-intake.md`** (shared by design and maker): access level (URL / source / CMS / export), stack detection, inventory, the
  "must not break" contract, platform adapters (static, frameworks, Tailwind, WordPress, WooCommerce, Shopify, PrestaShop, Shoper/IdoSell, Webflow, Wix),
  backups, a 10-minute quick check, the `EXISTING-SITE-MAP.md` template.

### 🧭 website-strategist
- **`references/feature-harvest.md`**: four research fields (the product itself, leaders, adjacent and international sites, best-in-class sites from other industries),
  feature and design cards, a five-question **transfer test**, starter prompts by archetype.
- **Idea board v2** (`idea-board.md`): twelve lenses (adds product information and look and motion), cards with **"Widziane na"**, a design-ideas table tied to style
  families, directions with a visual direction, **decision mode** and the rules by which the AI picks (★ with reasons). The AI's picks are the default; the owner
  overrides them; the brief records the source of each decision.
- **`assets/idea-board.html`**: the designed, clickable board (★ picks pre-selected, TAK/MOŻE/NIE, direction choice, copy-the-answer button).
- SITE-BRIEF handoff: `Tryb decyzji`, **Źródło** column, §6.6 accepted look ideas as seeds for the demos, product facts in §9. The strategist no longer starts for a
  look-only request.

### 🏗️ website-maker
- **The 1–4 scale** (`tiers.md` §0): two meters per option (**Zaawansowanie** and **Gotowość biznesowa**: *people phone you → collects enquiries → takes money →
  serves the customer end to end*), a capability matrix, effort S–XL, a ★ recommendation and how to choose it; a chat block and **`assets/options-scale.html`**.
- **Existing-site mode**, a design phase that asks for **four demos × three sets**, and four **fallback demos** with a minimal three-set mechanism when
  website-design is missing; `build-plan.md` §6 for change lists.

### 🎨 website-design
- **Four demos × three colour+font sets** (twelve looks) from **eight style families**; the owner picks demo + set, mixes, or says "AI wybiera" (explicit selection rules).
- **Direction preview** labelling for existing sites ("to nie jest ostateczny projekt") and a promise kept after the choice: the final site is better than the demo and a
  **parity checklist** proves nothing that worked has stopped working.
- New references: `design-principles-2026.md` (rulebook with measurable defaults and taste tests), `style-playbooks.md` (8 playbooks + how to choose the four),
  `site-patterns.md` (patterns from the best sites, blueprints per site type), `demo-sets.md` (24 checked sets), `demo-workflow.md` rewritten.
- **`scripts/demo-kit.mjs`** (13-check self-test): `build` a starter demo with three sets, `check` demos (placeholders, per-set contrast, fonts, reduced motion, focus, labels),
  `gallery`, `sets --fonts` (verifies the Google Fonts URLs and `latin-ext` online), `contrast`. Assets: `demo-template.html`, `demo-sets.json`, a new `demo-gallery.html`.
- Tested in a real browser: all eight families at 1440 px, set switching through the gallery, 360 px layouts without horizontal scroll, menu toggle.

### 🔧 Pack
- **`tools/check-pack.mjs`**: validates every SKILL.md front matter (description ≤ 1024 characters, YAML-safe), checks that referenced files exist, that shared files are
  identical across skills, and runs every script self-test.
- README (EN and PL), folder READMEs and this changelog updated.

## 3.0.0 — 2026-12-01

Six skills instead of four. The goal of this release: make each skill able to handle any topic,
decide the shop question, test whether a shop can be cheated, and cover applications with the same
rigour as websites. Every new script ships with a self-test (all pass).

### 🛡️ website-security-checker — logic lab
- **Phase 3b "Logic lab: can the site or the shop be cheated?"** with `references/logic-lab.md`:
  17 money and permission invariants (M1–M17), the **value zoo** (negative, zero, fractional, overflow,
  `"1abc"`, `NaN`, arrays, objects, Unicode digits, injected fields, duplicate keys), attack families
  C cart · D discounts · P checkout and payment · S stock · A accounts and plans · O order lifecycle ·
  T time, locale and rounding, a console helper for browser-side tampering, severity guide and fix
  patterns (one server pricing function, strict schemas, DB constraints, freeze at payment, state
  tables, atomic redemption, idempotency, regression tests).
- **`scripts/logic-probe.mjs`**: baseline + zoo + injected fields + duplicate JSON keys + negative-offset
  cart lines + content-type switch + parallel race, judged by the total in the response. Local/private
  hosts only unless `--allow-remote --i-own-this`; request cap, delay, redacted headers. `--demo` runs a
  built-in vulnerable and a hardened shop (6/6 checks), `--init`, `--dry-run`.
- Triage T10 extended; report section 6b (invariant sheet and cases per family); pointers from the
  frontend and e-commerce references.

### 🧪 app-security-checker — new skill
- Logic-first method: **model → triage → connections → responses → debug surface → logic → platforms → code
  → production mode → report**. `references/`: `app-model` (actors, assets, trust boundaries, invariants,
  state machines, abuse cases), `fast-triage` (A1–A20), `connection-audit` (7 kinds of connections, OWASP API
  Top 10 2023 mapping), `response-hygiene` (over-fetching, other people's data, oracles, errors,
  server-driven state, tokens and URLs), `debug-surface` (servers, runtimes and debugger ports, browser,
  Electron/Tauri, mobile, logs, hidden features, artefacts), `app-logic-attacks` (tenants, roles, mass
  assignment, limits, workflows, flows at scale, files, search, jobs, races, AI, admin tooling),
  `platform-playbooks` (14 playbooks incl. local servers reachable by any website, bots, MCP servers, BaaS),
  `report-template`, `mcp-toolkit`; shared copies of `logic-lab`, `checks`, `code-review`, `business-flows`.
- **Scripts**: `har-audit.mjs` (offline HAR analyser: secrets, hashes, JWTs, tokens in URLs, third-party
  auth leaks, client-owned fields, other people's e-mails, fields not used by the UI, shadow endpoints vs
  OpenAPI, two-session comparison; 12 self-test checks), `debug-probe.mjs` (leftover diagnostics, `.env` and
  `.git`, source maps, verbose errors, CORS, GraphQL introspection, debugger ports, LAN exposure; soft-404
  filtering; 11 self-test checks), plus `logic-probe.mjs`, `map-routes.mjs`, `endpoint-matrix.mjs`.

### 🧭 website-strategist — any topic, and the shop
- **`research-playbook.md`**: classification (archetype, YMYL/regulated, maturity), a 12-step time-boxed
  loop, query toolbox in Polish and English, source classes A–D, confidence labels, triangulation and how
  to write down conflicting sources, seven lenses for the must-have ledger, leader-less topics, local,
  national and global notes, quick mode (15 minutes).
- **`topic-archetypes.md`**: 34 archetypes beyond the 15 niches (health, law, finance, insurance, SaaS,
  developer tools, AI, apps, courses, schools, clubs, public offices, events, travel, rentals, funeral,
  media, creators, games, directories, jobs, launches, crypto and trading, bots, marketplaces…) with
  must-haves, legal hooks to verify and traps.
- **`shop-platforms.md`** (which shop): six commerce models, an 11-rule decision tree, platform notes for
  Poland/EU, TCO, lock-in and exit, vendor checklist (BLIK, InPost, KSeF, Omnibus, GPSR, EAA, withdrawal
  function), owner questions, the "Decyzja o sprzedaży" block.
- **`shop-connect-site.md`** (how to connect): architectures A–G, wiring recipes, integration map, one
  experience (look, navigation, login, cart), cookies, consent and analytics across domains, SEO, checkout
  legal wiring, a 12-step end-to-end wiring test, failure paths, handoff.
- **`scripts/site-census.mjs`**: stack, shop platform, payments, shipping, consent, chat, reviews,
  analytics, schema types, `llms.txt`, AI-crawler rules, sitemap page types and freshness (11 self-test
  checks; also run against a real public site).
- Mode C (quick answer); B2b commerce decision; SITE-BRIEF gains the must-have ledger and **§10b sales and
  shop wiring**; interview round 6; new conditional rules (digital content, cross-domain consent, KSeF,
  withdrawal function, YMYL, crypto, marketplaces, public sector, clubs); verified legal notes (KSeF
  dates, the EU withdrawal function and the unclear Polish status, checked June 2026 sources).
- `scripts/brief-lint.mjs` gate (shared with app-strategist).

### 📱 app-strategist — new skill
- App idea → `APP-BRIEF.md`: `app-research-radar` (flow teardowns, store and review mining, pricing,
  pulse of store, platform and regulation changes), `app-archetypes` (24, incl. trading bots and
  local-first), `product-definition` (JTBD, core loop, aha, activation, MoSCoW/RICE cut line, retention
  without dark patterns, notifications and permissions, monetization, metric tree), `platform-choice`
  (decision matrix, stacks, BaaS vs custom, auth, payments and store rules to verify, AI, offline, hosting,
  TCO), `architecture-brief` (domain, roles matrix, state machines, API contract, tenancy, jobs,
  observability, **invariants for security**), `app-brief-format` (20 sections, slice plan, QA plan, build
  prompt), `launch-and-growth`, `discovery-interview`, `audit-method`, `mcp-toolkit`.
- **`scripts/brief-lint.mjs`**: blocks briefs with missing sections, placeholders, fewer than 15
  invariants, a thin roles matrix, fewer than 3 slices, undated sources or no rejected-ideas list; 7
  self-test checks.

### 🏗️ website-maker
- `references/shop-build.md` (what to build or configure per architecture, custom shop data model and
  server logic, Polish payments, shipping and invoices, order state machine, slices, money-logic checklist)
  and `references/app-build.md` (web app from an APP-BRIEF: model first, authorisation layer, slices, API
  discipline, invariant tests, security gates).
- `secure-defaults.md`: one server pricing function, integer minor units, bounded integer quantities,
  discount caps, freeze at payment, DB constraints, state machines, server-owned time and plan; self-check
  items 11–12. Launch checklist for shops and apps. SKILL.md wires the strategist's §10b and APP-BRIEF.

### 🎨 website-design
- `references/shop-ux.md` (listing, product page, cart, checkout, payments and trust for Poland/EU, mobile,
  emails, merchandising, dark patterns to refuse, platform limits, QA) and `references/app-ui.md`
  (navigation, density, tables, forms, every state, feedback and undo, onboarding, settings and billing,
  command palette, dark mode, accessibility, i18n, performance, desktop and mobile, security-aware UI).

### Housekeeping
- Root READMEs (EN, PL) and folder READMEs updated; every `description` kept at or under 1024 characters;
  the Polish folder READMEs and English `SKILL.md` files keep their roles.

## 2.0.0 — 2026-11-26

Everything in this release comes from the side-by-side test in `bez skilli/` and
`z skillami/` (same prompt, built without and with the skills, both audited).

### 🧭 website-strategist
- **Category radar** (`references/trend-radar.md`): decode the idea into a thesis and a
  category type, a keyword map in four rings (local language + English), leaders, fast
  risers and design benchmarks, a news pulse of the last 3–6 months with dated sources
  and ride / answer / avoid decisions, teardown cards of competitors' real pages, a
  feature matrix and 1–3★ reviews, then category standard, differentiators, gaps and
  audience questions.
- **Idea board and directions** (`references/idea-board.md`): ten lenses, idea cards
  typed Standard / Wave / Differentiator / Bold, 2–3 strategic directions plus product
  directions, an acceptance round where the user says TAK / NIE / MOŻE.
- **SITE-BRIEF v2**: thesis and keywords, radar, decisions (accepted / later /
  rejected), chosen direction, signature moment candidate, content plan from audience
  questions, dated sources; an explicit division of work between the four skills.

### 🏗️ website-maker
- **Build plan in vertical slices** (`references/build-plan.md`): the first slice is
  visible and usable, API contract and data model before code, definition of done per
  slice, `SITE-PLAN.md` with a "Następny krok" line. Reason: the build without skills
  finished the backend and ran out of usage before any UI existed.
- **Secure defaults** (`references/secure-defaults.md`) from the 51 findings of both
  audits: fail-closed configuration, repository hygiene, input and boolean parsing,
  sessions and 2FA, least privilege, atomic handling of limited things, abuse of
  legitimate features, proxies, service workers, self-hosted fonts, and a 10-step
  self-check before handoff.
- Decisions from the brief are binding; rejected ideas are never re-proposed.

### 🎨 website-design
- **Motion system** (`references/motion-system.md`): how top front-end engineers and
  studios work, motion personality, tokens and choreography, one signature moment per
  site, modern CSS with code (`@starting-style`, height to auto, scroll-driven
  animations, View Transitions, clip-path, `@property`, SVG drawing, respectful
  marquee), JS techniques (FLIP, accessible split text, magnetic CTA, product UI loop),
  an idea bank for 10 site types, library guidance, performance and accessibility gates.
- **Craft pass** (`references/craft-pass.md`): 40 checks before anything is shown.
- Each demo now has its own motion personality and signature moment; the migration
  adds a motion layer and a craft pass; motion extras added to the shared token
  contract.

### 🛡️ website-security-checker
- **Fast triage** (`references/fast-triage.md`): 20 failures that sink AI-built sites,
  run right after the inventory; Critical/High hits go to the user immediately.
- **Working method**: the report exists from minute one with a "Stan audytu" block, so
  an interrupted session resumes; evidence status per finding; reproducible scenario
  scripts; no silent sampling.
- **Phase 8b**: production configuration (complete / key missing / behind a proxy),
  a second pass with fresh eyes (it found 7 extra issues in the test), coverage gate.
- **Check catalogue** §19–21: production config, proxies and repo hygiene; framework
  pitfalls 2025–2026 (Next.js middleware bypass, React Server Components RCE, Supabase
  RLS in AI-generated apps, npm supply chain); robustness and abuse of legitimate
  features. More on 2FA replay, lockout DoS, owner recovery, least privilege.
- **Scripts**:
  - `map-routes.mjs` resolves router mounts and full prefix chains
    (`app.use('/api/admin', auth, adminRoutes(deps))`), named/namespace imports,
    several factories per file, nested routers, Hono and Fastify prefixes, Express 5
    wildcards and array paths, frontend wrappers (`api.post('/x')`, `api('POST', '/x')`,
    `postJson('/x')`), navigations, forms in JS templates, router-level auth middleware,
    Server Actions; flags password forms without `method="post"`. On the test project:
    6/6 routers resolved and 0 false "calls without route" (v1: 0 and 3).
  - `endpoint-matrix.mjs` never sends role credentials to another origin, skips GET
    routes that look state-changing, retries once on 429, also tests `Origin: null`.
  - `passive-scan.mjs` handles local targets without false HTTPS alarms, finds
    password forms sent by GET, new secret formats (Supabase `sb_secret_`, Stripe
    `whsec_`, Resend, npm, Hugging Face, Groq, Discord/Slack webhooks) and more exposed
    files (`.env` backups, `.npmrc`, `sftp.json`, SQLite files, directory listings).

### Repository
- New English `README.md` with the test results, 15 reasons, the workflow diagram and
  the security logic; full Polish `README.pl.md`; banner, social preview and
  comparison images in `assets/`; `LICENSE` (MIT); `.gitignore` for test data.

## 1.0.0 — 2026-11-24

First public version: four cooperating skills (strategist, maker, design, security
checker) with references, three security scripts, the demo gallery and the design
consistency audit.

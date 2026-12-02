<p align="center">
  <a href="https://www.youtube.com/watch?v=mE5L9HQcvWk">
    <img src="assets/banner.jpg" alt="Do AI skills actually make sense? The same website built with and without skills" width="100%">
  </a>
</p>

<h1 align="center">Website Skills for Claude</h1>

<p align="center">
  <strong>8 cooperating Claude Code skills that take a website, a shop or an app from a one-line idea to a researched, designed, built and security-audited launch.</strong>
  <br>
  Website: Strategist → Maker → Design → Security Checker. App: App Strategist → Maker → Design → App Security Checker. Instructions in English, conversation and output in your language (tuned for Polish and the EU market).
</p>

<p align="center">
  <a href="README.pl.md">Polski</a>
  ·
  <a href="#the-test-same-prompt-with-and-without-skills">The test</a>
  ·
  <a href="#15-reasons-skills-beat-a-bare-prompt">15 reasons</a>
  ·
  <a href="#how-the-six-skills-work-together">How they work together</a>
  ·
  <a href="#whats-new-in-30">What's new in 3.0</a>
  ·
  <a href="#how-the-security-checker-thinks">Security logic</a>
  ·
  <a href="#install">Install</a>
  ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <img alt="8 skills" src="https://img.shields.io/badge/skills-8-ffe600?style=flat-square&labelColor=0b0716">
  <img alt="Claude Code and Claude.ai" src="https://img.shields.io/badge/Claude%20Code%20%C2%B7%20Claude.ai-Agent%20Skills-8b5cf6?style=flat-square&labelColor=0b0716">
  <img alt="Node 18+ scripts, zero dependencies" src="https://img.shields.io/badge/scripts-Node%2018%2B%20%C2%B7%200%20deps-8b5cf6?style=flat-square&labelColor=0b0716">
  <img alt="OWASP Top 10 2025" src="https://img.shields.io/badge/security-OWASP%20Top%2010%3A2025-8b5cf6?style=flat-square&labelColor=0b0716">
  <a href="https://www.youtube.com/watch?v=mE5L9HQcvWk"><img alt="Watch the test on YouTube" src="https://img.shields.io/badge/watch%20the%20test-YouTube-ff0033?style=flat-square&logo=youtube&logoColor=white&labelColor=0b0716"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-ffe600?style=flat-square&labelColor=0b0716"></a>
</p>

---

Most AI-built websites fail in the same places: nobody researched what the category
needs, the look is the default purple gradient, the build stops half-way when the
context or the usage runs out, and nobody checks whether a visitor can read someone
else's data or "pay" without paying. These skills turn those gaps into steps the
model **has to** go through — with stop points where **you** decide.

| | Skill | In one line |
|---|---|---|
| 🚦 | [**website-start**](website-start/) | the dispatcher: reads the request once, writes a short `PROJECT-STATE.md`, asks at most one question, starts the right skill; keeps token use low |
| 💳 | [**payments-advisor**](payments-advisor/) | how to sell and get paid: payment link, ready-made shop, own checkout, marketplace; **what is possible without a company**; Polish gateways and BLIK; safe webhooks; legal and tax map; app monetisation |
| 🧭 | [**website-strategist**](website-strategist/) | **any topic**: graded research, keyword map, leaders, news pulse, teardowns, a census of the leaders' stack, a **feature and design harvest** from the product, competitors and best-in-class sites → an idea board with **its own ★ picks (you can change them or let the AI choose)** → `SITE-BRIEF.md`; **which shop and how to connect it to the site** |
| 🏗️ | [**website-maker**](website-maker/) | four options on a visible **1–4 scale** (how advanced, how business-ready), a build plan in vertical slices that survives interruptions, secure defaults learned from real audits, and an **existing-site mode** for features and fixes |
| 🎨 | [**website-design**](website-design/) | **works alone for a look-only redesign of an existing site**; **4 demos × 3 colour+font sets** (12 looks) on your real content, 8 style playbooks, a rulebook of modern design principles, patterns from the best sites → the whole front redesigned consistently, nothing that worked lost |
| 🛡️ | [**website-security-checker**](website-security-checker/) | maps every page and connection, triages the 20 classic failures, tests every endpoint, reads the code, proves payments, **tries to cheat the shop** (logic lab), writes a long report |
| 📱 | [**app-strategist**](app-strategist/) | app idea → market radar with flow teardowns → MVP, roles, states, stack and store rules → `APP-BRIEF.md` with security invariants and a slice plan, checked by a brief gate |
| 🧪 | [**app-security-checker**](app-security-checker/) | models the app first (actors, trust boundaries, invariants), tests 7 kinds of connections, **what the server tells the client**, the **debug surface**, tenant and permission matrices, platform playbooks |

> The folder READMEs are in Polish. `SKILL.md` files (what the model reads) are in English.

## What's new in 3.2

- **`website-start`** (new): the dispatcher. Reads the request once, fills a short **`PROJECT-STATE.md`** (kind, concerns, topic, whether something is sold and the seller's status, existing-site access, route, depth, decision mode), asks at most one question and starts the right skill. Every later skill reads that file instead of re-deriving it. A context budget (read order, no cross-reading, scripts for mechanical work) keeps token use low; `tools/check-pack.mjs` reports the cost of each `SKILL.md`.
- **`payments-advisor`** (new): analyses the product and recommends how to sell and get paid (payment link, ready-made shop, own checkout, marketplace, merchant of record, support platform) with a second choice and a switch trigger; **what is possible without a company** (2026 unregistered-activity limit, which providers accept it; HotPay marked unverified); payment methods and operators for Poland; safe gateway integration (`integration-recipes.md`, shared with the maker) and `webhook-sim.mjs`; legal and tax map; app monetisation. The strategists call it, the maker builds from it, the designer draws the flow with `payment-ux.md`.
- **Existing site, look only → one question first:** full path (strategist checks the category and competitors) or **demos only** (a site profile, extra-careful demos that also show the main functional screen). After the pick: "check competitors for additions?" Yes → strategist Mode E; no → the final uses only what exists plus light enrichment, never new functions.
- **Design:** `icons-guide.md` and `icon-kit.mjs` (sprite from Iconify sets, scan for mixed libraries and emoji icons), `payment-ux.md`, `showcase-recipes.md` (phone and browser frames, an auto-scrolling screenshot).

## What's new in 3.1

- **Routing between skills** (`skill-routing.md`): a look-only request on an existing site goes to website-design **alone**; features go to the maker in existing-site mode; new sites go strategist → maker → design. Hand-off files have validity checks, fallbacks and a precedence order.
- **"AI wybiera" everywhere**: the strategist's idea board, the maker's option and the designer's demo + set can all be chosen by the AI with visible ★ picks and reasons, and changed by you.
- **Strategist:** feature and design harvest from the product and adjacent and best-in-class sites; ideas show "seen at"; `IDEA-BOARD.html`.
- **Maker:** the 1–4 scale (advanced / business-ready), `OPTIONS-SCALE.html`, existing-site mode, four fallback demos.
- **Design:** 4 demos × 3 sets, 8 style playbooks, design principles, site patterns, "direction preview" labelling, parity checklist, `demo-kit.mjs`.
- `tools/check-pack.mjs` validates the whole pack (front matter, links, identical shared files, script self-tests).

## What's new in 3.0

- **Logic lab in the security checker.** Not "can they get in?" but "can a customer talk the shop into
  a result it never meant to give?" — `-10` of a product, a 150 % coupon, an edited price, a cart changed
  after payment started, one code redeemed ten times at once. 17 money invariants, a value zoo, attack
  families C/D/P/S/A/O/T, and `logic-probe.mjs`, which tests an endpoint and flags every case where the
  total changed in the requester's favour. Self-test included (`--demo`: a vulnerable and a hardened
  shop, 6/6 checks).
- **A whole new skill for apps: `app-security-checker`.** It thinks in beliefs and invariants, covers
  seven kinds of connections (not just browser → API), audits **what the server says back**
  (over-fetching, other people's data, enumeration oracles, verbose errors, server-driven state,
  over-generous tokens and URLs), the **debug surface** (debugger ports, leftover routes, source maps,
  LAN exposure of local servers), tenant and permission matrices, and 14 platform playbooks (Electron/
  Tauri, local servers, mobile, bots, CLI/MCP, BaaS, LLM apps…). Scripts: `har-audit.mjs` (offline HAR
  analyser), `debug-probe.mjs`, `logic-probe.mjs`, with self-tests.
- **Strategist works on any topic.** A research playbook (classify, 12-step loop, graded sources,
  confidence labels, triangulation, leader-less niches), 34 more topic archetypes with legal hooks
  (health, law, finance, crypto and trading, courses, clubs, public offices, events, marketplaces…), and
  `site-census.mjs`, which reads a competitor's stack and sitemap in about 30 requests.
- **Shop: which one and how to connect it.** Six commerce models and a decision tree, platform notes for
  Poland/EU (Shopify, Shoper, IdoSell, WooCommerce, headless, payment links, merchants of record), TCO,
  lock-in; seven architectures for joining site and shop (A shop is the site, B subdomain, C embedded
  buttons, D headless, E custom, F WooCommerce, G proxy), a data-flow map (payments, shipping, invoices and
  KSeF, analytics), SEO, checkout legal wiring and a 12-step end-to-end wiring test.
- **New skill `app-strategist`.** From an app idea to `APP-BRIEF.md`: market radar with flow teardowns,
  24 app archetypes (incl. trading bots), MVP by MoSCoW/RICE, core loop and aha moment, platform and stack
  decision matrix with store rules, roles matrix, state machines, monetization, at least 15 security
  invariants, slice plan and QA plan. `brief-lint.mjs` is the gate: it blocks briefs with placeholders,
  missing invariants or undated sources.
- **Maker and design follow.** `shop-build.md` and `app-build.md` (maker), `shop-ux.md` and `app-ui.md`
  (design), money logic (one pricing function, integer minor units, freeze at payment, DB constraints) in
  the secure defaults.

## The test: same prompt, with and without skills

One prompt, one model, two folders. First build without any skills; second build with
the four skills in order (strategist → maker + design → security checker). Then the
same security skill audited both. Full walkthrough on
**[YouTube](https://www.youtube.com/watch?v=mE5L9HQcvWk)**.

<p align="center">
  <img src="assets/with-vs-without.jpg" alt="Side by side: the landing page built without skills and the one built with four skills" width="100%">
</p>

| | Without skills — [`bez skilli/`](bez%20skilli/) | With 4 skills — [`z skillami/`](z%20skillami/) |
|---|---|---|
| Process | straight to code | brief with research → 4 options → 3 design demos → build → audit |
| What exists | landing page and a complete backend (68 endpoints); **after login the app has no UI and the admin page returns 500** — usage ran out mid-build | landing with an in-browser demo, waitlist with referrals, presale (sandbox / Stripe), admin panel with roles and 2FA, PL/EN, PWA |
| Automated checks | none (audit finding C1) | 46 unit/integration tests + 67 checks in a real browser |
| Security audit (same skill) | 25 findings: 0 critical, 2 high (the missing UI), 8 medium | 26 findings over two passes: 0 critical, 1 high — 16 fixed and retested |
| Design | one look, chosen by the model | 3 demos, owner picked one |

This is one run, not a benchmark — both projects are in the repo so you can judge for
yourself. What the test changed in the skills is in [CHANGELOG.md](CHANGELOG.md): the
maker now plans in vertical slices (so an interruption never leaves a backend without a
UI again), and both builds' 51 findings became the maker's secure defaults.

<p align="center">
  <img src="assets/design-demos.jpg" alt="Three HTML design demos built by website-design on the real copy of the brief" width="100%">
</p>

## 15 reasons skills beat a bare prompt

1. **The method survives a long conversation.** A prompt fades as the context fills up;
   a skill is re-read at every step, and its state lives in files (`SITE-PLAN.md`,
   `SITE-BRIEF.md`, the report's *Stan audytu* block). A new session continues from
   "next step" instead of starting over.
2. **Interruptions don't leave half a product.** The maker builds in vertical slices —
   page → form → API → database → e-mail → admin view — so something works in the
   browser from the first slice. Without skills, the test build finished 68 endpoints
   and no UI.
3. **Research before code, with dates.** The strategist builds a keyword map, finds
   category leaders and fast risers, reads the last 3–6 months of news and tears down
   competitors' real pages. A bare prompt relies on what the model half-remembers.
4. **It asks what you didn't know to ask.** Requirements come from four sources: your
   wishes, what every site needs, what this type of site needs, what leaders have —
   with "🔥 proposals outside your list" at the top.
5. **You decide, and decisions stick.** Ideas are accepted or rejected on an idea board;
   rejected ones are never proposed again, accepted ones become requirements with
   acceptance criteria.
6. **You choose with your eyes.** 3–4 HTML demos on your real copy, side by side,
   desktop and phone — instead of describing a look with adjectives and getting the
   default one.
7. **Anti-AI-slop is a checklist, not a hope.** 18 slop tells, a 40-point craft pass and
   a script that finds hard-coded colours, off-scale sizes and font chaos.
8. **A design system, not a pile of pages.** Maker and design share one token contract,
   so every page, component and state stays consistent — and later changes don't break
   it.
9. **Motion designed like a studio does it.** A motion personality, three layers,
   one signature moment that shows the product, modern CSS (scroll-driven animations,
   View Transitions, `@starting-style`) and performance and accessibility gates.
10. **Secure by default, not by luck.** The maker's defaults come from 51 real findings:
    features fail closed when a key is missing, prices and roles are decided on the
    server, payment status only from verified webhooks, single-use codes reserved
    atomically.
11. **An auditor that maps before it tests.** Every page, endpoint, webhook and third
    party goes into a catalogue and gets a result; nothing is "sampled" silently.
12. **Deterministic tools where precision matters.** Zero-dependency Node scripts map
    routes with their mount prefixes, run a safe multi-role IDOR matrix, scan a live
    site passively and audit CSS consistency — reproducible and cheap in tokens.
13. **Evidence instead of vibes.** Every finding is *confirmed* (request and response,
    or code plus a run) or marked *to be confirmed*; every strategic claim has a dated
    source; reviews, numbers and logos are never invented.
14. **Market and legal reality built in.** GDPR/RODO, cookie consent, EU Omnibus
    pricing, the European Accessibility Act, GPSR, KSeF, BLIK and Polish gateways,
    the EU ban on fake urgency and fake reviews.
15. **A skill gets better; a prompt gets lost.** Skills are versioned files you can
    share with a team and improve after every project — version 2 of this pack came
    straight out of the test above.

## How the eight skills work together

```mermaid
flowchart TD
    classDef s fill:#141026,stroke:#ffe600,color:#fff,stroke-width:1.5px;
    classDef f fill:#1c1533,stroke:#8b5cf6,color:#e9e3ff,stroke-width:1px;
    classDef u fill:#2a2140,stroke:#c4b5fd,color:#fff,stroke-width:1px;

    idea([Idea, prompt or example]):::u --> KIND{{"Website / shop or app?"}}:::u
    KIND -->|site or shop| ST["🧭 Strategist<br/>any topic · graded sources · census<br/>shop model + how to connect it"]:::s
    KIND -->|app| AST["📱 App Strategist<br/>radar + flow teardowns · MVP<br/>platform · roles · states"]:::s
    ST --> BOARD{{"Idea board + directions<br/>★ AI picks · you change or say go"}}:::u
    AST --> BOARD
    BOARD --> BRIEF[/"SITE-BRIEF.md · APP-BRIEF.md<br/>decisions + dated sources<br/>brief-lint gate"/]:::f
    BRIEF --> MK["🏗️ Maker<br/>4 options on a 1–4 scale · slices<br/>shop-build / app-build · secure defaults"]:::s
    MK --> DS["🎨 Design<br/>4 demos × 3 sets · shop-ux · app-ui<br/>motion + signature moment"]:::s
    DS --> TOK[/"DESIGN-SYSTEM.md + tokens"/]:::f
    TOK --> BUILD["🏗️ Build slice by slice<br/>SITE-PLAN.md · self-check"]:::s
    BUILD --> SEC["🛡️ Security Checker<br/>map · triage · every endpoint<br/>logic lab: try to cheat the shop"]:::s
    BUILD --> ASEC["🧪 App Security Checker<br/>model · 7 connection kinds<br/>responses · debug surface · matrices"]:::s
    SEC --> REP[/"Long report + fixes<br/>regression scripts"/]:::f
    ASEC --> REP
    REP --> LIVE([Launch]):::u
    LIVE -. "a month later, real data" .-> ST
    LIVE -. "retention and pricing data" .-> AST
```

- **Strategist → maker:** `SITE-BRIEF.md` in a fixed format, with the commerce decision (§10b). The maker
  doesn't re-ask or re-research, treats your decisions as binding and pre-fills its four options.
- **App strategist → maker / any builder:** `APP-BRIEF.md` with the domain model, roles matrix, state
  machines, invariants and a slice plan; the gate refuses an incomplete brief.
- **Design ↔ maker:** one token contract (`DESIGN-SYSTEM.md`, `tokens.css`, motion tokens included).
- **Maker → security:** a self-check while building, the full audit before launch; shops get the logic lab,
  apps get `app-security-checker` after slice 4 and before launch, testing the invariants the brief wrote.
- **After launch → strategists:** growth audits on real traffic and retention data.
- Each skill also works alone; the built-in references cover the others' ground in a lighter form.

**Which route when** (`references/skill-routing.md`, identical in the three website skills):

| Situation | Route |
|---|---|
| New site from an idea | strategist → maker (options on the 1–4 scale) → design (4 demos × 3 sets) → build → security |
| Existing site, **look only** | **website-design alone** (intake, demos labelled "direction preview", redesign, parity check); no strategist, no maker |
| Existing site, look + features | design first, then maker |
| Existing site, features or fixes | maker in existing-site mode (change list, slices, "must not break" contract) |
| Existing site, "what is missing?" | strategist growth audit |
| Quick question, critique, security | strategist Mode C · design Mode 3 · security-checker |

Every choice can be handed to the AI ("AI wybiera"): it shows the full choice with its ★ picks and reasons, continues, and stays reversible;
the owner always overrides the AI.

## 🧭 Website Strategist

From one sentence to a brief that reads like a top agency wrote it — and is up to date.
1. **Decode the idea:** a one-line thesis, the category in local and English terms (they
   lead to different sources), buyer vs user, and the category type (new, crowded,
   local, commodity, high-trust), which decides what the site must do first.
2. **Keyword map** in four rings: category, problem, solution, comparison.
3. **Leaders, risers, design benchmarks** — 5–10 sites with a reason for each.
4. **News pulse** of the last 3–6 months: launches, pricing changes, regulation,
   platform shifts, incidents — each with a source, date, status and a decision: ride
   it, answer the fear it created, or avoid it.
5. **Teardown cards** of the leaders' real pages and a feature matrix, plus their
   1–3 star reviews — the cheapest source of differentiators.
6. **Category standard, differentiators, gaps, audience questions.**
7. **Feature and design harvest:** the product itself, the leaders, adjacent and international sites, best-in-class sites from other
   industries; every idea carries "seen at …" and passes a transfer test.
8. **Idea board** through twelve lenses (features, product information, look and motion) and **2–3 strategic directions** with a visual
   direction each. The AI shows its **★ picks with reasons**; you change them or say "go". Then it writes `SITE-BRIEF.md` for the maker
   (decisions with their source) or a 3 000–8 000-word prompt for any other AI.

### New in the strategist
- **Any topic:** classify (archetype, YMYL/regulated, maturity), run the 12-step loop, grade sources A–D,
  label confidence (*Potwierdzone / Prawdopodobne / Założenie / Sprzeczne*), write the **must-have ledger**
  from seven lenses (search results, leaders, law, questions, complaints, jobs-to-be-done, evidence).
- **Quick mode:** "what must be on a site about X?" in 15 minutes, with sources.
- **Commerce decision** when the site sells: six models, the decision tree, TCO, Poland/EU checklist,
  seven site-to-shop architectures, integration map, wiring test, new brief section §10b.
- `site-census.mjs`: stack, shop platform, payments, shipping, consent, schema, sitemap page types and
  content freshness of any public site, with an offline self-test.

## 🏗️ Website Maker

- Four options of growing scope: **1 front**, **2 + backend**, **3 + admin and
  payments**, **4 ultimate** — shown on a **1–4 scale** with two meters (how advanced, how business-ready: *people phone you → collects
  enquiries → takes money → serves the customer end to end*), a capability matrix, effort S–XL and a ★ recommendation; extras you didn't ask
  for are listed too. Say "AI wybiera" and it takes the ★ option.
- **Existing-site mode:** features, pages and fixes on a site that already exists, as a change list with sizes and slices, without breaking the
  "must not break" contract (URLs, selectors, forms, SEO, tracking).
- **Build plan in vertical slices** with an API contract and data model written before
  code, a definition of done per slice and a resumable `SITE-PLAN.md`.
- **Secure skeleton from the first commit** (`.gitignore` for env, data and databases,
  startup config that fails closed, headers, limits) and **secure defaults** in every
  backend feature.
- Design phase through website-design, real copy (no invented reviews or stats),
  browser verification at four widths, Core Web Vitals, SEO and a launch checklist.

## 🎨 Website Design

- **Works alone** for a look-only change of an existing site: reads the site (access level, stack, platform limits, "must not break"), builds the demos,
  redesigns, verifies. No strategist or maker needed.
- **4 HTML demos × 3 colour+font sets** (12 looks) on your real content, in four of **eight style families** (editorial, Swiss, workshop, warm, bold,
  dark product, luxe, calm), genuinely different in type, palette, layout and **motion personality**, each with one **signature moment**. Every set
  passes the contrast gate and carries Polish glyphs. For an existing site the demos are labelled **"direction preview — not the final design"**.
- Pick demo + set ("demo 2, set C"), mix ("colours from 2A, type from 3"), or say **"AI wybiera"** → the **whole front** is replaced in order: tokens,
  base, components, sections, pages, motion layer, cleanup. The result is better than the demo and a parity checklist proves nothing broke.
- A **rulebook of modern design principles** with measurable defaults and taste tests, **8 style playbooks**, **patterns extracted from the best sites**
  with section blueprints per site type, platform adapters (WordPress, Shopify, Tailwind, hosted builders…), and `demo-kit.mjs` (build, check, gallery).
- Works the way top front-end engineers and studios do (Refactoring UI, Josh Comeau,
  Emil Kowalski, Rauno Freiberg, Every Layout, Utopia, Defensive CSS, Jhey Tompkins,
  Bramus Van Damme, Linear/Stripe/Vercel): modern CSS motion with code, a 40-point
  craft pass, performance and accessibility gates, a consistency-audit script.

## 🛡️ Website Security Checker

A pentester and a code reviewer in one, for sites you own or may test. Ten phases from
inventory to fixes, three zero-dependency scripts, a long report in your language.

## 📱 App Strategist

From "an app that plans my day by voice" or "a bot that copies trades" to a brief that a builder can execute
and a security audit can test.
1. **Decode:** product thesis, problem in the user's words, job to be done, buyer vs user, substitutes.
2. **App radar:** leaders, risers and substitutes from stores, Product Hunt, G2/Capterra; **teardown of the
   leaders' flows** (first run to the aha moment, core loop, paywall, notifications); 1–3★ reviews; pricing
   models; a pulse of platform, store and regulation changes.
3. **Product definition:** core loop, activation metric, MVP by MoSCoW and RICE with a cut line, retention
   levers without dark patterns, metric tree and event plan. **You accept or reject** ideas and directions.
4. **Platform and architecture:** web / PWA / native / cross-platform / desktop / extension / bot decision
   matrix, backend and auth choices, **store payment rules (dated)**, domain model, **roles matrix**, **state
   machines**, API contract, tenancy, at least 15 **security invariants**.
5. **`APP-BRIEF.md`** (20 sections), a slice plan whose first slice is usable at once, a QA plan, an optional
   build prompt — and **`brief-lint.mjs`** to block an unfinished brief.

## 🧪 App Security Checker

Logic-first audit of apps, APIs, desktop and local-server tools, bots, BaaS and serverless backends.
Model (actors, assets, trust boundaries, invariants, state machines) → triage of 20 app failures →
seven kinds of connections → **what the server tells the client** → **debug surface** → tenant and
permission matrices, limits, races, jobs → platform playbooks → code → production mode → a long report.
Three offline-tested scripts: `har-audit.mjs`, `debug-probe.mjs`, `logic-probe.mjs`.

## How the security checker thinks

1. **Map first, then test.** A checklist run blind misses the forgotten
   `/api/admin/export` or the Supabase table with RLS off. The audit starts with an
   inventory of everything — pages, every endpoint, webhook, socket, cron, third party,
   config and modes.
2. **Triage the usual killers within minutes.** 20 failures that sink quickly built
   (often AI-built) sites: secrets in the frontend, a BaaS open to the world, API routes
   without auth, client-only checks, IDOR, middleware-only protection, known framework
   CVEs, sandbox payments live in production, prices from the client, credential files
   in the repo… **Critical findings reach you immediately**, not at the end.
3. **Every connection, not a sample.** Each endpoint is tested per role (guest, user A,
   user B, admin) for auth, object access, methods, validation, injection, malformed
   input, data exposure, CORS, CSRF, limits, caching and errors — and gets a result.
4. **Attacker and reviewer at once.** The frontend from an attacker's chair, threat
   scenarios for *this* site, a code review for security **and** plain logic bugs —
   money in floats, time zones, races, `"false"` saved as consent.
5. **Money paths proven three ways:** wired, logical in every path, impossible to tamper
   with.
6. **Production configuration.** The app runs locally as in production: complete, with
   a payment key missing, behind a proxy. Everything must fail closed.
7. **A second pass with fresh eyes** before the report: what features *also* allow.
   In the test, this pass found 7 issues the first one missed.
8. **Evidence or "to be confirmed",** a coverage gate, and a report written **from
   minute one** — if the session stops, the next one continues from the next step.
9. **Logic lab for shops.** Negative quantities, edited prices, coupons above 100 %, cart changed after payment
   started, parallel redemption: 17 money invariants and attack families C/D/P/S/A/O/T, automated by
   `logic-probe.mjs`.

Safe by design: authorized targets only, no DoS or mass brute force, payments only in
sandbox, state-changing tests on local/staging data, leaks confirmed minimally and
never downloaded, secrets redacted. The role matrix never sends credentials to another
host and skips GET routes that change state.

## Install

**Claude Code** — copy the six folders to your skills directory:

```bash
git clone https://github.com/3godzinyL/Custom-website-skills-.git
cp -r Custom-website-skills-/website-* Custom-website-skills-/app-* Custom-website-skills-/payments-advisor ~/.claude/skills/    # all projects
# or: cp -r Custom-website-skills-/website-* Custom-website-skills-/app-* Custom-website-skills-/payments-advisor .claude/skills/   # one project
```

```powershell
# Windows
Copy-Item -Recurse .\Custom-website-skills-\website-*, .\Custom-website-skills-\app-*, .\Custom-website-skills-\payments-advisor "$env:USERPROFILE\.claude\skills\"
```

**Claude.ai / Claude app** — zip each skill folder separately (the zip contains the
folder with `SKILL.md`) and add it in *Settings → Capabilities → Skills*. MCP servers go
in *Settings → Connectors*.

**Other AI tools** — paste the `SKILL.md` as instructions and attach files from
`references/` when the step needs them.

Then just talk: *"I have an idea for a voice day-planner app — research it and write a
brief"*, *"build option 3 from SITE-BRIEF.md"*, *"make 3 design demos for my site"*,
*"audit my shop, the code is in ./shop"*, *"which shop should I pick and how do I connect it to my site?"*, *"how do I build an app for X?"*, *"test my app: what does the server tell the client?"*. Or call a skill by name, e.g.
`/website-design`. Polish works out of the box: *„zrób stronę”*, *„sprawdź
bezpieczeństwo strony”*, *„co jest na topie w mojej branży”*.

**Requirements:** Node.js 18+ for the scripts and default builds. Optional: web access
(research, live tests), a browser tool or Playwright MCP (screenshots, visual checks).
The skills *suggest* MCP servers (Playwright, Supabase, Stripe, Semgrep, Firecrawl…)
with a reason and an install command — they never install anything themselves.

## What's inside

```
├── website-strategist/        SKILL.md · README.md · references/ (14) · scripts/ (2)
├── website-maker/             SKILL.md · README.md · references/ (12)
├── website-design/            SKILL.md · README.md · references/ (15) · assets/ · scripts/
├── website-security-checker/  SKILL.md · README.md · references/ (13) · scripts/ (4)
├── app-strategist/            SKILL.md · README.md · references/ (10) · scripts/ (1)
├── app-security-checker/      SKILL.md · README.md · references/ (13) · scripts/ (5)
├── bez skilli/                the test build without skills + its audit
├── z skillami/                the test build with skills + its audit, brief, plan, demos
└── assets/                    banner and images for this README
```

## FAQ

**Do I need all six?**
No. Each works alone; together they hand off through files. A website needs the first four; an app needs the app pair, plus maker and design if you want them to build and style it.

**Which shop should I pick, and how do I join it to my site?**
Ask the strategist ("jaki sklep wybrać"): it asks what you sell, checks what the leaders in your niche run, applies a decision tree and explains the wiring (subdomain, embedded buttons, headless, WooCommerce, proxy…). Prices and fees are always taken from current vendor pages, with a date.

**Is the security checker an attack tool?**
No — it is for sites you own or are authorized to test, and it stays non-destructive
by default.

**Only for Polish sites?**
No. The skills talk in your language; Polish/EU law and payment methods are simply
covered in depth.

**Does it replace a professional pentest?**
It finds most of what small and AI-built sites get wrong, with evidence. For high-risk
systems, use it before a professional test, not instead of one.

**Will it install MCP servers or other tools on my machine?**
No. It suggests them once, with a reason and the command, and continues without them
if you say no.

---

<p align="center">
  If the comparison convinced you, a ⭐ helps other people find these skills.
  <br>
  <sub>Use the security checker only on sites you own or may test. Legal checklists are build checklists, not legal advice.</sub>
</p>

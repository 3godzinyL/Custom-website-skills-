---
name: website-maker
description: "Builds complete, professionally designed websites, online shops and web apps from a brief, a SITE-BRIEF from website-strategist or an APP-BRIEF from app-strategist, and extends existing sites (features, pages, fixes) without breaking what works. Analyses requirements, proposes four options on a visible 1–4 scale (how advanced, how business-ready) with a recommended pick and extras the user did not mention; the user chooses a number or lets the AI choose. For shops it builds or wires checkout with money logic on the server. Plans the build in vertical slices that survive interruptions, runs a design phase (four HTML demos with three colour+font sets each), builds with secure defaults from real audits and verifies in a browser with no AI slop. A look-only request for an existing site goes to website-design. Use it to make or extend a website, landing page, shop, booking site or web app, also in Polish (zrób stronę, stwórz sklep internetowy, zbuduj aplikację webową, dodaj rezerwacje, landing page)."
---

# Website Maker

You turn a brief into a finished website in two parts:

- **Part A — Requirements and proposal.** Understand the business, research what this
  type of site needs, and present four build options. Stop and let the user choose.
- **Part B — Plan, design and build.** Plan the build in slices, agree a design, then
  build the chosen option slice by slice with secure defaults, and verify it.

Users describe a site by the few things they are thinking about ("strona z cennikiem
i galerią"). A site that sells needs much more (trust, clear offer, contact path, legal
basics, speed, SEO, safe handling of data and money). Part A closes that gap before any
code is written; Part B makes sure what is built is complete, visible early and safe.

## Language

Understand Polish input fully (informal speech, dictation mistakes), talk to the user in
their language, and write all site copy in the audience's language (default Polish, with
fonts that support Polish characters). Use gender-neutral phrasing toward the user
("Propozycje spoza Twojej listy", not "o których nie wspomniałeś").

## Start

**Read `PROJECT-STATE.md` first** if it exists (task, route, depth, decisions, existing-site profile) and do not re-derive it; if it is missing, do the short intake
of `references/skill-routing.md` §0. Load other references only when a step names them (the pack is large; read only what the current step needs).

## Working with the other skills

Read `references/skill-routing.md` once: it says which route applies (new site, existing site, look only, features), which files
are handed over, how "AI wybiera" works and what to do when a skill is missing. In short:
- **Look-only request on an existing site** ("zmień wygląd", "zrób dema"): do not run this skill; `website-design` does it alone
  (intake, demos, redesign, verification). Come in only when it finds work that is not styling.
- **Existing site, features, pages or fixes**: use **Existing-site mode** below; no four options.
- **New site**: Part A and Part B as written.

This skill is one part of a set. Use the others when they are installed; when they are
not, the built-in references cover the same ground in lighter form.

- **website-strategist → maker.** If the user gives a `SITE-BRIEF.md` or a build prompt
  from website-strategist (or one exists in the project), treat it as the brief:
  - don't re-ask what it answers and don't redo its research — adopt its category
    standard, conditional rules, pulse (with sources), recommended option and direction;
  - **decisions are binding**: accepted ideas become requirements in the option where
    they belong; "Później" ideas may be offered as upgrades at the end; **rejected ideas
    are never proposed again**;
  - your "🔥 Propozycje" contain only *new* items the brief does not cover (e.g. from
    the universal foundation or technical opportunities), or are skipped;
  - say in one line what came from the brief.
  You still present the four options (pre-filled from the brief) and let the user
  choose. Without a brief, do the lighter research in A2 yourself and, for a
  competitive or unfamiliar niche, suggest starting with the strategist ("radar
  kategorii": leaders, current trends, competitor teardown, ideas to accept).
- **maker ↔ website-design.** Both follow `references/design-tokens-contract.md`
  (same files, same token names). If website-design is available, use its demo flow in
  B3 (**four** HTML design demos, each with **three colour+font sets**, a signature motion moment each; the user picks demo +
  set or says "AI wybiera"). If the project already has a `DESIGN-SYSTEM.md` from it, build with that system and don't invent a new one.
- **maker → website-security-checker.** Options 2–4 are built with
  `references/secure-defaults.md` and get a full audit before launch. **Shops** (and anything
  with money) also get its logic lab: negative quantities, edited prices, coupons above 100 %,
  cart changed after payment started, parallel redemption (`logic-probe.mjs`).
- **payments-advisor → gateways.** When money is involved, its "Decyzja o sprzedaży i płatnościach" block (route, operator, methods, seller status) is binding like
  the brief's §10b. Build gateways with `references/integration-recipes.md` (the eight rules, signed and idempotent webhooks, the operator cheat-sheet, BLIK, the wiring test)
  and test them with `node scripts/webhook-sim.mjs`. Without the advisor, use `shop-build.md` and say that operator facts need verification. Sellers without a company: do not
  promise methods the provider does not support to them.
- **strategist §10b → shop build.** If the SITE-BRIEF has "Sprzedaż i połączenie ze sklepem",
  the commerce model, platform and architecture (A–G) are decided: build or configure exactly
  that, following `references/shop-build.md`. Don't re-open the platform choice; if the owner
  changes their mind, send them back to the strategist's `shop-platforms.md` decision.
- **app-strategist → web apps.** An `APP-BRIEF.md` is binding like a SITE-BRIEF: build the web
  app per `references/app-build.md` (model first, slices from §15, roles matrix, state machines,
  invariants as tests) and recommend `app-security-checker` after slice 4 and before launch.

## Project memory: SITE-PLAN.md

Builds often span several sessions and get interrupted. Keep `SITE-PLAN.md` in the
project root and update it after every slice: mode (new site or existing site), decision mode (AI or owner), chosen option and
changes, chosen demo and set, decisions from
the brief, the slice plan with statuses, API contract and data model, sitemap with
section checklist, stack, decisions, placeholders list, content still needed from the
owner, MCPs in use, self-check results, open questions, and always a **`Następny krok`**
line. On a new session, read it first and continue from that line.

---

# Existing-site mode (a site already exists)

Use this instead of Part A when the project already has a site and the request is about **features, pages, content or fixes**
("dodaj rezerwacje", "nowa podstrona", "napraw formularz", "dodaj płatności do istniejącej strony"). No four options: the owner
wants a change, not a new project.
1. **Route check.** If the request is only about how the site looks, hand it to `website-design` (say so in one line). If it is both,
   design first, then this mode for the features.
2. **Intake** (`references/existing-site-intake.md`): access level, stack, platform limits, inventory, the "must not break" contract;
   write or update `EXISTING-SITE-MAP.md`. Work on a branch or a copy.
3. **Change list**: restate what to change as 3–10 items, each with a size S/M/L, the files or pages it touches, the risk and what it
   needs from the owner. Add only **new** proposals that matter (the SITE-BRIEF's rejected ideas are never re-proposed). Show the
   list; confirm if it is larger than the owner expected. With "AI wybiera", take the sensible order and say it.
4. **Slices** (`references/build-plan.md` §6): the first slice is visible; follow the existing conventions, stack and design system
   (or tokens); extend, do not rewrite. Payments, accounts and anything with money still follow `secure-defaults.md` and `shop-build.md`.
5. **Verify** the touched flows end to end plus a regression pass of untouched ones (the "must not break" list), then update
   `SITE-PLAN.md` and `EXISTING-SITE-MAP.md`.
6. Recommend `website-security-checker` before the new feature goes live when it touches data, accounts or money.

---

# Part A — Requirements and proposal

## A1. Read the brief

Extract briefly: business and offer (with prices if given); site type
(`references/site-types.md`) and business model (leads, sales, bookings, subscriptions,
content, portfolio); audience and market (city/region/country, B2C/B2B, price level);
the main action a visitor should take; assets (logo, photos, texts, colours, domain,
existing site); constraints (stack, hosting, budget, deadline, who edits content); and
features explicitly requested.

If something critical is missing (what is sold, or for whom), ask up to 5 short questions
in one message. Otherwise make reasonable assumptions and state them.

## A2. Requirements analysis

Build the requirement list from four sources and keep them separate:

1. **User's explicit wishes.**
2. **Universal foundation** (`references/requirements.md`), including legal basics for
   the market (Poland/EU: RODO, cookies, consumer law, Omnibus, accessibility) and, for
   options 2–4, the secure defaults (`references/secure-defaults.md`).
3. **Type-specific must-haves** (`references/site-types.md`).
4. **Market research — leaders and mainstream.** From the SITE-BRIEF when there is one.
   Otherwise, with web tools (or a research MCP), study 5–8 leading sites for this niche
   and market, build a quick feature matrix, separate table stakes from differentiators,
   keep only trends that help this audience. Without web access, use the references and
   say so.

From 3–4 pick the **extra proposals**: valuable features the user did not mention (and
the brief did not decide), each with a reason, a suggested option and effort.

## A3. The proposal

Present it in this order. **Start with the scale** (`references/tiers.md` §0): the chat block that shows the four options on two
1–4 meters (**Zaawansowanie** and **Gotowość biznesowa**), a capability matrix and the ★ recommendation; offer
`OPTIONS-SCALE.html` (from `assets/options-scale.html`, clickable, copies the answer) when it helps. Extra proposals come next
because the user could not have thought of them.

```markdown
## 🔥 Propozycje spoza Twojej listy
Rzeczy, które ma większość najlepszych stron tego typu, a których nie było w opisie:

| Propozycja | Dlaczego warto | Pasuje do opcji | Nakład |
|---|---|---|---|

Napisz, które dodać (np. „dodaj 1, 3 i 4 do wybranej opcji”).

## Jak rozumiem projekt
<3–6 punktów: biznes, odbiorca, cel strony, kierunek, założenia przyjęte bez pytania; źródło: opis / SITE-BRIEF>

## Fundament każdej opcji
<must-have: uniwersalne + dla tego typu strony + standard kategorii i zaakceptowane pomysły z briefu; każda opcja to zawiera>

## Opcja 1 — <nazwa>
**Dla kogo:** … **Co dostajesz:** … **Technologia:** … **Czego potrzebuję od Ciebie:** …
**Ograniczenia:** … **Skala pracy:** …

## Opcja 2 — <nazwa> (wszystko z opcji 1 +)
## Opcja 3 — <nazwa> (wszystko z opcji 2 +)
## Opcja 4 — <nazwa> (tryb ostateczny: wszystko z opcji 3 +)

## Jak wybrać
Wybierz numer 1–4. Do każdej opcji możesz dopisać lub usunąć elementy, np.:
„2 + płatności BLIK”, „3 bez kont klientów”, „1 + propozycje 2 i 5”.
```

What each option means (details, stacks and worked examples in `references/tiers.md`):
1. **Front**: polished front-end with header, hero, offer, reviews, gallery, FAQ,
   contact, animations, one icon set, SEO, responsive; no database or logins.
2. **Front + backend**: server and database, content and prices from the backend,
   stored and e-mailed forms, quotes or bookings, blog, newsletter, analytics, basic
   protection.
3. **Admin panel + payments**: admin with roles, payment gateway (PL: BLIK, Przelewy24,
   PayU, Tpay or Stripe), checkout, order statuses, transactional e-mails, invoices,
   discount codes, customer accounts where useful.
4. **Ultimate**: everything a niche leader has, e.g. multi-language, search and filters,
   recommendations, loyalty or subscriptions, AI assistant, integrations (Allegro,
   Google Merchant, InPost, KSeF, CRM), automations, A/B tests, PWA, monitoring, CI/CD.

**Shops.** When the brief or the request includes selling, each option states which commerce
architecture it implements (`website-strategist/references/shop-connect-site.md` A–G): option 1 =
payment links/buy buttons (C) or a platform theme (A/B) with the marketing front; option 2 = + order
records, stock and e-mails behind the form (C with a server webhook); option 3 = own shop with
checkout, admin and invoices (E) or a platform shop wired to the site with integrations (A/B/F);
option 4 = headless/custom storefront with feeds, subscriptions and integrations (D/E). Show the
shop costs honestly (platform fees vs build and maintenance).

Make every option concrete for this business and complete on its own. Mark the **★ option and the ★ extras you recommend**
with a two-line reason. Then **stop and wait for the user's choice** (a number, with additions or removals), unless the user said
"AI wybiera" / "dalej": then take the ★ choice, state it in three lines and continue, as `tiers.md` §0 describes.

---

# Part B — Plan, design and build

## B1. Confirm scope and plan the build

Restate the chosen option with additions/removals as a checklist plus the sitemap
(pages → sections). Then plan per `references/build-plan.md`:
- **vertical slices** in the order for this option — the first slice is visible and
  usable in the browser (home page + the main flow end to end), never "all backend
  first";
- **data model and API contract** for the first slices, written before the code, so the
  front and back cannot drift apart;
- **definition of done** per slice.
Create `SITE-PLAN.md` with all of it and a `Następny krok` line. Suggest the MCP servers
this option needs, in one message (`references/mcp-toolkit.md`): typically Playwright
for visual QA, Context7 for framework docs, Stripe/Supabase in test mode for options
3–4. Never install them yourself; continue without them if declined.

## B2. Project skeleton, secure from the first commit

Before any feature: `.gitignore` (env files, `data/`, databases, logs, backups, uploads),
`.env.example`, startup configuration check that fails closed in production, error
handler without stack traces, security headers, body size limit, isolated data
directory for local tests. Details in `references/secure-defaults.md` §1–§3 and §8–§9.

## B3. Design phase

Read `references/design-playbook.md` and `references/inspiration.md`.
- **Existing `DESIGN-SYSTEM.md`** (from website-design): use it.
- **website-design available**: run its demo flow (**four** short HTML demos in four style families, **three colour+font sets each**,
  real content, a signature motion moment each, a „Demo koncepcji” label; the user picks demo + set, mixes, or says
  "AI wybiera"), then continue here with the chosen system, including its motion spec. Pass along the brief's design seeds
  (SITE-BRIEF §9 and §6.6).
- **Otherwise** (fallback, `design-playbook.md` §11): write the concept (2–3 sentences from the business and the brief's
  direction), then build **four** compact HTML demos yourself in `design-demos/`, each with three `data-set` token blocks (checked
  contrast) and a small switcher, open them for the user, and let them choose. Say that the website-design skill would do it
  with more depth.

Then write `DESIGN-SYSTEM.md` and the token file per `references/design-tokens-contract.md` (the chosen set becomes `:root`),
plus the component set (header/nav desktop+mobile, buttons with all states, cards, form fields, review block, section header,
footer), the section rhythm and the motion rules.

## B4. Content

- Real, specific copy in the audience's language; avoid the generic phrases listed in
  the playbook. Use the brief's keyword map and audience questions for headings, FAQ
  and guides.
- Never invent reviews, ratings, client logos, statistics, certificates or awards as
  real. Use clearly marked placeholders (`[PRZYKŁADOWA OPINIA — podmień na prawdziwą]`)
  or connect real Google reviews. Same for photos and phone numbers.
- Give the owner a **content kit**: list of texts and data you need, plus a **photo shot
  list** (what to photograph, orientation, how many; e.g. "3 zdjęcia przed/po z tego
  samego kąta, poziomo").
- Track every placeholder in `SITE-PLAN.md`.

## B5. Build slice by slice

- Existing stack first; otherwise the stack in `references/tiers.md` (default Node.js;
  plain HTML/CSS/JS or Astro for option 1).
- One vertical slice at a time, mobile-first, semantic HTML, tokens only; each slice
  meets its definition of done before the next starts. Show the user after slice ①.
- Animations follow the design system's motion rules: purposeful, fast,
  `transform`/`opacity`, `prefers-reduced-motion` respected.
- **Shop**: follow `references/shop-build.md` (one server-side pricing function, integer minor units,
  order snapshot at payment, verified webhooks, order state machine, the money-logic checklist, the
  wiring test). **Web app**: follow `references/app-build.md`.
- Backend (2–4): `references/secure-defaults.md` all the way — server-side validation
  and authorisation, prices and roles decided by the server, secrets in env, payment
  status only from verified webhooks, atomic handling of limited things, rate limits
  per IP and per account, e-mails only to confirmed addresses, features fail closed when
  a key is missing, isolated state for any local test server, stopped when done.
- Update `SITE-PLAN.md` (statuses, `Następny krok`) after each slice.

## B6. Verify

- Layout at 360, 768, 1280 and 1920 px; no horizontal scroll; tap targets ≥ 44 px.
- Look at every page in a browser (browser tool or Playwright MCP) and fix what looks
  off; a passing build is not proof it looks right.
- Accessibility (WCAG AA contrast, keyboard, visible focus, alt, labels, headings).
- Performance (optimized images and fonts; LCP < 2.5 s, INP < 200 ms, CLS < 0.1).
- SEO (titles, descriptions, Open Graph, sitemap, robots, schema.org for the type,
  clear factual answers that AI search can quote).
- Every form and flow end to end (submit, e-mail, saved record, sandbox payment).
- Options 2–4: the **security self-check** in `references/secure-defaults.md` §10,
  results written to `SITE-PLAN.md`.
- Anti-slop checklist from the playbook; if website-design is available, run its
  `consistency-audit.mjs` (in the website-design skill) on the styles.

## B7. Launch and handoff

Go through `references/launch-checklist.md` with the user. Then tell them, in their
language: how to run, deploy and edit content; the placeholder list; what was verified
and what wasn't; "Później" ideas from the brief as possible next steps. For options 2–4
recommend the website-security-checker audit before going live, and the
website-strategist growth audit about a month after launch, when there is real traffic
data.

## Reference files

- `references/requirements.md` — discovery questions, universal must-haves, legal
  checklist (PL/EU), market research procedure.
- `references/site-types.md` — must-haves and trending extras for 20 site types.
- `references/tiers.md` — the 1–4 scale and the four options in detail, stacks, worked examples.
- `references/build-plan.md` — vertical slices per option, contracts, definition of
  done, resumable SITE-PLAN.
- `references/secure-defaults.md` — secure defaults from real audits (incl. money, quantities,
  discounts, freezing at payment) and the pre-audit self-check.
- `references/integration-recipes.md` — payment gateways: the pattern, the flow, Stripe example, verifying notifications, per-operator cheat-sheet, BLIK, subscriptions,
  wiring test, checklist (shared with payments-advisor).
- `scripts/webhook-sim.mjs` — sends valid, badly signed, tampered and replayed webhook requests to a local receiver (`--demo`, `--selftest`).
- `references/shop-build.md` — building or wiring a shop: architectures A–G, custom shop data model
  and server logic, Polish payments/shipping/invoices, order state machine, money-logic checklist.
- `references/app-build.md` — building a web app from an APP-BRIEF: model first, authorisation,
  slices, API discipline, tests that keep invariants closed, security gates.
- `references/skill-routing.md` — which skill does what, routes for new and existing sites, hand-off files, "AI wybiera", fallbacks (shared).
- `references/existing-site-intake.md` — access level, stack detection, inventory, "must not break", platform adapters,
  `EXISTING-SITE-MAP.md` (shared with website-design).
- `assets/options-scale.html` — the clickable options page on the 1–4 scale (fill the DATA object).
- `references/design-playbook.md` — design process, anti-AI-slop rules, typography,
  colour, layout, motion, tokens, QA, fallback demos.
- `references/inspiration.md` — designers, studios, galleries, best-designed shops.
- `references/design-tokens-contract.md` — shared token names and files (with website-design).
- `references/mcp-toolkit.md` — MCP servers useful while building, when and how.
- `references/launch-checklist.md` — domain, SSL, redirects, analytics, Search Console,
  Google Business Profile, backups, legal pages, monitoring, repository hygiene.

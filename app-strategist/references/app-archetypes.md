# App archetypes: starting hypotheses for any category

Each archetype lists the **loop** (what brings users back), the **must-haves** (missing =
loss of trust), typical **monetization**, **rules and risks** to verify, and **traps**. They
are hypotheses: the radar confirms or overrides them with current leaders, current reviews and
current rules. Hybrids are normal — take the loop from the primary archetype and the rules from
every one that applies. Legal and store-policy lines are checklists to verify, not advice.

**[YMYL]** = health, money, safety, children, legal — higher evidence standards, expert review,
disclaimers. **[REG]** = sector regulation likely.

## Contents
1. Consumer and productivity
2. Social, community, marketplaces
3. B2B and internal
4. Developer, data and AI
5. Finance, health, safety
6. Commerce, booking, content
7. Local, desktop, extensions, bots, hardware
8. Questions every archetype answers

---

## 1. Consumer and productivity

### 1. Habit / utility app (planner, tracker, notes, timer, wellness-lite)
- **Loop:** trigger (reminder/widget) → quick action (≤ 10 s) → visible progress → streak/summary.
- **Must-have:** instant capture, offline, widgets/shortcuts, reminders with granular control, export, sync across devices, account deletion, dark mode, accessibility.
- **Monetization:** freemium with a generous free core; paid = sync, history, themes, integrations; annual plan default.
- **Risks:** notification fatigue and background limits; store review of subscriptions (clear price and trial terms); data sensitivity for mood/health notes.
- **Traps:** sign-up wall before value; streak guilt; paywall in the first minute.

### 2. AI assistant / generative tool
- **Loop:** prompt → useful result → refine → save/share → return for next task.
- **Must-have:** visible limits (credits, length), history and export, edit/regenerate, clear AI disclosure, data policy (retention, training use), safe-content handling, rate and cost controls, fallbacks when the model fails.
- **Monetization:** credits or subscription tiers; BYO API key for power users.
- **Risks:** EU AI Act transparency; copyright claims; prompt injection if the tool reads external content; cost explosion; hallucinated claims in YMYL domains.
- **Traps:** "AI-powered" without a job; no source or uncertainty display; unlimited free tier on a paid API.

### 3. Media, reading, audio, learning app
- **Loop:** discover → consume → continue where left off → recommendations → download for offline.
- **Must-have:** resume, offline downloads, search, library/queue, playback/reading controls, background audio, parental controls where relevant.
- **Monetization:** subscription, ads, one-off packs; rights/licensing costs drive pricing.
- **Risks:** licensing; age-appropriate content rules; accessibility (captions, screen readers).

### 4. Games and mini-games
- **Loop:** session (2–10 min) → progression → social/competition → return events.
- **Must-have:** performance on low-end devices, save/restore and cloud sync, fair monetization disclosure, age rating, controller/touch ergonomics.
- **Monetization:** ads, in-app purchases, battle pass.
- **Risks:** rules on paid random items, children's data, store policies on real-money mechanics.

## 2. Social, community, marketplaces

### 5. Community / social network / messaging
- **Loop:** notification → read/respond → create → social feedback.
- **Must-have:** moderation tools and reporting, blocking, content policy, notification controls, privacy settings, age assurance as required, export/delete, abuse and spam defences, rate limits.
- **Monetization:** subscription, creator tools, ads.
- **Risks:** platform duties for illegal content (DSA-type rules), minors' safety, data protection, cold start.
- **Traps:** launching with an empty room: start with a wedge community or invite-only.

### 6. Marketplace / two-sided platform
- **Loop:** supply posts → demand searches → transaction → review → repeat.
- **Must-have:** onboarding for both sides, trust (verification, ratings, escrow or protected payments), search/filter, messaging, dispute process, fee transparency, seller dashboards, payouts and KYC if funds pass through.
- **Monetization:** commission, listing fees, subscriptions for sellers.
- **Risks:** payments regulation when holding funds, platform-liability rules, consumer information about who the seller is, tax reporting for sellers.
- **Traps:** both sides at once; leakage off-platform; fake listings.

## 3. B2B and internal

### 7. B2B SaaS (workflow, CRM, project, finance back-office, HR)
- **Loop:** daily workflow integrated with the team's tools; value grows with data and collaborators.
- **Must-have:** roles and permissions, organisations/workspaces, invitations, audit log, SSO/SAML for larger customers, integrations and API/webhooks, import/export, admin console, data residency answers, backups, status page, DPA and sub-processor list.
- **Monetization:** per seat, per usage, per feature tier; annual contracts; sales-assisted at the top.
- **Risks:** tenant isolation, security questionnaires, SOC2/ISO expectations, long sales cycles, support burden.
- **Traps:** building enterprise features before one team loves the core.

### 8. Internal tool / back-office / dashboard
- **Loop:** replaces a spreadsheet or manual process; adoption by one team.
- **Must-have:** login via company identity, role-based access, audit trail, data import from existing sources, simple UI over complex rules, error visibility, backups.
- **Platform:** often low-code/BaaS or a thin web app; weigh custom vs Retool/Airtable-like.
- **Risks:** shadow data copies, privilege creep, no owner after the builder leaves.

### 9. Field, logistics, operations app (technicians, couriers, inspections)
- **Loop:** assigned work → on-site capture (photos, signatures, scans) → sync → back-office.
- **Must-have:** **offline-first with conflict handling**, fast capture, GPS/maps, barcode/QR, sync status visible, device management, low-end hardware support.
- **Risks:** data loss in sync, battery, permissions on managed devices, location-data rules.

## 4. Developer, data and AI

### 10. Developer tool / API product / CLI
- **Loop:** install → first success in minutes → integrate → depend.
- **Must-have:** quickstart that works, reference docs, SDKs, auth and rate-limit docs, versioning and deprecation policy, changelog, status page, examples, open-source licence clarity, telemetry opt-out.
- **Monetization:** free tier + usage-based, seats for teams, enterprise support.
- **Traps:** marketing site with no code; breaking changes without notice.

### 11. Data / analytics / BI product
- **Loop:** connect data → build view → share → alert → decisions.
- **Must-have:** connectors, data freshness indicators, permissions to rows/columns, query limits and cost control, export, caching, explainable metrics definitions.
- **Risks:** data protection of connected sources; wrong numbers destroy trust.

### 12. Automation / no-code / agent builder
- **Loop:** build a workflow → run → monitor → iterate.
- **Must-have:** run logs and replays, error handling and retries, secrets management, scopes per integration, dry-run/test mode, human approval steps, cost/usage limits.
- **Risks:** confused-deputy (workflows with broad credentials), prompt injection through inputs, runaway costs.

## 5. Finance, health, safety

### 13. Fintech / payments / personal finance **[YMYL] [REG]**
- **Must-have:** the regulated entity and licence status, KYC/AML flow, strong authentication, transaction history and statements, clear fees, dispute/complaint path, security centre (devices, sessions), data minimisation, notifications for money events, fraud controls, accessibility.
- **Monetization:** fees, subscription, interchange; regulated.
- **Risks:** PSD2/open-banking rules, licensing, consumer-credit rules, store policies for financial apps, liability for errors; never "guaranteed returns".

### 14. Trading, crypto and signals apps and bots **[YMYL] [REG]**
- **Loop:** connect account/keys → configure strategy and risk limits → monitor → review performance.
- **Must-have:** read/trade-only API keys with no withdrawal permission and a clear explanation, per-user **risk limits and kill-switch**, paper-trading/simulation mode, transparent fees, **performance labelled live vs backtest** with method, full trade log and export, status/incident page, secrets encryption, audit log, rate-limit and exchange-error handling, position reconciliation, clock-skew handling.
- **Risks:** MiCA/investment-advice/portfolio-management rules, KNF/ESMA warnings, advertising of high-risk products, custody and key-handling liability, store policies on trading/crypto, user losses from bugs (idempotency and duplicate orders), exchange API changes.
- **Traps:** profit screenshots, FOMO mechanics, vague "AI", storing exchange keys unencrypted, no way to stop everything instantly.

### 15. Health, fitness, wellbeing, mental health **[YMYL] [REG]**
- **Must-have:** clear scope ("not a medical device" only if true), evidence and expert review for advice, privacy by design for special-category data, consent management, export/delete, emergency/crisis resources where relevant, clinician review for risky content, accessibility.
- **Risks:** medical-device regulation for diagnostic/therapeutic claims, health-data rules, store restrictions on health claims, wearables' API terms.

### 16. Kids and education apps **[YMYL] [REG]**
- **Must-have:** age-appropriate design, parental consent and dashboard, no behavioural ads, minimal data, safe communication, content moderation, offline play, accessibility.
- **Risks:** children's-data rules and store "kids" policies; teacher/parent buying flows.

## 6. Commerce, booking, content

### 17. Shopping / retail / loyalty app
- **Loop:** browse/scan → buy → track order → reorder/redeem points.
- **Must-have:** the web shop's basics (`website-strategist` shop references), push for orders, wallet/loyalty, store-pickup, deep links from web and QR, saved addresses and payment methods via the provider.
- **Rules:** physical goods may use external payment providers; digital goods follow store billing rules — verify per store and region.

### 18. Booking / scheduling / on-demand services
- **Loop:** search → availability → book → pay/deposit → reminder → review/rebook.
- **Must-have:** real-time availability and atomic booking (no double bookings), calendar sync, time-zone correctness, cancellation and refund rules, reminders, provider tools, reviews.
- **Risks:** no-shows, payment holds, platform duties.

### 19. Creator / subscription content / community monetization
- **Must-have:** creator payouts, content protection, paywall and trial, comments and moderation, analytics for creators, tax/payout info.

## 7. Local, desktop, extensions, bots, hardware

### 20. Desktop application (Electron/Tauri/native)
- **Loop:** daily professional/utility workflow.
- **Must-have:** auto-update with signed packages, offline use, files/OS integration (menus, shortcuts, notifications), crash reporting with consent, installers for each OS, uninstall cleanliness, performance and memory discipline, **secure local servers** (bind loopback, token, Host/Origin checks).
- **Risks:** code-signing costs and warnings, update channel compromise, native module maintenance.

### 21. Browser extension
- **Must-have:** minimal permissions with a plain-language justification, privacy policy matching store labels, manifest-version compliance, performance impact, update channel, clear data handling.
- **Risks:** store review and policy strictness, permission scares, host-site breakage.

### 22. Bot / mini app inside a messenger (Telegram, Discord, Slack, WhatsApp)
- **Loop:** command or button → instant useful response → recurring notifications.
- **Must-have:** the command list and onboarding in chat, permissions explained, privacy statement, rate limits, admin vs user commands, state recovery, hosting uptime, abuse protection, signed webhooks, validated mini-app init data.
- **Monetization:** subscription via provider's payment rails or web checkout; platform fees.
- **Risks:** platform policy changes, spam rules, cost per message, bot-token compromise.

### 23. IoT / hardware companion app
- **Must-have:** pairing flow that works first time, firmware updates (signed), offline control, local network fallback, device sharing, factory reset and data wipe, battery/permissions handling (Bluetooth/location).
- **Risks:** device security, supply-chain, regulation on connected devices.

### 24. Local-first / privacy-first tool
- **Must-have:** data stays on device by default, optional encrypted sync, import/export in open formats, clear data model for conflict resolution, backup/restore.
- **Traps:** sync conflicts; recovery without a server; key loss UX.

## 8. Questions every archetype answers

1. What is the **first value moment** and how many steps/seconds away is it?
2. What brings the user back on day 2, day 7, day 30 (the loop)?
3. What does the user have to trust us with (data, money, devices, credentials), and what do we do to deserve it?
4. What happens offline, on a slow network, on an old device?
5. What can go wrong that costs the user money, data or time — and how do they recover?
6. How do we make money, and does the platform allow it?
7. What must we measure from day one to know if it works?
8. Which part is the moat (data, network, workflow depth, brand, distribution)?

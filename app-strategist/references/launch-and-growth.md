# Launch and growth: from the first build to the first thousand users

A good app that nobody can find, install or trust does not exist. This file covers beta,
store submission, legal texts, the launch plan, the marketing site, ASO, growth loops and the
first 90 days. Store rules and legal duties change: confirm each against the current
official page and date it in the brief.

## Contents
1. Readiness: the pre-beta gate
2. Beta programme
3. Store accounts, listings and submission
4. Legal and policy texts
5. The marketing site and the store listing (hand to website-strategist)
6. Launch plan
7. Growth loops and channels
8. The first 90 days: metrics and decisions
9. Support and operations
10. Common launch failures

---

## 1. Readiness: the pre-beta gate

- The aha path works end to end for a stranger without help; first-run measured.
- Account basics: sign-up/in, recovery, **account deletion and data export**, privacy and terms links,
  consent handling, notification settings.
- Crash and error reporting on; analytics events from §14 of the brief firing; consent respected.
- `app-security-checker` focused pass done (permission matrix, response hygiene, money logic,
  debug surface); no debug flags, ports or source maps in the release build; secrets only on the
  server; sandbox keys separate from live.
- Backups and a tested restore; status page/contact for incidents; a kill switch for costly or risky
  features (AI, payments, invitations).

## 2. Beta programme

- **Closed beta** (10–50 people from the persona): TestFlight (iOS), Google Play internal/closed
  testing, web invite codes, a Telegram/Discord test group for bots. Recruit from the radar's
  communities; offer something real in return.
- Instrument the beta: aha rate, time to value, D1/D7 retention, crashes, support questions;
  5–10 recorded interviews; a feedback button in the app.
- Exit criteria written in advance (crash-free sessions, aha rate, P1 bugs = 0, store checklist
  complete, security findings fixed or accepted).
- Google Play personal-developer accounts may have testing requirements before production access —
  verify the current rule when planning timelines.

## 3. Store accounts, listings and submission

- **Accounts**: Apple Developer Program (organisation accounts need a D-U-N-S number and take
  time), Google Play Console (identity verification), Chrome Web Store, Microsoft Store, domain and
  e-mail for the developer identity. Start early — verification can take days or weeks.
- **Listing**: title and subtitle with the main keyword and benefit, keywords field (Apple),
  short and long description (Google), screenshots that tell the story in order (aha first), a
  15–30 s video, localised text for each market, an icon legible at 48 px, category and age
  rating, support URL and privacy URL, release notes.
- **Privacy declarations**: Apple privacy "nutrition labels" and Google "Data safety" must match
  what the app and its SDKs really collect; list every SDK's data; privacy manifests/required
  reason APIs where Apple demands them.
- **Review preparation**: demo account with data, notes explaining non-obvious features,
  permissions justification, working backend during review, subscription terms visible, account
  deletion available in-app, sign-in options compliant with the current guidelines.
- **Subscriptions and in-app purchases**: products configured and approved with clear price, period,
  trial and cancel info; restore purchases button; server-side validation; family-sharing and
  regional pricing decisions.
- **Common rejections**: crashes, placeholder content, broken links, missing privacy policy or
  deletion path, unclear permissions, misleading claims, payment-rule violations, copycat design,
  incomplete login for reviewers, health/finance claims without basis.

## 4. Legal and policy texts

Prepare (and have a lawyer review for regulated or high-risk categories): **privacy policy**
(controller, purposes and legal bases, categories, recipients/processors, transfers, retention,
rights, contact, DPO if required), **terms of service**, **cookie/consent** text for web parts,
**subscription terms** (billing cycle, renewal, cancel, refund), **acceptable use** for UGC or AI
tools, **DPA and sub-processor list** for B2B, **security overview** for B2B buyers, **AI notices**
(use of AI, data handling), children's-data statements, accessibility statement, imprint/company
data where required. For consumer sales add withdrawal information; for digital content the consent
to start delivery. Keep texts consistent with store privacy labels and the real data flows.

## 5. The marketing site and the store listing (hand to website-strategist)

Pass `APP-BRIEF` §0–§3 and §17 to `website-strategist`: it will research the category's
sites, write the page architecture (hero with the promise and the aha, demo/video, how it works,
proof, pricing, security/privacy, FAQ, download buttons, comparison pages, docs), the keyword plan,
and the store-listing copy. The site hosts the **privacy policy, terms, support and deletion
instructions** URLs the stores require, and universal links/app-site association files.

## 6. Launch plan

- **Soft launch** in one market/segment with the full instrumentation; fix the top three
  retention leaks before spending on acquisition.
- **Launch assets**: demo video, screenshots, press kit, short founder story, comparison table
  (honest), a Product Hunt/Hacker News/Reddit/community post tailored to each audience's rules (no
  spam; disclose you're the maker), a launch e-mail to the waitlist, influencer/partner outreach with
  clear disclosure.
- **Timing**: avoid store review crunch holidays; stagger the launch so support can cope; plan the
  first-week monitoring rota.
- **Waitlist**: if used, the promise, honest timeline and a referral mechanic without fake counters.

## 7. Growth loops and channels

Choose the loop that fits the product, test one at a time:
- **Product-led loops**: sharing outputs (links, reports, exports with a small "made with"), invites
  that give the inviter value, collaboration, templates marketplace, public profiles.
- **Content/SEO**: guides, comparisons ("X vs Y", "alternatives"), calculators, integrations
  pages, programmatic pages only with unique value.
- **Store (ASO)**: keyword research from the radar, A/B tests of screenshots/icons, ratings prompts
  after success moments (not at launch), localised listings, review responses.
- **Community and partnerships**: where the persona already gathers; integrations with larger
  products' marketplaces; affiliates/resellers for B2B.
- **Paid**: only after retention and payback are known; track CAC against LTV with the real funnel.
- **Lifecycle messaging**: onboarding sequence, activation nudges, win-back — with consent, caps and
  one-tap opt-out.

## 8. The first 90 days: metrics and decisions

Weekly review of the metric tree: acquisition → activation → retention cohorts → revenue →
referral, plus the guardrails. Decision rules agreed in advance: pivot/persevere thresholds for the
aha rate and D7 retention; which experiment next; which complaint class to fix first; when to
add the next slice or the next platform; when to raise prices or change the paywall. Keep a
changelog and share it with users — it doubles as a trust signal and SEO content.

## 9. Support and operations

A single support channel at first (e-mail/in-app/community), response-time promise, templates for
the top 10 questions, bug triage rule, incident process and status updates, refund policy applied
consistently, data-request handling (access, deletion) within legal deadlines, security contact
(`security.txt`) and a vulnerability-report path, on-call expectations proportionate to the stage.

## 10. Common launch failures

- Launching before the aha path takes < 5 minutes for a stranger.
- Ask for permissions and accounts before value.
- Store labels that don't match the SDKs' real data collection.
- Subscription terms hidden; trial that surprises; cancel that is hard.
- Debug builds, test keys or staging URLs in the release.
- No monitoring on day one; no rollback path.
- Counting downloads instead of activated users.
- Spending on ads before retention is fixed.
- Support left to the founder's inbox with no templates.

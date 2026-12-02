# Platform and stack choice

Choose from the product, not from fashion: who the users are, which devices they hold, what
the core loop needs from the device (camera, Bluetooth, background work, offline, files,
notifications), how fast you must ship, who will maintain it, and what the stores and
regulators allow. Every choice records the **alternative** and the **trigger** that would
change it. Versions, prices, limits and store rules move: confirm the current state on the
vendor's pages and date it.

## Contents
1. The decision order
2. Platform matrix
3. Stack options by platform
4. Backend: BaaS, custom, serverless
5. Database, search, files, realtime
6. Authentication and authorisation
7. Payments and store rules
8. Push, e-mail, SMS, in-app messaging
9. AI features
10. Offline and sync
11. Hosting, environments, CI/CD, observability
12. Cost model
13. Decision record template

---

## 1. The decision order

1. **Distribution and device needs** → platform (§2).
2. **Team and speed** → stack (§3).
3. **Data shape and trust model** → backend, database, auth (§4–§6).
4. **Money and rules** → payments and store policies (§7).
5. **Operations** → hosting, observability, cost (§11–§12).
Write each as a decision record (§13) with alternatives and triggers.

## 2. Platform matrix

| Platform | Choose when | Avoid when | Notes |
|---|---|---|---|
| **Web app** (responsive SPA/SSR) | the loop works in a browser; fast iteration; B2B; sharing links; SEO matters; no device APIs beyond camera/mic/notifications | needs deep background work, Bluetooth, system integration, store discovery | cheapest to ship; same codebase as marketing site possible |
| **PWA** (installable web app) | web app that benefits from home-screen install, offline cache, push (limited on iOS compared with Android — verify current support) | needs full background tasks or store presence | a stepping stone, not a replacement for native when store distribution is the strategy |
| **Native iOS / Android** (Swift, Kotlin) | best performance and platform feel; heavy device APIs (camera pipelines, AR, health, widgets, Live Activities, background); single platform first | small team targeting both platforms quickly | highest cost per platform; best access to new OS features |
| **Cross-platform mobile** (React Native/Expo, Flutter, Kotlin Multiplatform, .NET MAUI) | one team ships iOS + Android; UI is mostly standard; web skills (React Native) or custom rendering (Flutter) | very platform-specific UX or bleeding-edge OS APIs | check the plugin ecosystem for each device API you need |
| **Desktop** (Electron, Tauri, native, .NET) | professional workflows, file system, long sessions, system tray/shortcuts; offline/local-first | consumers who won't install; tiny utilities better as web | Tauri = small binaries and Rust backend; Electron = web stack, larger, mature; sign and notarise; secure IPC |
| **Browser extension** | the product lives inside other sites (capture, augment, automate) | needs heavy backend UI | manifest v3 limits; store review; permissions scare users |
| **Bot / mini app** (Telegram, Discord, Slack, WhatsApp) | the audience already lives in the messenger; low-friction onboarding | rich UI needs; platform dependence is a business risk | webhooks, signed requests, validated init data, rate limits |
| **CLI / SDK / API** | developers are the users | non-technical users | docs and DX are the product |
| **Hybrid**: web app + companion mobile/extension/bot | the main workflow is on the web; mobile does capture/notify | — | design the API first so every client shares it |

Rule of thumb: **start with the platform where the first aha moment is cheapest to deliver**,
add others when the loop is proven and the API is stable.

## 3. Stack options by platform

State a default and one alternative; both must fit the team's skills. Examples (confirm current
versions and ecosystem health):

- **Web app**: Next.js / Remix / SvelteKit / Nuxt / Astro (+ islands) with TypeScript; or
  server-rendered Rails/Laravel/Django for forms-heavy back-offices; tRPC/REST/GraphQL; Tailwind
  or CSS modules over design tokens; TanStack Query; Playwright for E2E.
- **Mobile**: React Native + Expo (EAS builds/updates) for web teams; Flutter for custom UI;
  Swift/SwiftUI + Kotlin/Compose when native depth matters; shared backend API.
- **Desktop**: Tauri (Rust + web UI) or Electron (web stack); secure defaults (contextIsolation,
  narrow preload API, signed auto-update).
- **Extension**: WXT/Plasmo or plain manifest v3 with TypeScript.
- **Bot**: Node/Python framework for the messenger's API (grammY, telegraf, discord.js,
  Bolt for Slack), a queue for outgoing messages, a database for state.
- **Backend languages**: TypeScript/Node (shared types with the front end), Python (data/AI),
  Go (services, performance), Rust (safety/performance-critical), PHP/Laravel or Ruby/Rails for
  fast CRUD products, .NET for Microsoft shops.

## 4. Backend: BaaS, custom, serverless

| Option | Choose when | Watch-outs |
|---|---|---|
| **BaaS** (Supabase, Firebase, Appwrite, Convex, PocketBase) | MVP speed, small team, standard auth/DB/files/realtime | the security rules *are* the backend (RLS/rules must be tested); vendor lock-in; complex business logic needs functions |
| **Custom backend** (Node/Go/Python + Postgres) | complex domain logic, multi-tenancy, compliance needs, long-lived product | more to build and operate; invest in tests and observability |
| **Serverless/functions** (Cloudflare Workers, Vercel/Netlify functions, AWS Lambda) | spiky load, event-driven, small APIs | cold starts, limits, local-dev parity, distributed debugging |
| **Self-hosted open source** (Directus, Strapi, Hasura…) | data-owner constraints | operations burden, upgrades |
| **Low-code** (Retool, Airtable, Notion DB…) | internal tools, validation | limits on logic, permissions, cost at scale |

Default for an MVP with relational data and roles: **Postgres** (managed) behind a typed API,
or Supabase when its RLS model fits the permission matrix. Decide where **business rules**
live (server code, database constraints, policies) and keep money/permission logic out of
clients.

## 5. Database, search, files, realtime

- **Database**: relational (Postgres) by default for transactional data with relationships;
  document stores for flexible blobs; time-series for metrics/telemetry; SQLite for local-first
  and embedded; Redis for caches/queues/rate limits. Migrations versioned; constraints
  (`CHECK`, `UNIQUE`, FKs) enforce invariants.
- **Search**: Postgres full-text first; Meilisearch/Typesense/Elasticsearch/Algolia when relevance,
  typo tolerance and facets matter. Respect per-tenant filtering in the index.
- **Files**: object storage (S3/R2/GCS) with pre-signed, short-lived, scoped URLs; antivirus/
  type checks; image/video processing as jobs; CDN with private-cache rules.
- **Realtime**: WebSocket/SSE/managed (Ably, Pusher, Supabase Realtime) — authorise per channel;
  fall back to polling; presence and rate limits.
- **Jobs and schedules**: a queue (BullMQ/SQS/Cloud Tasks/Temporal/Inngest) with retries,
  idempotency and dead-letter handling; cron endpoints protected by secrets.

## 6. Authentication and authorisation

- **Authentication**: use a proven service or library (Clerk, Auth0, Supabase Auth, Firebase Auth,
  Keycloak, Better Auth/Lucia-style libraries, platform sign-in: Apple/Google); passkeys and
  magic links before passwords; MFA for admin and money; session lifetime and revocation;
  device list; account recovery designed carefully (it is the weakest link).
- **Apple rule to verify**: apps offering third-party social sign-in may need to offer Sign in
  with Apple or an equivalent privacy-preserving option — check the current guideline.
- **Authorisation**: write the permission matrix first (`architecture-brief.md` §3); enforce on the
  server per action **and** per object/tenant; deny by default; test it as a matrix.
- **B2B**: organisations, invitations, roles, SSO/SAML/SCIM for larger customers (later),
  audit log, API keys with scopes.
- **Secrets**: a secret manager; never in the client; rotation plan.

## 7. Payments and store rules

Rules differ by platform and region and have been changing; **always verify the current
guidelines and dates** before promising a model.

- **Digital goods and subscriptions in iOS/Android apps** generally must use the store's billing
  (in-app purchase), with commissions; exceptions and external-link/payment allowances have been
  introduced and litigated in some regions (e.g. recent court-ordered changes in the US, and
  EU rules under the DMA) and may be partial or in flux — check Apple's App Store Review
  Guidelines and Google Play's payments policy for the markets you ship to, and decide whether
  to sell through the store, the web, or both.
- **Physical goods and services** consumed outside the app typically use ordinary payment
  providers (Stripe, Adyen, Przelewy24, PayU, Tpay, Autopay, BLIK), Apple Pay/Google Pay.
- **Web apps / B2B**: Stripe Billing, Paddle or Lemon Squeezy as merchant of record (VAT/OSS handled),
  invoices (and KSeF through the accounting system for Polish B2B), dunning, trials, proration.
- **Subscription management**: RevenueCat (or similar) to unify store and web entitlements; server-side
  receipt/transaction validation; entitlement computed on the server; webhooks verified.
- **Marketplaces**: Stripe Connect or a payment institution; KYC, payouts, tax forms.
- **Testing**: sandbox accounts, test clocks, store sandbox testers; refund and chargeback paths.

## 8. Push, e-mail, SMS, in-app messaging

Push: APNs/FCM (via Expo/OneSignal/Firebase), token lifecycle, topics, quiet hours, deep links.
E-mail: a transactional provider (Postmark/SES/Resend/Brevo), SPF/DKIM/DMARC, suppression lists.
SMS: only where value is high (cost, regulation, opt-in). In-app messaging for announcements.
Respect consent and legal bases; transactional ≠ marketing; unsubscribe where required.

## 9. AI features

Decide per feature: **hosted API vs on-device vs self-hosted model**, latency, cost per request,
privacy (what leaves the device), data processing agreements, retention and training opt-out,
rate limits and per-user budgets, fallback behaviour, evaluation set and regression tests,
prompt/response logging with redaction, safety filters, human review for high-stakes output,
provider outage handling, and the model-agnostic interface that lets you switch providers.
Never put provider keys in a client; route through your backend. Tools given to a model run with
the **user's** permissions and validate their arguments like any API.

## 10. Offline and sync

Choose per entity: **online-only**, **cached read**, **queue-and-sync writes**, or **local-first
with CRDT/merge**. Define the conflict rule (last-write-wins with timestamps vs field-level merge
vs user resolution), idempotent operations with client-generated ids validated by the server,
sync status in the UI, resumable uploads, storage limits, migrations of local schemas, and
the data-wipe path at logout. Test with airplane mode, flaky networks, two devices editing.

## 11. Hosting, environments, CI/CD, observability

- **Environments**: local (isolated data), staging (production-like, sandbox keys), production;
  config via env/secret manager; feature flags for risky changes.
- **Hosting**: PaaS (Vercel, Netlify, Render, Fly.io, Railway, Heroku-likes) for speed; cloud
  (AWS/GCP/Azure) for control; EU region for EU data where it matters; backups with tested
  restores; infrastructure as code once it hurts to do by hand.
- **CI/CD**: build, test, lint, type-check, dependency audit, migrations, deploy previews, rollbacks;
  mobile: signing, staged rollouts, OTA updates within store rules.
- **Observability**: structured logs without secrets, error tracking (Sentry-like) with
  PII scrubbing, metrics and alerts for the North Star inputs and guardrails, uptime/status page,
  audit log for sensitive actions.

## 12. Cost model

Show the owner the **shape** over 24 months (labelled estimate, vendor pages dated):
developer accounts (Apple, Google), cloud/BaaS, database, storage/CDN, AI/API usage, e-mail/SMS/
push, payment and store fees, monitoring, domain/DNS, code signing, legal texts, design, testing
devices, support, and development time. Identify the cost that grows with usage (AI tokens, SMS,
storage, egress) and the guardrail that caps it.

## 13. Decision record template

```markdown
### Decyzja: <temat> (<RRRR-MM-DD>)
- **Wybór:** …
- **Dlaczego (z produktu i radaru):** …
- **Alternatywy:** <A — kiedy lepsza>, <B — kiedy lepsza>
- **Koszt i ryzyko:** …
- **Próg zmiany:** <co się musi stać, żeby przejść na alternatywę>
- **Źródła:** nr …
```

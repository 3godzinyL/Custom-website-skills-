# App monetisation and payments (web apps, SaaS, mobile, desktop, bots)

Used by app-strategist and website-strategist when the product is an application. Store rules and commissions changed
several times in recent years and differ by region; **read the current store guidelines on the day of the decision** and date
the finding. Not legal advice.

## Contents
1. Choose the model
2. Where the payment happens
3. Web app and SaaS
4. Native mobile apps
5. Desktop apps, browser extensions, bots
6. Licence and entitlement design
7. Checklist

## 1. Choose the model

| Model | Fits | Needs |
|---|---|---|
| One-time purchase / licence | tools, desktop software, templates | licence key delivery, updates policy |
| Subscription | SaaS, content, communities | billing, dunning, cancellation, invoices |
| Usage-based | APIs, AI products | metering, limits, prepaid credits |
| Freemium | wide funnel | clear limits, upgrade moments |
| Marketplace/commission | two-sided platforms | split payments, payouts, KYC (regulated: verify) |
| Ads / affiliate | content apps | consent and privacy work |
| Donations / support | open source, creators | a support platform |

## 2. Where the payment happens

| Product | Usual route |
|---|---|
| Web app / SaaS | a gateway with billing (Stripe Billing, PayU/Autopay recurring) or a merchant of record (Paddle, Lemon Squeezy) |
| Native app, digital goods or subscriptions | the store's billing (Apple, Google) is generally required for digital goods; regional exceptions and alternative billing exist in some markets; verify |
| Native app, physical goods or real-world services | normal gateways, not store billing |
| Desktop app | licence server + gateway or MoR; never trust the client |
| Bot or trading tool | licence/subscription through a gateway or MoR; add risk disclosures (regulated areas: verify) |

## 3. Web app and SaaS

- Entitlements change only from **verified webhooks**; the app reads entitlements from its own database, not from the
  browser. Idempotent handling (`integration-recipes.md`).
- Plans, trials (card upfront or not), proration, upgrades and downgrades, failed-payment retries, grace period, tax
  and invoice data, customer portal, and a cancellation as easy as signing up.
- Pricing page patterns: three plans, highlighted middle, yearly toggle with the saving, FAQ (website-design `site-patterns.md`).
- Seller status: a registered business is typically needed for Stripe in Poland; a MoR can fit an individual (verify)
  (`no-company.md`).

## 4. Native mobile apps

- Digital goods inside the app: expect store billing and commissions; reader-style or external-link exceptions are
  region- and category-specific and changed recently: **look up the current rules for the target regions**.
- Receipts are validated server-side (store server notifications), not in the app.
- Subscriptions on the web and in the app need a single entitlement source (the backend), with the store as one of the
  payment channels.
- Plan the review risk: payment flows and descriptions must match the store guidelines.

## 5. Desktop apps, browser extensions, bots

- A licence server issues short-lived tokens; the client holds no secrets; offline grace is bounded.
- Payments through a hosted page; the licence is emailed and also available after login.
- For bots that trade or move money: custody and keys stay with the user (read-only or trade-only keys, no withdraw
  rights), clear risk statements, no promises of returns; the legal status of the offer is a separate check.
- Electron/Tauri apps open the hosted payment page in the system browser.

## 6. Licence and entitlement design

One table in the backend: `entitlement(user_id, plan, status, valid_until, source, external_id)`; written only by webhook
handlers; read by the app on every protected call; admin changes are logged. Cover refunds, chargebacks, plan changes,
trial end, and manual grants.

## 7. Checklist

- [ ] Model and route chosen, with the second option and the trigger to switch.
- [ ] Store rules for each target region read and dated (mobile).
- [ ] Billing provider eligible for the seller status.
- [ ] Entitlements only from verified events; idempotency in place.
- [ ] Tax, invoices and the customer portal covered.
- [ ] Refund, dispute and cancellation flows tested.

# Legal and tax quick map for selling online (Poland/EU)

A map of **what to check**, not advice. Each line needs the current rule from the official source and a date before it
goes to a client; say "do weryfikacji" when not checked. Sources to use: podatki.gov.pl, biznes.gov.pl, ksef.podatki.gov.pl,
uokik.gov.pl, the text of the law, the payment operator's terms, an accountant.

## Contents
1. By seller status
2. Consumer duties (B2C)
3. Invoices, receipts, VAT, KSeF
4. Digital goods and cross-border
5. Data and cookies
6. Marketplaces and platforms
7. Checkout wiring that the law touches

## 1. By seller status

| Status | What to verify |
|---|---|
| Private sale | when occasional sale becomes regular business activity; platform rules |
| Unregistered activity | the quarterly limit (10 813,50 zł in 2026), 60-month condition, 7-day registration after exceeding, records, PIT (`no-company.md`) |
| JDG | tax form, ZUS, VAT status (exemption limit and conditions: verify the current figure), invoices, accounting |
| Company | as above plus company law duties; payment operator onboarding documents |

## 2. Consumer duties (B2C)

- **Regulamin** and clear pre-contract information: total price with taxes and delivery, delivery time, payment methods,
  the seller's identity and contact, complaint procedure, returns.
- **Right of withdrawal** (14 days for distance sales) with exceptions (custom items, sealed hygiene goods, some digital
  content with prior consent): wording and the withdrawal form; the EU "withdrawal function" for online interfaces starts
  to apply in 2026 (directive 2023/2673; the Polish transposition status was unsettled at last check: verify).
- **Omnibus:** show the lowest price from the last 30 days next to a price reduction.
- **Button wording:** the order button says it obliges to pay ("Zamawiam i płacę").
- **No dark patterns:** pre-ticked extras, hidden fees, fake urgency or fake reviews are unlawful practices.
- **GPSR:** product safety information and the responsible economic operator for products sold in the EU.
- **Accessibility:** the European Accessibility Act affects many online shops from June 2025 (verify scope and exemptions).

## 3. Invoices, receipts, VAT, KSeF

- Invoice on request and when a business buyer gives a NIP; VAT rates and place of supply by product and buyer.
- **Cash register obligations** for online sales depend on the payment and delivery form and on exemptions: verify per
  case with an accountant.
- **KSeF** (structured e-invoices): issuing became mandatory in stages in 2026 (large taxpayers from 1 February 2026,
  others from 1 April 2026, the smallest from 1 January 2027, as checked on 2026-12-01); receiving from February 2026 for
  all. Confirm which stage applies to the seller and the accounting tool.
- Payment operators settle in batches: reconcile payouts with orders (reference = order id) and keep operator fees as costs.

## 4. Digital goods and cross-border

- VAT on digital services to EU consumers follows the buyer's country (OSS scheme); a merchant-of-record platform
  usually handles it, a gateway does not.
- Prior consent and acknowledgement to lose the withdrawal right for immediate digital delivery must be captured and logged.
- Sales outside the EU, sanctions and export rules, and platform terms for restricted goods: verify.

## 5. Data and cookies

- Privacy policy naming the processors (payment operator, e-mail, analytics, shipping), a legal basis per purpose, retention.
- Cookie consent before non-essential cookies (analytics, ads, chat), consent logging, cross-domain consent when the shop
  is on another domain (website-strategist `shop-connect-site.md`).
- Payment data stays with the operator; never log card data or full secrets.

## 6. Marketplaces and platforms

Their terms bind you: fees, payout delays, account suspension, restricted categories, withdrawal handling, and price
parity clauses. Keep your own customer list where the terms allow.

## 7. Checkout wiring that the law touches

Checkbox for the regulamin (not pre-ticked), privacy notice link, marketing consent separate and optional, price breakdown
before payment, order confirmation e-mail with the contract terms, a visible contact and complaint route, invoice data
fields with NIP validation, withdrawal information in the confirmation. See website-design `shop-ux.md` for the UI and
website-maker `shop-build.md` for the server side.

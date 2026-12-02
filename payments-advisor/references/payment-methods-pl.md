# Payment methods and operators for Poland/EU

Researched 2026-12-02 (operator docs and 2026 comparisons). Fees below are **orientation from a single 2026
comparison (grade C) and vendor pages**; always read the operator's current price list before quoting a number to a
client, and write the date next to it.

## Contents
1. Methods buyers expect in Poland
2. Operators (gateways and aggregators)
3. How to choose an operator
4. Integration styles
5. Orientation on costs
6. Presenting methods on the site (pointer)

## 1. Methods buyers expect in Poland

| Method | What it is | Notes for sellers |
|---|---|---|
| **BLIK** | code from the banking app (Level 0), or one-click; dominant for Polish online payments | first in the list for Polish B2C; two integration forms: redirect/hosted and a code field in your checkout; handle timeouts and a rejected code |
| **Pay-by-link transfers** (przelew natychmiastowy) | the buyer picks a bank and pays through a redirect | works without cards; widely used |
| **Cards (Visa, Mastercard)** with 3-D Secure | via the gateway's hosted fields or page | fees and chargebacks; needs a registered business with most providers |
| **Apple Pay, Google Pay** | wallets on top of cards | high mobile conversion; enable through the gateway |
| **Traditional transfer** | the buyer sends money manually | needs manual matching; ok for B2B and first orders |
| **Cash on delivery** (pobranie) | pay the courier | shrinking, costly, more returns; offer only if the audience expects it |
| **Instalments and BNPL** (mRaty, PayPo, Twisto/others, Klarna in some shops) | split payment | for higher baskets; separate contracts and fees |
| **PayPal** | wallet | needed for some international buyers |
| **Subscriptions** | recurring cards or BLIK recurring | needs gateway support and clear cancellation |

## 2. Operators (gateways and aggregators)

| Operator | Seller type | Strengths (source, grade) | Notes |
|---|---|---|---|
| **Przelewy24 (P24)** | registered business | very wide method list, BLIK One Click, merged with Dotpay in 2021 (B) | official REST API with transaction verification; popular plugin support |
| **Tpay** | registered business only (A: Tpay FAQ) | simple registration, plugins for WooCommerce/PrestaShop, instalments (B) | no offer for private persons |
| **PayU** | business; limited amounts before verification (C) | strong in e-commerce, recurring payments, settlements D+1 (B) | OAuth-based REST API |
| **Autopay (Blue Media)** | business; also powers Shoper Płatności for unregistered activity (A/C) | subscriptions, instalments, automatic settlements | Blue Media and Autopay are the same company |
| **Paynow (mBank)** | business | simple REST API, HMAC signatures, BLIK and transfers (A: docs.paynow.pl) | good for custom integrations |
| **Stripe** | registered business in Poland (A) | best developer experience, Checkout and Billing, cards, wallets, BLIK, Przelewy24 | Przelewy24 via Stripe has its own onboarding requirements (A) |
| **Worldline / eService, imoje (ING), SumUp, Adyen** | business | bank-grade or enterprise features | for larger volumes or specific needs |
| **HotPay** | **unverified** (D) | | see `no-company.md`; confirm eligibility, API and signature rules in writing before use |
| **Shoper Płatności × Autopay / Przelewy24** | inside a Shoper shop | no platform commission on those payments, activation fee stated by Shoper (C) | the only route confirmed in this research for unregistered sellers (no cards) |
| **Shopify Payments** | not available in Poland per recent statements (C/D) | | on Shopify use an external gateway; surcharges apply (C) |

## 3. How to choose an operator

1. **Eligibility first** (`no-company.md`): can this seller sign up at all?
2. **Methods that matter for the audience:** BLIK + transfers for Polish B2C; cards + wallets for international buyers
   and subscriptions; instalments for high baskets.
3. **Fit with the platform or stack:** ready plugins (WooCommerce, PrestaShop, Shoper, IdoSell) or a clean API (Stripe,
   Paynow, P24) for custom builds.
4. **Settlement:** speed of payouts (D+1, D+2), currency, fees for refunds.
5. **Cost:** compare at the client's real volume (see §5); count fixed fees, per-transaction fees by method, refund and
   chargeback fees, platform surcharges.
6. **Risk and support:** reliability, Polish support, sandbox quality, notification retries, documentation.
7. **Two operators** are worth considering for shops above a few hundred orders a month (a fallback and a negotiation
   position); small shops start with one.

## 4. Integration styles

| Style | What the buyer sees | When |
|---|---|---|
| **Payment link / buy button** | the operator's hosted page | smallest sellers, fastest start |
| **Hosted checkout / redirect** | the shop → provider page → back | default for custom shops; least PCI and security work |
| **Embedded fields** (cards, BLIK code) | payment inside your page | better UX, more responsibility; use provider-hosted fields only |
| **Platform-native** | the platform's own payment step | ready-made shops |
| **API + webhooks only** | your UI, server-side calls | custom flows, subscriptions, marketplaces |

Whatever the style, the **order is paid only after a verified server-side notification** (`integration-recipes.md`).

## 5. Orientation on costs

(One 2026 comparison blog, grade C; verify.) Typical per-transaction costs quoted for Polish operators: BLIK about
0.8–1.1 %, cards from about 1.4–1.6 % plus a small fixed amount, pay-by-link about 1.2–1.7 %; Tpay with no subscription,
Przelewy24 with an optional subscription that lowers BLIK rates; for small volumes (under about 30 000 zł a month) the
no-subscription operators usually win, above about 50 000 zł a month a subscription can pay for itself; differences are
small, so user experience, support and integration effort often decide. Shoper states payment activation as a
one-time fee and no platform commission on its own payment systems; Shopify's external-gateway surcharge and paid
integrations are stated by a competitor's comparison (C), so confirm on Shopify's pricing page.

Format for the client: "orientacyjnie X % + Y zł (źródło, data), sprawdź cennik operatora; policzyłem dla 20 zamówień
po 150 zł miesięcznie."

## 6. Presenting methods on the site

Order, logos, redirect and return pages, BLIK field states, trust cues and error recovery are in website-design
`payment-ux.md`. Logos come from the operators' official brand kits and respect their rules.

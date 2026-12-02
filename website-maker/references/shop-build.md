# Building the shop: from the commerce decision to a verified checkout

Use this when the SITE-BRIEF (§10b "Sprzedaż i połączenie ze sklepem") or the user's request
includes selling. The strategist decided the model, the platform and the architecture
(A–G, `website-strategist/references/shop-connect-site.md`); this file says what **you build or
configure** for each, how to keep money logic safe, and how to prove the checkout works. Without
a brief, run the lighter version of the decision yourself (ask the six questions in §1) and state
your assumption.

## Contents
1. If there is no commerce decision yet
2. What you build, by architecture
3. Custom shop (E, and the server-side part of C/D): the build
4. Platform shops (A, B, F): theme, content and glue
5. Payments, shipping, invoices (Polish defaults)
6. The order state machine and webhooks
7. Slices for a shop
8. Money-logic checklist (the self-check)
9. Shop verification before launch
10. Placeholders and content for the shop

---

## 1. If there is no commerce decision yet

Ask, in one message (≤ 6 questions): what is sold (physical / digital / service / subscription)
and how many items with variants; where sold today (Allegro, social, in person); how orders are
fulfilled and invoiced (programme, KSeF); which payments and deliveries are a must (BLIK, InPost,
COD); markets (PL / EU) and languages; who maintains it and the budget shape (monthly fee vs
build cost). Then recommend per `shop-platforms.md` of website-strategist (or its short form: ≤ 20
products → payment links/checkout; standard physical shop with a non-technical owner → hosted
platform; distinctive UX or special flows → custom/headless) and say what would trigger a change.

## 2. What you build, by architecture

| Arch. | You build / configure | You do **not** build |
|---|---|---|
| **A** shop is the site | theme from the design system, product/collection templates, pages and blog, navigation, checkout customisation within platform limits, apps minimal, legal pages, redirects, SEO | the commerce engine |
| **B** subdomain shop | the marketing site (option 1–2), the shop theme in the same tokens, header/footer sync, DNS notes, cross-domain consent and analytics, UTM pass-through | the commerce engine |
| **C** embedded cart/buttons | product components, payment links or Checkout Sessions, thank-you page that grants nothing, **server webhook** (if fulfilment is automated), `client_reference_id` tie-in | stock/shipping engine |
| **D** headless | storefront (SSR/ISR), product and cart modules against the commerce API, revalidation webhooks, account area, SEO and structured data, error and outage fallbacks | pricing logic (the engine owns it) |
| **E** custom shop | everything in §3 | — |
| **F** WooCommerce | hardened WordPress, light theme from tokens, payment/shipping/invoice plugins configured, caching exclusions, staging copy | — |
| **G** proxy under `/sklep` | the edge/proxy rules, link rewriting, cookie and redirect handling, tests across payment returns | the platform shop |

## 3. Custom shop: the build

**Data model** (money in integer minor units + currency; UUID ids; timestamps in UTC):
`products`, `variants` (sku, price_cents, currency, stock, weight, attributes), `collections`,
`carts` + `cart_lines`, `orders` + `order_lines` (price **snapshot**), `payments` (provider,
provider_id, amount_cents, status), `refunds`, `shipments` (carrier, label, tracking),
`invoices` (number, kind, totals, external id/KSeF ref), `discount_codes` + `redemptions`
(`UNIQUE(code_id, user_id)`), `customers` and `addresses`, `events` (processed webhook ids),
`audit_log`.

**Server logic** — the only place money is computed:
1. `priceOrder(lines, codes, destination, customer)` → `{ lines, subtotal, discount, shipping, tax, total, currency }`,
   deterministic, covered by table-driven tests (rounding, VAT, thresholds, code rules).
2. `createCheckout(cartId)` → locks the cart, snapshots lines and totals into the order,
   reserves stock with an expiry, creates the provider session/payment with the order total.
3. **Webhook handler** per provider: signature on the raw body, amount/currency/order id equal to
   the snapshot, idempotent by event id → `paid`; failures/expiry → release stock.
4. **Order transition function** with a table of legal moves and the actor/event for each.
5. **Fulfilment**: staff marks packed/shipped; carrier API creates labels; tracking e-mails.
6. **Refunds**: staff-only, ≤ paid − refunded, through the provider API, status from the webhook;
   entitlements, stock and points adjusted; credit note issued.
7. **Invoices**: sequential numbering, VAT per line, NIP for B2B, integration with the
   accounting system (KSeF through it); invoice PDFs behind ownership checks.

**API surface** (contract first): `GET /api/products`, `GET /api/products/:slug`,
`POST /api/cart/lines` (id, qty), `PATCH /api/cart/lines/:id`, `POST /api/cart/discount` (code),
`POST /api/checkout` (address, shipping key, consents), `GET /api/orders/:token` (guest lookup by long
token), webhook routes (`/webhooks/<provider>`), admin routes behind roles and 2FA. Input schemas
with bounds; unknown fields stripped; errors with one envelope.

**Frontend**: product page with variant selection, availability and delivery date; cart drawer or
page with live server totals; checkout with guest option, address with validation, InPost locker
widget, payment methods (provider-hosted fields/redirect), order summary with the total price
including delivery and the clearly labelled order button; thank-you page that only displays state;
account area (orders, addresses, invoices) with ownership checks.

## 4. Platform shops (A, B, F): theme, content and glue

- Build the theme or template set from `DESIGN-SYSTEM.md` tokens (fonts with Polish characters,
  spacing, radii, states, motion); test product page, collection, cart, checkout (as far as the
  platform allows), account and emails at 360/768/1280.
- Content: product copy and photos (shot list), size/spec tables, delivery and returns pages, FAQ,
  regulamin and privacy pages from lawyer-reviewed templates, Omnibus price display, GPSR fields.
- Settings: payment methods (BLIK, P24, PayU/Tpay, cards, Apple/Google Pay), shipping zones and
  rates (InPost, courier, pickup, free-shipping threshold), taxes and VAT OSS, order e-mails in
  Polish, invoice/accounting connector, roles and 2FA for staff, backups/export schedule.
- Glue you may write: a small server or edge function for webhooks to the accounting/CRM tools,
  feed generation for Merchant Center, a "product from the shop" component for the marketing
  site (API read + cache + revalidation), consent and analytics wiring, redirects map.
- Keep apps/plugins minimal; each one is a script, a cost and a risk; record versions and what
  each does in `SITE-PLAN.md`.

## 5. Payments, shipping, invoices (Polish defaults)

Gateway code, signature verification, idempotency, BLIK and the wiring test: `integration-recipes.md`. Which route and operator suit the seller (including
sellers without a company): payments-advisor `decision-guide.md` and `no-company.md`. The payment screens: website-design `payment-ux.md`.

- **Payments**: BLIK first; Przelewy24 / PayU / Tpay / Autopay or Stripe (cards, BLIK, P24, Apple/
  Google Pay where available for the account); BNPL optional (PayPo, Twisto, instalments) above
  an order value where the audience uses it. Payment page hosted by the provider; card data never
  touches your server. Confirm method availability for the owner's account and country.
- **Shipping**: InPost Paczkomaty (map widget, labels via ShipX or an aggregator such as Furgonetka/
  Apaczka/BaseLinker), courier, pickup; delivery date shown ("dostawa jutro"); returns labels.
- **Invoices/tax**: NIP and VIES for B2B, VAT OSS for EU B2C, invoices via an accounting tool
  (Fakturownia, inFakt, wFirma, iFirma, Subiekt/Comarch) that handles KSeF for the owner's category;
  correct credit notes on refunds.
- **Legal at checkout**: total price with delivery and taxes before ordering, order button wording,
  links to regulamin, privacy and withdrawal information, confirmation e-mail on a durable medium,
  lowest-price-in-30-days display with discounts, GPSR data, unticked consents; check the status of
  the EU withdrawal-function requirement and provide an easy withdrawal path.

## 6. The order state machine and webhooks

```
created ──checkout()──▶ awaiting_payment ──webhook ok──▶ paid ──pack──▶ fulfilled ──ship──▶ shipped ──deliver──▶ delivered
   │                         │ expire/cancel                │ refund                              │ return
   └─cancel──▶ cancelled ◀───┘                              └─▶ partially_refunded / refunded ◀────┘
Illegal: created→paid (no webhook), cancelled→paid, shipped→awaiting_payment, any→refunded for more than paid.
```
Rules: transitions only through one function; webhooks idempotent and reconciled by a periodic
job against the provider; reservations expire; every transition is written to `audit_log`; the
return URL after payment shows the status and changes nothing.

## 7. Slices for a shop

1. **See and buy one product end to end** (sandbox): product page → cart → checkout → provider →
   webhook → paid → confirmation e-mail → order visible in admin. (Visible and usable immediately.)
2. Catalogue: collections, variants, search/filters, images; stock and reservations.
3. Discounts and free-shipping rules; quantities and price rules with their tests.
4. Shipping: methods, InPost widget, labels, tracking e-mails.
5. Accounts and guest lookup; invoices and accounting export; returns/withdrawals.
6. Admin: orders, refunds, stock, roles with 2FA, audit log; analytics events and feeds.
7. Hardening: logic-lab pass with `logic-probe.mjs`, security self-check, performance, accessibility,
   legal texts, launch checklist.

## 8. Money-logic checklist (the self-check)

- [ ] Prices, totals, discounts, shipping, tax and currency computed only on the server in integer minor units.
- [ ] Quantity is an integer in bounds; negative, zero, fractional, huge and non-numeric values rejected; no negative line offsets a positive one.
- [ ] Discount ≤ base; percentage 0–100; stacking rules; code normalisation; total ≥ 0; atomic single-use.
- [ ] Order snapshot at payment; cart read-only (or session voided) afterwards; webhook compares amount/currency/order id.
- [ ] Paid only by verified webhook; replay and duplicate webhooks harmless; late confirmations handled.
- [ ] Stock decrement atomic; reservations expire; last-item race tested.
- [ ] Refunds ≤ paid; entitlements revoked; invoice corrections issued.
- [ ] Guest order lookup by long token or number + e-mail with rate limit; no sequential ids exposed.
- [ ] Admin with roles and 2FA; admin views escape customer-supplied fields.
- [ ] `logic-probe.mjs` run on add-to-cart and checkout with no CRITICAL/HIGH leads.

## 9. Shop verification before launch

Run the **wiring test** (`shop-connect-site.md` §9): one order end to end in sandbox, failure paths,
refund, invoice, label, analytics event, mobile, accessibility. Then the full
`website-security-checker` audit including the logic lab. Switch to live keys only after a green
checklist and place one low-value real order with the owner's consent, then refund it.

## 10. Placeholders and content for the shop

Product photos with a shot list (white background + context + scale + detail, same crop and
light), specs and size charts, delivery and returns text, FAQ, regulamin and privacy drafts for
lawyer review, real reviews only (or marked placeholders), company data for the footer and
invoices. Track every placeholder in `SITE-PLAN.md`.

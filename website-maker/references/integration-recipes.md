# Integration recipes: building payment gateways correctly

For custom shops, bookings and apps. Shared by `payments-advisor` and `website-maker` (identical copy). It teaches
**the pattern**, which is the same for every operator, and gives a cheat-sheet per operator with where to verify the
details (documentation changes; read the current docs before writing code, and test in the sandbox). Money logic that
goes beyond payment (price function, order snapshots, state machine, discounts) is in website-maker `shop-build.md` and
`secure-defaults.md`.

## Contents
1. The pattern in eight rules
2. The flow
3. Hosted checkout with Stripe (reference example)
4. Verifying notifications (generic)
5. Operator cheat-sheet
6. BLIK specifics
7. Subscriptions
8. Wiring test and failure paths
9. Pre-launch checklist
10. Test helper: `webhook-sim.mjs`

## 1. The pattern in eight rules

1. **The server computes the price** from product ids and quantities read from your database; the browser sends only
   ids and quantities.
2. **Create the order first** (status `pending`, amounts in minor units, currency, a snapshot of lines and prices), then
   create the payment at the operator with your order id as the reference.
3. **Redirect to the operator** (hosted page) or use provider-hosted fields; never handle raw card numbers.
4. **The return URL is not proof of payment.** It is only where the buyer lands; show "sprawdzamy płatność" until the
   server knows.
5. **Mark an order paid only from a verified server-to-server notification** (signature or API verification) that you
   handle **idempotently**.
6. **Check the notification against the order:** same order id, same amount, same currency, status paid, order still
   payable. Reject mismatches and alert.
7. **Freeze the order when payment starts** (no price changes or edits); expire unpaid orders and release stock.
8. **Fail closed:** no key configured in production → payments disabled, never silently fall back to a sandbox or "paid".

## 2. The flow

```
browser → POST /api/checkout {items:[{id, qty}], contact…}
server  → validate, price from DB, create order(pending, snapshot) → create payment at operator (amount, currency, orderId, urls)
server  → 200 {redirectUrl}
browser → operator page → buyer pays
operator→ POST /api/webhooks/<operator> (signed)   ← the source of truth
server  → verify signature/API, load order, compare amount+currency, set paid once, send e-mail, enqueue fulfilment → 200
browser → /thanks?order=… → server shows the real status (paid / pending / failed), polling a few seconds if pending
```

## 3. Hosted checkout with Stripe (reference example)

Node, official library, server side. Names follow Stripe's documented API; confirm versions in the current docs.

```js
// create
const session = await stripe.checkout.sessions.create({
  mode: 'payment',
  line_items: order.lines.map(l => ({ quantity: l.qty, price_data: { currency: 'pln', unit_amount: l.unitMinor, product_data: { name: l.name } } })),
  client_reference_id: String(order.id),
  metadata: { orderId: String(order.id) },
  success_url: `${BASE_URL}/thanks?order=${order.public_id}`,
  cancel_url: `${BASE_URL}/cart`,
  payment_method_types: ['card', 'blik', 'p24'],   // enable methods in the dashboard; availability by account and country
}, { idempotencyKey: `order-${order.id}` });

// webhook: needs the RAW body, not parsed JSON
app.post('/api/webhooks/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  let event;
  try { event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET); }
  catch { return res.sendStatus(400); }
  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
    const s = event.data.object;
    if (s.payment_status === 'paid') await markPaidOnce(s.client_reference_id, s.amount_total, s.currency, event.id);
  }
  res.sendStatus(200);
});
```

`markPaidOnce` runs in one database transaction: select the order `FOR UPDATE`, check status `pending`, compare
amount and currency, store the event id with a UNIQUE constraint, update status, return quietly if already paid.

## 4. Verifying notifications (generic)

Every operator signs or lets you verify. Choose by what the docs say; the shapes are:

| Shape | How to verify |
|---|---|
| **HMAC of the raw body** with a shared secret (header such as `Signature`) | compute with the exact algorithm over the **raw bytes**, compare with `crypto.timingSafeEqual` |
| **Hash of selected fields + secret** (concatenation order fixed by the docs) | rebuild the string exactly, hash, compare in constant time |
| **Callback → server verification call** (you call the operator to confirm the transaction) | call the operator's verify endpoint with amount, currency, session id; trust only that answer |
| **JWS or public-key signature** | verify with the operator's published key, check the algorithm is the expected one |

```js
import { createHmac, timingSafeEqual } from 'node:crypto';
function verifyHmac(rawBody, headerValue, secret, algo = 'sha256') {
  const expected = createHmac(algo, secret).update(rawBody).digest('hex');
  const a = Buffer.from(expected), b = Buffer.from(String(headerValue || ''));
  return a.length === b.length && timingSafeEqual(a, b);
}
```
Rules: raw body, constant-time compare, reject on any parse error, bounded body size, rate limit, log failures without
secrets, respond fast (2xx) after durable processing, expect retries and duplicates, never trust IP allow-lists alone.

## 5. Operator cheat-sheet (verify in the current docs)

| Operator | Create payment | Confirm | Test | Docs to read |
|---|---|---|---|---|
| **Stripe** | Checkout Session or PaymentIntent | webhook `checkout.session.completed`, `payment_intent.succeeded`; `Stripe-Signature` + `constructEvent` | test keys, Stripe CLI `listen`/`trigger` | stripe.com/docs |
| **Przelewy24** | REST `transaction/register` returns a token → redirect to the P24 page | notification with a signature you verify, then you **call `transaction/verify`** to confirm | sandbox environment | developers.przelewy24.pl |
| **Tpay** | OpenAPI: create transaction → payment link | webhook with signature (see Tpay webhook docs), respond with the documented body | sandbox/test mode | docs-api.tpay.com |
| **PayU** | OAuth token → create order → redirect | notification with `OpenPayU-Signature`; check order status through the API | sandbox | developers.payu.com |
| **Paynow (mBank)** | REST create payment, API key + HMAC `Signature` header | notification with HMAC signature; check status endpoint | sandbox | docs.paynow.pl |
| **Autopay (Blue Media)** | hosted gateway with hash fields, or REST | ITN/notification with a hash you verify, confirmation response required | test environment | developers.autopay.pl |
| **HotPay** | **unverified here**: use the vendor's current documentation only; integrations in the wild used a merchant "Secret Hash" from the panel | verify the notification exactly as documented, test with a small real or sandbox payment, expect old scripts to be outdated | ask HotPay for a sandbox | hotpay.pl (developer section) |
| **Shoper / WooCommerce / PrestaShop** | the platform's own payment module | the module verifies; you configure keys and check the order status flow | test mode in the module | platform docs |

For each operator, record in `SITE-PLAN.md`: account owner, environment (sandbox/prod), where the keys live (env
only), webhook URL, signing secret rotation, what the notification contains, what you verify, retry behaviour.

## 6. BLIK specifics

- **Hosted/redirect:** the operator's page asks for the code; nothing to build except return handling.
- **Code in your checkout (Level 0):** a 6-digit field (`inputmode="numeric"`, `autocomplete="one-time-code"`), a clear
  waiting state ("potwierdź płatność w aplikacji banku", 2 minutes), rejection and timeout messages with a retry, no
  double submission; the final status still comes from the notification.
- **One-click / alias:** needs consent and the operator's alias flow; show how to remove it.
- Test codes and behaviours differ per operator sandbox.

## 7. Subscriptions

Use the operator's billing (Stripe Billing, a recurring-capable Polish operator) or a MoR. Entitlements change only on
verified webhooks (`invoice.paid`, `customer.subscription.deleted`, or the operator's equivalents). Handle failed
payments (retries, grace period, e-mail), plan changes with proration, cancellation as easy as signup, invoices with
the correct VAT, and a customer portal. Never store card data.

## 8. Wiring test and failure paths

Run in the sandbox, in order; record the result in `SITE-PLAN.md`:
1. Happy path for each method: order → pay → notification → paid → e-mail → panel.
2. Cancel on the operator page → order stays pending/cancelled, stock released after expiry.
3. Buyer closes the tab after paying → notification still marks the order paid.
4. **Duplicate notification** → order marked paid once, one e-mail, one fulfilment.
5. **Wrong signature** → rejected (4xx), nothing changes.
6. **Tampered amount or currency** in the notification → rejected and alerted.
7. **Notification before the return URL** and **after** → both fine.
8. Expired order paid late → handled (refund or reopen) by a documented rule.
9. Operator down or slow → buyer sees a clear message; orders do not hang forever.
10. Refund → status and stock update; partial refund if supported.
11. Keys missing in production → payments disabled, nothing "succeeds".
12. Logs contain no secrets, card data or full e-mails.
`webhook-sim.mjs` automates 4–6.

## 9. Pre-launch checklist

- [ ] Production keys in environment variables only; sandbox keys cannot run in production.
- [ ] Webhook URL reachable over HTTPS; signing secret stored; retries handled.
- [ ] Price computed on the server; order snapshot; order frozen at payment.
- [ ] Idempotent processing with a UNIQUE event id; amount and currency compared.
- [ ] Methods and logos shown per website-design `payment-ux.md`; buyer-facing texts (regulamin, returns, privacy) live.
- [ ] Invoices or receipts, VAT and KSeF handled for the seller's status (`legal-tax-quick.md`).
- [ ] Money-logic lab run (website-security-checker `logic-lab.md`, `logic-probe.mjs`).
- [ ] The first live payment tested with a small real amount and refunded.

## 10. Test helper: `webhook-sim.mjs`

`node scripts/webhook-sim.mjs --url http://localhost:3000/api/webhooks/x --secret <test-secret> --payload payload.json
[--algo sha256] [--header Signature] [--prefix ""]` sends: a valid signed request, a bad signature, a tampered body with
the old signature, and the valid request twice (replay). Expected: the valid one is accepted, the bad and tampered ones
rejected, the replay must not apply the effect twice (check your database). Local or private hosts only unless
`--allow-remote --i-own-this`. `--demo` runs against a built-in vulnerable and a hardened receiver; `--selftest` checks
the tool.

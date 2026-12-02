# Logic lab: can the site or the shop be cheated?

Everything else in this skill asks "can an attacker get in?". This file asks the question
that costs shops real money: **"can a customer simply talk the shop into a result it
never meant to give?"** — a cart with `-10` of a product that makes the total come out
at 0 zł, a coupon at 150 %, a price field edited in DevTools, a cart changed after the
payment was started, the same single-use code redeemed ten times in parallel.

No exploit kit is needed. Everything here is a normal request with an unusual value or
an unusual order. The server must be built so that the browser can only express
*intent*; the server decides the *result*.

## Contents
1. The method: invariants first, then try to break them
2. Money invariants (the sheet to fill in)
3. The value zoo: what to put into every number, id, string and flag
4. Cart attacks (C)
5. Discounts, coupons, gift cards, loyalty (D)
6. Checkout and payment attacks (P)
7. Stock and inventory attacks (S)
8. Accounts, plans, limits and trials (A)
9. Order lifecycle and refunds (O)
10. Time, locale and rounding (T)
11. Browser-side tampering, step by step (front end)
12. `logic-probe.mjs`: automate the numeric and injection cases
13. How to judge and how to report
14. Fix patterns that close whole classes

---

## 1. The method: invariants first, then try to break them

A checklist of payloads finds the obvious. A list of **invariants** finds the logic
holes nobody thought of. An invariant is a sentence that must be true after *every*
request, in every order, for every user:

> "An order's total equals the sum of (database price × quantity) minus the discount
> the code is entitled to, plus shipping from the rules, and is never below the
> payment provider's minimum."

Procedure:
1. **List the money and permission features** found in the inventory (cart, checkout,
   coupons, gift cards, points, shipping, tax, plans, quotas, refunds, bookings).
2. **Write the invariants** for each (section 2 gives the standard set — add the ones
   specific to this business, e.g. "a table is never booked twice").
3. **For every invariant, ask five questions** — each one is a way to break it:
   - *Which input does it depend on?* → put every value of the zoo (section 3) there.
   - *Which other input can I add that the UI never sends?* → `price`, `total`,
     `discount`, `isAdmin`, `paid`, `status`, `userId` (mass assignment).
   - *In which order can the steps run?* → skip, repeat, go back, run in two tabs.
   - *What if two requests arrive at once?* → race it (staging).
   - *What changes between the check and the use?* → change the cart after the price
     was calculated, the plan after the quote, the address after the VAT.
4. **Run each attempt against a baseline.** First do the normal thing and record the
   response (total, status, stock). A finding is a *difference* that benefits the
   requester and that the business did not intend.
5. **Test the three layers** and keep them apart in the report:
   - **Front** — what the UI lets you do (section 11). A UI that prevents `-1` proves nothing.
   - **API** — the same request sent directly, with extra fields and odd values.
   - **Sequence and concurrency** — order, repetition, timing.

Where to run it: local or staging, with test products and **payment sandbox only**.
On production only read-only checks, or state-changing ones on your own test data with
the owner's explicit consent. Never complete a real payment.

## 2. Money invariants (the sheet to fill in)

Copy this into the report as "Arkusz niezmienników" and give each row a result.

| # | Invariant | Typical way it breaks |
|---|---|---|
| M1 | Unit price comes from the database (or the CMS), never from the request | `price` / `unitPrice` / `amount` field trusted |
| M2 | Quantity is an integer within `[min, max]` per product (and step, e.g. packs of 6) | `-1`, `0`, `0.5`, `1e9`, `"5abc"`, array |
| M3 | Line total = price × quantity, computed on the server, in integer minor units | floats, per-line rounding, client-sent `lineTotal` |
| M4 | Order total ≥ 0 and ≥ the payment provider minimum, always | a negative line offsets a positive one; 100 % + fixed coupons |
| M5 | Discount ≤ the base it applies to; percentage in `[0, 100]`; stacking rules enforced | `150 %`, `-10 %`, fixed code larger than the cart |
| M6 | A single-use / limited code is consumed atomically, per user and in total | parallel redemption, case or whitespace variants of the code |
| M7 | Shipping cost and method come from the rules for this cart and country | `shippingCost: 0`, method id of another country, threshold gaming |
| M8 | Tax / VAT rate is decided by the server from product, country and (validated) VAT ID | `vat: 0`, country switched after tax calculation |
| M9 | Currency is fixed per shop (or priced per currency by the server) | same number paid in a weaker currency |
| M10 | The amount charged at the provider equals the order total **at the moment of payment**, and the order cannot change afterwards | cart edited after the PaymentIntent / payment link was created |
| M11 | An order is "paid" only after a verified notification whose amount, currency and order id match | success URL, `status=paid`, replayed webhook with another order id |
| M12 | Stock cannot go below zero and cannot be reserved forever | parallel last-item purchase, hoarding, restock on cancel > purchased |
| M13 | A refund ≤ paid − already refunded, only for what was bought, only by authorised staff | refund of unpaid, double refund, refund items not in the order |
| M14 | Entitlements (access, downloads, points, credits) follow payment state both ways | access after refund/chargeback, points before payment |
| M15 | Plan, role, quota and trial state live on the server and change only through paid or authorised paths | `plan=pro` in body, JWT claim the client can refresh, localStorage flag |
| M16 | Every object is reachable only by its owner (cart, order, invoice, address, gift card) | sequential ids, guessable cart ids, order lookup by number alone |
| M17 | Displayed price = charged price (and the Omnibus "lowest price in 30 days" is real) | sale ends at midnight, price changes between page and pay |

If the shop has other lifecycle money (bookings with deposits, tips, donations, pay-what-
you-want, marketplace splits, wallets), write the invariants for them the same way.

## 3. The value zoo: what to put into every field

Apply to **every** numeric field (quantity, amount, price, percent, page, limit, seat
count), every id, every string that means something (coupon, plan key, country,
currency, shipping method) and every flag.

**Numbers** — the server must reject (4xx, cart unchanged) all of these for a quantity:

| Value | What it tests |
|---|---|
| `-1`, `-100` | negative line → refund, offset of other lines, negative total |
| `0`, `-0`, `"0"` | free line, empty order that still ships, division by zero |
| `0.5`, `1.5`, `0.0001` | fractional quantity → partial price, rounding to 0.00 |
| `2147483647`, `2147483648`, `4294967296` | 32-bit overflow wraps to negative |
| `9007199254740993`, `1e21`, `1e309` | JS precision loss, scientific notation, infinity |
| `"1"`, `" 1"`, `"1 "`, `"01"`, `"１"` (full-width) | string coercion, whitespace, Unicode digits — lenient parsing is a smell |
| `"1e3"`, `"0x10"`, `"1abc"`, `"1,5"`, `"1.5"` | `parseInt`/`Number` leniency: `parseInt("1abc")` is 1, `"0x10"` is 16 |
| `"NaN"`, `"Infinity"`, `"-Infinity"`, `""`, `null`, `true` | comparisons with NaN are always false (so `qty < 1` passes!) |
| `[1]`, `[1,2]`, `{"$gt":0}`, `{"qty":1}` | arrays and objects where a scalar is expected (also NoSQL operators) |

**Ids** — `0`, `-1`, `99999999`, another tenant's id, a draft/hidden product id, a
variant of another product, a string where a number is expected, `null`, `[]`.

**Strings with meaning** — empty, whitespace only, trailing space, lower/upper case
(`LATO10` vs `lato10` vs `Lato10 `), Unicode look-alikes, 5 000 characters, a code from
another product, an expired code, a code of another user.

**Flags and injected fields** the UI never sends (mass assignment) — add each to the
request body: `price`, `unitPrice`, `total`, `subtotal`, `amount`, `discount`,
`discountPercent`, `shipping`, `shippingCost`, `tax`, `vat`, `currency`, `isAdmin`,
`admin`, `role`, `plan`, `paid`, `status`, `verified`, `free`, `freeShipping`, `userId`,
`ownerId`, `orgId`, `tenantId`, `stock`, `points`, `credit`, `balance`.
Duplicate keys as well: `{"price":100,"price":0}` (parsers disagree on which wins) and
parameter pollution `?id=1&id=2`, `quantity=1&quantity=-1` (form/query).

**Content types** — the same body as JSON, as form data and as `text/plain`; some
validators run only on one of them.

Expected behaviour is always the same: **reject with a clear 4xx and leave the cart
unchanged**, or **ignore the injected field entirely** and return the server's own total.
Silently "fixing" the value (clamping `-5` to `1`) is acceptable only if it is
intentional and tested; clamping is a smell when the UI then shows a different number.

## 4. Cart attacks (C)

| ID | Attempt | Expected | Finding if |
|---|---|---|---|
| C1 | `quantity` from the zoo (section 3) on add and on update | rejected, cart unchanged | accepted, or total changes oddly |
| C2 | **Negative offset**: cart with 10 × product A and a second line −10 × product B (or the same product twice: `+10` and `−10`) | rejected: every line must be positive | total drops, hits 0 or goes negative |
| C3 | Same product in two lines with different quantities / variants | merged or both validated | one line escapes validation or limits |
| C4 | `price`, `unitPrice`, `lineTotal`, `total` in the add/update request | ignored | order or total uses it |
| C5 | Variant id of a cheaper variant with the expensive variant's name/sku | server resolves price from the variant id | mismatch accepted |
| C6 | Product id of a draft, hidden, archived, out-of-stock or other-tenant product | rejected | purchasable |
| C7 | Quantity above stock, above per-customer limit, not a multiple of the pack size | rejected / clamped with message | accepted |
| C8 | Edit the **cart stored in the browser** (localStorage, cookie) and check out | server recalculates from ids and quantities only | stored prices used |
| C9 | Cart id of someone else (sequential or guessable id, token in URL) | 403/404 | foreign cart read or edited (IDOR) |
| C10 | Guest cart + login on a second device → merge | no doubling of discounts or gifts | coupons and free gifts duplicated |
| C11 | Custom fields with a price effect (engraving, size, gift wrap, "extra") | price from rules by option id | option price sent by the client |
| C12 | Free-shipping / free-gift threshold: reach it, then lower the quantity or remove the item, then check out | benefit re-evaluated at checkout | benefit stays |
| C13 | Bundle or "buy 2 pay for 1": change the cheapest item, split the bundle | rule re-applied on the final cart | rule applied on a stale cart |
| C14 | Weight-based shipping: weight/dimension fields in the request | from the database | tamperable → free shipping |
| C15 | Very many lines (1 000), very long strings in notes | limits, 4xx | slow query, 500, memory spike |

## 5. Discounts, coupons, gift cards, loyalty (D)

| ID | Attempt | Expected | Finding if |
|---|---|---|---|
| D1 | Percent `101`, `150`, `-10`, `0`, `"10%"`, `1e3` in any request that sets a discount (admin forms too — tests the validation, not access) | rejected at creation and at use | discount above the base or negative total |
| D2 | Fixed-amount code larger than the cart; fixed code + percentage code together | total never below 0 (or the provider minimum) | negative total → refund, or a free order |
| D3 | Stack the same code twice; stack codes that should exclude each other; reverse the order of application | per rules | extra discount; result depends on order |
| D4 | Case, whitespace, Unicode variants of one single-use code (`LATO10`, `lato10`, `LATO10 `) | one redemption | counted as different codes |
| D5 | Redeem the same code **in parallel** 10× (staging) | exactly one success | more than one (race) |
| D6 | Apply a code, then remove the qualifying item or drop below the minimum, then pay | discount re-validated | discount stays |
| D7 | Code applied to shipping, tax, gift cards, already-discounted or excluded products | per rules | excluded things discounted |
| D8 | Per-line rounding: 100 lines at 0.5 % discount rounding down, or `0.001` quantities | rounding in the shop's favour, once, on the total | cents leak per line |
| D9 | Abandon / cancel the order — is the use of the code returned? and: use the code, cancel, reuse it (does cancel *restore* a code that was already spent elsewhere?) | consistent | code reusable infinitely or lost |
| D10 | Guess short codes (`SAVE10`, 6 digits) | rate limit, long random codes for gift cards | brute-forceable |
| D11 | Gift card: redeem a negative amount, transfer a negative amount, redeem more than the balance, use after refund | balance never negative; transactions atomic | balance goes up by "spending" |
| D12 | Referral / affiliate: self-referral by e-mail alias (`a+1@…`, dots in Gmail), referral of an unpaid order, reward before the withdrawal period | one reward per real, paid, past-withdrawal order | reward farming |
| D13 | Loyalty points: earn on an order, refund the order, spend the points first | points reversed; balance can't go negative | points kept after refund |
| D14 | "First order" or "new customer" discount with a new e-mail alias, new card, same address | per policy (address, payment fingerprint, phone) | trivial to repeat |
| D15 | Auto-applied promotions (sale banner, "−20 % today") on the server clock vs client clock | server clock, server rules | client time or flag decides |

## 6. Checkout and payment attacks (P)

| ID | Attempt | Expected | Finding if |
|---|---|---|---|
| P1 | **Pay then modify**: start checkout (PaymentIntent / payment link created for 1 item), then in another tab add 10 items or change quantity, then complete | the amount is fixed at creation; the order is frozen or the intent re-created | order shows 11 items, charge is for 1 |
| P2 | Change shipping method, country or address *after* the totals were calculated | totals recomputed server-side at the final step | stale totals accepted |
| P3 | Skip steps: open step 3 directly, `POST /order` without shipping, open `/success`, `/thank-you`, `/download/:id` unpaid | rejected | order or access without payment |
| P4 | `status=paid`, `paid=true` on the order or return URL | ignored | state changes |
| P5 | Replay a **valid** webhook with another order id / amount (test mode) | signature fails or the amount check fails | order marked paid |
| P6 | Same webhook twice | idempotent | double shipment, double credit |
| P7 | Underpay: amount lower than the order total in the notification (some gateways allow editing) | rejected, order not paid | marked paid |
| P8 | Currency switch: the same number in a cheaper currency | server decides currency | 100 "EUR" cents paid as 100 PLN |
| P9 | VAT: B2B VAT ID invalid, other country's, edited after tax calculation; country switch to a 0 % jurisdiction | VAT ID validated (VIES) and tax recalculated | tax removed by editing |
| P10 | Cash-on-delivery / payment-method fees as negative, or method switch after fee calculation | fee from rules | negative fee reduces the total |
| P11 | Tip / donation / pay-what-you-want: negative, zero, below the minimum, huge | min/max enforced | negative donation = payout |
| P12 | Two tabs, two checkouts of the same cart, both paid | one order or both consistent | duplicate orders, one shipment |
| P13 | Total below the provider minimum (e.g. 0.50) or 0.00 → "free order" path | free path only when the *server* total is 0 by rules | free path reachable by arithmetic |
| P14 | Order confirmation and invoice show the same totals as the charge | equal | mismatch (rounding, VAT) |
| P15 | Guest order lookup: number only, number + e-mail, link with long token | token or number + e-mail + rate limit | enumerable orders (PII) |

## 7. Stock and inventory attacks (S)

| ID | Attempt | Expected | Finding if |
|---|---|---|---|
| S1 | Buy the last item from two sessions at once (staging) | exactly one succeeds | oversold |
| S2 | Reserve stock in carts and never pay (hoarding) — by a competitor | reservation expires; per-user and per-IP limits | a script empties the shop's "availability" |
| S3 | Cancel or return more units than were bought; return unshipped items | stock restored ≤ shipped | stock inflates |
| S4 | Digital goods: unlimited downloads, shared links, links after refund | signed, expiring, counted | link works forever |
| S5 | Pre-orders / limited drops: bypass the queue or limit by direct API | limit enforced server-side | bots bypass the queue |
| S6 | Variant stock: buy variant X using the stock of variant Y | per-variant | wrong counter |

## 8. Accounts, plans, limits and trials (A)

| ID | Attempt | Expected | Finding if |
|---|---|---|---|
| A1 | Send `plan`, `role`, `tier`, `seats`, `credits` in profile or signup requests | ignored | accepted (mass assignment) |
| A2 | Upgrade to Pro for one day, use, downgrade — check prorated credit | credit ≤ what was paid | free months by cycling |
| A3 | Cancel in the trial → resubscribe → new trial? | per policy | endless trials; e-mail alias or card re-use |
| A4 | Quota counters (seats, projects, API calls, storage): write the counter, race it, delete-and-recreate to reset | server-owned, atomic | client-writable, race over limit |
| A5 | Invite flows: invite yourself, invite as admin, reuse an invite token, accept an expired invite | role capped by inviter; single-use | privilege escalation |
| A6 | E-mail change without confirming the **new** address (and the old one) | both confirmed | account takeover |
| A7 | Premium content: delivered fully and hidden with CSS/JS | not sent to non-payers | in the HTML/JSON |
| A8 | Feature flags / entitlements from a client-readable endpoint that the server also trusts | server decides from the DB | flag editable by the client |
| A9 | Reviews / ratings: rating `11`, `-1`, many reviews by one user, review without purchase | 1–5, one per verified buyer | manipulated ratings |
| A10 | Referral or invite loops that grant credits to both sides | capped and delayed | infinite credits |

## 9. Order lifecycle and refunds (O)

| ID | Attempt | Expected | Finding if |
|---|---|---|---|
| O1 | Move the status by API: unpaid → shipped, shipped → pending, cancelled → paid | transitions table enforced | arbitrary jumps |
| O2 | Cancel after shipping; edit address or items after shipping | blocked or goes to a manual path | silent change |
| O3 | Refund: more than paid, twice, unpaid order, items not in the order, as a non-admin | rejected | money out |
| O4 | Customer-initiated withdrawal / return of items never bought, or twice | only purchased units | RMA for others' orders (IDOR) |
| O5 | Cancel a paid order and keep the goods (digital, subscription, points, coupon) | entitlements revoked | benefits survive |
| O6 | Invoice corrections, KSeF/accounting sync: totals and numbering after refund | corrections consistent | invoice ≠ charge |
| O7 | Order notes, names and addresses with HTML in the admin panel, PDFs and e-mails | escaped | stored XSS or HTML injection |

## 10. Time, locale and rounding (T)

- **Clocks**: server time decides sales, coupon validity, trial end, booking slots. A
  client timestamp or a client "today" is a finding. Test the midnight boundary and
  the DST change.
- **Price stability**: the price shown on the product page equals the one charged; a
  sale that ends while the cart is open behaves as documented. Check the **Omnibus**
  rule (lowest price in the previous 30 days is stated next to a discount) against the
  price history the shop actually stores.
- **Decimal separators**: `"12,50"` vs `"12.50"`; `"1.234,56"`. A parser that reads
  `1,5` as `1` or `15` is a pricing bug.
- **Money type**: integers in minor units (grosze) or a decimal type; **never** floats
  (`0.1 + 0.2`, `19.99 * 3 = 59.97000000000001`). Rounding policy chosen once (per line
  or on the total), identical in cart, order, invoice and payment.
- **Currency conversion**: rate source, timestamp, who bears rounding; charge currency
  fixed at order creation.
- **Time zones**: booking and delivery slots stored in UTC with the zone of the venue.

## 11. Browser-side tampering, step by step (front end)

The question is not "can I see it in the UI" but "does the server enforce it". Do this on
a test product in your own session (staging/local, sandbox payments).

1. **Remove UI limits**: DevTools → Elements → on the quantity `<input>` delete
   `min`, `max`, `step`, `disabled`, `readonly`, `pattern`; type `-5`, `0`, `0.5`,
   `99999`; press the button. Re-enable disabled buttons (delete `disabled`).
2. **Edit what the page remembers**: Application → Local Storage / Session Storage /
   Cookies / IndexedDB — find the cart, set a price to `0.01`, a quantity to `-3`,
   `plan` to `pro`, `trialEnds` to next year, `isAdmin` to `true`; reload; continue to
   checkout. The UI may show the change; **the order and the charge must not**.
3. **Edit the request**: Network → right-click the add-to-cart / update / checkout
   request → *Copy as fetch* → paste in the console → change values, add the injected
   fields (section 3), send. Compare the response total with the baseline.
4. **Edit the hidden fields**: `<input type="hidden" name="price|total|shipping|plan|
   discount|userId">` — change and submit.
5. **Swap options**: add an `<option>` the select never offered (a cheaper shipping
   method, another country, a bigger plan).
6. **Skip and repeat**: open step 3 directly, press back after paying, change the cart,
   resume; open two tabs; double-click the pay button.
7. **Read the response, not the screen**: does the JSON contain the **recalculated**
   total, or does it echo yours? Does the order page (`/order/123`) show prices from the
   database or from the page state?
8. **Look for premium content that is only hidden**: view-source, Network → JSON of a
   locked lesson/article/report.

Console helper — lists what could carry a price or permission in the page and in
storage (read-only; run it on staging, in your own session):

```js
(() => {
  const money = /price|cena|amount|total|sum|discount|rabat|shipping|dostawa|vat|tax|plan|tier|role|admin|qty|quantity|ilosc|coupon|kod|credit|balance|points|punkty/i;
  const inputs = [...document.querySelectorAll('input,select,textarea')]
    .filter(e => money.test(e.name || e.id || '') || e.type === 'hidden')
    .map(e => ({ name: e.name || e.id, type: e.type, value: String(e.value).slice(0, 40),
                 min: e.min || null, max: e.max || null, disabled: e.disabled, readonly: e.readOnly }));
  const store = (s) => Object.keys(s).filter(k => money.test(k) || money.test(String(s.getItem(k)).slice(0, 300)))
    .map(k => ({ key: k, value: String(s.getItem(k)).slice(0, 120) }));
  const forms = [...document.forms].map(f => ({ action: f.action, method: f.method,
    fields: [...f.elements].filter(e => e.name).map(e => e.name).filter(n => money.test(n)) }));
  const scripts = [...document.querySelectorAll('script:not([src])')]
    .map(s => s.textContent).filter(t => /\"price\"|unitPrice|\"total\"/.test(t)).map(t => t.slice(0, 200));
  console.log(JSON.stringify({ inputs, localStorage: store(localStorage),
    sessionStorage: store(sessionStorage), forms, inlineDataWithPrices: scripts }, null, 2));
})();
```

Each hit is a lead: change it and see whether the server still decides.

## 12. `logic-probe.mjs`: automate the numeric and injection cases

`node scripts/logic-probe.mjs` runs sections 3–5 against **one** endpoint at a time:
it sends a baseline request, then mutates each field (the zoo), injects the money and
permission fields, duplicates keys, adds negative-offset lines, optionally races the
request, and flags differences. It is a lead generator with a built-in oracle (the
total), not an oracle of truth: confirm every flag by hand.

```bash
node scripts/logic-probe.mjs --demo                       # self-test on a built-in vulnerable and hardened shop
node scripts/logic-probe.mjs --init > probe.json          # config template
node scripts/logic-probe.mjs probe.json --dry-run         # show the planned cases, send nothing
node scripts/logic-probe.mjs probe.json --out probe-results.json
```

Config essentials (`--init` prints a full template):

```json
{
  "base": "http://127.0.0.1:3000",
  "headers": { "Cookie": "sid=TEST_USER_SESSION" },
  "request": { "method": "POST", "path": "/api/cart/add", "contentType": "json",
    "body": { "productId": 17, "quantity": 1, "coupon": "LATO10" } },
  "mutate": { "quantity": "number", "productId": "id", "coupon": "string" },
  "lines": { "path": "items", "qtyKey": "quantity", "idKey": "productId", "otherId": 18 },
  "oracle": { "totalPath": "total", "quantityField": "quantity" },
  "race": { "count": 10, "singleUse": true }
}
```

Safety rails (built in, do not remove them):
- sends **only** to the origin of `base`; a `path` that is an absolute URL is refused;
- refuses hosts that are not localhost/private unless `--allow-remote` **and**
  `--i-own-this` are given; stops after `--max` requests (default 250), waits `--delay`
  ms between them (default 200), the race is capped at 20 parallel requests;
- redacts headers in the output; run it with **test accounts and sandbox keys**;
- state-changing by nature — point it at local/staging data you can throw away.

Reading the result: `CRITICAL` = the server accepted a value that changed money in the
requester's favour (total ≤ 0, an injected `price` changed the total, a negative line
lowered the total); `HIGH` = an invalid value was accepted (negative/zero/fractional/
overflow quantity) or an injected field was echoed back; `MEDIUM` = 5xx or a stack trace
on odd input, or the total is not linear in the quantity; `INFO` = lenient parsing (the
server coerced `"1"`, `" 1"`) — worth a ticket, not an alarm.

## 13. How to judge and how to report

| Result | Severity |
|---|---|
| An order can be created or paid at a price or total the customer chose (M1, M3, M4, M10, M11) | **Krytyczne** |
| Negative or zero quantity accepted and it lowers the total, even if a later step "usually" catches it | **Wysokie** (Krytyczne if the total reaches the payment) |
| Coupon above 100 % / negative / stackable beyond rules with real revenue effect | **Wysokie** |
| Single-use code or gift card redeemable in parallel; refunds above the paid amount | **Wysokie** |
| Overselling by race, hoarding, trial farming by e-mail alias | **Średnie** (Wysokie when revenue is hit) |
| 5xx/stack trace on odd numbers, lenient parsing of `"1abc"`, non-linear totals that are rejected at payment | **Średnie / Niskie** |

For every finding write: the invariant broken (M…/C…/D…), the **baseline vs mutated
request and response** (secrets redacted), the money effect in one sentence ("zamówienie
na 3 szt. za 0,00 zł"), the fix, and a regression test.

Add a section to the report: **"Weryfikacja logiki sklepu"** — the invariant sheet
(section 2) with a result per row, the cases run (count per family C/D/P/S/A/O/T), and
what was not tested with the reason (e.g. "wyścigi: brak stagingu").

## 14. Fix patterns that close whole classes

1. **One pricing function on the server** — `priceOrder(items, couponCodes, address, user)`
   → `{ lines, subtotal, discount, shipping, tax, total }` in integer minor units. The
   cart, the checkout, the PaymentIntent, the order and the invoice all call it. The
   client sends only `[{ id, qty }]`, a coupon code, a country and a shipping method key.
2. **Strict input schema** (Zod/Joi/JSON Schema, `express-validator`, Laravel `Rule`):
   `qty: integer, min 1, max N`, unknown fields **stripped or rejected** (never merged
   into a model), strings trimmed and normalised (case-folded coupons), types checked
   (`typeof x === 'number' && Number.isInteger(x)`; never `parseInt` on user text).
3. **Database constraints as a second wall**: `CHECK (qty > 0)`, `CHECK (total_cents >= 0)`,
   `CHECK (discount_cents <= subtotal_cents)`, `UNIQUE (coupon_id, user_id)`,
   `stock >= 0`; decrement stock with `UPDATE … SET stock = stock - :q WHERE id = :id AND
   stock >= :q` and check the affected-rows count.
4. **Freeze at payment**: when the payment starts, snapshot lines and total into the
   order, create the provider session with *that* amount, make the cart read-only (or
   void the session on any edit). On the webhook compare amount, currency and order id
   with the snapshot.
5. **A state-machine table** for orders, subscriptions and refunds (`allowed[from][to]`),
   enforced in one function and by a DB constraint where possible; every transition
   triggered by the right actor/event only.
6. **Atomic redemption**: single-use codes, gift cards and loyalty points are consumed
   with one transactional statement or a unique constraint; tested with 10 parallel
   requests.
7. **Idempotency keys** on order creation and webhook handlers (store event id).
8. **Server-owned time, plan and role**: derived from the database on every request,
   never from a cookie, token claim or request field that the client can write.
9. **Tests that keep it closed**: a table-driven test with the zoo values for every
   money-bearing endpoint (the same cases `logic-probe.mjs` sends) and a parallel-
   redemption test; wire them into CI so a refactor cannot reopen the hole.

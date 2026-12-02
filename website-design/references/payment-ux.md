# Payment UX: showing methods, redirects, returns and errors so people finish paying

For shops, bookings and paid apps. Complements `shop-ux.md` (cart and checkout) with the payment step itself. The money
logic (server prices, signed notifications, idempotency) belongs to website-maker and `payments-advisor`
(`integration-recipes.md`); this file is what the buyer sees and feels. Facts about operators (which methods exist,
their brand rules) come from `payments-advisor` and the operators' brand kits.

## Contents
1. Principles
2. Which methods to show and in what order (Poland)
3. Showing methods: list, logos, wallet buttons
4. Hosted redirect vs embedded fields
5. The BLIK code field
6. The waiting, success, pending and failure screens
7. Trust at the payment step
8. Mobile
9. Subscriptions and recurring payments
10. Emails and receipts
11. QA checklist

## 1. Principles

1. **Fewer steps, fewer fields:** guest checkout first, autofill, one-page or two-step; ask only what the operator and the law need.
2. **The buyer always knows where they are and what happens next:** "Zapłacisz w następnym kroku u operatora płatności; wrócisz tu automatycznie."
3. **The total is visible and never changes at the payment step** (delivery, discount, tax shown before; the button states the amount: "Zapłać 189,00 zł").
4. **The button says what it does and that it obliges to pay** ("Zamawiam i płacę", EU consumer law), same wording everywhere.
5. **Failure is recoverable:** every error screen offers the next action (try another method, retry, contact) and keeps the cart.
6. **Never trust the return page:** it says "sprawdzamy płatność" until the server confirms; the design has a real pending state.
7. **No dark patterns:** no pre-ticked extras, no fake urgency, no hidden fees, no surprise subscriptions.

## 2. Which methods to show and in what order (Poland)

- **Polish B2C:** BLIK first (it is the most used), then fast bank transfers, then cards (and Apple Pay / Google Pay on supported
  devices), then PayPal if needed, instalments for higher baskets (mRaty, PayPo), cash on delivery last and only if the
  audience expects it.
- **International buyers:** cards and wallets first, local methods by country.
- **Subscriptions:** cards and BLIK recurring; make cancellation visible.
- **B2B:** transfer on an invoice, card for small orders, with NIP and invoice data fields.
- Show only methods that **work for this seller** (`payments-advisor`): a shop in unregistered mode has no cards.
- Remember the last used method; preselect the most likely one, never a costly one.

## 3. Showing methods: list, logos, wallet buttons

- **Radio list of methods** with a logo (24–32 px height, same height for all), the name, and a one-line note ("Kod z aplikacji
  banku", "Przelew w Twoim banku"). The selected one expands to its field or explanation.
- **Wallet buttons** (Apple Pay, Google Pay, PayPal) use the providers' official buttons and rules, placed at the top for a
  one-tap path on supported devices, with "lub zapłać inaczej" below.
- **Logos from the operators' brand kits** (BLIK, Visa, Mastercard, Przelewy24, PayU, Tpay, Autopay, Paynow, PayPal, Apple Pay,
  Google Pay); respect clear space and colour rules; never alter. Keep a single row in the footer or near the button, not
  twenty.
- **Bank picker** for transfers: a searchable grid of banks (logos) with the buyer's bank first when known; not a long
  dropdown.
- Fees for a method (if any) are shown **before** selecting it.

## 4. Hosted redirect vs embedded fields

| | Hosted redirect | Embedded (provider-hosted fields or BLIK code) |
|---|---|---|
| Buyer feel | leaves your site briefly | stays in your flow |
| Your effort and risk | lowest | higher (states, errors, 3-D Secure windows) |
| Design | theme the return pages, add a clear "przejdziesz do..." message | design every state of the fields |
| When | small shops, most custom builds | high-volume shops, strong brand flows |

For a redirect: a short interstitial ("Przekierowuję do płatności…", a spinner, a fallback link after 5 s), then the return page
(§6). Keep the operator's page branding as the operator allows (logo, colours in the merchant settings).

## 5. The BLIK code field

- A single 6-digit field, large (min 56 px), `inputmode="numeric"`, `autocomplete="one-time-code"`, grouped as 3+3, paste friendly,
  validates length only (not the bank).
- Helper text: "Wygeneruj kod w aplikacji swojego banku (BLIK) i wpisz go tutaj."
- Submit shows a **waiting state** with a countdown (about 2 minutes): "Potwierdź płatność w aplikacji banku."
- States: invalid code, expired code, rejected in the bank app, timeout, already used, bank unavailable; each with a plain
  message and an action ("Wpisz nowy kod", "Wybierz inną metodę").
- No double submit; the button disables while waiting; the page survives a refresh.
- If one-click/alias is offered: explicit consent, and a visible way to remove it.

## 6. The waiting, success, pending and failure screens

| Screen | Content | Rules |
|---|---|---|
| **Redirecting** | what is happening, a fallback link | no blank page; works without JS if possible |
| **Pending ("sprawdzamy płatność")** | order number, what happens, auto-refresh (poll the server a few seconds), "wyślemy e-mail" | never says "zapłacono" before the server knows |
| **Success** | order number, amount and method, what happens next (e-mail, delivery date), invoice link, a clear next action | no upsell clutter; the receipt matters more than marketing |
| **Failure / cancelled** | what happened in plain words, the cart is still there, buttons: "Spróbuj ponownie", "Wybierz inną metodę", contact | no blame; keep the order for retry |
| **Expired** | the payment link expired, one click to create a new one | |
| **Duplicate** | "Ta płatność została już zaksięgowana" with the order link | |
All screens work on mobile, have a visible order number and a support contact.

## 7. Trust at the payment step

- A short, specific line near the button: "Płatność obsługuje <operator>. Nie przechowujemy danych karty." Padlock icons are optional;
  real operator logos and a clear seller identity (name, address, contact) matter more.
- Delivery date and return terms next to the total.
- Reviews or ratings only if real. No fake "X osób ogląda".
- Accessibility and error messages in Polish, plain language.

## 8. Mobile

- The payment button is thumb-reachable (sticky bottom bar with the total and the button).
- Wallets first on supported devices; the BLIK field uses the numeric keypad; the bank list is scrollable and searchable.
- The browser's autofill works (correct `autocomplete` tokens); no horizontal scroll; 3-D Secure and bank pages open in the same
  tab or an in-app browser and **return reliably**: test the return on iOS Safari and Android Chrome.

## 9. Subscriptions and recurring payments

State price, billing frequency, the first charge date, the trial end and how to cancel **before** the button; a plain
"Anuluj w dowolnym momencie" link; reminders before renewal; a customer portal; failed-payment emails with a one-click
fix. Annual toggles show the saving in złoty.

## 10. Emails and receipts

Order confirmation (order number, lines, total, method, delivery, withdrawal information), payment confirmation, failure
reminder with a link to retry, invoice or receipt, delivery updates. Plain-text version; the same tokens (colour, type) as
the site; no promotional blocks in transactional mail.

## 11. QA checklist

- [ ] Methods shown match what the seller really supports; order and logos follow this file.
- [ ] The amount on the button equals the total; wording obliges to pay.
- [ ] Redirect interstitial, pending, success, failure, expired and duplicate screens exist and are styled.
- [ ] BLIK field states tested; no double submit.
- [ ] Return from the operator works on iOS Safari and Android Chrome; the cart survives a failed payment.
- [ ] Keyboard and screen-reader pass; contrast AA; focus visible.
- [ ] Mobile sticky bar and wallet buttons behave; no layout shift when the method expands.
- [ ] Logos are from official kits and sized consistently.
- [ ] No dark patterns (`shop-ux.md` §dark patterns).

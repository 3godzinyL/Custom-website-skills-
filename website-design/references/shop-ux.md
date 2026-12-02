# Shop UX and design: product page, cart, checkout, trust

`site-type-design.md` says what each type of shop emphasises. This file is the working
detail for **the pages where money changes hands**: product listing, product page, cart,
checkout, account and order emails — designed so they convert, are honest, and still look
like *this* brand. Evidence beats taste here: where a claim rests on research (Baymard, NN/g,
Google), prefer it; label the rest as judgement. Pair with the tokens and motion system of the
chosen direction.

## Contents
1. Principles
2. Listing and search
3. Product page
4. Cart (drawer or page)
5. Checkout
6. Payments, delivery and trust elements (Poland/EU)
7. Mobile specifics
8. Account, order status and emails
9. Merchandising UI: badges, bundles, thresholds, reviews
10. Motion and micro-feedback in shops
11. Honest design: dark patterns to refuse
12. Platform constraints (theme/checkout limits)
13. QA checklist

---

## 1. Principles

1. **Show the price, delivery and returns early.** Surprise costs at the last step are the top
   reason for abandoned carts; total price with delivery and taxes is visible before the order.
2. **One primary action per screen**, always reachable (sticky add-to-cart on mobile).
3. **Reduce effort, not choice quality**: fewer fields, smart defaults, address autocomplete,
   guest checkout, saved methods; never remove information the buyer needs to decide.
4. **Trust is built from specifics**: real photos, real delivery dates, real reviews, company data,
   clear policies — not badges for badges' sake.
5. **The design system still rules**: the shop is the same brand as the site (type, colour, spacing,
   radii, states, motion), with extra care for legibility of prices, states and errors.
6. **Accessible by default**: labelled inputs, error text near the field and in a summary, keyboard
   operable galleries and menus, visible focus, 44 px targets, no price or availability by colour alone.

## 2. Listing and search

- Grid density that fits the product (fashion: larger, fewer; consumables: denser); consistent image
  ratio and crop; price, name, one key attribute, rating if real; a second image on hover only on
  pointer devices.
- **Filters** that match how people choose (size, colour, price, brand, availability, material,
  compatibility), with counts, active chips and a clear "clear all"; on mobile a bottom sheet with
  "show N results"; filters do not reset on back navigation; sort options with a sane default.
- **Search**: visible field, typo tolerance, synonyms (PL: with and without diacritics), suggestions
  with product thumbnails, recent searches, a useful "no results" page (alternatives, categories,
  contact), search in guides too.
- **Pagination vs infinite scroll**: keep position on back, show the count ("48 z 312"), a "load more"
  button beats autoplay scroll for accessibility and footer access.
- Out-of-stock products stay findable with "powiadom o dostępności", not hidden silently.
- Skeletons match the grid; layout never jumps when images load (aspect-ratio boxes).

## 3. Product page

Order of information (typical, adapt with evidence): **gallery** → **title, rating, price (with
promo and the Omnibus lowest price where required)** → **variant selectors** → **availability and delivery
date** → **primary button** → **key benefits / specs summary** → **delivery & returns summary** →
**details tabs or accordions** (description, specs, ingredients, size guide, care) → **reviews with
photos** → **related/bundles** → **FAQ**.

- **Gallery**: 5–8 images with a consistent system (clean, in context, scale, detail, packaging);
  zoom that works with touch; video where it explains (fit, texture, use); thumbnails or dots;
  alt text describing the product; no autoplaying carousels; reserve space to avoid shifting.
- **Variants**: swatches and size buttons with clear selected, unavailable (with a reason) and low-stock
  states; selecting changes the image, price and availability immediately; size guide linked at the
  selector; remembered size; no preselected variant that hides required choice for risky categories.
- **Price block**: current price largest; old price struck through only when the rule allows the claim
  (30-day lowest price shown next to a discount); unit price where required (per kg/l); currency and
  VAT note; instalment hint (from X zł/mc) where the audience uses it.
- **Add to cart**: full-width on mobile and sticky when scrolling past; disabled states explained
  ("Wybierz rozmiar"); confirmation that shows what was added with a path to cart *and* back to
  shopping; the button text states the action ("Dodaj do koszyka"); quantity stepper with bounds.
- **Delivery**: estimated date by postcode or default ("dostawa jutro, jeśli zamówisz do 14:00"),
  InPost/courier/pickup options and costs, free-shipping threshold, returns window and cost in one line
  with a link to details.
- **Trust near the button**: payment methods (BLIK, cards, P24…), secure checkout note, returns, warranty,
  real review count and average, seller identity — placed where the decision happens.
- **Compliance on the page**: manufacturer/responsible-person data and safety information (GPSR),
  allergens/ingredients for food, energy labels, materials — present, not hidden in a PDF.
- **Reviews**: distribution histogram, filter by size/fit, photos, verified-purchase marking, "helpful"
  votes, merchant replies; never fabricate; AI-generated summaries labelled as such and based on real reviews.
- **Related and bundles**: "często kupowane razem" with a combined price and one button; recommendations
  that respect availability and variants.

## 4. Cart (drawer or page)

- Prefer a **drawer** for quick edits after add-to-cart and a **full page** for review; both consistent.
- Each line: image, name and variant, unit price, quantity stepper, line total, remove, "save for later"
  where useful; stock and price changes flagged inline with a clear message, never silently.
- **Totals**: subtotal, discount (with the code name and a remove link), shipping (estimated or "wybierz
  w kolejnym kroku" with the threshold bar), taxes if shown separately, **total** — all coming from the
  server on every change (the UI never calculates money).
- **Free-shipping progress bar** with the remaining amount; honest (computed from the server threshold).
- **Discount code field** collapsed by default (an open empty code field sends buyers to search for
  codes); errors specific ("kod wygasł", "minimalna wartość 150 zł").
- Upsells **sparingly**: accessories relevant to what is in the cart, never blocking the path to checkout.
- Primary button "Przejdź do kasy"; secondary "Kontynuuj zakupy"; express buttons (Apple/Google Pay,
  PayPal, BLIK where supported) above or beside, clearly labelled.
- Empty cart: friendly, shows recently viewed and categories; saved carts for returning users.

## 5. Checkout

- **Guest checkout first**; account creation offered after purchase or as an optional checkbox with
  benefits; login link for returning customers; social/passkey login optional.
- **One page or a short, clear sequence** (contact → delivery → payment → review) with a visible
  progress indicator and an always-visible order summary (collapsible on mobile with the total in the
  header of the collapse).
- **Fields**: only what is needed; labels above inputs (not only placeholders); correct `autocomplete`
  tokens (`name`, `email`, `tel`, `address-line1`, `postal-code`, `shipping/billing` sections); numeric
  keyboard for postcode and phone; **address autocomplete** and postcode → city fill (Poland: `00-000`
  mask accepting paste); company/NIP toggle revealing NIP, company name, VIES validation feedback; billing
  same as shipping by default.
- **Inline validation** on blur with human messages ("Kod pocztowy ma format 00-000"); an error summary at
  the top on submit with links to fields; focus moves to the first error; no lost input on errors.
- **Delivery selection** with prices and dates, **InPost locker picker** (map + list + search by postcode,
  remembers the last choice), pickup points, courier options; the selected method's cost updates the total
  immediately.
- **Payment selection**: BLIK first for Poland with a clear code field (6 digits, numeric keypad, expiry
  hint and retry state) or the provider's redirect; cards in the provider's secure fields; Apple Pay/Google
  Pay buttons; transfers (P24/PayU/Tpay) with bank logos; BNPL where relevant with the monthly cost shown;
  cash on delivery with its fee shown.
- **Consents and legal**: unticked marketing consent, separate from the terms acceptance; links to
  regulamin, privacy and withdrawal information; the final button labelled with the obligation ("Zamawiam
  i płacę" / "Zamawiam z obowiązkiem zapłaty") and showing the total.
- **Review step/summary**: items, delivery address and method, payment method, total with taxes and
  delivery, editable links; no surprise additions.
- **After paying**: confirmation page that states the status truthfully ("Płatność oczekuje na
  potwierdzenie" for slow transfers), the order number, what happens next, delivery estimate, link to
  order tracking, the e-mail address used; nothing here grants access by itself.
- **Failure states**: payment failed/cancelled → return to payment step with the cart intact and a clear
  next action; BLIK code wrong/expired; address not recognised; out of stock during checkout (offer
  alternatives); session expired (restore cart).

## 6. Payments, delivery and trust elements (Poland/EU)

- Show payment-method logos only for methods really enabled; BLIK, Apple/Google Pay, cards, P24/PayU/
  Tpay; BNPL labels where legal and relevant; no fake security seals.
- Delivery: InPost Paczkomaty prominently (the default for many Polish buyers), courier, pickup; delivery
  time promises that the shop can keep; tracking.
- Returns: window, who pays, how (link to the return/withdrawal path); the **EU withdrawal function** or an
  easy withdrawal link where applicable; warranty/reklamacja info.
- Company identity: name, NIP, address, contact, opening hours, links to regulamin and privacy; real
  reviews source (Opineo/TrustMate/Google) with the rating shown as the source reports it.
- Price honesty: Omnibus lowest price next to discounts; no fake countdowns or "ostatnie sztuki" unless true
  and real-time.

## 7. Mobile specifics

- Sticky bottom bar on product pages (price + add-to-cart) and in the cart/checkout (total + next step).
- Large touch targets (≥ 44 px), steppers that are easy to hit, no hover-only interactions, filters in
  sheets, galleries that swipe with visible position.
- Keyboard types per field, autofill working, wallet buttons near the top of checkout, minimal typing.
- Performance: image formats and sizes per breakpoint, lazy-load below the fold, no layout shift when
  price/stock loads (reserve space), fast cart interactions (optimistic UI with rollback).
- One-handed reach: key actions in the lower half; avoid modals that trap on small screens.

## 8. Account, order status and emails

- **Orders list** with status in plain words and colour *plus* text/icon; order detail with items,
  prices paid, addresses, invoice download, tracking, return/withdrawal action.
- **Guest order lookup** by order number + e-mail (or a signed link), with rate limiting; no sequential
  public ids in URLs.
- **Emails** (confirmation, payment received, shipped, delivered, refund): in the brand's design system,
  in Polish with correct characters, readable without images, showing amounts, items, address and next
  steps; transactional only (marketing needs consent).
- **Address book and saved methods** managed through the provider's tokens; delete account and export data
  visible.

## 9. Merchandising UI: badges, bundles, thresholds, reviews

- Badges: few, meaningful ("Nowość", "Bestseller" only when real, "Ostatnie 3 szt." only when true).
- Bundles: show the saving in zł and %, what is in the bundle, and the individual prices.
- Subscriptions: frequency selector, next-delivery date, skip/pause/cancel visible, price per delivery.
- Gift options: message, wrap, hidden prices on the packing slip.
- Back-in-stock: notify-me with consent; pre-order labelled with the real ship date and terms.
- Reviews: request e-mail timing after delivery, photo upload, moderation by policy, visible response path.

## 10. Motion and micro-feedback in shops

Purposeful and fast (150–250 ms): add-to-cart confirmation (button state + cart count bump + drawer
slide), variant change (image cross-fade, price roll without layout shift), wishlist heart, quantity
change, discount applied (total updates with a subtle highlight), error shake limited to the field.
Reduced-motion variants for all. A signature moment can live on the product page (360° or material
reveal), never in the checkout; checkout motion is for clarity only.

## 11. Honest design: dark patterns to refuse

Fake countdowns and scarcity; pre-ticked add-ons or marketing consent; hidden costs revealed late;
confirmshaming ("Nie, nie lubię oszczędzać"); forced account creation; hard-to-find cancel/withdraw;
drip pricing; sneak-into-basket; misleading "was" prices; fake "X osób ogląda"; reviews that are not from
customers; cookie banners with unequal accept/reject. In the EU several of these are unfair practices;
refuse them even if requested and offer an honest alternative that serves the same goal.

## 12. Platform constraints (theme/checkout limits)

On Shopify, Shoper, IdoSell and similar platforms the checkout is often only partly customisable. Work
within what the platform allows: colours, fonts, logo, spacing, button styles, copy, trust elements, order
of optional blocks; use the platform's checkout extensions/branding settings where available; test the
whole flow as a real customer after theme changes; document which parts are platform-controlled so the
design system notes the limit. Headless/custom shops control everything and carry the QA burden.

## 13. QA checklist

- [ ] Price, discount, delivery and total visible and consistent from listing to confirmation; totals come from the server.
- [ ] Product page: gallery, variants, availability and delivery date, sticky action on mobile, compliance data present.
- [ ] Cart: edit, remove, discount, threshold bar, stock/price change messages, empty state.
- [ ] Checkout: guest, autofill, inline validation, error summary, locker picker, BLIK states, wallet buttons, legal labels.
- [ ] Failure paths designed: payment failed, code expired, out of stock, session expired.
- [ ] Mobile 360–430 px: no horizontal scroll, reachable actions, correct keyboards.
- [ ] Accessibility: keyboard through the whole flow, focus visible, labels, errors announced, contrast 4.5:1, no colour-only states.
- [ ] Performance: LCP on product page < 2.5 s, no layout shift, fast cart response.
- [ ] Emails and order pages in the same design system, Polish characters verified.
- [ ] No dark patterns; reviews and counters real; every claim backed.
- [ ] Reduced-motion variants; no motion in the checkout beyond clarity feedback.

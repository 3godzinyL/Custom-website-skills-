# Connecting the website to the shop

Choosing a platform (`shop-platforms.md`) is half of the decision. The other half is **how
the site and the shop become one experience**: one domain or two, one login or two, one
look, one set of analytics, one set of legal pages, one flow of data from product to
invoice. This file gives the seven architectures, the wiring recipes, the data flows and
the end-to-end test that proves the wiring.

## Contents
1. The seven architectures (A–G)
2. Choosing an architecture
3. Wiring recipes
4. Data flows: the integration map
5. One experience: look, navigation, login, cart
6. Domains, cookies, consent and analytics across site and shop
7. SEO for site + shop
8. Checkout and legal wiring
9. Wiring test: one order, end to end
10. Failure paths to test
11. Security and logic before launch
12. Handoff to website-maker, website-design, website-security-checker
13. Output block

---

## 1. The seven architectures

| | Architecture | How it looks | Best for | Costs / risks |
|---|---|---|---|---|
| **A** | **The shop is the site** — the platform hosts everything; marketing pages and blog live in the platform's CMS | one domain, one theme (Shopify, Shoper, IdoSell, Wix…) | most SMB shops; fastest | content tooling limited; SEO flexibility depends on the platform |
| **B** | **Subdomain shop** — marketing site separate (`www.example.pl`), shop on `sklep.example.pl` | two systems, shared brand, DNS CNAME to the platform | strong brand/content site + an off-the-shelf shop | two look-and-feel to keep in sync; two sitemaps; cross-domain analytics; two logins |
| **C** | **Embedded cart or buy buttons** — products and a cart inside the main site, checkout hosted by a provider | Shopify Buy Button/Storefront cart, Ecwid, Snipcart, Stripe Payment Links/Checkout | ≤ 20 products, courses, tickets, a few offers | little stock/shipping logic; outgrown quickly; per-order fees |
| **D** | **Headless** — your front end (Next.js/Astro/…) is the storefront; the commerce engine is an API | Shopify Storefront API, Medusa, Saleor, Commerce Layer; hosted or custom checkout | distinctive UX, content + shop in one codebase, performance | developers; more moving parts; build what SaaS gives free |
| **E** | **Custom shop inside the site** — built with `website-maker` option 3–4 | own DB, admin, Stripe/P24/PayU, invoices | exact fit, no platform fee | full security and logic responsibility → logic-lab audit |
| **F** | **CMS + plugin** — WordPress + WooCommerce | shop and content on the same domain and login | content-led shops, WordPress teams | updates, security, plugin conflicts, performance |
| **G** | **Path-based proxy** — shop served under `/sklep` of the main domain through a reverse proxy/edge worker | one domain, platform shop behind it | SEO equity on one domain without migrating the shop | cookies, absolute URLs, redirects at checkout, platform support limits; needs a developer |

## 2. Choosing an architecture

| If… | Choose |
|---|---|
| few products, no stock/shipping rules, want it live this week | **C** (payment links / buy buttons) |
| standard shop, small team, no developer | **A** |
| strong existing website (or WordPress) and a SaaS shop is wanted | **B**, or **F** if WordPress is the base |
| content/SEO drives sales and the owner wants one domain | **A** with a strong CMS, **F**, **G**, or **D** |
| bespoke product pages, configurator, performance targets, developer available | **D** |
| unique flows (bookings + payments, B2B quotes, marketplace-like) | **E** |
| shop must live on the main domain, but platform is SaaS | **G** (accept the engineering) or **D** |
| digital goods, global VAT headaches | **C** with a merchant of record (checkout hosted by them) |

State the second-best option and the trigger to move to it.

## 3. Wiring recipes

Each recipe lists the steps; confirm names and screens against the vendor's current docs.

### A — The shop is the site
1. Domain registered and DNS under the owner's control; connect to the platform (CNAME/A
   records as the platform instructs); set the primary domain; HTTPS issued; redirect
   `www` ↔ apex consistently.
2. Theme built to the design system (tokens → platform theme settings); navigation, footer,
   legal pages in the platform CMS; blog/guides in the platform blog or a headless blog.
3. Payment methods, shipping zones/rates, tax settings, order e-mails in Polish, invoices.
4. Apps/modules minimal and reviewed (each is a script, a cost and a risk).

### B — Subdomain shop
1. Create the shop on the platform; add `sklep.example.pl` as its custom domain
   (CNAME to the platform host); wait for the certificate; make it the primary domain.
2. Keep the **navigation and footer in sync**: copy tokens and components; for dynamic
   parity expose the main-site menu as JSON and render it in the shop theme, or maintain
   both from one source file in the repo.
3. Header link "Sklep" → shop; shop header link "Strona główna/Poradniki" → site. Shared
   cart indicator is optional (cart count via Storefront API/JS or cookie on `.example.pl`).
4. Cookies and consent shared on the **parent domain** (`.example.pl`) so one consent
   choice covers both; the same consent tool configured on both.
5. Analytics: one GA4 property with **cross-domain measurement** (if you use two domains)
   or one property per parent domain with the same GTM container; UTM parameters preserved
   across links; `purchase` event only on the shop.
6. E-mails sent from the shop use the same domain with SPF/DKIM/DMARC aligned.
7. Two sitemaps submitted; each sitemap lists only its own URLs; canonical tags on both.

### C — Embedded cart or buy buttons
- **Stripe Payment Links / Checkout**: create products and prices in the dashboard (or via
  API), enable the payment methods wanted (cards, BLIK, Przelewy24 where available for the
  account), enable invoice/receipt e-mails and tax collection if applicable, collect shipping
  address and phone where needed, set `success_url` to a thank-you page that **does not grant
  anything by itself**, add the link/button to the page. For fulfilment, handle the webhook
  (`checkout.session.completed`) on a server or via an automation tool: verify the signature,
  record the order, send the e-mail/deliver the file. Use `client_reference_id`/metadata to
  tie the session to your own record.
- **Shopify Buy Button / Storefront cart**: embed the product component or build the cart
  with the Storefront API; checkout redirects to Shopify's hosted checkout (custom domain
  optional on a plan that supports it).
- **Snipcart/Ecwid**: add the script and data attributes to product buttons; the platform
  validates prices by crawling the product URL — keep the HTML price correct and the
  validation setting on; configure payments/shipping in its dashboard.
- Limits to tell the owner: no real stock sync across channels, limited shipping logic,
  per-order fees; the trigger to move to A/D is 20+ SKUs or any stock/shipping rule.

### D — Headless
1. Choose the engine (Shopify Storefront API / Medusa / Saleor / Commerce Layer / BigCommerce);
   model products, variants, collections, metafields/attributes for content blocks.
2. Front end reads products through the API (server-side or at build time), with
   revalidation triggered by **webhooks** (`products/update`, `inventory_levels/update`,
   price changes) so pages are fast and fresh; never cache cart or customer data publicly.
3. Cart mutations through the API from the server or a secure edge function; **the server
   (the commerce engine) computes prices and totals**, the front end only sends variant ids and
   quantities. Checkout: hosted (platform checkout on its domain or a custom checkout domain) or
   own checkout with the engine's payment API.
4. Customer accounts: the platform's account service or your own with OIDC; orders listed
   through the API with ownership checks.
5. SEO: own sitemap and canonicals, product/offer structured data from real data, redirects
   from old URLs, faceted navigation rules (§7).
6. Operations: preview environments, error monitoring, cache purge hooks, fallbacks when the
   API is down (show cached catalogue, disable checkout with a message).

### E — Custom shop
Build with `website-maker` option 3–4 (`website-maker/references/shop-build.md`): server-side
pricing function, order state machine, verified payment webhooks, atomic stock, admin with
roles, invoices/e-mails. Run the logic lab of `website-security-checker` before launch.

### F — WooCommerce
1. One WordPress; hardened (updates, 2FA for admins, limited plugins, backups, a staging
   copy); a lightweight theme or a custom one.
2. Payments (Przelewy24/PayU/Tpay/BLIK plugins or Stripe), shipping (InPost and courier
   plugins), invoices (Fakturownia/inFakt/wFirma/iFirma plugin), consent plugin with Consent
   Mode v2.
3. Performance: page caching with **cart, checkout and account excluded**, object cache,
   image optimisation; test checkout after every plugin update.
4. Legal pages generated and reviewed; `robots.txt` blocks cart/checkout/account paths from
   indexing (noindex where appropriate).

### G — Path-based proxy
1. A reverse proxy or edge worker maps `example.pl/sklep/*` to the platform store, rewrites
   links and assets to the path, preserves cookies for the path, forwards the real host header
   as the platform expects, and leaves `/koszyk`, `/zamowienie` and payment returns working.
2. Confirm the platform officially supports it (some do not; checkout often must stay on the
   platform domain); test redirects after payment and login.
3. Canonicals point to the public path; sitemap lists proxied URLs; monitor for broken
   absolute URLs.

## 4. Data flows: the integration map

Draw this for every shop; each arrow is an integration with an owner, an auth method, a
failure mode and a test.

```
Produkty (źródło prawdy: sklep/ERP/PIM) ──▶ strona (API / feed / webhooki → odświeżenie)
Stany magazynowe (ERP/WMS) ◀──▶ sklep ◀──▶ kanały (Allegro/Amazon przez hub)
Zamówienie ──▶ płatność (webhook podpisany) ──▶ status „opłacone”
          └──▶ księgowość (Fakturownia/inFakt/wFirma/iFirma/…; KSeF przez system)
          └──▶ wysyłka (InPost ShipX/Furgonetka/Apaczka/BaseLinker: etykieta, tracking)
          └──▶ poczta transakcyjna (potwierdzenie, wysyłka, zwrot) 
          └──▶ CRM/mailing/SMS (zgody, segmenty, porzucone koszyki)
          └──▶ analityka (GA4 purchase, Meta/Ads konwersje; server-side + zgody)
Zwroty/reklamacje ──▶ formularz/portal ──▶ płatność zwrotna ──▶ korekta faktury ──▶ stany
Opinie ◀── zaufane źródło (TrustMate/Opineo/Google) ──▶ strona (prawdziwe, oznaczone)
```

Per arrow record: **who triggers**, **who is the source of truth**, **how it authenticates**,
**what happens when it fails or arrives twice or late**, **how it is monitored**. Rules:
- one source of truth per object (product, price, stock, customer, order);
- webhooks are verified, idempotent and reconciled periodically against the provider;
- secrets live on the server, never in the site's JavaScript (publishable keys excepted);
- the site never computes money — it displays what the commerce engine returns;
- KSeF: invoices are issued through an accounting system that handles it; the shop passes
  complete B2B data (NIP, addresses, items, VAT) and stores the KSeF reference returned.

## 5. One experience: look, navigation, login, cart

- **Look**: one design system; the platform theme is built from the tokens; in B/C/G keep
  fonts, colours, spacing, button and form styles identical, and test the shop pages at 360
  and 1440 px. Checkout often has platform limits — design around them rather than fight.
- **Navigation**: the same primary items everywhere; product categories in the main menu;
  a visible cart; search that works on products *and* guides.
- **Login**: simplest is separate accounts (explain "konto w sklepie"); a single sign-on
  needs the platform's feature (e.g. a multipass/SSO option on higher plans, or OIDC in
  headless/custom) — only worth it when users really log into both sides. Guest checkout
  stays available.
- **Cart**: in A/F the same; in B pass users to the shop cart with the selected variant via
  URL (`/cart/<variant>:<qty>` style permalinks where the platform supports it) or the
  Storefront API; in C the cart is the provider's.
- **Content ↔ product**: guides link to products with real availability and price from the
  API/feed (no hard-coded prices); product pages link to the guides that answer pre-purchase
  questions.

## 6. Domains, cookies, consent and analytics across site and shop

- Register domains in the **owner's** name; keep DNS access; document records.
- Subdomains share cookies on the parent domain only for what must be shared (consent state,
  language); never share session cookies across systems.
- **One consent tool**, same configuration on both; marketing/analytics tags load only after
  consent (Google Consent Mode v2 with default denied); the checkout needs no marketing tags.
- **GA4 e-commerce events** with consistent item ids: `view_item_list`, `view_item`,
  `add_to_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase`
  (with `transaction_id`, `value`, `currency`, `items`); deduplicate `purchase`; enable
  cross-domain measurement if the journey crosses domains; use server-side tagging or
  platform conversion APIs where supported and consented.
- UTM and click ids preserved through redirects to the shop and through payment returns.
- Referral exclusions for payment providers so a return from the bank doesn't start a new
  "direct" session.

## 7. SEO for site + shop

- **Subfolder vs subdomain**: for content-led sales prefer one domain (A/F/G/D); a subdomain
  (B) is acceptable and common — then invest in links between the two and consistent
  entity data. Don't split the same topic across two domains.
- Product and category pages: unique titles/descriptions/copy; `Product` + `Offer` structured
  data with real price/availability; `AggregateRating`/`Review` only from verified, shown
  reviews; breadcrumbs; canonical for variants; faceted filters → `noindex` or canonicalise
  where combinations explode; clean pagination.
- Feeds: Google Merchant Center feed (and the free product listings), Meta catalogue, Ceneo;
  keep feed and page price/stock identical.
- Redirects from every old URL when migrating; preserve slugs where possible; 410 for
  products gone for good with a category fallback.
- Sitemaps: products, categories, content; `robots.txt` blocks cart, checkout, account, search
  result pages.
- Answer pre-purchase questions on the page (size, compatibility, delivery times, returns) so
  both users and AI search engines can quote them.

## 8. Checkout and legal wiring

- Order button wording and total price with delivery and taxes shown **before** the order;
  links to regulamin, privacy policy, withdrawal information and the model withdrawal form
  at checkout; confirmation e-mail with the contract terms on a durable medium.
- Discount display with the **lowest price from the previous 30 days** where the rule applies;
  GPSR information per product; allergens/ingredients for food; age gates for restricted goods.
- Company data in the footer and on the order documents; B2B: NIP field, VIES check for EU
  B2B, VAT-OSS settings for EU B2C.
- Withdrawal function: confirm the current status of the EU "withdrawal button" requirement
  in Poland (the EU directive applied from 19 June 2026 while the national act was reported
  withdrawn/suspended mid-2026); a visible, easy withdrawal path is good practice either way.
- Payment pages are the provider's hosted page/elements; card data never touches your server.
- Accessibility of the checkout (WCAG 2.2 AA): labels, errors, keyboard, contrast, focus.

## 9. Wiring test: one order, end to end

Run on a staging shop with **sandbox payments**; tick each step and note the evidence.

1. Product page (from the site) shows the right price and stock; add to cart (variant, quantity).
2. Cart totals = server-side totals; shipping options appropriate to the address; discount code works once.
3. Checkout: guest and logged-in; BLIK code / P24 / card test flow; failed payment, then a retry.
4. Webhook received **once**, verified; order status → *paid*; stock decremented; a replay of
   the webhook does nothing.
5. Customer e-mail (order, paid) correct in Polish with correct amounts and links; merchant
   notification received.
6. Invoice generated in the accounting system with the right NIP/VAT; KSeF reference stored
   (where applicable).
7. Shipping label created via the carrier integration; tracking e-mail sent; status updates.
8. Analytics: `purchase` event once with the right value; consent respected; session
   continuity across domains.
9. Refund (full and partial) → payment provider → order status → stock → credit note →
   customer e-mail.
10. Return/withdrawal request through the visible path.
11. Mobile (360 px) and slow network; accessibility pass; page speed of product, cart and
    checkout.
12. Switch to live keys only after the checklist is green; place one real low-value order
    and refund it (with the owner's consent).

## 10. Failure paths to test

Payment failed/cancelled/timeout; user closes the tab after paying (webhook must complete the
order); late bank confirmation; duplicate webhook; webhook delivered before the redirect;
out-of-stock during checkout; price change during checkout; address change after shipping
rates were shown; coupon used in two tabs; guest checkout with an existing account e-mail;
carrier API down (order must still be saved, label retried); accounting API down (retry queue,
no duplicate invoices); platform API rate limits; cache serving stale price; DNS/SSL expiry.

## 11. Security and logic before launch

- Prices, totals, discounts and stock are decided by the commerce engine/server; the front end
  sends ids and quantities only.
- Payment status only from verified provider notifications; webhook endpoints verify
  signatures on the raw body and re-check amount, currency and order id.
- Staff accounts with 2FA and least privilege; each app/plugin reviewed and minimal; API tokens
  scoped and stored server-side; test/live keys separated.
- Run `website-security-checker` — especially the **logic lab** (negative quantities,
  edited prices, coupons above 100 %, pay-then-modify, parallel redemption) — on staging before
  launch; for custom or headless shops it is mandatory.

## 12. Handoff to the other skills

- **website-maker**: A, B, C, F are mostly configuration plus a design-system theme — maker
  builds the *marketing site* and the integration glue; **D** = option 4 (custom front end +
  API); **E** = option 3–4 (shop build). Pass the "Decyzja o sprzedaży" block.
- **website-design**: shop pages follow `website-design/references/shop-ux.md` (product page,
  cart, checkout, trust, mobile); the theme or front end uses the shared tokens.
- **website-security-checker**: logic lab, webhooks, admin, plugin inventory.

## 13. Output block

Add to SITE-BRIEF §10b after the commerce decision:

```markdown
### Połączenie strony ze sklepem
- **Architektura:** <A–G> — dlaczego; alternatywa i próg przejścia
- **Domeny i DNS:** … (kto jest właścicielem, jakie rekordy)
- **Wygląd i nawigacja:** jak zachowujemy spójność (tokeny, menu, stopka)
- **Konta klientów:** osobne / SSO / gość
- **Zgody i analityka:** narzędzie zgód, Consent Mode v2, zdarzenia GA4, domeny
- **Mapa integracji:** tabela strzałek (źródło prawdy, uwierzytelnienie, awaria, monitoring)
- **SEO:** subfolder/subdomena, feedy, przekierowania, mapy witryny
- **Prawo przy kasie:** wykaz i status niepewnych punktów (z datą)
- **Plan testu okablowania:** kroki z §9, środowisko testowe, klucze sandbox
- **Podział prac:** co robi maker / design / security / właściciel
```

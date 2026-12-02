# Ready-made ways to sell: platforms, links, marketplaces and how they connect to a website

Researched 2026-12-02. Most public comparisons are written by vendors (Shoper, Base, Shopify); treat any price or limit
as grade C until you read the vendor's pricing page, and date it. For the deeper model and the decision tree of the
site-plus-shop question see website-strategist `shop-platforms.md` (models) and `shop-connect-site.md`
(architectures A–G). This file is the quick catalogue.

## Contents
1. Hosted shop platforms
2. Open-source shops
3. Site builders with commerce
4. Links, buy buttons and booking tools
5. Digital goods and subscriptions
6. Marketplaces and channels
7. Support and donation platforms
8. Connecting a ready-made shop to a website
9. Lock-in and exit

## 1. Hosted shop platforms

| Platform | Best for | Notes (source, grade) |
|---|---|---|
| **Shoper** | Polish-first shops, owners who want a ready system, Allegro | native Allegro integration (with IdoSell, the two Polish SaaS with it, per Base, C); fixed subscription, not a percentage of turnover (Shoper, C); Shoper Płatności × Autopay or Przelewy24 with no platform commission on those payments; **unregistered-activity mode** with Autopay (transfers, BLIK, no cards) |
| **IdoSell** | larger Polish catalogues, multi-channel, B2B | native Allegro integration; billing rules changed from 1 August 2026 according to a competitor's article (C): read IdoSell's own price page |
| **Shopify** | international and brand-led shops, strong app ecosystem and themes | Shopify Payments not available in Poland per recent statements (D), so a Polish gateway is added with a surcharge (C); some local integrations (InPost maps, Ceneo) may be paid apps (C); check checkout limits (deep customisation needs Plus) |
| **Sky-Shop and other Polish SaaS** | small and mid shops | check payments, Allegro and invoice integrations on their pages |
| **Wix, Squarespace, Webflow Ecommerce** | small catalogues tied to a site built there | design freedom bounded by the builder; payments and VAT support in Poland must be verified |

## 2. Open-source shops

| System | Best for | Notes |
|---|---|---|
| **WooCommerce** (WordPress) | owners who want control and a huge plugin market | free core, but hosting, themes, extensions, integrations and maintenance cost money and time (C); updates and plugin conflicts are the main risk |
| **PrestaShop** | catalogue shops with Polish modules | similar trade-offs; good Polish ecosystem |
| **Medusa, Saleor** (headless) | custom storefronts, product-led teams | needs developers |

## 3. Site builders with commerce
Use when the site already lives there and the catalogue is small. Verify: Polish payment operators available, VAT
and invoices, InPost/courier integration, export of products and customers.

## 4. Links, buy buttons and booking tools

| Tool | Use | Notes |
|---|---|---|
| **Stripe Payment Links / Buy Button** | a few products, no catalogue | requires a registered business in Poland |
| **Operators' pay-by-link pages** (Przelewy24, PayU, Tpay, Autopay) | one-off or recurring invoices and payments | requires an operator account |
| **Booking tools** (Booksy for beauty; calendars with a deposit feature) | services | use the tool's payment feature or a gateway link; the webhook marks the booking paid |
| **Manual orders** (form + BLIK or transfer) | first orders without a company | no gateway; clear order confirmation and payment instructions |

## 5. Digital goods and subscriptions

| Platform | Use | Notes |
|---|---|---|
| **Lemon Squeezy** (Stripe-owned), **Paddle** | software, SaaS, global digital sales; merchant of record handles VAT | fee as a percentage plus a fixed amount, higher than gateways (B/C, 2026); eligibility and payout for a Polish individual: verify |
| **Gumroad, Payhip, Sellfy, Polar** | creators selling files, courses, memberships | quick start; fee structures differ; tax handling and payouts vary: verify |
| **Stripe Billing** | subscriptions on your own app | needs a registered business in Poland; you handle VAT and invoices unless you add a MoR |

## 6. Marketplaces and channels

- **Allegro:** the default for Polish consumer goods; integrate with a shop or BaseLinker; fees and rules are the
  marketplace's.
- **Etsy, Vinted, OLX:** niche channels; terms, fees and private-versus-business account rules differ: verify.
- **Shopee:** closed its Polish operation in January 2023; do not plan on it (`no-company.md`).
- **BaseLinker (Base):** an integrator for orders, stock and marketplaces, not a shop.
- Marketplaces are a **channel**, not an owned shop: keep your own list of customers and your own brand site.

## 7. Support and donation platforms
Patronite, BuyCoffee.to, Zrzutka.pl, Tipply, Suppi: for creators and fundraising, not for selling goods. Fees and
payout rules are in `no-company.md`; check them on the platform's own pages.

## 8. Connecting a ready-made shop to a website

Use the architectures of `shop-connect-site.md`:
- **A:** the shop is the site (theme carries the marketing pages).
- **B:** the site on the main domain, the shop on a subdomain with a matching theme.
- **C:** buy buttons or an embedded cart inside the site.
- **F:** WooCommerce as the shop and the site together.
Checklist: one look (design tokens carried into the shop theme; website-design `payment-ux.md` for the checkout feel),
one navigation and login story, cookies and consent across domains, analytics across domains, SEO (canonical,
redirects, sitemap), legal pages in the shop, the wiring test (`integration-recipes.md` §8).

## 9. Lock-in and exit
Before choosing, find out: can products, customers and orders be exported; can the domain and the URLs stay; what happens
to the theme; how payments settle if you leave; the notice period. A cheap start is only good if the exit is open.

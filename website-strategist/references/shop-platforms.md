# Which shop? Choosing the commerce model and platform

Whenever the site sells something — products, digital goods, bookings, subscriptions,
tickets, services with prepayment — the strategist makes the **commerce decision** before
the brief is written, because it changes the architecture, the budget, the legal
checklist and what the maker builds. This file is the decision method. The wiring is in
`shop-connect-site.md`.

> Facts about platforms (features, fees, integrations, availability in Poland) change
> quickly. The tables below are the *shape* of the decision; before recommending a
> platform, confirm its current plans, fees and integrations on its own pages and in the
> app/plugin directories, and record the date in the sources list. Never quote prices from
> memory.

## Contents
1. Ask first: what is sold and how
2. The six commerce models
3. Decision tree
4. Platform notes (Poland/EU lens)
5. Total cost of ownership
6. Lock-in, migration, exit
7. What every platform must support for Poland/EU
8. Evidence from the market: what do the leaders use?
9. Questions for the owner
10. Output: the "Decyzja o sprzedaży" block

---

## 1. Ask first: what is sold and how

(When `payments-advisor` is installed, it owns this analysis and the seller-status question: call it and use its "Decyzja o sprzedaży i płatnościach" block; this file
remains the model and platform reference.)

| Dimension | Why it decides |
|---|---|
| **What**: physical goods · digital goods · services/bookings · subscriptions/memberships · tickets/events · B2B quotes/price lists · custom/made-to-order · marketplace (many sellers) | each has a different best-fit tool and different law |
| **Catalogue size and complexity**: 1–20 · 20–500 · 500–10 000+ SKUs; variants, bundles, configurators, personalisation | small = links/buttons; large = real platform and feeds |
| **Order volume and seasonality** | support, performance, fees, stock sync |
| **Markets**: Poland only · EU · global; languages; currencies; VAT (OSS) | payments, tax, shipping, legal pages |
| **Channels**: own site only · + Allegro/Amazon/Etsy · + social shops · + B2B | decides the need for a hub (BaseLinker/Apilo/Sellasist) and feeds |
| **Back-office**: who packs, who invoices, ERP/WMS, accounting tool, KSeF | integrations are the real cost |
| **Team and skills**: nobody technical · a freelancer · an in-house developer | decides SaaS vs open source vs headless vs custom |
| **Budget and timeline**: setup, monthly, transaction fees; launch in days vs months | TCO (§5) |
| **Brand and UX ambition**: template store vs distinctive experience | theme vs headless vs custom |
| **Content**: is content (blog, guides, tools) the engine of sales? | decides where SEO lives (§3, `shop-connect-site.md` §6) |

## 2. The six commerce models

| # | Model | Examples | Strength | Weakness |
|---|---|---|---|---|
| 1 | **Hosted shop platform (SaaS)** | Shopify, Shoper, IdoSell, Sky-Shop, BigCommerce, Wix/Squarespace/Webflow stores, Ecwid | live in days, hosting/security/PCI handled, app ecosystem, support | monthly fees + app fees, theme limits, platform rules, some lock-in |
| 2 | **Self-hosted open source** | WooCommerce (WordPress), PrestaShop, Magento Open Source, OpenCart | full control, no platform licence, large plugin market, one WordPress for content + shop | you own updates, security, performance, backups; plugin conflicts; hidden maintenance cost |
| 3 | **Headless commerce** | Shopify Storefront API (Hydrogen or Next.js/Astro), Medusa, Saleor, Vendure, Commerce Layer, BigCommerce headless, commercetools | any UX, one codebase for content + shop, best performance potential | needs developers; more moving parts; features you get "for free" in SaaS must be built |
| 4 | **Hosted checkout / payment links** | Stripe Payment Links & Checkout, Przelewy24/Tpay/PayU payment links, PayPal buttons, SumUp, Snipcart, Shopify Buy Button/Lite | a "shop" in an afternoon, minimal risk, great for 1–20 products, courses, tickets | no real catalogue, stock, shipping logic or accounts; outgrown quickly |
| 5 | **Merchant of record (digital)** | Paddle, Lemon Squeezy, Polar, FastSpring, Gumroad | they collect and remit VAT/OSS worldwide, handle invoices and chargebacks for software, courses, downloads | fees higher than raw payment processing; digital goods only; less control of the checkout |
| 6 | **Custom-built shop** | `website-maker` option 3–4 (Node + Stripe/P24/PayU, own admin and order DB) | exact fit, no platform fee, any rule or flow | highest build and security responsibility; you build what SaaS gives free; needs the logic-lab audit |
| + | **Marketplace as a channel** | Allegro, Amazon, Etsy, OLX, Empik, Ceneo | traffic and trust on day one | commissions, no customer ownership; not a replacement for an own shop |
| + | **Booking + payment SaaS** (services) | Booksy, Calendly/Cal.com + Stripe, Bookero, Simplybook | availability, reminders, deposits built in | limited branding/logic; check data ownership and fees |

## 3. Decision tree

1. **Digital goods only** (software, templates, courses, downloads, memberships), selling
   cross-border and the owner doesn't want VAT/OSS paperwork → **model 5** (MoR). If they
   do want control and have a developer → Stripe Billing/Checkout + own entitlement logic
   (model 6), accepting VAT duties (Stripe Tax helps; the owner/accountant still files).
2. **Services/bookings** → booking SaaS or the site's own booking (maker option 2–3) with
   deposits through a provider. A product shop is the wrong shape.
3. **1–20 products, no variants, low volume, need to start now** → **model 4**: payment
   links/Checkout from the site, or a Shopify starter/Shoper basic plan if shipping logic
   matters. Revisit at 20+ SKUs or when stock and shipping rules appear.
4. **Physical goods, 20–5 000 SKUs, growth intended, non-technical team** → **model 1**.
   Pick by market: Poland-first with local integrations (BLIK/P24, InPost, Allegro, local
   accounting, Polish support) → Shoper / IdoSell / Sky-Shop **or** Shopify with the right
   apps; international/DTC with strong brand and apps ecosystem → Shopify; very small → Wix/
   Squarespace only if the shop is secondary to the site.
5. **Content is the engine** (guides, comparisons, tools sell the product) and the team knows
   WordPress → **model 2: WordPress + WooCommerce** (one domain, one CMS), *or* model 3 if
   performance and distinct UX matter and a developer is available.
6. **Distinctive experience, configurator, heavy personalisation, one codebase for content +
   shop, performance targets, developer available** → **model 3** (headless: Shopify
   Storefront API when the owner wants Shopify's back-office; Medusa/Saleor when full control and
   self-hosting are acceptable).
7. **B2B: price lists per customer, quotes, minimum orders, ERP/WMS sync, punch-out** → IdoSell
   / Shopify B2B or Plus / Magento-Adobe Commerce / PrestaShop B2B modules / custom
   (model 6) — requirements first, platform second.
8. **Marketplace of many sellers, split payments, KYC** → a dedicated marketplace engine or
   Stripe Connect (custom) — a different project; flag it and involve the owner.
9. **Subscriptions of physical goods** → platform with a mature subscription app (check
   current options) or Stripe Billing + custom; check churn/cancellation rules (consumer law:
   as easy to cancel as to sign up).
10. **Already sells on Allegro/Amazon** → choose a platform with an integration hub
    (BaseLinker/Apilo/Sellasist support, official channel apps) before comparing themes.
11. **The owner has a developer and wants no per-order platform fees** → model 2/3/6, with the
    TCO of maintenance and security counted honestly.

When two options fit, recommend the **simpler one** and say what would trigger a move to
the next (e.g. "Shopify → headless when conversion work needs custom UX"; "payment links →
Shoper when you pass 20 SKUs or need stock and InPost").

## 4. Platform notes (Poland/EU lens)

Qualitative; confirm each line against the vendor's current pages and note the date.

| Platform | Typical fit | Poland/EU notes to verify | Watch-outs |
|---|---|---|---|
| **Shopify** | DTC brands, fast launch, strong app ecosystem and themes, headless option via Storefront API | BLIK/Przelewy24/PayU/Tpay via official apps or gateways; InPost (Paczkomaty) via apps; whether **Shopify Payments** is available for the owner's country and entity type; Omnibus and GPSR fields via apps/metafields; KSeF/invoices via accounting apps | extra transaction fee when a non-Shopify gateway is used (plan-dependent); app costs add up; checkout customisation limits on lower plans; theme code is Liquid |
| **Shoper** | Polish SMB shops, Polish support and integrations built into the product | native InPost, Polish gateways (Przelewy24, PayU, Tpay, Autopay), Allegro integration, Polish templates for legal pages — verify what is included on each plan | smaller global ecosystem; deep customisation is limited by the platform; check export options |
| **IdoSell (IAI-Shop)** | larger Polish/CEE shops, B2B and B2C, many channels, ERP/WMS, multi-warehouse | marketplace integrations (Allegro, Amazon, eMAG…), B2B price lists, multi-language, strong back-office | more complex setup and onboarding; costs depend on the plan and services |
| **Sky-Shop** and other Polish SaaS (RedCart, Comarch e-Sklep, Shopgold…) | budget Polish stores | feature sets vary — compare with a checklist (§7) | check release cadence, export, API |
| **WooCommerce (WordPress)** | content-led shops, owner knows WordPress, many plugins | Przelewy24/PayU/Tpay/BLIK plugins, InPost plugin, accounting plugins (Fakturownia, inFakt, wFirma, iFirma), GDPR/consent plugins | maintenance and security burden; plugin conflicts; performance needs caching with cart/checkout exclusions; HPOS compatibility |
| **PrestaShop** | classic self-hosted Polish/EU shops with a developer | large module market; many Polish modules | module quality varies; upgrades between majors are work; security of third-party modules |
| **Magento / Adobe Commerce** | large, complex catalogues and B2B with a dev team | extensive but heavy | cost and complexity; rarely the right answer for SMB |
| **BigCommerce** | mid-market, API-first, multi-storefront | confirm local payments and Polish integrations | smaller Polish partner base |
| **Wix / Squarespace / Webflow Ecommerce** | brochure site with a few products | confirm BLIK/P24, InPost and invoicing support before choosing | limits on catalogue size, checkout logic, integrations |
| **Medusa / Saleor / Vendure** (headless engines) | developer-led custom storefronts, full control | payment/shipping integrations may need to be built or adapted for PL (P24, BLIK, InPost) | you operate hosting, upgrades, security; the admin is yours to run |
| **Stripe Checkout / Payment Links / Billing** | few products, digital, subscriptions | Stripe supports BLIK and Przelewy24 among methods — confirm for the account's country; Stripe Tax for VAT calculation | no catalogue/stock/shipping engine; invoices and Polish accounting need an integration |
| **Paddle / Lemon Squeezy / Polar / Gumroad** | digital products as merchant of record | they handle VAT/OSS and invoices to buyers; check payout and fee model | digital only; limited local payment methods in some cases |
| **Snipcart / Ecwid / Shopify Buy Button** | add a cart to an existing site | confirm Polish payments and shipping connectors | per-order fees and limits; styling constraints |

## 5. Total cost of ownership

Estimate over 24 months and show the owner the **shape**, labelled as estimate with sources:

```
Koszt = start (konfiguracja, motyw/design, treści, migracja) 
      + abonament platformy (plan) + aplikacje/wtyczki/moduły (miesięcznie)
      + prowizje transakcyjne platformy (jeśli bramka zewnętrzna) + opłaty bramek (% + stała)
      + wysyłka (aplikacje, integracje kurierskie, etykiety)
      + księgowość i fakturowanie (integracja, KSeF)
      + hosting, CDN, backupy, monitoring (modele 2/3/6)
      + utrzymanie i bezpieczeństwo (aktualizacje, audyt, naprawy)
      + marketing kanałów (Allegro/Google Merchant/Ceneo), mailing/SMS
      + obsługa klienta
```
Rules: compare at the owner's **expected order volume** (fixed fees dominate low volume,
percentage fees dominate high volume); include app/plugin fees; name the one cost most
likely to surprise them for this platform; never quote vendor prices without a date and
URL. A free open-source licence is not a free shop.

## 6. Lock-in, migration, exit

Before choosing, check how to get out: export of products (CSV/API), customers (with consent
status), orders and invoices, images, reviews, redirects map (old URL → new URL), blog and
pages, discount codes, subscriptions (card tokens often can't move: plan the migration with
the payment provider). Prefer owning: domain, DNS, Google Merchant/Analytics/Search Console
accounts, payment-provider account, brand assets. Ask: "Co się stanie z danymi, jeśli za
rok zmienimy platformę?"

## 7. What every platform must support for Poland/EU

Use as a vendor checklist (Jest / Aplikacja / Brak / Do sprawdzenia):

- **Payments**: BLIK (incl. fast/one-click where offered), Przelewy24 / PayU / Tpay /
  Autopay / PayNow / imoje, cards, Apple Pay / Google Pay, BNPL where the audience uses it
  (PayPo, Twisto, instalment services), cash on delivery if the category expects it;
  webhook-confirmed statuses; refunds from the admin.
- **Shipping**: InPost Paczkomaty (map widget + labels), courier options, pickup points,
  tracking e-mails, shipping rules per country/weight/value, free-shipping threshold, returns
  labels.
- **Invoices and tax**: invoice with NIP at checkout (B2B), VIES validation for EU B2B,
  integration with an accounting tool (Fakturownia, inFakt, wFirma, iFirma, Subiekt, Comarch
  Optima), **KSeF** readiness through that tool (in force for most companies since 2026 —
  confirm the owner's status and deadline), VAT OSS for EU B2C, correct VAT rates per product.
- **Consumer law**: regulamin, withdrawal information and model form, order confirmation on a
  durable medium, a clearly labelled order button ("zamawiam z obowiązkiem zapłaty"), total
  price with taxes and delivery before ordering, **Omnibus** lowest price in the previous 30
  days next to discounts, **GPSR** manufacturer/responsible-person and safety data per product,
  complaint (reklamacja) procedure; the **EU withdrawal function** ("withdraw here") — an EU
  directive applied from 19 June 2026 while the Polish implementing act was reported as
  withdrawn/suspended mid-2026: **verify the current status** and implement a visible
  withdrawal path if it is in force or cheap to add.
- **Privacy and marketing**: consent management with Google Consent Mode v2, cookie-less
  essential checkout, unticked marketing consents, double opt-in newsletter, data processing
  agreements with the platform and apps.
- **Feeds and channels**: Google Merchant Center feed, Meta catalogue, Ceneo, Allegro/Amazon
  via a hub, GA4 e-commerce events (view_item, add_to_cart, begin_checkout, purchase).
- **Accessibility**: checkout and product pages that meet WCAG 2.2 AA (the European
  Accessibility Act applies to e-commerce services for consumers since 28 June 2025, with a
  micro-enterprise exemption for services — check the owner's size and the Polish act).
- **Operations**: stock per variant, low-stock alerts, back-in-stock notifications, abandoned
  cart e-mails, order status e-mails in Polish, roles and 2FA for staff, audit log, API and
  webhooks, backups/export.

## 8. Evidence from the market: what do the leaders use?

Before recommending, find out what the category's leaders actually run — it shows what is
proven for this niche and market, and which integrations exist:

```bash
node scripts/site-census.mjs https://leader1.pl https://leader2.pl https://leader3.pl --out census.json
```
Record per leader: platform, payments, shipping, consent tool, review widget, number of
product/category/guide URLs. Also look at the platform's partner directory for agencies in
the owner's country and at app-store listings for the integrations that matter. Read 1–3★
reviews of the platform from real merchants (and of the key apps) — recurring complaints
(support, performance, fee surprises, migration pain) are decision inputs.

## 9. Questions for the owner

1. Co sprzedajesz (fizyczne / cyfrowe / usługi / abonament) i ile pozycji? Z wariantami?
2. Ile zamówień miesięcznie dziś i za rok? Sezonowość?
3. Sprzedajesz już na Allegro/Amazon/Etsy/OLX? Chcesz zostać na tych kanałach?
4. Jak teraz pakujesz, wysyłasz, wystawiasz faktury (jaki program księgowy, KSeF)?
5. Które metody płatności i dostawy są dla klientów konieczne (BLIK, InPost, pobranie)?
6. Sprzedajesz tylko w Polsce czy też za granicę? Jakie języki i waluty?
7. Kto będzie dodawał produkty i obsługiwał zamówienia? Poziom techniczny?
8. Czy masz programistę (własnego lub stałego freelancera)?
9. Budżet na start i miesięczny; ile jesteś gotów zapłacić za wygodę (abonament) vs czas?
10. Czy ważniejsze jest uruchomienie w tydzień czy niezależność i pełna kontrola?
11. Czy treści (poradniki, blog) mają napędzać sprzedaż? Kto je tworzy?
12. Co jest dla Ciebie nie do przyjęcia (prowizje od zamówień, uzależnienie od platformy, dane u obcego)?

## 10. Output: the "Decyzja o sprzedaży" block

Goes into `SITE-BRIEF.md` §10b (`maker-handoff.md`) and into the idea-board message as a
decision for the owner (TAK / NIE / MOŻE on the recommended model):

```markdown
### Decyzja o sprzedaży (stan na <data>, źródła: nr …)
- **Co sprzedajemy i jak:** …  · skala: …  · rynki: …  · kanały: …
- **Rekomendowany model:** <1–6 / hybryda> — dlaczego (3 powody z odpowiedzi właściciela i radaru)
- **Platforma / narzędzie:** <nazwa> · alternatywy: <A — kiedy lepsza>, <B — kiedy lepsza>
- **Architektura połączenia ze stroną:** <A–G z shop-connect-site.md> — dlaczego
- **Płatności / dostawa / faktury / KSeF:** <konkretne usługi>
- **Integracje i przepływ danych:** produkty ← …, stany ← …, zamówienia → …, faktury → …
- **Koszt (szacunek na 24 mies., oznaczony, ze źródłami):** start … · miesięcznie … · prowizje …
- **Prawo i zgodność:** lista wyzwolonych reguł + status niepewnych (z datą)
- **Co uruchamia przejście na wyższy poziom:** <próg>
- **Ryzyka i pytania otwarte:** …
- **Wymagane od właściciela:** konta, dane firmy, produkty, zdjęcia, regulamin do przejrzenia przez prawnika
```

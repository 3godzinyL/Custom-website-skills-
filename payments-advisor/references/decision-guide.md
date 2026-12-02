# Decision guide: from the product to the best way to sell and get paid

Use it first. The goal is one recommendation (plus the second-best and the trigger to switch), not a tour of
every tool. Facts about vendors change: every fact you rely on gets a date and a source grade
(`research-playbook.md` of website-strategist: primary > established secondary > vendor marketing > lead-only), and
vendor marketing is never the only source.

## Contents
1. Analyse the product (ten questions)
2. Classify the sale
3. Route matrix
4. Build vs ready-made vs payment link
5. Websites and apps: what differs
6. Recommendation block (output)
7. Second-best and switch triggers

## 1. Analyse the product (ten questions)

Read the prompt, the brief or the site first; ask only what is still unknown (at most four questions, with typical
answers suggested).

1. **What exactly is sold?** physical goods · digital file or licence · access/subscription · a service or booking ·
   tickets/events · donations or support · B2B quotes and invoices.
2. **How many items and variants?** 1–5 items · tens · hundreds · custom orders.
3. **Price level and basket:** typical order value, max order value, how often a customer returns.
4. **Who buys:** consumers (B2C), companies (B2B, need invoices with NIP), both; country and currency.
5. **Fulfilment:** shipping (InPost, couriers), instant digital delivery, on-site, recurring.
6. **Legal status of the seller:** no company · unregistered activity (działalność nierejestrowana) · sole
   proprietorship (JDG) · company (sp. z o.o.). It changes which payment providers are even possible (`no-company.md`).
7. **Volume:** orders per month now and in a year; peaks (seasonal drops).
8. **Existing tools:** Allegro account, accounting (inFakt, wFirma, iFirma), warehouse (BaseLinker), a site or a CMS.
9. **Team and time:** who will add products, answer customers, pack orders; technical skills.
10. **Constraints:** budget (setup and monthly), the need for own brand experience, data ownership, time to launch.

## 2. Classify the sale

| Class | Typical signals | Examples |
|---|---|---|
| **S1 Few items, simple** | 1–10 products, low volume, a person sells | handmade items, a course, a template pack |
| **S2 Catalogue** | tens–hundreds of SKUs, variants, shipping, returns, stock | clothing, cosmetics, food |
| **S3 Digital** | files, licences, e-books, presets, software | e-book, plugin, preset, game asset |
| **S4 Service or booking** | appointments, deposits, quotes | cleaning, clinic, workshop |
| **S5 Subscription / membership** | recurring billing, access control | SaaS, newsletter, club |
| **S6 Support / donations** | tips, monthly support, fundraising | creators, NGOs, communities |
| **S7 B2B** | invoices, price lists, RFQ | industrial parts, agencies |
| **S8 Marketplace presence** | sell where the buyers already are | Allegro, Etsy, Vinted, OLX |

## 3. Route matrix

Routes: **R1** payment link or buy button on the site · **R2** hosted platform shop (Shoper, IdoSell, Shopify…) ·
**R3** WooCommerce or PrestaShop on own hosting · **R4** own checkout (custom, with a gateway) · **R5** headless
storefront on a commerce backend · **R6** marketplace · **R7** merchant-of-record platform for digital goods · **R8**
donation/support platform · **R9** manual orders (form + transfer/BLIK phone) as a first step.

| Class | Seller status | Best first choice | Second | Notes |
|---|---|---|---|---|
| S1 | no company / unregistered | R9 → R2 with a provider that accepts unregistered activity; or R6 | R8 if it is support | stay under the quarterly limit (`no-company.md`) |
| S1 | JDG or company | R1 (payment link) or R2 | R4 | the cheapest way to start; add a real shop when orders grow |
| S2 | JDG or company | R2 (Shoper/IdoSell if PL-first and Allegro matters; Shopify if international/brand-led) | R3 | count TCO over 2–3 years, not the first month |
| S2 | needs custom UX or logic | R5 or R4 | R2 + customisation | only if the business case pays for the build and maintenance |
| S3 | any (check eligibility) | R7 (merchant of record handles VAT) | R4 with Stripe | payout rules for individuals differ per vendor: verify |
| S3 | JDG/company, PL buyers | R1/R4 with BLIK + a gateway | R7 | consider Polish invoices and KSeF |
| S4 | JDG or company | booking tool + online deposit (R1) or R4 | R2 for products | webhook marks the booking as paid |
| S4 | no company | take payment on site or by transfer; no online provider unless unregistered activity is accepted | R9 | do not promise card payments you cannot legally take |
| S5 | company/JDG | Stripe Billing or Paddle/Lemon Squeezy (MoR) | gateway with recurring (PayU, Autopay) | cancellation must be as easy as signup |
| S6 | no company | R8 (Patronite, BuyCoffee, Zrzutka, Tipply, Suppi: check payout rules) | PayPal Giving where relevant | fees are taken by the platform |
| S7 | JDG/company | R2/R3 with B2B price lists, or R4 + invoices; RFQ forms | marketplace B2B | KSeF, NIP on checkout, payment terms |
| S8 | any | R6 as a channel, not as the only store | own shop later | marketplaces can change terms or close (Shopee left Poland in January 2023) |

Rules of thumb:
- **Start small, keep the exit.** The first choice should be the one you can leave: export products and customers,
  keep the domain, keep the customer list.
- **Do not build what a platform already does well** (cart, taxes, invoices, shipping labels) unless the product
  needs something no platform offers.
- **Money logic never lives in the browser** (see website-maker `shop-build.md`): any route that has a server of its
  own computes prices and verifies payment notifications there.
- **A "site + shop" is usually two decisions**: where the story lives (the site) and where the transaction lives
  (the shop). `shop-connect-site.md` of website-strategist has architectures A–G for wiring them.

## 4. Build vs ready-made vs payment link

| Choose | When | Risk |
|---|---|---|
| **Payment link / buy button** | up to ~10 products, no variants or stock, low volume, a person fulfils orders | manual work grows quickly; no cart, limited invoices |
| **Ready-made shop (SaaS)** | catalogue, shipping, returns, invoices, a non-technical owner, fast launch | monthly fee, platform limits, theme customisation, lock-in |
| **Open-source shop (WooCommerce, PrestaShop)** | the owner wants control and has hosting and maintenance capacity | security updates, plugin conflicts, speed |
| **Own checkout (custom)** | unusual flow (configurators, bookings with rules, B2B pricing), the team can maintain it | you own every bug in money logic; needs the security lab before launch |
| **Headless** | a premium front-end on a commerce backend, a team | complexity and cost |
| **Marketplace** | demand is on the marketplace and you need reach | fees, dependence, weak brand |
| **MoR platform** | digital goods sold globally | higher fee, less control, payout rules |

## 5. Websites and apps: what differs

- **Website or shop:** everything above. The site's own checkout can redirect to a hosted payment page (simplest and
  safest) or embed fields (cards via the provider's elements, BLIK code field).
- **Web app / SaaS:** subscription billing, entitlements, invoices, dunning; the payment provider's billing portal
  covers most needs. Entitlements change only from verified webhooks.
- **Native mobile app:** digital goods and subscriptions generally must use the store's billing (Apple, Google), with
  commissions and regional exceptions that changed several times recently; physical goods and real-world services use
  normal gateways. **Verify the current store rules on the day of the decision** (`app-monetization.md`).
- **Desktop apps and bots** (Electron, trading bots): licence keys through a MoR or a gateway; never ship secrets in the
  client; the licence server is the authority.

## 6. Recommendation block (output)

```markdown
## Decyzja o sprzedaży i płatnościach — <projekt>
Stan na <RRRR-MM-DD> · Pewność: Potwierdzone / Prawdopodobne / Założenie
- **Produkt i klasa:** <co, S1–S8, wolumen, kupujący, status sprzedającego>
- **Rekomendacja:** <trasa R1–R9 + konkretne narzędzie> — dlaczego (3 punkty tied to the answers)
- **Metody płatności:** <BLIK, karty, Apple/Google Pay, przelew, pobranie, raty> — kolejność dla tego rynku
- **Operator płatności:** <nazwa> — wymagania wobec sprzedającego, aktywacja, orientacyjne koszty (źródło, data)
- **Koszt w 12–36 miesięcy:** <abonament + prowizje + integracje + utrzymanie, oznaczone jako szacunek>
- **Druga opcja i wyzwalacz zmiany:** <kiedy przejść wyżej/niżej>
- **Prawo i podatki do sprawdzenia:** <limit, VAT, faktury, KSeF, regulamin, odstąpienie> (nie jest to porada prawna)
- **Co potrzebuję od właściciela:** <konta, dokumenty, dane do faktur, cennik>
- **Test okablowania:** <plan z integration-recipes.md §8>
```

## 7. Second-best and switch triggers

Always name the second choice and what moves the project to it, in numbers where possible: "przejdź z linków do
płatności na Shoper, gdy zamówień jest więcej niż 30 miesięcznie albo pojawią się warianty"; "zarejestruj JDG, gdy przychód
w kwartale zbliża się do limitu albo klienci potrzebują faktur"; "przejdź z platformy na własny checkout, gdy
konfigurator jest sercem produktu i przynosi większość przychodu".

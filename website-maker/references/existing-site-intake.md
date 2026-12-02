# Existing-site intake: read the site before changing anything

Shared by `website-design` and `website-maker` (identical copy in both). Use it whenever the project
already has a site: a redesign, a set of demos on a live site, new features, fixes. It is short on
purpose: ten minutes of reading prevents most breakage. Output: a one-page `EXISTING-SITE-MAP.md` that
every other skill (and the security audit) can reuse.

## Contents
1. Access level
2. Detect the stack
3. Inventory
4. What must not break
5. Platform adapters
6. Route and scope
7. Backups and where to work
8. Quick check (10 minutes)
9. `EXISTING-SITE-MAP.md` template

## 1. Access level

| Level | What you have | What you can do | What to say |
|---|---|---|---|
| **A. URL only** | a live address | demos from public content (copy, images, structure); a style package (tokens + CSS + instructions) | "Mam tylko adres. Dema zrobię z publicznych treści; wdrożenie wymaga dostępu do plików lub panelu." |
| **B. Source** | the project folder or repository | everything: demos, redesign in place on a branch, features | proceed; make a branch or a copy first |
| **C. CMS or platform admin** | login to WordPress, Shopify, PrestaShop, Webflow… (given by the owner) | theme-level redesign within the platform's rules | read-only first, theme copy, never edit the live theme directly |
| **D. Export or backup** | a zip or a theme export | like B in a sandbox | work in a copy; hand back a package |

Ask once, in one message: "Masz pliki strony, dostęp do panelu czy tylko adres?". If the answer is unclear, start
with A and say what B would add.

## 2. Detect the stack

Signals (files first, then the page source):

| Signal | Stack |
|---|---|
| `index.html` + `css/` + `js/`, no `package.json` | static HTML/CSS/JS |
| `package.json` with `astro`, `next`, `nuxt`, `vite`, `@sveltejs/kit` | modern framework; look for `src/`, `pages/` or `app/` |
| `tailwind.config.*`, utility classes in markup | Tailwind (map tokens into `theme.extend` via `var(--…)`) |
| `styled-components`, `emotion`, `*.module.css` | CSS-in-JS or CSS modules |
| `wp-content/`, `functions.php`, `style.css` with a theme header, `theme.json` | WordPress (classic or block theme); `elementor`, `et-` (Divi), `wpb` mean a page builder |
| `woocommerce` templates | WooCommerce |
| `layout/theme.liquid`, `sections/`, `config/settings_schema.json` | Shopify (Online Store 2.0 if `templates/*.json`) |
| `themes/<name>/`, `.tpl`, `modules/` with PrestaShop markers | PrestaShop |
| platform footprints in the HTML (Shoper, IdoSell, Sky-Shop, BaseLinker store) | hosted Polish shop platforms, limited templating |
| `webflow` classes, `w-nav`, `data-wf-` | Webflow export or hosted |
| `wixstatic`, `squarespace` assets | Wix or Squarespace (hosted, limited custom code) |
| `framer` markers | Framer |

`site-census.mjs <url>` from website-strategist (when installed) detects the stack of a
live site from outside. Without it, read the page source and the `generator` meta tag.

## 3. Inventory

Write down, briefly:
- **Pages and templates:** URLs or files; shared partials (header, footer, layouts); special pages (404, search,
  cart, checkout, account, legal, thank-you, e-mail templates).
- **Components and states:** menus, sliders, accordions, modals, forms; hover, focus, error, empty, loading.
- **Styles:** where they live (CSS files, inline, builder settings), the current palette, fonts, sizes, breakpoints.
  Run `node scripts/consistency-audit.mjs <styles-dir> --html <pages-dir>` (website-design) to measure the ad-hoc
  values and contrast problems.
- **Scripts and third parties:** analytics, tag managers, chat, booking, payment iframes, maps, consent banner,
  reviews widgets, A/B tools.
- **Forms and flows:** every form, where it posts, what the back end expects; the cart and checkout if any.
- **Content and assets:** real photos (quality, number), logo format, copy length, languages.
- **Tests and CI** if any (so they keep passing).
- **Baseline:** screenshots of every key page at 390 and 1440 px, and the current speed impression.

## 4. What must not break

List these in `EXISTING-SITE-MAP.md` as the **contract** of the site; every change keeps it or updates all users.
- **URLs** and redirects, canonical and hreflang tags, sitemap, robots.
- **IDs, classes and `data-` attributes** used by scripts, analytics, tests and third-party widgets.
- **Form field names**, hidden fields, action URLs, anti-spam fields, consent checkboxes.
- **SEO markup:** titles, descriptions, headings order, schema.org, Open Graph, alt texts.
- **Tracking:** analytics events, conversion pixels, consent logic.
- **Payments and logins:** iframes, redirects, webhook URLs, session cookies.
- **Content:** legal pages and mandatory information (company data, withdrawal, privacy).
- **Accessibility features** that exist (skip links, ARIA, focus handling).

## 5. Platform adapters

How the same design lands on each platform. Choose the strategy before the demos so the demos only promise what can
be delivered.

| Platform | Strategy | Watch out for |
|---|---|---|
| **Static / own code** | tokens file + base + components, replace in place on a branch | inline styles, duplicated CSS, selectors used by JS |
| **Framework (Astro, Next, Nuxt, SvelteKit)** | tokens as CSS variables in the global stylesheet or layout; components restyled one by one | CSS-in-JS and scoped styles; build step; keep props and routes |
| **Tailwind** | map tokens into `theme.extend` (`colors`, `fontFamily`, `borderRadius`, spacing) via `var(--…)`; replace utility choices, not the system | arbitrary values (`[#123]`) scattered in markup |
| **WordPress, block theme** | edit `theme.json` (palette, typography, spacing) and the templates; patterns for sections | the Site Editor overrides in the database; plugins that inject CSS |
| **WordPress, classic or builder** | child theme with a tokens file; builder global styles (Elementor/Divi) set once; custom CSS for the rest | builder-generated inline CSS; updates overwriting the parent theme |
| **WooCommerce** | the shop templates through the theme's `woocommerce/` overrides; keep hooks and form names | checkout plugins, payment gateway markup |
| **Shopify (OS 2.0)** | theme settings (`settings_schema.json`), section schemas, CSS variables in `theme.liquid`; app blocks | checkout customisation is limited (Plus for deep changes), app-injected markup |
| **PrestaShop** | child theme, SCSS variables, overridden templates | module overrides, upgrades |
| **Shoper, IdoSell, Sky-Shop and similar** | the platform's template editor and custom CSS; say what cannot change (checkout, some blocks) | locked markup, limited JS |
| **Webflow, Framer** | design the style guide and classes inside the tool; deliver tokens as variables, custom code only where the tool allows | export vs hosted; interactions defined in the editor |
| **Wix, Squarespace** | custom CSS and the theme options only; say that a full redesign means a different platform | design freedom is bounded; do not promise what the editor cannot do |

If the platform blocks a major part of the desired direction, say so **before** the demos and show demos inside the
boundary, plus one clearly labelled "poza platformą" demo only if the owner may migrate.

## 6. Route and scope

Decide with the owner's words (`skill-routing.md` §2):

| The request is about… | Route | Output |
|---|---|---|
| look only | design alone: four demos × three sets → redesign | redesign on a branch or copy |
| look + features | design first, then maker | redesign, then slices |
| features, pages, fixes | maker, existing-site mode | change list (S/M/L), slices |
| "what is missing" | strategist Mode A | growth report |

State the scope back in three lines and what is **out** of scope (pages left in the old style, platform limits).

## 7. Backups and where to work

- Make a git branch (`redesign/<name>`) or a sibling copy before the first change; never overwrite originals.
- No git: copy the folder with a dated name, or export the theme.
- Test servers get isolated state (own data directory, different port); stop them when done.
- Production, DNS, payment and mail settings are not touched without an explicit instruction.

## 8. Quick check (10 minutes)

Before promising anything, look at: broken internal links and images; every form submits (to a test endpoint if
possible); mobile menu opens and closes; no horizontal scroll at 360 px; console errors; mixed content; fonts
(Polish glyphs); consent banner behaviour; page weight of the home page; obvious security smells (exposed `.env`,
`.git`, source maps) → hand to the security-checker, do not fix silently. Record results in the map; they become the
"before" baseline and the parity list for after.

## 9. `EXISTING-SITE-MAP.md` template

```markdown
# Mapa istniejącej strony — <nazwa>
Data: <RRRR-MM-DD> · Poziom dostępu: A/B/C/D · Trasa: design / design+maker / maker / audyt

## Stos i hosting
<platforma, framework, CSS, build, hosting, kto edytuje>

## Strony i szablony
<lista URL lub plików, części wspólne, strony specjalne>

## Komponenty i stany
<menu, formularze, slidery, modale…; co ma stany błędu/pusty/ładowanie>

## Kontrakt: czego nie wolno zepsuć
- URL-e i przekierowania: …
- ID/klasy używane przez skrypty, analitykę, testy: …
- Pola formularzy i adresy akcji: …
- SEO i dane strukturalne: …
- Śledzenie, zgody, płatności, logowanie: …

## Ograniczenia platformy
<co można, czego nie można; wniosek dla dem>

## Wyniki szybkiego sprawdzenia (przed zmianami)
<linki, formularze, mobile, konsola, fonty, waga; zrzuty w …>

## Zakres
- W zakresie: …
- Poza zakresem: …
- Kopia zapasowa / gałąź: …
```

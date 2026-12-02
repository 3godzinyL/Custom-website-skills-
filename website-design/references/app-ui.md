# App UI: patterns for product interfaces

Websites sell and explain; apps are **used for hours, by people who know what they want to do**.
Design for speed, clarity, state and trust rather than for first-impression drama. This file
gives the pattern set for web apps, SaaS, dashboards, internal tools, desktop apps (Electron/Tauri
UIs) and the shared parts of mobile UIs. The tokens, craft pass and motion system of the chosen
direction still apply; here we add structure and states.

## Contents
1. Principles
2. Information architecture and navigation
3. Layout and density
4. Data display: tables, lists, cards, charts
5. Forms and inputs
6. States: empty, loading, error, offline, forbidden, limit reached
7. Feedback, undo and confirmations
8. Onboarding and first-run
9. Settings, account, billing, data controls
10. Power-user features: command palette, shortcuts, bulk actions
11. Collaboration, notifications, activity
12. Dark mode, theming and density controls
13. Accessibility and internationalisation
14. Performance and perceived performance
15. Desktop and mobile specifics
16. Motion in apps
17. Security-aware UI
18. QA checklist

---

## 1. Principles

1. **Speed of the core loop.** The most frequent action takes the fewest steps; defaults are
   right most of the time; common paths are keyboard-reachable.
2. **State is the product.** Every screen has designed states (empty, loading, partial, error,
   offline, no permission, limit reached, success); the happy path alone is a prototype.
3. **Clarity over cleverness**: plain labels, consistent terms, predictable placement; no mystery icons
   without text on primary actions.
4. **Reversibility**: undo beats confirm dialogs; destructive actions are explicit, scoped and
   recoverable where possible.
5. **Density with rhythm**: more information per screen than a marketing site, held together by spacing,
   alignment and a restrained type scale.
6. **The server is the truth**: the UI shows what the server confirmed; optimistic updates roll back
   gracefully; permissions shown ≠ permissions enforced (the server enforces).
7. **One design system**: tokens, components with all states, patterns documented; no one-off styles.

## 2. Information architecture and navigation

- Model the navigation on **nouns users manage and verbs they perform**: primary sections (3–7), a
  global search, a create button, account menu. Don't mirror the database or the org chart.
- **Patterns**: left sidebar (collapsible, grouped, with counts) for many sections; top bar for few
  sections or content-heavy tools; tabs for views of the same object; breadcrumbs for deep hierarchies;
  bottom tab bar on mobile (≤ 5 items); command palette as the universal shortcut.
- Current location is always clear (active state not by colour alone); URLs are shareable and restore
  state (filters, selection, tab) so back/forward and deep links work.
- Workspace/organisation switcher with clear current context; project/scope selector at the right level.
- Keep destructive and rarely used items out of the primary navigation.

## 3. Layout and density

- A 4/8 px spacing scale, a small set of container widths, readable line length (60–75 characters) for text,
  full width for data.
- Page anatomy: title + breadcrumbs + primary action → filters/toolbar → content → footer actions;
  sticky headers/toolbars for long lists; side panels (detail drawers) to keep context.
- **Density control** (comfortable / compact) for data-heavy tools; compact never drops touch targets
  below usable sizes on touch devices.
- Master–detail and split views for triage workflows (inbox, tickets); resizable panels with remembered widths.
- Responsive behaviour is designed: tables become cards or scroll with a sticky first column; sidebars
  collapse; toolbars wrap into menus; critical actions remain reachable.

## 4. Data display: tables, lists, cards, charts

- **Tables**: left-aligned text, right-aligned tabular numbers (`font-variant-numeric: tabular-nums`),
  sticky header and first column where needed, column visibility and order, resizable columns for wide data,
  sorting indicators, row hover and selection (checkbox column), row actions menu, truncation with tooltip,
  inline editing only where the loop benefits, **bulk actions bar** after selection (with count and clear),
  pagination or virtualised infinite list with total count, saved views/filters, export, empty and
  filtered-empty states, loading skeleton rows, error row retry.
- **Filters**: chips for active filters, a filter builder for power users, saved filters, "clear all"; filters
  reflected in the URL.
- **Lists/cards**: when items have images or rich content; consistent card anatomy; avoid nested cards
  with shadows on shadows.
- **Status**: badges with text + shape/colour from a limited semantic set (neutral, info, success, warning,
  danger); never colour alone; consistent across the product.
- **Charts** (see the `dataviz` guidance): one message per chart, labelled axes and units, colour-blind-safe
  palettes, direct labels where possible, tooltips that don't hide data, time ranges with presets, comparison
  to previous period, accessible summaries (data table toggle), no chart junk; KPI tiles with value, delta and
  context.
- Numbers, dates, currencies and units follow the locale (pl-PL: space thousands separator, comma decimal,
  `dd.MM.yyyy`, 24 h); relative time with an absolute tooltip; time zones explicit where relevant.

## 5. Forms and inputs

- Labels above inputs (always visible); helper text for format and purpose; placeholder never replaces a
  label; required marked consistently (mark optional if most are required).
- Group related fields; single column by default; sensible field widths; `autocomplete` and input types
  (`email`, `tel`, `numeric`/`inputmode`), masks that accept paste.
- **Validation**: on blur and submit, specific messages ("Podaj numer w formacie 600 100 200"), error summary
  with links on long forms, never clear the user's input, disable submit only while sending (not as validation),
  show progress and success.
- Save patterns: **explicit save** for settings/forms with a dirty-state indicator and a leave-without-saving
  guard; **autosave** for documents with a visible "Zapisano" state and conflict handling.
- Complex inputs: date and range pickers with typing support, combobox with search and creation, multi-select
  with chips, file upload with drag-drop, progress, size/type limits and error states, rich text with
  sanitised output, tag inputs, code/JSON editors with validation.
- Multi-step flows only when steps are genuinely different; allow going back and keep entered data.
- Destructive inputs (type the name to delete) only for high-impact actions.

## 6. States: empty, loading, error, offline, forbidden, limit reached

| State | Pattern |
|---|---|
| **First-time empty** | explain what lives here, offer the primary action, show a sample or template, link to help |
| **Filtered empty** | say that filters hide everything, show active filters, "wyczyść filtry" |
| **Loading** | skeletons shaped like the final layout for lists/cards/tables; spinners only for short, small actions; progress for long jobs with cancel |
| **Partial / stale** | show cached data with a "ostatnia aktualizacja" stamp and a refresh |
| **Error** | what happened, what the user can do, retry; the request id for support; never blame the user; no stack traces |
| **Offline** | clear banner, which actions queue and which are blocked, sync status when back |
| **Forbidden (403)** | explain the missing permission and who can grant it; don't reveal existence of objects the user shouldn't know about (use not-found when appropriate) |
| **Limit reached** | plain message with the limit, current usage, and the upgrade or clean-up path |
| **Success** | confirmation proportional to importance: inline check, toast, or a result screen |
| **Long-running** | job list/status with progress, notification on completion, resumable |

## 7. Feedback, undo and confirmations

- Immediate acknowledgement of every action (pressed state, optimistic update, subtle motion), then the
  result; toasts for non-blocking confirmations (with undo where possible), inline messages for form errors,
  banners for system-level states, modals only when a decision is required.
- **Undo > confirm**: delete → toast with "Cofnij" (soft delete for N seconds/days); confirm dialogs only for
  irreversible or high-impact actions, with a specific title ("Usunąć projekt „Alfa” i 14 zadań?") and an
  explicit verb button ("Usuń projekt"), never "OK/Anuluj".
- Don't stack toasts; make them accessible (`role="status"`), long enough to read, pausable on hover/focus.

## 8. Onboarding and first-run

- Show value before asking for everything; ask only what personalises the first experience; permissions in
  context with a pre-prompt; sample data or templates; a short checklist ("Zacznij od 3 kroków") that
  reflects real activation steps and can be dismissed.
- Product tours sparingly: contextual hints at the moment of need beat a 7-step overlay on first load.
- Empty states carry onboarding (§6). Invitations: accept in two clicks, land in the right workspace.
- Re-engagement: "what's new" modal only for meaningful changes, never on every login.

## 9. Settings, account, billing, data controls

- Group settings by intent (Profil, Bezpieczeństwo, Powiadomienia, Płatności, Integracje, Dane); search within
  settings; each setting says what it changes; defaults safe; changes apply clearly (instantly or after save).
- **Security**: sessions/devices list with revoke, MFA/passkeys setup and recovery codes, API keys (shown
  once, scopes, last used, revoke), audit log for admins.
- **Billing**: current plan, usage vs limits, next invoice, payment method (provider-hosted), invoices
  download, upgrade/downgrade with prorations explained, **cancel as easy as sign-up**, pause where offered.
- **Data**: export and delete account/data in the product, with what is removed and what is retained by law.
- **Notifications**: per type and channel, quiet hours, digests; transactional vs marketing separated.
- **Roles and members**: invite, change role (with the consequences stated), remove; the last owner protected.

## 10. Power-user features: command palette, shortcuts, bulk actions

- **Command palette** (Cmd/Ctrl+K): search objects, run actions, navigate, switch workspace; shows shortcuts;
  fuzzy matching; recent items; respects permissions.
- **Keyboard shortcuts**: documented in a cheat sheet (`?`), avoid conflicts with browser/OS and screen
  readers, single-key shortcuts only when focus isn't in an input and with a way to disable; every shortcut
  has a visible-menu equivalent.
- **Bulk actions**, multi-select with shift-click, select-all with the true count and an explicit
  "select all N results" step; progress and partial-failure reporting; undo where possible.
- Drag-and-drop with keyboard alternatives; inline rename/edit; duplicate; templates; saved views.

## 11. Collaboration, notifications, activity

- Presence and live cursors only if the product needs them; activity feeds with who/what/when and links;
  comments and mentions with notifications; permissions visible when sharing (who can view/edit), link
  sharing with scope and expiry, "request access" flows.
- Notification centre: grouped, read/unread, actionable, filtered by relevance; badge counts that settle to
  zero; email digests; respect do-not-disturb.
- Conflict handling for concurrent edits (live merge, last-write warning, version history).

## 12. Dark mode, theming and density controls

Design both themes from semantic tokens (surface, text, border, accent, status), not inverted colours;
re-check contrast per theme, shadows (use borders/elevation tints in dark), charts palettes, images/logos on
dark, code blocks; follow `prefers-color-scheme` with a manual override remembered per user; brand accents
adapt in lightness; avoid pure black/white extremes for large areas; test for flashes on load (set the theme
before first paint).

## 13. Accessibility and internationalisation

- WCAG 2.2 AA: contrast 4.5:1 text / 3:1 UI, visible focus, logical focus order, labels and roles,
  keyboard operability for every widget (menus, comboboxes, dialogs with focus trap and return, tabs,
  tables with proper semantics), live regions for async updates, `prefers-reduced-motion`, target size ≥ 24 px
  (44 px on touch), no drag-only actions, error identification, consistent help, accessible authentication
  (no cognitive tests, allow paste and password managers).
- Prefer native elements (`button`, `a`, `select`, `dialog`, `details`) and a tested component library (Radix,
  React Aria, Ark, Headless) over hand-rolled widgets.
- i18n: all strings externalised, plural rules (Polish has 3 forms), long-word tolerance (components don't
  break at 40 % longer text), date/number/currency formatting by locale, no text in images, RTL-ready layout
  logic if the market needs it, correct Polish diacritics and typography (non-breaking spaces after single
  letters, „polskie cudzysłowy”).

## 14. Performance and perceived performance

Budgets (INP < 200 ms, LCP < 2.5 s on the first screen, bundle size caps), route-level code splitting,
virtualised long lists, image sizing, optimistic UI for frequent mutations, prefetch on intent (hover/focus),
cache with stale-while-revalidate, skeletons, debounced search, avoiding layout shift (reserve space), progress
for long operations, background sync. Measure on mid-range devices and throttled networks.

## 15. Desktop and mobile specifics

- **Desktop apps (Electron/Tauri)**: native-feeling menus, shortcuts, tray/notifications, window state
  restore, drag-drop from the OS, offline-first, update prompts that don't interrupt work, file dialogs,
  crash reporting with consent; follow platform conventions (title bar, window controls); mind security
  (never render untrusted content with Node access).
- **Mobile**: bottom navigation, thumb-reach actions, sheets instead of popovers, pull-to-refresh where
  expected, swipe actions with alternatives, permission pre-prompts, safe areas, dynamic type, haptics
  sparingly, offline queue visible.
- **Responsive web apps**: design three layouts on purpose (phone, tablet, desktop), not a squeezed desktop.

## 16. Motion in apps

Quiet and functional: 100–200 ms for feedback, 200–300 ms for panel/page transitions, easing that decelerates
into rest; animate `transform` and `opacity`; list insert/remove with layout transitions; skeleton shimmer
subtle (and off in reduced motion); no motion on high-frequency actions that slows the loop; view transitions
for navigation where supported; one meaningful signature moment at most (e.g. the first successful result),
never blocking input.

## 17. Security-aware UI

- Never hide security in the UI only: hidden buttons are convenience; the server enforces.
- Show sensitive data minimally (mask API keys, last 4 digits), reveal on explicit action, copy-to-clipboard
  with confirmation, warn before exporting personal data, session timeout messaging.
- Clear indicators of environment/mode (sandbox vs live, test data), of impersonation, and of destructive scope
  (workspace-wide).
- Errors never show internals; request ids are shown for support; rate-limit messages explain the wait.
- Trading, finance and other high-stakes apps: confirm irreversible orders with a summary (instrument, side,
  size, price/fees, account), show risk limits and a visible emergency stop, distinguish simulation from live
  with colour *and* label, show real-time status of connections.

## 18. QA checklist

- [ ] Core loop reachable in the fewest steps; keyboard path exists.
- [ ] Every screen has empty, loading, error, forbidden, offline and limit states designed and tested.
- [ ] Tables: sticky header, sorting, selection, bulk actions, filtered-empty, export, responsive behaviour.
- [ ] Forms: labels, validation messages, dirty-state guard, autosave/conflict handling, paste/autofill work.
- [ ] Destructive actions have undo or specific confirmations; toasts accessible.
- [ ] Settings: security, billing, data export/delete, notifications present and understandable.
- [ ] Light and dark themes both verified (contrast, charts, shadows); no flash on load.
- [ ] Keyboard-only run through the main flows; screen-reader labels; reduced motion; zoom 200 %.
- [ ] Polish copy, plural forms and formats verified; long strings don't break layouts.
- [ ] Performance budgets met on a mid-range device and slow network.
- [ ] Tokens only; one icon set; consistent components; consistency audit passes.

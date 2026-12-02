# Skill routing: which skill does what, and how they hand work to each other

Shared by `website-start`, `website-strategist`, `website-maker`, `website-design`, `payments-advisor` and `app-strategist` (identical
copy in each, so the rule holds even when only one skill is installed). `app-security-checker` and `website-security-checker` cover proof before launch.

**Principle:** every skill works alone and gives a good result. Together they pass work through
**files in the project**, never through memory of a conversation. A skill that is missing is replaced by
its lighter built-in fallback, and the user is told in one line.

## Contents
0. Start: intake and PROJECT-STATE.md
1. The set in one table
2. Decide the route (new site, existing site, question)
3. Routes in detail
4. Hand-off files
5. Decision mode: "AI wybiera" or "wybieram sam"
6. When a skill is not installed
7. Conflicts and precedence
8. Stop points
9. Resuming and recovering
10. Context budget (tokens)

## 0. Start: intake and PROJECT-STATE.md

The first skill that runs on a task (usually `website-start`, otherwise whichever skill the prompt triggered) does a short
**intake** and writes the result to **`PROJECT-STATE.md`** in the project root. Every later skill reads that file first and
does **not** re-derive what it says, which saves tokens and keeps the skills consistent.

1. **Read the prompt once** and fill the fields below. Look at the project folder or the URL only as far as needed to fill them.
2. **Ask at most one question**, and only when the answer changes the route (new or existing site; full path or demos only;
   what is sold and the seller's status when money is involved). Offer typical answers; "AI wybiera" is always allowed.
3. **Write the file** (≤ 60 lines), announce the route in one line, and start the first skill of the route.
4. **Update it** after each stage: decisions with their source, what is done, the next step.

```markdown
# PROJECT-STATE — <nazwa>
Aktualizacja: <RRRR-MM-DD> · Autor: <skill>
## Zadanie
<2–3 zdania z polecenia właściciela, jego słowami>
## Rozpoznanie
- Rodzaj: nowa strona | istniejąca strona | sklep | aplikacja | pytanie
- Czego dotyczy: wygląd | funkcje | treści | sprzedaż i płatności | audyt rozwoju | bezpieczeństwo
- Temat / branża: … · Odbiorca: … · Rynek: …
- Sprzedaje?: nie | tak (co; status sprzedającego: brak firmy / nierejestrowa / JDG / spółka)
- Istniejąca strona: brak | adres | pliki | panel · Stos/platforma: …
- Profil strony (jeśli istnieje, 5 zdań): czym jest, co robi, kto korzysta, główne akcje, co jest słabe
## Ścieżka
- Trasa: A | A′ | B1 pełna | B2 tylko dema | C | D | E | F | G | H | I (z skill-routing §2)
- Głębokość: lekka (bez badania konkurencji) | pełna | konkurencja po wyborze dema
- Tryb decyzji: AI | właściciel
- Kolejność skilli: …
## Decyzje (data · źródło: AI/właściciel)
- …
## Stan
- Zrobione: … · Pliki: SITE-BRIEF.md –, EXISTING-SITE-MAP.md –, design-demos/ –, DESIGN-SYSTEM.md –, SITE-PLAN.md –
## Następny krok
<jedno zdanie: kto i co>
```

If `PROJECT-STATE.md` is missing when a skill starts, that skill runs steps 1–3 itself (it needs no other skill for that).
If it exists and the user's new message changes the task, update it first and say what changed.

## 1. The set in one table

| Skill | Owns | Starts when | Does NOT |
|---|---|---|---|
| **website-start** | the first step: intake, route, `PROJECT-STATE.md` | any website, shop or app task, or "użyj tych skilli" | research, design or build |
| **website-strategist** | the WHAT and WHY: radar of the category, feature and design harvest, idea board, directions, commerce model, SITE-BRIEF | a new site or shop idea; "co musi być na stronie o X"; growth audit of an existing site | design demos, code, security |
| **website-maker** | the HOW: requirements, four options on a 1–4 scale, plan in slices, build, verification, launch; changes to an existing site | the user wants something built, extended or fixed | research the category (strategist), restyle a whole site (design) |
| **website-design** | the LOOK and MOTION: four demos × three colour+font sets, design system, full redesign, critique | the user talks about how a site looks or moves; a redesign; "zrób dema" | features, content strategy, back end |
| **payments-advisor** | how to sell and get paid: route (link, platform, own checkout, marketplace, MoR), what is possible without a company, gateways, legal/tax map, app monetisation | the product sells something; "jak przyjmować płatności" | build the shop (maker) or draw the checkout (design) |
| **website-security-checker** | the PROOF: audit before and after launch, logic lab for shops | before launch; "sprawdź bezpieczeństwo" | building features |
| **app-strategist / app-security-checker** | the same WHAT/WHY and PROOF for applications | accounts, dashboards, workflows, native/desktop apps | marketing pages (those use the website skills) |

## 2. Decide the route

Read the request and the project, then pick one route. Say the route and the reason in one line
("Masz gotową stronę i prosisz o nowy wygląd, więc uruchamiam tylko website-design").

**Is there a site already?** Yes if the user gives a URL, a project folder with `index.html`,
`package.json`, a CMS theme or an export, or says "moja strona / mamy sklep / odśwież". No if it is an
idea, a prompt or "zrób stronę dla…". If unsure, ask one short question.

| Situation (signals in the request) | Route |
|---|---|
| **A. New site from an idea** ("mam pomysł", "zrób stronę/sklep dla…") | strategist → maker → design → maker build → security-checker |
| **A′. New site, the owner already knows exactly what they want** (a full description, a brief, a SITE-BRIEF) | maker (read the brief) → design demos → build. Strategist optional: suggest it once only for a competitive or unfamiliar niche |
| **B. Existing site, look only** ("zmień wygląd", "odśwież design", "zrób dema", "wygląda staro", "dodaj animacje") | **website-design leads; ask the owner one question first: B1 full path or B2 demos only** (§3). B2 needs no research of competitors; B1 brings the strategist in. Design does the intake (`existing-site-intake.md`), the demos, the redesign and the verification either way |
| **C. Existing site, look + new features or content** | design first for the look (route B), then maker for the features on top of the new system |
| **D. Existing site, features, pages, fixes** ("dodaj rezerwacje", "nowa podstrona", "napraw formularz") | maker in **existing-site mode** (no four options; a change list in slices). Design only if the look of the new part is undecided |
| **E. Existing site, "co brakuje / jak rozwinąć / dlaczego nie sprzedaje"** | strategist Mode A (growth audit) → then C or D as the audit says |
| **F. Quick question** ("co musi być na stronie o X", "jaki sklep", "jak połączyć ze sklepem") | strategist Mode C, offer the full radar |
| **G. Critique of a design** | design Mode 3 |
| **H. Security check** | website-security-checker (shops: logic lab) |
| **J. Selling or payments** ("jak sprzedawać", "bramka", "bez firmy", "podepnij BLIK", "jaki sklep") | payments-advisor (analyse the product, route, seller status); the strategists call it in their commerce step, the maker builds with its recipes, design draws the flow with `payment-ux.md` |
| **I. An application** (accounts, roles, data, workflows) | app-strategist → maker (app-build) → app-security-checker; its public marketing page follows route A |

Rules of thumb:
- **Do not start the strategist unasked for a look-only request.** Restyling needs no category research; the strategist joins only on the full path (B1) or when the owner says yes to "sprawdzić konkurencję" (Mode E).
- **Never start the maker to "check" a design-only request.** Design carries its own quick check
  (intake, parity, verification). Hand to maker only when the redesign discovers work that is not
  styling (broken forms, missing pages, a back-end change).
- A mixed request is split: do the look first, then the features, and say so.
- A request that names a skill ("użyj website-makera") is honoured; the others still join when a route needs them.

## 3. Routes in detail

### Route A: new site from an idea
1. **strategist** (Mode B): decode the idea, radar, **feature and design harvest**, commerce decision if it sells,
   **idea board** with the AI's picks (`idea-board.md`), directions → `SITE-BRIEF.md` (decisions marked with their source).
2. **maker** Part A: reads the brief, shows **the four options on the 1–4 scale** (`tiers.md`), recommends one.
   The owner picks a number (or "AI wybiera").
3. **design** (called by maker B3): reads the brief §9, builds **four demos × three sets**, the owner picks
   "demo N, zestaw X" → `DESIGN-SYSTEM.md` + `styles/tokens.css`.
4. **maker** Part B: `SITE-PLAN.md`, slices, secure build, verification.
5. **security-checker** before launch (options 2–4); strategist growth audit a month after launch.

### Route B: existing site, look only

**Ask once** (skip if the prompt or `PROJECT-STATE.md` already says; with "AI wybiera" choose B2 for a pure styling request on a
site that is already rich, and B1 when the site is thin or the owner says "rozwiń/ulepsz"):

> „Jak chcesz to zrobić? **1) Pełna droga:** sprawdzę tematykę, konkurencję i standard takiej strony (co musi być, czego nie), a
> potem zrobię dema i dodatki. **2) Tylko dema:** opiszę, czym zajmuje się Twoja strona, i zrobię cztery ładne dema na tym, co
> już jest; po wyborze zapytam, czy dodatkowo sprawdzić konkurencję.”

**B2 — demos only** (default for look-only requests):
1. **Intake** (`existing-site-intake.md`) and a **site profile** (5 sentences in `PROJECT-STATE.md`: what it is, what it does, for whom,
   the main actions, what is weak). No competitor research. (Strategist Mode D does this if installed; otherwise design does it.)
2. **Four demos × three sets on the real content**, made with extra care: each shows the hero and the key sections **plus the main
   functional screen of the site** (the product page, the chart, the booking form, the dashboard…), so the owner judges the
   system on the real thing. Label **„Podgląd kierunku”** (not the finished design).
3. Say "gotowe" and **wait**; the owner browses the gallery in the meantime. Pick demo + set, mix, or "AI wybiera".
4. **Ask the second question:** „Czy sprawdzić, co dodatkowo mają konkurenci, i zaproponować dodatki do wybranego kierunku?”
   - **Yes →** strategist **Mode E** (additions from the leaders, scoped to what this site does): a short board (5–8 additions
     with "Widziane na", ★ picks), the owner picks or "AI wybiera", then the final build includes them.
   - **No →** the final is built **only from what exists**, with a good design. Features the site does not have are **not** added
     (a chart site does not get an order-book heatmap because competitors have one). **Light enrichment** is allowed when the
     site is thin: clearer sections, honest empty/loading/error states, a trust block built from real data, an FAQ draft,
     better microcopy, consistent iconography. Nothing functional, no invented numbers or claims. Every addition is listed as
     „dodane przez AI” in the hand-off so the owner can remove it.
5. **Full redesign** per `migration-playbook.md` (parity checklist), verification, hand-off.

**B1 — full path:** strategist first (Mode D profile + Mode A-style radar of the category: leaders, the category standard, what
must and need not be on such a site, gaps), an idea board with ★ picks, then the demos (seeds from the board), the choice, the
build of the final with the accepted additions. Use when the owner wants growth, not only a new look.

Design may call the maker's lighter checks (broken links, forms) from its own list; it does not need the maker skill for that. If the
platform blocks the redesign (hosted builders), design says what is possible before the demos.

### Route D: existing site, features
Maker existing-site mode: intake → what to change (a short list the owner confirms, with a size S/M/L per item) →
slices that keep the existing conventions and the existing design system (or tokens) → verification of the
touched flows plus a regression pass of what was not touched.

## 4. Hand-off files

Files live in the project root (or the project's equivalent) and are the only contract between skills.

| File | Written by | Read by | Binding content | If missing |
|---|---|---|---|---|
| `SITE-BRIEF.md` | strategist | maker, design | accepted / later / rejected ideas (**rejected are never proposed again**), chosen direction, commerce decision (§10b), design language (§9), decision mode and the source of each decision | maker does the lighter research itself (A2) and says so; design reads the site or the prompt |
| `IDEA-BOARD.html` (optional view) | strategist | owner | the board with AI picks and the owner's changes | not needed; the chat message has the full board |
| `EXISTING-SITE-MAP.md` | design or maker (whoever starts on an existing site) | the other skills, security-checker | access level, stack, pages and templates, selectors and URLs that must not change, platform limits | the next skill redoes a short intake |
| `design-demos/` (`index.html`, `demo-N-*.html`) | design (maker fallback) | owner, maker | the four demos; the choice is recorded in `DESIGN-SYSTEM.md` | maker/design rebuild from `DESIGN-SYSTEM.md` |
| `DESIGN-SYSTEM.md` + `styles/tokens.css` | design (maker fallback) | maker, design, security-checker | chosen demo and set, tokens, components, motion spec, do/don't | maker writes a minimal system from the brief and says so |
| `SITE-PLAN.md` | maker | maker (next session), strategist (audit) | option or change list, slices with status, placeholders, `Następny krok` | maker rebuilds it from the project |
| `OPTIONS-SCALE.html` (optional view) | maker | owner | the four options on the scale | not needed; chat has the scale block |

**Validity checks before using a file** (each skill, in one minute):
- `SITE-BRIEF.md`: has §6 decisions and §9 design direction; if it is older than the project's last big change, ask
  whether it is still current.
- `DESIGN-SYSTEM.md`: names a chosen demo and set, lists tokens that exist in `tokens.css`.
- `SITE-PLAN.md`: has a `Następny krok` line; continue from it.
- A file that exists but contradicts the latest user message loses; say so and update it.

**Writing rule:** a skill updates its own files and only appends to another skill's (a decision log line), never
rewrites them. Conflicts between two writers are resolved in §7.

## 5. Decision mode: "AI wybiera" or "wybieram sam"

Every skill that offers choices (ideas, directions, options 1–4, demo + set) works in one of two modes, chosen by the
user and **remembered in the brief or the plan** (`Tryb decyzji: AI | właściciel`).

- **AI wybiera** (default when the user did not ask to decide, or says "wybierz sam", "AI wybierz", "dalej",
  "bierz rekomendowane", "zrób wszystko"): the skill shows the full set of choices **with its own picks marked ★ and a
  one-line reason each**, then continues without waiting, unless one of these holds: unknown business facts that cannot
  be assumed, money or legal risk (shop platform, regulated claims), or an irreversible action. It states the picks in
  three lines and how to change them ("Napisz numery, a przebuduję dokument").
- **Wybieram sam** (when the user says so, or asks to see ideas first): the skill shows the same choices and **stops**
  until the user answers; a partial answer takes the ★ defaults for the rest and says so.

The default is generous to the user's time but never silent: picks are always visible, reasoned and reversible. Each
decision records its source (`AI` or `właściciel`) so a later change by the owner overrides an AI pick, never the other
way round.

How AI picks are made (strategist `idea-board.md` §6, maker `tiers.md`, design `demo-workflow.md` §8): fit to the
audience and the category evidence, impact on the main conversion, effort, risk (legal, dark patterns, security);
include at least one differentiator and one quick win; stay within the option the owner can afford; reject anything
that depends on an assumption nobody confirmed.

## 6. When a skill is not installed

| Missing | What the others do |
|---|---|
| strategist | maker runs its lighter A2 research (5–8 leaders, a feature matrix) and shows the proposals; design takes the direction from the prompt and a quick look at 3–5 leaders. Say once: "Bez website-strategista zrobię lżejszy research; do konkurencyjnej niszy polecam go zainstalować." |
| maker | design delivers tokens, `DESIGN-SYSTEM.md` and the redesigned front (route B works fully); the user builds features with another tool, or design flags what it cannot do. Strategist's SITE-BRIEF still reads as a plain document |
| design | maker builds 3–4 compact demos itself (`design-playbook.md` §"Fallback demos"), with three sets each using the same mechanism, and writes `DESIGN-SYSTEM.md` |
| security-checker | maker's `secure-defaults.md` self-check; say plainly that it is not an audit |
| a web or browser tool | skills use their references and the code, label findings „do weryfikacji”, and say that visual checks were not done |

## 7. Conflicts and precedence

1. **The user's latest instruction** beats every file.
2. **Decisions in `SITE-BRIEF.md`** (accepted, rejected, direction, commerce model) beat a skill's defaults.
3. **`DESIGN-SYSTEM.md` and `tokens.css`** beat any other source for look and motion; maker never invents a new system,
   design never changes features or content strategy.
4. **`EXISTING-SITE-MAP.md`** "must not break" list beats a design preference: if a redesign wants to change a URL, a
   selector or a form name, it updates every user of it or keeps the old one.
5. **Current code** beats any document about the code; documents get updated after, not trusted over the code.
6. Two skills disagree on a fact: show both with sources and ask the user one short question.

## 8. Stop points

Each route has few real stops; everything between them continues without asking.

| Route | Stops |
|---|---|
| A | after the idea board (only in "wybieram sam" or when a question blocks); after the four options (**always**, the owner picks 1–4 or says "AI wybiera"); after the demos (the owner picks demo + set, or "AI wybiera") |
| B | the one question at the start (full path or demos only, skipped with "AI wybiera" or when stated); after the demos (pick); the second question after the pick (add competitor-based additions?); after the intake if the platform blocks something major |
| D | after the change list if it is larger than the owner expected (confirm) |
| all | before anything irreversible or outward-facing: deploys, overwriting originals, sending e-mails, real payments |

## 9. Resuming and recovering

- On a new session each skill reads its own file first (`SITE-PLAN.md`, `DESIGN-SYSTEM.md`, `SITE-BRIEF.md`) and
  continues from `Następny krok`; it does not redo finished work.
- **Backups:** before touching an existing site, make a copy or a branch; never overwrite originals; a redesign lives
  on a branch or in a sibling folder until the owner approves.
- **Failure table:**

| Problem | Recovery |
|---|---|
| Demos do not render or fonts are blocked | check the Google Fonts link; fall back to system stacks; `demo-kit.mjs check` shows what is wrong |
| No browser tool for screenshots | verify by code (`demo-kit.mjs check`, `consistency-audit.mjs`), say that no visual check was done, give the owner the exact files to open |
| The site is behind a login or is client-rendered | ask for the project files or a logged-in export; otherwise work from public pages and mark the rest „do weryfikacji” |
| The platform is a hosted builder (Wix, Squarespace) | say what the platform allows (custom CSS, themes), design inside that, and offer a rebuild only as a separate decision |
| The redesign breaks a flow | restore from the branch, find the selector or markup change, fix, rerun the parity list |
| A skill produced a file that another cannot read | the reader says what is missing and rebuilds the minimum itself rather than stopping |
| The user changes their mind after the choice | record it in the decision log, re-run only the affected steps (a new set is a token swap, not a rebuild) |

## 10. Context budget (tokens)

The pack is large; a task should read only what it needs.
- **Read order:** `PROJECT-STATE.md` → your own `SKILL.md` → only the references the **current step** names. Never preload
  all references; never re-read one you already read in this session (keep what you decided in `PROJECT-STATE.md`).
- **Do not open another skill's files** to learn what it does: this document and `PROJECT-STATE.md` say what it needs and what
  it returns.
- **Pass summaries, not documents:** the next skill reads a 60-line state file and the briefs, not the conversation.
- **Use scripts for mechanical work** (`demo-kit.mjs`, `consistency-audit.mjs`, `brief-lint.mjs`, `webhook-sim.mjs`, `icon-kit.mjs`,
  `check-pack.mjs`) instead of generating the same output by hand.
- **Depth follows the task:** a quick question gets a quick answer (strategist Mode C, payments Mode B); a look-only request does not
  trigger research; a pure feature request does not trigger design.
- **Short outputs in chat, long ones in files:** the chat carries the decision tables the owner must see; long documents are
  written to files and summarised in a few lines.

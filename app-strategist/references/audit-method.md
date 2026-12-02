# Audit method (Mode A): an existing app, for growth and quality

Goal: tell the owner **what to fix and build next, in what order, and why**, with evidence.
Security testing is `app-security-checker`; mention glaring issues in one line and point there.

## Contents
1. Inventory
2. Classify and radar
3. Scoring rubric
4. Gap analysis areas
5. Prioritisation (ICE)
6. Report template

---

## 1. Inventory

Walk the product as each role: screens and navigation, flows (first-run, core loop, paywall,
checkout, settings, account deletion/export), states (empty/loading/error/offline), roles and
permissions, data model as visible, integrations, notifications, pricing and plans, analytics events
(if any), performance impressions (startup, lists, sync), accessibility basics, store listing and
reviews, support channels. With code access add: stack, architecture, tests, CI/CD, dependencies,
observability, technical debt hot spots. With data access add: funnel, retention cohorts, revenue,
churn reasons, support tickets. State what was not available.

## 2. Classify and radar

Name the category and archetype (`app-archetypes.md`), then run the radar
(`app-research-radar.md`) with the audited app as one column of the feature and flow matrix.
Time-to-aha and step counts of the leaders are the benchmark for the app's first-run.

## 3. Scoring rubric (0–5 each, with evidence)

| Area | Questions |
|---|---|
| **Value clarity** | store/site promise vs first-run reality; is the aha reachable in the target time? |
| **Activation** | % reaching the aha; drop-off points; permission/sign-up timing |
| **Core loop and retention** | is there a reason to return; D1/D7/D30; triggers; accrued value |
| **Monetization** | plan clarity, paywall timing, price vs leaders, upgrade triggers, churn/cancel paths, store compliance |
| **UX of critical flows** | steps, errors, states, accessibility, microcopy |
| **Trust and privacy** | permissions, labels vs reality, deletion/export, security signals |
| **Technical health** | stack fit, tests, release process, performance, offline, observability, cost |
| **Platform and compliance** | store policy risks, regulation, legal texts, data processors |
| **Growth readiness** | listing/ASO, site, sharing loops, analytics quality |

## 4. Gap analysis areas

Per area: **Brakuje (krytyczne)** · **Słabe** · **Szanse** · **Szybkie wygrane**. Typical findings:
first-run asks for sign-up before value; no empty states; notifications untied to real events;
paywall before the aha; no annual plan; missing restore purchases; data-safety label mismatch;
no account deletion path (store rejection risk); sync conflicts losing data; cost per active user
above revenue; no kill switch for the AI feature; analytics measuring downloads not activation.

## 5. Prioritisation (ICE)

Impact × Confidence × Ease (1–10 each, rough, labelled): **Teraz** (1–7 dni), **Następnie**
(2–6 tygodni), **Później**. Add dependencies and the metric each item should move.

## 6. Report template

```markdown
# Audyt aplikacji — <nazwa> (<RRRR-MM-DD>)
Zakres i ograniczenia: …  Kategoria/archetyp: …  Radar: <lekki/głęboki>, <n> źródeł
## 1. Podsumowanie (5–8 zdań) i trzy najważniejsze zmiany
## 2. Ocena (tabela 0–5 z dowodami)
## 3. Radar: porównanie z liderami (macierz, czas do „aha”, ceny, skargi)
## 4. Braki / słabe / szanse / szybkie wygrane (per obszar, konkretnie)
## 5. Plan: Teraz / Następnie / Później (ICE, metryka, zależności)
## 6. Ryzyka: prawo, sklepy, bezpieczeństwo (z odesłaniem do app-security-checker)
## 7. Propozycja: tablica pomysłów do akceptacji i APP-BRIEF kolejnej wersji
## 8. Źródła (z datami)
```
Be specific ("skróć pierwsze uruchomienie z 7 do 3 ekranów, bo liderzy dochodzą do «aha» w 90 s —
karty w §3"), never generic ("popraw UX").

# APP-BRIEF.md: format, slice plan, QA plan, build prompt

The brief is the single document a builder (website-maker for web apps, Claude Code, Cursor,
a team) executes without asking questions, and the contract `app-security-checker` tests.
Write it in the user's language; keep the section headings unchanged so tools (and
`scripts/brief-lint.mjs`) can find them.

## Contents
1. How to prepare it
2. Division of work
3. Template (20 sections)
4. The slice plan (section 15)
5. The QA plan (section 16)
6. The build prompt for another AI (optional)
7. The gate: `brief-lint.mjs`
8. Handoff messages

---

## 1. How to prepare it

1. Decode the idea and run the radar (`app-research-radar.md`).
2. Product definition, idea board and acceptance round (`product-definition.md`); fill the gaps
   with the interview (`discovery-interview.md`).
3. Platform and architecture (`platform-choice.md`, `architecture-brief.md`).
4. Write the brief; every section is filled or marked `ZAŁOŻENIE:` / `PYTANIE:`.
5. Run `node scripts/brief-lint.mjs APP-BRIEF.md`, fix blockers, save in the project root.

## 2. Division of work

| Skill / actor | Owns | Does not |
|---|---|---|
| **app-strategist** | WHAT/WHY/WITH WHAT: problem, market, scope, roles, domain, states, stack, monetization, store rules, metrics, slice plan, invariants | write the code or design the visuals |
| **builder** (website-maker for web apps, Claude Code, a team) | HOW: implementation, tests, deployment, verification of each slice | re-decide scope or platform; re-propose rejected ideas |
| **website-design** | LOOK and MOTION of the UI (`app-ui.md`), design system | features |
| **website-strategist** | marketing site, store listing copy and keywords | app scope |
| **app-security-checker** | PROOF: tests the invariants, matrices, debug surface and responses | building features |

## 3. Template

````markdown
# APP-BRIEF — <nazwa aplikacji>
Przygotowane przez: app-strategist · Data: <RRRR-MM-DD> · Wersja: 1
Radar: <lekki / głęboki>, <n> źródeł, stan na <RRRR-MM-DD>

## 0. Teza, kategoria i słowa kluczowe
- Teza produktu (1 zdanie):
- Job to be done:
- Kategoria / archetyp (PL + EN) · typ kategorii · flagi YMYL / regulowane:
- Słowa kluczowe (top 10–20) → intencja → gdzie (tytuł w sklepie, strona, aplikacja):

## 1. Produkt
- Problem w słowach użytkownika · substytuty (z czego korzystają dziś):
- Odbiorca: persony (2–3), kupujący vs użytkownik vs zatwierdzający:
- Obietnica i wyróżnik (konkretnie, prawdziwie):
- Model biznesowy i główna metoda zarabiania:
- Cele i miary sukcesu (North Star):

## 2. Radar rynku
### 2.1 Liderzy, wschodzący, substytuty (dlaczego na liście)
### 2.2 Karty przepływów (pierwsze uruchomienie → aha, pętla, cennik, powiadomienia)
### 2.3 Macierz funkcji (✓ / ✗ / częściowo, % liderów) i skargi z recenzji 1–3★
### 2.4 Puls rynku, platform i prawa (źródło, data, status, jak wykorzystać)

## 3. Rejestr „musi być”
| # | Element / funkcja | Klasa (MUSI / POWINNO / MOŻE) | Dowód (soczewki) | Pewność | Źródła |
|---|---|---|---|---|---|

## 4. Decyzje właściciela
### 4.1 Zaakceptowane pomysły (z kryterium akceptacji)
### 4.2 Później (z progiem wejścia)
### 4.3 Odrzucone — nie proponować ponownie (z powodem)
### 4.4 Wybrany kierunek produktu

## 5. Zakres MVP
- Pętla rdzeniowa (1 zdanie + diagram) · moment „aha” (obserwowalny) · metryka aktywacji · budżet czasu do wartości:
- Tabela MoSCoW (Must / Should / Could / Won't teraz) z RICE dla Should/Could:
- Linia cięcia i lista „nie w MVP” z progami wejścia:

## 6. Role i uprawnienia
<macierz akcja × rola (allow / own / deny / warunek), domyślne role, reguły zmiany ról, dostęp supportu, klucze API>

## 7. Model domeny i maszyny stanów
<encje z polami i ograniczeniami, relacje, dane osobowe oznaczone; maszyny stanów z przejściami dozwolonymi i niedozwolonymi>

## 8. Przepływy i ekrany
<lista ekranów z celem, stanami (puste, ładowanie, błąd, brak dostępu, limit), uprawnieniami; zaznaczone ekrany pierwszego wycinka; ustawienia, konto, eksport, usunięcie>

## 9. Platforma i stos
<rekordy decyzji: platforma, front, backend/BaaS, baza, auth, hosting; alternatywy i progi zmiany; źródła>

## 10. Architektura i integracje
<styl i kontrakt API dla pierwszych wycinków, tenancy, integracje (kierunek, uwierzytelnienie, awarie), webhooki, zadania w tle, powiadomienia, pliki, AI, offline i synchronizacja, obserwowalność>

## 11. Monetyzacja, płatności i zasady sklepów
<plany i limity, metryka wartości, moment paywalla, ścieżka płatności per platforma i region (z datą weryfikacji reguł sklepów), faktury i VAT/KSeF, trial i anulowanie, szkic kosztów jednostkowych>

## 12. Niezmienniki i wymagania bezpieczeństwa (dla app-security-checker)
| # | Niezmiennik | Źródło (macierz / stan / obietnica) | Jak testować |
|---|---|---|---|
<≥ 15 wierszy; plus wymagania: uwierzytelnianie i odzyskiwanie konta, sesje, sekrety, zależności, logi, kopie i odtwarzanie, retencja i usuwanie, znane scenariusze nadużyć>

## 13. Prywatność, prawo i zgodność
<RODO (podstawy prawne, DPA, retencja, prawa osób), polityki sklepów (etykiety prywatności, uprawnienia), regulacje sektorowe, AI Act, dostępność, dzieci; każda pozycja ze statusem, datą i pewnością>

## 14. Analityka i metryki
<drzewo metryk, plan zdarzeń (nazwa, kiedy, właściwości), metryki ochronne, 3 eksperymenty na 90 dni, zgody>

## 15. Plan budowy w pionowych wycinkach
<wycinki 1…n z celem, zakresem przez wszystkie warstwy, definicją ukończenia, testami, ryzykiem do zamknięcia; „Następny krok”>

## 16. Plan jakości i testów
<piramida testów, testy macierzy uprawnień i niezmienników, urządzenia i przeglądarki, wydajność, dostępność, dane testowe, kryteria wejścia do bety>

## 17. Uruchomienie i wzrost
<beta, zgłoszenie do sklepów, teksty prawne, strona marketingowa (website-strategist), ASO, plan startu, pętle wzrostu, wsparcie>

## 18. Założenia, ryzyka i pytania otwarte
- ZAŁOŻENIE: …  - RYZYKO (prawdopodobieństwo/wpływ/test): …  - PYTANIE: …

## 19. Źródła
| # | Źródło (URL) | Co z niego wzięto | Klasa (A/B/C/D) | Data |
|---|---|---|---|---|
````

## 4. The slice plan (section 15)

Vertical slices, each usable in the browser/app/bot at the end, never "all backend first":

```markdown
### Wycinek 1 — <nazwa> (Cel: aha dla pierwszego użytkownika)
- Zakres: ekran(y) → endpoint(y) → tabele/migracje → powiadomienie/e-mail → ślad w logu
- Kontrakt API i zmiany modelu: <odnośnik do §7, §10>
- Definicja ukończenia: ✔ działa end to end na staging · ✔ testy jednostkowe i integracyjne dla reguł · ✔ test macierzy uprawnień dla dotkniętych akcji · ✔ stany: puste/błąd/offline · ✔ dostępność: klawiatura i czytnik · ✔ brak sekretów w kliencie · ✔ migracja odwracalna · ✔ zdarzenia analityczne
- Ryzyko zamykane: <np. synchronizacja / jakość modelu / limity API>
- Zależności od właściciela: <konta, klucze sandbox, treści>
### Wycinek 2 — …
```
Order: (1) the aha path with auth and one role; (2) account and settings basics, deletion/export;
(3) the second persona's flow or collaboration; (4) billing and limits; (5) notifications and
integrations; (6) admin/support tooling and audit log; (7) hardening and the full security audit
before public launch. After slices 1 and 4 run a focused `app-security-checker` pass (permission matrix,
responses, money logic). Keep a `PLAN.md` with a `Następny krok` line so an interrupted build
resumes without re-reading the world.

## 5. The QA plan (section 16)

- **Test pyramid**: many unit tests for rules (pricing, state transitions, permissions helpers),
  integration tests against a real database, a few end-to-end tests for the aha path and checkout.
- **Invariant tests**: each invariant in §12 has an automated test (permission matrix table
  tests, tenant isolation tests with two tenants, response key-set tests per DTO, parallel
  redemption tests).
- **Devices and browsers**: a list with real low-end devices; throttled networks; offline; dark
  mode; dynamic type; screen reader.
- **Non-functional**: performance budgets, accessibility audit, load test of the critical path on
  staging (not production), backup-restore drill.
- **Beta exit criteria**: crash-free sessions, aha rate, support load, open P1 bugs = 0.

## 6. The build prompt for another AI (optional)

When the builder is another AI, add `PROMPT-<nazwa>.md`: role and rules of work, the product in
brief, **the APP-BRIEF sections verbatim** (scope, roles matrix, domain, states, stack decisions,
invariants), the slice plan with the definition of done, the working loop ("implement one slice,
run its tests, update `PLAN.md`, stop and show"), the security rules (server decides, deny by
default, strict schemas, no secrets in clients, verified webhooks), the style rules for the UI
(design system, `app-ui.md` patterns, no AI slop), and what not to do (no scope additions, no
rejected ideas). It will be long (3 000–8 000 words). That is intended.

## 7. The gate: `brief-lint.mjs`

```bash
node scripts/brief-lint.mjs APP-BRIEF.md          # type detected from the title
node scripts/brief-lint.mjs SITE-BRIEF.md --type site
```
Blockers: missing numbered sections, unfilled `<placeholders>`, `lorem ipsum`/`TBD`/`TODO`,
fewer than 15 invariants, roles matrix with < 4 rows, fewer than 3 slices, sources without dates,
no "Odrzucone" section. Warnings: low source count, ledger rows without confidence, no
`ZAŁOŻENIE` list. Fix blockers before handoff; show warnings to the user.

## 8. Handoff messages

- To the builder: „Zbuduj aplikację według APP-BRIEF.md, wycinek po wycinku; zacznij od
  wycinka 1; po każdym zaktualizuj PLAN.md.” (website-maker: „opcja 3–4, tryb aplikacji”.)
- To design: „Użyj app-ui.md i tokenów; ekrany pierwszego wycinka z §8.”
- To security: „Przetestuj niezmienniki z §12 i macierze z §6 po wycinkach 1 i 4 oraz przed
  publikacją.”
- To website-strategist: „Przygotuj stronę marketingową i wpis w sklepie z §0–§3 i §17.”

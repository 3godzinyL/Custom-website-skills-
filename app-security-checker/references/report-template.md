# Report template (long audit)

The report is the product of the audit. Write it in the user's language (default Polish),
complete and long: every connection, every invariant, every scenario, every finding,
every gap. Don't reduce it to highlights. If it is very large, split it into
`RAPORT-APLIKACJI-<nazwa>-<data>.md` (sections 1–12) and `ZALACZNIKI-<nazwa>-<data>.md`
(section 13). In the chat give: section 1, the findings table from section 4, the top
findings in full and the file paths.

Create the file in Phase 0 with the header and the `Stan audytu` block and fill sections
as phases finish; sections not reached yet stay `(w toku)`. If the session stops, the
next one reads the file and continues from "Następny krok".

````markdown
# Raport z audytu bezpieczeństwa i logiki — <aplikacja>

> **Stan audytu** (aktualizowany po każdej fazie)
> Ukończone fazy: 0, 1, 1c … · Następny krok: <faza i konkretne zadanie>
> Serwery/procesy testowe: <porty, katalogi danych — zatrzymane: tak/nie>
> Pytania do właściciela: <…>

Data: <RRRR-MM-DD> · Wersja: <commit / build> · Tryb: <white / black / grey-box>
Środowiska: <lokalnie / staging / produkcja> · Konta i role testowe: <lista, 2 tenanty>
Rodzaj aplikacji: <web+API / desktop / mobilna / lokalny serwer / bot / CLI / MCP …>
Zakres: <komponenty, repozytoria, API> · Poza zakresem: <co i dlaczego>
Narzędzia: <har-audit, debug-probe, map-routes, endpoint-matrix, logic-probe, MCP: …, npm audit, Semgrep …>

## 1. Podsumowanie dla właściciela
Poziom ryzyka: <Krytyczny / Wysoki / Średni / Niski>
Problemy: Krytyczne <n> · Wysokie <n> · Średnie <n> · Niskie <n> · Informacyjne <n>

<5–10 zdań bez żargonu: co grozi (dane, pieniądze, kontrola nad komputerami użytkowników, reputacja), co działa dobrze, co zrobić najpierw.>

**Napraw najpierw:** 1. … 2. … 3. …
**Co jest zrobione dobrze:** <konkretnie>

## 1b. Szybki triaż aplikacji (20 wpadek)
| # | Sprawdzenie | Wynik | Problem # |
|---|---|---|---|
| A1 | Sekrety w tym, co dostarczasz | OK / Trafienie / N/D / Nie sprawdzono (powód) | |
| … | … | … | |
| A20 | Logi, audyt, kopie zapasowe | | |

## 2. Zakres i metoda
<fazy 0–10, co wykonano, ile żądań, jakie konta, jakie konfiguracje, ograniczenia>

## 3. Model aplikacji
### 3.1 Aktorzy i uprawnienia
### 3.2 Zasoby (ranking)
### 3.3 Granice zaufania i przepływy danych (diagram)
### 3.4 Niezmienniki
| # | Niezmiennik | Źródło | Wynik | Problem # |
### 3.5 Maszyny stanów
| Obiekt | Stany | Dozwolone przejścia | Przejścia niedozwolone — wynik testu |
### 3.6 Przypadki nadużyć: zaplanowane <n> / wykonane <n>

## 4. Wszystkie problemy
| # | Ważność | Typ | Problem | Miejsce | Dowód | Status |
|---|---|---|---|---|---|---|
| S1 | Krytyczne | Bezpieczeństwo | … | … | Potwierdzone | Otwarte |
| L1 | Wysokie | Logika | … | … | Potwierdzone | Otwarte |
| R1 | Średnie | Odpowiedź serwera | … | … | Potwierdzone | Otwarte |
| D1 | Niskie | Debug / konfiguracja | … | … | Do potwierdzenia | Otwarte |

Typy: Bezpieczeństwo (S) · Logika aplikacji (L) · Nadmiarowa odpowiedź serwera (R) · Debug i konfiguracja (D) · Błąd kodu (B) · Rozbieżność front↔back (M) · Platforma (P)
Dowód: **Potwierdzone** (odtworzone) · **Do potwierdzenia** (rozumowanie + czego brakuje)

## 5. Katalog połączeń (7 rodzajów) i wyniki
Podsumowanie: <n> połączeń · <n> przetestowanych w pełni · <n> wzorcem · <n> nietestowanych (powód). Per rodzaj 1–7.
(pełny katalog → Załącznik A)

## 6. Co serwer mówi klientowi (higiena odpowiedzi)
- Pola zwracane, ale nieużywane przez UI (per endpoint): <…>
- Dane innych osób w odpowiedziach: <…>
- Wyrocznie (enumeracja kont, istnienie obiektów, czas): <wyniki par zapytań>
- Błędy w trybie produkcyjnym: <…>
- Stan sterowany przez serwer, któremu klient ufa (flagi, redirecty, kroki): <wyniki edycji>
- Tokeny i URL-e dostępowe: <zakres i ważność>

## 7. Powierzchnia debugowania
| Powierzchnia | Gdzie | Co ujawnia lub umożliwia | Akceptowalne? | Poprawka |
|---|---|---|---|---|
(wyniki `debug-probe`, porty, flagi uruchomieniowe, artefakty w repo/obrazie, logi)

## 8. Logika aplikacji
### 8.1 Macierz tenantów (obiekt × operacja × aktor)
### 8.2 Macierz uprawnień (akcja × rola)
### 8.3 Przejścia stanów, limity i kwoty, przepływy wrażliwe, wyścigi
### 8.4 Sondy `logic-probe` (liczba przypadków, trafienia)
### 8.5 Funkcje AI (jeśli są)

## 9. Platforma
<playbooki: Electron/Tauri, serwer lokalny, mobilna, bot, CLI/MCP, rozszerzenie, BaaS, serverless… — wyniki>

## 10. Przegląd kodu
### 10.1 Bezpieczeństwo kodu · 10.2 Błędy logiczne i ogólne · 10.3 Testy, typy, lint, zależności (wyniki uruchomień)

## 10b. Konfiguracja produkcyjna i drugie przejście
| Konfiguracja / próba | Oczekiwane | Wynik | Problem # |
|---|---|---|---|
| Tryb produkcyjny, pełna konfiguracja | debug wył., błędy bez szczegółów | | |
| Brak klucza (płatności/poczta/AI) | funkcja wyłączona, nic „na niby” | | |
| Za proxy, fałszywy `X-Forwarded-For` / `Host` | limity i linki bez zmian | | |
| Zniekształcone dane na każdej rodzinie tras | 4xx, bez śladu stosu | | |
| Nadużycie zwykłych funkcji | <maile, kody, zdarzenia, wyścigi> | | |

## 11. Szczegóły problemów
### [S1] <Tytuł> — <Ważność>
- **Gdzie:** <endpoint / plik:linia / komponent>
- **Typ i kategoria:** <np. Logika · BOLA (OWASP API1) · niezmiennik #7 złamany>
- **Na czym polega:** <2–5 zdań technicznie>
- **Skutek:** <prosto: co się stanie, komu, ile może kosztować>
- **Dowód:** <żądanie/odpowiedź, zrzut, fragment kodu — dane zamaskowane>
- **Jak odtworzyć (bezpiecznie):** <kroki>
- **Jak naprawić:** <konkretny kod/konfiguracja w technologii projektu>
- **Jak sprawdzić naprawę:** <test do powtórzenia, najlepiej automatyczny>
- **Powiązane:** <inne problemy z tą samą przyczyną>

## 12. Pokrycie, plan naprawy i ponowny test
### 12.1 Pokrycie
| Obszar | Status | Uwagi |
|---|---|---|
| Model i inwentaryzacja | Pełna | |
| Połączenia rodzaje 1–7 (<n>) | <n>/<n> | <wzorcem: …> |
| Macierz tenantów / uprawnień | Pełna / Częściowa | brak drugiego tenanta |
| Higiena odpowiedzi | | |
| Powierzchnia debugowania | | |
| Logika, limity, wyścigi | | brak stagingu → wyścigów nie uruchomiono |
| Przegląd kodu | <moduły> | |
### 12.2 Plan naprawy: Dziś · W tym tygodniu · W tym miesiącu · Stale
### 12.3 Plan ponownego testu (skrypty, które odtwarzają każdy problem)

## 13. Załączniki
A. Katalog połączeń z wynikami · B. Wynik `har-audit` (JSON) · C. Wynik `debug-probe` · D. Wynik `logic-probe` · E. Mapa tras (`map-routes`) · F. Wynik `endpoint-matrix` · G. Wersje komponentów i audyt zależności · H. Macierze tenantów i uprawnień
````

## Severity guide

Judge exploitability on this app × impact on this business or its users.

| Ważność | Typical examples |
|---|---|
| **Krytyczne** | code execution (open debugger port, deserialisation, command injection, Electron XSS with Node access); service/admin secret in a client; any user reads or writes other tenants' data at scale; auth bypass on admin/API; money or credits created by arithmetic; password hashes or reset tokens returned by the API; local server callable by any website with file/command endpoints |
| **Wysokie** | IDOR/BOLA on sensitive objects; privilege escalation by mass assignment; webhook without signature; SSRF reaching internal services or cloud metadata; stored XSS in admin; app listening on the LAN with sensitive functions and no auth; unrestricted cost abuse (AI/SMS) |
| **Średnie** | verbose errors and stack traces; user enumeration; missing rate limits on sensitive flows; CSRF on non-critical actions; over-fetching of non-secret personal data; open source maps with internals; misconfigured CORS without credentials; race over a limit without money impact |
| **Niskie** | version banners; informative headers; missing secondary headers; cosmetic mismatches; minor info leaks |
| **Informacyjne** | hardening, accepted exposures with owner's decision, tests and monitoring worth adding |

Rules: one root cause = one finding (list all places inside it); don't inflate scanner noise
and don't deflate what exposes data or money; unconfirmed findings are "Do potwierdzenia"
with what is needed to confirm; never claim full coverage when something was sampled or
skipped.

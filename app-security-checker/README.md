# 🧪 App Security Checker

Audyt **bezpieczeństwa i logiki aplikacji** — nie strony, tylko tego, co jest za nią:
aplikacji webowej z API, SaaS-a, aplikacji desktopowej (Electron, Tauri), narzędzia
z serwerem na `127.0.0.1`, backendu aplikacji mobilnej, bota, CLI, serwera MCP, aplikacji
na Supabase/Firebase, funkcji serverless.

Zwykły audyt pyta: „czy ktoś się włamie?”. Ten skill pyta o coś ostrzejszego:
**„w co ta aplikacja wierzy — i czy da się sprawić, żeby uwierzyła w nieprawdę?”**
Każda aplikacja wierzy w rzeczy typu „to żądanie jest od właściciela”, „to id należy do
Twojego tenanta”, „cena pochodzi z katalogu”, „kolejkę zasilamy tylko my”.
Podatność to przekonanie, które da się sfałszować. Skill spisuje te przekonania,
a potem próbuje obalić każde z nich — i **udowadnia** wynik.

## Czym różni się od website-security-checker

| | website-security-checker | **app-security-checker** |
|---|---|---|
| Punkt wyjścia | strona, sklep: mapa stron i endpointów | **model aplikacji**: aktorzy, zasoby, granice zaufania, niezmienniki, maszyny stanów |
| Połączenia | endpointy HTTP, webhooki, usługi zewnętrzne | **7 rodzajów**: klient→serwer, serwer→dane, serwer→usługa, usługa→serwer, serwer↔serwer/kolejki/cron, aplikacja lokalna↔system (IPC, deep linki, lokalne serwery), kanały ludzkie |
| Odpowiedzi serwera | wycieki danych w endpointach | cały dział **„co serwer mówi klientowi”**: pola nieużywane przez UI, dane cudzych ludzi, wyrocznie (enumeracja, istnienie obiektu, czas), błędy, stan sterowany przez serwer, tokeny i podpisane URL-e |
| Debugowanie | pliki, nagłówki, tryb dev | **powierzchnia debugowania**: porty debuggerów (9229, 9222…), pozostawione trasy, source mapy, flagi, ekspozycja w sieci lokalnej, Electron/mobile, logi, artefakty w obrazach |
| Logika | sklep: koszyk, kupony, płatności | **macierze tenantów i uprawnień**, mass assignment, limity i kwoty, przejścia stanów, wyścigi, joby i webhooki (confused deputy), pliki i parsery, wyszukiwanie, udostępnianie, AI |
| Platformy | WordPress, Shopify, Woo… | **14 playbooków**: Electron/Tauri, serwer lokalny, mobilne, boty Telegram/Discord, CLI/MCP, rozszerzenia, BaaS, serverless, LLM, multi-tenant, wtyczki, aktualizacje |

Dla zwykłej strony i sklepu użyj **website-security-checker**. Dla aplikacji — ten skill.
Oba współdzielą skrypt `logic-probe.mjs` i katalog kontroli; fragmenty są skopiowane,
żeby każdy skill działał samodzielnie.

## Logika sprawdzania

1. **Model najpierw.** 10–40 niezmienników („użytkownik czyta tylko obiekty swojego
   tenanta”, „zamówienie przechodzi tylko created → paid → shipped”, „saldo nie spada
   poniżej 0”) i maszyny stanów obiektów. Każdy test próbuje złamać któryś z nich.
2. **Triaż 20 wpadek (A1–A20)** w 15–30 minut: sekrety w paczce, debugger w produkcji,
   lokalny serwer dostępny dla każdej strony w przeglądarce, trasy bez uprawnień, IDOR,
   zaufanie klientowi, mass assignment, nadmiarowe odpowiedzi, błędy, enumeracja,
   webhooki bez podpisu, SSRF, pliki, wstrzyknięcia, słabe panele, brak limitów, wyścigi,
   zależności, otwarte bazy, brak logów. **Krytyczne trafia do Ciebie od razu.**
3. **Każde połączenie** dostaje wiersz w katalogu i wynik — żadnego „próbkowania po cichu”.
4. **To, co serwer odpowiada, też jest powierzchnią ataku.** Odpowiedź zawiera minimum,
   do którego wołający ma prawo i którego potrzebuje — i nic, co pozwala mu zgadnąć,
   ominąć krok albo zdecydować za serwer.
5. **Tryb produkcyjny i drugie przejście świeżym okiem.** Pierwsze fazy sprawdzają, co
   funkcja *ma* robić; drugie — na co *jeszcze* pozwala.
6. **Dowód albo „do potwierdzenia”**, bramka pokrycia i raport od pierwszej minuty
   (z blokiem „Stan audytu” — przerwana sesja wznawia się od następnego kroku).

## Kolejność pracy

| Faza | Co się dzieje |
|---|---|
| **0. Zakres** | co, w jakim trybie, konta i **dwa tenanty**, co jest wyłączone, plik raportu |
| **1. Inwentarz i model** | komponenty, punkty wejścia, ruch zapisany do HAR jako każda rola; aktorzy, zasoby, granice zaufania, niezmienniki, maszyny stanów, przypadki nadużyć |
| **1b. Narzędzia MCP** | jedna wiadomość z propozycjami; nic nie instaluje się samo |
| **1c. Triaż** | A1–A20, krytyczne od razu |
| **2. Połączenia** | katalog 7 rodzajów + macierz testów (BOLA/BFLA/BOPLA, wejście, injection, zasoby, przepływy wrażliwe, CORS/CSRF, cache, realtime, webhooki, SSRF, kolejki) |
| **3. Co serwer mówi klientowi** | `har-audit.mjs` na zrzutach każdej roli, pary zapytań (istnieje / nie istnieje), błędy w trybie produkcyjnym, edycja i odtwarzanie stanu sterowanego przez serwer |
| **4. Powierzchnia debugowania** | `debug-probe.mjs`, flagi uruchomieniowe, porty, source mapy, logi, artefakty, decyzje „akceptowalne / nie” |
| **5. Ataki na logikę** | macierz tenantów i uprawnień, mass assignment, limity, przejścia stanów, wyścigi, joby, pliki, wyszukiwanie, udostępnianie, AI, panele admina; `logic-probe.mjs` |
| **6. Playbooki platform** | tylko te, które pasują do aplikacji |
| **7. Przegląd kodu** | bezpieczeństwo i zwykłe błędy logiczne; testy, typy, lint, zależności |
| **8. Produkcja, drugie przejście, bramka pokrycia** | aplikacja uruchomiona jak na produkcji; wszystko ma wynik albo powód braku |
| **9. Długi raport** | model, triaż, wszystkie problemy z dowodem, katalog, macierze, plan naprawy i ponownego testu |
| **10. Naprawa** | na życzenie: poprawka, ponowny test tym samym skryptem, test regresyjny |

## Skrypty (Node 18+, bez instalowania paczek)

| Skrypt | Co robi |
|---|---|
| `har-audit.mjs capture.har` | **offline** analizator zapisu ruchu (HAR z DevTools, Playwrighta, proxy). Inwentarz endpointów, domeny zewnętrzne (i czy poszedł do nich nagłówek `Authorization`), sekrety, hashe haseł, JWT (claimy, `alg: none`, brak `exp`), tokeny w URL, ciasteczka bez `HttpOnly`/`Secure`, CORS, ślady stosu i ścieżki plików, introspekcja GraphQL, pola wysyłane przez klienta, których właścicielem jest serwer (`price`, `role`, `total`, `status`…), listy e-maili innych ludzi w jednej odpowiedzi, **pola zwracane, ale nieużywane przez UI** (`--ui-fields`), **endpointy spoza specyfikacji** (`--openapi`), **porównanie dwóch sesji** (`--compare`). Nic nigdzie nie wysyła. `--selftest` |
| `debug-probe.mjs <url>` | bezpieczne GET-y (+ dwa tylko-do-odczytu zapytania GraphQL i połączenia TCP): `.env`, `.git`, actuator, pprof, Werkzeug, Telescope, Swagger, GraphiQL, `phpinfo`, metryki, source mapy ze strony, błędy na zniekształconych danych, CORS z obcym `Origin`, **porty debuggerów** (Node `9229`, Chrome DevTools `9222`, JDWP, Metro, Expo) i **czy aplikacja odpowiada też na adresie LAN** (nasłuch na `0.0.0.0` zamiast `127.0.0.1`). Filtruje „miękkie 404” (SPA oddające `index.html` dla wszystkiego). `--selftest` |
| `logic-probe.mjs` | sonda logiki jednego endpointu: zoo wartości, pola wstrzykiwane, zduplikowane klucze, ujemne pozycje koszyka, zmiana typu treści, wyścig na kodzie jednorazowym. Oceną jest suma w odpowiedzi. `--demo` |
| `map-routes.mjs`, `endpoint-matrix.mjs` | mapa tras z pełnymi prefiksami i wywołań z frontu; macierz GET dla ról gość / A / B / admin (nigdy nie wysyła ciasteczek na obcy host) |

Wszystkie trzy nowe skrypty mają samotesty: `node scripts/har-audit.mjs --selftest`
(12 kontroli), `node scripts/debug-probe.mjs --selftest` (11), `node scripts/logic-probe.mjs --demo` (6).

## Przykłady poleceń

- „Przetestuj aplikację w `C:\projekty\crm`, mam dwa konta w dwóch firmach i admina”
- „Czy z mojej aplikacji da się coś wyciągnąć, czego UI nie pokazuje? Sprawdź, co zwraca serwer”
- „Sprawdź, czy da się zdebugować mój backend z zewnątrz: porty, trasy debug, source mapy”
- „Mam lokalny serwer pod `127.0.0.1:3300` — czy inna strona w przeglądarce może go wywołać?”
- „Audyt aplikacji Electron: nodeIntegration, IPC, aktualizacje”
- „Zrób audyt bota Telegram: webhook, initData, komendy admina”
- „Przetestuj izolację tenantów: dwie organizacje, każdy obiekt i każda operacja”

## Struktura

```
app-security-checker/
├── SKILL.md
├── references/
│   ├── app-model.md            # aktorzy, zasoby, granice zaufania, niezmienniki, maszyny stanów
│   ├── fast-triage.md          # 20 wpadek aplikacji (A1–A20)
│   ├── connection-audit.md     # 7 rodzajów połączeń, katalog, macierze, OWASP API Top 10
│   ├── response-hygiene.md     # co serwer mówi klientowi, a nie powinien
│   ├── debug-surface.md        # porty, tryby debug, source mapy, logi, artefakty
│   ├── app-logic-attacks.md    # tenanty, role, własności, limity, stany, wyścigi, AI, admin
│   ├── platform-playbooks.md   # 14 playbooków platform
│   ├── logic-lab.md            # niezmienniki pieniężne M1–M17, zoo wartości (kopia ze strony)
│   ├── checks.md               # katalog kontroli, OWASP Top 10:2025 (kopia)
│   ├── code-review.md          # przegląd kodu: bezpieczeństwo + logika (kopia)
│   ├── business-flows.md       # płatności, triale, subskrypcje (kopia)
│   ├── mcp-toolkit.md
│   └── report-template.md
└── scripts/
    ├── har-audit.mjs  debug-probe.mjs  logic-probe.mjs  map-routes.mjs  endpoint-matrix.mjs
```

> Używaj wyłącznie na aplikacjach, które są Twoje lub które wolno Ci testować.
> Skill jest nieniszczący z założenia: bez testów obciążeniowych, bez prawdziwych płatności,
> testy zmieniające stan tylko na lokalnych/stagingowych danych.

# 📱 App Strategist

Strateg produktu i architekt rozwiązań dla **aplikacji**: webowych i SaaS, mobilnych,
desktopowych (Electron, Tauri), rozszerzeń przeglądarki, botów (Telegram, Discord, Slack),
narzędzi wewnętrznych, aplikacji z AI. Z jednego zdania („aplikacja, która planuje dzień
głosem”, „bot kopiujący transakcje na giełdzie”) dochodzi do tego, **jaki problem rozwiązuje,
dla kogo, co w tej kategorii wygrywa teraz, co jest obowiązkowe, od czego zacząć, na czym to
zbudować i jak sprawdzić, że działa** — a Ty akceptujesz lub odrzucasz kolejne decyzje.
Wynikiem jest `APP-BRIEF.md`: dokument, z którego można budować bez dopytywania, i z którego
`app-security-checker` bierze niezmienniki do testowania.

Nie robi stron i sklepów — od tego jest **website-strategist**. Strona marketingowa aplikacji
i wpis w sklepie też idą przez website-strategist, na podstawie §0–§3 i §17 briefu.

## Jak „jak zrobić aplikację” staje się planem

| Etap | Co się dzieje | Plik |
|---|---|---|
| **1. Rozszyfrowanie pomysłu** | teza produktu, problem słowami użytkownika, **zadanie do wykonania (JTBD)**, kto płaci / używa / zatwierdza, **substytuty** (arkusz, komunikator, konkurent, nic), hipoteza platformy, archetyp, flagi YMYL i regulacyjne, największe ryzyko | `app-research-radar.md` §1 |
| **2. Radar rynku aplikacji** | mapa słownictwa; liderzy, wschodzący i substytuty (listy sklepów, Product Hunt, G2/Capterra, GitHub); **rozbiórka przepływów** liderów: pierwsze uruchomienie → moment „aha”, pętla rdzeniowa, powiadomienia, cennik i paywall, ustawienia, puste stany; recenzje 1–3★; model cenowy; **puls**: premiery, zmiany zasad sklepów i platform, prawo (RODO, AI Act, MiCA…), awarie | `app-research-radar.md` |
| **3. Definicja produktu** | persony i zadania, **pętla rdzeniowa**, moment „aha”, metryka aktywacji, budżet czasu do wartości, **MVP wg MoSCoW i RICE z linią cięcia**, dźwignie retencji bez dark patternów, strategia powiadomień i uprawnień, pakiety i cennik, drzewo metryk i plan zdarzeń, ryzyka: pożądalność, wykonalność, opłacalność, zgodność | `product-definition.md` |
| **4. Tablica pomysłów i kierunki — decydujesz Ty** | pomysły z 10 perspektyw (TAK / NIE / MOŻE), 2–3 kierunki produktu, linia cięcia MVP; skill się zatrzymuje i czeka | `product-definition.md` §11 |
| **5. Platforma i stos** | macierz: web, PWA, natywna, międzyplatformowa, desktop, rozszerzenie, bot, CLI; backend (BaaS / własny / serverless), baza, wyszukiwanie, pliki, realtime, **uwierzytelnianie**, płatności i **zasady sklepów** (z datą weryfikacji), powiadomienia, **AI** (koszty, prywatność), offline i synchronizacja, hosting, CI/CD, koszty. Każda decyzja ma alternatywę i próg zmiany | `platform-choice.md` |
| **6. Architektura** | model domeny, **macierz ról i uprawnień**, **maszyny stanów**, ekrany, kontrakt API, tenancy, integracje i webhooki, zadania w tle, obserwowalność, **niezmienniki bezpieczeństwa (≥ 15)** | `architecture-brief.md` |
| **7. APP-BRIEF.md** | 20 sekcji + plan budowy w **pionowych wycinkach** (pierwszy użyteczny od razu) + plan testów + opcjonalny prompt dla innego AI. **Bramka:** `brief-lint.mjs` blokuje brief z pustymi polami, bez niezmienników, bez dat przy źródłach | `app-brief-format.md` |
| **8. Start i wzrost** | brama przed betą, beta (TestFlight / Google Play), konta i zgłoszenie do sklepów, etykiety prywatności, teksty prawne, plan startu, pętle wzrostu, pierwsze 90 dni | `launch-and-growth.md` |

## Tryby pracy

- **B — pomysł → radar → decyzje → APP-BRIEF** (domyślny).
- **A — audyt istniejącej aplikacji**: ocena 0–5 w 9 obszarach (jasność wartości, aktywacja, pętla i retencja,
  monetyzacja, UX krytycznych przepływów, zaufanie i prywatność, kondycja techniczna, platforma i zgodność,
  gotowość do wzrostu), porównanie z liderami, plan Teraz / Następnie / Później (ICE).
- **C — szybka odpowiedź**: „jak zrobić aplikację do X, na czym i co musi mieć?” — w jednej wiadomości,
  ze źródłami.

## 24 archetypy aplikacji (`app-archetypes.md`)

Nawyk/narzędzie, asystent AI, media i nauka, gry, społeczność, marketplace, SaaS B2B, narzędzie wewnętrzne,
aplikacja terenowa (offline-first), narzędzie dla programistów/API, analityka i BI, automatyzacje i agenci,
fintech, **trading, krypto, sygnały i boty tradingowe** (klucze API tylko do odczytu i handlu, limity ryzyka
i kill-switch, wynik live vs backtest, MiCA i reklama produktów wysokiego ryzyka), zdrowie i wellbeing,
aplikacje dla dzieci, zakupy i lojalność, rezerwacje, platformy twórców, aplikacje desktopowe, rozszerzenia,
boty i mini-aplikacje, IoT, local-first. Dla każdego: pętla, „musi mieć”, monetyzacja, reguły i ryzyka, pułapki.

## Bramka jakości briefu — `scripts/brief-lint.mjs`

`node scripts/brief-lint.mjs APP-BRIEF.md` (albo `SITE-BRIEF.md`). **Blokuje**, gdy: brakuje numerowanych sekcji,
zostały nieuzupełnione pola `<…>`, `lorem ipsum` / `TBD` / `TODO`, niezmienników jest mniej niż 15, macierz ról ma
mniej niż 4 wiersze, wycinków jest mniej niż 3, źródła nie mają dat, nie ma listy odrzuconych pomysłów.
**Ostrzega** o cienkich dowodach, wierszach rejestru bez poziomu pewności, braku North Star i linii cięcia MVP.
Wynik w punktach, kod wyjścia 1 przy blokadach. `--selftest` sprawdza samo narzędzie (7 kontroli).

## Współpraca z innymi skillami

| Skill | Rola |
|---|---|
| **website-maker** | buduje aplikację webową (opcje 3–4, tryb aplikacji: `references/app-build.md`) albo stronę marketingową; inni wykonawcy (Claude Code, Cursor, zespół) budują prosto z APP-BRIEF |
| **website-design** | `app-ui.md`: wzorce interfejsu aplikacji (nawigacja, tabele, formularze, stany, ustawienia, onboarding, paleta poleceń, ciemny motyw), system projektowy |
| **website-strategist** | strona marketingowa, wpis w sklepie, słowa kluczowe, strony porównań |
| **app-security-checker** | testuje niezmienniki z §12 i macierze z §6 po wycinku 1 i 4 oraz przed publikacją |

## Przykładowe polecenia

- „Mam pomysł na aplikację do planowania dnia głosem. Zrób radar rynku, pokaż mi pomysły i napisz APP-BRIEF”
- „Jak zrobić aplikację dla fryzjerów do rezerwacji z przypomnieniami? Na czym ją zbudować?”
- „Chcę bota tradingowego na Hyperliquid z panelem webowym. Co musi mieć, żeby był bezpieczny i legalny?”
- „Przeanalizuj moją aplikację i powiedz, co poprawić, żeby ludzie zostawali po tygodniu”
- „Aplikacja desktopowa w Tauri do porządkowania zdjęć — jaka architektura, jak podpisać i aktualizować?”
- „Zrób plan budowy w wycinkach dla Claude Code według tego briefu”

## Struktura

```
app-strategist/
├── SKILL.md
├── references/
│   ├── app-research-radar.md   # radar rynku aplikacji: liderzy, przepływy, recenzje, ceny, puls
│   ├── app-archetypes.md       # 24 archetypy aplikacji
│   ├── product-definition.md   # JTBD, pętla, aha, MVP, retencja, cennik, metryki, pomysły
│   ├── platform-choice.md      # macierz platform, stosy, backend, auth, płatności, zasady sklepów, AI
│   ├── architecture-brief.md   # domena, role, stany, API, tenancy, integracje, niezmienniki
│   ├── app-brief-format.md     # APP-BRIEF.md (20 sekcji), wycinki, QA, prompt, bramka
│   ├── launch-and-growth.md    # beta, sklepy, prawo, start, wzrost
│   ├── discovery-interview.md  # pytania, których research nie zastąpi
│   ├── audit-method.md         # tryb A
│   └── mcp-toolkit.md
└── scripts/
    └── brief-lint.mjs
```

> Zasady sklepów z aplikacjami, ceny i prawo zmieniają się szybko — skill każe je sprawdzać
> na bieżących stronach źródłowych i zapisywać datę sprawdzenia w briefie.

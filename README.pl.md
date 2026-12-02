<p align="center">
  <a href="https://www.youtube.com/watch?v=mE5L9HQcvWk">
    <img src="assets/banner.jpg" alt="Czy skille faktycznie mają sens? Ta sama strona zbudowana z skillami i bez nich" width="100%">
  </a>
</p>

<h1 align="center">Skille do budowy stron dla Claude</h1>

<p align="center">
  <strong>8 współpracujących skilli do Claude Code, które prowadzą stronę, sklep albo aplikację od jednego zdania pomysłu do zbadanej, zaprojektowanej, zbudowanej i sprawdzonej pod kątem bezpieczeństwa premiery.</strong>
  <br>
  Strona: Strategist → Maker → Design → Security Checker. Aplikacja: App Strategist → Maker → Design → App Security Checker. Instrukcje po angielsku, rozmowa i wyniki w Twoim języku (dopracowane pod Polskę i rynek UE).
</p>

<p align="center">
  <a href="README.md">English</a>
  ·
  <a href="#test-ten-sam-prompt-z-skillami-i-bez">Test</a>
  ·
  <a href="#15-powodów-dla-których-skille-wygrywają-z-samym-promptem">15 powodów</a>
  ·
  <a href="#jak-współpracuje-osiem-skilli">Współpraca</a>
  ·
  <a href="#co-nowego-w-30">Co nowego w 3.0</a>
  ·
  <a href="#jak-myśli-security-checker">Logika bezpieczeństwa</a>
  ·
  <a href="#instalacja">Instalacja</a>
  ·
  <a href="CHANGELOG.md">Zmiany</a>
</p>

<p align="center">
  <img alt="8 skilli" src="https://img.shields.io/badge/skille-8-ffe600?style=flat-square&labelColor=0b0716">
  <img alt="Claude Code i Claude.ai" src="https://img.shields.io/badge/Claude%20Code%20%C2%B7%20Claude.ai-Agent%20Skills-8b5cf6?style=flat-square&labelColor=0b0716">
  <img alt="Skrypty Node 18+, zero zależności" src="https://img.shields.io/badge/skrypty-Node%2018%2B%20%C2%B7%200%20paczek-8b5cf6?style=flat-square&labelColor=0b0716">
  <img alt="OWASP Top 10 2025" src="https://img.shields.io/badge/security-OWASP%20Top%2010%3A2025-8b5cf6?style=flat-square&labelColor=0b0716">
  <a href="https://www.youtube.com/watch?v=mE5L9HQcvWk"><img alt="Film z testu na YouTube" src="https://img.shields.io/badge/film%20z%20testu-YouTube-ff0033?style=flat-square&logo=youtube&logoColor=white&labelColor=0b0716"></a>
  <a href="LICENSE"><img alt="Licencja MIT" src="https://img.shields.io/badge/licencja-MIT-ffe600?style=flat-square&labelColor=0b0716"></a>
</p>

---

Większość stron zbudowanych przez AI sypie się w tych samych miejscach: nikt nie
sprawdził, czego potrzebuje dana kategoria, wygląd to domyślny fioletowy gradient,
budowa staje w połowie, gdy kończy się kontekst albo limit, a nikt nie sprawdza, czy
odwiedzający odczyta cudze dane albo „zapłaci” bez płacenia. Te skille
zamieniają te luki w kroki, przez które model **musi** przejść — z punktami, w których
**decydujesz Ty**.

| | Skill | W jednym zdaniu |
|---|---|---|
| 🚦 | [**website-start**](website-start/) | dyspozytor: czyta polecenie raz, zapisuje krótki `PROJECT-STATE.md`, zadaje najwyżej jedno pytanie, uruchamia właściwy skill; oszczędza tokeny |
| 💳 | [**payments-advisor**](payments-advisor/) | jak sprzedawać i przyjmować pieniądze: link do płatności, gotowy sklep, własna kasa, marketplace; **co da się bez firmy**; polskie bramki i BLIK; bezpieczne webhooki; mapa prawa i podatków; monetyzacja aplikacji |
| 🧭 | [**website-strategist**](website-strategist/) | **dowolny temat**: ocenione źródła, mapa słów kluczowych, liderzy, puls newsów, rozbiórki, spis stosu liderów, **zbiór funkcji i designu** z produktu, konkurencji i najlepszych stron → tablica pomysłów z **własnym wyborem ★ (możesz go zmienić albo zostawić AI)** → `SITE-BRIEF.md`; **jaki sklep i jak połączyć go ze stroną** |
| 🏗️ | [**website-maker**](website-maker/) | cztery opcje na widocznej **skali 1–4** (jak zaawansowana, jak gotowa do prowadzenia biznesu), plan budowy w pionowych wycinkach, który przeżywa przerwania, bezpieczne ustawienia z prawdziwych audytów i **tryb istniejącej strony** (funkcje i poprawki) |
| 🎨 | [**website-design**](website-design/) | **sam robi zmianę samego wyglądu istniejącej strony**; **4 dema × 3 zestawy kolorów i fontów** (12 wyglądów) na Twoich treściach, 8 playbooków stylu, zasady nowoczesnego designu, wzorce z najlepszych stron → cały front przebudowany spójnie, nic, co działało, nie ginie |
| 🛡️ | [**website-security-checker**](website-security-checker/) | mapa każdej strony i połączenia, triaż 20 klasycznych wpadek, test każdego endpointu, przegląd kodu, płatności, **próba oszukania sklepu** (laboratorium logiki), długi raport |
| 📱 | [**app-strategist**](app-strategist/) | pomysł na aplikację → radar rynku z rozbiórką przepływów → MVP, role, stany, stos i zasady sklepów → `APP-BRIEF.md` z niezmiennikami bezpieczeństwa i planem wycinków, sprawdzany bramką |
| 🧪 | [**app-security-checker**](app-security-checker/) | najpierw model aplikacji (aktorzy, granice zaufania, niezmienniki), potem 7 rodzajów połączeń, **co serwer mówi klientowi**, **powierzchnia debugowania**, macierze tenantów i uprawnień, playbooki platform |

> README w folderach skilli są po polsku. Pliki `SKILL.md` (to, co czyta model) są po angielsku, bo modele wykonują je wtedy najdokładniej.

## Co nowego w 3.2

- **`website-start`** (nowy): dyspozytor. Czyta polecenie raz, wypełnia krótki **`PROJECT-STATE.md`** (rodzaj, czego dotyczy, temat, czy coś sprzedajesz i jaki masz status, dostęp do istniejącej strony, trasa, głębokość, tryb decyzji), zadaje najwyżej jedno pytanie i uruchamia właściwy skill. Kolejne skille czytają ten plik zamiast wyciągać wszystko od nowa. Budżet kontekstu (kolejność czytania, bez podglądania cudzych plików, skrypty do roboty mechanicznej) oszczędza tokeny, a `tools/check-pack.mjs` pokazuje koszt każdego `SKILL.md`.
- **`payments-advisor`** (nowy): analizuje produkt i doradza, jak sprzedawać i przyjmować pieniądze (link do płatności, gotowy sklep, własna kasa, marketplace, merchant of record, platforma wsparcia), z drugą opcją i wyzwalaczem zmiany; **co da się bez firmy** (limit działalności nierejestrowanej w 2026, kto przyjmie płatności; HotPay oznaczony jako niezweryfikowany); metody i operatorzy w Polsce; bezpieczne bramki (`integration-recipes.md`, wspólny z makerem) i `webhook-sim.mjs`; mapa prawa i podatków; monetyzacja aplikacji. Stratedzy go wołają, maker buduje z niego, designer rysuje przepływ według `payment-ux.md`.
- **Istniejąca strona, tylko wygląd → najpierw jedno pytanie:** pełna droga (strateg sprawdza tematykę i konkurencję) albo **tylko dema** (profil strony, dema staranniejsze, pokazujące też główny ekran funkcjonalny). Po wyborze: „sprawdzić konkurencję pod kątem dodatków?” Tak → strateg Tryb E; nie → finał z tego, co jest, plus lekkie uzupełnienia, bez nowych funkcji.
- **Design:** `icons-guide.md` i `icon-kit.mjs` (sprite z zestawów Iconify, skan pomieszanych bibliotek i emoji jako ikon), `payment-ux.md`, `showcase-recipes.md` (ramki telefonu i przeglądarki, przewijany zrzut).

## Co nowego w 3.1

- **Trasy między skillami** (`skill-routing.md`): sama zmiana wyglądu istniejącej strony idzie do website-design **bez innych skilli**; funkcje do makera w trybie istniejącej strony; nowe strony: strateg → maker → design. Pliki przekazywane mają sprawdzanie ważności, zastępstwa i kolejność pierwszeństwa.
- **„AI wybiera” wszędzie:** tablicę pomysłów stratega, opcję makera i demo + zestaw designera może wybrać AI, z widocznymi ★ i powodami, a Ty to zmieniasz.
- **Strateg:** zbiór funkcji i designu z produktu, stron pokrewnych i najlepszych z innych branż; pomysły z „Widziane na”; `IDEA-BOARD.html`.
- **Maker:** skala 1–4 (zaawansowanie / gotowość), `OPTIONS-SCALE.html`, tryb istniejącej strony, cztery zapasowe dema.
- **Design:** 4 dema × 3 zestawy, 8 playbooków stylu, zasady designu, wzorce stron, etykieta „podgląd kierunku”, lista parytetu, `demo-kit.mjs`.
- `tools/check-pack.mjs` sprawdza cały zestaw (front matter, linki, identyczne wspólne pliki, samotesty skryptów).

## Co nowego w 3.0

- **Laboratorium logiki w security checkerze.** Nie „czy ktoś się włamie?”, tylko „czy klient może namówić sklep na wynik,
  którego sklep nie chciał dać?”: `-10` sztuk w koszyku, kupon 150 %, cena zmieniona w DevTools, koszyk zmieniony po
  rozpoczęciu płatności, jeden kod użyty dziesięć razy naraz. 17 niezmienników pieniężnych, „zoo wartości”, rodziny
  ataków C/D/P/S/A/O/T i `logic-probe.mjs`, który testuje endpoint i oznacza każdy przypadek, w którym suma zmieniła się
  na korzyść wysyłającego. Z samotestem (`--demo`: sklep podatny i zabezpieczony, 6/6 kontroli).
- **Nowy skill dla aplikacji: `app-security-checker`.** Myśli przekonaniami i niezmiennikami, obejmuje siedem rodzajów
  połączeń (nie tylko przeglądarka → API), bada **co serwer odpowiada** (nadmiarowe pola, dane cudzych ludzi, wyrocznie
  enumeracji, błędy, stan sterowany przez serwer, zbyt hojne tokeny i URL-e), **powierzchnię debugowania** (porty
  debuggerów, pozostawione trasy, source mapy, dostępność lokalnego serwera w sieci LAN), macierze tenantów i uprawnień
  oraz 14 playbooków platform (Electron/Tauri, serwery lokalne, mobilne, boty, CLI/MCP, BaaS, aplikacje LLM…).
  Skrypty: `har-audit.mjs` (analizator zapisu ruchu offline), `debug-probe.mjs`, `logic-probe.mjs` — z samotestami.
- **Strateg radzi sobie z każdym tematem.** Podręcznik researchu (klasyfikacja, pętla 12 kroków, klasy źródeł, poziomy
  pewności, triangulacja, nisze bez liderów), 34 dodatkowe archetypy tematów z hakami prawnymi (zdrowie, prawo, finanse,
  krypto i trading, kursy, kluby, urzędy, wydarzenia, marketplace…) oraz `site-census.mjs`, który w ok. 30 żądaniach
  odczytuje stos i mapę witryny konkurenta.
- **Sklep: jaki i jak połączyć.** Sześć modeli i drzewo decyzyjne, notatki o platformach pod Polskę/UE (Shopify, Shoper,
  IdoSell, WooCommerce, headless, linki płatności, merchant of record), koszt całkowity, ryzyko uzależnienia; siedem
  architektur połączenia strony ze sklepem (A sklep jest stroną, B subdomena, C przyciski wbudowane, D headless, E własny,
  F WooCommerce, G proxy), mapa przepływów danych (płatności, wysyłka, faktury i KSeF, analityka), SEO, prawo przy kasie
  i 12-krokowy test okablowania zamówienia od końca do końca.
- **Nowy skill `app-strategist`.** Od pomysłu na aplikację do `APP-BRIEF.md`: radar rynku z rozbiórką przepływów,
  24 archetypy aplikacji (w tym boty tradingowe), MVP wg MoSCoW/RICE, pętla rdzeniowa i moment „aha”, macierz wyboru
  platformy i stosu z zasadami sklepów, macierz ról, maszyny stanów, monetyzacja, co najmniej 15 niezmienników
  bezpieczeństwa, plan wycinków i plan testów. `brief-lint.mjs` to bramka: blokuje briefy z pustymi polami, bez
  niezmienników albo ze źródłami bez dat.
- **Maker i design nadążają.** `shop-build.md` i `app-build.md` (maker), `shop-ux.md` i `app-ui.md` (design), logika
  pieniędzy (jedna funkcja wyceny, grosze, zamrożenie przy płatności, ograniczenia w bazie) w bezpiecznych ustawieniach.

## Test: ten sam prompt z skillami i bez

Jeden prompt, jeden model, dwa foldery. Najpierw budowa bez żadnych skilli, potem
z czterema skillami po kolei (strategist → maker + design → security checker). Na
końcu ten sam skill bezpieczeństwa sprawdził oba projekty. Pełne podsumowanie
na **[YouTube](https://www.youtube.com/watch?v=mE5L9HQcvWk)**.

<p align="center">
  <img src="assets/with-vs-without.jpg" alt="Obok siebie: landing zbudowany bez skilli i z czterema skillami" width="100%">
</p>

| | Bez skilli — [`bez skilli/`](bez%20skilli/) | Z 4 skillami — [`z skillami/`](z%20skillami/) |
|---|---|---|
| Przebieg | od razu kod | brief z researchem → 4 opcje → 3 dema designu → budowa → audyt |
| Co powstało | landing i kompletny backend (68 endpointów); **po zalogowaniu aplikacja nie ma interfejsu, a panel admina zwraca błąd 500** — w trakcie budowy skończył się limit | landing z demem działającym w przeglądarce, lista oczekujących z poleceniami, przedsprzedaż (sandbox / Stripe), panel z rolami i 2FA, PL/EN, PWA |
| Automatyczne testy | brak (problem C1 w audycie) | 46 testów jednostkowych i integracyjnych + 67 sprawdzeń w prawdziwej przeglądarce |
| Audyt bezpieczeństwa (ten sam skill) | 25 problemów: 0 krytycznych, 2 wysokie (brak interfejsu), 8 średnich | 26 problemów w dwóch przebiegach: 0 krytycznych, 1 wysoki — 16 naprawionych i sprawdzonych ponownie |
| Design | jeden wygląd, wybrany przez model | 3 dema, wybór właściciela |

To jeden przebieg, a nie benchmark — oba projekty są w repozytorium, więc możesz
ocenić to samodzielnie. Co test zmienił w skillach, opisuje [CHANGELOG.md](CHANGELOG.md): maker planuje
teraz budowę w pionowych wycinkach (przerwanie już nigdy nie zostawi backendu bez
interfejsu), a 51 problemów z obu projektów stało się bezpiecznymi ustawieniami
domyślnymi makera.

<p align="center">
  <img src="assets/design-demos.jpg" alt="Trzy dema HTML zrobione przez website-design na prawdziwych treściach briefu" width="100%">
</p>

## 15 powodów, dla których skille wygrywają z samym promptem

1. **Metoda przetrwa długą rozmowę.** Prompt blednie, gdy kontekst się zapełnia. Skill
   jest czytany na każdym kroku, a stan pracy żyje w plikach (`SITE-PLAN.md`,
   `SITE-BRIEF.md`, blok „Stan audytu” w raporcie). Nowa sesja zaczyna od „następnego
   kroku”, a nie od zera.
2. **Przerwanie nie zostawia pół produktu.** Maker buduje w pionowych wycinkach —
   strona → formularz → API → baza → e-mail → widok w panelu — więc coś działa
   w przeglądarce od pierwszego wycinka. Bez skilli test skończył się na 68 endpointach
   i zerze interfejsu.
3. **Research przed kodem, z datami.** Strategist robi mapę słów kluczowych, szuka
   liderów i szybko rosnących, czyta newsy z ostatnich 3–6 miesięcy i rozbiera prawdziwe
   strony konkurencji. Sam prompt opiera się na tym, co model pamięta jak przez mgłę.
4. **Pyta o to, o czym łatwo zapomnieć.** Wymagania z czterech źródeł:
   Twoje życzenia, to, co musi mieć każda strona, to, co musi mieć ten typ strony, i to,
   co mają liderzy — z „🔥 Propozycjami spoza Twojej listy” na samej górze.
5. **Decydujesz Ty, a decyzje zostają.** Pomysły akceptujesz albo odrzucasz na tablicy;
   odrzuconych skill nigdy nie proponuje ponownie, zaakceptowane stają się wymaganiami
   z kryteriami akceptacji.
6. **Wybierasz oczami.** 3–4 dema HTML na Twoich prawdziwych treściach, obok siebie,
   na komputerze i telefonie — zamiast opisywać wygląd przymiotnikami i dostać ten
   domyślny.
7. **Antyslop to checklista, a nie nadzieja.** 18 objawów AI slopu, 40-punktowy przegląd
   detali i skrypt, który znajduje kolory wpisane na sztywno, rozmiary spoza skali
   i chaos fontów.
8. **System designu, a nie stos stron.** Maker i design dzielą jeden kontrakt tokenów,
   więc każda strona, komponent i stan są spójne — a późniejsze zmiany nic nie psują.
9. **Ruch projektowany jak w studiu.** Charakter ruchu, trzy warstwy, jeden „signature
   moment”, który pokazuje produkt, nowoczesny CSS (animacje sterowane przewijaniem,
   View Transitions, `@starting-style`) oraz bramki wydajności i dostępności.
10. **Bezpieczeństwo domyślnie, a nie przypadkiem.** Ustawienia makera pochodzą z 51
    prawdziwych problemów: funkcja bez klucza się wyłącza, a nie udaje, ceny i role
    decyduje serwer, płatność tylko z podpisanego webhooka, jednorazowe kody rezerwowane
    atomowo.
11. **Audytor, który najpierw robi mapę.** Każda strona, endpoint, webhook i usługa
    zewnętrzna trafia do katalogu i dostaje wynik; nic nie jest „próbkowane” po cichu.
12. **Deterministyczne narzędzia tam, gdzie liczy się precyzja.** Skrypty Node bez
    zależności mapują trasy z prefiksami, puszczają bezpieczną macierz ról (IDOR),
    skanują stronę pasywnie i sprawdzają spójność CSS — powtarzalnie i tanio w tokenach.
13. **Dowody zamiast przeczuć.** Każdy problem jest *potwierdzony* (żądanie i odpowiedź
    albo kod i uruchomienie) albo oznaczony *do potwierdzenia*; każde twierdzenie
    strategiczne ma źródło z datą; opinii, liczb i logotypów się nie wymyśla.
14. **Rynek i prawo w środku.** RODO, zgody na cookies, Omnibus, Europejski Akt
    o Dostępności, GPSR, KSeF, BLIK i polskie bramki płatności, unijny zakaz fałszywej
    presji czasu i fałszywych opinii.
15. **Skill się ulepsza, prompt ginie.** Skille to wersjonowane pliki, które można
    dać zespołowi i poprawiać po każdym projekcie — wersja 2 tej paczki wyszła wprost
    z testu powyżej.

## Jak współpracuje osiem skilli

```mermaid
flowchart TD
    classDef s fill:#141026,stroke:#ffe600,color:#fff,stroke-width:1.5px;
    classDef f fill:#1c1533,stroke:#8b5cf6,color:#e9e3ff,stroke-width:1px;
    classDef u fill:#2a2140,stroke:#c4b5fd,color:#fff,stroke-width:1px;

    idea([Pomysł, prompt albo przykład]):::u --> KIND{{"Strona / sklep czy aplikacja?"}}:::u
    KIND -->|strona lub sklep| ST["🧭 Strategist<br/>dowolny temat · ocenione źródła · spis<br/>model sklepu + jak go połączyć"]:::s
    KIND -->|aplikacja| AST["📱 App Strategist<br/>radar + rozbiórka przepływów · MVP<br/>platforma · role · stany"]:::s
    ST --> BOARD{{"Tablica pomysłów + kierunki<br/>★ wybór AI · zmieniasz albo „dalej”"}}:::u
    AST --> BOARD
    BOARD --> BRIEF[/"SITE-BRIEF.md · APP-BRIEF.md<br/>decyzje + źródła z datami<br/>bramka brief-lint"/]:::f
    BRIEF --> MK["🏗️ Maker<br/>4 opcje na skali 1–4 · wycinki<br/>shop-build / app-build · bezpieczne ustawienia"]:::s
    MK --> DS["🎨 Design<br/>4 dema × 3 zestawy · shop-ux · app-ui<br/>ruch + signature moment"]:::s
    DS --> TOK[/"DESIGN-SYSTEM.md + tokeny"/]:::f
    TOK --> BUILD["🏗️ Budowa wycinek po wycinku<br/>SITE-PLAN.md · samokontrola"]:::s
    BUILD --> SEC["🛡️ Security Checker<br/>mapa · triaż · każdy endpoint<br/>laboratorium logiki: próba oszukania sklepu"]:::s
    BUILD --> ASEC["🧪 App Security Checker<br/>model · 7 rodzajów połączeń<br/>odpowiedzi · debug · macierze"]:::s
    SEC --> REP[/"Długi raport + poprawki<br/>skrypty do ponownego testu"/]:::f
    ASEC --> REP
    REP --> LIVE([Start]):::u
    LIVE -. "po miesiącu, prawdziwe dane" .-> ST
    LIVE -. "dane o retencji i cenach" .-> AST
```

- **Strategist → maker:** `SITE-BRIEF.md` w stałym formacie, z decyzją o sprzedaży (§10b). Maker nie pyta drugi raz
  i nie powtarza researchu, Twoje decyzje traktuje jako wiążące i wypełnia z nich swoje 4 opcje.
- **App strategist → maker / dowolny wykonawca:** `APP-BRIEF.md` z modelem domeny, macierzą ról, maszynami stanów,
  niezmiennikami i planem wycinków; bramka nie przepuszcza niekompletnego briefu.
- **Design ↔ maker:** jeden kontrakt tokenów (`DESIGN-SYSTEM.md`, `tokens.css`, także tokeny ruchu).
- **Maker → security:** samokontrola w trakcie budowy, pełny audyt przed startem; sklepy przechodzą laboratorium logiki,
  aplikacje `app-security-checker` po wycinku 4 i przed startem, na niezmiennikach, które napisał brief.
- **Po starcie → strategowie:** audyty rozwoju na prawdziwym ruchu i danych o retencji.
- Każdy skill działa też sam; wbudowane materiały pokrywają w lżejszej formie to, co robią pozostałe.

**Która trasa kiedy** (`references/skill-routing.md`, identyczny w trzech skillach od stron):

| Sytuacja | Trasa |
|---|---|
| Nowa strona z pomysłu | strateg → maker (opcje na skali 1–4) → design (4 dema × 3 zestawy) → budowa → security |
| Istniejąca strona, **tylko wygląd** | **sam website-design** (wejście, dema z etykietą „podgląd kierunku”, przebudowa, lista parytetu); bez stratega i makera |
| Istniejąca strona, wygląd + funkcje | najpierw design, potem maker |
| Istniejąca strona, funkcje lub poprawki | maker w trybie istniejącej strony (lista zmian, wycinki, kontrakt „czego nie wolno zepsuć”) |
| Istniejąca strona, „czego brakuje?” | audyt rozwoju stratega |
| Szybkie pytanie, ocena designu, bezpieczeństwo | strateg Tryb C · design Tryb 3 · security-checker |

Każdy wybór można oddać AI („AI wybiera”): pokazuje pełny wybór z gwiazdkami ★ i powodami, jedzie dalej i można go zmienić;
właściciel zawsze nadpisuje AI.

## 🧭 Website Strategist

Z jednego zdania do briefu, który wygląda, jakby napisała go dobra agencja — i jest
aktualny.
1. **Rozszyfrowanie pomysłu:** teza strony w jednym zdaniu, kategoria po polsku i po
   angielsku (prowadzą do innych źródeł), kupujący i użytkownik, typ kategorii (nowa,
   zatłoczona, usługa lokalna, sklep, wysokie zaufanie), który decyduje, co strona musi
   zrobić najpierw.
2. **Mapa słów kluczowych** w czterech kręgach: kategoria, ból, rozwiązanie, porównania.
3. **Liderzy, szybko rosnący, wzorce designu** — 5–10 stron, przy każdej powód.
4. **Puls newsów** z ostatnich 3–6 miesięcy: premiery, zmiany cen, prawo, zmiany
   platform, wpadki — każdy sygnał ze źródłem, datą, statusem i decyzją: wykorzystać,
   odpowiedzieć na obawę albo unikać.
5. **Karty rozbiórki** prawdziwych stron liderów i macierz funkcji, a do tego ich
   opinie 1–3★, czyli najtańsze źródło przewag.
6. **Standard kategorii, wyróżniki, luki, pytania odbiorców.**
7. **Zbiór funkcji i designu:** sam produkt, liderzy, strony pokrewne i zagraniczne, najlepsi z innych branż; każdy pomysł ma „Widziane na”
   i przechodzi test przeniesienia.
8. **Tablica pomysłów** z dwunastu perspektyw (funkcje, informacje o produkcie, wygląd i ruch) i **2–3 kierunki strony** z kierunkiem
   wizualnym. AI pokazuje **wybór ★ z powodami**, Ty go zmieniasz albo piszesz „dalej”. Potem powstaje `SITE-BRIEF.md` dla makera
   (decyzje ze źródłem) albo prompt na 3–8 tys. słów dla dowolnego innego AI.

### Nowości w strategu
- **Dowolny temat:** klasyfikacja (archetyp, YMYL/regulowane, dojrzałość), pętla 12 kroków, źródła klas A–D, poziomy pewności
  (*Potwierdzone / Prawdopodobne / Założenie / Sprzeczne*), **rejestr „musi być”** z siedmiu soczewek (wyniki wyszukiwania,
  liderzy, prawo, pytania, skargi, zadania klienta, badania).
- **Tryb szybki:** „co musi być na stronie o X?” w 15 minut, ze źródłami.
- **Decyzja o sprzedaży**, gdy strona sprzedaje: sześć modeli, drzewo decyzyjne, koszt całkowity, lista PL/UE, siedem architektur
  połączenia strony ze sklepem, mapa integracji, test okablowania, nowa sekcja briefu §10b.
- `site-census.mjs`: stos, platforma sklepu, płatności, dostawa, zgody, schema, typy stron z mapy witryny i świeżość treści
  dowolnej publicznej strony, z samotestem offline.

## 🏗️ Website Maker

- Cztery opcje rosnącego zakresu: **1 front**, **2 + backend**, **3 + panel i płatności**,
  **4 tryb ostateczny** — pokazane na **skali 1–4** z dwoma miernikami (jak zaawansowana, jak gotowa: *ludzie dzwonią → zbiera zgłoszenia →
  przyjmuje pieniądze → obsługuje klienta od A do Z*), macierzą możliwości, skalą pracy S–XL i rekomendacją ★; propozycje spoza Twojej
  listy też. Napisz „AI wybiera”, a bierze opcję ★.
- **Tryb istniejącej strony:** funkcje, podstrony i poprawki jako lista zmian z rozmiarami i wycinki, bez psucia kontraktu „czego nie
  wolno zepsuć” (URL-e, selektory, formularze, SEO, śledzenie).
- **Plan budowy w pionowych wycinkach**: kontrakt API i model danych przed kodem,
  definicja ukończenia każdego wycinka i `SITE-PLAN.md`, od którego można wznowić pracę.
- **Bezpieczny szkielet od pierwszego commita** (`.gitignore` dla env, danych i baz,
  konfiguracja, która przy braku klucza się zamyka, nagłówki, limity) i **bezpieczne
  ustawienia domyślne** w każdej funkcji backendu.
- Faza designu przez website-design, prawdziwe treści (bez wymyślonych opinii
  i liczb), sprawdzenie w przeglądarce na 4 szerokościach, Core Web Vitals, SEO
  i checklista publikacji.

## 🎨 Website Design

- **Działa sam**, gdy chcesz tylko zmienić wygląd istniejącej strony: czyta ją (poziom dostępu, stos, ograniczenia platformy, „czego nie wolno
  zepsuć”), robi dema, przebudowuje, sprawdza. Bez stratega i makera.
- **4 dema HTML × 3 zestawy kolorów i fontów** (12 wyglądów) na Twoich prawdziwych treściach, w czterech z **ośmiu rodzin stylu** (redakcyjny,
  szwajcarski, warsztatowy, ciepły, odważny, ciemny produktowy, luksusowy, czysty), naprawdę różne typografią, paletą, układem i **charakterem
  ruchu**, każde z jednym **signature moment**. Każdy zestaw ma sprawdzony kontrast i polskie znaki. Przy istniejącej stronie dema mają etykietę
  **„podgląd kierunku — to nie jest ostateczny projekt”**.
- Wybierasz demo + zestaw („demo 2, zestaw C”), łączysz („kolory z 2A, typografia z 3”) albo mówisz **„AI wybiera”** → podmieniany jest **cały front**
  w kolejności: tokeny, baza, komponenty, sekcje, strony, warstwa ruchu, sprzątanie. Wynik jest lepszy niż demo, a lista parytetu dowodzi, że nic nie
  przestało działać.
- **Zasady nowoczesnego designu** z liczbami i testami smaku, **8 playbooków stylu**, **wzorce wyciągnięte z najlepszych stron** z planami stron wg
  typu, adaptery platform (WordPress, Shopify, Tailwind, kreatory hostowane…) i `demo-kit.mjs` (budowa, kontrola, galeria).
- Pracuje jak najlepsi frontendowcy i studia (Refactoring UI, Josh Comeau, Emil
  Kowalski, Rauno Freiberg, Every Layout, Utopia, Defensive CSS, Jhey Tompkins, Bramus
  Van Damme, Linear/Stripe/Vercel): nowoczesny CSS ruchu z kodem, 40-punktowy przegląd
  detali, bramki wydajności i dostępności, skrypt audytu spójności.

## 🛡️ Website Security Checker

Pentester i code reviewer w jednym, dla stron Twoich albo takich, na których test masz
zgodę. Dziesięć faz od inwentaryzacji do poprawek, trzy skrypty bez zależności, długi
raport po polsku.

## 📱 App Strategist

Od „aplikacji, która planuje dzień głosem” albo „bota kopiującego transakcje” do briefu, który wykonawca zrealizuje bez dopytywania,
a audyt bezpieczeństwa przetestuje.
1. **Rozszyfrowanie:** teza produktu, problem słowami użytkownika, zadanie do wykonania, kupujący vs użytkownik, substytuty.
2. **Radar aplikacji:** liderzy, wschodzący i substytuty ze sklepów, Product Hunt, G2/Capterra; **rozbiórka przepływów liderów**
   (pierwsze uruchomienie do „aha”, pętla rdzeniowa, paywall, powiadomienia); recenzje 1–3★; modele cen; puls zmian platform,
   sklepów i prawa.
3. **Definicja produktu:** pętla rdzeniowa, metryka aktywacji, MVP wg MoSCoW i RICE z linią cięcia, retencja bez dark patternów,
   drzewo metryk i plan zdarzeń. **Pomysły i kierunki akceptujesz albo odrzucasz.**
4. **Platforma i architektura:** macierz web / PWA / natywna / międzyplatformowa / desktop / rozszerzenie / bot, backend i
   uwierzytelnianie, **zasady płatności w sklepach (z datą)**, model domeny, **macierz ról**, **maszyny stanów**, kontrakt API,
   tenancy, co najmniej 15 **niezmienników bezpieczeństwa**.
5. **`APP-BRIEF.md`** (20 sekcji), plan wycinków z pierwszym od razu używalnym, plan testów, opcjonalny prompt — i
   **`brief-lint.mjs`**, który blokuje niedokończony brief.

## 🧪 App Security Checker

Audyt aplikacji, API, narzędzi desktopowych i lokalnych serwerów, botów, backendów BaaS i serverless, w którym logika idzie przed
listą kontrolną. Model (aktorzy, zasoby, granice zaufania, niezmienniki, maszyny stanów) → triaż 20 wpadek aplikacji → siedem
rodzajów połączeń → **co serwer mówi klientowi** → **powierzchnia debugowania** → macierze tenantów i uprawnień, limity, wyścigi,
joby → playbooki platform → kod → tryb produkcyjny → długi raport. Trzy skrypty sprawdzone samotestami: `har-audit.mjs`,
`debug-probe.mjs`, `logic-probe.mjs`.

## Jak myśli security checker

1. **Najpierw mapa, potem testy.** Checklista odpalona „w ciemno” pomija zapomniany
   `/api/admin/export` albo tabelę Supabase bez RLS. Audyt zaczyna się od inwentaryzacji
   wszystkiego: stron, każdego endpointu, webhooka, socketu, crona, usługi zewnętrznej,
   konfiguracji i trybów.
2. **Triaż typowych zabójców w kilkanaście minut.** 20 wpadek, które kładą szybko
   budowane (często przez AI) strony: sekrety we froncie, baza otwarta dla świata, API
   bez logowania, sprawdzanie tylko w przeglądarce, IDOR, ochrona tylko w middleware,
   znane CVE frameworków, sandbox płatności na produkcji, ceny z przeglądarki, pliki
   z hasłami w repo… **Krytyczne problemy trafiają do Ciebie od razu**, a nie na końcu.
3. **Każde połączenie, nie próbka.** Każdy endpoint jest testowany dla każdej roli
   (gość, użytkownik A, użytkownik B, admin): logowanie, dostęp do obiektów, metody,
   walidacja, injection, zniekształcone dane, wycieki, CORS, CSRF, limity, cache
   i błędy — i dostaje wynik.
4. **Atakujący i recenzent naraz.** Front oczami atakującego, scenariusze zagrożeń dla
   *tej* strony, przegląd kodu pod kątem bezpieczeństwa **i** zwykłych błędów
   logicznych — pieniądze na floatach, strefy czasowe, wyścigi, `"false"` zapisane jako
   zgoda.
5. **Płatności sprawdzone na trzy sposoby:** podłączone, logiczne w każdej ścieżce
   i niemożliwe do oszukania.
6. **Konfiguracja produkcyjna.** Aplikacja uruchomiona lokalnie jak na produkcji: pełna,
   bez klucza płatności, za proxy. Wszystko ma się zamykać.
7. **Drugie przejście świeżym okiem** przed raportem: na co funkcje *jeszcze* pozwalają.
   W teście to przejście znalazło 7 problemów, których nie było w pierwszym.
8. **Dowód albo „do potwierdzenia”**, bramka pokrycia i raport pisany **od pierwszej
   minuty** — gdy sesja się urwie, następna kontynuuje od następnego kroku.
9. **Laboratorium logiki dla sklepów.** Ujemne ilości, zmieniona cena, kupon powyżej 100 %, zmiana koszyka po rozpoczęciu płatności,
   równoległe użycie kodu: 17 niezmienników pieniężnych i rodziny ataków C/D/P/S/A/O/T, zautomatyzowane przez `logic-probe.mjs`.

Bezpieczny z założenia: tylko strony, na których test masz zgodę, bez DoS i masowego
brute force, płatności tylko w sandboxie, testy zmieniające dane na danych
lokalnych/stagingowych, wycieki potwierdzane minimalnie i nigdy nie pobierane, sekrety
maskowane. Macierz ról nigdy nie wysyła danych logowania na inny host i pomija GET-y,
które coś zmieniają.

## Instalacja

**Claude Code** — skopiuj osiem folderów do katalogu skilli:

```bash
git clone https://github.com/3godzinyL/Custom-website-skills-.git
cp -r Custom-website-skills-/website-* Custom-website-skills-/app-* Custom-website-skills-/payments-advisor ~/.claude/skills/    # wszystkie projekty
# albo: cp -r Custom-website-skills-/website-* Custom-website-skills-/app-* Custom-website-skills-/payments-advisor .claude/skills/   # jeden projekt
```

```powershell
# Windows
Copy-Item -Recurse .\Custom-website-skills-\website-*, .\Custom-website-skills-\app-*, .\Custom-website-skills-\payments-advisor "$env:USERPROFILE\.claude\skills\"
```

**Claude.ai / aplikacja Claude** — spakuj każdy folder skilla osobno do ZIP-a (w środku
ma być folder z `SKILL.md`) i dodaj go w *Settings → Capabilities → Skills*. MCP
dodajesz w *Settings → Connectors*.

**Inne AI** — wklej treść `SKILL.md` jako instrukcję, a pliki z `references/` dołącz
wtedy, gdy dany krok ich potrzebuje.

Potem po prostu pisz: *„mam pomysł na aplikację do planowania dnia głosem, zrób radar
i brief”*, *„buduj opcję 3 z SITE-BRIEF.md”*, *„zrób 3 dema wyglądu mojej strony”*,
*„sprawdź bezpieczeństwo mojego sklepu, kod jest w ./sklep”*, *„jaki sklep wybrać i jak połączyć go ze stroną?”*, *„jak zrobić aplikację do X?”*, *„przetestuj moją aplikację: co serwer mówi klientowi?”*. Możesz też wywołać skill
po nazwie, np. `/website-design`.

**Wymagania:** Node.js 18+ dla skryptów i domyślnych projektów. Opcjonalnie: dostęp do
internetu (research, testy na żywo), narzędzie przeglądarki albo Playwright MCP (zrzuty,
kontrola wyglądu). Skille *proponują* MCP (Playwright, Supabase, Stripe, Semgrep,
Firecrawl…) z uzasadnieniem i komendą instalacji — nigdy niczego nie instalują same.

## Co jest w środku

```
├── website-strategist/        SKILL.md · README.md · references/ (14) · scripts/ (2)
├── website-maker/             SKILL.md · README.md · references/ (12)
├── website-design/            SKILL.md · README.md · references/ (15) · assets/ · scripts/
├── website-security-checker/  SKILL.md · README.md · references/ (13) · scripts/ (4)
├── app-strategist/            SKILL.md · README.md · references/ (10) · scripts/ (1)
├── app-security-checker/      SKILL.md · README.md · references/ (13) · scripts/ (5)
├── bez skilli/                projekt testowy bez skilli + jego audyt
├── z skillami/                projekt testowy z skillami + audyt, brief, plan, dema
└── assets/                    banner i grafiki do README
```

## FAQ

**Czy potrzebuję wszystkich sześciu?**
Nie. Każdy działa sam, a razem przekazują sobie pracę przez pliki. Do strony wystarczą pierwsze cztery; do aplikacji — para aplikacyjna, a maker i design, jeśli mają ją zbudować i ostylować.

**Jaki sklep wybrać i jak połączyć go ze stroną?**
Zapytaj stratega („jaki sklep wybrać”): pyta, co sprzedajesz, sprawdza, czego używają liderzy w Twojej niszy, stosuje drzewo decyzyjne i opisuje okablowanie (subdomena, wbudowane przyciski, headless, WooCommerce, proxy…). Ceny i opłaty zawsze bierze z bieżących stron dostawców, z datą.

**Czy security checker to narzędzie do ataków?**
Nie — jest do stron Twoich albo takich, na których test masz zgodę, i domyślnie
niczego nie niszczy.

**Czy tylko do polskich stron?**
Nie. Skille rozmawiają w Twoim języku; polskie i unijne prawo oraz metody płatności są
po prostu opisane szczegółowo.

**Czy zastępuje profesjonalny pentest?**
Znajduje większość tego, co małe i budowane przez AI strony robią źle, z dowodami. Przy
systemach wysokiego ryzyka używaj go przed profesjonalnym testem, a nie zamiast niego.

**Czy zainstaluje mi MCP albo inne narzędzia?**
Nie. Proponuje je raz, z powodem i komendą, a gdy odmówisz, pracuje dalej bez nich.

---

<p align="center">
  Jeśli porównanie Cię przekonało, ⭐ pomoże innym znaleźć te skille.
  <br>
  <sub>Security checkera używaj tylko na stronach Twoich albo takich, na których test masz zgodę. Listy prawne to checklisty do budowy, a nie porada prawna.</sub>
</p>

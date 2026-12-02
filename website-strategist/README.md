# 🧭 Website Strategist

Skill-strateg z nawykiem dziennikarza. Z jednego zdania („strona dla mojej aplikacji
do planowania dnia”) albo z przykładowej strony **dochodzi do tego, o czym naprawdę
jest strona**, sprawdza, **co jest teraz na topie w tej kategorii** i jak wyglądają
strony liderów, a potem pokazuje Ci pomysły i kierunki **do zaakceptowania**. Dopiero
z Twoimi decyzjami pisze `SITE-BRIEF.md` dla website-makera (albo długi prompt dla
innego AI). Nie zajmuje się zabezpieczeniami. Od tego jest website-security-checker.

## Wersja 3: poradzi sobie z każdym tematem

Skill nie musi znać branży — ma **metodę**, która działa na temat, którego nigdy nie widział
(klinika, klub strzelecki, bot tradingowy, urząd gminy, wypożyczalnia kajaków):

- **Klasyfikacja tematu** w 5 minut: archetyp (z 34 dodatkowych w `topic-archetypes.md` + 15 niszowych),
  czy to temat **YMYL** (zdrowie, finanse, prawo, dzieci → ostrzejsze źródła, kwalifikacje i zastrzeżenia),
  czy **regulowany**, dojrzałość rynku, wrażliwość na czas.
- **Pętla researchu w 12 krokach** (`research-playbook.md`): słownictwo → przegląd wyników wyszukiwania →
  liderzy → **spis stron liderów** → rozbiórka → głos klienta → przepisy → liczby → puls → widoczność w wyszukiwarkach AI
  → wnioski → luki w wiedzy. Z budżetem czasu i gotowymi zapytaniami PL + EN.
- **Źródła z klasami i pewnością:** A pierwotne (ustawy, regulatorzy, strony liderów) · B ugruntowane wtórne ·
  C sygnał (opinie, fora) · D tylko trop (listicle, podsumowania AI). Każdy wniosek: *Potwierdzone /
  Prawdopodobne / Założenie / Sprzeczne*. Sprzeczne źródła (np. prawo UE już obowiązuje, a polska ustawa
  wycofana) są opisywane wprost, a nie zamiatane.
- **Rejestr „musi być”:** siedem soczewek (wyniki wyszukiwania, liderzy, prawo, pytania, skargi, zadanie klienta,
  badania konwersji) → każda pozycja to MUSI / POWINNO / MOŻE z dowodem.
- **Tematy bez liderów:** substytuty (telefon, WhatsApp, arkusz), analogie z trzech kategorii, grupy odbiorców,
  mapa zadań od zera.
- **Tryb C — szybka odpowiedź w 15 minut** na „co musi być na stronie o X?”.

### Skrypt `site-census.mjs` (Node 18+, bez paczek)

`node scripts/site-census.mjs https://lider1.pl https://lider2.pl --out census.json` — tylko publiczne strony
(główna, `robots.txt`, mapy witryny; ≤ 30 żądań na stronę). Zwraca **platformę sklepu/CMS** (Shopify, WooCommerce,
PrestaShop, Shoper, IdoSell, Magento, Wix…), **płatności** (Przelewy24, PayU, Tpay, BLIK, Stripe, PayPo…),
**dostawę** (InPost, DPD, Furgonetka…), narzędzie zgód, czat, widżety opinii, tagi analityczne, typy schema.org,
`llms.txt`, blokady robotów AI oraz **spis typów stron z mapy witryny** (ile produktów, poradników, stron miast,
porównań, realizacji) i **świeżość treści** (% adresów zaktualizowanych w 90 dni). Samotest: `--selftest`.

## Sklep: jaki wybrać i jak połączyć go ze stroną

Gdy strona coś sprzedaje, strateg podejmuje **decyzję o sprzedaży** zanim napisze brief:

- **`shop-platforms.md` — jaki sklep.** 6 modeli: platforma SaaS (Shopify, Shoper, IdoSell…), open source
  (WooCommerce, PrestaShop), headless (Storefront API, Medusa, Saleor), płatności z linków (Stripe Payment Links/
  Checkout, Przelewy24), merchant of record dla produktów cyfrowych (Paddle, Lemon Squeezy, Polar) i sklep
  własny (opcja 3–4 makera). Drzewo decyzyjne (11 reguł), notatki o platformach pod Polskę/UE, **koszt całkowity
  na 24 miesiące**, ryzyko uzależnienia i wyjście, lista „co musi obsługiwać platforma w Polsce” (BLIK, InPost,
  faktury i **KSeF**, Omnibus, GPSR, dostępność, funkcja odstąpienia) i 12 pytań do właściciela. Ceny i opłaty
  zawsze z aktualnych stron, z datą.
- **`shop-connect-site.md` — jak połączyć.** 7 architektur: **A** sklep jest stroną · **B** sklep na subdomenie ·
  **C** przyciski/koszyk wbudowane w stronę · **D** headless · **E** sklep własny · **F** WordPress + WooCommerce ·
  **G** sklep pod ścieżką `/sklep` przez proxy. Przepisy krok po kroku (DNS, certyfikaty, wspólne zgody i analityka
  między domenami, menu i motyw, konta klientów i SSO, koszyk, webhooki do odświeżania treści), **mapa integracji**
  (produkty, stany, zamówienia, płatności, księgowość i KSeF, wysyłka, poczta, CRM, analityka, zwroty), SEO sklepu
  i strony, prawo przy kasie, **test okablowania jednego zamówienia od końca do końca** (12 kroków) i ścieżki awarii.

W briefie powstaje nowa sekcja **§10b „Sprzedaż i połączenie ze sklepem”**; maker i design dostają z niej
konkretne instrukcje, a security-checker wie, że przed startem trzeba przejść laboratorium logiki sklepu.

## Radar kategorii — jak dochodzi do wniosków

| Krok | Co robi |
|---|---|
| **1. Rozszyfrowanie pomysłu** | teza strony w jednym zdaniu, kategoria po polsku i po angielsku (prowadzą do innych źródeł), kupujący i użytkownik, rynek, model biznesowy, **typ kategorii**: nowa (trzeba pokazać problem i demo), zatłoczona (trzeba pokazać różnicę), usługa lokalna (obszar, cena, dowody), sklep, wysokie zaufanie |
| **2. Mapa słów kluczowych** | cztery kręgi: nazwa kategorii, ból klienta, rozwiązanie, porównania („najlepszy…”, „alternatywa dla…”, „cennik”, „opinie”, miasto). Podpowiedzi Google, „Ludzie pytają też”, Google Trends, fora. Każda fraza ma przypisane miejsce na stronie |
| **3. Liderzy** | 5–10 stron: liderzy rynku (G2, App Store, Trustpilot, Allegro, Mapy Google), **szybko rosnący** (Product Hunt, informacje o inwestycjach), najlepiej zaprojektowane w kategorii (Awwwards, Godly, Land-book). Przy każdej: dlaczego jest na liście |
| **4. Puls — co się teraz dzieje** | newsy z ostatnich 3–6 miesięcy: premiery, zmiany cen i funkcji liderów, prawo (AI Act, EAA, Omnibus, KSeF), zmiany platform (Google AI Mode, BLIK), wpadki konkurencji. Każdy sygnał: źródło, data, status (sprawdzone / rosnące / moda / gaśnie) i decyzja: **wykorzystać / odpowiedzieć na obawę / unikać** |
| **5. Rozbiórka stron konkurencji** | prawdziwe strony liderów (główna, cennik, produkt, rejestracja), na komputerze i telefonie: obietnica w hero, kolejność sekcji, oferta i ceny, dowody, CTA, interakcje, treści, język designu, co robią najlepiej i gdzie są słabi. Do tego macierz funkcji i **opinie 1–3★ o liderach**, czyli najtańsze źródło przewag |
| **6. Wnioski** | **standard kategorii** (to, co ma 60–70% liderów: bez tego strona traci zaufanie), **wyróżniki** najlepszych, **luki**, których nikt nie zajął, **pytania odbiorców** (do FAQ i poradników), konwencje kategorii |

Każde twierdzenie ma źródło i datę. Liczby nie są zmyślane; szacunki są oznaczone.
Bez dostępu do internetu skill to mówi i oznacza wnioski jako „do weryfikacji”.

## Skąd biorą się pomysły: zbiór funkcji i designu

Zanim powstanie tablica, strateg robi **zbiór** (`feature-harvest.md`) w czterech polach:
1. **Sam produkt** (jeśli coś sprzedajesz): jak wybierać, warianty, rozmiary, kompatybilność, certyfikaty, obiekcje z forów i opinii.
2. **Bezpośredni liderzy** z radaru.
3. **Strony pokrewne i zagraniczne**: ten sam produkt w innych krajach, marketplace’y, marki DTC.
4. **Najlepsi z innych branż** do tego samego zadania (kalkulator jak Wise, rezerwacja jak Doctolib, konfigurator jak IKEA,
   subskrypcja jak Huel).
Każdy pomysł ma kolumnę **„Widziane na”** (strona, data, ilu liderów to ma), przechodzi **test przeniesienia** (to samo zadanie,
te same możliwości, uczciwe, utrzymywalne, mierzalne) i trafia na tablicę jako pomysł funkcji **albo wyglądu i ruchu**.

## Tablica pomysłów i kierunki — AI wybiera, Ty możesz zmienić

Po radarze dostajesz jedną wiadomość (w czacie w całości, a do tego opcjonalnie klikalna strona `IDEA-BOARD.html`):

- **W pakiecie:** standard kategorii, który i tak trafi na stronę (możesz coś skreślić),
- **O produkcie** (gdy strona sprzedaje): co kupujący musi wiedzieć i porównać, najczęstsze obiekcje,
- **Pomysły funkcji i treści** (do ~15): z 12 perspektyw (dowód, „wypróbuj przed zakupem”, jasne ceny, szybkość, zaufanie,
  treści i wyszukiwarki AI, społeczność, personalizacja, powroty, „signature moment”, informacje o produkcie, wygląd i ruch).
  Każdy ma **„Widziane na”**, typ (Standard / Fala / Wyróżnik / Odważne), opcję makera, nakład i wpływ,
- **Pomysły wyglądu i ruchu** (6–10), każdy z rodziną stylu, do której należy (to ziarna dla czterech dem),
- **★ wybór AI:** 5–8 pomysłów funkcji, 2–3 wizualne i jeden kierunek, z powodem przy każdym,
- **2–3 kierunki strony**, np. „premium ekspert”, „najszybciej i najprościej”, „lokalny
  bohater”. Przy każdym: kogo wygrywa, kogo traci, co zmienia na stronie i przykład
  z radaru. Jeśli radar pokaże szansę dla samego produktu (nowy segment, inny model
  cen), dostajesz też **kierunki rozwoju produktu**,
- najwyżej 5 pytań, na które radar nie odpowiedział.

**Tryb decyzji.** Domyślnie **AI wybiera**: pokazuje całą tablicę z gwiazdkami i jedzie dalej do briefu (zatrzymuje się tylko, gdy brakuje faktów
biznesowych, gdy chodzi o pieniądze lub ryzyko prawne, albo gdy chcesz najpierw zobaczyć pomysły). Wybór zawsze możesz zmienić:
„TAK 1, 2, 5; NIE 3; MOŻE 6; kierunek B” albo „dalej”. W trybie **„Wybieram sam”** strateg staje i czeka. W briefie każda decyzja ma
**źródło** (AI albo właściciel) i właściciel zawsze nadpisuje AI.

`IDEA-BOARD.html` (z `assets/idea-board.html`): karty pomysłów z „Widziane na”, ★ ustawione z góry, przyciski TAK/MOŻE/NIE, wybór
kierunku i przycisk kopiujący odpowiedź.

## Połączenie z website-makerem

`SITE-BRIEF.md` (wersja 2) zawiera tezę i słowa kluczowe, radar ze źródłami, standard
kategorii, puls, **decyzje ze źródłem i trybem decyzji** (zaakceptowane / później / odrzucone), zaakceptowane pomysły wyglądu jako ziarna dem, wybrany
kierunek, mapę strony, specyfikację kluczowych stron sekcja po sekcji, kierunek
designu z kandydatem na „signature moment” i plan treści z pytań odbiorców.

Maker traktuje decyzje jako wiążące: **odrzuconych pomysłów nie proponuje ponownie**,
a jego „🔥 Propozycje” zawierają tylko nowe rzeczy. Podział pracy jest jasny: strategist
odpowiada za *co i dlaczego*, maker za *jak* i za fundament każdej strony (prawo,
kontakt, podstawy SEO, szybkość, dostępność, bezpieczne ustawienia), design za wygląd
i ruch, security za dowód przed startem. Dlatego brief nie powtarza fundamentu makera.

## Kiedy strateg się NIE uruchamia

Gdy prosisz tylko o **zmianę wyglądu istniejącej strony** („zmień wygląd”, „zrób dema”), strateg nie jest potrzebny: nie ma czego badać.
Skill mówi to w jednym zdaniu i zostawia zadanie `website-design`. Podobnie funkcje na istniejącej stronie to praca `website-makera`.
Cała mapa tras i plików jest w `references/skill-routing.md`.

## Tryb A: audyt rozwoju istniejącej strony

Inwentaryzacja strony, dokładne określenie niszy, radar kategorii z Twoją stroną jako
jedną z kolumn macierzy, wymagania nieodłączne i warunkowe (ponad 25 reguł typu
„pokazujesz promocje → potrzebna najniższa cena z 30 dni”), analiza braków w 11
obszarach, tablica pomysłów z priorytetami ICE i raport „Teraz / Następnie / Później”.

## MCP do researchu

Firecrawl albo Exa (wiele stron konkurencji naraz), Playwright (zrzuty na telefonie
i komputerze), Chrome DevTools (wydajność), DataForSEO, Ahrefs albo Semrush
(prawdziwe dane o wyszukiwaniach), Google Analytics (ruch na Twojej stronie). Głęboki
radar z 10–15 stronami jest z nimi dużo tańszy w tokenach. Skill je proponuje, ale nic
nie instaluje sam.

## Przykładowe polecenia

- „Mam pomysł na aplikację do planowania dnia głosem, przygotuj radar i brief strony”
- „Zrób stronę w stylu https://… dla mojej firmy sprzątającej — co musi na niej być?”
- „Co jest teraz na topie w sklepach z kosmetykami naturalnymi i co dodać do mojego?”
- „Przeanalizuj moją stronę https://… i powiedz, czego brakuje, żeby sprzedawała lepiej”
- „Napisz prompt dla innego AI na stronę szkoły tańca”
- „Co musi być na stronie kliniki weterynaryjnej? Szybka odpowiedź, ze źródłami”
- „Jaki sklep wybrać: sprzedaję 40 rodzajów herbaty, Allegro już mam, faktury w inFakt?”
- „Mam stronę na WordPressie, jak podpiąć sklep, żeby nie tracić SEO i żeby działał BLIK i Paczkomaty?”
- „Strona dla bota tradingowego na Hyperliquid — co trzeba pokazać i czego nie wolno obiecywać?”

## Struktura

```
website-strategist/
├── SKILL.md                         # instrukcje dla AI (po angielsku)
├── assets/idea-board.html           # klikalna tablica pomysłów (wypełnia się obiekt BOARD)
├── scripts/
│   └── site-census.mjs              # stos, platforma sklepu, płatności, typy stron z mapy witryny
└── references/
    ├── trend-radar.md               # radar: teza, słowa kluczowe, liderzy, puls, rozbiórka, wnioski
    ├── feature-harvest.md           # skąd pomysły: produkt, liderzy, strony pokrewne, najlepsi z innych branż; karty, test przeniesienia
    ├── idea-board.md                # 12 perspektyw, karty z „Widziane na”, pomysły wyglądu, kierunki, tryb decyzji i reguły wyboru AI
    ├── skill-routing.md             # kto co robi, trasy, pliki, „AI wybiera”, zastępstwa (wspólny)
    ├── maker-handoff.md             # SITE-BRIEF.md v2 + podział pracy między skillami
    ├── audit-method.md              # inwentaryzacja, ocena, ICE, szablon raportu
    ├── niche-benchmarks.md          # 15 nisz: punkt wyjścia dla radaru
    ├── conditional-requirements.md  # reguły „jeśli X, to musi być Y”
    ├── research-playbook.md         # metoda dla każdego tematu: klasyfikacja, pętla 12 kroków, źródła, pewność
    ├── topic-archetypes.md          # 34 archetypy ponad 15 nisz: wymagania, prawo, pułapki
    ├── shop-platforms.md            # jaki sklep: 6 modeli, drzewo decyzyjne, platformy, TCO, lista PL/UE
    ├── shop-connect-site.md         # jak połączyć stronę ze sklepem: 7 architektur, integracje, test okablowania
    ├── discovery-interview.md       # pytania, których research nie zastąpi (z rundą o sprzedaży)
    ├── trends-2026.md               # trendy bazowe (radar je potwierdza albo zmienia)
    ├── build-prompt-template.md     # szablon promptu dla innego AI
    └── mcp-toolkit.md               # MCP do researchu i analityki
```

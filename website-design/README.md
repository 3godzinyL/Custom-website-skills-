# 🎨 Website Design

Art director i senior frontendowiec w jednym skillu. Robi tak, że strona **wygląda
i porusza się, jakby zaprojektowało ją dobre studio dla Twojej branży**, i wdraża to
tak, że **każda strona, każdy element i każdy ekran** są spójne, na komputerze i na
telefonie.

## Kiedy działa sam, a kiedy z innymi

- **Masz gotową stronę i chcesz tylko zmienić wygląd** („zmień wygląd”, „zrób dema”, „odśwież design”): działa **sam**.
  Strateg nie jest potrzebny (nie ma czego badać), maker też nie (nie ma czego budować). Sam czyta stronę, robi dema,
  podmienia front i sprawdza, czy wszystko, co działało, nadal działa.
- **Nowa strona:** wchodzi po strategu i po wyborze opcji u makera, z `SITE-BRIEF.md` (kierunek, ziarna dem,
  odrzucone wizualne pomysły).
- **Wygląd + nowe funkcje:** najpierw wygląd tutaj, potem funkcje u makera.
- Reguły przekazywania plików i zastępstwa, gdy któregoś skilla nie ma, są w `references/skill-routing.md`
  (identyczna kopia w trzech skillach od stron).

## Główny tryb: cztery dema × trzy zestawy

0. **Przy istniejącej stronie najpierw jedno pytanie:** *pełna droga* (strateg sprawdza tematykę, konkurencję i standard takiej strony, potem
   dema i dodatki) czy *tylko dema* (opisuję, czym jest strona, i robię cztery staranne dema na tym, co jest; każde pokazuje też główny ekran
   funkcjonalny strony). Po wyborze dema drugie pytanie: *sprawdzić konkurencję pod kątem dodatków?* Jeśli nie, finał powstaje wyłącznie z tego, co
   strona ma, z dobrym designem i „lekkim uzupełnieniem” (stany, FAQ, spójne ikony, ramka telefonu ze zrzutem), bez nowych funkcji.

1. **Czyta stronę i jej tematykę:** co sprzedaje, dla kogo, jaki nastrój pasuje, jak wyglądają liderzy kategorii (z briefu
   strategista albo z szybkiego przeglądu), co trzeba zachować. Dla istniejącej strony robi **wejście**
   (`existing-site-intake.md`): poziom dostępu (sam adres, pliki, panel), stos i platforma, inwentarz, lista „czego nie wolno
   zepsuć”. Wynik: krótki plik `EXISTING-SITE-MAP.md`.
2. **Cztery dema HTML**, każde w innej **rodzinie stylu** (osiem do wyboru: redakcyjny, szwajcarski, warsztatowy, ciepły,
   odważny, ciemny produktowy, luksusowy minimal, czysty i uspokajający), na Twoich prawdziwych treściach. Role: **bliskie
   obecnej marce · najlepiej dopasowane do branży · odważniejsze · kontrast**. Każde z własnym charakterem ruchu i jednym
   „signature moment”.
3. **Każde demo ma trzy zestawy** kolorów i fontów (A wierny marce i branży, B sąsiedni odcień i krój, C najodważniejsza
   alternatywa). Razem **dwanaście wyglądów** z jednego systemu komponentów. Zestawy przełączasz w demie, w galerii
   na każdej karcie albo **dla wszystkich naraz**. Każdy zestaw ma sprawdzony kontrast (WCAG AA) i fonty z polskimi
   znakami. Wybierasz więc kierunek **i** zestaw: „demo 2, zestaw C”.
4. **Przy istniejącej stronie dema są podglądem kierunku:** w każdym demie i w galerii stoi **„Podgląd kierunku — to nie jest
   ostateczny projekt”**. Są dopracowane, ale uczciwie opisane: po wyborze cały front jest przebudowywany, a wszystko, co
   działało, ma działać dalej.
5. **Przegląd detali przed pokazaniem** (40 punktów), skan AI slopu i `demo-kit check` (kontrast każdego zestawu, fonty,
   brak niewypełnionych miejsc, ruch ograniczony na życzenie, fokus).
6. **Galeria:** dema obok siebie, przełącznik Komputer/Telefon, zestawy A/B/C, przycisk „Wybieram” i gotowa odpowiedź do
   wklejenia.
7. Wybierasz, łączysz („kolory z 2A, typografia z 3, ruch z 1”) albo mówisz **„AI wybiera”**: wtedy skill wybiera demo i zestaw
   według jawnych reguł (dopasowanie do branży, odróżnienie od liderów, czytelność dla odbiorców, możliwości platformy,
   kolory marki), podaje powód w trzech zdaniach i jedzie dalej. Zmiana zestawu po wyborze to podmiana tokenów, nie przebudowa.
8. **Podmienia cały front:** tokeny → style bazowe → komponenty → sekcje → każda strona i każdy stan → warstwa ruchu →
   sprzątanie. **Wynik jest lepszy niż demo** (ma wszystkie stany, prawdziwe zdjęcia, dopracowane detale) i **nic nie traci**:
   lista parytetu (adresy URL, formularze, menu, skrypty, analityka, SEO, płatności) musi być zielona.
9. **Weryfikuje wynik:** audyt spójności (cel: zero wartości poza tokenami), 8 szerokości ekranu, klawiatura, zoom 200%,
   wyłączone animacje, wydajność, zrzuty przed i po.

## Wiedza o designie w środku

- **`design-principles-2026.md` — zasady dobrego, nowoczesnego designu** z liczbami: dziesięć najważniejszych reguł, pierwszy
  ekran i hierarchia, typografia (skala, interlinia, tracking, miara, dobór krojów, polskie znaki), kolor (role, 60/30/10,
  kontrast, ciemny motyw), odstępy i siatka, zdjęcia i ikony, komponenty (przyciski, formularze, nawigacja), copy i mikrotekst,
  architektura strony i konwersja, nowoczesny CSS, wydajność, **testy smaku** (mrużenie oczu, skala szarości, podmiana logo,
  pięć sekund) i tabela objawów z przyczynami.
- **`style-playbooks.md` — osiem rodzin stylu:** esencja, charakterystyczne zagrania, system typograficzny, logika kolorów,
  układ, zdjęcia, komponenty, ruch i pomysły na signature moment, pułapki, a do tego **strony do nauki** (Aesop, Vercel,
  Linear, Stripe, Graza, Liquid Death, Doctolib, GOV.UK i inne) z zaznaczeniem, co brać (zasadę, nie wygląd). Tabela
  „jak wybrać cztery” dla każdego typu strony.
- **`site-patterns.md` — wzorce wyciągnięte z najlepszych stron:** wzorce hero (produkt + obietnica, kalkulator w hero, przed/po,
  karta rezerwacji…), nawigacja, cennik, strona produktu, dowody, proces, moduły konwersji, FAQ, stopka, **plany stron według
  typu** (kolejność sekcji) i czterokrokowe tłumaczenie wzorca na małą firmę.
- **`demo-sets.md` — zestawy:** jak działają trzy zestawy, reguły ich budowania dla prawdziwej marki i **biblioteka 24 sprawdzonych
  zestawów** z kontrastami.
- Zasady najlepszych frontendowców (Refactoring UI, Josh Comeau, Emil Kowalski, Rauno Freiberg, Every Layout, Utopia, Defensive
  CSS, Adam Argyle, Jen Simmons, Sara Soueidan, Lea Verou, Steve Krug) w `frontend-masters.md`.

## Ikony, płatności i prezentacja produktu

- **`icons-guide.md`:** kiedy ikony pomagają, a kiedy to slop (ikona w kolorowym kwadracie nad każdą kartą, emoji, ikony „dla ozdoby”), jak wybrać
  **jeden zestaw** do rodziny stylu, biblioteki z licencjami (Lucide, Phosphor, Tabler, Heroicons, Iconoir, Radix, Material Symbols, Simple Icons,
  Iconify), znaki marek i płatności z oficjalnych kitów, rozmiar, grubość kreski, kolor, kontrast, dostępność, sprite SVG, własny zestaw ikon.
- **`scripts/icon-kit.mjs`:** `fetch` buduje sprite z wybranych ikon (przez Iconify), `info` pokazuje licencję zestawu, `check` znajduje pomieszane
  biblioteki, emoji jako ikony, chaos grubości kresek i rozmiarów oraz inline SVG bez `aria-hidden`.
- **`payment-ux.md`:** które metody pokazać i w jakiej kolejności w Polsce (BLIK pierwszy), logotypy i przyciski portfeli, przekierowanie czy pola
  wbudowane, **pole kodu BLIK** i jego stany, ekrany oczekiwania, sukcesu, błędu i wygaśnięcia, zaufanie przy płatności, mobile, subskrypcje, QA.
- **`showcase-recipes.md`:** ramka telefonu, przeglądarki i para telefonów w samym CSS, **przewijany zrzut ekranu w telefonie**, zasady uczciwości
  (prawdziwy zrzut, bez fałszywych dashboardów).

## Ruch jak u najlepszych frontendowców

`motion-system.md`: charakter ruchu w trzech słowach → czasy, odległości, krzywe; trzy warstwy (signature moment, odsłanianie
sekcji, mikroreakcje); nowoczesny CSS z kodem (`@starting-style`, animacje sterowane przewijaniem, View Transitions, `clip-path`,
rysowanie SVG, marquee z pauzą), JavaScript, który się opłaca (FLIP, dostępne dzielenie nagłówka, pauza tego, czego nie widać),
bank pomysłów dla 10 typów stron, bramki wydajności i dostępności.

## Pozostałe tryby

| Tryb | Co robi |
|---|---|
| **Kierunek dla nowej strony** | to samo z demami („Demo koncepcji”), na podstawie opisu albo `SITE-BRIEF.md`. Wynik trafia do website-makera |
| **Ocena** | ocena w 10 kryteriach, skan AI slopu, przegląd detali, audyt spójności i poprawki z konkretnymi wartościami |

## Sklepy i aplikacje

- **`shop-ux.md` — sklep:** lista i wyszukiwarka, **strona produktu**, koszyk, kasa (BLIK, Paczkomaty, zgody), strony awarii płatności,
  e-maile transakcyjne, **wzorce ciemne, których się nie robi**, ograniczenia platform i lista kontrolna QA.
- **`app-ui.md` — aplikacja:** nawigacja, tabele, formularze i zapis, **wszystkie stany**, cofnij zamiast potwierdzeń, onboarding,
  ustawienia, skróty, **ciemny motyw od zera**, dostępność, i18n, desktop i interfejs świadomy bezpieczeństwa.

## Istniejąca strona na różnych platformach

`existing-site-intake.md` ma **adaptery platform**: statyczny HTML, frameworki, Tailwind, WordPress (motyw blokowy, klasyczny,
page buildery), WooCommerce, Shopify, PrestaShop, Shoper/IdoSell/Sky-Shop, Webflow/Framer, Wix/Squarespace: jak ten sam
projekt ląduje na każdej z nich i na co uważać. Jeśli platforma blokuje kierunek, skill mówi to **przed** demami.

## Narzędzia w zestawie

| Plik | Co robi |
|---|---|
| `scripts/demo-kit.mjs` | `list`, `sets` (kontrast całej biblioteki, `--fonts` sprawdza online obecność `latin-ext`), `contrast`, `css`, `build` (starter dema z trzema zestawami, przełącznikiem, etykietą podglądu), `check` (blokery i uwagi dla dem), `gallery` (strona porównania); samotest |
| `scripts/consistency-audit.mjs` | kolory na sztywno, prawie identyczne odcienie, fonty poza tokenami, rozmiary i odstępy spoza skali, rozrzut promieni, cieni, z-indexów, `!important`, style inline, **kontrast par tokenów (WCAG)** |
| `assets/demo-template.html` | szablon dema: tokeny, trzy zestawy, przełącznik, etykieta podglądu, sekcje, pasek „System”; podstawa wszystkich ośmiu rodzin |
| `assets/demo-sets.json` | biblioteka: 8 rodzin × 3 zestawy |
| `assets/demo-gallery.html` | galeria: cztery dema, zestawy na kartach i dla wszystkich, „Wybieram”, kopiowanie odpowiedzi |

## Przykładowe polecenia

- „Nie podoba mi się wygląd mojej strony w `C:\projekty\strona`, zrób dema” (działa sam, bez strategisty i makera)
- „Zrób 4 dema wyglądu dla sklepu z kawą i pokaż je obok siebie”
- „Wybieram demo 2, zestaw C. Podmień cały front”
- „Wybierz za mnie, ale uzasadnij” (AI wybiera demo i zestaw)
- „Dodaj animacje, ale żeby było jak u Linear, a nie jak z szablonu”
- „Strona wygląda jak z AI, oceń design i powiedz, co zmienić”
- „Zaprojektuj stronę produktu, koszyk i kasę dla sklepu z herbatą (BLIK, Paczkomaty)”
- „Zrób system interfejsu dla panelu aplikacji: tabele, filtry, stany puste, ciemny motyw”

## Struktura

```
website-design/
├── SKILL.md
├── references/
│   ├── skill-routing.md            # kto co robi, trasy, pliki przekazywane, „AI wybiera”, zastępstwa (wspólny)
│   ├── existing-site-intake.md     # wejście na istniejącą stronę, adaptery platform (wspólny z makerem)
│   ├── demo-workflow.md            # cztery dema × trzy zestawy: budowa, kontrola, galeria, wybór, wykończenie
│   ├── style-playbooks.md          # osiem rodzin stylu + jak wybrać cztery
│   ├── demo-sets.md                # trzy zestawy, reguły, biblioteka 24 zestawów
│   ├── design-principles-2026.md   # zasady dobrego, nowoczesnego designu + testy smaku
│   ├── site-patterns.md            # wzorce z najlepszych stron, plany stron
│   ├── icons-guide.md              # ikony: źródła, licencje, kiedy użyć, jak nie wyglądać jak AI
│   ├── showcase-recipes.md         # ramki telefonu i przeglądarki, przewijany zrzut
│   ├── payment-ux.md               # metody płatności, BLIK, przekierowania, ekrany wyniku
│   ├── frontend-masters.md         # zasady najlepszych frontendowców i specjalistów od ruchu
│   ├── motion-system.md            # język ruchu, signature moment, nowoczesny CSS/JS z kodem, bramki
│   ├── craft-pass.md               # 40-punktowy przegląd detali
│   ├── responsive-system.md        # płynne skale, prymitywy layoutu, mobile/desktop, testy
│   ├── site-type-design.md         # co podkreślać w designie każdego typu strony
│   ├── shop-ux.md                  # lista, produkt, koszyk, kasa, zaufanie, e-maile, wzorce ciemne
│   ├── app-ui.md                   # nawigacja, tabele, formularze, stany, ustawienia, ciemny motyw
│   ├── migration-playbook.md       # podmiana całego frontu krok po kroku + lista parytetu
│   ├── directions.md               # 11 kierunków stylu (zmapowane na osiem rodzin)
│   ├── critique.md                 # ocena + skan AI slopu
│   ├── motion-recipes.md           # podstawowe animacje
│   ├── inspiration.md              # styliści, studia, galerie, sklepy
│   ├── design-tokens-contract.md   # wspólne tokeny i zestawy z website-maker
│   └── mcp-toolkit.md              # MCP do pracy nad designem
├── assets/
│   ├── demo-template.html
│   ├── demo-sets.json
│   └── demo-gallery.html
└── scripts/
    ├── demo-kit.mjs
    ├── icon-kit.mjs
    └── consistency-audit.mjs
```

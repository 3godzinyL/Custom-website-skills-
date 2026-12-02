# 💳 Payments Advisor

Doradca od sprzedaży i płatności dla stron, sklepów i aplikacji (z polskim i unijnym punktem widzenia). Dla każdego produktu
ustala, **jak go najlepiej sprzedawać i jak przyjmować pieniądze**: link do płatności, gotowy sklep, własna kasa z bramką,
marketplace, platforma „merchant of record” albo platforma wsparcia twórców. Zawsze podaje drugą opcję i moment, w którym warto
ją zmienić.

## Co umie

- **Analiza produktu:** dziesięć pytań (co, ile, dla kogo, jaka dostawa, **status sprzedającego**, wolumen, narzędzia, zespół,
  ograniczenia) → klasa sprzedaży S1–S8 → macierz tras R1–R9.
- **Sprzedaż bez firmy** (`no-company.md`, stan na 2.12.2026): działalność nierejestrowana (limit **10 813,50 zł na kwartał**,
  warunek 60 miesięcy, 7 dni na CEIDG po przekroczeniu), **kto przyjmie płatności**: Shoper Płatności × Autopay (przelewy i BLIK,
  bez kart, fotoweryfikacja), Tpay nie, Stripe w Polsce raczej nie, platformy MoR do sprawdzenia, platformy wsparcia (Patronite,
  BuyCoffee.to, Zrzutka, Tipply, Suppi). **HotPay** jest oznaczony jako niezweryfikowany: skill każe zapytać o zasady i API na
  piśmie, zanim cokolwiek obieca. Shopee zamknęło działalność w Polsce w styczniu 2023.
- **Metody płatności i operatorzy** (`payment-methods-pl.md`): BLIK, przelewy, karty, Apple/Google Pay, raty; Przelewy24, Tpay,
  PayU, Autopay, Paynow, Stripe; jak wybrać, orientacyjne koszty (z datą i zastrzeżeniem), style integracji.
- **Gotowce** (`platforms-ready-made.md`): Shoper, IdoSell, Shopify, WooCommerce, PrestaShop, kreatory, linki i przyciski,
  platformy dla produktów cyfrowych, marketplace’y, jak połączyć sklep ze stroną, jak wyjść bez zakładnika.
- **Jak robić bramki dobrze** (`integration-recipes.md`): osiem zasad, przepływ, przykład Stripe, weryfikacja powiadomień,
  ściąga per operator (gdzie czytać dokumentację), BLIK, subskrypcje, test okablowania, lista przed startem.
- **Mapa prawa i podatków** (`legal-tax-quick.md`): co sprawdzić według statusu sprzedającego, prawa konsumenta, faktury i KSeF,
  towary cyfrowe, dane i cookies. To lista kontrolna, nie porada prawna.
- **Aplikacje** (`app-monetization.md`): modele, rozliczanie w sklepach z aplikacjami, SaaS, desktop i boty, uprawnienia
  zapisywane tylko po zweryfikowanym zdarzeniu.
- **`scripts/webhook-sim.mjs`:** wysyła do lokalnego odbiornika poprawne, źle podpisane, zmodyfikowane i powtórzone powiadomienie
  i sprawdza, czy odbiornik odrzuca fałszerstwa i nie wykonuje skutku dwa razy (`--demo`, `--selftest`).

## Współpraca

| Z kim | Jak |
|---|---|
| website-strategist, app-strategist | wołają go w kroku „sprzedaż i płatności”; jego blok „Decyzja o sprzedaży i płatnościach” trafia do briefu |
| website-maker | buduje według `integration-recipes.md` (identyczna kopia u makera) i testuje `webhook-sim.mjs` |
| website-design | pokazuje metody i przepływ według własnego `payment-ux.md` |
| website-security-checker | laboratorium logiki sprawdza ceny, kupony i wyścigi w gotowej kasie |

## Zasady

Uprawnienia sprzedającego przed funkcjami. Serwer jest źródłem prawdy dla cen i zamówień. Płatność potwierdza tylko
zweryfikowane powiadomienie serwer–serwer, obsłużone idempotentnie. Fakty mają datę, źródło i ocenę wiarygodności; stawki to
orientacja, nie obietnica.

## Przykładowe polecenia

- „Chcę sprzedawać e-booka, nie mam firmy. Jak przyjąć płatności?”
- „Sklep z 40 rodzajami herbaty: Shoper czy własna kasa?”
- „Podepnij BLIK i Przelewy24 do mojej strony zamówień” (maker + doradca)
- „Czy HotPay nadaje się dla osoby bez działalności?” (odpowie, co jest niepotwierdzone i o co zapytać)
- „Jak rozliczać subskrypcje w aplikacji mobilnej?”

## Struktura

```
payments-advisor/
├── SKILL.md
├── references/
│   ├── skill-routing.md          # trasy między skillami, PROJECT-STATE.md (wspólny)
│   ├── decision-guide.md         # analiza produktu, klasy, trasy, blok rekomendacji
│   ├── no-company.md             # sprzedaż bez firmy
│   ├── payment-methods-pl.md     # metody, operatorzy, koszty
│   ├── platforms-ready-made.md   # gotowe platformy, linki, marketplace’y
│   ├── integration-recipes.md    # budowa bramek (wspólny z makerem)
│   ├── legal-tax-quick.md        # mapa prawa i podatków
│   └── app-monetization.md       # aplikacje: modele, sklepy, licencje
└── scripts/webhook-sim.mjs
```

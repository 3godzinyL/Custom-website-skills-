# 🚦 Website Start

Dyspozytor całego zestawu. Nie szuka, nie projektuje i nie buduje. Czyta Twoje polecenie **raz**, rozpoznaje, czego dotyczy,
**zapisuje to w krótkim pliku `PROJECT-STATE.md`**, wybiera trasę i uruchamia właściwy skill. Dzięki temu pozostałe skille nie
wyciągają od nowa tego, co już wiadomo, a całość zużywa mało tokenów.

## Co rozpoznaje

- **Rodzaj:** nowa strona · istniejąca strona · sklep · aplikacja · pytanie.
- **Czego dotyczy:** wygląd · funkcje · treści · sprzedaż i płatności · audyt rozwoju · bezpieczeństwo.
- **Temat, odbiorca, rynek**, czy coś sprzedajesz i **jaki masz status** (bez firmy, nierejestrowa, JDG, spółka), jaki dostęp do
  istniejącej strony, tryb decyzji („AI wybiera” albo „wybieram sam”) i potrzebną głębokość.
- Zadaje **najwyżej jedno pytanie**, i tylko gdy odpowiedź zmienia trasę: nowa czy istniejąca strona, pełna droga czy same dema,
  co sprzedajesz i jaki masz status.

## Trasy (skrót)

| Co chcesz | Trasa |
|---|---|
| nowa strona z pomysłu | strateg → maker → design → budowa → security |
| istniejąca strona, **tylko wygląd** | design; pytanie: **pełna droga** (strateg sprawdza tematykę i konkurencję) czy **tylko dema** |
| wygląd + funkcje | najpierw design, potem maker |
| funkcje, podstrony, poprawki | maker w trybie istniejącej strony |
| „czego brakuje?” | audyt rozwoju stratega |
| sprzedaż, płatności, „bez firmy” | payments-advisor |
| aplikacja | app-strategist |

## `PROJECT-STATE.md`

Plik do 60 linii: zadanie Twoimi słowami, rozpoznanie, trasa i głębokość, tryb decyzji, decyzje ze źródłem (AI albo Ty), stan
prac i jedna linia „Następny krok”. Każdy skill czyta go na początku i aktualizuje na końcu etapu. Jeśli go brakuje, skill robi
rozpoznanie sam (nie potrzebuje do tego dyspozytora).

## Oszczędność tokenów

Kolejność czytania: `PROJECT-STATE.md` → własny `SKILL.md` → tylko pliki, które wskazuje bieżący krok. Skille nie otwierają cudzych
plików, przekazują sobie streszczenia, a mechaniczną robotę zlecają skryptom (`demo-kit`, `icon-kit`, `webhook-sim`, `check-pack`).
Zasady są w `skill-routing.md` §10.

## Struktura

```
website-start/
├── SKILL.md
└── references/skill-routing.md   # wspólny z pozostałymi skillami
```

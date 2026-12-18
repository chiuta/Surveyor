# Surveyor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna. **Offline:** nie — sprawdzanie linków wymaga internetu i łączy się z hostami z poziomu przeglądarki (zob. „Prywatność i sieć”); interfejs, eksporty i skrypt towarzyszący działają bez żadnego naszego serwera.

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Narzędzie do sprawdzania linków w witrynach internetowych, w jednym pliku HTML. Interfejs ma **8 języków** (RO, EN, FR, IT, ES, PT, DE, HU); dokumentacja (ten plik) jest po angielsku.

**Na żywo:** https://chiuta.github.io/Surveyor/

![Zrzut ekranu (działa na lokalnej witrynie testowej)](screenshot.en.png)

## Czym jest

Surveyor pobiera stronę startową, odczytuje linki `<a href>` (oraz opcjonalnie obrazy `<img src>`), przeszukuje strony z tego samego źródła i sprawdza, czy każdy adres odpowiada. Wyniki można filtrować, skopiować jako raport tekstowy lub wyeksportować do CSV. Nie ma serwera, analityki ani plików cookie i niczego nie zapisuje między wizytami.

**Ważne:** to nie jest narzędzie „wyłącznie lokalne”. Aby sprawdzić link, przeglądarka wysyła żądanie pod ten link, także do zewnętrznych witryn (zob. „Prywatność i sieć”).

## Funkcje

Zweryfikowane w kodzie i w przeglądarce bez interfejsu graficznego (Chromium/Playwright) na lokalnej witrynie testowej:

- Dwa tryby: **Zbadaj działający URL** (pobiera stronę startową i strony z tego samego źródła) oraz **Wklej HTML strony** (odczytuje linki z wklejonego HTML, z opcjonalnym bazowym URL dla linków względnych; uwzględnia `<base href>`).
- Ustawienia: maksymalna liczba stron (1–200, domyślnie 25), głębokość (1–10, domyślnie 3), sprawdzanie obrazów. Przeszukiwane są tylko strony z tego samego źródła; linki zewnętrzne są jedynie sprawdzane, nigdy przeszukiwane.
- Cztery stany: **Przejezdny**, **Wyblakły**, **Niepewny**, **Pominięty** (zob. „Ograniczenia”). Filtry według stanu, lista stron zawierających każdy link.
- Żądania z limitem czasu (9 s dla sprawdzeń, 15 s dla strony); przy 400/403/405/501 na `HEAD` ponawia próbę z `GET`.
- Przycisk **Zatrzymaj**: przerywa wszystkie trwające żądania; wszystko, co nie zostało sprawdzone, pojawia się jako „pominięte / zatrzymane”.
- Limity: najwyżej 4 równoległe sprawdzenia, z 250 ms przerwy między seriami; najwyżej 3000 różnych adresów na uruchomienie; wyświetlanych jest pierwszych 500 wierszy (CSV zawiera wszystko).
- **Kopiuj raport** (tekst) i **Eksportuj CSV**. W CSV komórki zaczynające się od `=`, `+`, `-`, `@`, TAB lub CR są poprzedzane apostrofem (zapobiega to wykonaniu formuł w Excelu/Calcu); plik ma UTF-8 BOM.
- Linki `javascript:`, `data:`, `mailto:` itp. pojawiają się jako tekst, a nie jako klikalne linki.
- Kotwice w obrębie strony (`#section`) są sprawdzane lokalnie względem atrybutów `id`/`name` w odczytanym lub wklejonym HTML — to jedyny rodzaj „uszkodzonego linku”, który można wiarygodnie wykryć także w trybie Wklej / `file://`.
- Jasny motyw na żądanie (ustawienie systemowe) i styl do druku.
- Dostępność: karty z obsługą strzałek/Home/End, `aria-selected`, pasek postępu z `role="progressbar"`, widoczny fokus.
- **Mapa witryny (2.0.0):** po zbadaniu interaktywny graf linków wewnętrznych pokazuje głębokość kliknięć od strony startowej; można porównać dwa skany (poprzednie uruchomienie lub skan zapisany jako JSON): strony i linki, które się pojawiły lub zniknęły, zmienione stany. Nic nie jest przechowywane między wizytami, chyba że zapiszesz plik.
- **Strony osierocone, hreflang, tekst linków, Sitemap XML:** opcjonalnie odczytuje `sitemap.xml` (jedno dodatkowe żądanie, domyślnie wyłączone), aby znaleźć strony, do których nic nie prowadzi; sprawdza hreflang (kod, odwołanie do samej siebie, link zwrotny) oraz pusty lub ogólnikowy tekst linków; eksportuje Sitemap XML z odczytanych stron (bez zmyślonych danych).

## Instrukcja użytkownika

1. Otwórz stronę (lub lokalnie `index.html`).
2. **Zbadaj działający URL**: wpisz adres `http(s)://…` swojej witryny i naciśnij **Start survey**. Najbardziej niezawodnie działa, gdy Surveyor jest serwowany z **tego samego źródła** co sprawdzana witryna; w przeciwnym razie witryna musi wysyłać nagłówki CORS (`Access-Control-Allow-Origin`), także w odpowiedziach z błędem. Jeśli nie można odczytać strony startowej, zobaczysz komunikat.
3. **Wklej HTML strony**: wklej kod źródłowy strony (View Source), opcjonalnie uzupełnij bazowy URL i naciśnij **Check these links**.
4. Obserwuj postęp; **Zatrzymaj** przerywa uruchomienie.
5. Filtruj według stanu i otwórz „Referenced on N pages”, aby zobaczyć, gdzie należy poprawić link.
6. **Kopiuj raport** kopiuje podsumowanie „wyblakłych” linków; **Eksportuj CSV** pobiera wszystkie wyniki.

## Program towarzyszący dla linków zewnętrznych (2.1.0)

Przeglądarka nie może odczytać stanu linków zewnętrznych (CORS), dlatego Surveyor oznacza je jako **Niepewne**. Przycisk **Export external links (.txt)** zapisuje te adresy po jednym w wierszu; opcjonalny skrypt [`companion/surveyor-companion.mjs`](companion/surveyor-companion.mjs) (Node 18+, **bez zależności**, bez telemetrii, MIT) sprawdza je następnie z twojego komputera, gdzie CORS nie obowiązuje:

```
node companion/surveyor-companion.mjs surveyor-external-links-2026-10-27.txt --only-problems
node companion/surveyor-companion.mjs surveyor-report.csv --format json --out result.json   # it also reads Surveyor's CSV
```

Zgłasza `ok`, `moved` (stałe przekierowanie), `uncertain` (401/403/429: często blokowanie botów, sprawdź ręcznie) i `broken` (404/410/5xx/DNS/przekroczenie czasu), uczciwie przedstawia się w User-Agent, robi przerwy między żądaniami do tego samego hosta i nie czyta `robots.txt`: używaj go tylko dla własnych witryn lub za zgodą właściciela. **Status: eksperymentalny; testowany tylko na lokalnych serwerach testowych, nie na prawdziwych witrynach osób trzecich.** To nie jest [Trade-Free-Link-Guardian](https://github.com/chiuta/Trade-Free-Link-Guardian): tamto jest wtyczką WordPressa, która według harmonogramu monitoruje linki twojej witryny na WordPressie; Surveyor sprawdza dowolną witrynę na żądanie, a program towarzyszący jedynie uzupełnia linki zewnętrzne.

Języki interfejsu: rumuński jest pełnym językiem do wyboru (i domyślnym, gdy przeglądarka zgłasza `ro`). Tekst **Kopiuj raport** (tytuł, liczby, uwagi) jest przetłumaczony na wszystkie 8 języków interfejsu (2.2.0; tłumaczenie maszynowe dla FR/IT/ES/PT/DE/HU, niezweryfikowane przez native speakerów). Nazwy kolumn CSV pozostają celowo po angielsku (format maszynowy).

## Prywatność i sieć

- **Przechowywanie:** brak. Nie używa `localStorage`, `sessionStorage`, IndexedDB ani plików cookie.
- **Zewnętrzne hosty ładowane przez stronę:** brak (bez CDN, czcionek ani zewnętrznych skryptów). CSP w `<meta>` dopuszcza skrypt tylko według skrótu (hash) oraz połączenia `http(s)`.
- **Co wysyła:** dla każdego sprawdzanego adresu przeglądarka wysyła żądanie `HEAD` (czasem `GET`) do hosta tego adresu. Dotyczy to także **witryn zewnętrznych**: widzą one twój adres IP i zwykłe nagłówki przeglądarki (User-Agent). Żądania są wysyłane z `referrerPolicy: no-referrer` (bez nagłówka Referer) i, do stron trzecich, bez plików cookie. Żądania do sprawdzanej witryny mogą zawierać nagłówek `Origin` ze źródłem strony, na której hostowany jest Surveyor. W trybie „działający URL” przeszukiwane strony są pobierane w całości.
- **Czego NIE robi:** żadnych połączeń z autorem ani z serwerem aplikacji; raporty (Kopiuj/CSV) pozostają w twojej przeglądarce, dopóki sam ich nie zapiszesz lub nie wkleisz.
- **HTML otrzymany od stron trzecich:** pobrane lub wklejone strony są parsowane za pomocą `DOMParser` (dokument nieaktywny: żadne skrypty nie są wykonywane, żadne podzasoby nie są ładowane). Adresy wyświetlane w wynikach są escapowane, a linkami stają się tylko te z `http(s)` (`rel="noopener noreferrer"`).

### Etyka i uprzejmość

Sprawdzaj tylko własne witryny lub takie, na które masz pozwolenie. Surveyor **nie czyta `robots.txt`** i nie ogranicza żądań na host poza 4 równoległymi z przerwami; nie jest przeznaczony do przeszukiwania witryn osób trzecich. Zatrzymaj uruchomienie, jeśli serwer zwalnia. Przestrzegaj warunków witryn, które sprawdzasz.

## Ograniczenia i ostrzeżenia

- **Linków zewnętrznych nie da się potwierdzić.** Przeglądarka ukrywa status HTTP odpowiedzi z innego źródła (CORS): link zewnętrzny, który odpowiada, nawet z błędem 404, pojawia się jako **Niepewny**. Surveyor znajduje tylko nieosiągalne hosty (DNS, odmowa połączenia, przekroczenie czasu), a nie martwe strony w obcych witrynach. Można ulec pokusie, by czytać „Przejezdny” = dobrze; dla linków zewnętrznych ten stan nigdy się nie pojawia.
- **„Wyblakły” przy linkach zewnętrznych może być fałszywym alarmem:** rozszerzenia/blokery reklam, VPN, zapora sieciowa, mieszana zawartość (sprawdzanie witryny `http://` ze strony `https://`) wyglądają tak samo jak „nieosiągalny”. Sprawdź ponownie przed modyfikacją stron.
- Jeśli odczyt przez CORS jest zablokowany dla linku do „wewnętrznego” źródła, wynik spada do „Niepewny” (nie „Wyblakły”), gdy host odpowiada.
- Czyta tylko statyczny HTML: linki generowane przez JavaScript (SPA), `srcset`, `<link>`, skrypty, style CSS, ramki iframe i atrybuty `data-src` nie są widoczne. `www.example.com` i `example.com` to różne źródła (to drugie traktowane jest jako zewnętrzne).
- Strony większe niż 5 MB (według `Content-Length`) nie są przeszukiwane; limity: 200 stron, 3000 adresów.
- Wyniki są migawką; witryna odpowiadająca wolno lub z ograniczeniem szybkości może dać „przekroczenie czasu”.
- Projekt osobisty, oferowany „tak jak jest”, bez gwarancji.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce. Strona uruchamia się bez internetu, ale sprawdzanie linków wymaga sieci. Z `file://` tryb „działający URL” działa tylko z witrynami, które zezwalają na CORS.

## Licencja

MIT — zob. plik `LICENSE`. Zadeklarowana w nagłówku pliku `index.html` oraz w stopce strony.

## Historia / Dziennik zmian

### 2.1.0 — 2026-10-27
- Przycisk „Export external links”, `companion/surveyor-companion.mjs`, wiersze statusu/offline, `CHANGELOG.md`. Wcześniej: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.2 — 2026-10-22
- Urządzenia mobilne: brak tekstu poniżej 12 px i cele dotykowe co najmniej 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Poprawki tłumaczeń: tytuł strony i metatagi podążają teraz za językiem interfejsu; usunięto pozostałe teksty w niewłaściwym języku.

- 1.1.0 — 2026-10-14: Kopia zapasowa i etykietowanie danych (fff-kit).

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (pierwsza numerowana wersja).

Runda 7:
- **Naprawiono licznik „Pages surveyed”:** liczył każde żądanie strony (w tym 404, przekierowania i aliasy takie jak `/b` → `/b/`); teraz liczy tylko strony faktycznie odczytane, raz na końcowy URL (na witrynie testowej z 3 stronami, 1 uszkodzonym linkiem i 2 przekierowaniami pokazywał 6; teraz 3). Limit „max pages” pozostaje przy liczbie żądań.
- **Uwaga wyjaśniająca, gdy wyniki są „nieczytelne”:** jeśli Surveyor jest otwarty z `file://` (lub linki z tego samego źródła nie mogą być odczytane z powodu CORS), pod podsumowaniem pojawia się uwaga, że te linki są „Niepewne”, a nie uszkodzone, oraz jak uzyskać rzeczywiste stany (serwując go ze sprawdzanej witryny / `http://localhost`).
- **Widoczne przekierowania:** linki odpowiadające po przekierowaniu pokazują „HTTP 200 · redirects to …” (także w CSV / Kopiuj raport).
- Skrót skryptu w CSP został przeliczony. axe-core: 0 naruszeń przy 1280 i 360 px.
- **Sprawdzane kotwice w obrębie strony:** linki `#section` są porównywane z atrybutami `id`/`name` w odczytanej stronie (tryby Wklej i na żywo); brakująca kotwica pojawia się jako „Wyblakły”, typ „anchor”. `#` i `#top` są zawsze poprawne; w trybie na żywo sprawdzany jest także `other-page#part`, jeśli ta strona została odczytana. Kotwice generowane przez JavaScript nie są widoczne. Linki `#…` bez bazowego URL nie pojawiają się już jako „unparseable”.
- Automatyczny jasny motyw (`prefers-color-scheme: light`; ciemny pozostaje domyślny) i styl do druku (drukowana jest tylko lista wyników).
- Skrót skryptu w CSP został przeliczony. axe-core: 0 naruszeń przy 1280 i 360 px, w obu motywach.

Runda 5:
- Linki zawierające tylko fragment (`#top`, `page#section` do tej samej strony) nie są już liczone jako trasy (a w rundzie 6 są sprawdzane jako kotwice); warianty tego samego URL z innym fragmentem są scalane w jedną trasę.
- Linki z tego samego źródła co sprawdzana witryna, których odpowiedzi nie można odczytać z bieżącej strony (tryb Wklej lub `file://`, bez CORS), pojawiają się teraz jako „Niepewny — ta sama witryna, status nieczytelny z tej strony (CORS/file://)”, a nie jako „cross-origin”. Ograniczenie pozostaje: błędu 404 nie można wykryć bez CORS lub bez serwowania Surveyora z tego samego źródła.
- Skrót skryptu w CSP został przeliczony. axe-core: 0 naruszeń przy 1280 i 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

# Surveyor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná. **Offline:** nie — kontrola odkazov vyžaduje internet a na hostiteľov sa pripája z vášho prehliadača (pozri „Súkromie a sieť“); rozhranie, exporty a pomocný skript fungujú bez akéhokoľvek nášho servera.

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kontrola odkazov pre webové stránky v jedinom súbore HTML. Rozhranie má **8 jazykov** (RO, EN, FR, IT, ES, PT, DE, HU); dokumentácia (tento súbor) je v angličtine.

**Naživo:** https://chiuta.github.io/Surveyor/

![Snímka obrazovky (beh na lokálnej testovacej stránke)](screenshot.en.png)

## Čo to je

Surveyor vezme štartovaciu stránku, prečíta odkazy `<a href>` (a voliteľne obrázky `<img src>`), prechádza stránky s rovnakým pôvodom (same-origin) a kontroluje, či každá adresa odpovedá. Výsledky možno filtrovať, kopírovať ako textovú správu alebo exportovať do CSV. Nemá server, analytiku ani cookies a medzi návštevami nič neukladá.

**Dôležité:** nie je to nástroj „iba lokálny“. Na kontrolu odkazu váš prehliadač odošle požiadavku na tento odkaz, vrátane externých stránok (pozri „Súkromie a sieť“).

## Funkcie

Overené v kóde a v bezhlavom prehliadači (Chromium/Playwright) na lokálnej testovacej stránke:

- Dva režimy: **Survey a live URL** (stiahne štartovaciu stránku a stránky s rovnakým pôvodom) a **Paste page HTML** (číta odkazy z vloženého HTML, s voliteľnou základnou URL pre relatívne odkazy; rešpektuje `<base href>`).
- Nastavenia: maximálny počet stránok (1–200, predvolene 25), hĺbka (1–10, predvolene 3), kontrola obrázkov. Prechádzajú sa iba stránky s rovnakým pôvodom; externé odkazy sa len kontrolujú, nikdy neprechádzajú.
- Štyri stavy: **Passable**, **Washed out**, **Uncertain**, **Skipped** (pozri „Obmedzenia“). Filtre podľa stavu, zoznam stránok obsahujúcich každý odkaz.
- Požiadavky s časovým limitom (9 s pri kontrolách, 15 s pri stránke); pri odpovediach 400/403/405/501 na `HEAD` skúsi znova cez `GET`.
- Tlačidlo **Stop**: preruší všetky prebiehajúce požiadavky; čo nebolo skontrolované, sa zobrazí ako „skipped / stopped“.
- Limity: najviac 4 paralelné kontroly s 250 ms pauzou medzi dávkami; najviac 3000 rôznych adries na jeden beh; zobrazí sa prvých 500 riadkov (CSV obsahuje všetko).
- **Copy report** (text) a **Export CSV**. V CSV sa k bunkám začínajúcim na `=`, `+`, `-`, `@`, TAB alebo CR pridáva na začiatok apostrof (zabraňuje vykonaniu vzorcov v Exceli/Calcu); súbor má UTF-8 BOM.
- Odkazy `javascript:`, `data:`, `mailto:` atď. sa zobrazia ako text, nie ako klikateľné odkazy.
- Kotvy na stránke (`#section`) sa kontrolujú lokálne voči atribútom `id`/`name` v načítanom alebo vloženom HTML — je to jediný typ „nefunkčného odkazu“, ktorý možno spoľahlivo zistiť aj v režime Paste / na `file://`.
- Svetlá téma na požiadanie (systémové nastavenie) a štýl pre tlač.
- Prístupnosť: karty so šípkami/Home/End, `aria-selected`, ukazovateľ priebehu s `role="progressbar"`, viditeľný fokus.
- **Mapa stránky (2.0.0):** po prieskume interaktívny graf interných odkazov ukazuje hĺbku kliknutí od štartovacej stránky; dva prieskumy možno porovnať (predchádzajúci beh alebo prieskum uložený ako JSON): stránky a odkazy, ktoré pribudli alebo zmizli, zmenené stavy. Medzi návštevami sa nič neuchováva, pokiaľ súbor neuložíte.
- **Osirelé stránky, hreflang, text odkazov, Sitemap XML:** voliteľne číta `sitemap.xml` (jedna ďalšia požiadavka, predvolene vypnuté), aby našiel stránky, na ktoré nič neodkazuje; kontroluje hreflang (kód, odkaz na seba, spätný odkaz) a prázdny alebo všeobecný text odkazov; exportuje Sitemap XML z načítaných stránok (bez vymyslených údajov).

## Používateľská príručka

1. Otvorte stránku (alebo lokálne `index.html`).
2. **Survey a live URL**: zadajte adresu `http(s)://…` svojej stránky a stlačte **Start survey**. Najspoľahlivejšie to funguje, keď sa Surveyor poskytuje z **rovnakého pôvodu** ako kontrolovaná stránka; inak musí stránka posielať hlavičky CORS (`Access-Control-Allow-Origin`), aj pri chybových odpovediach. Ak štartovaciu stránku nemožno prečítať, zobrazí sa správa.
3. **Paste page HTML**: vložte zdrojový kód stránky (View Source), voliteľne vyplňte základnú URL a stlačte **Check these links**.
4. Sledujte priebeh; **Stop** beh preruší.
5. Filtrujte podľa stavu a otvorte „Referenced on N pages“, aby ste videli, kde treba odkaz opraviť.
6. **Copy report** skopíruje súhrn odkazov „washed out“; **Export CSV** stiahne všetky výsledky.

## Pomocný skript pre externé odkazy (2.1.0)

Prehliadač nemôže prečítať stav externých odkazov (CORS), preto ich Surveyor označuje ako **Uncertain**. Tlačidlo **Export external links (.txt)** zapíše tieto adresy po jednej na riadok; voliteľný skript [`companion/surveyor-companion.mjs`](companion/surveyor-companion.mjs) (Node 18+, **bez závislostí**, bez telemetrie, MIT) ich potom skontroluje z vášho počítača, kde CORS neplatí:

```
node companion/surveyor-companion.mjs surveyor-external-links-2026-10-27.txt --only-problems
node companion/surveyor-companion.mjs surveyor-report.csv --format json --out result.json   # it also reads Surveyor's CSV
```

Hlási `ok`, `moved` (trvalé presmerovanie), `uncertain` (401/403/429: často blokovanie botov, skontrolujte ručne) a `broken` (404/410/5xx/DNS/časový limit), v User-Agent sa čestne identifikuje, medzi požiadavkami na rovnakého hostiteľa robí pauzy a nečíta `robots.txt`: používajte ho iba pre vlastné stránky alebo so súhlasom vlastníka. **Stav: experimentálny; testovaný len proti lokálnym testovacím serverom, nie proti skutočným stránkam tretích strán.** Nie je to [Trade-Free-Link-Guardian](https://github.com/chiuta/Trade-Free-Link-Guardian): ten je zásuvným modulom WordPressu, ktorý podľa plánu sleduje odkazy vašej stránky na WordPresse; Surveyor kontroluje ľubovoľnú stránku na požiadanie a pomocný skript iba dopĺňa externé odkazy.

Jazyky rozhrania: rumunčina je úplný, voliteľný jazyk (a predvolený, keď prehliadač hlási `ro`). Text **Copy report** (názov, počty, poznámky) je preložený do všetkých 8 jazykov rozhrania (2.2.0; strojový preklad pre FR/IT/ES/PT/DE/HU, nekontrolovaný rodenými hovorcami). Názvy stĺpcov CSV zostávajú zámerne anglické (strojový formát).

## Súkromie a sieť

- **Ukladanie:** žiadne. Nepoužíva `localStorage`, `sessionStorage`, IndexedDB ani cookies.
- **Externí hostitelia načítaní stránkou:** žiadni (žiadne CDN, písma ani externé skripty). CSP v `<meta>` povoľuje skript iba podľa hashu a pripojenia `http(s)`.
- **Čo odosiela:** pre každú kontrolovanú adresu váš prehliadač odošle požiadavku `HEAD` (niekedy `GET`) hostiteľovi tejto adresy. To zahŕňa aj **externé stránky**: vidia vašu IP adresu a bežné hlavičky prehliadača (User-Agent). Požiadavky sa odosielajú s `referrerPolicy: no-referrer` (bez hlavičky Referer) a tretím stranám bez cookies. Požiadavky na kontrolovanú stránku môžu obsahovať hlavičku `Origin` s pôvodom stránky, na ktorej je Surveyor hosťovaný. V režime „live URL“ sa prechádzané stránky sťahujú celé.
- **Čo sa NEDEJE:** žiadne volanie autorovi ani aplikačnému serveru; správy (Copy/CSV) zostávajú vo vašom prehliadači, kým ich sami neuložíte alebo nevložíte.
- **HTML prijaté od tretích strán:** stiahnuté alebo vložené stránky sa spracúvajú cez `DOMParser` (inertný dokument: nespúšťajú sa skripty, nenačítavajú sa podzdroje). Adresy zobrazené vo výsledkoch sú escapované a odkazmi sa stávajú iba tie s `http(s)` (`rel="noopener noreferrer"`).

### Etika a slušnosť

Kontrolujte iba vlastné stránky alebo tie, na ktoré máte povolenie. Surveyor **nečíta `robots.txt`** a neobmedzuje požiadavky na hostiteľa nad rámec 4 paralelných s pauzami; nie je určený na prechádzanie stránok tretích strán. Ak sa server spomalí, beh zastavte. Rešpektujte podmienky stránok, ktoré kontrolujete.

## Obmedzenia a upozornenia

- **Externé odkazy sa nedajú potvrdiť.** Prehliadač skrýva stav HTTP odpovedí z iného pôvodu (CORS): externý odkaz, ktorý odpovedá, aj s 404, sa zobrazí ako **Uncertain**. Surveyor nájde iba nedostupných hostiteľov (DNS, odmietnuté spojenie, časový limit), nie mŕtve stránky na cudzích weboch. Môže byť lákavé čítať „Passable“ ako „v poriadku“; pri externých odkazoch sa tento stav nikdy nezobrazí.
- **„Washed out“ pri externých odkazoch môže byť falošný poplach:** rozšírenia/blokovače reklám, VPN, firewall, zmiešaný obsah (kontrola stránky `http://` zo stránky `https://`) vyzerajú rovnako ako „nedostupné“. Pred úpravou stránok skontrolujte znova.
- Ak je čítanie cez CORS zablokované pri odkaze na „interný“ pôvod, výsledok klesne na „Uncertain“ (nie „Washed out“), keď hostiteľ odpovedá.
- Číta iba statické HTML: odkazy generované JavaScriptom (SPA), `srcset`, `<link>`, skripty, štýly CSS, iframe a atribúty `data-src` nevidí. `www.example.com` a `example.com` sú rôzne pôvody (druhý sa považuje za externý).
- Stránky väčšie ako 5 MB (podľa `Content-Length`) sa neprechádzajú; limity: 200 stránok, 3000 adries.
- Výsledky sú momentka; stránka, ktorá odpovedá pomaly alebo uplatňuje obmedzenie rýchlosti, môže vyvolať „timed out“.
- Osobný projekt, poskytovaný „tak, ako je“, bez záruk.

## Spustenie lokálne / offline

Stiahnite `index.html` a otvorte ho v prehliadači. Stránka sa spustí bez internetu, ale kontrola odkazov vyžaduje sieť. Z `file://` režim „live URL“ funguje iba so stránkami, ktoré povoľujú CORS.

## Licencia

MIT — pozri súbor `LICENSE`. Uvedená v hlavičke súboru `index.html` a v pätičke stránky.

## História / Zoznam zmien

### 2.1.0 — 2026-10-27
- Tlačidlo „Export external links“, `companion/surveyor-companion.mjs`, riadky stav/offline, `CHANGELOG.md`. Predtým: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 s 600 000 iteráciami, ochrana proti clickjackingu

### 1.2.2 — 2026-10-22
- Mobil: žiadny text pod 12 px a dotykové plochy aspoň 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Opravy prekladu: názov stránky a meta značky teraz sledujú jazyk rozhrania; odstránené zvyšné texty v nesprávnom jazyku.

- 1.1.0 — 2026-10-14: Zálohovanie a označovanie údajov (fff-kit).

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (prvá číslovaná verzia).

Kolo 7:
- **Opravené počítadlo „Pages surveyed“:** počítalo každú požiadavku na stránku (vrátane 404, presmerovaní a aliasov ako `/b` → `/b/`); teraz počíta iba skutočne prečítané stránky, raz na výslednú URL (na testovacej stránke s 3 stránkami, 1 nefunkčným odkazom a 2 presmerovaniami ukazovalo 6; teraz 3). Limit „max pages“ zostáva na počte požiadaviek.
- **Vysvetľujúca poznámka, keď sú výsledky „nečitateľné“:** ak sa Surveyor otvorí z `file://` (alebo sa odkazy s rovnakým pôvodom nedajú prečítať kvôli CORS), pod súhrnom sa zobrazí poznámka, že tieto odkazy sú „Uncertain“, nie nefunkčné, a ako získať skutočné stavy (poskytovaním z kontrolovanej stránky / `http://localhost`).
- **Viditeľné presmerovania:** odkazy, ktoré odpovedajú po presmerovaní, ukazujú „HTTP 200 · redirects to …“ (aj v CSV / Copy report).
- Hash CSP skriptu bol prepočítaný. axe-core: 0 porušení pri 1280 a 360 px.
- **Kontrola kotiev na stránke:** odkazy `#section` sa porovnávajú s atribútmi `id`/`name` na prečítanej stránke (režimy Paste a live); chýbajúca kotva sa zobrazí ako „Washed out“, typ „anchor“. `#` a `#top` sú vždy platné; v režime live sa kontroluje aj `other-page#part`, ak bola táto stránka prečítaná. Kotvy generované JavaScriptom sa nevidia. Odkazy `#…` bez základnej URL sa už nezobrazujú ako „unparseable“.
- Automatická svetlá téma (`prefers-color-scheme: light`; tmavá zostáva predvolená) a štýl pre tlač (tlačí sa iba zoznam výsledkov).
- Hash CSP skriptu bol prepočítaný. axe-core: 0 porušení pri 1280 a 360 px, v oboch témach.

Kolo 5:
- Odkazy iba s fragmentom (`#top`, `page#section` na tú istú stránku) sa už nepočítajú ako trasy (a v kole 6 sa kontrolujú ako kotvy); varianty tej istej URL s iným fragmentom sa zlučujú do jednej trasy.
- Odkazy s rovnakým pôvodom ako kontrolovaná stránka, ktorých odpovede sa nedajú prečítať z aktuálnej stránky (režim Paste alebo `file://`, bez CORS), sa teraz zobrazujú ako „Uncertain — same site, status unreadable from this page (CORS/file://)“, nie „cross-origin“. Obmedzenie zostáva: 404 sa nedá zistiť bez CORS alebo bez poskytovania Surveyoru z rovnakého pôvodu.
- Hash CSP skriptu bol prepočítaný. axe-core: 0 porušení pri 1280 a 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

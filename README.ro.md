# Surveyor

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

<!-- p0-notice -->
> **Limită:** Un browser nu poate citi starea linkurilor de pe alte site-uri (CORS), așa că linkurile externe ies de obicei „Incert"; doar paginile de pe aceeași origine sunt verificate fiabil. Pentru rezultate reale la linkuri externe folosește scriptul însoțitor (companion/surveyor-companion.mjs, Node.js 24 sau mai nou) sau un verificator nativ precum VERIGA.

**Versiune:** 2.4.5 · **Ultima actualizare:** 2026-12-13

**Stare:** stabil. **Offline:** nu — verificarea linkurilor cere internet și contactează gazdele din browserul tău (vezi „Confidențialitate și rețea”); interfața, exporturile și scriptul însoțitor funcționează fără vreun server al nostru.

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Verificator de linkuri pentru site-uri, într-un singur fișier HTML. Interfața are **8 limbi** (RO, EN, FR, IT, ES, PT, DE, HU); documentația (acest fișier) este în română.

**Live:** https://chiuta.github.io/Surveyor/

![Captură de ecran (rulare pe un site de test local)](screenshot.ro.png)

## Ce este

Surveyor ia o pagină de start, citește linkurile `<a href>` (și, opțional, imaginile `<img src>`), parcurge paginile de pe aceeași origine și verifică dacă fiecare adresă răspunde. Rezultatele pot fi filtrate, copiate ca raport text sau exportate CSV. Nu are server, analytics, cookie-uri și nu salvează nimic între vizite.

**Important:** nu este un instrument „local-only”. Pentru a verifica un link, browserul tău trimite o cerere către acel link, inclusiv către site-uri externe (vezi „Confidențialitate și rețea”).

## Funcții

Verificate în cod și într-un browser headless (Chromium/Playwright) pe un site de test local:

- Două moduri: **Survey a live URL** (descarcă pagina de start și paginile de pe aceeași origine) și **Paste page HTML** (citește linkurile din HTML-ul lipit, cu URL de bază opțional pentru linkurile relative; respectă `<base href>`).
- Setări: număr maxim de pagini (1–200, implicit 25), adâncime (1–10, implicit 3), verificarea imaginilor. Doar paginile de aceeași origine sunt parcurse; linkurile externe sunt doar verificate, niciodată parcurse.
- Patru stări: **Passable**, **Washed out**, **Uncertain**, **Skipped** (vezi „Limite”). Filtre pe stare, listă cu paginile care conțin fiecare link.
- Cerere cu timeout (9 s pentru verificări, 15 s pentru o pagină); la 400/403/405/501 la `HEAD` se reîncearcă cu `GET`.
- Buton **Stop**: oprește toate cererile în curs; ce nu a fost verificat apare ca „skipped / stopped”.
- Limite: cel mult 4 verificări în paralel, cu pauză de 250 ms între loturi; maximum 3000 de adrese distincte per rulare; se afișează primele 500 de rânduri (CSV conține tot).
- **Copy report** (text) și **Export CSV**. În CSV, celulele care încep cu `=`, `+`, `-`, `@`, TAB sau CR sunt prefixate cu apostrof (previne execuția de formule în Excel/Calc); fișierul are BOM UTF-8.
- Linkurile `javascript:`, `data:`, `mailto:` etc. apar ca text, nu ca linkuri pe care se poate da click.
- Ancore în pagină (`#sectiune`) verificate local față de `id`/`name` din HTML-ul citit sau lipit — singurul tip de „link rupt” detectabil fiabil și în modul Paste / `file://`.
- Temă luminoasă la cerere (preferința sistemului) și stil de tipărire.
- Accesibilitate: tab-uri cu săgeți/Home/End, `aria-selected`, bară de progres cu `role="progressbar"`, focus vizibil.
- **Hartă a site-ului (2.0.0):** după o verificare, graful interactiv al linkurilor interne arată adâncimea de clic de la pagina de start; poți compara două scanări (rularea anterioară sau o scanare salvată ca JSON): pagini și linkuri apărute sau dispărute, stări schimbate. Nimic nu se păstrează între vizite, doar dacă salvezi tu fișierul.
- **Pagini orfane, hreflang, text de link, Sitemap XML:** opțional citește `sitemap.xml` (o cerere în plus, dezactivată implicit) ca să afle paginile fără link către ele; verifică hreflang (cod, auto-referință, legătură de întoarcere) și textele de link goale sau generice; exportă un Sitemap XML din paginile citite (fără date inventate).

## Manual de utilizare

1. Deschide pagina (sau `index.html` local).
2. **Survey a live URL**: introdu adresa `http(s)://…` a site-ului tău și apasă **Start survey**. Cel mai fiabil e ca Surveyor să fie servit de pe **aceeași origine** cu site-ul verificat; altfel site-ul trebuie să trimită anteturi CORS (`Access-Control-Allow-Origin`), inclusiv pe răspunsurile de eroare. Dacă pagina de start nu se poate citi, vei vedea un mesaj.
3. **Paste page HTML**: lipește sursa paginii (View Source), completează opțional URL-ul de bază și apasă **Check these links**.
4. Urmărește progresul; **Stop** întrerupe rularea.
5. Filtrează după stare și deschide „Referenced on N pages” pentru a vedea unde trebuie corectat linkul.
6. **Copy report** copiază un rezumat al linkurilor „washed out”; **Export CSV** descarcă toate rezultatele.

## Însoțitor pentru linkurile externe (2.1.0)

Browserul nu poate citi starea linkurilor externe (CORS), de aceea Surveyor le marchează **Incert**. Butonul **Exportă linkuri externe (.txt)** scrie acele adrese, câte una pe linie; scriptul opțional [`companion/surveyor-companion.mjs`](companion/surveyor-companion.mjs) (Node 24+, **fără dependențe**, fără telemetrie, Apache-2.0) le verifică apoi de pe calculatorul tău, unde CORS nu se aplică:

```
node companion/surveyor-companion.mjs surveyor-external-links-2026-10-27.txt --only-problems
node companion/surveyor-companion.mjs surveyor-report.csv --format json --out rezultat.json   # citește și CSV-ul Surveyor
```

Raportează `ok`, `moved` (redirecționare permanentă), `uncertain` (401/403/429: adesea blocare de boți, verifică manual) și `broken` (404/410/5xx/DNS/timeout), se identifică onest în User-Agent, face pauze între cererile către aceeași gazdă și nu citește `robots.txt`: folosește-l doar pentru site-uri proprii sau cu acordul titularului. **Stare: experimental; testat doar pe servere locale de test, nu pe site-uri reale ale unor terți.** Nu este [Trade-Free-Link-Guardian](https://github.com/chiuta/Trade-Free-Link-Guardian): acela e un plugin WordPress care urmărește programat linkurile site-ului tău WordPress; Surveyor verifică la cerere orice site, iar însoțitorul doar completează linkurile externe.

Limbi: româna este o limbă completă și selectabilă a interfeței (și implicită când browserul raportează `ro`). Textul raportului din **Copiază raportul** (titlu, totaluri, note) este tradus în cele 8 limbi ale interfeței (2.2.0; traducere automată pentru FR/IT/ES/PT/DE/HU, nerevizuită de vorbitori nativi). Numele coloanelor CSV rămân în engleză intenționat (format pentru mașini).

## Confidențialitate și rețea

- **Stocare:** niciuna. Nu folosește `localStorage`, `sessionStorage`, IndexedDB sau cookie-uri.
- **Gazde externe încărcate de pagină:** niciuna (fără CDN, fonturi sau scripturi externe). Politica CSP din `<meta>` permite scriptul doar pe bază de hash și conexiuni `http(s)`.
- **Ce trimite totuși:** pentru fiecare adresă verificată, browserul tău trimite o cerere `HEAD` (uneori `GET`) către gazda acelei adrese. Asta include **site-urile externe**: ele văd adresa ta IP și anteturile obișnuite ale browserului (User-Agent). Cererile sunt făcute cu `referrerPolicy: no-referrer` (fără antet Referer) și, către terți, fără cookie-uri. Cererile către site-ul verificat pot include antetul `Origin` cu originea paginii unde e găzduit Surveyor. În modul „live URL” se descarcă integral paginile parcurse.
- **Ce NU se întâmplă:** niciun apel către autor sau către un server al aplicației; rapoartele (Copy/CSV) rămân în browserul tău până le salvezi sau le lipești tu.
- **HTML primit de la terți:** paginile descărcate sau lipite sunt parsate cu `DOMParser` (document inert: fără scripturi executate, fără subresurse încărcate). Adresele afișate în rezultate sunt escapate, iar doar cele `http(s)` devin linkuri (`rel="noopener noreferrer"`).

### Etică și politețe

Verifică doar site-uri ale tale sau pentru care ai permisiune. Surveyor **nu citește `robots.txt`** și nu limitează cererile pe gazdă dincolo de cei 4 paraleli cu pauze; nu e conceput pentru a parcurge site-uri terțe. Oprește rularea dacă un server încetinește. Respectă termenii site-urilor verificate.

## Limite și avertismente

- **Linkurile externe nu pot fi confirmate.** Browserul ascunde statusul HTTP al răspunsurilor cross-origin (CORS): un link extern care răspunde, chiar cu 404, apare ca **Uncertain**. Surveyor găsește doar gazde de neatins (DNS, conexiune refuzată, timeout), nu pagini moarte pe site-uri străine. Poate fi tentant să citești „Passable” = bun; pentru externe acea stare nu apare niciodată.
- **„Washed out” pe linkuri externe poate fi fals alarmă:** extensii/ad-blockere, VPN, firewall, mixed content (verificarea unui site `http://` dintr-o pagină `https://`) arată la fel ca „unreachable”. Reverifică înainte să modifici pagini.
- Dacă citirea cu CORS e blocată pentru un link de pe origine „internă”, rezultatul coboară la „Uncertain” (nu „Washed out”) atunci când gazda totuși răspunde.
- Citește doar HTML static: linkurile generate de JavaScript (SPA), `srcset`, `<link>`, scripturi, stilurile CSS, iframe-urile și atributele `data-src` nu sunt văzute. `www.exemplu.ro` și `exemplu.ro` sunt origini diferite (al doilea e tratat ca extern).
- Pagini mai mari de 5 MB (după `Content-Length`) nu sunt parcurse; limite: 200 de pagini, 3000 de adrese.
- Rezultatele sunt un instantaneu; un site care răspunde lent sau cu limitare de rată poate genera „timed out”.
- Proiect personal, oferit „ca atare”, fără garanții.

## Rulare locală / offline

Descarcă `index.html` și deschide-l în browser. Pagina pornește fără internet, dar verificarea linkurilor cere rețea. De pe `file://` modul „live URL” funcționează doar cu site-uri care permit CORS.

## Licență

Apache-2.0 — vezi fișierul `LICENSE`. Declarată în antetul fișierului `index.html` și în subsolul paginii.

## Istoric / Changelog

### 2.1.0 — 2026-10-27
- Buton „Exportă linkuri externe”, `companion/surveyor-companion.mjs`, linii Stare/Offline, `CHANGELOG.md`. Anterior: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: ținte tactile și text minim.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking

### 1.2.2 — 2026-10-22
- Mobil: niciun text sub 12 px și ținte tactile de cel puțin 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Corecturi de traducere: titlul paginii și meta-etichetele urmează limba interfeței; texte rămase în limba greșită eliminate.

- 1.1.0 — 2026-10-14: Copie de rezervă și etichetare date (fff-kit).

- 1.0.0 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație (prima versiune numerotată).

Runda 7:
- **Corectat contorul „Pages surveyed”:** număra fiecare cerere de pagină (inclusiv 404, redirecționări și alias-uri precum `/b` → `/b/`); acum numără doar paginile citite efectiv, o singură dată după URL-ul final (pe un site de test cu 3 pagini, 1 link rupt și 2 redirecționări, afișa 6; acum 3). Limita „max pages” rămâne pe numărul de cereri.
- **Notă explicativă când rezultatele sunt „unreadable”:** dacă Surveyor e deschis din `file://` (sau linkuri de pe aceeași origine nu pot fi citite din cauza CORS), sub sumar apare o notă care spune că acele linkuri sunt „Uncertain”, nu rupte, și cum se obțin statusuri reale (servire de pe site-ul verificat / `http://localhost`).
- **Redirecționări vizibile:** linkurile care răspund după o redirecționare arată „HTTP 200 · redirects to …” (și în CSV / Copy report).
- Hash-ul CSP al scriptului a fost recalculat. axe-core: 0 violări la 1280 și 360 px.
- **Ancore în pagină verificate:** linkurile `#sectiune` sunt comparate cu `id`/`name` din pagina citită (modul Paste și live); o ancoră lipsă apare ca „Washed out”, tip „anchor”. `#` și `#top` sunt mereu valide; în modul live se verifică și `alta-pagina#parte` dacă pagina respectivă a fost citită. Ancorele generate de JavaScript nu sunt văzute. Linkurile `#…` fără URL de bază nu mai apar ca „unparseable”.
- Temă luminoasă automată (`prefers-color-scheme: light`; implicit rămâne cea întunecată) și stil de tipărire (se tipărește doar lista de rezultate).
- Hash-ul CSP al scriptului a fost recalculat. axe-core: 0 violări la 1280 și 360 px, în ambele teme.

Runda 5:
- Linkurile doar-fragment (`#top`, `pagina#sectiune` către aceeași pagină) nu mai sunt numărate ca rute (iar în runda 6 sunt verificate ca ancore); variantele cu fragment diferit ale aceluiași URL se unesc într-o singură rută.
- Linkurile de pe aceeași origine ca site-ul verificat, dar ale căror răspunsuri nu pot fi citite din pagina curentă (modul Paste sau `file://`, fără CORS), apar acum ca „Uncertain — same site, status unreadable from this page (CORS/file://)”, nu ca „cross-origin”. Limita rămâne: un 404 nu poate fi detectat fără CORS sau fără servirea Surveyor de pe aceeași origine.
- Hash-ul CSP al scriptului a fost recalculat. axe-core: 0 violări la 1280 și 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță, contact: alexio@trom.tf

## Rezumat

Surveyor este un verificator de linkuri într-un singur fișier (interfață în engleză): citește o pagină, urmează linkurile din aceeași origine și verifică linkurile și imaginile, cu Stop, o limită de politețe (4 verificări în paralel, pauze de 250 ms, 3000 de URL-uri) și rapoarte CSV/text (injecția de formule CSV neutralizată). Nu stochează nimic și nu are analitice, dar nu este doar local: browserul tău trimite cereri HEAD/GET către fiecare site verificat, inclusiv cele externe (IP vizibil, fără Referer). Din cauza CORS, linkurile externe pot fi doar „incerte” sau „inaccesibile”; un 404 pe alt site nu este detectat. Nu citește robots.txt: verifică doar site-uri pe care le deții sau pentru care ai permisiunea de a le testa. Licență Apache-2.0.

# Surveyor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm. **Jashtë linje:** jo — kontrolli i lidhjeve kërkon internet dhe kontakton hostet nga shfletuesi juaj (shihni “Privatësia dhe rrjeti”); ndërfaqja, eksportet dhe skripti shoqërues funksionojnë pa asnjë server të yni.

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një kontrollues lidhjesh për faqe interneti, në një skedar të vetëm HTML. Ndërfaqja ka **8 gjuhë** (RO, EN, FR, IT, ES, PT, DE, HU); dokumentacioni (ky skedar) është në anglisht.

**Drejtpërdrejt:** https://chiuta.github.io/Surveyor/

![Pamje ekrani (duke punuar në një faqe testimi lokale)](screenshot.en.png)

## Çfarë është

Surveyor merr një faqe fillestare, lexon lidhjet `<a href>` (dhe, opsionalisht, imazhet `<img src>`), eksploron faqet e së njëjtës origjinë (same origin) dhe kontrollon nëse çdo adresë përgjigjet. Rezultatet mund të filtrohen, të kopjohen si raport tekstual ose të eksportohen në CSV. Nuk ka server, analitikë, cookies dhe nuk ruan asgjë mes vizitave.

**E rëndësishme:** nuk është një mjet “vetëm lokal”. Për të kontrolluar një lidhje, shfletuesi juaj dërgon një kërkesë te ajo lidhje, përfshirë te faqet e jashtme (shihni “Privatësia dhe rrjeti”).

## Veçoritë

Verifikuar në kod dhe në një shfletues pa ndërfaqe (headless; Chromium/Playwright) në një faqe testimi lokale:

- Dy mënyra: **Kontrollo një URL të drejtpërdrejtë** (shkarkon faqen fillestare dhe faqet e së njëjtës origjinë) dhe **Ngjit HTML-në e faqes** (lexon lidhjet nga HTML-ja e ngjitur, me një URL bazë opsionale për lidhjet relative; respekton `<base href>`).
- Cilësimet: numri maksimal i faqeve (1–200, parazgjedhja 25), thellësia (1–10, parazgjedhja 3), kontrolli i imazheve. Eksplorohen vetëm faqet e së njëjtës origjinë; lidhjet e jashtme vetëm kontrollohen, kurrë nuk eksplorohen.
- Katër gjendje: **I kalueshëm** (Passable), **I larë** (Washed out), **I pasigurt** (Uncertain), **I anashkaluar** (Skipped) (shihni “Kufizimet”). Filtra sipas gjendjes, një listë e faqeve që përmbajnë secilën lidhje.
- Kërkesa me afat kohor (9 s për kontrollet, 15 s për një faqe); në rast 400/403/405/501 ndaj `HEAD`, provon sërish me `GET`.
- Butoni **Ndalo**: ndërpret të gjitha kërkesat në vazhdim; çfarë nuk është kontrolluar shfaqet si “anashkaluar / ndaluar”.
- Kufijtë: më së shumti 4 kontrolle paralele, me pauzë 250 ms mes grupeve; më së shumti 3000 adresa të ndryshme për çdo ekzekutim; shfaqen 500 rreshtat e parë (CSV përmban gjithçka).
- **Kopjo raportin** (tekst) dhe **Eksporto CSV**. Në CSV, qelizat që fillojnë me `=`, `+`, `-`, `@`, TAB ose CR marrin një apostrof përpara (kjo pengon ekzekutimin e formulave në Excel/Calc); skedari ka UTF-8 BOM.
- Lidhjet `javascript:`, `data:`, `mailto:` etj. shfaqen si tekst, jo si lidhje të klikueshme.
- Spirancat brenda faqes (`#section`) kontrollohen lokalisht kundrejt atributeve `id`/`name` në HTML-në e lexuar ose të ngjitur — i vetmi lloj “lidhjeje të prishur” që mund të zbulohet në mënyrë të besueshme edhe në mënyrën Ngjit / `file://`.
- Temë e çelët sipas kërkesës (preferenca e sistemit) dhe stil për shtypje.
- Aksesueshmëria: skeda me shigjeta/Home/End, `aria-selected`, një shirit progresi me `role="progressbar"`, fokus i dukshëm.
- **Harta e faqes (2.0.0):** pas një kontrolli, një grafik interaktiv i lidhjeve të brendshme tregon thellësinë e klikimeve nga faqja fillestare; dy skanime mund të krahasohen (ekzekutimi i mëparshëm, ose një skanim i ruajtur si JSON): faqe dhe lidhje që janë shfaqur ose janë zhdukur, gjendje të ndryshuara. Asgjë nuk ruhet mes vizitave nëse nuk e ruani vetë skedarin.
- **Faqe jetime, hreflang, teksti i lidhjes, Sitemap XML:** opsionalisht lexon `sitemap.xml` (një kërkesë shtesë, e çaktivizuar si parazgjedhje) për të gjetur faqe që nuk lidhen nga asgjëkundi; kontrollon hreflang (kodi, vetëreferencimi, lidhja kthyese) dhe tekstin e lidhjes bosh ose gjenerik; eksporton një Sitemap XML nga faqet e lexuara (pa të dhëna të shpikura).

## Udhëzues përdorimi

1. Hapni faqen (ose `index.html` lokalisht).
2. **Kontrollo një URL të drejtpërdrejtë:** shkruani adresën `http(s)://…` të faqes suaj dhe shtypni **Nis kontrollin**. Është më e besueshme kur Surveyor shërbehet nga **e njëjta origjinë** me faqen që kontrollohet; përndryshe faqja duhet të dërgojë koka CORS (`Access-Control-Allow-Origin`), edhe në përgjigjet me gabim. Nëse faqja fillestare nuk mund të lexohet, do të shihni një mesazh.
3. **Ngjit HTML-në e faqes:** ngjitni burimin e faqes (View Source), plotësoni opsionalisht URL-në bazë dhe shtypni **Kontrollo këto lidhje**.
4. Ndiqni progresin; **Ndalo** ndërpret ekzekutimin.
5. Filtroni sipas gjendjes dhe hapni “Referuar në N faqe” për të parë ku duhet korrigjuar lidhja.
6. **Kopjo raportin** kopjon një përmbledhje të lidhjeve “të lara”; **Eksporto CSV** shkarkon të gjitha rezultatet.

## Shoqëruesi për lidhjet e jashtme (2.1.0)

Shfletuesi nuk mund të lexojë statusin e lidhjeve të jashtme (CORS), ndaj Surveyor i shënon ato **I pasigurt**. Butoni **Eksporto lidhjet e jashtme (.txt)** i shkruan ato adresa një për rresht; skripti opsional [`companion/surveyor-companion.mjs`](companion/surveyor-companion.mjs) (Node 18+, **pa varësi**, pa telemetri, MIT) i kontrollon më pas nga makina juaj, ku CORS nuk zbatohet:

```
node companion/surveyor-companion.mjs surveyor-external-links-2026-10-27.txt --only-problems
node companion/surveyor-companion.mjs surveyor-report.csv --format json --out result.json   # it also reads Surveyor's CSV
```

Raporton `ok`, `moved` (ridrejtim i përhershëm), `uncertain` (401/403/429: shpesh bllokim i robotëve, kontrolloni dorazi) dhe `broken` (404/410/5xx/DNS/skadim i kohës), identifikohet me ndershmëri në User-Agent, bën pauzë mes kërkesave ndaj të njëjtit host dhe nuk lexon `robots.txt`: përdoreni vetëm për faqe tuajat ose me pëlqimin e pronarit. **Statusi: eksperimental; testuar vetëm me serverë testimi lokalë, jo me faqe reale të palëve të treta.** Nuk është [Trade-Free-Link-Guardian](https://github.com/chiuta/Trade-Free-Link-Guardian): ai është një shtojcë WordPress që monitoron lidhjet e faqes tuaj WordPress sipas një orari; Surveyor kontrollon çdo faqe sipas kërkesës, ndërsa shoqëruesi vetëm plotëson lidhjet e jashtme.

Gjuhët e ndërfaqes: rumanishtja është një gjuhë e plotë, e zgjedhshme (dhe parazgjedhja kur shfletuesi raporton `ro`). Teksti i **Kopjo raportin** (titulli, numrat, shënimet) është përkthyer në të 8 gjuhët e ndërfaqes (2.2.0; përkthim automatik për FR/IT/ES/PT/DE/HU, i pashqyrtuar nga folës amtarë). Emrat e kolonave të CSV mbeten qëllimisht në anglisht (format për makinat).

## Privatësia dhe rrjeti

- **Ruajtja:** asnjë. Nuk përdor `localStorage`, `sessionStorage`, IndexedDB apo cookies.
- **Hostet e jashtme të ngarkuara nga faqja:** asnjë (pa CDN, fonte apo skripte të jashtme). CSP në `<meta>` lejon skriptin vetëm me hash dhe lidhjet `http(s)`.
- **Çfarë dërgon:** për çdo adresë të kontrolluar, shfletuesi juaj dërgon një kërkesë `HEAD` (ndonjëherë `GET`) te hosti i asaj adrese. Kjo përfshin **faqet e jashtme**: ato shohin adresën tuaj IP dhe kokat e zakonshme të shfletuesit (User-Agent). Kërkesat bëhen me `referrerPolicy: no-referrer` (pa kokën Referer) dhe, ndaj palëve të treta, pa cookies. Kërkesat ndaj faqes që kontrollohet mund të përfshijnë kokën `Origin` me origjinën e faqes ku është i strehuar Surveyor. Në mënyrën “URL e drejtpërdrejtë”, faqet e eksploruara shkarkohen plotësisht.
- **Çfarë NUK ndodh:** asnjë thirrje te autori ose te një server aplikacioni; raportet (Kopjo/CSV) qëndrojnë në shfletuesin tuaj derisa t’i ruani ose t’i ngjitni vetë.
- **HTML e marrë nga palë të treta:** faqet e shkarkuara ose të ngjitura analizohen me `DOMParser` (një dokument inert: nuk ekzekutohen skripte, nuk ngarkohen nënburime). Adresat e shfaqura në rezultate escape-ohen, dhe vetëm ato `http(s)` bëhen lidhje (`rel="noopener noreferrer"`).

### Etika dhe mirësjellja

Kontrolloni vetëm faqe tuajat ose të tilla për të cilat keni leje. Surveyor **nuk lexon `robots.txt`** dhe nuk i kufizon kërkesat për host përtej 4 paralelëve me pauza; nuk është projektuar për të eksploruar faqe të palëve të treta. Ndaleni ekzekutimin nëse një server ngadalësohet. Respektoni kushtet e faqeve që kontrolloni.

## Kufizimet dhe paralajmërimet

- **Lidhjet e jashtme nuk mund të konfirmohen.** Shfletuesi fsheh statusin HTTP të përgjigjeve ndërorigjinë (CORS): një lidhje e jashtme që përgjigjet, qoftë edhe me 404, shfaqet si **I pasigurt**. Surveyor gjen vetëm hostet e paaksesueshëm (DNS, lidhje e refuzuar, skadim kohe), jo faqet e vdekura në faqe të huaja. Mund të josh leximi “I kalueshëm” = mirë; për lidhjet e jashtme ajo gjendje nuk shfaqet kurrë.
- **“I larë” te lidhjet e jashtme mund të jetë alarm i rremë:** zgjerimet/bllokuesit e reklamave, VPN, firewall, përmbajtja e përzier (kontrolli i një faqeje `http://` nga një faqe `https://`) duken njësoj si “i paaksesueshëm”. Kontrolloni sërish para se të ndryshoni faqet.
- Nëse leximi CORS është i bllokuar për një lidhje në një origjinë “të brendshme”, rezultati bie në “I pasigurt” (jo “I larë”) kur hosti përgjigjet.
- Lexon vetëm HTML statike: lidhjet e gjeneruara nga JavaScript (SPA), `srcset`, `<link>`, skriptet, stilet CSS, iframe-t dhe atributet `data-src` nuk shihen. `www.example.com` dhe `example.com` janë origjina të ndryshme (e dyta trajtohet si e jashtme).
- Faqet më të mëdha se 5 MB (sipas `Content-Length`) nuk eksplorohen; kufijtë: 200 faqe, 3000 adresa.
- Rezultatet janë një pamje e çastit; një faqe që përgjigjet ngadalë ose me kufizim të shpejtësisë (rate limiting) mund të japë “skadim kohe”.
- Një projekt personal, ofruar “siç është”, pa garanci.

## Ekzekutimi lokal / jashtë linje

Shkarkoni `index.html` dhe hapeni në shfletues. Faqja niset pa internet, por kontrolli i lidhjeve kërkon rrjet. Nga `file://` mënyra “URL e drejtpërdrejtë” funksionon vetëm me faqe që lejojnë CORS.

## Licenca

MIT — shihni skedarin `LICENSE`. E deklaruar në kokën e skedarit `index.html` dhe në fundin e faqes.

## Historia / Regjistri i ndryshimeve

### 2.1.0 — 2026-10-27
- Butoni “Eksporto lidhjet e jashtme”, `companion/surveyor-companion.mjs`, rreshtat e statusit/jashtë linje, `CHANGELOG.md`. Më parë: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.2 — 2026-10-22
- Celular: asnjë tekst nën 12 px dhe objektiva prekjeje prej të paktën 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Korrigjime përkthimi: titulli i faqes dhe meta tag-et tani ndjekin gjuhën e ndërfaqes; u hoqën tekstet e mbetura në gjuhën e gabuar.

- 1.1.0 — 2026-10-14: Kopje rezervë dhe etiketim i të dhënave (fff-kit).

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion (versioni i parë i numëruar).

Raundi 7:
- **U korrigjua numëruesi “Faqe të kontrolluara”:** numëronte çdo kërkesë faqeje (përfshirë 404-t, ridrejtimet dhe aliasët si `/b` → `/b/`); tani numëron vetëm faqet e lexuara realisht, një herë për çdo URL përfundimtare (në një faqe testimi me 3 faqe, 1 lidhje të prishur dhe 2 ridrejtime, tregonte 6; tani 3). Kufiri “maks. faqe” mbetet te numri i kërkesave.
- **Shënim shpjegues kur rezultatet janë “të palexueshme”:** nëse Surveyor hapet nga `file://` (ose lidhjet e së njëjtës origjinë nuk mund të lexohen për shkak të CORS), nën përmbledhje shfaqet një shënim që thotë se ato lidhje janë “I pasigurt”, jo të prishura, dhe si të merren statuse reale (duke e shërbyer nga faqja që kontrollohet / `http://localhost`).
- **Ridrejtime të dukshme:** lidhjet që përgjigjen pas një ridrejtimi shfaqin “HTTP 200 · ridrejton te …” (edhe në CSV / Kopjo raportin).
- Hash-i CSP i skriptit u rillogarit. axe-core: 0 shkelje në 1280 dhe 360 px.
- **Spirancat brenda faqes kontrollohen:** lidhjet `#section` krahasohen me atributet `id`/`name` në faqen e lexuar (mënyrat Ngjit dhe e drejtpërdrejtë); një spirancë që mungon shfaqet si “I larë”, lloji “anchor”. `#` dhe `#top` janë gjithmonë të vlefshme; në mënyrën e drejtpërdrejtë kontrollohet edhe `other-page#part` nëse ajo faqe është lexuar. Spirancat e gjeneruara nga JavaScript nuk shihen. Lidhjet `#…` pa URL bazë nuk shfaqen më si “të paanalizueshme”.
- Temë e çelët automatike (`prefers-color-scheme: light`; ajo e errët mbetet parazgjedhja) dhe stil për shtypje (shtypet vetëm lista e rezultateve).
- Hash-i CSP i skriptit u rillogarit. axe-core: 0 shkelje në 1280 dhe 360 px, në të dyja temat.

Raundi 5:
- Lidhjet vetëm me fragment (`#top`, `page#section` në të njëjtën faqe) nuk numërohen më si rrugë (dhe në raundin 6 kontrollohen si spiranca); variantet e të njëjtës URL me fragment të ndryshëm bashkohen në një rrugë të vetme.
- Lidhjet në të njëjtën origjinë me faqen që kontrollohet, por përgjigjet e të cilave nuk mund të lexohen nga faqja aktuale (mënyra Ngjit ose `file://`, pa CORS), tani shfaqen si “I pasigurt — e njëjta faqe, statusi i palexueshëm nga kjo faqe (CORS/file://)”, jo “ndërorigjinë”. Kufizimi mbetet: një 404 nuk mund të zbulohet pa CORS ose pa shërbyer Surveyor nga e njëjta origjinë.
- Hash-i CSP i skriptit u rillogarit. axe-core: 0 shkelje në 1280 dhe 360 px.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakti: alexio@trom.tf

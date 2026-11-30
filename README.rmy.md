# Surveyor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.4.3 · **Palutni nevipen:** 2026-11-22

**Statuso:** stabilo. **Offline:** na — o dikhipe le linkurengo trubul internet thaj kontaktil le hosturen andar ćiro browseri (dikh "Privatnost thaj mreža"); o UI, le eksporturi thaj o skripto-sokoi butyarel bi ni jekh amaro server.

Čhiba le interfejsoske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh verifikatoro le linkurengo le websitenge, ando jekh HTML file. O interfejso ima **8 čhiba** (RO, EN, FR, IT, ES, PT, DE, HU); e dokumentacia (kava file) si ando engleziko.

**Live:** https://chiuta.github.io/Surveyor/

![Ekranosko fotografiya (pe jekh lokalo testosko site)](screenshot.en.png)

## So si

Surveyor lel jekh startosko pagina, genel le `<a href>` linkura (thaj, opcionalo, le `<img src>` fotografie), perimol le pagine le isto origine thaj dikhel te sako adreso ladžarel. O rezultati šaj te ovel filtrime, kopirime sar tekstoso raporto vaj eksportime sar CSV. Nane les server, analitika, cookie-ura, thaj ni so na ašavel maškar e vizite.

**Importanto:** nane jekh instrumento "numa-lokalo". Te dikhel jekh link, ćiro browseri bišalel jekh rodipe ko kodo link, vi pe avrutne siti (dikh "Privatnost thaj mreža").

## Funkcie

Verifikime ando kodo thaj ando headless browseri (Chromium/Playwright) pe jekh lokalo testosko site:

- Duj modura: **Survey jekh live URL** (tele-ušel e startosko pagina thaj le pagine le isto origine) thaj **Pastuin e HTML le paginako** (genel le linkura andar o pastuime HTML, le opcionalo baza URL-eha le relativone linkurenge; respektil `<base href>`).
- Setingi: maksimalo numero paginengo (1–200, implicito 25), lungimos (1–10, implicito 3), dikhipe le fotografiengo. Perimolpe numa le pagine le isto origine; le avrutne linkura si numa dikhle, kothar na perimolpe.
- Štar stari: **Passable**, **Washed out**, **Uncertain**, **Skipped** (dikh "Limiti"). Filtri pala stari, jekh lista le paginengi so si len sako link.
- Rodipa timeoutosa (9 s le dikhipenge, 15 s jekha paginake); pe 400/403/405/501 la `HEAD` probil pale le `GET`.
- Butono **Stop**: ačhavel sa le rodipa so si ando drom; so na sas dikhlo ikljol sar "skipped / stopped".
- Limiti: maksimum 4 paralele dikhipa, le 250 ms pauzaja maškar le grupe; maksimum 3000 diferite adrese pe jekh butyaripe; le anglune 500 randa sikavnenpe (o CSV ima sa).
- **Kopiin e raporto** (tekst) thaj **Eksportin CSV**. Ando CSV, le kutike so lakhin le `=`, `+`, `-`, `@`, TAB vaj CR si len angle jekh apostrof (kado ačhavel e formulako ladžaripe ando Excel/Calc); o file ima UTF-8 BOM.
- Le linkura `javascript:`, `data:`, `mailto:` etc. sikavenpe sar tekst, na sar linkura so šaj te klikuinpe.
- Le anchori andre ando pagina (`#section`) dikhenpe lokalo kontra le atributi `id`/`name` ando HTML so sas genelo vaj pastuime — o korkoro tipo le "phagle linkurengo" so šaj te ovel dikhlo sigurno vi ando Paste mod / `file://`.
- Parni tema pe rodipe (sistemosko alego) thaj jekh stilo le printiripnaske.
- Accesibilnost: tabi le shipkencar/Home/End, `aria-selected`, jekh progresosko rando le `role="progressbar"`, dikhlo fokuso.
- **Site map (2.0.0):** palal jekh survey, jekh interaktivo grafo le andrutne linkurengo sikavel o lungimos le klikosko andar e startosko pagina; duj scanuri šaj te ovel kompariime (o anglutno ladžaripe, vaj jekh scan ašavdo sar JSON): pagine thaj linkura so ankhline vaj našline, paruvde stari. Ni so na ačhel maškar e vizite te na ašaves o file.
- **Orfano pagine, hreflang, linkosko tekst, Sitemap XML:** opcionalo genel `sitemap.xml` (jekh maj rodipe, ankhlo implicito) te arakhel pagine so ni so na linkil kothe; dikhel hreflang (kodo, pes-referencia, palutno link) thaj čuče vaj generikone linkura-teksturi; eksportil jekh Sitemap XML andar le pagine so sas genle (bi ankalde data).

## Ghid le xasnaribnaske

1. Putrenpe e pagina (vaj `index.html` lokalo).
2. **Survey jekh live URL**: čhiven o `http(s)://…` adreso le site-eskoro thaj pipinen **Start survey**. Si maj sigurno kana Surveyor si servime andar o **isto origine** le site-eha so dikhelpe; avrjal o site mora te bišalel CORS headeri (`Access-Control-Allow-Origin`), vi pe le xalime ankaladipa. Te e startosko pagina našti ovel genli, dikhen jekh ankaladipe.
3. **Pastuin e HTML le paginako**: pastuin e sursa le paginako (View Source), opcionalo bharen e baza URL thaj pipinen **Check these links**.
4. Dikhen o progreso; **Stop** ačhavel o ladžaripe.
5. Filtrin pala stari thaj putrin "Referenced on N pages" te dikhes kaj o link trubul te ovel ladžardo.
6. **Copy report** kopiil jekh rezumato le "washed out" linkurengo; **Export CSV** tele-ušel sa le rezultati.

## Sokoi le avrutne linkurenge (2.1.0)

O browseri našti genel e stari le avrutne linkurengi (CORS), vaj Surveyor markil len **Uncertain**. O butono **Export external links (.txt)** ladžarel kala adrese jekh pe rando; o opcionalo skripto [`companion/surveyor-companion.mjs`](companion/surveyor-companion.mjs) (Node 18+, **bi dependenci**, bi telemetria, MIT) paše dikhel len andar ćiro kompjutero, kaj CORS na keren butyi:

```
node companion/surveyor-companion.mjs surveyor-external-links-2026-10-27.txt --only-problems
node companion/surveyor-companion.mjs surveyor-report.csv --format json --out result.json   # it also reads Surveyor's CSV
```

Raportil `ok`, `moved` (permanento redirekto), `uncertain` (401/403/429: but drom bot-blokipe, dikh vasteha) thaj `broken` (404/410/5xx/DNS/timeout), prezentil pes čačes ando User-Agent, kerel pauze maškar le rodipa ko isto host thaj na genel `robots.txt`: xasnaren les numa pe site-i peskere vaj le kamipnasa le potikosko. **Statuso: eksperimentalo; testime numa kontra lokalo testosko serveri, na kontra čače site-i le trite sidengere.** Nane [Trade-Free-Link-Guardian](https://github.com/chiuta/Trade-Free-Link-Guardian): kova si jekh WordPress plugin so dikhel le linkura le tire WordPress site-eskere pe jekh plano; Surveyor dikhel sa site pe rodipe, thaj o sokoi kompletil numa le avrutne linkura.

Čhiba le interfejsoske: o romanikano si jekh kompletno, alosardo čhib (thaj o implicito kana o browseri phenel `ro`). O tekst le **Copy report** (titlo, numera, notenge) si prevodime ando sa le 8 čhiba le interfejsoske (2.2.0; mašinako prevodo le FR/IT/ES/PT/DE/HU, na verifikuime le nativone vorbitorendar). Le CSV kolonengere anava ačhon ando engleziko dinamnasa (mašinako formato).

## Privatnost thaj mreža

- **Ašaviben:** ni jekh. Na xasnarel `localStorage`, `sessionStorage`, IndexedDB vaj cookie-ura.
- **Avrutne hosturi ankhardi la paginasa:** ni jekh (bi CDN, fonturi vaj avrutne skripti). O CSP andar `<meta>` mukhel le skripto numa le hash-eha thaj `http(s)` konekcie.
- **So bišalel:** vaš sako adreso so dikhelpe, ćiro browseri bišalel jekh `HEAD` rodipe (kotivar `GET`) ko host kodole adresoske. Kava ankhalel **avrutne siti**: von dikhen ćiro IP adreso thaj le sigurne browserosko headeri (User-Agent). Le rodipa kerenpe le `referrerPolicy: no-referrer` (bi Referer header) thaj, le trite sidenge, bi cookie-ura. Le rodipa ko site so dikhelpe šaj te ankalen o `Origin` header le origineha e paginako kaj si hostime Surveyor. Ando "live URL" mod le perimime pagine tele-ušenpe sa.
- **So NA ovel:** ni jekh bišalipe ko autoro vaj ko aplikaciako server; le raporturi (Copy/CSV) ačhon ando ćiro browseri dži kana korkoro ašaves vaj pastuis len.
- **HTML primime andar trite sides:** le tele-ušline vaj pastuime pagine si parsime le `DOMParser` (jekh inerto dokumento: ni jekh skripto na ladžarelpe, ni jekh sub-resursa na ankhalpe). Le adrese sikavde ando rezultati si escape-ime, thaj numa e `http(s)` ovenpe linkura (`rel="noopener noreferrer"`).

### Etika thaj respekto

Dikhen numa site-i peskere vaj kaske si tumen permisia. Surveyor **na genel `robots.txt`** thaj na limitil le rodipa pe host maj but sar le 4 paralele le pauzenca; na si kerdo te perimol site-i le trite sidengere. Ačhaven o ladžaripe te jekh server ovel mandir. Respektuin le termenura le site-engere so dikhen.

## Limiti thaj dikhlaripe

- **Le avrutne linkura našti ovel konfirmime.** O browseri garal e HTTP stari le cross-origin ankaladipenge (CORS): jekh avrutno link so ankaladol, vi le 404, ikljol sar **Uncertain**. Surveyor arakhel numa nedostupne hosturi (DNS, konekcia refuzime, timeout), na le mulime pagine pe avrutne site-i. Šaj te ovel ispitime te genes "Passable" = mišto; le avrutne linkurenge kodo statuso ni ka ikljol.
- **"Washed out" pe avrutne linkura šaj te ovel xalimo alarmo:** extensie/ad blockeri, VPN, firewall, mixed content (dikhipe jekhe `http://` site andar jekh `https://` pagina) dikhenpe sar "nedostupno". Dikhen pale angla te paruves pagine.
- Te CORS genibe si blokime pe jekh link ko "andrutno" origine, o rezultato perel ko "Uncertain" (na "Washed out") kana o host ankaladol.
- Genel numa statikoni HTML: le JavaScript-eha kerde linkura (SPA), `srcset`, `<link>`, skripti, CSS stilura, iframe-uri thaj `data-src` atributi na dikhenpe. `www.example.com` thaj `example.com` si diferite origine (o dujto si dikhlo sar avrutno).
- Le pagine maj bare sar 5 MB (pala `Content-Length`) na perimolpe; limiti: 200 pagine, 3000 adrese.
- Le rezultati si jekh fotografiya le momentosko; jekh site so ankaladol anglal vaj le rate limiting šaj te del "timed out".
- Jekh personalo projekto, dino "sar si", bi garancie.

## Ladžaripe lokalo / offline

Tele-ušten `index.html` thaj putren les ando browseri. E pagina startil bi internet, ama o dikhipe le linkurengo trubul mreža. Andar `file://` o "live URL" mod butyarel numa le site-ienca so mukhen CORS.

## Licenca

MIT — dikh o `LICENSE` file. Declarime ando header le `index.html` file thaj ando footeri le paginako.

## Istoria / Changelog

### 2.1.0 — 2026-10-27
- Butono “Export external links”, `companion/surveyor-companion.mjs`, randa status/offline, `CHANGELOG.md`. Angla: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: pipinde ciljuri thaj minimalo mariba le teksteskero.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, protekcia anti-clickjacking

### 1.2.2 — 2026-10-22
- Mobilo: ni jekh tekst tela 12 px thaj pipinde ciljuri le 24 px minimum (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Prevodoskere ladžaripa: o titlo le paginako thaj le meta tagi akana džan palal e čhib le interfejsosqi; le teksturi ačhile ande aver čhib si lime avri.

- 1.1.0 — 2026-10-14: Backup thaj etiketo le datenge (fff-kit).

- 1.0.0 — 2026-10-12: e versia thaj e data le palutne nevipnaski sikavenpe ando aplikacia (angluni numerime versia).

Runda 7:
- **Ladžardo o brojači "Pages surveyed":** genelas sako pagina-rodipe (vi le 404, redirekti thaj alias sar `/b` → `/b/`); akana genel numa le pagine čačes genle, jekhvar pe sako finalo URL (pe jekh testosko site le 3 pagina, 1 phago link thaj 2 redirekti, sikavelas 6; akana 3). O limito "max pages" ačhel pe o numero le rodipengo.
- **Explikativo nota kana le rezultati si "nenagenle":** te Surveyor si putrdo andar `file://` (vaj le linkura le isto origine našti ovel genle pal CORS), jekh nota ikljol tela o rezumato so phenel kaj kala linkura si "Uncertain", na phagle, thaj sar te ovel lime čače stari (servindoj les andar o site so dikhelpe / `http://localhost`).
- **Dikhle redirekti:** le linkura so ankaladon palal jekh redirekto sikaven "HTTP 200 · redirects to …" (vi ando CSV / Copy report).
- O CSP hash le skriptoskoro sas kalkulime pale. axe-core: 0 violacie ko 1280 thaj 360 px.
- **Dikhle le anchori andre ando pagina:** le linkura `#section` si kompariime le atributenca `id`/`name` ando pagina so sas genli (Paste thaj live modura); jekh nesikavno anchor ikljol sar "Washed out", tipo "anchor". `#` thaj `#top` si sigurno valide; ando live mod vi `other-page#part` si dikhlo te kodo pagina sas genli. Le JavaScript-eha kerde anchori na dikhenpe. Le linkura `#…` bi baza URL na ikljon maj but sar "unparseable".
- Automatiko parni tema (`prefers-color-scheme: light`; o kalo ačhel implicito) thaj jekh stilo le printiripnaske (printilpe numa e lista le rezultatengi).
- O CSP hash le skriptoskoro sas kalkulime pale. axe-core: 0 violacie ko 1280 thaj 360 px, ande duj temi.

Runda 5:
- Le linkura numa le fragmentoskere (`#top`, `page#section` ka e isto pagina) na genenpe maj but sar dromura (thaj ando runda 6 si dikhle sar anchori); le variante le isto URL le diferito fragmentoha si jekhvar ande jekh dromo.
- Le linkura ko isto origine le site-eha so dikhelpe, ama le ankaladipa lengere našti ovel genle andar e akanutni pagina (Paste mod vaj `file://`, bi CORS) ikljon akana sar "Uncertain — same site, status unreadable from this page (CORS/file://)", na sar "cross-origin". O limito ačhel: jekh 404 našti ovel dikhlo bi CORS vaj bi servipe e Surveyor andar o isto origine.
- O CSP hash le skriptoskoro sas kalkulime pale. axe-core: 0 violacie ko 1280 thaj 360 px.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

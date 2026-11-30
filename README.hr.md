# Surveyor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna. **Izvan mreže:** ne — provjera poveznica zahtijeva internet i kontaktira poslužitelje iz vašeg preglednika (vidi „Privatnost i mreža“); sučelje, izvozi i prateća skripta rade bez ikakvog našeg poslužitelja.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Provjera poveznica za web-stranice, u jednoj jedinoj HTML datoteci. Sučelje ima **8 jezika** (RO, EN, FR, IT, ES, PT, DE, HU); dokumentacija (ova datoteka) je na engleskom.

**Uživo:** https://chiuta.github.io/Surveyor/

![Snimka zaslona (pokrenuto na lokalnoj testnoj stranici)](screenshot.en.png)

## Što je to

Surveyor uzima početnu stranicu, čita poveznice `<a href>` (i, po želji, slike `<img src>`), pretražuje stranice istog izvora i provjerava odgovara li svaka adresa. Rezultate je moguće filtrirati, kopirati kao tekstualno izvješće ili izvesti kao CSV. Nema poslužitelja, analitike ni kolačića i ne sprema ništa između posjeta.

**Važno:** to nije alat „samo lokalno“. Da bi provjerio poveznicu, vaš preglednik šalje zahtjev toj poveznici, uključujući vanjske stranice (vidi „Privatnost i mreža“).

## Značajke

Provjereno u kodu i u preglednicima bez grafičkog sučelja (Chromium/Playwright) na lokalnoj testnoj stranici:

- Dva načina: **Pregled žive URL adrese** (preuzima početnu stranicu i stranice istog izvora) i **Zalijepi HTML stranice** (čita poveznice iz zalijepljenog HTML-a, uz neobveznu osnovnu URL adresu za relativne poveznice; poštuje `<base href>`).
- Postavke: najveći broj stranica (1–200, zadano 25), dubina (1–10, zadano 3), provjera slika. Pretražuju se samo stranice istog izvora; vanjske se poveznice samo provjeravaju, nikada ne pretražuju.
- Četiri stanja: **Prohodna**, **Izblijedjela**, **Nesigurna**, **Preskočena** (vidi „Ograničenja“). Filtri po stanju, popis stranica koje sadrže svaku poveznicu.
- Zahtjevi s vremenskim ograničenjem (9 s za provjere, 15 s za stranicu); kod 400/403/405/501 na `HEAD` ponovno pokušava s `GET`.
- Gumb **Zaustavi**: prekida sve zahtjeve u tijeku; sve što nije provjereno prikazuje se kao „preskočeno / zaustavljeno“.
- Ograničenja: najviše 4 paralelne provjere, s pauzom od 250 ms između serija; najviše 3000 različitih adresa po pokretanju; prikazuje se prvih 500 redaka (CSV sadrži sve).
- **Kopiraj izvješće** (tekst) i **Izvezi CSV**. U CSV-u se ćelije koje počinju znakovima `=`, `+`, `-`, `@`, TAB ili CR ispred opskrbljuju apostrofom (to sprječava izvršavanje formula u Excelu/Calcu); datoteka ima UTF-8 BOM.
- Poveznice `javascript:`, `data:`, `mailto:` itd. prikazuju se kao tekst, a ne kao poveznice na koje se može kliknuti.
- Sidra unutar stranice (`#section`) provjeravaju se lokalno prema atributima `id`/`name` u pročitanom ili zalijepljenom HTML-u — jedina vrsta „neispravne poveznice“ koja se može pouzdano otkriti i u načinu Zalijepi / `file://`.
- Svijetla tema na zahtjev (postavka sustava) i stil za ispis.
- Pristupačnost: kartice s navigacijom strelicama/Home/End, `aria-selected`, traka napretka s `role="progressbar"`, vidljiv fokus.
- **Karta web-mjesta (2.0.0):** nakon pregleda interaktivni graf unutarnjih poveznica prikazuje dubinu klikova od početne stranice; dva se skeniranja mogu usporediti (prethodno pokretanje ili skeniranje spremljeno kao JSON): stranice i poveznice koje su se pojavile ili nestale, promijenjena stanja. Ništa se ne čuva između posjeta osim ako ne spremite datoteku.
- **Stranice siročad, hreflang, tekst poveznica, Sitemap XML:** po želji čita `sitemap.xml` (jedan dodatni zahtjev, prema zadanim postavkama isključen) kako bi pronašao stranice na koje ništa ne vodi; provjerava hreflang (kod, samoreferenciranje, povratna poveznica) i prazan ili generički tekst poveznica; izvozi Sitemap XML iz pročitanih stranica (bez izmišljenih podataka).

## Korisnički vodič

1. Otvorite stranicu (ili `index.html` lokalno).
2. **Pregled žive URL adrese**: unesite adresu `http(s)://…` svoje stranice i pritisnite **Start survey**. Najpouzdanije je kada se Surveyor poslužuje s **istog izvora** kao stranica koja se provjerava; u protivnom stranica mora slati CORS zaglavlja (`Access-Control-Allow-Origin`), uključujući i kod odgovora s pogreškom. Ako se početna stranica ne može pročitati, vidjet ćete poruku.
3. **Zalijepi HTML stranice**: zalijepite izvorni kôd stranice (View Source), po želji ispunite osnovnu URL adresu i pritisnite **Check these links**.
4. Pratite napredak; **Zaustavi** prekida pokretanje.
5. Filtrirajte po stanju i otvorite „Referenced on N pages“ da biste vidjeli gdje poveznicu treba ispraviti.
6. **Kopiraj izvješće** kopira sažetak „izblijedjelih“ poveznica; **Izvezi CSV** preuzima sve rezultate.

## Pratitelj za vanjske poveznice (2.1.0)

Preglednik ne može čitati stanje vanjskih poveznica (CORS), pa ih Surveyor označava kao **Nesigurne**. Gumb **Export external links (.txt)** zapisuje te adrese, jednu po retku; neobvezna skripta [`companion/surveyor-companion.mjs`](companion/surveyor-companion.mjs) (Node 18+, **bez ovisnosti**, bez telemetrije, MIT) zatim ih provjerava s vašeg računala, gdje CORS ne vrijedi:

```
node companion/surveyor-companion.mjs surveyor-external-links-2026-10-27.txt --only-problems
node companion/surveyor-companion.mjs surveyor-report.csv --format json --out result.json   # it also reads Surveyor's CSV
```

Prijavljuje `ok`, `moved` (trajno preusmjeravanje), `uncertain` (401/403/429: često blokiranje botova, provjerite ručno) i `broken` (404/410/5xx/DNS/istek vremena), pošteno se predstavlja u User-Agentu, pravi pauze između zahtjeva prema istom poslužitelju i ne čita `robots.txt`: koristite ga samo za vlastite stranice ili uz pristanak vlasnika. **Status: eksperimentalno; testirano samo na lokalnim testnim poslužiteljima, ne na stvarnim stranicama trećih strana.** Nije [Trade-Free-Link-Guardian](https://github.com/chiuta/Trade-Free-Link-Guardian): to je dodatak za WordPress koji po rasporedu prati poveznice vaše WordPress stranice; Surveyor provjerava bilo koju stranicu na zahtjev, a pratitelj samo dopunjuje vanjske poveznice.

Jezici sučelja: rumunjski je potpun jezik koji se može odabrati (i zadani je kada preglednik prijavi `ro`). Tekst **Kopiraj izvješće** (naslov, brojke, napomene) preveden je na svih 8 jezika sučelja (2.2.0; strojni prijevod za FR/IT/ES/PT/DE/HU, bez provjere izvornih govornika). Nazivi stupaca u CSV-u namjerno ostaju na engleskom (strojni format).

## Privatnost i mreža

- **Pohrana:** nikakva. Ne koristi `localStorage`, `sessionStorage`, IndexedDB ni kolačiće.
- **Vanjski poslužitelji koje stranica učitava:** nijedan (bez CDN-a, fontova ili vanjskih skripti). CSP u `<meta>` dopušta skriptu samo prema sažetku (hash) i `http(s)` veze.
- **Što šalje:** za svaku provjeravanu adresu vaš preglednik šalje zahtjev `HEAD` (ponekad `GET`) poslužitelju te adrese. To uključuje **vanjske stranice**: one vide vašu IP adresu i uobičajena zaglavlja preglednika (User-Agent). Zahtjevi se šalju s `referrerPolicy: no-referrer` (bez zaglavlja Referer) i, prema trećim stranama, bez kolačića. Zahtjevi prema stranici koja se provjerava mogu sadržavati zaglavlje `Origin` s izvorom stranice na kojoj je Surveyor smješten. U načinu „žive URL adrese“ pretraživane se stranice preuzimaju u cijelosti.
- **Što se NE događa:** nema poziva autoru ni poslužitelju aplikacije; izvješća (Kopiraj/CSV) ostaju u vašem pregledniku dok ih sami ne spremite ili zalijepite.
- **HTML primljen od trećih strana:** preuzete ili zalijepljene stranice obrađuju se pomoću `DOMParser` (neaktivan dokument: ne izvršavaju se skripte, ne učitavaju se podresursi). Adrese prikazane u rezultatima su escapeane, a samo one `http(s)` postaju poveznice (`rel="noopener noreferrer"`).

### Etika i uljudnost

Provjeravajte samo vlastite stranice ili one za koje imate dopuštenje. Surveyor **ne čita `robots.txt`** i ne ograničava zahtjeve po poslužitelju osim 4 paralelna s pauzama; nije predviđen za pretraživanje stranica trećih strana. Zaustavite pokretanje ako se poslužitelj uspori. Poštujte uvjete korištenja stranica koje provjeravate.

## Ograničenja i upozorenja

- **Vanjske poveznice ne mogu se potvrditi.** Preglednik skriva HTTP stanje odgovora s drugog izvora (CORS): vanjska poveznica koja odgovara, čak i s 404, pojavljuje se kao **Nesigurna**. Surveyor pronalazi samo nedostupne poslužitelje (DNS, odbijena veza, istek vremena), ne i mrtve stranice na tuđim stranicama. Može biti primamljivo čitati „Prohodna“ = dobro; za vanjske poveznice to se stanje nikada ne pojavljuje.
- **„Izblijedjela“ kod vanjskih poveznica može biti lažna uzbuna:** proširenja/blokatori oglasa, VPN, vatrozid, miješani sadržaj (provjera `http://` stranice s `https://` stranice) izgledaju isto kao „nedostupna“. Provjerite ponovno prije izmjene stranica.
- Ako je čitanje putem CORS-a blokirano za poveznicu na „unutarnji“ izvor, rezultat pada na „Nesigurna“ (ne „Izblijedjela“) kada poslužitelj odgovara.
- Čita samo statički HTML: poveznice generirane JavaScriptom (SPA), `srcset`, `<link>`, skripte, CSS stilovi, iframeovi i atributi `data-src` ne vide se. `www.example.com` i `example.com` različiti su izvori (drugi se tretira kao vanjski).
- Stranice veće od 5 MB (prema `Content-Length`) ne pretražuju se; ograničenja: 200 stranica, 3000 adresa.
- Rezultati su trenutačna snimka; stranica koja odgovara sporo ili s ograničavanjem brzine može dati „isteklo vrijeme“.
- Osobni projekt, nudi se „kakav jest“, bez jamstava.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Stranica se pokreće bez interneta, ali provjera poveznica zahtijeva mrežu. S `file://` način „žive URL adrese“ radi samo sa stranicama koje dopuštaju CORS.

## Licencija

MIT — vidi datoteku `LICENSE`. Navedeno u zaglavlju datoteke `index.html` i u podnožju stranice.

## Povijest / Dnevnik promjena

### 2.1.0 — 2026-10-27
- Gumb „Export external links“, `companion/surveyor-companion.mjs`, retci statusa/izvan mreže, `CHANGELOG.md`. Prethodno: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: ciljevi dodira i najmanja veličina teksta.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga

### 1.2.2 — 2026-10-22
- Mobilni uređaji: nema teksta ispod 12 px i ciljevi dodira od najmanje 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Ispravci prijevoda: naslov stranice i meta oznake sada prate jezik sučelja; uklonjeni su zaostali tekstovi na pogrešnom jeziku.

- 1.1.0 — 2026-10-14: Sigurnosna kopija i označavanje podataka (fff-kit).

- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (prva numerirana verzija).

Runda 7:
- **Ispravljen brojač „Pages surveyed“:** brojao je svaki zahtjev za stranicom (uključujući 404, preusmjeravanja i aliase poput `/b` → `/b/`); sada broji samo stranice koje su doista pročitane, jednom po konačnoj URL adresi (na testnoj stranici s 3 stranice, 1 neispravnom poveznicom i 2 preusmjeravanja prikazivao je 6; sada 3). Ograničenje „max pages“ ostaje na broju zahtjeva.
- **Objašnjavajuća napomena kada su rezultati „nečitljivi“:** ako se Surveyor otvori s `file://` (ili se poveznice istog izvora ne mogu čitati zbog CORS-a), ispod sažetka pojavljuje se napomena da su te poveznice „Nesigurne“, a ne neispravne, te kako dobiti stvarna stanja (posluživanjem s stranice koja se provjerava / `http://localhost`).
- **Vidljiva preusmjeravanja:** poveznice koje odgovaraju nakon preusmjeravanja prikazuju „HTTP 200 · redirects to …“ (također u CSV-u / Kopiraj izvješće).
- Hash skripte u CSP-u ponovno je izračunat. axe-core: 0 povreda pri 1280 i 360 px.
- **Provjerena sidra unutar stranice:** poveznice `#section` uspoređuju se s atributima `id`/`name` u pročitanoj stranici (načini Zalijepi i uživo); sidro koje nedostaje pojavljuje se kao „Izblijedjela“, vrste „anchor“. `#` i `#top` uvijek su valjani; u načinu uživo provjerava se i `other-page#part` ako je ta stranica pročitana. Sidra generirana JavaScriptom ne vide se. Poveznice `#…` bez osnovne URL adrese više se ne prikazuju kao „unparseable“.
- Automatska svijetla tema (`prefers-color-scheme: light`; tamna ostaje zadana) i stil za ispis (ispisuje se samo popis rezultata).
- Hash skripte u CSP-u ponovno je izračunat. axe-core: 0 povreda pri 1280 i 360 px, u obje teme.

Runda 5:
- Poveznice samo s fragmentom (`#top`, `page#section` na istu stranicu) više se ne broje kao rute (a u rundi 6 provjeravaju se kao sidra); varijante iste URL adrese s različitim fragmentom spajaju se u jednu rutu.
- Poveznice na istom izvoru kao stranica koja se provjerava, ali čije odgovore trenutačna stranica ne može pročitati (način Zalijepi ili `file://`, bez CORS-a), sada se prikazuju kao „Nesigurna — ista stranica, stanje nečitljivo s ove stranice (CORS/file://)“, a ne kao „cross-origin“. Ograničenje ostaje: 404 se ne može otkriti bez CORS-a ili bez posluživanja Surveyora s istog izvora.
- Hash skripte u CSP-u ponovno je izračunat. axe-core: 0 povreda pri 1280 i 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

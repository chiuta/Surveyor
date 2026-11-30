# Surveyor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila. **Senrete:** ne — kontrolo de ligiloj postulas interreton kaj kontaktas la gastigantojn de via retumilo (vidu “Privateco kaj reto”); la interfaco, la eksportoj kaj la akompana skripto funkcias sen iu ajn servilo de ni.

Lingvoj de la interfaco: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kontrolilo de ligiloj por retejoj, en unu sola HTML-dosiero. La interfaco havas **8 lingvojn** (RO, EN, FR, IT, ES, PT, DE, HU); la dokumentaro (ĉi tiu dosiero) estas en la angla.

**Vive:** https://chiuta.github.io/Surveyor/

![Ekrankopio (funkcianta en loka provreteja)](screenshot.en.png)

## Kio ĝi estas

Surveyor prenas komencan paĝon, legas la ligilojn `<a href>` (kaj, laŭvole, la bildojn `<img src>`), trairas la paĝojn de la sama deveno (same origin) kaj kontrolas ĉu ĉiu adreso respondas. La rezultojn eblas filtri, kopii kiel tekstan raporton aŭ eksporti kiel CSV. Ĝi ne havas servilon, analizilon, kuketojn kaj konservas nenion inter vizitoj.

**Grave:** ĝi ne estas ilo “nur loka”. Por kontroli ligilon, via retumilo sendas peton al tiu ligilo, inkluzive al eksteraj retejoj (vidu “Privateco kaj reto”).

## Funkcioj

Kontrolite en la kodo kaj en senkapa retumilo (headless; Chromium/Playwright) en loka provretejo:

- Du reĝimoj: **Esplori vivan URL-on** (elŝutas la komencan paĝon kaj la paĝojn de la sama deveno) kaj **Alglui paĝan HTML-on** (legas la ligilojn el la algluita HTML, kun laŭvola baza URL por relativaj ligiloj; respektas `<base href>`).
- Agordoj: maksimuma nombro de paĝoj (1–200, defaŭlte 25), profundo (1–10, defaŭlte 3), kontrolo de bildoj. Nur paĝoj de la sama deveno estas trairataj; eksteraj ligiloj nur estas kontrolataj, neniam trairataj.
- Kvar statoj: **Trapasebla** (Passable), **Elmetita** (Washed out), **Necerta** (Uncertain), **Preterlasita** (Skipped) (vidu “Limigoj”). Filtriloj laŭ stato, listo de la paĝoj kiuj enhavas ĉiun ligilon.
- Petoj kun tempolimo (9 s por kontroloj, 15 s por paĝo); ĉe 400/403/405/501 al `HEAD`, reprovas per `GET`.
- Butono **Haltigi**: interrompas ĉiujn petojn en progreso; kio ne estis kontrolita aperas kiel “preterlasita / haltigita”.
- Limoj: maksimume 4 paralelaj kontroloj, kun paŭzo de 250 ms inter grupoj; maksimume 3000 malsamaj adresoj por ĉiu ruligo; la unuaj 500 vicoj estas montrataj (la CSV enhavas ĉion).
- **Kopii raporton** (teksto) kaj **Eksporti CSV**. En la CSV, ĉeloj kiuj komenciĝas per `=`, `+`, `-`, `@`, TAB aŭ CR ricevas apostrofon antaŭe (tio malhelpas plenumon de formuloj en Excel/Calc); la dosiero havas UTF-8 BOM.
- Ligiloj `javascript:`, `data:`, `mailto:` ktp. aperas kiel teksto, ne kiel alklakeblaj ligiloj.
- Ankroj ene de la paĝo (`#section`) estas kontrolataj loke kontraŭ la atributoj `id`/`name` en la legita aŭ algluita HTML — la sola speco de “rompita ligilo” kiun eblas fidinde detekti ankaŭ en reĝimo Alglui / `file://`.
- Hela temo laŭpete (sistema prefero) kaj presostilo.
- Alirebleco: langetoj kun sagoj/Home/End, `aria-selected`, progresbreto kun `role="progressbar"`, videbla fokuso.
- **Retejmapo (2.0.0):** post esplorado, interaga grafeo de internaj ligiloj montras la profundon de klakoj ekde la komenca paĝo; du skanadoj povas esti komparataj (la antaŭa ruligo, aŭ skanado konservita kiel JSON): paĝoj kaj ligiloj kiuj aperis aŭ malaperis, ŝanĝitaj statoj. Nenio estas konservata inter vizitoj krom se vi konservas la dosieron.
- **Orfaj paĝoj, hreflang, ligteksto, Sitemap XML:** laŭvole legas `sitemap.xml` (unu plia peto, defaŭlte malŝaltita) por trovi paĝojn al kiuj nenio ligas; kontrolas hreflang (kodo, mem-referenco, revena ligilo) kaj malplenan aŭ ĝeneralan ligtekston; eksportas Sitemap XML el la legitaj paĝoj (sen elpensitaj datumoj).

## Gvidilo por uzado

1. Malfermu la paĝon (aŭ `index.html` loke).
2. **Esplori vivan URL-on:** enmetu la adreson `http(s)://…` de via retejo kaj premu **Komenci esploradon**. Plej fidinde estas kiam Surveyor estas servata de la **sama deveno** kiel la kontrolata retejo; alie la retejo devas sendi CORS-kapojn (`Access-Control-Allow-Origin`), ankaŭ en erarrespondoj. Se la komenca paĝo ne povas esti legita, vi vidos mesaĝon.
3. **Alglui paĝan HTML-on:** algluu la fonton de la paĝo (View Source), laŭvole plenigu la bazan URL-on kaj premu **Kontroli ĉi tiujn ligilojn**.
4. Sekvu la progreson; **Haltigi** interrompas la ruligon.
5. Filtru laŭ stato kaj malfermu “Referencita en N paĝoj” por vidi kie la ligilo devas esti korektita.
6. **Kopii raporton** kopias resumon de la “elmetitaj” ligiloj; **Eksporti CSV** elŝutas ĉiujn rezultojn.

## Akompano por eksteraj ligiloj (2.1.0)

La retumilo ne povas legi la staton de eksteraj ligiloj (CORS), tial Surveyor markas ilin **Necerta**. La butono **Eksporti eksterajn ligilojn (.txt)** skribas tiujn adresojn po unu en linio; la laŭvola skripto [`companion/surveyor-companion.mjs`](companion/surveyor-companion.mjs) (Node 18+, **sen dependecoj**, sen telemetrio, MIT) poste kontrolas ilin el via maŝino, kie CORS ne validas:

```
node companion/surveyor-companion.mjs surveyor-external-links-2026-10-27.txt --only-problems
node companion/surveyor-companion.mjs surveyor-report.csv --format json --out result.json   # it also reads Surveyor's CSV
```

Ĝi raportas `ok`, `moved` (konstanta alidirektado), `uncertain` (401/403/429: ofte blokado de robotoj, kontrolu mane) kaj `broken` (404/410/5xx/DNS/tempolimo), sincere identigas sin en la User-Agent, faras paŭzojn inter petoj al la sama gastiganto kaj ne legas `robots.txt`: uzu ĝin nur por viaj propraj retejoj aŭ kun konsento de la posedanto. **Stato: eksperimenta; provita nur kontraŭ lokaj provservriloj, ne kontraŭ realaj retejoj de triaj personoj.** Ĝi ne estas [Trade-Free-Link-Guardian](https://github.com/chiuta/Trade-Free-Link-Guardian): tiu estas WordPress-kromaĵo kiu laŭhorare gardas la ligilojn de via WordPress-retejo; Surveyor kontrolas ajnan retejon laŭpete, kaj la akompano nur kompletigas la eksterajn ligilojn.

Lingvoj de la interfaco: la rumana estas plena, elektebla lingvo (kaj la defaŭlta kiam la retumilo raportas `ro`). La teksto de **Kopii raporton** (titolo, nombroj, notoj) estas tradukita al ĉiuj 8 lingvoj de la interfaco (2.2.0; maŝina traduko por FR/IT/ES/PT/DE/HU, ne reviziita de denaskaj parolantoj). La nomoj de la CSV-kolumnoj intence restas anglaj (maŝina formato).

## Privateco kaj reto

- **Konservado:** neniu. Ĝi ne uzas `localStorage`, `sessionStorage`, IndexedDB nek kuketojn.
- **Eksteraj gastigantoj ŝargitaj de la paĝo:** neniuj (neniu CDN, tiparoj aŭ eksteraj skriptoj). La CSP en la `<meta>` permesas la skripton nur per haketo kaj konektojn `http(s)`.
- **Kion ĝi sendas:** por ĉiu kontrolata adreso, via retumilo sendas peton `HEAD` (foje `GET`) al la gastiganto de tiu adreso. Tio inkluzivas **eksterajn retejojn**: ili vidas vian IP-adreson kaj la kutimajn kapojn de la retumilo (User-Agent). La petoj estas faritaj kun `referrerPolicy: no-referrer` (sen kapo Referer) kaj, al triaj partioj, sen kuketoj. Petoj al la kontrolata retejo povas inkluzivi la kapon `Origin` kun la deveno de la paĝo kie Surveyor estas gastigata. En reĝimo “viva URL” la trairataj paĝoj estas elŝutataj tute.
- **Kio NE okazas:** neniu alvoko al la aŭtoro aŭ al aplika servilo; la raportoj (Kopii/CSV) restas en via retumilo ĝis vi mem konservos aŭ algluos ilin.
- **HTML ricevita de triaj partioj:** elŝutitaj aŭ algluitaj paĝoj estas analizataj per `DOMParser` (inerta dokumento: neniuj skriptoj plenumiĝas, neniuj subrimedoj ŝargiĝas). La adresoj montrataj en la rezultoj estas eskapitaj (escaped), kaj nur tiuj kun `http(s)` fariĝas ligiloj (`rel="noopener noreferrer"`).

### Etiko kaj ĝentileco

Kontrolu nur viajn proprajn retejojn aŭ tiujn por kiuj vi havas permeson. Surveyor **ne legas `robots.txt`** kaj ne limigas petojn por gastiganto preter la 4 paralelaj kun paŭzoj; ĝi ne estas desegnita por trairi retejojn de triaj personoj. Haltigu la ruligon se servilo malrapidiĝas. Respektu la kondiĉojn de la retejoj kiujn vi kontrolas.

## Limigoj kaj avertoj

- **Eksteraj ligiloj ne povas esti konfirmataj.** La retumilo kaŝas la HTTP-staton de respondoj de alia deveno (CORS): ekstera ligilo kiu respondas, eĉ per 404, aperas kiel **Necerta**. Surveyor trovas nur nealireblajn gastigantojn (DNS, rifuzita konekto, tempolimo), ne mortintajn paĝojn en fremdaj retejoj. Povas esti tente legi “Trapasebla” = bone; por eksteraj ligiloj tiu stato neniam aperas.
- **“Elmetita” ĉe eksteraj ligiloj povas esti falsa alarmo:** etendaĵoj/reklamblokiloj, VPN, fajroŝirmilo, miksita enhavo (kontrolo de `http://` retejo el `https://` paĝo) aspektas same kiel “nealirebla”. Kontrolu denove antaŭ ol ŝanĝi paĝojn.
- Se CORS-legado estas blokita por ligilo de “interna” deveno, la rezulto falas al “Necerta” (ne “Elmetita”) kiam la gastiganto respondas.
- Ĝi legas nur statikan HTML: ligiloj generitaj de JavaScript (SPA), `srcset`, `<link>`, skriptoj, CSS-stiloj, iframe-oj kaj atributoj `data-src` ne estas viditaj. `www.example.com` kaj `example.com` estas malsamaj devenoj (la dua estas traktata kiel ekstera).
- Paĝoj pli grandaj ol 5 MB (laŭ `Content-Length`) ne estas trairataj; limoj: 200 paĝoj, 3000 adresoj.
- La rezultoj estas momentfoto; retejo kiu respondas malrapide aŭ kun rapideclimigo (rate limiting) povas doni “tempolimon”.
- Persona projekto, proponata “kiel estas”, sen garantioj.

## Ruligo loke / senrete

Elŝutu `index.html` kaj malfermu ĝin en la retumilo. La paĝo ekfunkcias sen interreto, sed kontrolo de ligiloj postulas reton. El `file://` la reĝimo “viva URL” funkcias nur kun retejoj kiuj permesas CORS.

## Licenco

MIT — vidu la dosieron `LICENSE`. Deklarita en la kapo de la dosiero `index.html` kaj en la piedo de la paĝo.

## Historio / Ŝanĝprotokolo

### 2.1.0 — 2026-10-27
- Butono “Eksporti eksterajn ligilojn”, `companion/surveyor-companion.mjs`, linioj de stato/senrete, `CHANGELOG.md`. Antaŭe: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma grandeco de teksto.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.2 — 2026-10-22
- Poŝtelefono: neniu teksto sub 12 px kaj tuŝceloj de almenaŭ 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Tradukaj korektoj: la titolo de la paĝo kaj la meta-etikedoj nun sekvas la lingvon de la interfaco; forigitaj restaĵoj de teksto en malĝusta lingvo.

- 1.1.0 — 2026-10-14: Sekurkopio kaj etikedado de datumoj (fff-kit).

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (unua numerita versio).

Raŭndo 7:
- **Korektita la nombrilo “Esploritaj paĝoj”:** ĝi kalkulis ĉiun paĝpeton (inkluzive 404, alidirektojn kaj kromnomojn kiel `/b` → `/b/`); nun ĝi kalkulas nur efektive legitajn paĝojn, unufoje por ĉiu fina URL (en provretejo kun 3 paĝoj, 1 rompita ligilo kaj 2 alidirektoj ĝi montris 6; nun 3). La limo “maks. paĝoj” restas ĉe la nombro de petoj.
- **Klariga noto kiam la rezultoj estas “nelegeblaj”:** se Surveyor estas malfermita el `file://` (aŭ ligiloj de la sama deveno ne povas esti legitaj pro CORS), sub la resumo aperas noto dirante ke tiuj ligiloj estas “Necertaj”, ne rompitaj, kaj kiel akiri realajn statojn (servi ĝin el la kontrolata retejo / `http://localhost`).
- **Videblaj alidirektoj:** ligiloj kiuj respondas post alidirekto montras “HTTP 200 · alidirektas al …” (ankaŭ en la CSV / Kopii raporton).
- La CSP-haketo de la skripto estis rekalkulita. axe-core: 0 malobservoj ĉe 1280 kaj 360 px.
- **Ankroj ene de la paĝo kontrolataj:** ligiloj `#section` estas komparataj kun la atributoj `id`/`name` en la legita paĝo (reĝimoj Alglui kaj viva); mankanta ankro aperas kiel “Elmetita”, tipo “anchor”. `#` kaj `#top` ĉiam validas; en viva reĝimo ankaŭ `other-page#part` estas kontrolata se tiu paĝo estis legita. Ankroj generitaj de JavaScript ne estas viditaj. Ligiloj `#…` sen baza URL ne plu aperas kiel “neanalizeblaj”.
- Aŭtomata hela temo (`prefers-color-scheme: light`; la malhela restas la defaŭlta) kaj presostilo (nur la listo de rezultoj estas presata).
- La CSP-haketo de la skripto estis rekalkulita. axe-core: 0 malobservoj ĉe 1280 kaj 360 px, en ambaŭ temoj.

Raŭndo 5:
- Ligiloj nur kun fragmento (`#top`, `page#section` al la sama paĝo) ne plu estas kalkulataj kiel itineroj (kaj en raŭndo 6 ili estas kontrolataj kiel ankroj); variantoj de la sama URL kun malsama fragmento estas kunfanditaj en unu itineron.
- Ligiloj de la sama deveno kiel la kontrolata retejo, sed kies respondoj ne povas esti legitaj el la nuna paĝo (reĝimo Alglui aŭ `file://`, sen CORS), nun aperas kiel “Necerta — sama retejo, stato nelegebla el ĉi tiu paĝo (CORS/file://)”, ne “cross-origin”. La limigo restas: 404 ne povas esti detektita sen CORS aŭ sen servi Surveyor el la sama deveno.
- La CSP-haketo de la skripto estis rekalkulita. axe-core: 0 malobservoj ĉe 1280 kaj 360 px.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

# Surveyor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.3 · **Postremo renovatum:** 2026-11-22

**Status:** stabilis. **Sine rete:** minime — nexuum probatio interrete eget et hospites ex navigatro tuo adit (vide “Secretum et rete”); interfacies, exportationes et scriptum comitans sine ullo servitore nostro operantur.

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Probator nexuum pro locis interretialibus, in uno tantum fasciculo HTML. Interfacies **8 linguas** habet (RO, EN, FR, IT, ES, PT, DE, HU); documenta (hic fasciculus) Anglice scripta sunt.

**In vivo:** https://chiuta.github.io/Surveyor/

![Imago pulpiti (in loco probationis locali operans)](screenshot.en.png)

## Quid sit

Surveyor paginam initialem accipit, nexus `<a href>` legit (et, si vis, imagines `<img src>`), paginas eiusdem originis (same origin) peragrat et probat num quaeque inscriptio respondeat. Eventa filtrari, ut relatio textualis exscribi, vel in formam CSV exportari possunt. Servitorem, analytica, crustula non habet, et nihil inter visitationes servat.

**Magni momenti:** instrumentum “tantum locale” non est. Ad nexum probandum, navigatrum tuum petitionem ad illum nexum mittit, etiam ad loca externa (vide “Secretum et rete”).

## Facultates

In codice et in navigatro sine capite (headless; Chromium/Playwright) in loco probationis locali comprobatae:

- Duo modi: **Perscrutari URL vivum** (paginam initialem et paginas eiusdem originis deducit) et **Inserere HTML paginae** (nexus ex HTML inserto legit, cum URL basi optionali pro nexibus relativis; `<base href>` observat).
- Optiones: maximus paginarum numerus (1–200, praedefinitus 25), profunditas (1–10, praedefinita 3), probatio imaginum. Tantum paginae eiusdem originis peragrantur; nexus externi tantum probantur, numquam peragrantur.
- Quattuor status: **Pervium** (Passable), **Elutum** (Washed out), **Incertum** (Uncertain), **Praetermissum** (Skipped) (vide “Limites”). Filtra secundum statum, index paginarum quae quemque nexum continent.
- Petitiones cum termino temporis (9 s pro probationibus, 15 s pro pagina); si ad `HEAD` 400/403/405/501 respondetur, iterum cum `GET` temptat.
- Bottonus **Siste**: omnes petitiones in cursu interrumpit; quae probata non sunt ut “praetermissa / sistita” apparent.
- Limites: maxime 4 probationes parallelae, cum intervallo 250 ms inter greges; maxime 3000 inscriptiones diversae in unoquoque cursu; primi 500 ordines monstrantur (CSV omnia continet).
- **Exscribe relationem** (textus) et **Exporta CSV**. In CSV cellae a `=`, `+`, `-`, `@`, TAB vel CR incipientes apostrophum praepositum accipiunt (hoc formularum exsecutionem in Excel/Calc impedit); fasciculus UTF-8 BOM habet.
- Nexus `javascript:`, `data:`, `mailto:` etc. ut textus apparent, non ut nexus clicabiles.
- Ancorae intra paginam (`#section`) localiter probantur contra attributa `id`/`name` in HTML lecto vel inserto — unicum genus “nexus fracti” quod etiam in modo Inserendi / `file://` certo deprehendi potest.
- Thema clarum ad petitionem (praeferentia systematis) et stilus ad imprimendum.
- Accessibilitas: tabulae cum sagittis/Home/End, `aria-selected`, vitta progressus cum `role="progressbar"`, focus conspicuus.
- **Tabula loci (2.0.0):** post perscrutationem, graphum interactivum nexuum internorum profunditatem clicationum a pagina initiali monstrat; duae perscrutationes comparari possunt (cursus praecedens, vel perscrutatio ut JSON servata): paginae et nexus qui apparuerunt vel evanuerunt, status mutati. Nihil inter visitationes servatur, nisi fasciculum ipse servaveris.
- **Paginae orbae, hreflang, textus nexus, Sitemap XML:** si vis, `sitemap.xml` legit (una petitio additicia, praedefinite dissoluta) ut paginas inveniat ad quas nihil ducit; hreflang probat (codex, relatio ad se ipsam, nexus reciprocus) et textum nexus vacuum vel genericum; Sitemap XML ex paginis lectis exportat (sine datis confictis).

## Ductus usus

1. Aperi paginam (vel `index.html` localiter).
2. **Perscrutari URL vivum:** inscriptionem `http(s)://…` loci tui insere et preme **Incipe perscrutationem**. Certissimum est cum Surveyor ex **eadem origine** ac locus probatus praebetur; alioqui locus capita CORS (`Access-Control-Allow-Origin`) mittere debet, etiam in responsis erroris. Si pagina initialis legi non potest, nuntium videbis.
3. **Inserere HTML paginae:** insere fontem paginae (View Source), si vis URL basem imple et preme **Proba hos nexus**.
4. Progressum sequere; **Siste** cursum interrumpit.
5. Filtra secundum statum et aperi “Memoratur in N paginis” ut videas ubi nexus corrigendus sit.
6. **Exscribe relationem** summarium nexuum “elutorum” exscribit; **Exporta CSV** omnia eventa deducit.

## Comes pro nexibus externis (2.1.0)

Navigatrum statum nexuum externorum legere non potest (CORS), itaque Surveyor eos ut **Incertum** notat. Bottonus **Exporta nexus externos (.txt)** has inscriptiones singulas per lineam scribit; scriptum optionale [`companion/surveyor-companion.mjs`](companion/surveyor-companion.mjs) (Node 18+, **sine dependentiis**, sine telemetria, MIT) eos deinde ex machina tua probat, ubi CORS non valet:

```
node companion/surveyor-companion.mjs surveyor-external-links-2026-10-27.txt --only-problems
node companion/surveyor-companion.mjs surveyor-report.csv --format json --out result.json   # it also reads Surveyor's CSV
```

Refert `ok`, `moved` (redirectio perpetua), `uncertain` (401/403/429: saepe impeditio automatorum, manu proba) et `broken` (404/410/5xx/DNS/terminus temporis), in User-Agent sincere se profitetur, inter petitiones ad eundem hospitem moram interponit et `robots.txt` non legit: eo utere tantum pro locis propriis vel cum consensu domini. **Status: experimentalis; tantum contra servitores probationis locales probatus, non contra loca vera tertiorum.** Non est [Trade-Free-Link-Guardian](https://github.com/chiuta/Trade-Free-Link-Guardian): ille est additamentum WordPress quod nexus loci tui WordPress statis temporibus observat; Surveyor quemvis locum ad petitionem probat, comes autem nexus externos tantum supplet.

Linguae interfaciei: Romanica lingua plena est et eligi potest (et praedefinita, cum navigatrum `ro` nuntiat). Textus **Exscribe relationem** (titulus, numeri, notae) in omnes 8 linguas interfaciei translatus est (2.2.0; translatio automatica pro FR/IT/ES/PT/DE/HU, a locutoribus nativis non recensita). Nomina columnarum CSV de industria Anglica manent (forma machinalis).

## Secretum et rete

- **Repositio:** nulla. `localStorage`, `sessionStorage`, IndexedDB neque crustula adhibet.
- **Hospites externi a pagina onerati:** nulli (nullum CDN, nullae litterae typicae, nulla scripta externa). CSP in `<meta>` scriptum tantum per hash et nexus `http(s)` permittit.
- **Quid mittat:** pro unaquaque inscriptione probata, navigatrum tuum petitionem `HEAD` (interdum `GET`) ad hospitem illius inscriptionis mittit. Hoc **loca externa** includit: ea tuam inscriptionem IP et capita navigatri consueta (User-Agent) vident. Petitiones fiunt cum `referrerPolicy: no-referrer` (sine capite Referer) et, ad tertios, sine crustulis. Petitiones ad locum probatum caput `Origin` cum origine paginae ubi Surveyor hospitatur continere possunt. In modo “URL vivum” paginae peragratae integre deducuntur.
- **Quid NON fiat:** nulla vocatio ad auctorem vel ad servitorem applicationis; relationes (Exscribe/CSV) in navigatro tuo manent donec ipse eas serves vel insertas.
- **HTML a tertiis acceptum:** paginae deductae vel insertae per `DOMParser` resolvuntur (documentum iners: nulla scripta exsecutioni mandantur, nullae subresurses onerantur). Inscriptiones in eventis monstratae escapantur (escaped), et tantum eae cum `http(s)` fiunt nexus (`rel="noopener noreferrer"`).

### Ethica et urbanitas

Loca tantum propria proba vel ea pro quibus licentiam habes. Surveyor **`robots.txt` non legit** et petitiones per hospitem ultra 4 parallelas cum intervallis non limitat; ad loca tertiorum peragranda non destinatus est. Cursum sisti si servitor tardescit. Condiciones locorum quae probas observa.

## Limites et monita

- **Nexus externi confirmari non possunt.** Navigatrum statum HTTP responsorum ex alia origine (CORS) celat: nexus externus qui respondet, etiam cum 404, ut **Incertum** apparet. Surveyor tantum hospites inaccessibiles invenit (DNS, nexus recusatus, terminus temporis), non paginas mortuas in locis alienis. Tentare potest “Pervium” = bonum legere; pro nexibus externis ille status numquam apparet.
- **“Elutum” in nexibus externis falsum monitum esse potest:** extensiones/impeditores publicitatis, VPN, murus igneus (firewall), contentum mixtum (probatio loci `http://` ex pagina `https://`) eodem modo ac “inaccessibile” apparent. Iterum proba antequam paginas mutes.
- Si lectura CORS pro nexu in origine “interna” impeditur, eventum ad “Incertum” (non “Elutum”) descendit cum hospes respondet.
- HTML staticum tantum legit: nexus JavaScript generati (SPA), `srcset`, `<link>`, scripta, stili CSS, iframe et attributa `data-src` non videntur. `www.example.com` et `example.com` origines diversae sunt (secunda ut externa tractatur).
- Paginae maiores quam 5 MB (secundum `Content-Length`) non peragrantur; limites: 200 paginae, 3000 inscriptiones.
- Eventa imago momenti sunt; locus qui tarde respondet vel cum limitatione frequentiae (rate limiting) “terminum temporis” praebere potest.
- Opus personale, “ut est” oblatum, sine garantiis.

## Cursus localis / sine rete

Deduc `index.html` et in navigatro aperi. Pagina sine interrete incipit, sed nexuum probatio rete requirit. Ex `file://` modus “URL vivum” tantum cum locis qui CORS permittunt operatur.

## Licentia

MIT — vide fasciculum `LICENSE`. In capite fasciculi `index.html` et in pede paginae declarata.

## Historia / Index mutationum

### 2.1.0 — 2026-10-27
- Bottonus “Exporta nexus externos”, `companion/surveyor-companion.mjs`, lineae status/sine rete, `CHANGELOG.md`. Antea: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: scopi tactus et magnitudo textus minima.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking

### 1.2.2 — 2026-10-22
- Mobile: nullus textus infra 12 px et scopi tactus saltem 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Correctiones translationis: titulus paginae et tagi meta nunc linguam interfaciei sequuntur; reliquiae textuum in lingua erronea remotae.

- 1.1.0 — 2026-10-14: Copia subsidiaria et notatio datorum (fff-kit).

- 1.0.0 — 2026-10-12: versio et dies postremae renovationis in applicatione monstrantur (prima versio numerata).

Circuitus 7:
- **Numerator “Paginae perscrutatae” correctus:** omnem petitionem paginae numerabat (etiam 404, redirectiones et alias ut `/b` → `/b/`); nunc tantum paginas vere lectas numerat, semel per URL finalem (in loco probationis cum 3 paginis, 1 nexu fracto et 2 redirectionibus 6 monstrabat; nunc 3). Limes “max. paginae” in numero petitionum manet.
- **Nota explicativa cum eventa “illegibilia” sunt:** si Surveyor ex `file://` aperitur (vel nexus eiusdem originis propter CORS legi non possunt), sub summario nota apparet dicens eos nexus esse “Incertos”, non fractos, et quomodo status veri obtineri possint (praebendo ex loco probato / `http://localhost`).
- **Redirectiones conspicuae:** nexus qui post redirectionem respondent “HTTP 200 · redirigit ad …” monstrant (etiam in CSV / Exscribe relationem).
- Hash CSP scripti recomputatum est. axe-core: 0 violationes ad 1280 et 360 px.
- **Ancorae intra paginam probatae:** nexus `#section` cum attributis `id`/`name` in pagina lecta comparantur (modi Inserendi et vivus); ancora deficiens ut “Elutum” apparet, genus “anchor”. `#` et `#top` semper validae sunt; in modo vivo etiam `other-page#part` probatur si illa pagina lecta est. Ancorae JavaScript generatae non videntur. Nexus `#…` sine URL basi non iam ut “non resolubiles” apparent.
- Thema clarum automaticum (`prefers-color-scheme: light`; obscurum praedefinitum manet) et stilus ad imprimendum (tantum index eventorum imprimitur).
- Hash CSP scripti recomputatum est. axe-core: 0 violationes ad 1280 et 360 px, in utroque themate.

Circuitus 5:
- Nexus solum cum fragmento (`#top`, `page#section` ad eandem paginam) non iam ut viae numerantur (et in circuitu 6 ut ancorae probantur); variantes eiusdem URL cum fragmento diverso in unam viam coniunguntur.
- Nexus eiusdem originis ac locus probatus, quorum responsa ex pagina praesenti legi non possunt (modus Inserendi vel `file://`, sine CORS), nunc apparent ut “Incertum — idem locus, status ex hac pagina illegibilis (CORS/file://)”, non “cross-origin”. Limes manet: 404 deprehendi non potest sine CORS vel sine Surveyor ex eadem origine praebendo.
- Hash CSP scripti recomputatum est. axe-core: 0 violationes ad 1280 et 360 px.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

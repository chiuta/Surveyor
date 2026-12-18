# Surveyor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.4.3 · **Soñki yañartma:** 2026 senesi noyabrniñ 22

**Vaziyet:** sabit. **Oflayn:** yoq — bağlantılarnı teşkermek içün internet kerek ve sunucılarğa brauzeriñizden muracaat etile (bax. “Mahremlik ve ağ”); interfeys, ihraclar ve yardımcı skript bizim er hangi sunucımızsız çalışa.

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Web saytları içün, bir HTML dosyasında bağlantı teşkerüvçisi. Interfeys **8 tilde** (RO, EN, FR, IT, ES, PT, DE, HU); vesikalar (bu dosya) inglizce tilindedir.

**Canlı:** https://chiuta.github.io/Surveyor/

![Ekran körünişi (yerli bir test saytında çalışqan)](screenshot.en.png)

## Bu nedir

Surveyor bir başlanğıç saifesini ala, `<a href>` bağlantılarını (ve istege köre `<img src>` resimlerini) oquy, bir menşeli (same-origin) saifelerni gezip çıqa ve er adresniñ cevap berip bermegenini teşkere. Netijeler süzülip, metin raporı olaraq köçürilip yaki CSV olaraq ihrac etilip ola. Onıñ sunucısı, analitikası, çerezleri yoq; ziyaretler arasında hiçbir şey saqlamay.

**Mühim:** bu “faqat yerli” bir esbap degil. Bir bağlantını teşkermek içün brauzeriñiz şu bağlantığa, haricî saytlarğa da, talap yollay (bax. “Mahremlik ve ağ”).

## İmkânlar

Kodda ve yerli bir test saytında başsız (headless) brauzerde (Chromium/Playwright) tasdiqlanğan:

- Eki rejim: **Survey a live URL** (başlanğıç saifesini ve bir menşeli saifelerni yükley) ve **Paste page HTML** (bağlantılarnı yapıştırılğan HTML'den oquy; nisbiy bağlantılar içün istege köre esas URL ile; `<base href>` közetile).
- Sazlamalar: saifelerniñ azamiy sayısı (1–200, kendiliginden 25), derinlik (1–10, kendiliginden 3), resim teşkerüvi. Faqat bir menşeli saifeler gezilip çıqıla; haricî bağlantılar faqat teşkerile, asla gezilmey.
- Dört alet: **Passable**, **Washed out**, **Uncertain**, **Skipped** (bax. “Çeklemeler”). Aletke köre süzgüçler, er bağlantını ihtiva etken saifeler cedveli.
- Vaqıt çeklemeli talaplar (teşkerüv içün 9 san., saife içün 15 san.); `HEAD` talabına 400/403/405/501 cevap kelse `GET` ile tekrar deñey.
- **Stop** töymesi: devam etken bütün talapları toqtata; teşkerilmegenleri “skipped / stopped” olaraq körüne.
- Çeklemeler: azamiy 4 paralel teşkerüv, partiyalar arasında 250 ms fasıla; er ışletüvde azamiy 3000 ayrı adres; ilk 500 satır körsetile (CSV er şeyni ihtiva ete).
- **Copy report** (metin) ve **Export CSV**. CSV'de `=`, `+`, `-`, `@`, TAB yaki CR ile başlanğan hücreleriniñ evelinden apostrof ilâve etile (Excel/Calc'ta formula ışletilmesini oñley); dosyada UTF-8 BOM bar.
- `javascript:`, `data:`, `mailto:` ve ilâhre bağlantılar basılabilir bağlantı olaraq degil, metin olaraq körüne.
- Saife içindeki çapalar (`#section`) oqulğan yaki yapıştırılğan HTML'deki `id`/`name` atributlarına köre yerli olaraq teşkerile — Paste rejiminde / `file://` üstünde de ışanıqlı tapılıp olğan yegâne “sınıq bağlantı” türü.
- İstege köre açıq tema (sistema tercihi) ve basma stili.
- Erişilebilirlik: oqlar/Home/End ile sekmeler, `aria-selected`, `role="progressbar"` ile cereyan çubuğı, körünür odaq.
- **Sayt haritası (2.0.0):** taramadan soñ, ïçki bağlantılarnıñ interaktiv grafiği başlanğıç saifesinden başlap basuv derinligini kösterir; eki taramanı tenkeştirmek mümkün (evelki ışletüv yaki JSON olaraq saqlanğan taramı): peyda olğan yaki yoq olğan saifeler ve bağlantılar, deñişken aletler. Dosyanı saqlamasañız, ziyaretler arasında hiçbir şey saqlanmaz.
- **Yetim saifeler, hreflang, bağlantı metni, Sitemap XML:** er yerden bağlantı berilmegen saifelerni tapmaq içün istege köre `sitemap.xml` dosyasını oquy (bir qoşumça talap, kendiliginden qapalı); hreflang'ni (kod, özüne işaret, qayt bağlantısı) ve boş yaki umumiy bağlantı metinlerini teşkere; oqulğan saifelerden Sitemap XML ihrac ete (uydurma malümat yoq).

## Qullanıcı qılavuzı

1. Saifeni açıñız (yaki yerli olaraq `index.html` dosyasını).
2. **Survey a live URL**: saytıñıznıñ `http(s)://…` adresini kirsetiñiz ve **Start survey** töymesine basıñız. Surveyor teşkerilgen sayt ile **bir menşeden** hızmet etilgende eñ ışanıqlı çalışa; aksi alda sayt, hata cevaplarında da, CORS başlıqlarını (`Access-Control-Allow-Origin`) yollamalı. Başlanğıç saifesi oqulıp olmasa, bir haber körersiñiz.
3. **Paste page HTML**: saife kaynağını yapıştırıñız (View Source), istege köre esas URL'ni toldurıñız ve **Check these links** töymesine basıñız.
4. Cereyanını közetiñiz; **Stop** ışletüvni keser.
5. Aletke köre süziñiz ve bağlantı nerede tüzetilmesi kerekligini körmek içün “Referenced on N pages” bölümini açıñız.
6. **Copy report** “washed out” bağlantılarnıñ hulâsasını köçüre; **Export CSV** bütün netijelerni yükley.

## Haricî bağlantılar içün yardımcı skript (2.1.0)

Brauzer haricî bağlantılarnıñ aletini oqup olmay (CORS); şuña köre Surveyor olarnı **Uncertain** olaraq işaretley. **Export external links (.txt)** töymesi şu adreslerni er satırğa bir adres olaraq yaza; istege köre [`companion/surveyor-companion.mjs`](companion/surveyor-companion.mjs) skripti (Node 18+, **bağlılıqsız**, telemetriyasız, MIT) olarnı CORS'nıñ aqılı olmağan öz makinañızdan teşkere:

```
node companion/surveyor-companion.mjs surveyor-external-links-2026-10-27.txt --only-problems
node companion/surveyor-companion.mjs surveyor-report.csv --format json --out result.json   # it also reads Surveyor's CSV
```

`ok`, `moved` (daimiy yönelte), `uncertain` (401/403/429: çoq vaqıt bot bloklaması, qol ile teşkeriñiz) ve `broken` (404/410/5xx/DNS/vaqıt tükenüvi) aletlerini bildire, User-Agent'ta özüni dürüstçe tanıta, aynı sunucığa talaplar arasında toqtay ve `robots.txt` dosyasını oqumay: onı faqat öz saytlarıñız içün yaki saibiniñ razılığı ile qullanıñız. **Vaziyet: tecribeli; faqat yerli test sunucılarına qarşı sınalğan, aqiqiy üçünci taraf saytlarına qarşı degil.** Bu [Trade-Free-Link-Guardian](https://github.com/chiuta/Trade-Free-Link-Guardian) degil: o, WordPress saytıñıznıñ bağlantılarını cedvel boyunca közete oluvçı bir WordPress eklentisidir; Surveyor er hangi saytnı talap üzerine teşkere, yardımcı skript ise faqat haricî bağlantılarnı tamamlay.

Interfeys tilleri: Romen tili tam ve saylanıp olğan bir tildir (brauzer `ro` bildirgende kendiliginden). **Copy report** metini (serlevha, sayılar, qayd etmeler) 8 interfeys tiliniñ cümlesine tercime etilgen (2.2.0; FR/IT/ES/PT/DE/HU içün maşina tercimesi, ana tilinde söyleşkenler tarafından közden keçirilmegen). CSV sütun adları bilerek inglizce qaldırılğan (maşina formatı).

## Mahremlik ve ağ

- **Saqlama:** yoq. `localStorage`, `sessionStorage`, IndexedDB yaki çerezlerni qullanmay.
- **Saife yüklegen haricî sunucılar:** yoq (CDN, şriftler yaki haricî skriptler yoq). `<meta>` içindeki CSP skriptke faqat hash ile ve `http(s)` bağlantılarına izin bere.
- **Neni yollay:** teşkerilgen er adres içün brauzeriñiz şu adresniñ sunucısına bir `HEAD` talabı (bazen `GET`) yollay. Bu **haricî saytlarnı** da ihtiva ete: olar IP adresiñizni ve adetiy brauzer başlıqlarını (User-Agent) köre. Talaplar `referrerPolicy: no-referrer` ile (Referer başlığısız) ve üçünci taraflarğa çerezsiz yapıla. Teşkerilgen saytqa talaplar Surveyor barındırılğan saifeniñ menşesini ihtiva etken `Origin` başlığını taşıyabilir. “Live URL” rejiminde gezilgen saifeler tamamen yüklenile.
- **Neler OLMAY:** müellifke yaki bir uyğulama sunucısına çağırış olmay; raporlar (Copy/CSV) siz özüñiz saqlağanğa yaki yapıştırğanğa qadar brauzeriñizde qala.
- **Üçünci taraflardan alınğan HTML:** yüklengen yaki yapıştırılğan saifeler `DOMParser` ile ayrıştırıla (tesirsiz vesika: hiçbir skript ışletilmey, hiçbir alt qaynaq yüklenmey). Netijelerde körsetilgen adresler qaçışlana ve faqat `http(s)` olğanları bağlantığa aylana (`rel="noopener noreferrer"`).

### Etika ve nezaket

Faqat öz saytlarıñıznı yaki izniñiz olğan saytlarnı teşkeriñiz. Surveyor `robots.txt` dosyasını **oqumay** ve fasılalı 4 paralel talaptan ziyade er sunucığa talaplarnı çeklemey; üçünci taraf saytlarını gezip çıqmaq içün tasarlanmağan. Sunucı yavaşlasa, ışletüvni toqtatıñız. Teşkergen saytlarıñıznıñ şartlarına riayet etiñiz.

## Çeklemeler ve añlatmalar

- **Haricî bağlantılar tasdiqlanıp olmay.** Brauzer çapraz menşeli cevaplarnıñ HTTP aletini gizley (CORS): cevap bergen haricî bağlantı, 404 olsa da, **Uncertain** olaraq körüne. Surveyor faqat yetişilmegen sunucılarnı (DNS, bağlanuv reddi, vaqıt tükenüvi) tapa, ecnebiy saytlardaki ölü saifelerni tapmay. “Passable” = yahşı dep oqumaq cezip ola bilir; haricî bağlantılar içün bu alet asla körünmey.
- **Haricî bağlantılarda “Washed out” yalan alarm ola bilir:** eklentiler/reklam blokerleri, VPN, ateş divarı, qarışıq ihtiva (`https://` saifesinden `http://` saytını teşkermek) “yetişilmey” bilen aynı körüne. Saifelerni deñiştirmezden evel tekrar teşkeriñiz.
- “İçki” menşedeki bir bağlantı içün CORS oqumı bloklansa, sunucı cevap berse netije “Uncertain” seviyesine töşe (“Washed out” degil).
- Faqat statik HTML'ni oquy: JavaScript ile yaratılğan bağlantılar (SPA), `srcset`, `<link>`, skriptler, CSS stilleri, iframe'ler ve `data-src` atributları körülmey. `www.example.com` ve `example.com` er türlü menşelerdir (ekincisi haricî sayıla).
- 5 MB'dan büyük saifeler (`Content-Length` boyunca) gezilmey; çeklemeler: 200 saife, 3000 adres.
- Netijeler bir anlıq körünüştir; yavaş cevap bergen yaki sür'at çeklemesi qullanğan bir sayt “timed out” netijesini bere bilir.
- Şahsiy proyekt, “olğanı kibi”, kefaletsiz teklif etile.

## Yerli / oflayn ışletüv

`index.html` dosyasını yükleñiz ve brauzerde açıñız. Saife internetsiz açıla, lâkin bağlantı teşkerüvi içün ağ kerek. `file://` üstünden “live URL” rejimi faqat CORS'qa izin bergen saytlar ile çalışa.

## Lisenziya

MIT — `LICENSE` dosyasına bakıñız. `index.html` dosyasınıñ serlevhasında ve saife alt malümatında bildirilgen.

## Tarih / Deñişiklikler jurnalı

### 2.1.0 — 2026-10-27
- “Export external links” töymesi, `companion/surveyor-companion.mjs`, vaziyet/oflayn satırları, `CHANGELOG.md`. Evelden: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: tutunuv nişanları ve eñ kiçik metin ölçüsi.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrarlama, clickjacking'ke qarşı qorçalav

### 1.2.2 — 2026-10-22
- Mobil: 12 px'ten kiçik metin yoq ve tutunuv nişanları eñ az 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Tercime tüzetmeleri: saife serlevhası ve meta etiketleri endi interfeys tilini taqip ete; yañlış tildeki qalğan metinler çıqarıldı.

- 1.1.0 — 2026-10-14: Zapas nusha ve malümat etiketlemesi (fff-kit).

- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihi uyğulamada körsetile (ilk nomerli versiya).

7-nci devir:
- **“Pages surveyed” sayğıcı tüzetildi:** er saife talabını (404'ler, yönelteler ve `/b` → `/b/` kibi taqma adlar da ilâve) sayğan eken; endi faqat aqiqatında oqulğan saifelerni, soñki URL başına bir kere saya (3 saifeli, 1 sınıq bağlantılı ve 2 yönelteli test saytında 6 kösterip eken; endi 3). “Azamiy saife” çeklemesi talap sayısında qala.
- **Netijeler “oqulmay” olğanda añlatıcı qayd:** Surveyor `file://` üstünden açılsa (yaki bir menşeli bağlantılar CORS sebebinden oqulmasa), hulâsa altında bu bağlantılarnıñ sınıq degil, “Uncertain” olğanını ve aqiqiy aletlerni nasıl alıp olmaq kerekligini (teşkerilgen saytnen / `http://localhost` üstünden hızmet etip) bildirgen bir qayd peyda ola.
- **Körünür yönelteler:** yönelteden soñ cevap bergen bağlantılar “HTTP 200 · redirects to …” kösterile (CSV / Copy report içinde de).
- Skriptniñ CSP hash'i tekrar esaplandı. axe-core: 1280 ve 360 px'te 0 qaide bozuv.
- **Saife içi çapalar teşkerile:** `#section` bağlantıları oqulğan saifedeki `id`/`name` atributları ile tenkeştirile (Paste ve canlı rejim); eksik çapa “Washed out”, türü “anchor” olaraq körüne. `#` ve `#top` daima keçerlidir; canlı rejimde `other-page#part` da o saife oqulğan olsa teşkerile. JavaScript ile yaratılğan çapalar körülmey. Esas URL'siz `#…` bağlantıları endi “unparseable” olaraq körünmey.
- Avtomatik açıq tema (`prefers-color-scheme: light`; qarañğı tema kendiliginden qala) ve basma stili (faqat netije cedveli basıla).
- Skriptniñ CSP hash'i tekrar esaplandı. axe-core: 1280 ve 360 px'te, eki temada 0 qaide bozuv.

5-nci devir:
- Faqat parça ihtiva etken bağlantılar (`#top`, aynı saifege `page#section`) endi yol olaraq sayılmay (ve 6-ncı devirde çapa olaraq teşkerile); aynı URL'niñ başqa parçalı variantları bir yolğa birleştirile.
- Teşkerilgen sayt ile aynı menşede olğan, lâkin cevapları cari saifeden oqulıp olmağan bağlantılar (Paste rejimi yaki CORS'suz `file://`) endi “cross-origin” degil, “Uncertain — same site, status unreadable from this page (CORS/file://)” olaraq körüne. Çekleme devam ete: CORS'suz yaki Surveyor'nı bir menşeden hızmet etmeden 404 tapılıp olmay.
- Skriptniñ CSP hash'i tekrar esaplandı. axe-core: 1280 ve 360 px'te 0 qaide bozuv.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, aloqa: alexio@trom.tf

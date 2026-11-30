# Surveyor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı. **Çevrimdışı:** hayır — bağlantıları denetlemek için internet gerekir ve sunuculara tarayıcınızdan ulaşılır (bkz. “Gizlilik ve ağ”); arayüz, dışa aktarımlar ve yardımcı betik bizim herhangi bir sunucumuz olmadan çalışır.

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Web siteleri için, tek bir HTML dosyasında bir bağlantı denetleyicisi. Arayüz **8 dilde** sunulur (RO, EN, FR, IT, ES, PT, DE, HU); belgeler (bu dosya) İngilizcedir.

**Canlı:** https://chiuta.github.io/Surveyor/

![Ekran görüntüsü (yerel bir test sitesinde çalışırken)](screenshot.en.png)

## Nedir

Surveyor bir başlangıç sayfası alır, `<a href>` bağlantılarını (ve isteğe bağlı olarak `<img src>` görsellerini) okur, aynı kökendeki (same-origin) sayfaları tarar ve her adresin yanıt verip vermediğini denetler. Sonuçlar süzülebilir, metin raporu olarak kopyalanabilir veya CSV olarak dışa aktarılabilir. Sunucusu, analitiği ve çerezi yoktur; ziyaretler arasında hiçbir şey kaydetmez.

**Önemli:** “yalnızca yerel” bir araç değildir. Bir bağlantıyı denetlemek için tarayıcınız o bağlantıya, harici sitelere de, istek gönderir (bkz. “Gizlilik ve ağ”).

## Özellikler

Kodda ve yerel bir test sitesinde başsız (headless) bir tarayıcıda (Chromium/Playwright) doğrulanmıştır:

- İki kip: **Survey a live URL** (başlangıç sayfasını ve aynı kökendeki sayfaları indirir) ve **Paste page HTML** (bağlantıları yapıştırılan HTML'den okur; göreli bağlantılar için isteğe bağlı bir temel URL ile; `<base href>` dikkate alınır).
- Ayarlar: en fazla sayfa sayısı (1–200, varsayılan 25), derinlik (1–10, varsayılan 3), görsel denetimi. Yalnızca aynı kökendeki sayfalar taranır; harici bağlantılar yalnızca denetlenir, asla taranmaz.
- Dört durum: **Passable**, **Washed out**, **Uncertain**, **Skipped** (bkz. “Sınırlar”). Duruma göre süzgeçler, her bağlantıyı içeren sayfaların listesi.
- Zaman aşımlı istekler (denetimler için 9 sn, bir sayfa için 15 sn); `HEAD` isteğine 400/403/405/501 yanıtı gelirse `GET` ile yeniden dener.
- **Stop** düğmesi: devam eden tüm istekleri iptal eder; denetlenmemiş olanlar “skipped / stopped” olarak görünür.
- Sınırlar: en fazla 4 paralel denetim, toplu işlemler arasında 250 ms ara; her çalıştırmada en fazla 3000 ayrı adres; ilk 500 satır gösterilir (CSV her şeyi içerir).
- **Copy report** (metin) ve **Export CSV**. CSV'de `=`, `+`, `-`, `@`, TAB veya CR ile başlayan hücrelerin önüne kesme işareti eklenir (Excel/Calc'ta formül çalışmasını önler); dosyada UTF-8 BOM bulunur.
- `javascript:`, `data:`, `mailto:` vb. bağlantılar tıklanabilir bağlantı olarak değil, metin olarak görünür.
- Sayfa içi çapalar (`#section`), okunan veya yapıştırılan HTML'deki `id`/`name` öznitelikleriyle yerel olarak denetlenir — Paste kipinde / `file://` üzerinde de güvenilir biçimde saptanabilen tek “kırık bağlantı” türü budur.
- İstek üzerine açık tema (sistem tercihi) ve bir yazdırma stili.
- Erişilebilirlik: oklarla/Home/End ile sekmeler, `aria-selected`, `role="progressbar"` ile bir ilerleme çubuğu, görünür odak.
- **Site haritası (2.0.0):** bir taramadan sonra, iç bağlantıların etkileşimli bir grafiği başlangıç sayfasından itibaren tıklama derinliğini gösterir; iki tarama karşılaştırılabilir (önceki çalıştırma veya JSON olarak kaydedilmiş bir tarama): ortaya çıkan veya kaybolan sayfalar ve bağlantılar, değişen durumlar. Dosyayı kaydetmediğiniz sürece ziyaretler arasında hiçbir şey saklanmaz.
- **Yetim sayfalar, hreflang, bağlantı metni, Sitemap XML:** hiçbir yerden bağlantı verilmeyen sayfaları bulmak için isteğe bağlı olarak `sitemap.xml` dosyasını okur (bir ek istek, varsayılan olarak kapalı); hreflang'i (kod, kendine gönderme, dönüş bağlantısı) ve boş ya da genel bağlantı metinlerini denetler; okunan sayfalardan bir Sitemap XML dışa aktarır (uydurma veri yok).

## Kullanım kılavuzu

1. Sayfayı açın (veya yerelde `index.html` dosyasını).
2. **Survey a live URL**: sitenizin `http(s)://…` adresini girin ve **Start survey** düğmesine basın. Surveyor, denetlenen siteyle **aynı kökenden** sunulduğunda en güvenilir sonucu verir; aksi halde site, hata yanıtlarında da dahil olmak üzere CORS üstbilgileri (`Access-Control-Allow-Origin`) göndermelidir. Başlangıç sayfası okunamazsa bir ileti görürsünüz.
3. **Paste page HTML**: sayfa kaynağını yapıştırın (View Source), isteğe bağlı olarak temel URL'yi doldurun ve **Check these links** düğmesine basın.
4. İlerlemeyi izleyin; **Stop** çalışmayı keser.
5. Duruma göre süzün ve bağlantının nerede düzeltilmesi gerektiğini görmek için “Referenced on N pages” bölümünü açın.
6. **Copy report**, “washed out” bağlantıların bir özetini kopyalar; **Export CSV** tüm sonuçları indirir.

## Harici bağlantılar için yardımcı betik (2.1.0)

Tarayıcı, harici bağlantıların durumunu okuyamaz (CORS); bu nedenle Surveyor onları **Uncertain** olarak işaretler. **Export external links (.txt)** düğmesi bu adresleri satır başına bir tane olacak şekilde yazar; isteğe bağlı [`companion/surveyor-companion.mjs`](companion/surveyor-companion.mjs) betiği (Node 18+, **bağımlılık yok**, telemetri yok, MIT) ise onları CORS'un geçerli olmadığı kendi makinenizden denetler:

```
node companion/surveyor-companion.mjs surveyor-external-links-2026-10-27.txt --only-problems
node companion/surveyor-companion.mjs surveyor-report.csv --format json --out result.json   # it also reads Surveyor's CSV
```

`ok`, `moved` (kalıcı yönlendirme), `uncertain` (401/403/429: çoğunlukla bot engellemesi, elle denetleyin) ve `broken` (404/410/5xx/DNS/zaman aşımı) durumlarını bildirir, User-Agent'ta kendini dürüstçe tanıtır, aynı sunucuya yapılan istekler arasında bekler ve `robots.txt` dosyasını okumaz: yalnızca kendi sitelerinizde veya sahibinin izniyle kullanın. **Durum: deneysel; yalnızca yerel test sunucularına karşı sınanmıştır, gerçek üçüncü taraf sitelerine karşı değil.** [Trade-Free-Link-Guardian](https://github.com/chiuta/Trade-Free-Link-Guardian) değildir: o, WordPress sitenizin bağlantılarını zamanlanmış olarak izleyen bir WordPress eklentisidir; Surveyor herhangi bir siteyi istek üzerine denetler, yardımcı betik ise yalnızca harici bağlantıları tamamlar.

Arayüz dilleri: Romence eksiksiz ve seçilebilir bir dildir (tarayıcı `ro` bildirdiğinde varsayılandır). **Copy report** metni (başlık, sayılar, notlar) 8 arayüz dilinin tümüne çevrilmiştir (2.2.0; FR/IT/ES/PT/DE/HU için makine çevirisi, anadili konuşanlarca gözden geçirilmemiştir). CSV sütun adları bilerek İngilizce bırakılmıştır (makine biçimi).

## Gizlilik ve ağ

- **Depolama:** yok. `localStorage`, `sessionStorage`, IndexedDB veya çerez kullanmaz.
- **Sayfanın yüklediği harici sunucular:** yok (CDN, yazı tipi veya harici betik yok). `<meta>` içindeki CSP, betiğe yalnızca karma (hash) ile ve `http(s)` bağlantılarına izin verir.
- **Ne gönderir:** denetlenen her adres için tarayıcınız, o adresin sunucusuna bir `HEAD` isteği (bazen `GET`) gönderir. Buna **harici siteler** de dahildir: IP adresinizi ve olağan tarayıcı üstbilgilerini (User-Agent) görürler. İstekler `referrerPolicy: no-referrer` ile (Referer üstbilgisi olmadan) ve üçüncü taraflara çerezsiz olarak yapılır. Denetlenen siteye yapılan istekler, Surveyor'ın barındırıldığı sayfanın kökenini içeren `Origin` üstbilgisini taşıyabilir. “Live URL” kipinde taranan sayfalar tamamen indirilir.
- **Ne OLMAZ:** yazara veya bir uygulama sunucusuna çağrı yapılmaz; raporlar (Copy/CSV) siz kaydedene veya yapıştırana kadar tarayıcınızda kalır.
- **Üçüncü taraflardan alınan HTML:** indirilen veya yapıştırılan sayfalar `DOMParser` ile ayrıştırılır (etkisiz bir belge: hiçbir betik çalıştırılmaz, hiçbir alt kaynak yüklenmez). Sonuçlarda gösterilen adresler kaçışlanır ve yalnızca `http(s)` olanlar bağlantıya dönüşür (`rel="noopener noreferrer"`).

### Etik ve nezaket

Yalnızca kendi sitelerinizi veya izniniz olan siteleri denetleyin. Surveyor, `robots.txt` dosyasını **okumaz** ve ara verilen 4 paralel istek dışında sunucu başına istekleri sınırlamaz; üçüncü taraf sitelerini taramak için tasarlanmamıştır. Bir sunucu yavaşlarsa çalışmayı durdurun. Denetlediğiniz sitelerin koşullarına uyun.

## Sınırlar ve uyarılar

- **Harici bağlantılar doğrulanamaz.** Tarayıcı, çapraz kökenli yanıtların HTTP durumunu gizler (CORS): yanıt veren bir harici bağlantı, 404 bile olsa, **Uncertain** olarak görünür. Surveyor yalnızca ulaşılamayan sunucuları (DNS, bağlantı reddi, zaman aşımı) bulur, yabancı sitelerdeki ölü sayfaları bulmaz. “Passable” = iyi diye okumak cazip gelebilir; harici bağlantılar için bu durum asla görünmez.
- **Harici bağlantılarda “Washed out” yanlış alarm olabilir:** eklentiler/reklam engelleyiciler, VPN, güvenlik duvarı, karışık içerik (bir `https://` sayfasından bir `http://` sitesini denetlemek) “ulaşılamaz” ile aynı görünür. Sayfaları değiştirmeden önce yeniden denetleyin.
- Bir “iç” kökendeki bağlantı için CORS okuması engellenirse, sunucu yanıt veriyorsa sonuç “Uncertain” düzeyine düşer (“Washed out” değil).
- Yalnızca statik HTML'yi okur: JavaScript ile üretilen bağlantılar (SPA), `srcset`, `<link>`, betikler, CSS stilleri, iframe'ler ve `data-src` öznitelikleri görülmez. `www.example.com` ve `example.com` farklı kökenlerdir (ikincisi harici sayılır).
- 5 MB'tan büyük sayfalar (`Content-Length` değerine göre) taranmaz; sınırlar: 200 sayfa, 3000 adres.
- Sonuçlar bir anlık görüntüdür; yavaş yanıt veren veya hız sınırlaması uygulayan bir site “timed out” sonucu üretebilir.
- Kişisel bir proje; “olduğu gibi”, garantisiz sunulur.

## Yerelde / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve tarayıcıda açın. Sayfa internetsiz açılır, ancak bağlantı denetimi için ağ gerekir. `file://` üzerinden “live URL” kipi yalnızca CORS'a izin veren sitelerle çalışır.

## Lisans

MIT — `LICENSE` dosyasına bakın. `index.html` dosyasının başlığında ve sayfa altbilgisinde belirtilmiştir.

## Geçmiş / Değişiklik günlüğü

### 2.1.0 — 2026-10-27
- “Export external links” düğmesi, `companion/surveyor-companion.mjs`, durum/çevrimdışı satırları, `CHANGELOG.md`. Öncesinde: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma

### 1.2.2 — 2026-10-22
- Mobil: 12 px altında metin yok ve dokunma hedefleri en az 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Çeviri düzeltmeleri: sayfa başlığı ve meta etiketleri artık arayüz dilini izliyor; yanlış dilde kalan metinler kaldırıldı.

- 1.1.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir (ilk numaralı sürüm).

Tur 7:
- **“Pages surveyed” sayacı düzeltildi:** her sayfa isteğini (404'ler, yönlendirmeler ve `/b` → `/b/` gibi takma adlar dahil) sayıyordu; artık yalnızca gerçekten okunan sayfaları, nihai URL başına bir kez sayıyor (3 sayfalı, 1 kırık bağlantılı ve 2 yönlendirmeli bir test sitesinde 6 gösteriyordu; şimdi 3). “Maks. sayfa” sınırı istek sayısı üzerinde kalır.
- **Sonuçlar “okunamaz” olduğunda açıklayıcı not:** Surveyor `file://` üzerinden açılırsa (veya aynı kökenli bağlantılar CORS nedeniyle okunamazsa), özetin altında bu bağlantıların kırık değil “Uncertain” olduğunu ve gerçek durumların nasıl elde edileceğini (denetlenen siteden / `http://localhost` üzerinden sunarak) belirten bir not görünür.
- **Görünür yönlendirmeler:** bir yönlendirmeden sonra yanıt veren bağlantılar “HTTP 200 · redirects to …” gösterir (CSV / Copy report içinde de).
- Betiğin CSP karması yeniden hesaplandı. axe-core: 1280 ve 360 px'te 0 ihlal.
- **Sayfa içi çapalar denetleniyor:** `#section` bağlantıları, okunan sayfadaki `id`/`name` öznitelikleriyle karşılaştırılır (Paste ve canlı kip); eksik bir çapa “Washed out”, tür “anchor” olarak görünür. `#` ve `#top` her zaman geçerlidir; canlı kipte `other-page#part` da o sayfa okunmuşsa denetlenir. JavaScript ile üretilen çapalar görülmez. Temel URL'siz `#…` bağlantıları artık “unparseable” olarak görünmez.
- Otomatik açık tema (`prefers-color-scheme: light`; koyu tema varsayılan olarak kalır) ve bir yazdırma stili (yalnızca sonuç listesi yazdırılır).
- Betiğin CSP karması yeniden hesaplandı. axe-core: 1280 ve 360 px'te, her iki temada 0 ihlal.

Tur 5:
- Yalnızca parça içeren bağlantılar (`#top`, aynı sayfaya `page#section`) artık rota olarak sayılmaz (ve 6. turda çapa olarak denetlenir); aynı URL'nin farklı parçalı varyantları tek bir rotada birleştirilir.
- Denetlenen siteyle aynı kökende olan ancak yanıtları geçerli sayfadan okunamayan bağlantılar (Paste kipi veya CORS'suz `file://`) artık “cross-origin” olarak değil, “Uncertain — same site, status unreadable from this page (CORS/file://)” olarak görünür. Sınır sürer: CORS olmadan veya Surveyor aynı kökenden sunulmadan bir 404 saptanamaz.
- Betiğin CSP karması yeniden hesaplandı. axe-core: 1280 ve 360 px'te 0 ihlal.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

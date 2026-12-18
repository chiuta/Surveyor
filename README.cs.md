# Surveyor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní. **Offline:** ne — kontrola odkazů vyžaduje internet a z vašeho prohlížeče kontaktuje servery (viz „Soukromí a síť“); rozhraní, exporty i doprovodný skript fungují bez jakéhokoli našeho serveru.

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kontrola odkazů pro webové stránky v jediném souboru HTML. Rozhraní má **8 jazyků** (RO, EN, FR, IT, ES, PT, DE, HU); dokumentace (tento soubor) je v angličtině.

**Živě:** https://chiuta.github.io/Surveyor/

![Snímek obrazovky (běží na lokálním testovacím webu)](screenshot.en.png)

## Co to je

Surveyor vezme úvodní stránku, přečte odkazy `<a href>` (a volitelně obrázky `<img src>`), projde stránky ze stejného původu a zkontroluje, zda každá adresa odpovídá. Výsledky lze filtrovat, zkopírovat jako textovou zprávu nebo exportovat do CSV. Nemá server, analytiku ani cookies a mezi návštěvami nic neukládá.

**Důležité:** není to nástroj „pouze lokální“. Aby prohlížeč ověřil odkaz, odešle na něj požadavek, a to i na externí weby (viz „Soukromí a síť“).

## Funkce

Ověřeno v kódu a v bezhlavém prohlížeči (Chromium/Playwright) na lokálním testovacím webu:

- Dva režimy: **Prozkoumat živou URL** (stáhne úvodní stránku a stránky ze stejného původu) a **Vložit HTML stránky** (přečte odkazy z vloženého HTML, s volitelnou základní URL pro relativní odkazy; respektuje `<base href>`).
- Nastavení: maximální počet stránek (1–200, výchozí 25), hloubka (1–10, výchozí 3), kontrola obrázků. Procházejí se pouze stránky ze stejného původu; externí odkazy se pouze kontrolují, nikdy neprocházejí.
- Čtyři stavy: **Průchozí**, **Vybledlý**, **Nejistý**, **Přeskočený** (viz „Omezení“). Filtry podle stavu, seznam stránek, které každý odkaz obsahují.
- Požadavky s časovým limitem (9 s u kontrol, 15 s u stránky); při 400/403/405/501 na `HEAD` se zkusí znovu s `GET`.
- Tlačítko **Zastavit**: přeruší všechny probíhající požadavky; vše, co nebylo zkontrolováno, se zobrazí jako „přeskočeno / zastaveno“.
- Limity: nejvýše 4 souběžné kontroly s 250ms pauzou mezi dávkami; nejvýše 3000 různých adres na běh; zobrazí se prvních 500 řádků (CSV obsahuje vše).
- **Kopírovat zprávu** (text) a **Exportovat CSV**. V CSV se buňky začínající znaky `=`, `+`, `-`, `@`, TAB nebo CR opatří předponou v podobě apostrofu (brání spuštění vzorců v Excelu/Calcu); soubor má UTF-8 BOM.
- Odkazy `javascript:`, `data:`, `mailto:` apod. se zobrazí jako text, nikoli jako klikatelné odkazy.
- Kotvy na stránce (`#section`) se kontrolují lokálně podle atributů `id`/`name` v přečteném nebo vloženém HTML — jediný druh „nefunkčního odkazu“, který lze spolehlivě zjistit i v režimu Vložit / `file://`.
- Světlé téma na požádání (systémové nastavení) a styl pro tisk.
- Přístupnost: karty s ovládáním šipkami/Home/End, `aria-selected`, ukazatel průběhu s `role="progressbar"`, viditelné zvýraznění fokusu.
- **Mapa webu (2.0.0):** po prozkoumání interaktivní graf vnitřních odkazů ukazuje hloubku kliknutí od úvodní stránky; lze porovnat dvě prohledání (předchozí běh nebo prohledání uložené jako JSON): stránky a odkazy, které přibyly nebo zmizely, změněné stavy. Nic se mezi návštěvami neuchovává, pokud soubor neuložíte.
- **Osiřelé stránky, hreflang, text odkazů, Sitemap XML:** volitelně přečte `sitemap.xml` (jeden další požadavek, ve výchozím stavu vypnuto), aby našel stránky, na které nic neodkazuje; kontroluje hreflang (kód, odkaz na sebe, zpětný odkaz) a prázdný nebo obecný text odkazů; exportuje Sitemap XML z přečtených stránek (bez vymyšlených údajů).

## Uživatelská příručka

1. Otevřete stránku (nebo lokálně `index.html`).
2. **Prozkoumat živou URL**: zadejte adresu `http(s)://…` svého webu a stiskněte **Start survey**. Nejspolehlivější je, když je Surveyor poskytován ze **stejného původu** jako kontrolovaný web; jinak musí web odesílat hlavičky CORS (`Access-Control-Allow-Origin`), a to i u chybových odpovědí. Pokud nelze úvodní stránku přečíst, zobrazí se zpráva.
3. **Vložit HTML stránky**: vložte zdroj stránky (View Source), případně vyplňte základní URL a stiskněte **Check these links**.
4. Sledujte průběh; **Zastavit** běh přeruší.
5. Filtrujte podle stavu a otevřete „Referenced on N pages“, abyste viděli, kde je třeba odkaz opravit.
6. **Kopírovat zprávu** zkopíruje souhrn „vybledlých“ odkazů; **Exportovat CSV** stáhne všechny výsledky.

## Společník pro externí odkazy (2.1.0)

Prohlížeč nemůže číst stav externích odkazů (CORS), proto je Surveyor označí jako **Nejisté**. Tlačítko **Export external links (.txt)** zapíše tyto adresy po jedné na řádek; volitelný skript [`companion/surveyor-companion.mjs`](companion/surveyor-companion.mjs) (Node 18+, **bez závislostí**, bez telemetrie, MIT) je pak zkontroluje z vašeho počítače, kde CORS neplatí:

```
node companion/surveyor-companion.mjs surveyor-external-links-2026-10-27.txt --only-problems
node companion/surveyor-companion.mjs surveyor-report.csv --format json --out result.json   # it also reads Surveyor's CSV
```

Hlásí `ok`, `moved` (trvalé přesměrování), `uncertain` (401/403/429: často blokování botů, zkontrolujte ručně) a `broken` (404/410/5xx/DNS/vypršení času), v User-Agentu se poctivě představuje, mezi požadavky na stejný server dělá pauzy a nečte `robots.txt`: používejte jej jen pro vlastní weby nebo se souhlasem vlastníka. **Stav: experimentální; testováno pouze na lokálních testovacích serverech, nikoli na skutečných webech třetích stran.** Není to [Trade-Free-Link-Guardian](https://github.com/chiuta/Trade-Free-Link-Guardian): ten je pluginem pro WordPress, který podle plánu sleduje odkazy vašeho webu na WordPressu; Surveyor kontroluje jakýkoli web na požádání a společník pouze doplňuje externí odkazy.

Jazyky rozhraní: rumunština je plnohodnotný, volitelný jazyk (a výchozí, když prohlížeč hlásí `ro`). Text **Kopírovat zprávu** (nadpis, počty, poznámky) je přeložen do všech 8 jazyků rozhraní (2.2.0; strojový překlad pro FR/IT/ES/PT/DE/HU, nezkontrolovaný rodilými mluvčími). Názvy sloupců v CSV zůstávají záměrně anglicky (strojový formát).

## Soukromí a síť

- **Úložiště:** žádné. Nepoužívá `localStorage`, `sessionStorage`, IndexedDB ani cookies.
- **Externí servery načítané stránkou:** žádné (žádné CDN, písma ani externí skripty). CSP v `<meta>` povoluje skript pouze podle hashe a spojení `http(s)`.
- **Co odesílá:** pro každou kontrolovanou adresu odešle váš prohlížeč požadavek `HEAD` (někdy `GET`) na server této adresy. To zahrnuje **externí weby**: ty vidí vaši IP adresu a obvyklé hlavičky prohlížeče (User-Agent). Požadavky se provádějí s `referrerPolicy: no-referrer` (bez hlavičky Referer) a vůči třetím stranám bez cookies. Požadavky na kontrolovaný web mohou obsahovat hlavičku `Origin` s původem stránky, na které je Surveyor hostován. V režimu „živá URL“ se procházené stránky stahují celé.
- **Co se NEDĚJE:** žádné volání autora ani aplikačního serveru; zprávy (Kopírovat/CSV) zůstávají ve vašem prohlížeči, dokud je sami neuložíte nebo nevložíte jinam.
- **HTML přijaté od třetích stran:** stažené nebo vložené stránky se zpracovávají pomocí `DOMParser` (inertní dokument: nespouští se skripty, nenačítají se podzdroje). Adresy zobrazené ve výsledcích jsou escapovány a odkazy se stávají pouze ty s `http(s)` (`rel="noopener noreferrer"`).

### Etika a zdvořilost

Kontrolujte jen vlastní weby nebo ty, k nimž máte svolení. Surveyor **nečte `robots.txt`** a neomezuje požadavky na server nad rámec 4 souběžných s pauzami; není určen k procházení webů třetích stran. Pokud se server zpomalí, běh zastavte. Dodržujte podmínky kontrolovaných webů.

## Omezení a upozornění

- **Externí odkazy nelze potvrdit.** Prohlížeč skrývá stav HTTP odpovědí z jiného původu (CORS): externí odkaz, který odpovídá, i s chybou 404, se zobrazí jako **Nejistý**. Surveyor najde jen nedosažitelné servery (DNS, odmítnuté spojení, vypršení času), nikoli mrtvé stránky na cizích webech. Může být lákavé číst „Průchozí“ = dobře; u externích odkazů se tento stav nikdy neobjeví.
- **„Vybledlý“ u externích odkazů může být planý poplach:** rozšíření/blokátory reklam, VPN, firewall, smíšený obsah (kontrola webu `http://` ze stránky `https://`) vypadají stejně jako „nedosažitelný“. Před úpravou stránek zkontrolujte znovu.
- Pokud je čtení přes CORS zablokováno u odkazu na „vnitřní“ původ, výsledek klesne na „Nejistý“ (nikoli „Vybledlý“), když server odpovídá.
- Čte pouze statické HTML: odkazy generované JavaScriptem (SPA), `srcset`, `<link>`, skripty, styly CSS, prvky iframe a atributy `data-src` se nevidí. `www.example.com` a `example.com` jsou různé původy (druhý se považuje za externí).
- Stránky větší než 5 MB (podle `Content-Length`) se neprocházejí; limity: 200 stránek, 3000 adres.
- Výsledky jsou momentka; web, který odpovídá pomalu nebo s omezením rychlosti, může vést k „vypršení času“.
- Osobní projekt, nabízený „tak, jak je“, bez záruk.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Stránka se spustí bez internetu, ale kontrola odkazů vyžaduje síť. Z `file://` funguje režim „živá URL“ jen s weby, které povolují CORS.

## Licence

MIT — viz soubor `LICENSE`. Uvedeno v záhlaví souboru `index.html` a v patičce stránky.

## Historie / Seznam změn

### 2.1.0 — 2026-10-27
- Tlačítko „Export external links“, `companion/surveyor-companion.mjs`, řádky stavu/offline, `CHANGELOG.md`. Dříve: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu

### 1.2.2 — 2026-10-22
- Mobilní zařízení: žádný text pod 12 px a dotykové cíle alespoň 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Opravy překladu: titulek stránky a metaznačky nyní sledují jazyk rozhraní; odstraněny zbylé texty v nesprávném jazyce.

- 1.1.0 — 2026-10-14: Záloha a označování dat (fff-kit).

- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci (první číslovaná verze).

Kolo 7:
- **Opraveno počítadlo „Pages surveyed“:** počítalo každý požadavek na stránku (včetně 404, přesměrování a aliasů jako `/b` → `/b/`); nyní počítá pouze skutečně přečtené stránky, jednou na konečnou URL (na testovacím webu se 3 stránkami, 1 nefunkčním odkazem a 2 přesměrováními ukazovalo 6; nyní 3). Limit „max pages“ zůstává u počtu požadavků.
- **Vysvětlující poznámka, když jsou výsledky „nečitelné“:** pokud je Surveyor otevřen z `file://` (nebo nelze odkazy ze stejného původu číst kvůli CORS), pod souhrnem se objeví poznámka, že tyto odkazy jsou „Nejisté“, nikoli nefunkční, a jak získat skutečné stavy (poskytováním z kontrolovaného webu / `http://localhost`).
- **Viditelná přesměrování:** odkazy, které odpovídají po přesměrování, ukazují „HTTP 200 · redirects to …“ (také v CSV / Kopírovat zprávu).
- Hash skriptu v CSP byl přepočítán. axe-core: 0 porušení při 1280 a 360 px.
- **Kontrola kotev na stránce:** odkazy `#section` se porovnávají s atributy `id`/`name` v přečtené stránce (režimy Vložit i živý); chybějící kotva se zobrazí jako „Vybledlý“, typ „anchor“. `#` a `#top` jsou vždy platné; v živém režimu se kontroluje i `other-page#part`, pokud byla tato stránka přečtena. Kotvy generované JavaScriptem se nevidí. Odkazy `#…` bez základní URL se již nezobrazují jako „unparseable“.
- Automatické světlé téma (`prefers-color-scheme: light`; tmavé zůstává výchozí) a styl pro tisk (tiskne se pouze seznam výsledků).
- Hash skriptu v CSP byl přepočítán. axe-core: 0 porušení při 1280 a 360 px, v obou tématech.

Kolo 5:
- Odkazy pouze s fragmentem (`#top`, `page#section` na stejnou stránku) se již nepočítají jako trasy (a v kole 6 se kontrolují jako kotvy); varianty stejné URL s jiným fragmentem se slučují do jediné trasy.
- Odkazy na stejném původu jako kontrolovaný web, jejichž odpovědi nelze z aktuální stránky přečíst (režim Vložit nebo `file://`, bez CORS), se nyní zobrazují jako „Nejistý — stejný web, stav nelze z této stránky přečíst (CORS/file://)“, nikoli jako „cross-origin“. Omezení zůstává: 404 nelze zjistit bez CORS nebo bez poskytování Surveyoru ze stejného původu.
- Hash skriptu v CSP byl přepočítán. axe-core: 0 porušení při 1280 a 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

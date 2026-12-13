// Adresă fără schemă => https:// ; scheme periculoase/șiruri invalide rămân respinse.
// Rulare: PW_ROOT=/opt/npm-tools/package.json node tests/url-coerce.test.mjs
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const b = await chromium.launch({args: ['--no-sandbox']});
const ctx = await b.newContext({locale: 'en-US', serviceWorkers: 'block'}); const reqs = [];
await ctx.route(/^https?:/, r => { reqs.push(r.request().url()); r.abort(); });
const p = await ctx.newPage(); let fail = 0;
const chk = (n, c, x) => { console.log((c ? 'ok  ' : 'FAIL ') + n + (c ? '' : ' ' + JSON.stringify(x))); if (!c) fail = 1; };
await p.goto(FILE); await p.waitForTimeout(400);
const val = () => p.inputValue('#urlInput');
const run = async (v) => { await p.fill('#urlInput', v); await p.press('#urlInput', 'Enter'); await p.waitForTimeout(500); };
const body = () => p.evaluate(() => document.body.innerText);
await run('site.test/about');
chk('gazdă fără schemă => https://', (await val()) === 'https://site.test/about', await val());
chk('fără toast de URL invalid', !/valid http\(s\) URL/i.test(await body()));
await p.evaluate(() => { const t = document.querySelector('#stopBtn'); if (t) t.click(); }); await p.waitForTimeout(300);
for (const bad of ['javascript:alert(1)', 'mailto:a@site.test', 'nu este o adresa', 'ftp://site.test/x']) {
  await run(bad);
  chk('respinsă și nemodificată: ' + bad, (await val()) === bad && /valid http\(s\) URL/i.test(await body()), [await val()]);
}
chk('nicio cerere către schemele respinse', !reqs.some(u => /alert|mailto|ftp/.test(u)), reqs);
await b.close(); process.exit(fail);

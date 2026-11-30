// Teste 2.4.0: raportul copiat grupează linkurile stricate pe priorități (critic/important/informativ), în 8 limbi. Fără rețea.
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0;
const check = (n, c, x) => { if (c) { ok++; console.log('  ok   ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? '  → ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const heads = {en: ['CRITICAL', 'IMPORTANT', 'INFORMATIONAL'], ro: ['CRITIC', 'IMPORTANT', 'INFORMATIV'], fr: ['CRITIQUE', 'IMPORTANT', 'INFORMATIF'], it: ['CRITICO', 'IMPORTANTE', 'INFORMATIVO'], es: ['CRÍTICO', 'IMPORTANTE', 'INFORMATIVO'], pt: ['CRÍTICO', 'IMPORTANTE', 'INFORMATIVO'], de: ['KRITISCH', 'WICHTIG', 'INFORMATIV'], hu: ['KRITIKUS', 'FONTOS', 'TÁJÉKOZTATÓ']};
const notes = new Set();
for (const [lang, h] of Object.entries(heads)) {
  const ctx = await b.newContext(); const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript((l) => { try { localStorage.setItem('surveyor-lang', l); } catch (e) {} window.__clip = null; Object.defineProperty(navigator, 'clipboard', {value: {writeText: (t) => { window.__clip = t; return Promise.resolve(); }}}); }, lang);
  await p.goto(FILE); await p.waitForTimeout(200);
  await p.click('#tabPaste'); await p.fill('#htmlPasteInput', '<a href="#nope">x</a>'); await p.click('#checkPasteBtn');
  await p.waitForFunction(() => !document.getElementById('copyReportBtn').disabled, null, {timeout: 20000}).catch(() => {}); await p.waitForTimeout(300);
  await p.click('#copyReportBtn'); await p.waitForTimeout(150);
  const clip = await p.evaluate(() => window.__clip);
  check(lang + ': raportul are secțiunea de priorități (important pentru ancora lipsă) și nota', clip && clip.includes(h[1]) && !clip.includes(h[0] + ' ') && clip.split('\n').slice(-1)[0].length > 60, clip && clip.slice(0, 400));
  notes.add(clip && clip.split('\n').slice(-1)[0]);
  check(lang + ': 0 erori de pagină', errs.length === 0, errs);
  await ctx.close();
}
check('8 note distincte', notes.size === 8, notes.size);
await b.close();
console.log('\n' + ok + ' ok, ' + bad + ' eșuate'); process.exit(bad ? 1 : 0);

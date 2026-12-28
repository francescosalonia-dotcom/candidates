// Test end-to-end della modalità online con il backend locale (?net=local):
// 3 "dispositivi" (schede) creano una stanza e giocano mosse casuali legali;
// poi l'host chiude la scheda e un altro giocatore prende il controllo.
// Uso: npm test   (richiede Playwright con Chromium; PW_CHANNEL=chrome usa Chrome già installato)
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright');

const PORT = 5199, BASE = `http://localhost:${PORT}`;
const srv = spawn(process.execPath, ['scripts/serve.mjs', String(PORT)], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 600));
let browser;
const fail = async (m) => { console.error('FALLITO:', m); if (browser) await browser.close(); srv.kill(); process.exit(1); };
const errors = [];
browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const open = async (label, url) => {
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  p.on('console', (m) => { if (m.type() === 'error' && !/fonts|Failed to load resource/.test(m.text())) errors.push(`${label}: ${m.text()}`); });
  await p.goto(url); p.label = label; return p;
};

const A = await open('Ada', `${BASE}/?net=local`);
await A.click('#xOnline');
await A.fill('#onName', 'Ada');
await A.click('#onCreate');
await A.waitForSelector('.rcode b');
const code = (await A.textContent('.rcode b')).trim();
console.log('stanza', code);

const B = await open('Bo', `${BASE}/?net=local&room=${code}`);
await B.fill('#onName', 'Bo'); await B.click('#onJoin');
const C = await open('Cy', `${BASE}/?net=local`);
await C.click('#xOnline'); await C.fill('#onName', 'Cy'); await C.fill('#onCode', code); await C.click('#onJoin');
await A.waitForFunction(() => document.querySelectorAll('.lobby .seat').length === 3, null, { timeout: 8000 });
await C.waitForSelector('.lobby');
await A.bringToFront();
await A.click('#lbStart');
for (const p of [A, B, C]) await p.waitForSelector('.board', { timeout: 8000 });
console.log('partita avviata su 3 dispositivi');

// Ognuno vede solo la propria mano
const handIds = (p) => p.$$eval('.me .hand .pc', (els) => els.map((e) => e.dataset.tt));
const meName = (p) => p.textContent('.mepan .meh b');
const [ha, hb] = [await handIds(A), await handIds(B)];
if (!ha.length || !hb.length) await fail('mano non visibile al proprietario');
if ((await meName(A)) !== 'Ada' || (await meName(B)) !== 'Bo' || (await meName(C)) !== 'Cy') await fail('plancia personale errata');
console.log('mani private ok');

const pages = [A, B, C];
const step = async () => {
  for (const p of pages) {
    if (p.isClosed()) continue;
    const k = await p.evaluate(() => {
      const els = [...document.querySelectorAll('#ov [data-k]:not([disabled]), #bar .btn[data-k]:not([disabled]), .pick[data-k], .board .st[data-k]')]
        .filter((e) => !['undo', 'cancel', 'new'].includes(e.dataset.k));
      if (!els.length) return null;
      const pass = els.find((e) => e.dataset.k === 'pass');
      const end = els.find((e) => e.dataset.k === 'end');
      let el;
      if (end && Math.random() < 0.6) el = end;
      else if (pass && Math.random() < 0.12) el = pass;
      else { const pool = els.filter((e) => e.dataset.k !== 'pass'); el = pool[Math.floor(Math.random() * pool.length)] || els[0]; }
      el.click(); return el.dataset.k;
    });
    if (k) return { who: p.label, k };
  }
  return null;
};
const stateOf = (p) => p.evaluate(() => ({ round: +(document.querySelector('.rd b')?.textContent || 0), first: document.querySelector('.log > div')?.textContent, over: !!document.querySelector('.winner') }));

let moves = 0;
const playUntil = async (pred, max) => {
  let idle = 0;
  for (let i = 0; i < max; i++) {
    const s = await step();
    if (s) { moves++; idle = 0; } else if (++idle > 80) return false;
    await new Promise((r) => setTimeout(r, s ? 30 : 100));
    if (await pred()) return true;
  }
  return false;
};
if (!(await playUntil(async () => (await stateOf(B)).round >= 3, 2000))) await fail('la partita non avanza');
await B.waitForTimeout(500);
const [sa, sb, sc] = [await stateOf(A), await stateOf(B), await stateOf(C)];
console.log(`dopo ${moves} mosse: round A=${sa.round} B=${sb.round} C=${sc.round}`);
if (sa.first !== sb.first || sb.first !== sc.first) await fail(`cronaca non allineata:\n A: ${sa.first}\n B: ${sb.first}\n C: ${sc.first}`);

// L'host chiude la scheda: Bo prende il controllo dall'ultimo checkpoint
await A.close();
pages.splice(0, 1);
await B.waitForSelector('#bTake', { timeout: 15000 });
await B.bringToFront();
await B.click('#bTake');
await B.waitForFunction(() => !document.querySelector('#bTake'), null, { timeout: 5000 });
const r0 = (await stateOf(B)).round;
console.log(`Bo ha preso il controllo al round ${r0}`);
// Ada non c'è più: le mosse proseguono finché non tocca a lei
await playUntil(async () => false, 40);
await B.waitForTimeout(500);
const [tb, tc] = [await stateOf(B), await stateOf(C)];
if (tb.first !== tc.first) await fail('dopo il subentro la cronaca non è allineata');
console.log(`dopo il subentro: ${moves} mosse totali, round ${tb.round}, cronaca allineata`);
// Salva e riprendi: tutti chiudono, poi si rientra da "dispositivi" nuovi usando codice + stesso nome
const before = tb.first;
await B.close(); await C.close(); pages.length = 0;
await new Promise((r) => setTimeout(r, 1500));
const B2 = await open('Bo-2', `${BASE}/?net=local&room=${code}`);
await B2.fill('#onName', 'bo'); await B2.click('#onJoin');
await B2.waitForSelector('.board', { timeout: 8000 });
const C2 = await open('Cy-2', `${BASE}/?net=local`);
await C2.click('#xOnline'); await C2.fill('#onName', 'Cy'); await C2.fill('#onCode', code); await C2.click('#onJoin');
await C2.waitForSelector('.board', { timeout: 8000 });
const D = await open('Ada-2', `${BASE}/?net=local`);
await D.click('#xOnline'); await D.fill('#onName', 'Ada'); await D.fill('#onCode', code); await D.click('#onJoin');
await D.waitForSelector('.board', { timeout: 8000 });
await D.waitForTimeout(800);
const [rb, rc, rd] = [await stateOf(B2), await stateOf(C2), await stateOf(D)];
if (rb.first !== before && !rb.first) await fail('partita ripresa vuota');
if (rb.first !== rc.first || rc.first !== rd.first) await fail('dopo la ripresa la cronaca non è allineata');
if ((await meName(D)) !== 'Ada' || (await meName(C2)) !== 'Cy') await fail('posti non riassegnati correttamente alla ripresa');
pages.push(B2, C2, D);
const r1 = (await stateOf(B2)).round;
if (!(await playUntil(async () => (await stateOf(C2)).round > r1, 1500))) await fail('la partita ripresa non avanza');
console.log(`ripresa da nuovi dispositivi ok: round ${r1} → ${(await stateOf(C2)).round}`);
// elenco "partite salvate" nella schermata iniziale
const E = await open('home', `${BASE}/?net=local`);
if (!(await E.$(`[data-sv="${code}"]`))) await fail('la stanza non compare tra le partite salvate');
console.log('partita presente tra le salvate');
if (errors.length) await fail('errori JS:\n' + errors.join('\n'));
console.log('OK');
await browser.close(); srv.kill();

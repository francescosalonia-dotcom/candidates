// Mercato nel browser: ogni giocatore prende tre politici in un turno, online (host e ospite) e sullo stesso schermo.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright');

const PORT = +(process.env.PORT || 5198), BASE = `http://localhost:${PORT}`;
const srv = spawn(process.execPath, ['scripts/serve.mjs', String(PORT)], { stdio: 'ignore' });
const errors = [];
let browser;
const check = (ok, m) => { if (!ok) throw new Error(m); };
const slots = (p) => p.$$eval('.mkt > .pc', (els) => els.map((e) => !e.classList.contains('mkgone')));
const hand = (p) => p.$$eval('.me .hand .pc', (els) => els.length);

async function buyThree(p, watchers, label) {
  await p.bringToFront();
  const before = await hand(p);
  await p.click('#bar [data-k="a:sel"]');
  for (const i of [0, 1, 2]) {
    // sul telefono la barra in basso è alta: la carta va portata in cima, lontano dal suo bordo
    await p.$eval(`.mkt [data-k="m:${i}"].pick`, (e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await p.click(`.mkt [data-k="m:${i}"].pick`);
    // con più colori in riserva il gioco chiede quale token pagare
    await p.waitForFunction((n) => document.querySelectorAll('.mkt .mkgone').length > n || document.querySelector('#bar .tx')?.textContent.includes('scegli il colore del token da pagare'), i, { timeout: 5000 });
    if ((await slots(p)).filter((x) => !x).length <= i) await p.click('#bar .btn[data-k^="r:"]');
    // online la scelta passa dall'host: il posto si svuota solo quando torna la risposta
    await p.waitForFunction((n) => document.querySelectorAll('.mkt .mkgone').length > n, i, { timeout: 5000 });
  }
  check((await slots(p)).join() === 'false,false,false,true,true', `${label}: i posti vuoti dovevano restare vuoti`);
  check((await hand(p)) === before + 3, `${label}: attesi 3 politici in più`);
  for (const w of watchers) await w.waitForFunction(() => document.querySelectorAll('.mkt .mkgone').length === 3, null, { timeout: 5000, polling: 100 });
  if (process.env.SHOT) await p.screenshot({ path: `${process.env.SHOT}-${label}.png` });
  await p.click('#bar [data-k="end"]');
  for (const w of [p, ...watchers]) await w.waitForFunction(() => document.querySelectorAll('.mkt > .pc:not(.mkgone)').length === 5, null, { timeout: 5000, polling: 100 });
  console.log(`${label}: 3 politici in un turno, mercato pieno solo alla fine`);
}

try {
  await new Promise((r) => setTimeout(r, 600));
  browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
  const open = async (ctx, url) => { const p = await ctx.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', (e) => errors.push(e.message)); await p.goto(url); return p; };

  const net = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const A = await open(net, `${BASE}/?net=local`);
  await A.click('#xOnline'); await A.fill('#onName', 'Ada'); await A.click('#onCreate');
  const code = (await A.textContent('.rcode b')).trim();
  const B = await open(net, `${BASE}/?net=local&room=${code}`);
  await B.fill('#onName', 'Bo'); await B.click('#onJoin');
  await A.waitForFunction(() => document.querySelectorAll('.lobby .seat').length === 2);
  await A.click('#lbStart'); await B.waitForSelector('.board');
  for (let t = 0; t < 2; t++) {
    const p = await Promise.any([A, B].map((q) => q.waitForSelector('#bar [data-k="a:sel"]:not([disabled])').then(() => q)));
    await buyThree(p, [p === A ? B : A], p === A ? 'online-host' : 'online-ospite');
  }

  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const L = await open(phone, BASE);
  await L.click('#xStart'); await L.click('[data-k="ready"]');
  await buyThree(L, [], 'stesso-schermo-telefono');
  check(!errors.length, 'errori JS: ' + errors.join('; '));
  console.log('OK');
} catch (e) { console.error('FALLITO:', e.message); process.exitCode = 1; } finally { if (browser) await browser.close(); srv.kill(); }

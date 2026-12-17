// Prova la versione pubblicata con Supabase vero: 4 "dispositivi" (contesti browser separati),
// partita online, poi salva ed esci e ripresa da dispositivi nuovi.
// Uso: node tests/live.mjs [url]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const URL0 = process.argv[2] || 'https://candidates-brown.vercel.app/';
const errors = [];
const b = await chromium.launch();
const fail = async (m) => { console.error('FALLITO:', m); await b.close(); process.exit(1); };
const dev = async (label, url = URL0, mobile = false) => {
  const ctx = await b.newContext(mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage(); p.label = label;
  p.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  p.on('console', (m) => { if (m.type() === 'error' && !/fonts|favicon|Failed to load resource/.test(m.text())) errors.push(`${label}: ${m.text()}`); });
  await p.goto(url); return p;
};
const stateOf = (p) => p.evaluate(() => ({ round: +(document.querySelector('.rd b')?.textContent || 0), first: document.querySelector('.log > div')?.textContent }));
const act = (p) => p.evaluate(() => {
  const els = [...document.querySelectorAll('#ov [data-k]:not([disabled]), #bar .btn[data-k]:not([disabled]), .pick[data-k], .board .st[data-k]')].filter((e) => !['undo', 'cancel', 'new'].includes(e.dataset.k));
  if (!els.length) return null;
  const end = els.find((e) => e.dataset.k === 'end'), pass = els.find((e) => e.dataset.k === 'pass');
  let el; if (end && Math.random() < 0.6) el = end; else if (pass && Math.random() < 0.15) el = pass; else { const pool = els.filter((e) => e.dataset.k !== 'pass'); el = pool[Math.floor(Math.random() * pool.length)] || els[0]; }
  el.click(); return el.dataset.k;
});
const play = async (pages, pred, max) => { let idle = 0, n = 0; for (let i = 0; i < max; i++) { let did = false; for (const p of pages) if (await act(p)) { did = true; n++; break; } if (!did && ++idle > 150) return -1; if (did) idle = 0; await new Promise((r) => setTimeout(r, did ? 250 : 200)); if (await pred()) return n; } return -1; };

const names = ['Ada', 'Bo', 'Cy', 'Dee'];
const A = await dev('Ada');
await A.click('#xOnline'); await A.fill('#onName', 'Ada'); await A.click('#onCreate');
await A.waitForSelector('.rcode b', { timeout: 15000 });
const code = (await A.textContent('.rcode b')).trim(); console.log('stanza creata su Supabase:', code);
const others = [];
for (const [i, n] of names.slice(1).entries()) { const p = await dev(n, `${URL0}?room=${code}`, i === 1); await p.fill('#onName', n); await p.click('#onJoin'); await p.waitForSelector('.lobby', { timeout: 15000 }); others.push(p); }
await A.waitForFunction(() => document.querySelectorAll('.lobby .seat').length === 4, null, { timeout: 15000 });
await A.waitForTimeout(1500); await A.click('#lbStart');
const all = [A, ...others];
for (const p of all) await p.waitForSelector('.board', { timeout: 20000 });
console.log('partita a 4 avviata su 4 dispositivi (uno mobile)');
for (const [i, p] of all.entries()) if ((await p.textContent('.mepan .meh b')) !== names[i]) await fail('plancia personale errata per ' + names[i]);
let n = await play(all, async () => (await stateOf(A)).round >= 2, 600);
if (n < 0) await fail('la partita non avanza');
await A.waitForTimeout(1500);
const s = await Promise.all(all.map(stateOf));
console.log(`round ${s.map((x) => x.round).join('/')} dopo ${n} mosse`);
if (new Set(s.map((x) => x.first)).size !== 1) await fail('cronaca non allineata tra i dispositivi');
const savedLog = s[0].first;

// Salva ed esci: tutti chiudono. Si riprende da dispositivi nuovi con codice + stesso nome.
await A.waitForTimeout(1500);
for (const p of all) await p.context().close();
console.log('tutti usciti; ripresa da nuovi dispositivi…');
const R = [];
for (const nm of ['Bo', 'Ada', 'Dee', 'Cy']) { const p = await dev(nm + '*'); await p.click('#xOnline'); await p.fill('#onName', nm); await p.fill('#onCode', code); await p.click('#onJoin'); R.push(p); }
// chi rientra con il nome dell'host torna host; se l'host mancasse, qualcuno prende il controllo
for (let t = 0; t < 60 && !(await Promise.all(R.map((p) => p.$('.board')))).every(Boolean); t++) {
  for (const p of R) { const w = await p.$('#wTake'); if (w) { await w.click(); console.log(p.label, 'prende il controllo'); } }
  await new Promise((r) => setTimeout(r, 500));
}
for (const p of R) await p.waitForSelector('.board', { timeout: 5000 });
await R[0].waitForTimeout(1500);
const r = await Promise.all(R.map(stateOf));
console.log(`ripresa al round ${r[0].round}; ultimo evento salvato: "${savedLog}"`);
if (new Set(r.map((x) => x.first)).size !== 1) await fail('dopo la ripresa la cronaca non è allineata');
n = await play(R, async () => (await stateOf(R[1])).round > r[0].round, 600);
if (n < 0) await fail('la partita ripresa non avanza');
console.log(`la partita ripresa prosegue: round ${(await stateOf(R[1])).round}`);
if (errors.length) await fail('errori JS:\n' + errors.join('\n'));
console.log('OK');
await b.close();

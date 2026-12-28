// Carica il motore di public/js/game.js fuori dal browser, per test e simulazioni.
// Il caso del gioco (mazzi, ordine, legge iniziale) dipende solo dal seme: stesso seme, stessa partita.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export const GAME = fileURLToPath(new URL('../../public/js/game.js', import.meta.url));

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const fakeEl = () => new Proxy(function () {}, {
  get: (_, k) => (k === Symbol.toPrimitive ? () => '' : typeof k === 'string' ? fakeEl() : undefined),
  set: () => true,
  apply: () => fakeEl(),
});

export function loadEngine(file = GAME) {
  let src = readFileSync(file, 'utf8').trimStart();
  const end = src.lastIndexOf('const start=d=>');
  if (src[0] !== '{' || end < 0) throw new Error('game.js ha una struttura inattesa: aggiornare scripts/sim/engine.mjs');
  // via il blocco esterno e l'avvio dell'interfaccia
  src = src.slice(1, end);
  // nel gioco una mossa fallita viene annullata con un avviso; qui deve far fallire la prova
  const swallow = "console.error(e);flash('Mossa non valida";
  if (src.split(swallow).length !== 2) throw new Error('gestione errori di playerTurn cambiata: aggiornare scripts/sim/engine.mjs');
  src = src.replace(swallow, "throw e;flash('Mossa non valida");
  const document = {
    addEventListener() {}, querySelector: fakeEl, querySelectorAll: () => [], createElement: fakeEl,
    body: fakeEl(), getElementById: () => null,
  };
  const ctx = {
    document, console, performance, setTimeout, clearTimeout, queueMicrotask, URL, URLSearchParams,
    addEventListener() {}, localStorage: { getItem: () => null, setItem() {} }, navigator: {}, location: { href: 'http://x/', search: '' },
  };
  ctx.window = ctx;
  src += `
  let answer=null;const DONE=new Error('fine partita');
  render=()=>{};flash=()=>{};checkpoint=()=>{};
  handoff=async pid=>{S.viewer=pid};
  ask=async o=>{if(o.final)throw DONE;const k=await answer(o);if(k==='cancel')throw CANCEL;
    if(!(o.keys||[]).includes(k)&&!(o.buttons||[]).some(b=>b.k===k&&!b.dis))throw new Error('risposta non valida: '+k+' a: '+(o.text||''));return k};
  globalThis.G={CARD,COST,get S(){return S},set S(v){S=v},newGame,scores,evalC,resolveC,midterm:typeof midterm==='function'?midterm:null,standings:typeof standings==='function'?standings:null,turnOpts,playerTurn,upgradeRules:typeof upgradeRules==='function'?upgradeRules:null,
    seed(r){Math.random=r},onAsk(f){answer=f},
    async play(){try{await mainLoop()}catch(e){if(e!==DONE)throw e}return S}};`;
  vm.runInNewContext(src, ctx, { filename: file });
  return ctx.G;
}

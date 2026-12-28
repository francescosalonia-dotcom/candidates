// Regole del mercato, provate sul motore vero senza browser. Uso: npm run test:rules
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine, rng } from '../scripts/sim/engine.mjs';
import { makeBot } from '../scripts/sim/bot.mjs';

const G = loadEngine();
const plain = (x) => JSON.parse(JSON.stringify(x));
const total = (r) => r.Y + r.P + r.B;

// Gioca un turno del giocatore 0 con risposte in sequenza; una risposta può essere una funzione del prompt.
async function turn(answers, setup = () => {}) {
  G.seed(rng(7));
  G.newGame(['Ada', 'Bo'], false);
  G.S.phase = 'turns';
  const p = G.S.players[0];
  p.init = 3; p.res = { Y: 5, P: 0, B: 0 };
  setup(p);
  const start = plain(G.S), seen = [];
  G.onAsk((o) => {
    seen.push({ text: o.text, keys: [...(o.keys || [])], turn: !!o.turn, market: plain(G.S.market) });
    if (!answers.length) throw new Error('prompt inatteso: ' + o.text);
    const a = answers.shift();
    return typeof a === 'function' ? a(o) : a;
  });
  await G.playerTurn(0);
  assert.equal(answers.length, 0, 'risposte non usate');
  return { start, seen, S: G.S, p: G.S.players[0] };
}

test('tre politici in un turno: una sola iniziativa, prezzi fissi, mercato pieno solo alla fine', async () => {
  const { start, seen, S, p } = await turn(['a:sel', 'm:1', 'm:0', 'm:4', 'end']);
  const m = start.market;
  assert.equal(p.init, 2);
  assert.equal(total(p.res), 5 - 1 - 0 - 2);
  assert.deepEqual([...p.hand].slice(-3), [m[1], m[0], m[4]]);
  assert.deepEqual(seen.at(-1).market, [null, null, m[2], m[3], null]);
  assert.deepEqual([...S.market].slice(0, 2), [m[2], m[3]]);
  assert.equal(S.market.filter(Boolean).length, 5);
});

test('si possono prendere tutte le carte se bastano i token', async () => {
  const { p, S } = await turn(['a:sel', 'm:0', 'm:1', 'm:2', 'm:3', 'm:4', 'end'], (q) => { q.res.Y = 6; });
  assert.equal(p.hand.length, 6);
  assert.equal(total(p.res), 0);
  assert.equal(S.market.length, 5);
});

test('senza token sufficienti le carte care non sono selezionabili', async () => {
  const { seen } = await turn(['a:sel', 'm:1', 'end'], (q) => { q.res.Y = 1; });
  assert.deepEqual(seen[1].keys, ['m:0', 'm:1', 'm:2']);
  assert.deepEqual(seen[2].keys.filter((k) => k.startsWith('m:')), ['m:0']);
});

test('dopo un’altra azione principale non si compra', async () => {
  const { seen } = await turn(['a:inf', (o) => o.keys[0], 'done', 'end']);
  assert.ok(!seen.at(-1).keys.some((k) => k.startsWith('m:')));
});

test('ogni acquisto si può annullare', async () => {
  const { start, p, S } = await turn(['a:sel', 'm:0', 'm:1', 'undo', 'end']);
  assert.equal(p.hand.length, start.players[0].hand.length + 1);
  assert.equal(total(p.res), 5);
  assert.equal(S.market[0], start.market[1]);
});

test('Reclutamento mirato sconta solo la prima carta a pagamento', async () => {
  const { p } = await turn(['a:sel', 'm:0', 'm:3', 'm:4', 'end'], (q) => q.tiles.push('P3'));
  assert.equal(total(p.res), 5 - 0 - 1 - 2);
});

test('Scuola quadri scatta una volta a fine turno, a mercato pieno', async () => {
  const { start, seen, p } = await turn(['a:sel', 'm:0', 'm:1', 'end', (o) => o.keys[0]], (q) => q.tiles.push('P4'));
  assert.equal(p.hand.length, start.players[0].hand.length + 3);
  assert.equal(seen.at(-1).market.filter(Boolean).length, 5);
});

test('scorrere il mercato scarta subito ma riempie a fine turno', async () => {
  const { start, seen, S } = await turn(['f:scroll', 'a:sel', 'm:1', 'end']);
  assert.equal(seen[1].market[0], null);
  assert.deepEqual(seen[2].keys, ['m:1', 'm:2', 'm:3', 'm:4']);
  assert.ok(S.discard.includes(start.market[0]));
  assert.equal(S.market.filter(Boolean).length, 5);
});

test('Nero 2 e Rosa 2 ignorano i posti vuoti', async () => {
  const nero = await turn(['a:sel', 'm:0', 'r:0:B', 'go', (o) => { assert.deepEqual([...o.keys], ['m:1', 'm:2', 'm:3', 'm:4']); return 'm:2'; }, 'ok', 'end'], (q) => { q.res.B = 1; q.tr.B = 1; });
  assert.deepEqual(nero.seen.at(-1).market.map(Boolean), [false, true, false, true, true]);
  const rosa = await turn(['a:sel', 'm:0', 'r:0:P', 'go', (o) => o.keys[0], (o) => { assert.deepEqual([...o.keys], ['m:1', 'm:2', 'm:3', 'm:4']); return 'm:1'; }, 'done', 'end'], (q) => { q.res.P = 1; q.tr.P = 1; });
  assert.equal(rosa.seen.at(-1).market[1], rosa.start.players[0].hand[0]);
});

test('Rosa 2 e Nero 2 con mercato vuoto non bloccano il turno e non consumano il bonus', async () => {
  const { p } = await turn(['r:0:P', 'go', 'r:0:B', 'go', 'pass', 'y'], (q) => { G.S.market = [null, null, null, null, null]; q.res = { Y: 0, P: 1, B: 1 }; q.tr.P = 1; q.tr.B = 1; });
  assert.ok(!p.used.P2 && !p.used.B2);
});

test('un salvataggio della versione 1 prosegue con le regole nuove', () => {
  G.newGame(['Ada', 'Bo'], false);
  G.S.v = 1;
  G.upgradeRules();
  assert.equal(G.S.v, 2);
  assert.match(G.S.log.at(-1).t, /regole precedenti/);
});

test('stesso seme, stessa partita', async () => {
  const play = async () => { G.seed(rng(42)); G.onAsk(makeBot(G, rng(43))); G.newGame(['A', 'B', 'C'], false); await G.play(); return JSON.stringify(G.S); };
  assert.equal(await play(), await play());
});

test('50 partite tra bot: si chiudono tutte, nessuna carta persa o doppia', async () => {
  for (let i = 0; i < 50; i++) {
    G.seed(rng(i)); G.onAsk(makeBot(G, rng(1000 + i)));
    G.newGame(['A', 'B', 'C', 'D'].slice(0, 2 + (i % 3)), false);
    const S = await G.play();
    const cards = [...S.deck, ...S.discard, ...S.market, ...S.players.flatMap((p) => [...p.hand, ...p.aside]), ...S.circs.flatMap((c) => c.cands.map((k) => k.c))];
    assert.equal(cards.length, 120);
    assert.equal(new Set(cards).size, 120);
  }
});

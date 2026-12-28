// Regole di mercato e punteggio, provate sul motore vero senza browser. Uso: npm run test:rules
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadEngine, rng, GAME } from '../scripts/sim/engine.mjs';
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

test('i salvataggi precedenti proseguono con le regole nuove, quelli conclusi restano come sono', () => {
  for (const v of [1, 2, 3, 4]) {
    G.newGame(['Ada', 'Bo'], false);
    G.S.v = v; delete G.S.rank;
    G.S.circs[1].cands = [{ pid: 0, c: 'POL-001', rev: false, used: false }];
    G.S.circs[0].closed = true; G.S.circs[0].res = { win: 1, pts: 3, axes: 3, notes: [] };
    G.upgradeRules();
    assert.equal(G.S.v, 6);
    assert.deepEqual(plain(G.S.circs[1].cands), [{ pid: 0, c: 'POL-001' }]);
    assert.deepEqual(plain(G.S.rank), plain(G.S.order).reverse());
    assert.equal(G.scores()[1].local, 3);
  }
  G.newGame(['Ada', 'Bo'], false);
  G.S.v = 2; delete G.S.rank; G.S.phase = 'over'; G.S.law = 'M';
  const [a, b] = G.S.circs.filter((c) => c.terr === 'M');
  a.res = { win: 0, pts: 2, axes: 2, notes: [] }; b.res = { win: 1, pts: 2, axes: 2, notes: [] };
  G.upgradeRules();
  assert.equal(G.S.v, 2);
  assert.deepEqual([...G.scores()].map((r) => r.law), [3, 3]);
});

// Prepara la circoscrizione 0 con preferenze e candidati scelti. cands: [giocatore, valori, effetto]
function district(names, pref, cands, rank) {
  G.newGame(names, false);
  G.S.rank = rank; const c = G.S.circs[0]; c.v = pref;
  c.cands = cands.map(([pid, v, e = ''], n) => { G.CARD['T' + n] = { id: 'T' + n, n: 'Prova ' + n, v, a: 'R', f: 'Mixed', e }; return { pid, c: 'T' + n }; });
  return c;
}
const vote = (decl = null) => plain(G.resolveC(0, decl));

test('la forza iniziale è l’inverso dell’ordine di turno', () => {
  G.newGame(['A', 'B', 'C', 'D'], false);
  assert.deepEqual(plain(G.S.rank), plain(G.S.order).reverse());
});

test('spareggi in ordine: vicinanza, distanza totale, forza', () => {
  // asse 0 più vicino Ada; asse 1 pari, distanza totale minore Ada; asse 2 più vicino Ada
  district(['Ada', 'Bo'], [3, 3, 3], [[0, [3, 4, 3]], [1, [4, 4, 4]]], [1, 0]);
  let r = vote();
  assert.deepEqual(r.axW, [0, 0, 0]); assert.deepEqual(r.axBy, ['near', 'dist', 'near']);
  // assi 0 e 1 vanno al più vicino, asse 2 è pari anche nella distanza totale: decide la forza
  for (const rank of [[0, 1], [1, 0]]) {
    district(['Ada', 'Bo'], [3, 3, 3], [[0, [3, 4, 4]], [1, [4, 3, 4]]], rank);
    r = vote();
    assert.deepEqual(r.axBy, ['near', 'near', 'force']);
    assert.equal(r.axW[2], rank[0]);
    assert.equal(r.win, rank[0]);
    assert.deepEqual(r.by, { [rank[0]]: 2, [rank[1]]: 1 });
  }
});

test('la distanza totale spareggia solo tra i candidati pari su quell’asse', () => {
  // sull'asse 0 sono pari Ada e Bo; Cy è il più vicino in totale ma lì è più lontano
  district(['Ada', 'Bo', 'Cy'], [3, 3, 3], [[0, [3, 5, 5]], [1, [3, 5, 4]], [2, [4, 3, 3]]], [0, 1, 2]);
  const r = vote();
  assert.deepEqual(r.axW, [1, 2, 2]); assert.deepEqual(r.by, { 1: 1, 2: 2 });
});

test('tre giocatori possono prendere un punto ciascuno', () => {
  district(['Ada', 'Bo', 'Cy'], [3, 3, 3], [[0, [3, 5, 5]], [1, [5, 3, 5]], [2, [5, 5, 3]]], [2, 0, 1]);
  const r = vote();
  assert.deepEqual(r.by, { 0: 1, 1: 1, 2: 1 }); assert.equal(r.win, 2);
});

test('candidato unico: 3 punti; nessun candidato: nessun punto', () => {
  district(['Ada', 'Bo'], [3, 3, 3], [[1, [1, 1, 1]]], [0, 1]);
  assert.deepEqual(vote().by, { 1: 3 });
  district(['Ada', 'Bo'], [3, 3, 3], [], [0, 1]);
  const r = vote(); assert.equal(r.win, null); assert.deepEqual(r.by, {});
});

test('Macchina elettorale, Leadership carismatica ed elezione anticipata', () => {
  district(['Ada', 'Bo'], [3, 3, 3], [[0, [3, 3, 3]], [1, [5, 5, 5], 'S3']], [0, 1]);
  assert.deepEqual(vote().by, { 0: 2 });
  const s4 = () => district(['Ada', 'Bo'], [3, 3, 3], [[0, [3, 3, 5], 'S4'], [1, [5, 5, 3]]], [0, 1]);
  s4(); assert.deepEqual(vote().by, { 0: 3, 1: 1 });
  s4(); assert.deepEqual(vote(0).by, { 0: 2, 1: 1 });
  s4(); assert.deepEqual(vote(1).by, { 0: 3, 1: 1 });
  district(['Ada', 'Bo'], [3, 3, 3], [[0, [3, 3, 3]], [1, [5, 5, 5]]], [0, 1]);
  assert.deepEqual(vote(0).by, { 0: 2 });
});

test('il bonus di legge in parità va per intero al più forte, e a nessuno se non ci sono punti', () => {
  G.newGame(['Ada', 'Bo', 'Cy'], false);
  G.S.law = 'S'; G.S.rank = [1, 0, 2];
  const [a1, a2] = G.S.circs.filter((c) => c.terr === 'A');
  a1.res = { win: 0, by: { 0: 2, 2: 1 }, notes: [] }; a2.res = { win: 1, by: { 1: 2, 2: 1 }, notes: [] };
  assert.deepEqual([...G.scores()].map((r) => r.law), [0, 4, 0]);
});

test('parità nel punteggio finale: circoscrizioni conquistate, poi forza', () => {
  G.newGame(['Ada', 'Bo'], false);
  G.S.players.forEach((p) => { p.aside = []; }); G.S.law = 'G'; G.S.rank = [1, 0];
  const c = G.S.circs;
  c[0].res = { win: 0, by: { 0: 1 }, notes: [] }; c[1].res = { win: 1, by: { 1: 1 }, notes: [] };
  assert.equal(G.standings()[0].i, 1);
  c[1].res = { win: null, by: { 1: 1 }, notes: [] };
  assert.equal(G.standings()[0].i, 0);
});

// --- candidature palesi ed effetti al piazzamento ---
const card = (e) => Object.values(G.CARD).find((c) => c.e === e && !c.id.startsWith('T')).id;
const place = (e, more = [], setup = () => {}) => turn(['a:cand', (o) => o.keys[0], 'c:0', ...more, 'end'], (q) => { q.hand = [card(e)]; G.S.rank = [1, 0]; setup(q); });

test('candidare è palese e attiva subito l’effetto', async () => {
  let r = await place('M1', ['col:P']);
  assert.equal(r.p.res.P, 1); assert.deepEqual(plain(r.S.circs[0].cands), [{ pid: 0, c: card('M1') }]);
  assert.ok(r.S.log.some((l) => l.t.includes(G.CARD[card('M1')].n)));
  r = await place('M2'); assert.deepEqual(plain(r.S.rank), [0, 1]);
  r = await place('M3', ['l:G']); assert.equal(r.S.laws.G, 1);
  await place('S3'); await place('S4');
});

test('Mandato popolare e Rete territoriale spostano un indicatore al piazzamento', async () => {
  let r = await place('S1', [(o) => { assert.ok(o.keys.length && o.keys.every((k) => k.startsWith('st:0:'))); return o.keys[0]; }], () => { G.S.circs[0].v = [3, 3, 3]; });
  assert.equal(total(r.p.res), 6);
  r = await place('S2', [(o) => { assert.ok(o.keys.length && o.keys.every((k) => k.startsWith('st:1:'))); return o.keys[0]; }], () => { G.S.circs[1].v = [3, 3, 3]; });
  assert.equal(total(r.p.res), 5);
});

test('chi è già primo prende 1 token invece di salire', async () => {
  const { p, S } = await place('M2', ['col:B'], () => { G.S.rank = [0, 1]; });
  assert.equal(p.res.B, 1); assert.deepEqual(plain(S.rank), [0, 1]);
});

test('salire di 1 supera solo chi sta subito sopra', async () => {
  const { S } = await place('M2', [], () => { G.S.players.push({ ...plain(G.S.players[1]), name: 'Cy' }); G.S.rank = [2, 1, 0]; });
  assert.deepEqual(plain(S.rank), [2, 0, 1]);
});

const pink = (q) => { q.tr.P = 3; q.hand = []; G.S.rank = [1, 0]; G.S.circs[0].cands = [{ pid: 0, c: card('M2') }]; };
test('Rosa 3: sali di 1 oppure sposta, senza riattivare l’effetto', async () => {
  let r = await turn(['a:P3', 'up', 'end'], pink);
  assert.deepEqual(plain(r.S.rank), [0, 1]); assert.equal(r.p.spent.P, 3);
  r = await turn(['a:P3', 'k:0:' + card('M2'), 'c:3', 'end'], pink);
  assert.deepEqual(plain(r.S.rank), [1, 0]); assert.equal(r.S.circs[0].cands.length, 0); assert.equal(r.S.circs[3].cands[0].c, card('M2'));
  // scambio tra due propri candidati
  r = await turn(['a:P3', 'k:0:' + card('M2'), 'c:3', 'end'], (q) => { pink(q); G.S.circs[3].cands = [{ pid: 0, c: card('M1') }]; });
  assert.equal(r.S.circs[0].cands[0].c, card('M1')); assert.equal(r.S.circs[3].cands[0].c, card('M2'));
  // senza candidati resta solo la salita
  r = await turn(['a:P3', 'end'], (q) => { pink(q); G.S.circs[0].cands = []; });
  assert.deepEqual(plain(r.S.rank), [0, 1]);
});

test('Opposizione organizzata esegue anche l’altra opzione di Rosa 3', async () => {
  const id = 'k:0:' + card('M2'), i4 = (q) => { pink(q); q.tiles.push('I4'); };
  for (const seq of [['up', id, 'c:3'], [id, 'c:3']]) {
    const { S, p } = await turn(['a:P3', ...seq, 'end'], i4);
    assert.deepEqual(plain(S.rank), [0, 1]); assert.equal(S.circs[3].cands.length, 1); assert.ok(p.used.I4);
  }
  const { p } = await turn(['a:P3', 'up', 'done', 'end'], i4);
  assert.ok(!p.used.I4);
});

test('Nero 3 dà un Posizionamento e fa salire di 1', async () => {
  const { S, p } = await turn(['a:B3', 't:P0', 'end'], (q) => { q.tr.B = 3; G.S.rank = [1, 0]; });
  assert.deepEqual([...p.tiles], ['P0']); assert.deepEqual(plain(S.rank), [0, 1]);
});

test('Osservatorio elettorale: 1 token, una volta per round, non se si è già primi', async () => {
  const has = (o) => o.buttons.some((b) => b.k === 'f:up6');
  const { S, p } = await turn(['f:up6', (o) => { assert.ok(!has(o)); return 'pass'; }, 'y'], (q) => { q.tiles.push('P6'); G.S.rank = [1, 0]; });
  assert.deepEqual(plain(S.rank), [0, 1]); assert.equal(total(p.res), 4);
  await turn([(o) => { assert.ok(!has(o)); return 'pass'; }, 'y'], (q) => { q.tiles.push('P6'); G.S.rank = [0, 1]; });
});

test('anche la sostituzione dopo Rosa 6 e le candidature gratuite attivano l’effetto', async () => {
  let r = await turn(['a:P6', (o) => o.keys[0], (o) => { assert.equal(o.who, 1); return o.keys[0]; }, 'end'], (q) => {
    q.tr.P = 6; G.S.rank = [0, 1]; G.S.circs[0].cands = [{ pid: 1, c: card('M1') }]; G.S.players[1].hand = [card('M2')]; });
  assert.deepEqual(plain(r.S.rank), [1, 0]); assert.equal(r.S.circs[0].cands[0].c, card('M2'));
  r = await turn(['r:0:P', 'go', (o) => o.keys[0], 'c:0', 'pass', 'y'], (q) => { q.res.P = 1; q.tr.P = 4; q.hand = [card('M2')]; G.S.rank = [1, 0]; });
  assert.deepEqual(plain(r.S.rank), [0, 1]);
});

test('elezione anticipata: Convergenza programmatica agisce prima del conteggio', async () => {
  const { S } = await turn(['a:Y6', 'c:0', 'st:0:0:1', 'done', 'ok', 'end'], (q) => {
    q.tr.Y = 6; q.tiles.push('I5'); G.S.circs[0].v = [3, 3, 3];
    G.CARD.TA = { ...G.CARD['POL-001'], id: 'TA', e: '', v: [4, 5, 5] }; G.CARD.TB = { ...G.CARD.TA, id: 'TB', v: [3, 3, 3] };
    G.S.circs[0].cands = [{ pid: 0, c: 'TA' }, { pid: 1, c: 'TB' }]; });
  assert.deepEqual(plain(S.circs[0].res.axW), [0, 1, 1]);
});

// --- elezioni intermedie ---
const seats = (list) => list.forEach(([ci, v, cands]) => { G.S.circs[ci].v = v; G.S.circs[ci].cands = cands.map(([pid, w, e = ''], n) => { const id = `T${ci}${n}`; G.CARD[id] = { id, n: id, v: w, a: 'R', f: 'Mixed', e }; return { pid, c: id }; }); });
const M = [3, 3, 3], FAR = [5, 5, 5];

test('intermedie: 2, 1 e 0 punti, solo circoscrizioni aperte con almeno 2 candidati, senza S3 e S4', () => {
  G.newGame(['Ada', 'Bo', 'Cy'], false); G.S.law = 'G'; G.S.rank = [2, 1, 0];
  seats([
    [0, M, [[0, M], [1, FAR, 'S3']]],                       // 3 assi: 2 punti anche contro Macchina elettorale
    [1, M, [[1, [3, 3, 5], 'S4'], [0, [5, 5, 3]]]],         // 2 assi: 1 punto anche con Leadership; 1 asse: 0
    [2, M, [[2, M]]],                                       // un solo candidato: non vota
    [3, M, [[2, M], [0, FAR]]],                             // chiusa: non vota
  ]);
  G.S.circs[3].closed = true; G.S.circs[3].res = { win: 2, by: { 2: 3 }, notes: [] };
  const before = JSON.stringify(G.S.circs), m = plain(G.midterm());
  assert.deepEqual(m.circ, [2, 1, 0]); assert.deepEqual(m.list.map((x) => x.ci), [0, 1]);
  assert.deepEqual(m.bonus, [0, 0, 0], 'nessun punto nel territorio grande: nessun bonus');
  assert.equal(JSON.stringify(G.S.circs), before, 'le circoscrizioni non cambiano');
});

test('intermedie: bonus di legge ridotto, in parità al più forte', () => {
  const setup = (law) => { G.newGame(['Ada', 'Bo'], false); G.S.law = law; G.S.rank = [1, 0];
    seats([[0, M, [[0, M], [1, FAR]]], [1, M, [[1, M], [0, FAR]]], [2, M, [[0, M], [1, FAR]]], [4, M, [[0, M], [1, FAR]]], [7, M, [[1, M], [0, FAR]]]]); return plain(G.midterm()).bonus; };
  assert.deepEqual(setup('S'), [1, 1]); // Piccolo A in parità al più forte, Piccolo B ad Ada
  assert.deepEqual(setup('M'), [3, 0]);
  assert.deepEqual(setup('G'), [0, 3]);
});

test('intermedie: una volta sola, al loro round, anche uscendo e riprendendo, e contano nel totale', async () => {
  const G = loadEngine();
  const run = async (stopAt) => {
    G.seed(rng(5)); const bot = makeBot(G, rng(6)); let shown = 0, saved = null;
    G.onAsk((q) => { if (q.modal && q.modal.title === 'Elezioni intermedie') { shown++; assert.equal(G.S.round, 4); if (stopAt && !saved) { saved = JSON.stringify(G.S); throw new Error('uscita'); } } return bot(q); });
    G.newGame(['A', 'B', 'C'], false);
    if (stopAt) { await assert.rejects(G.play(), /uscita/); G.S = JSON.parse(saved); }
    await G.play();
    return { shown, mid: plain(G.S.mid), saved, logs: G.S.log.filter((l) => l.t === '— Elezioni intermedie —').length };
  };
  const a = await run(false), b = await run(true);
  assert.equal(a.shown, 1); assert.equal(b.shown, 2); assert.deepEqual(a.mid, b.mid); assert.deepEqual(JSON.parse(b.saved).mid, b.mid);
  assert.ok(a.logs <= 1 && b.logs <= 1); assert.ok(a.mid.list.length);
  G.scores().forEach((r) => { assert.equal(r.mid, G.S.mid.circ[r.i] + G.S.mid.bonus[r.i]); assert.equal(r.tot, r.local + r.mid + r.law + r.aff + r.eq); });
});

test('intermedie: dopo il round 5 in due, dopo il round 4 in tre o quattro', () => {
  assert.deepEqual([2, 3, 4].map((n) => { G.newGame(['A', 'B', 'C', 'D'].slice(0, n), false); return G.S.midR; }), [5, 4, 4]);
  G.newGame(['A', 'B', 'C'], false); delete G.S.midR; G.S.v = 5; G.S.round = 5; G.upgradeRules();
  assert.equal(G.S.midR, 5, 'chi era al round 5 con le regole precedenti non perde le intermedie');
});

test('bonus finali: valori nuovi, e valori di allora per le partite già concluse', () => {
  const total = (v, phase) => {
    G.newGame(['Ada', 'Bo'], false); const S = G.S; S.law = 'M'; S.rank = [0, 1];
    const reds = Object.values(G.CARD).filter((c) => c.a === 'R').map((c) => c.id);
    S.players[0].aside = reds.slice(0, 5); S.players[0].spent = { Y: 6, P: 9, B: 6 }; S.players[1].aside = [];
    const c = S.circs.find((x) => x.terr === 'M'); c.res = { win: 0, by: { 0: 3 }, notes: [] };
    S.v = v; S.phase = phase; G.upgradeRules();
    const r = G.scores()[0]; return [r.law, r.aff, r.eq];
  };
  assert.deepEqual(total(6, 'play'), [8, 2, 2]);
  assert.deepEqual(total(5, 'over'), [6, 1, 1]);
  assert.deepEqual(total(5, 'play'), [8, 2, 2]);
});

test('una partita ripresa dopo il round 5 prosegue senza intermedie', async () => {
  const G = loadEngine(); G.seed(rng(8)); G.onAsk(makeBot(G, rng(9))); G.newGame(['A', 'B'], false);
  G.S.v = 4; G.S.round = 7; G.upgradeRules(); await G.play();
  assert.equal(G.S.mid, undefined); assert.equal(G.S.phase, 'over');
});

test('nessun testo del gioco parla più di carte coperte o rivelazioni', () => {
  const src = readFileSync(GAME, 'utf8').split('\n').filter((l) => !l.includes('delete k.rev')).join('\n');
  assert.doesNotMatch(src, /rivel(a|at|az)|copert[oi]\b|osserva segret/i);
});

test('stesso seme, stessa partita', async () => {
  const G = loadEngine();
  const play = async () => { G.seed(rng(42)); G.onAsk(makeBot(G, rng(43))); G.newGame(['A', 'B', 'C'], false); await G.play(); return JSON.stringify(G.S); };
  assert.equal(await play(), await play());
});

test('50 partite tra bot: si chiudono tutte, nessuna carta persa o doppia', async () => {
  const G = loadEngine();
  for (let i = 0; i < 50; i++) {
    G.seed(rng(i)); G.onAsk(makeBot(G, rng(1000 + i)));
    G.newGame(['A', 'B', 'C', 'D'].slice(0, 2 + (i % 3)), false);
    const S = await G.play();
    const cards = [...S.deck, ...S.discard, ...S.market, ...S.players.flatMap((p) => [...p.hand, ...p.aside]), ...S.circs.flatMap((c) => c.cands.map((k) => k.c))];
    assert.equal(cards.length, 120);
    assert.equal(new Set(cards).size, 120);
    for (const c of S.circs) if (c.cands.length > 1) assert.ok(c.res.axW.every((x) => x != null), 'asse conteso senza vincitore');
  }
});

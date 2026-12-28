// Simula partite tra bot e stampa le misure di bilanciamento.
// Uso: npm run sim -- --games 1000 --players 2,3,4 [--seed 1] [--file percorso/game.js] [--style forza|legge] [--json]
// Con --style un solo giocatore, a rotazione tra i posti, usa quello stile contro bot equilibrati.
// Con --file si misurano altre regole sugli stessi semi, per confrontare prima e dopo.
import { parseArgs } from 'node:util';
import { loadEngine, rng, GAME } from './engine.mjs';
import { makeBot } from './bot.mjs';

const { values: o } = parseArgs({ options: {
  games: { type: 'string', default: '300' }, players: { type: 'string', default: '2,3,4' },
  seed: { type: 'string', default: '1' }, file: { type: 'string', default: GAME }, json: { type: 'boolean', default: false }, style: { type: 'string' },
} });
const G = loadEngine(o.file), N = +o.games, out = [];

for (const n of o.players.split(',').map(Number)) {
  const wins = Array(n).fill(0), src = { local: 0, mid: 0, law: 0, aff: 0, eq: 0 };
  let sel = 0, bought = 0, multi = 0, cands = 0, filled = 0, turns = 0, points = 0, gap = 0;
  const axes = { near: 0, dist: 0, force: 0 }, law = { all: 0, tie: 0 };
  let climbs = 0, styled = 0, lastAx = 0, contested = 0, midSeats = 0, midLead = 0, midPoints = 0;
  for (let g = 0; g < N; g++) {
    const seed = (+o.seed * 1e6 + g) * 10 + n;
    G.seed(rng(seed));
    const bot = makeBot(G, rng(seed + 5e8)), special = o.style ? makeBot(G, rng(seed + 7e8), o.style) : null, seat = g % n;
    let run = 0, rank = null, lead = null;
    // ogni salita scambia due vicini: chi migliora di posto ha guadagnato una posizione
    const watch = () => { const now = G.S.rank; if (!now) return; if (rank) now.forEach((i, p) => { climbs += Math.max(0, rank.indexOf(i) - p); }); rank = [...now]; };
    const close = () => { if (run) { bought += run; if (run > 1) multi++; } run = 0; };
    G.onAsk((q) => {
      watch();
      // chi è in testa dopo le intermedie, con i punti già sicuri; in parità il più forte
      if (G.S.mid && lead == null) { const p = G.S.players.map((_, i) => G.S.mid.circ[i] + G.S.mid.bonus[i] + G.S.circs.reduce((a, c) => a + ((c.res && c.res.by[i]) || 0), 0)), m = Math.max(...p); lead = G.S.rank.find((i) => p[i] === m); midSeats += G.S.mid.list.length; }
      const k = (special && (q.who ?? (G.S.turn ? G.S.turn.pid : 0)) === seat ? special : bot)(q);
      if (q.turn) { if (!k.startsWith('m:') && ['end', 'pass'].includes(k)) { close(); turns++; } else if (k === 'a:sel') sel++; }
      if (/^Selezionare politici: clicca le carte/.test(q.text || '')) { if (k === 'ok') run = q.sel.length; }
      else if (k.startsWith('m:') && (q.turn || /^Selezionare/.test(q.text || ''))) run++;
      return k;
    });
    G.newGame(Array.from({ length: n }, (_, i) => 'P' + (i + 1)), false);
    const first = [...G.S.order];
    const S = await G.play(), r = G.scores();
    watch();
    const top = [...r].sort((a, b) => b.tot - a.tot || b.won - a.won);
    // dalle regole 3 la forza decide anche la parità finale; prima la vittoria si divide
    const tied = S.rank ? [G.standings()[0]] : top.filter((x) => x.tot === top[0].tot && x.won === top[0].won);
    tied.forEach((x) => { wins[first.indexOf(x.i)] += 1 / tied.length; if (x.i === seat) styled += 1 / tied.length; });
    if (lead != null && tied[0].i === lead) midLead++;
    r.forEach((x) => { points += x.tot; midPoints += x.mid || 0; for (const k in src) src[k] += x[k] || 0; });
    S.circs.forEach((c) => { cands += c.cands.length; if (c.cands.length > 1) { filled++; if (c.res.axW) { const last = c.cands.at(-1).pid; contested += 3; lastAx += c.res.axW.filter((w) => w === last).length; } (c.res.axBy || []).forEach((b) => axes[b]++); } });
    for (const t of S.law === 'S' ? ['A', 'B'] : [S.law]) {
      const p = r.map((x) => S.circs.reduce((a, c) => a + (c.terr !== t || !c.res ? 0 : c.res.by ? c.res.by[x.i] || 0 : c.res.win === x.i ? c.res.pts : 0), 0)), m = Math.max(...p);
      law.all++; if (p.filter((x) => x === m).length > 1) law.tie++;
    }
    gap += top[0].tot - top[1].tot;
  }
  const f = (x, d = 2) => +(x / N).toFixed(d), pc = (a, b) => +((100 * a) / b).toFixed(1);
  out.push({ giocatori: n, partite: N,
    'politici per azione di mercato': +(bought / sel).toFixed(2), 'azioni di mercato con più carte %': pc(multi, sel), 'azioni di mercato a testa': f(sel / n),
    'candidati a fine partita': f(cands), 'circoscrizioni contese': f(filled), 'turni per partita': f(turns, 1),
    'vittorie per ordine iniziale %': wins.map((w) => pc(w, N)).join(' / '),
    'distacco tra primo e secondo': f(gap), 'bonus di legge in parità %': pc(law.tie, law.all),
    ...(axes.near ? { 'assi decisi da vicinanza/distanza/forza %': Object.values(axes).map((v) => pc(v, axes.near + axes.dist + axes.force)).join(' / ') } : {}),
    ...(contested ? { 'assi vinti da chi candida per ultimo %': pc(lastAx, contested), 'posizioni di forza guadagnate a testa': f(climbs / n) } : {}),
    ...(o.style ? { [`vittorie dello stile ${o.style} %`]: pc(styled, N) } : {}),
    ...(midSeats ? { 'circoscrizioni votanti alle intermedie': f(midSeats), 'peso delle intermedie sui punti %': pc(midPoints, points), 'chi è in testa dopo le intermedie vince %': pc(midLead, N) } : {}),
    'punti a testa': f(points / n), 'fonti (circ/interm/legge/affil/equil) %': Object.values(src).map((v) => pc(v, points)).join(' / ') });
}
if (o.json) console.log(JSON.stringify(out));
else for (const r of out) { console.log(''); for (const [k, v] of Object.entries(r)) console.log(`${k.padEnd(42)} ${v}`); }

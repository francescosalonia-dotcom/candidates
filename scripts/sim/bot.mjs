// Bot equilibrato: candida dove vince più assi, sposta gli indicatori a proprio favore, compra per riempire la mano.
// Funziona sia con il mercato attuale (una carta alla volta) sia con quello precedente (selezione multipla).
const HAND_GOAL = 3;

export function makeBot(G, R) {
  const pick = (a) => a[Math.floor(R() * a.length)];
  const best = (keys, f) => keys.map((k) => [f(k) + R() * 0.05, k]).sort((a, b) => b[0] - a[0])[0][1];
  const dist = (c, id, a) => Math.abs(G.CARD[id].v[a] - c.v[a]);
  // valore di una circoscrizione per un giocatore: assi vinti secondo le regole del motore
  // (con le regole fino alla 2, senza forza nei ballottaggi, un asse in parità vale mezzo)
  const value = (c, pid, cands = c.cands) => {
    const mine = cands.find((k) => k.pid === pid);
    if (!mine) return 0;
    if (G.S.rank) return G.evalC(G.S.circs.indexOf(c), cands).axW.filter((x) => x === pid).length - 0.05 * [0, 1, 2].reduce((t, a) => t + dist(c, mine.c, a), 0);
    let s = 0;
    for (let a = 0; a < 3; a++) {
      const d = dist(c, mine.c, a);
      const ds = cands.map((k) => dist(c, k.c, a));
      const m = Math.min(...ds);
      if (d === m) s += ds.filter((x) => x === m).length === 1 ? 1 : 0.5;
      s -= 0.05 * d;
    }
    return s;
  };
  const balance = (c, pid) => c.cands.reduce((s, k) => s + (k.pid === pid ? 1 : -0.4) * value(c, k.pid), 0);

  const turn = (o, pid, B, K) => {
    const S = G.S, p = S.players[pid], tokens = p.res.Y + p.res.P + p.res.B;
    const extra = K.filter((k) => k.startsWith('m:'));
    if (extra.length && p.hand.length < HAND_GOAL) return best(extra, (k) => -G.COST[+k.slice(2)]);
    const place = B.filter((k) => k.startsWith('r:'));
    if (place.length && (S.turn.main || tokens > 3) && R() < 0.75) return pick(place);
    if (!S.turn.main) {
      const track = B.filter((k) => /^a:[YPB][36]$/.test(k));
      if (track.length && R() < 0.6) return pick(track);
      if (B.includes('a:cand') && R() < 0.85) return 'a:cand';
      const free = S.circs.some((c) => !c.closed && !c.cands.some((k) => k.pid === pid));
      if (B.includes('a:sel') && free && p.hand.length < 2 && R() < 0.8) return 'a:sel';
      if (B.includes('a:inf')) return 'a:inf';
    }
    return B.includes('end') ? 'end' : 'pass';
  };

  return (o) => {
    const S = G.S, pid = o.who ?? (S.turn ? S.turn.pid : 0);
    const B = (o.buttons || []).filter((b) => !b.dis).map((b) => b.k), K = o.keys || [];
    if (o.turn) return turn(o, pid, B, K);
    if (B.includes('y')) return 'y';
    if (B.includes('go')) return 'go';
    const kind = (x) => K.some((k) => k.startsWith(x));
    const left = K.filter((k) => !(o.sel || []).includes(k));
    if (kind('st:')) {
      const gain = (k) => {
        const [, i, a, d] = k.split(':').map(Number), c = S.circs[i];
        const before = balance(c, pid), token = o.collect && c.links[a][Math.min(c.v[a], c.v[a] + d) - 1] ? 0.25 : 0;
        c.v[a] += d; const after = balance(c, pid); c.v[a] -= d;
        return after - before + token;
      };
      const k = best(K, gain);
      return B.includes('done') && gain(k) <= 0 ? 'done' : k;
    }
    if (kind('c:')) {
      const id = o.preview && o.preview.c;
      return best(K, (k) => { const c = S.circs[+k.slice(2)]; return value(c, pid, id ? c.cands.filter((x) => x.pid !== pid).concat({ pid, c: id }) : c.cands); });
    }
    if (kind('h:')) return B.includes('ok') ? 'ok' : /^Rosa 2/.test(o.text) ? 'done' : pick(left);
    if (kind('m:')) {
      const buyingOld = B.length || (o.buttons || []).length;
      if (buyingOld && B.includes('ok') && (!left.length || !/^Selezionare/.test(o.text) || S.players[pid].hand.length + o.sel.length >= HAND_GOAL)) return 'ok';
      return best(left, (k) => -G.COST[+k.slice(2)]);
    }
    if (B.includes('ok')) return 'ok';
    return pick(K.length ? K : B);
  };
}

// Bot per le simulazioni: candida dove vince più assi, sposta gli indicatori a proprio favore, compra per riempire la mano.
// Stili: 'equilibrato'; 'forza' insegue la forza nei ballottaggi; 'legge' insegue preferenze e territorio della legge in vigore.
// Funziona sia con il mercato attuale (una carta alla volta) sia con quello precedente (selezione multipla).
const HAND_GOAL = 3;

export function makeBot(G, R, style = 'equilibrato') {
  const force = style === 'forza', lawful = style === 'legge';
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
  const weight = (c) => (lawful && (G.S.law === c.terr || (G.S.law === 'S' && 'AB'.includes(c.terr))) ? 1.5 : 1);
  const liking = (id) => (force && G.CARD[id].e === 'M2') || (lawful && G.CARD[id].e === 'M3') ? 1.5 : 0;
  // guadagno migliore spostando (o scambiando) il candidato indicato
  const moveGain = (pid, ci, id) => {
    const S = G.S, src = S.circs[ci], me = src.cands.find((k) => k.c === id);
    let top = -Infinity;
    S.circs.forEach((dst, d) => {
      if (d === ci || dst.closed) return;
      const mine = dst.cands.find((k) => k.pid === pid), before = balance(src, pid) + balance(dst, pid), a = src.cands, b = dst.cands;
      src.cands = a.filter((k) => k !== me).concat(mine || []); dst.cands = b.filter((k) => k !== mine).concat(me);
      top = Math.max(top, balance(src, pid) + balance(dst, pid) - before);
      src.cands = a; dst.cands = b;
    });
    return top;
  };
  const balance = (c, pid) => weight(c) * c.cands.reduce((s, k) => s + (k.pid === pid ? 1 : -0.4) * value(c, k.pid), 0);

  const turn = (o, pid, B, K) => {
    const S = G.S, p = S.players[pid], tokens = p.res.Y + p.res.P + p.res.B;
    const extra = K.filter((k) => k.startsWith('m:'));
    if (extra.length && p.hand.length < HAND_GOAL) return best(extra, (k) => liking(S.market[+k.slice(2)]) - G.COST[+k.slice(2)]);
    if (B.includes('f:up6') && (force || R() < 0.3)) return 'f:up6';
    const place = B.filter((k) => k.startsWith('r:'));
    if (place.length && (S.turn.main || tokens > 3) && R() < 0.75) {
      const mine = place.filter((k) => (force ? 'PB' : 'Y').includes(k.at(-1)));
      return pick((force || lawful) && mine.length && R() < 0.7 ? mine : place);
    }
    if (!S.turn.main) {
      const track = B.filter((k) => /^a:[YPB][36]$/.test(k));
      const mine = track.filter((k) => (force ? ['a:P3', 'a:B3'] : ['a:Y3']).includes(k));
      if ((force || lawful) && mine.length && R() < 0.8) return pick(mine);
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
    // Rosa 3 dalle regole 4: spostare se conviene davvero, altrimenti salire nella forza
    if (kind('k:') && (B.includes('up') || /^Opposizione/.test(o.text))) {
      const gain = (k) => { const [, ci, id] = k.split(':'); return moveGain(pid, +ci, id); };
      const k = best(K, gain), g = gain(k);
      if (B.includes('up')) return force || g < 0.8 ? 'up' : k;
      return g > 0 ? k : 'done';
    }
    if (force && K.includes('t:P6')) return 't:P6';
    if (lawful && K.includes('t:P8')) return 't:P8';
    if (kind('c:')) {
      const id = o.preview && o.preview.c;
      return best(K, (k) => { const c = S.circs[+k.slice(2)]; return weight(c) * value(c, pid, id ? c.cands.filter((x) => x.pid !== pid).concat({ pid, c: id }) : c.cands); });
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

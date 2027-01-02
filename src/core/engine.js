import { fen as read, find, make, hits, V } from './rules.js';
// Stockfish dans un Worker. Une seule file d'attente : les demandes passent l'une après l'autre.
export class Engine {
  constructor(make = () => new Worker(new URL('engine/stockfish-19-lite-single.js', document.baseURI))) { this.make = make; this.q = Promise.resolve(); this.gen = 0; this.cache = new Map() }
  boot() {
    return this.ready ||= new Promise((ok, no) => {
      const w = this.w = this.make();
      w.onerror = e => { this.ready = null; no(new Error('Le moteur ne démarre pas')) };
      w.onmessage = e => { const l = typeof e.data === 'string' ? e.data : ''; if (l === 'uciok') { this.send('setoption name Hash value 32'); this.send('isready') } else if (l === 'readyok') ok(); this.on?.(l) };
      this.send('uci');
    });
  }
  send(t) { this.w.postMessage(t) }
  // Abandonne ce qui tourne et tout ce qui attend
  cancel() { this.gen++; if (this.busy) this.send('stop') }
  /** Analyse. Scores du point de vue du camp au trait. @returns {{lines:{cp:number,mate:number,pv:string[]}[],best:string}|null} */
  run(fen, { depth = 14, ms = 0, multi = 1, elo = 0 } = {}) {
    const k = elo ? '' : `${fen}|${depth}|${ms}|${multi}`, g = this.gen;
    if (k && this.cache.has(k)) return Promise.resolve(this.cache.get(k));
    const job = this.q.then(async () => {
      await this.boot(); if (g !== this.gen) return null;
      const lines = []; this.busy = true;
      const best = await new Promise(done => {
        this.on = l => {
          if (l.startsWith('info ') && l.includes(' pv ') && !/ (lower|upper)bound/.test(l)) {
            const i = +(l.match(/ multipv (\d+)/)?.[1] || 1) - 1, s = l.match(/score (cp|mate) (-?\d+)/), d = +l.match(/ depth (\d+)/)[1];
            if (s) lines[i] = { d, mate: s[1] === 'mate' ? +s[2] : 0, cp: s[1] === 'cp' ? +s[2] : (s[2] > 0 ? 1 : -1) * (10000 - Math.abs(s[2])), pv: l.split(' pv ')[1].trim().split(' ') };
          } else if (l.startsWith('bestmove')) done(l.split(' ')[1]);
        };
        this.send(`setoption name MultiPV value ${multi}`);
        this.send(`setoption name UCI_LimitStrength value ${elo ? 'true' : 'false'}`);
        const x9 = /[A-Ha-h]/.test(fen.split(' ')[2]); if (x9 !== !!this.x9) { this.x9 = x9; this.send(`setoption name UCI_Chess960 value ${x9}`) }
        if (elo) this.send(`setoption name UCI_Elo value ${elo}`);
        this.send('position fen ' + fen);
        this.send('go' + (depth ? ' depth ' + depth : '') + (ms ? ' movetime ' + ms : ''));
      });
      this.busy = false; this.on = null; if (g !== this.gen) return null;
      const r = { lines: lines.filter(Boolean), best };
      if (k) { this.cache.set(k, r); if (this.cache.size > 400) this.cache.delete(this.cache.keys().next().value) }
      return r;
    });
    this.q = job.catch(() => {}); return job;
  }
}
/** Coup d'un adversaire du niveau demandé. Sous 1350, on tire au sort parmi des coups de plus en plus faibles. */
export async function botMove(eng, fen, elo, rnd = Math.random, sty = '') {
  const s = sty && read(fen), fl = u => { const m = s && find(s, u); return m ? flavor(s, m, sty) : 0 };
  if (elo >= 1350) {
    const r = await eng.run(fen, elo >= 2900 ? { depth: 18, ms: 1500 } : { depth: 0, ms: 350, elo }); if (!r || !sty) return r?.best;
    // Le style ne change le coup que pour un autre qui vaut au moins autant : le niveau reste le même
    const q = await eng.run(fen, { depth: 9, multi: 5 }), me = q?.lines.find(l => l.pv[0] === r.best); if (!me || me.mate) return r.best;
    return q.lines.filter(l => l.cp >= me.cp - 20).sort((a, b) => fl(b.pv[0]) - fl(a.pv[0]) || (b.pv[0] === r.best) - (a.pv[0] === r.best))[0].pv[0];
  }
  const r = await eng.run(fen, { depth: 8, multi: 12 }); if (!r) return null;
  const T = 25 + (1350 - elo) * .28, top = r.lines[0]?.cp ?? 0;
  const w = r.lines.map(l => Math.exp(-Math.min(900, top - l.cp) / T + fl(l.pv[0]) * .35)); let x = rnd() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < w.length; i++) if ((x -= w[i]) <= 0) return r.lines[i].pv[0];
  return r.best;
}

/** Goût d'un style pour un coup, de 0 à 4 environ */
export function flavor(s, m, sty) {
  if (typeof sty === 'function') return sty(s, m);
  const a = Math.abs(s.b[m.f]), n = make(s, m), T = hits(n.b, m.t), k = n.b.indexOf(-6 * s.t), d = q => Math.max(Math.abs((q >> 4) - (k >> 4)), Math.abs((q & 7) - (k & 7)));
  if (sty === 'attaquant') return (T.includes(k) ? 2 : 0) + (m.x ? 1 : 0) + (a > 1 && a < 6 && d(m.t) < d(m.f) ? 1 : 0) + (a === 1 && d(m.t) < 4 ? 1 : 0);
  if (sty === 'solide') return (a === 6 && Math.abs(m.t - m.f) === 2 ? 3 : 0) + (m.x && Math.abs(V[Math.abs(s.b[m.t])] - V[a]) < 60 ? 2 : 0) + (a === 1 && Math.abs(m.t - m.f) === 32 && s.n > 8 ? 0 : 1);
  if (sty === 'piegeur') return Math.min(4, T.filter(q => q !== k && n.b[q] * s.t < 0 && V[Math.abs(n.b[q])] > V[a]).length * 2 + (T.includes(k) ? 1 : 0));
  return 0;
}

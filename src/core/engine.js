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
export async function botMove(eng, fen, elo, rnd = Math.random) {
  if (elo >= 1350) { const r = await eng.run(fen, elo >= 2900 ? { depth: 18, ms: 1500 } : { depth: 0, ms: 350, elo }); return r?.best }
  const r = await eng.run(fen, { depth: 8, multi: 12 }); if (!r) return null;
  const T = 25 + (1350 - elo) * .28, top = r.lines[0]?.cp ?? 0;
  const w = r.lines.map(l => Math.exp(-Math.min(900, top - l.cp) / T)); let x = rnd() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < w.length; i++) if ((x -= w[i]) <= 0) return r.lines[i].pv[0];
  return r.best;
}

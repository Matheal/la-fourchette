// Stockfish relit tout ce que le site enseigne. Lancer : node scripts/check-content.mjs [openings|rest]
import { createRequire } from 'module'; import { Engine } from '../src/core/engine.js'; import { fen, toFen, sanMove, make, find, san, uci, legal, START } from '../src/core/rules.js';
import { OP } from '../src/data/openings.js'; import { EG } from '../src/data/endgames.js'; import { LS } from '../src/data/lessons.js';
const sf = createRequire(import.meta.url)('stockfish'); const w = {}; const E = new Engine(() => w);
await new Promise(ok => { const p = sf('lite-single', l => w.onmessage?.({ data: l })); w.postMessage = t => setTimeout(() => p.processCommand(t)); setTimeout(ok, 1500) });
let bad = 0; const ko = (...a) => { bad++; console.log('KO', ...a) }, run = (s, d) => E.run(toFen(s), { depth: d });
const line = p => { let s = fen(START); const o = []; for (const x of p.split(' ')) { const m = sanMove(s, x); if (!m) { ko('illégal', x, p); break } o.push([s, m]); s = make(s, m) } return { o, s } };
if (process.argv[2] !== 'rest') for (const x of OP) { const { o, s } = line(x.p); const mine = o.filter(([s]) => s.t === x.c); if (mine.length !== x.w.length) ko(x.id, 'commentaires', mine.length, x.w.length); for (const [s, m] of mine) { const a = await run(s, 14), b = await run(make(s, m), 13), d = a.lines[0].cp + b.lines[0].cp; if (d > 70) ko(x.id, san(s, m), 'perd', d, 'mieux', san(s, find(s, a.best))) } const e = await run(s, 15); console.log(x.id, 'éval finale', e.lines[0].cp * s.t * x.c) }
if (process.argv[2] !== 'openings') {
  for (const x of EG) { const s = fen(x.f), e = (await run(s, 22)).lines[0], v = e.cp * s.t * x.me; if (x.g === 'win' ? v < 400 : Math.abs(v) > (x.id === 'mauvais-fou' ? 150 : 60)) ko(x.id, v); else console.log(x.id, v) }
  for (const l of LS) for (const st of l.s) { const s = st.p ? line(st.p).s : fen(st.f); for (const a of st.arr || []) if (!find(s, a) && !/^(c8e6|b4b5)$/.test(a)) ko(l.id, 'flèche', a); if (st.q) { const a = (await run(s, 16)).lines[0]; for (const q of st.q) { const m = find(s, q); if (!m) { ko(l.id, 'illégal', q); continue } const n = make(s, m), b = legal(n).length ? (await run(n, 15)).lines[0].cp : -10000; if (a.cp + b > 60) ko(l.id, st.t, san(s, m), 'perd', a.cp + b, san(s, find(s, a.pv[0]))) } } }
}
console.log(bad ? bad + ' problème(s)' : 'Tout est bon'); process.exit(bad ? 1 : 0);

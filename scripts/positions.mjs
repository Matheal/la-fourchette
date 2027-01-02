// Fabrique public/data/positions.json : positions classées par Stockfish, tirées des puzzles Lichess (avant la faute). node scripts/positions.mjs part k n | merge n
import { createRequire } from 'module'; import { readFileSync, writeFileSync } from 'fs'; import { tmpdir } from 'os'; import { Engine } from '../src/core/engine.js'; import { fen, toFen, make, find, uci, legal, V, check } from '../src/core/rules.js';
const [, , mode, a, b] = process.argv, D = process.env.OUT || tmpdir();
if (mode === 'merge') { const o = { c: [], d: [], e: [], t: [], n: [] }; for (let k = 0; k < +a; k++) { const p = JSON.parse(readFileSync(`${D}/pos-${k}.json`)); for (const x in o) o[x].push(...p[x]) } const cut = (l, n) => l.slice(0, n); o.e = cut(o.e, 300); o.c = cut(o.c, 400); writeFileSync('public/data/positions.json', JSON.stringify(o)); console.log(Object.entries(o).map(([k, v]) => k + ':' + v.length).join(' '), 't oui', o.t.filter(x => x[2]).length, 'n gagné', o.n.filter(x => x[1]).length); process.exit() }
const sf = createRequire(import.meta.url)('stockfish'), w = {}, E = new Engine(() => w); await new Promise(ok => { const p = sf('lite-single', l => w.onmessage?.({ data: l })); w.postMessage = t => setTimeout(() => p.processCommand(t)); setTimeout(ok, 1500) });
const P = JSON.parse(readFileSync('public/data/puzzles.json')).filter((p, i) => i % 6 === 1 && p[3] > 700 && p[3] < 2100).filter((_, i) => i % +b === +a), o = { c: [], d: [], e: [], t: [], n: [] }, t0 = Date.now();
for (const p of P) {
  if (Date.now() - t0 > 100e3) break; const s = fen(p[1]), f = p[1], n = [...s.b].filter(Boolean).length, L = (await E.run(f, { depth: 13, multi: 4 })).lines; if (L.length < 3 || check(s)) continue; const [x, y, z] = L, bm = find(s, x.pv[0]), cp = x.cp * s.t;
  if (Math.abs(x.cp) < 150 && x.cp - z.cp < 35 && !bm.x && n > 12) o.c.push([f, x.pv[0], cp]);
  if (Math.abs(x.cp) < 130 && x.cp - y.cp > 250 && !bm.x) o.d.push([f, x.pv[0], y.cp * s.t]);
  if (n > 12 && Math.abs(x.cp) < 700) o.e.push([f, cp]);
  if (n > 12 && Math.abs(x.cp) < 250) { const T = legal(s).filter(m => m.x > 1 && Math.abs(V[m.x] - V[Math.abs(s.b[m.f])]) < 15); for (const m of T.slice(0, 2)) { const l = L.find(l => l.pv[0] === uci(m)), v = l ? l.cp : -(await E.run(toFen(make(s, m)), { depth: 12 })).lines[0]?.cp, q = L.find(l => !find(s, l.pv[0]).x); if (uci(m) === x.pv[0] && q && x.cp - q.cp > 70 && x.cp - q.cp < 260) { o.t.push([f, uci(m), 1, q.pv[0]]); break } if (x.cp - v > 110 && !bm.x) { o.t.push([f, uci(m), 0, x.pv[0]]); break } } }
  if (n <= 9 && n > 3) { const r = (await E.run(f, { depth: 20 })).lines[0]; if (Math.abs(r.cp) < 15) o.n.push([f, 0]); else if (Math.abs(r.cp) > 600) o.n.push([f, Math.sign(r.cp) * s.t]) }
}
writeFileSync(`${D}/pos-${a}.json`, JSON.stringify(o)); console.log(a, P.length, Object.entries(o).map(([k, v]) => k + ':' + v.length).join(' ')); process.exit();

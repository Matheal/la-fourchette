// Construit public/data/puzzles.json depuis la base ouverte Lichess (CC0), via l'API de Hugging Face.
import { writeFileSync } from 'fs';
import { find, fen, make } from '../src/core/rules.js';
const U = 'https://datasets-server.huggingface.co/filter?dataset=Lichess%2Fchess-puzzles&config=default&split=train', out = new Map();
const wait = t => new Promise(r => setTimeout(r, t));
async function get(where, offset = 0) { for (let t = 0; t < 4; t++) { const r = await fetch(`${U}&where=${encodeURIComponent(where)}&offset=${offset}&length=100`); if (r.ok) return r.json(); await wait(2500 * (t + 1)) } console.log('abandon', where); return { rows: [], num_rows_total: 0 } }
let bad = 0;
const opOf = t => /French_Defense/.test(t) ? 'francaise' : /Queens_Gambit|Slav_Defense/.test(t) ? 'gambit-dame' : '';
const add = d => { for (const { row: r } of d.rows) { let s = fen(r.FEN), ok = true; for (const u of r.Moves.split(' ')) { const m = find(s, u); if (!m) { ok = false; break } s = make(s, m) } if (!ok) { bad++; continue } out.set(r.PuzzleId, [r.PuzzleId, r.FEN, r.Moves, r.Rating, r.Themes.join(' '), opOf((r.OpeningTags || []).join(' '))]) } };
async function band(lo) {
  const w = `"Rating">=${lo} AND "Rating"<${lo + 100} AND "Popularity">88 AND "NbPlays">${lo < 600 || lo > 2300 ? 300 : 1500}`, first = await get(w); add(first);
  const n = first.num_rows_total, want = lo >= 700 && lo < 1900 ? 6 : 3; for (let i = 1; i < want; i++) add(await get(w, Math.floor(n * i / want)));
}
const todo = []; for (let lo = 400; lo < 2700; lo += 100) todo.push(lo);
await Promise.all([1, 2, 3, 4].map(async () => { while (todo.length) await band(todo.shift()) }));
const P = [...out.values()].sort((a, b) => a[3] - b[3]); writeFileSync('public/data/puzzles.json', '[\n' + P.map(p => JSON.stringify(p)).join(',\n') + '\n]');
console.log(P.length, 'puzzles, illégaux', bad, 'par ouverture', P.filter(p => p[5]).length);

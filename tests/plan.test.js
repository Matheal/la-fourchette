import { test, expect } from 'vitest'; import { states, find, parsePGN, fen, make, toFen } from '../src/core/rules.js'; import { leave, recap, redo, mined, profile } from '../src/core/recap.js'; import { pairs, field, report, table } from '../src/views/tournoi.js'; import { eta, week, session } from '../src/core/progress.js'; import * as st from '../src/core/store.js'; import { hint } from '../src/views/revoir.js'; import { OP, PLAN } from '../src/data/openings.js';
const ms = x => parsePGN(x).ms, D = n => st.addDays(st.today(), n);
test('écart au répertoire', () => {
  const a = leave(ms('1. d4 d5 2. c4 Nc6 3. e3'), 1); expect(a.by).toBe(1); expect(a.i).toBe(4); expect(a.exp).toBe('b1c3');
  expect(leave(ms('1. e4 e6 2. d4 d5 3. e5 c5 4. Qg4'), -1).by).toBe(-1); expect(leave(ms('1. d4 d5 2. c4 Bf5 3. cxd5 Bxb1 4. Qa4+ c6 5. Rxb1 h6'), 1).by).toBe(0); expect(leave(ms('1. e4 e5'), 1)).toBe(null);
  for (const o of OP) expect(PLAN[o.g]).toBeTruthy();
});
const J = (k, drop, best, tag, cp = 0) => ({ k, drop, best, tag, cp, mate: 0, why: 'x', acc: 80 });
const G = { id: 'g', done: true, me: 1, white: 'Moi', black: 'Lui', ms: ms('1. d4 d5 2. c4 Nc6 3. e3 e5 4. a3'), J: [J('bon', 0, 'd2d4', ''), J('bon', 0, 'd7d5', ''), J('bon', 0, 'c2c4', ''), J('bon', 1, 'e7e6', ''), J('erreur', 12, 'b1c3', 'piece'), J('gaffe', 30, 'g8f6', 'piece', 300), J('gaffe', 20, 'c4d5', 'occasion')] };
test('résumé, positions à rejouer et puzzles perso', () => {
  const r = recap(G); expect(r.turn).toBe(6); expect(r.text[0]).toContain('cxd5'); expect(r.text.join(' ')).toContain('répertoire'); expect(redo(G).length).toBe(2);
  const m = mined([G]); expect(m.length).toBe(1); expect(m[0].best).toBe('c4d5'); expect(m[0].miss).toBe(true); expect(toFen(make(fen(m[0].from), find(fen(m[0].from), m[0].last)))).toBe(m[0].f);
  const p = profile([G]); expect(p.n).toBe(2); expect(p.quit).toBe(1); expect(recap({ ...G, J: [] }).text[0]).toContain('Propre');
});
test('tournoi : chacun rencontre chacun, points conservés', () => {
  const seen = new Set(); for (let r = 0; r < 5; r++) { const p = pairs(r); expect(new Set(p.flat()).size).toBe(6); p.forEach(x => seen.add([...x].sort().join())) } expect(seen.size).toBe(15);
  const t = { bots: field(1000), elo: 1000, pts: [0, 0, 0, 0, 0, 0], mine: [], r: 0 }; expect(t.bots.length).toBe(5); for (let i = 0; i < 5; i++) report(t, 1); expect(t.pts.reduce((a, b) => a + b)).toBe(15); expect(t.pts[0]).toBe(5); expect(table(t)[0].i).toBe(0);
});
test('série : un jour de repos par semaine', () => {
  st.replace({ streak: { last: D(-2), n: 5, best: 5 } }); expect(st.streak()).toBe(5); st.act('puz', 5); expect(st.S.streak.n).toBe(6);
  st.replace({ streak: { last: D(-2), n: 5, best: 5, rest: D(-4) } }); expect(st.streak()).toBe(0); st.act('puz', 5); expect(st.S.streak.n).toBe(1); st.replace({});
});
test('estimation : muette sans recul, sinon une date', () => {
  expect(eta([], 'puz', 2000)).toBe(null); const H = [...Array(20)].map((_, i) => ({ d: D(i - 19), puz: 1000 + i * 5 })); const e = eta(H, 'puz', 2000); expect(e.a).toBe(35); expect(e.d > D(100)).toBe(true); expect(eta(H.map(h => ({ ...h, puz: 1000 })), 'puz', 2000)).toBe(null); expect(eta(H, 'puz', 1050).ok).toBe(true);
});
test('semaine et séance', () => { st.replace({}); st.act('puz', 5, 3); const w = week(); expect(w.goals[0].n).toBe(3); expect(w.done[w.day]).toBe(true); expect(session().length).toBe(4); st.replace({}) });
test('indices de plus en plus précis', () => { const s = fen('4k3/8/8/3N4/8/8/8/4K3 w - - 0 1'), m = find(s, 'd5c7'); expect(hint(s, m, 1)).toContain('aile dame'); expect(hint(s, m, 2)).toContain('cavalier'); expect(hint(s, m, 3)).toContain('Cc7') });

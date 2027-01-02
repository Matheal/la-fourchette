import { test, expect } from 'vitest'; import { readFileSync } from 'fs'; import { kind, bookLen, MK } from '../src/ui/marks.js'; import { judge } from '../src/core/judge.js'; import { fen, find, states, START } from '../src/core/rules.js';
const O = JSON.parse(readFileSync('public/data/openings.json')), L = (cp, ...pv) => ({ lines: [{ cp, mate: 0, pv }] });
test('théorie puis sortie du livre', () => { const n = bookLen(states(['d2d4', 'd7d5', 'c2c4', 'e7e6', 'h2h4', 'a7a5', 'h4h5']), O); expect(n).toBeGreaterThanOrEqual(4); expect(n).toBeLessThan(7); expect(bookLen(states(['d2d4']), O, '8/8/8/8/8/8/8/K6k w - - 0 1')).toBe(0) });
test('icône choisie', () => { expect(kind({ k: 'bon', drop: 3 }, true)).toBe('livre'); expect(kind({ k: 'gaffe', drop: 30 }, true)).toBe('gaffe'); expect(kind({ k: 'meilleur', drop: 0, sac: true })).toBe('brillant'); expect(kind(null)).toBe(''); for (const k of ['meilleur', 'excellent', 'bon', 'imprécision', 'erreur', 'gaffe']) expect(MK[k]).toBeTruthy() });
test('sacrifice juste = brillant, échange simple non', () => {
  const s = fen('r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 1'); expect(judge(s, find(s, 'c4f7'), L(80, 'c4f7', 'e8f7'), L(-80, 'e8f7', 'e1g1')).sac).toBe(true);
  expect(judge(s, find(s, 'c4f7'), L(80, 'c4f7'), L(200, 'e8f7', 'e1g1')).sac).toBe(false); const t = fen('4k3/8/2p5/3n4/8/2N5/8/4K3 w - - 0 1'); expect(judge(t, find(t, 'c3d5'), L(0, 'c3d5'), L(0, 'c6d5', 'e1e2')).sac).toBe(false);
});
test('sacrifice de dame qui mate = brillant', () => { const s = fen('4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 1 16'); expect(judge(s, find(s, 'b3b8'), { lines: [{ cp: 10000, mate: 2, pv: ['b3b8'] }] }, { lines: [{ cp: -10000, mate: -1, pv: ['d7b8', 'd1d8'] }] }).sac).toBe(true) });

test('pièces prises et avance en matériel', async () => {
  const { taken } = await import('../src/views/play.js'); const { fen } = await import('../src/core/rules.js');
  expect(taken(fen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'))).toEqual({ w: [], b: [], d: 0 });
  expect(taken(fen('rnb1kbnr/pppppppp/8/8/8/8/PPPPPPP1/RNBQKB1R w KQkq - 0 1'))).toEqual({ w: [2, 1], b: [-5], d: 5 });
});
test('le coach parle du cavalier raté, pas du pion perdu', () => {
  const s = states('e2e4 e7e5 g1f3 b8c6 f1c4 d7d5 e4d5 g8f6'.split(' ')).at(-1), j = judge(s, find(s, 'e1g1'), L(450, 'd5c6', 'b7c6', 'f3e5'), L(0, 'f6d5', 'f1e1', 'f8e7'));
  expect(j.why).toContain('Tu rates dxc6'); expect(j.why).toContain('un cavalier');
});

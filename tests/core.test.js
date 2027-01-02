import { test, expect } from 'vitest'; import { readFileSync } from 'fs';
import { fen, toFen, legal, make, find, san, START, parsePGN, toPGN, states, over, key } from '../src/core/rules.js'; import { judge, motif, win } from '../src/core/judge.js'; import * as st from '../src/core/store.js'; import { choose } from '../src/views/solve.js'; import { session } from '../src/core/progress.js';
const pf = (s, d) => d ? legal(s).reduce((a, m) => a + pf(make(s, m), d - 1), 0) : 1;
test.each([[START, 4, 197281], ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 3, 97862], ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 4, 43238], ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 3, 9467]])('perft %s', (f, d, n) => { expect(pf(fen(f), d)).toBe(n) });
test('FEN aller-retour', () => { for (const f of [START, 'r3k2r/8/8/3pP3/8/8/8/R3K2R w Kq d6 3 17']) expect(toFen(fen(f))).toBe(f) });
test('PGN : commentaires, variantes, pendules, aller-retour', () => { const p = parsePGN('[White "A [x]"]\n[Black "B"]\n[Result "1-0"]\n\n1. e4 {[%clk 0:10:00]} e5 (1... c5 (1... e6) 2. Nf3) 2. Qh5 $6 Nc6 3. Bc4 Nf6?? 4. Qxf7# 1-0'); expect(p.bad).toBe(''); expect(p.ms.length).toBe(7); expect(over(states(p.ms).at(-1))).toBe('mat'); expect(parsePGN(toPGN({ ms: p.ms, white: 'A', black: 'B', res: '1-0' })).ms).toEqual(p.ms) });
test('PGN promotion et roque en zéros', () => { expect(parsePGN('1. e4 e5 2. Nf3 Nf6 3. Bc4 Bc5 4. 0-0 0-0').ms.length).toBe(8); const s = fen('8/P6k/8/8/8/8/8/K7 w - - 0 1'); expect(legal(s).filter(m => m.p).length).toBe(4); expect(san(s, find(s, 'a7a8n'))).toBe('a8=C') });
test('PGN illégal signalé', () => expect(parsePGN('1. e4 e5 2. Ke3').bad).toBe('Ke3'));
test('le coach explique la dame perdue', () => { const T = states(parsePGN('1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. Bd3 cxd4 7. cxd4 Nxd4 8. Nxd4').ms), s = T.at(-1); const j = judge(s, find(s, 'b6d4'), { lines: [{ cp: -300, mate: 0, pv: ['f8b4'] }] }, { lines: [{ cp: 900, mate: 0, pv: ['d3b5', 'c8d7', 'd1d4', 'd7b5', 'd4d5'] }] }); expect(j.k).toBe('gaffe'); expect(j.why).toContain('dame') });
test('motif : fourchette', () => { const s = fen('r3k2r/ppp2ppp/8/3N4/8/8/PPP2PPP/R3K2R w KQkq - 0 1'); expect(motif(fen('r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1'), find(fen('r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1'), 'd5c7'), false).k).toBe('fourchette') });
test('chances de gain bornées et symétriques', () => { expect(win(0)).toBe(50); expect(win(300) + win(-300)).toBeCloseTo(100) });
test('répétition espacée', () => { const c = {}; st.srs(c, true); expect(c.due).toBe(st.addDays(st.today(), 1)); st.srs(c, true); expect(c.due).toBe(st.addDays(st.today(), 3)); st.srs(c, false); expect(c.l).toBe(0); expect(st.addDays('2027-02-28', 1)).toBe('2027-03-01') });
test('cote : monte, descend, jamais sous 300', () => { expect(st.elo(1000, 1000, 1, 50)).toBe(1009); for (let i = 0; i < 60; i++) st.rated('puz', 400, 0, ['fork']); expect(st.S.puz.r).toBeGreaterThanOrEqual(300) });
test('séance : 4 blocs avec lien', () => { const b = session(); expect(b.length).toBe(4); b.forEach(x => expect(x.h).toBeTruthy()) });
const P = JSON.parse(readFileSync('public/data/puzzles.json', 'utf8'));
test('puzzles : tous jouables, mats exacts', () => { expect(P.length).toBeGreaterThan(8000); let bad = 0; for (const p of P) { let s = fen(p[1]); for (const u of p[2].split(' ')) s = make(s, find(s, u)); if (/\bmate\b/.test(p[4]) && over(s) !== 'mat') bad++ } expect(bad).toBe(0) }, 60000);
test('tirage déterministe pour les défis', () => { const r = () => .42; expect(choose(P, 1000, [], '', r)[0]).toBe(choose(P, 1000, [], '', r)[0]); expect(choose(P, 1000, [], 'fork')[4]).toContain('fork') });
test('noms d\'ouvertures en français', async () => { const { frName } = await import('../src/core/games.js'); expect(frName('French Defense: Advance Variation, Milner-Barry Gambit')).toBe("Défense française : variante d'avance, gambit Milner-Barry"); expect(frName("Queen's Gambit Declined: Exchange Variation")).toBe("Gambit dame refusé : variante d'échange") });
test('leçons : exercices complets et stables, prochaine leçon selon le niveau', async () => {
  const { LS, NV, drills } = await import('../src/data/lessons.js'), R = await import('../src/core/rules.js'), { nextLs } = await import('../src/core/progress.js');
  for (const l of LS) { expect(NV.some(n => n[0] === l.l)).toBe(true); const d = drills(P, l.ex, R); expect(new Set(d.map(p => p[0])).size).toBe(l.ex?.n || 0) }
  st.replace({}); expect(nextLs().l).toBe(1); st.S.puz.r = 1500; st.S.puz.n = 40; expect(nextLs().l).toBe(3); for (const l of LS) if (l.l > 1) st.S.les[l.id] = '2027-01-01'; expect(nextLs().l).toBe(1); st.replace({});
});
test('les bots prennent leur temps, sans vider leur pendule', async () => {
  const { pause } = await import('../src/views/play.js'), a = fen('r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2NBPN2/PP3PPP/R2QK2R w KQ - 0 12'); const r = x => () => x;
  expect(pause(a, null, null, r(.5))).toBeGreaterThan(2000); expect(pause(a, null, null, r(0))).toBeGreaterThan(1200); expect(pause(a, null, null, r(.99))).toBeLessThanOrEqual(10000); expect(pause(a, null, 20000, r(.5))).toBeLessThanOrEqual(800); expect(pause(a, null, 500, r(.5))).toBe(200);
});

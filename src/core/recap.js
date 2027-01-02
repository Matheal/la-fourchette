// Ce que tes parties disent de toi : résumé d'une partie, écart au répertoire, profil d'erreurs, puzzles tirés de tes parties.
import { states, find, san, uci, sanMove, make, fen, toFen, START } from './rules.js'; import { OP } from '../data/openings.js'; import { FIX, TH } from './progress.js';
export const HAB = { fourchette: 'tu ne vois pas venir les fourchettes', clouage: 'tu te laisses clouer', enfilade: 'tu te fais enfiler sur une ligne', decouverte: 'les attaques à la découverte te surprennent', piece: 'tu laisses des pièces en prise', materiel: 'tu perds du matériel sur des échanges mal comptés', occasion: 'tu rates les cadeaux de ton adversaire', mat: 'tu ne vois pas les menaces de mat', 'mat-rate': 'tu passes à côté de mats', position: 'tu joues des coups qui n\'aident pas tes pièces' };
export const phase = s => { const n = [...s.b].filter(p => Math.abs(p) > 1 && Math.abs(p) < 6).length; return n <= 6 ? 'finale' : s.n <= 10 ? 'ouverture' : 'milieu' };
let RL, RV; export const lines = () => { if (RL && RV === OP.v) return RL; RV = OP.v; return RL = OP.map(o => { let s = fen(START); return { o, u: o.p.split(' ').map(w => { const m = sanMove(s, w); s = make(s, m); return uci(m) }) } }) };
/** Où la partie quitte-t-elle le répertoire ? null si elle n'y entre jamais. by : 1 toi, -1 lui, 0 ligne finie */
export function leave(ms, me, start) {
  if (start && start !== START) return null; let best = null;
  for (const { o, u } of lines()) { if (o.c !== me) continue; let i = 0; while (i < u.length && i < ms.length && u[i] === ms[i]) i++; if (i < 2) continue; const by = i >= u.length || i >= ms.length ? 0 : i % 2 === (me > 0 ? 0 : 1) ? 1 : -1; if (!best || i > best.i || i === best.i && by === 0) best = { o, i, by, exp: u[i] } }
  return best;
}
const top = o => Object.entries(o).sort((a, b) => b[1] - a[1])[0];
/** Trois phrases : le tournant, l'habitude, quoi travailler */
export function recap(g) {
  const T = states(g.ms, g.start), J = g.J || [], mine = J.map((j, i) => ({ ...j, i })).filter(j => T[j.i].t === g.me), bad = mine.filter(j => j.drop >= 10), P = [];
  // Une gaffe dans une position déjà pliée n'est pas le tournant
  const big = [...bad].sort((a, b) => b.drop - a.drop)[0], nm = i => `${T[i].n}${T[i].t > 0 ? '.' : '…'} ${san(T[i], find(T[i], g.ms[i]))}`;
  P.push(big ? `Le tournant : ${nm(big.i)}. Il fallait ${san(T[big.i], find(T[big.i], big.best))}.` : 'Aucune vraie erreur de ta part. Propre.');
  const c = {}; bad.forEach(j => c[j.tag] = (c[j.tag] || 0) + 1); const h = top(c); if (h && HAB[h[0]]) P.push(h[1] > 1 ? `${h[1]} fois sur ${bad.length}, ${HAB[h[0]]}.` : bad.length > 1 ? `Ce qui t'a coûté le plus : ${HAB[big.tag] || HAB[h[0]]}.` : `Ce coup-là, ${HAB[h[0]]}.`);
  const l = leave(g.ms, g.me, g.start); if (l) P.push(l.by === 1 ? `Tu as quitté ton répertoire au coup ${T[l.i].n} : la ligne « ${l.o.n} » joue ${san(T[l.i], find(T[l.i], l.exp))}.` : l.by === -1 ? `Lui est sorti de ta ligne « ${l.o.n} » au coup ${T[l.i].n}.` : `Ouverture récitée par cœur : « ${l.o.n} ».`);
  const th = FIX[(big?.tag && h?.[1] < 2 ? big.tag : h?.[0])]; return { text: P, bad: bad.map(j => j.i), turn: big?.i ?? -1, line: l?.by === 1 ? l.o.id : '', th: TH[th] ? th : '' };
}
/** Positions à rejouer d'une partie : tes erreurs, hors positions déjà pliées */
export const redo = g => { const T = states(g.ms, g.start); return (g.J || []).flatMap((j, i) => T[i].t === g.me && j.drop >= 10 && (Math.abs(j.cp) < 900 || j.drop > 25) ? [{ f: toFen(T[i]), best: j.best, bad: g.ms[i], why: j.why, drop: j.drop }] : []) };
/** Ton temps par coup : secondes par coup, erreurs jouées trop vite. null sans mesures. */
export function tempo(g) {
  if (!g.tm || g.tc === 'daily' || g.tc === 'correspondence') return null; const T = states(g.ms, g.start), M = g.ms.map((_, i) => i).filter(i => T[i].t === g.me && g.tm[i] != null); if (M.length < 5) return null; const sum = M.reduce((a, i) => a + g.tm[i], 0), bad = M.filter(i => g.J?.[i]?.drop >= 10);
  return { avg: sum / M.length, slow: M.reduce((a, i) => g.tm[i] > g.tm[a] ? i : a, M[0]), bad: bad.length, fast: bad.filter(i => g.tm[i] < Math.max(3, sum / M.length / 2)).length };
}
/** Erreurs des 50 dernières parties analysées */
export function profile(L) {
  const G = L.filter(g => g.done && g.J && !g.duo).slice(0, 50), tags = {}, ph = { ouverture: 0, milieu: 0, finale: 0 }; let n = 0, quit = 0, know = 0, tb = 0, tf = 0;
  for (const g of G) { const T = states(g.ms, g.start); g.J.forEach((j, i) => { if (T[i].t !== g.me || j.drop < 10) return; n++; tags[j.tag] = (tags[j.tag] || 0) + 1; ph[phase(T[i])]++ }); const q = tempo(g); if (q) { tb += q.bad; tf += q.fast } const l = leave(g.ms, g.me, g.start); if (l) { know++; if (l.by === 1) quit++ } }
  return { games: G.length, n, tags: Object.entries(tags).filter(([k]) => HAB[k]).sort((a, b) => b[1] - a[1]), ph, quit, know, tb, tf };
}
/** Puzzles tirés de tes parties : ton adversaire vient de se tromper, punis-le */
export const mined = L => L.filter(g => g.done && g.J && !g.duo).slice(0, 50).flatMap(g => { const T = states(g.ms, g.start); return g.J.flatMap((j, i) => { const k = g.J[i + 1]; return T[i].t !== g.me && j.drop >= 15 && k && Math.abs(j.cp) > 120 ? [{ id: g.id + ':' + i, f: toFen(T[i + 1]), best: k.best, last: g.ms[i], from: toFen(T[i]), miss: k.drop >= 10, vs: g.me > 0 ? g.black : g.white }] : [] }) }).sort((a, b) => b.miss - a.miss);

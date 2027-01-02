import { S, streak, dueErr, today, addDays } from './store.js'; import { OP } from '../data/openings.js'; import { EG } from '../data/endgames.js'; import { LS } from '../data/lessons.js'; import { MA } from '../data/masters.js';
export const TH = { fork: 'Fourchettes', pin: 'Clouages', skewer: 'Enfilades', discoveredAttack: 'Attaques à la découverte', hangingPiece: 'Pièces sans défense', mateIn1: 'Mat en 1', mateIn2: 'Mat en 2', mateIn3: 'Mat en 3', backRankMate: 'Mat du couloir', smotheredMate: 'Mat à l\'étouffée', sacrifice: 'Sacrifices', deflection: 'Déviations', attraction: 'Attractions', trappedPiece: 'Pièces enfermées', defensiveMove: 'Coups défensifs', quietMove: 'Coups calmes', kingsideAttack: 'Attaques sur le roque', advancedPawn: 'Pions avancés', promotion: 'Promotions', rookEndgame: 'Finales de tours', pawnEndgame: 'Finales de pions', opening: 'Dans l\'ouverture' };
// Motif d'erreur du coach -> thème de puzzle
export const FIX = { fourchette: 'fork', clouage: 'pin', enfilade: 'skewer', decouverte: 'discoveredAttack', piece: 'hangingPiece', materiel: 'hangingPiece', occasion: 'hangingPiece', mat: 'defensiveMove', 'mat-rate': 'mateIn2', position: 'quietMove' };
/** Thème à travailler : motifs ratés en partie, puis plus faible score en puzzles */
export function weakest() {
  const sc = {}; for (const [k, n] of Object.entries(S.tags)) if (FIX[k] && k !== 'position') sc[FIX[k]] = (sc[FIX[k]] || 0) + n; const mx = Math.max(1, ...Object.values(sc)); for (const k in sc) sc[k] /= mx;
  for (const [k, h] of Object.entries(S.themes)) if (TH[k] && h.n >= 4) sc[k] = (sc[k] || 0) + (S.puz.r - h.r) / 250;
  return Object.entries(sc).sort((a, b) => b[1] - a[1]).map(x => x[0]).concat(['fork', 'hangingPiece', 'backRankMate', 'pin']).filter((x, i, a) => a.indexOf(x) === i);
}
export const dueOp = () => OP.filter(o => S.op[o.id] && S.op[o.id].due <= today());
export const nextOp = () => dueOp()[0] || OP.filter(o => ['fr-piege', 'qgd', 'n-qgd', 'fr-echange', 'qga', 'slave'].includes(o.id)).concat(OP).find(o => !S.op[o.id]) || OP[0];
const nextEg = () => EG.find(e => !S.fin[e.id]) || EG[new Date().getDate() % EG.length], lv = () => S.test || S.puz.n >= 20 ? S.puz.r < 1150 ? 1 : S.puz.r < 1450 ? 2 : S.puz.r < 1750 ? 3 : 4 : 1;
/** Prochaine leçon : la première pas faite à ton niveau, sinon la première qui reste */
export const nextLs = () => LS.find(l => l.l >= lv() && !S.les[l.id]) || LS.find(l => !S.les[l.id]);
const dow = t => (new Date(t + 'T12:00').getDay() + 6) % 7;
// Accent de chaque jour, du lundi au dimanche : [nom, choix mis en avant dans la séance : 0 ouverture, 1 finale, 2 cours]
export const ACC = [['Cours', 2], ['Ouvertures', 0], ['Finales', 1], ['Cours', 2], ['Ouvertures', 0], ['Parties longues', 1], ['Bilan et cours', 2]];
export const monday = (t = today()) => addDays(t, -dow(t));
/** Chiffres de la semaine qui commence à mon, cote de puzzles avant et après */
export function summary(mon) {
  const D = [...Array(7)].map((_, i) => S.days[addDays(mon, i)]).filter(Boolean), t = k => Math.round(D.reduce((a, d) => a + (d[k] || 0), 0)), at = d => S.hist.filter(h => h.d <= d).at(-1)?.puz, r = at(addDays(mon, 6)) ?? S.hist[0]?.puz ?? S.puz.r;
  return { days: D.filter(d => d.xp).length, min: t('min'), puz: t('puz') + t('pj'), err: t('err'), game: t('game'), op: t('op'), les: t('les'), fin: t('fin'), puzR: r, puzR0: at(addDays(mon, -1)) ?? S.hist[0]?.puz ?? r };
}
/** Programme de la semaine : un thème tiré de tes faiblesses, des objectifs, et où tu en es */
export function week() {
  const t = today(), mon = addDays(t, -dow(t)), k = S.set.min / 60, n = x => Math.max(1, Math.round(x * k));
  if (S.week?.d !== mon) S.week = { d: mon, th: weakest().slice(0, 2) };
  const D = [...Array(7)].map((_, i) => addDays(mon, i)), tot = f => D.reduce((a, d) => a + (S.days[d]?.[f] || 0), 0);
  return { th: S.week.th, day: dow(t), done: D.map(d => !!S.days[d]?.xp), goals: [['Puzzles', 'puz', n(60), 'puzzles-' + S.week.th[0]], ['Erreurs revues', 'err', n(15), 'erreurs'], ['Parties', 'game', n(5), 'jouer'], ['Ouvertures', 'op', n(8), 'ouvertures'], ['Cours', 'les', n(3), 'cours'], ['Finales', 'fin', n(2), 'finales']].map(([t, f, g, h]) => ({ t, h, g, n: tot(f) })) };
}
/** Date estimée pour atteindre une cote, d'après la pente des 60 derniers jours. null : pas assez de recul ou pas de progrès */
export function eta(hist, key, target) {
  const t = Date.parse(today()), H = hist.filter(h => h[key] && t - Date.parse(h.d) <= 60 * 864e5).map(h => [(Date.parse(h.d) - t) / 864e5, h[key]]); if (H.length < 5 || H.at(-1)[0] - H[0][0] < 7) return null; const r = H.at(-1)[1]; if (r >= target) return { ok: true };
  const n = H.length, mx = H.reduce((a, h) => a + h[0], 0) / n, my = H.reduce((a, h) => a + h[1], 0) / n, a = H.reduce((s, h) => s + (h[0] - mx) * (h[1] - my), 0) / H.reduce((s, h) => s + (h[0] - mx) ** 2, 0); if (a < .15) return null;
  // Plus on monte, plus c'est lent : chaque point coûte davantage en approchant de la cible
  const days = (target - r) / a * 1.6; return days > 1825 ? null : { d: addDays(today(), Math.round(days)), a: Math.round(a * 7) };
}
/** Séance du jour : chaque bloc a des choix, un objectif et un compteur lu dans l'activité du jour */
export function session() {
  const t = today(), k = S.set.min / 60, base = S.days[t] || {}, w = weakest(), m = x => Math.max(5, Math.round(x * k / 5) * 5), e = dueErr().length, o = nextOp(), g = nextEg(), l = nextLs();
  if (S.plan?.d !== t) S.plan = { d: t, i: [0, 0, l ? ACC[dow(t)][1] : ACC[dow(t)][1] % 2, 0], from: { ...base }, w: w.slice(0, 3), e, o: o.id, g: g.id, l: l?.id || '' };
  const p = S.plan, O = OP.find(x => x.id === p.o), G = EG.find(x => x.id === p.g), L = LS.find(x => x.id === p.l), nP = Math.max(5, Math.round(12 * k)), did = f => (base[f] || 0) - (p.from[f] || 0);
  const puz = (th, i) => ({ t: `Puzzles : ${(TH[th] || th).toLowerCase()}`, x: i ? 'Un autre motif pour varier' : 'Le motif qui te coûte le plus de points', min: m(15), h: 'puzzles-' + th, f: 'puz', n: nP });
  const B = [[p.e ? { t: 'Tes erreurs à revoir', x: `${p.e} position${p.e > 1 ? 's' : ''} t'attendent`, min: m(10), h: 'erreurs', f: 'err', n: Math.min(p.e, Math.round(6 * k) || 1) } : { t: 'Échauffement en sprint', x: 'Trois minutes, un maximum de puzzles', min: 5, h: 'puzzles-sprint', f: 'sprint', n: 1 }, { t: 'Mode survie', x: 'Trois vies, de plus en plus dur', min: m(10), h: 'puzzles-survie', f: 'survie', n: 1 }],
  p.w.map(puz), [{ t: O.n, x: `Ouverture : ${O.g.toLowerCase()}`, min: m(10), h: 'ouvertures-' + O.id, f: 'op', n: 2 }, { t: G.n, x: 'Finale à jouer contre Stockfish', min: m(10), h: 'finales-' + G.id, f: 'fin', n: 1 }, ...(L ? [{ t: L.n, x: 'Leçon interactive', min: m(10), h: 'cours-' + L.id, f: 'les', n: 1 }] : [])],
  [{ t: 'Partie coachée', x: 'Gustave t\'arrête à chaque erreur', min: m(25), h: 'jouer', f: 'game', n: 1 }, { t: 'Analyser une partie', x: 'Trouve le moment où tout bascule', min: m(20), h: 'parties', f: 'ana', n: 1 }]];
  return B.map((c, i) => { const j = (p.i[i] || 0) % c.length, b = c[j], n = Math.min(b.n, Math.max(0, did(b.f))); return { ...b, n: b.n, did: n, ok: n >= b.n, more: c.length > 1 } });
}
export const TROPH = [
  [1, 'Premier pion', 'Résous un puzzle', () => S.puz.ok >= 1], [2, 'Première fourchette', '10 fourchettes trouvées', () => S.themes.fork?.ok >= 10], [4, 'Couloir maîtrisé', '10 mats du couloir', () => S.themes.backRankMate?.ok >= 10], [3, 'Centurion', '100 puzzles résolus', () => S.puz.ok >= 100], [5, 'Millier', '1000 puzzles résolus', () => S.puz.ok >= 1000],
  [2, 'Une semaine', '7 jours de suite', () => streak() >= 7], [4, 'Un mois', '30 jours de suite', () => streak() >= 30], [6, 'Cent jours', '100 jours de suite', () => streak() >= 100],
  [1, 'Balayeur', '10 erreurs corrigées', () => sum('err') >= 10], [3, 'Grand ménage', '100 erreurs corrigées', () => sum('err') >= 100], [2, 'Répertoire', '5 lignes apprises', () => known() >= 5], [5, 'Théoricien', 'Toutes les lignes', () => known() >= OP.length], [4, 'Finaliste', '6 finales réussies', () => Object.keys(S.fin).length >= 6], [6, 'Finisseur', 'Toutes les finales', () => Object.keys(S.fin).length >= EG.length],
  [3, 'Bon élève', 'Toutes les leçons', () => LS.every(l => S.les[l.id])], [2, 'Sprinteur', '15 puzzles en 3 minutes', () => S.puz.sprint >= 15], [4, 'Survivant', '25 en survie', () => S.puz.survie >= 25], [3, 'Fou furieux', 'Puzzles à 1500', () => S.puz.r >= 1500 && S.puz.n >= 30], [4, 'Forteresse', 'Puzzles à 1800', () => S.puz.r >= 1800], [2, 'Yeux fermés', '20 puzzles à l\'aveugle', () => S.vis.a >= 20], [3, 'Diplômé', 'Les quatre examens', () => [1, 2, 3, 4].every(l => S.exa[l])], [6, 'Historien', 'Toutes les parties célèbres', () => MA.every(m => S.mas[m.id] != null)], [5, 'La coupe', 'Gagne un tournoi', () => S.cups >= 1], [6, 'Roi du club', 'Parties classées à 2000', () => S.play.r >= 2000 && S.play.n >= 20],
].map(([p, n, x, f]) => ({ p, n, x, f }));
export const sum = k => Object.values(S.days).reduce((a, d) => a + (d[k] || 0), 0);
const known = () => Object.values(S.op).filter(o => o.l >= 1).length;
export function newTrophies() { return TROPH.filter(t => !S.troph[t.n] && t.f() && (S.troph[t.n] = today())) }

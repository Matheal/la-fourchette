import { V, JB, JR, make, san, find, hits, attackers, mat, uci, nm, check } from './rules.js';
// Chances de gain en % (formule publique de Lichess), camp au trait
export const win = cp => 50 + 50 * (2 / (1 + Math.exp(-.00368208 * Math.max(-1500, Math.min(1500, cp)))) - 1);
export const accuracy = drop => Math.max(0, Math.min(100, 103.1668 * Math.exp(-.04354 * drop) - 3.1669));
export const LA = ['', 'pion', 'cavalier', 'fou', 'tour', 'dame', 'roi'], ART = { 1: 'un pion', 2: 'un cavalier', 3: 'un fou', 4: 'une tour', 5: 'la dame', 6: 'le roi' };
const poss = (a, mine) => (mine ? (a === 4 || a === 5 ? 'ta ' : 'ton ') : (a === 4 || a === 5 ? 'la ' : 'le ')) + LA[a];
const list = a => a.length < 2 ? a[0] : a.slice(0, -1).join(', ') + ' et ' + a.at(-1);
/** Motif tactique créé par le coup m joué depuis s. mine : les cibles sont-elles celles du joueur ? */
export function motif(s, m, mine) {
  const n = make(s, m), c = s.t, a = Math.abs(n.b[m.t]);
  if (m.x) {
    const q = m.t, def = attackers(make(s, m).b, q, -c).length, av = V[Math.abs(s.b[m.f])];
    if (!def && m.x > 1) return { k: 'piece', t: `${poss(m.x, mine)} en ${nm(q)} n'est pas défendu${m.x > 3 ? 'e' : ''}` };
    if (V[m.x] > av + 50) return { k: 'piece', t: `${poss(m.x, mine)} en ${nm(q)} se fait prendre par ${ART[Math.abs(s.b[m.f])]}` };
  }
  const T = hits(n.b, m.t).filter(q => n.b[q] * c < 0).filter(q => { const t = Math.abs(n.b[q]); return t === 6 || V[t] > V[a] + 50 || (t > 1 && !attackers(n.b, q, -c).length) });
  const safe = !attackers(n.b, m.t, -c).some(q => { const t = Math.abs(n.b[q]); return t !== 6 ? V[t] <= V[a] || !attackers(n.b, m.t, c).length : !attackers(n.b, m.t, c).length });
  if (T.length > 1 && safe) return { k: 'fourchette', t: `${ART[a]} attaque en même temps ${list(T.map(q => poss(Math.abs(n.b[q]), mine)))}` };
  if (a >= 3 && a <= 5) for (const d of a === 3 ? JB : a === 4 ? JR : [...JB, ...JR]) {
    let f = 0; for (let q = m.t + d; !(q & 136); q += d) {
      const p = n.b[q]; if (!p) continue; if (p * c > 0) break; const t = Math.abs(p); if (!f) { f = t; if (t === 1) break; continue }
      if (t === 6 && V[f] >= 300) return { k: 'clouage', t: `${poss(f, mine)} est clou${f > 3 ? 'ée' : 'é'} devant ${poss(6, mine)}` };
      if ((f === 6 || f === 5) && t > 1 && safe && V[t] >= V[a] - 50) return { k: 'enfilade', t: `${poss(f, mine)} doit s'écarter et ${poss(t, mine)} derrière tombe` }; break;
    }
  }
  if (check(n)) { const k = n.b.indexOf(-6 * c); if (!hits(n.b, m.t).includes(k)) return { k: 'decouverte', t: 'le coup ouvre un échec à la découverte' } }
  return null;
}
/** Suit une ligne et dit ce que le camp c y perd */
export function follow(s, pv, c, max = 8) {
  let q = s, base = mat(s, c) - mat(s, -c), big = 0, cut = 0; const L = [];
  let end = Math.min(pv.length, max);
  const M = []; let z = s; for (let i = 0; i < end; i++) { const m = find(z, pv[i]); if (!m) { end = i; break } M.push(m); z = make(z, m) }
  while (end > 1 && M[end - 1].x) end--; // ne pas s'arrêter au milieu d'un échange
  for (let i = 0; i < end; i++) { const m = M[i]; L.push(san(q, m)); if (q.t !== c && m.x > big) { big = m.x; cut = i + 1 } q = make(q, m) }
  return { lost: base - (mat(q, c) - mat(q, -c)), big, line: L.slice(0, cut || 1), all: L };
}
/** Le coup donne-t-il au moins deux pions nets, prise adverse et reprise comprises, sans que la partie soit déjà pliée ? */
function sacrifice(s, m, b, a, n) {
  if (!a || (win(b.cp) > 97 && !(b.mate > 0)) || -a.cp < -50) return false; const r = find(n, a.pv[0]); if (!r?.x || Math.abs(n.b[m.t]) === 1 && r.t === m.t) return false; const q = make(n, r), z = a.pv[1] && find(q, a.pv[1]);
  return V[r.x] - (z?.x ? V[z.x] : 0) - (m.x ? V[m.x] : 0) >= 200;
}
/** before = analyse de s, after = analyse de la position après m */
export function judge(s, m, before, after) {
  const b = before.lines[0], best = find(s, b.pv[0]), n = make(s, m), same = uci(best) === uci(m);
  const a = after?.lines[0], cp = !a ? (check(n) ? 10000 : 0) : -a.cp, mate = a ? -a.mate : 0;
  const drop = same ? 0 : Math.max(0, win(b.cp) - win(cp));
  const k = same ? 'meilleur' : drop < 2 ? 'excellent' : drop < 5 ? 'bon' : drop < 10 ? 'imprécision' : drop < 15 ? 'erreur' : 'gaffe';
  const r = { k, drop, cp, mate, best: b.pv[0], bestCp: b.cp, ref: a?.pv[0] || '', sac: drop < 2 && sacrifice(s, m, b, a, n), acc: accuracy(drop), why: '', tag: '' };
  if (drop < 5) return r;
  const bs = san(s, best), ref = a && find(n, a.pv[0]);
  if (a?.mate > 0) { const f = follow(n, a.pv, s.t); r.tag = 'mat'; r.why = `${a.mate === 1 ? `${san(n, ref)} et c'est mat.` : `Tu te fais mater en ${a.mate} coups, à partir de ${san(n, ref)}.`}` }
  else if (b.mate > 0) { r.tag = 'mat-rate'; r.why = `Tu avais un mat en ${b.mate} avec ${bs}.` }
  else {
    const f = ref ? follow(n, a.pv, s.t) : { lost: 0 }, mo = ref && motif(n, ref, true), g = follow(s, b.pv, -s.t), my = motif(s, best, false);
    // du matériel perdu à cause du coup lui-même (reprise comprise), sauf si le coup raté gagnait bien plus
    const lost = f.lost - (m.x ? V[m.x] : 0);
    if (lost >= 90 && g.lost < lost + 150) { r.tag = mo?.k || 'materiel'; r.why = `Il répond ${san(n, ref)}. ` + (mo ? cap(mo.t) + '. ' : '') + (f.big ? `Tu y laisses ${f.big === 5 ? 'ta dame' : ART[f.big]}${f.line.length > 1 ? ` : ${f.line.join(' ')}` : ''}.` : 'Tu perds du matériel.') }
    else if (g.lost >= 90) { r.tag = my?.k || 'occasion'; r.why = `Tu rates ${bs}. ` + (my ? cap(my.t) + ', ' : 'La suite ') + `gagne ${g.big ? ART[g.big] : 'du matériel'}.` }
    else { r.tag = 'position'; r.why = quiet(s, m, best, n) + ` ${bs} était plus fort.` }
  }
  return r;
}
const cap = t => t[0].toUpperCase() + t.slice(1);
function quiet(s, m, best, n) {
  const c = s.t, a = Math.abs(s.b[m.f]), home = c > 0 ? 7 : 0, k = s.b.indexOf(6 * c), castled = Math.abs((k & 7) - 4) > 1;
  if (Math.abs(s.b[best.f]) === 6 && Math.abs(best.t - best.f) === 2) return 'Ton roi traîne au centre, il fallait roquer.';
  if (a === 6 && s.n < 25 && !castled && Math.abs(m.t - m.f) !== 2) return 'Bouger le roi, c\'est dire adieu au roque.';
  if (s.n < 12) { const asleep = [1, 2, 5, 6].filter(f => { const p = Math.abs(s.b[home * 16 + f]); return p === 2 || p === 3 }).length;
    if (a === 5 && asleep > 2) return 'Ta dame sort trop tôt, tes autres pièces dorment.'; if (asleep > 1 && (best.f >> 4) === home && (m.f >> 4) !== home) return 'Tu as encore des pièces endormies sur ta première rangée.' }
  if (a === 1 && Math.abs((m.f & 7) - (k & 7)) < 2 && castled) return 'Ce pion protégeait ton roi, et un pion ne recule jamais.';
  if (best.x && !m.x) return 'Il y avait une prise utile à faire.';
  return 'Ce coup n\'améliore pas tes pièces, et l\'adversaire en profite.';
}

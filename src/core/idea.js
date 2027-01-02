// Ce qui se lit sur l'échiquier sans moteur : pourquoi un coup, ce qui menace, ce qui est faible.
import { V, JB, JR, make, legal, check, hits, attackers, mat, nm, gen, uci } from './rules.js'; import { motif, LA } from './judge.js';
const ART = ['', 'le pion', 'le cavalier', 'le fou', 'la tour', 'la dame', 'le roi'], C4 = [51, 52, 67, 68], val = p => Math.abs(p) === 6 ? 2000 : V[Math.abs(p)];
/** Gain net, en points, de la prise m jouée par le camp au trait, reprises comprises */
export function see(s, m) { const n = make(s, m), g = m.x ? V[m.x] : 0; const R = legal(n).filter(k => k.t === m.t && k.x).sort((a, b) => val(n.b[a.f]) - val(n.b[b.f]))[0]; return R ? g - Math.max(0, see(n, R)) : g }
const passer = s => ({ ...s, t: -s.t, e: -1 });
/** Échecs, prises, et prises adverses qui gagnent vraiment quelque chose */
export function forcing(s) { const L = legal(s), ch = L.filter(m => check(make(s, m))), cap = L.filter(m => m.x), o = passer(s), th = check(s) ? [] : legal(o).filter(m => m.x && see(o, m) > 50); return { ch, cap, th } }
/** Une phrase sur l'idée d'un coup d'ouverture ou de milieu de jeu */
export function idea(s, m) {
  const a = Math.abs(s.b[m.f]), n = make(s, m), c = s.t, mo = motif(s, m, false), home = c > 0 ? 7 : 0; if (m.o || a === 6 && Math.abs(m.t - m.f) === 2) return 'Le roi se met à l\'abri et la tour entre en jeu.';
  if (legal(n).length === 0 && check(n)) return 'Échec et mat.'; if (mo) return `Menace : ${mo.t}.`;
  if (check(n)) return 'Échec : il faut y répondre tout de suite.'; if (m.x) { const g = see(s, m); return g > 50 ? `Gagne ${m.x === 1 ? 'un pion' : 'du matériel'}.` : g < -50 ? 'Un sacrifice : il donne du matériel pour l\'initiative.' : m.x === 1 ? 'Échange un pion et ouvre le jeu.' : 'Échange une pièce contre une autre.' }
  const was = attackers(s.b, m.f, -c).filter(q => val(s.b[q]) < val(s.b[m.f]) || !attackers(s.b, m.f, c).length), hit = hits(n.b, m.t).filter(q => n.b[q] * c < 0 && !hits(s.b, m.f).includes(q)), piece = hit.find(q => Math.abs(n.b[q]) > 1 && (V[Math.abs(n.b[q])] > V[a] || !attackers(n.b, q, -c).length)); if (piece !== undefined) return `Attaque ${ART[Math.abs(n.b[piece])]} en ${nm(piece)}.`;
  if (was.length && a > 1) return `Met ${ART[a]} à l'abri.`; const th = check(s) ? [] : legal(passer(s)).filter(k => k.x > 0 && see(passer(s), k) > 50).map(k => k.t), saved = th.find(q => attackers(n.b, q, c).length > attackers(s.b, q, c).length); if (saved !== undefined) return `Défend ${ART[Math.abs(s.b[saved])]} en ${nm(saved)}.`;
  const pawn = hit.find(q => Math.abs(n.b[q]) === 1); if (a === 1) { if (pawn !== undefined) return `Attaque le pion ${nm(pawn)}.`; if (C4.includes(m.t)) return 'Prend le centre.'; const open = [2, 5].map(f => home * 16 + f).find(q => Math.abs(s.b[q]) === 3 && hits(n.b, q).length > hits(s.b, q).length); if (C4.some(q => hits(n.b, m.t).includes(q))) return open !== undefined ? 'Contrôle le centre et ouvre la route du fou.' : 'Contrôle le centre.'; if (open !== undefined) return 'Prépare la sortie du fou.'; return 'Gagne de l\'espace sur l\'aile.' }
  if (pawn !== undefined) return `Met la pression sur ${nm(pawn)}.`; if ((a === 2 || a === 3) && (m.f >> 4) === home) return `Développe ${ART[a]}${C4.some(q => hits(n.b, m.t).includes(q)) ? ', avec un œil sur le centre' : ''}.`;
  if (a === 4) { const col = m.t & 7, p = [0, 1, 2, 3, 4, 5, 6, 7].filter(r => Math.abs(n.b[r * 16 + col]) === 1).length; return p < 2 ? 'Prend une colonne ouverte.' : 'Place la tour derrière ses pions.' } return a === 6 ? 'Améliore la place du roi.' : `Place ${ART[a]} sur une meilleure case.`;
}
const pawns = (s, c) => { const o = []; s.b.forEach((p, q) => { if (!(q & 136) && p === c) o.push(q) }); return o };
/** Cases fortes pour c : soutenues par un pion, hors de portée de tout pion adverse, dans le camp d'en face */
export function outposts(s, c) { const E = pawns(s, -c), M = pawns(s, c), o = []; for (let q = 0; q < 120; q++) { if (q & 136) { q += 7; continue } const r = c > 0 ? 7 - (q >> 4) : q >> 4; if (r < 3 || r > 5) continue; if (!M.some(p => hits(s.b, p).includes(q))) continue; if (Math.abs(s.b[q]) === 1) continue; if (E.some(p => Math.abs((p & 7) - (q & 7)) === 1 && ((p >> 4) - (q >> 4)) * c < 0)) continue; o.push(q) } return o }
/** Pièces de c classées de la moins mobile à la plus mobile, cases perdantes exclues */
export function lazy(s, c) { const z = s.t === c ? s : passer(s), L = legal(z), o = []; z.b.forEach((p, q) => { const a = Math.abs(p); if (q & 136 || p * c <= 0 || a < 2 || a === 6) return; o.push({ q, n: L.filter(m => m.f === q && see(z, m) > -50).length / [0, 0, 8, 10, 10, 18][a] }) }); return o.sort((a, b) => a.n - b.n) }
/** Ce qui sépare les deux camps, chaque trait noté du point de vue des Blancs */
export function traits(s) {
  const f = (c) => { const P = pawns(s, c), E = pawns(s, -c), k = s.b.indexOf(6 * c); const weak = P.filter(p => !P.some(x => Math.abs((x & 7) - (p & 7)) === 1)).length + P.filter(p => P.some(x => x !== p && (x & 7) === (p & 7))).length / 2, pass = P.filter(p => !E.some(x => Math.abs((x & 7) - (p & 7)) < 2 && ((x >> 4) - (p >> 4)) * c < 0)).length; let sh = 0; for (const d of [-1, 0, 1]) for (const r of [1, 2]) { const q = k + d - 16 * c * r; if (!(q & 136) && s.b[q] === c) sh++ } const z = s.t === c ? s : passer(s), mob = gen(z).filter(m => Math.abs(z.b[m.f]) > 1 && Math.abs(z.b[m.f]) < 5).length; return { weak, pass, sh, mob } }, w = f(1), b = f(-1);
  return { mat: (mat(s, 1) - mat(s, -1)) / 100, roi: w.sh - b.sh, pions: b.weak - w.weak + (w.pass - b.pass), act: (w.mob - b.mob) / 5 };
}
/** Plus courts trajets de cavalier de a à b, cases no interdites : distance, ou -1 */
export function knight(a, b, no = []) { const D = new Map([[a, 0]]), Q = [a]; while (Q.length) { const q = Q.shift(); if (q === b) return D.get(q); for (const d of [-33, -31, -18, -14, 14, 18, 31, 33]) { const x = q + d; if (x & 136 || D.has(x) || no.includes(x)) continue; D.set(x, D.get(q) + 1); Q.push(x) } } return -1 }
/** Liste d'avant-coup, en mots */
export const liste = s => { const a = forcing(s), b = check(s) ? null : forcing(passer(s)); return [['Mes échecs', a.ch], ['Mes prises', a.cap], ['Ses menaces', [...a.th, ...(b ? b.ch.filter(m => !a.th.some(t => uci(t) === uci(m))) : [])]]] };

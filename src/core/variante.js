// Petit moteur maison pour deux variantes que Stockfish ne connaît pas : roi de la colline et trois échecs.
import { legal, make, check, V } from './rules.js';
const HILL = [51, 52, 67, 68], far = q => Math.max(Math.abs((q >> 4) - 3.5), Math.abs((q & 7) - 3.5)) - .5;
/** n : échecs donnés [Blancs, Noirs]. Rend 1, -1 (vainqueur), 0 (nulle) ou null (ça continue) */
export function issue(v, s, n) { if (v === 'colline' && HILL.includes(s.b.indexOf(-6 * s.t))) return -s.t; if (v === 'trois') { if (n[0] >= 3) return 1; if (n[1] >= 3) return -1 } if (!legal(s).length) return check(s) ? -s.t : 0; if (s.h >= 100) return 0; return null }
export const compte = (s, m, n) => { const z = make(s, m), o = [...n]; if (check(z)) o[s.t > 0 ? 0 : 1]++; return o };
const note = (v, s, n) => { let e = 0; s.b.forEach((p, q) => { if (q & 136 || !p) return; const a = Math.abs(p), c = Math.sign(p); e += c * (V[a] + (a === 6 ? v === 'colline' ? (4 - far(q)) * 45 : 0 : (4 - far(q)) * (a === 1 ? 4 : a < 4 ? 9 : 3))) }); if (v === 'trois') e += (n[0] ** 2 - n[1] ** 2) * 160; return e * s.t };
function cherche(v, s, n, d, a, b) {
  if (v === 'colline' && HILL.includes(s.b.indexOf(-6 * s.t)) || v === 'trois' && n[s.t > 0 ? 1 : 0] >= 3) return -9000 - d; if (!d) return note(v, s, n); const L = legal(s); if (!L.length) return check(s) ? -9000 - d : 0; L.sort((x, y) => (y.x || 0) - (x.x || 0));
  for (const m of L) { const z = make(s, m), k = [...n]; if (v === 'trois' && check(z)) k[s.t > 0 ? 0 : 1]++; const r = -cherche(v, z, k, d - 1, -b, -a); if (r >= b) return r; if (r > a) a = r } return a }
/** Meilleur coup à profondeur d, avec un peu de hasard entre coups proches */
export function coup(v, s, n, d = 3, rnd = Math.random) { let best = null, top = -2e4; for (const m of legal(s)) { const z = make(s, m), k = compte(s, m, n), r = -cherche(v, z, k, d - 1, -1e9, 12 - top) + rnd() * 12; if (r > top) { top = r; best = m } } return best }

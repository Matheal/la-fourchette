// Tes propres lignes d'ouverture, mêlées au répertoire du site
import { OP, PLAN } from '../data/openings.js'; import { S } from './store.js'; import { parsePGN, states, find, san, START } from './rules.js';
export const MINE = 'Tes lignes'; PLAN[MINE] = 'Ce que tu as ajouté toi-même. Chaque coup est expliqué d\'après la position, sans commentaire écrit.';
export function sync() { for (let i = OP.length - 1; i >= 0; i--) if (OP[i].my) OP.splice(i, 1); for (const l of S.lines) OP.push({ ...l, g: MINE, w: [], my: true }); OP.v = (OP.v || 0) + 1 }
/** Lit une ligne collée. Rend { p } en notation anglaise, ou { e : raison } */
export function readLine(t) { const g = parsePGN(t); if (g.bad) return { e: `Je bloque sur « ${g.bad} ».` }; if (g.start !== START) return { e: 'La ligne doit partir de la position initiale.' }; if (g.ms.length < 4) return { e: 'Il me faut au moins quatre coups.' }; const T = states(g.ms); return { p: g.ms.slice(0, 40).map((u, i) => san(T[i], find(T[i], u), false)).join(' ') } }

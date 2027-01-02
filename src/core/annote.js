// PGN annoté : tes erreurs expliquées, tes notes et l'évaluation, lisible par les autres logiciels
import { states, find, san, toPGN } from './rules.js';
const NAG = { brillant: '$3', erreur: '$2', gaffe: '$4', 'imprécision': '$6' }, net = t => String(t).replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();
export function annote(g) {
  const T = states(g.ms, g.start), tg = toPGN(g).split('\n\n')[0]; let cut = true; const o = g.ms.map((u, i) => {
    const j = g.J?.[i], n = T[i].t > 0 ? `${T[i].n}. ` : cut ? `${T[i].n}... ` : '', c = []; if (j) { const k = NAG[j.sac ? 'brillant' : j.k], d = j.mate ? `#${j.mate}` : (j.cp / 100).toFixed(2); c.push(`[%eval ${d}]`); if (j.drop >= 10) { const b = find(T[i], j.best); if (T[i].t === g.me && j.why) c.push(net(j.why)); else if (b) c.push(`${san(T[i], b)} était plus fort.`) } if (k) c.nag = ' ' + k } if (g.nt?.[i]) c.push(net(g.nt[i])); cut = c.length > 0;
    return n + san(T[i], find(T[i], u), false) + (c.nag || '') + (c.length ? ` { ${c.join(' ')} }` : '') }).join(' ');
  return `${tg}\n\n${o} ${g.res || '*'}`;
}
/** Réflexe à prendre, par type d'erreur */
export const REFLEXE = { fourchette: 'Avant de jouer, cherche les cases d\'où un cavalier ou un pion toucherait deux de tes pièces.', clouage: 'Méfie-toi des lignes ouvertes entre ses pièces et ton roi ou ta dame.', enfilade: 'Évite d\'aligner ton roi et ta dame avec une pièce derrière.', decouverte: 'Regarde ce qui se cache derrière la pièce qu\'il peut bouger.', piece: 'Après chaque coup, compte tes pièces non défendues.', materiel: 'Compte les attaquants et les défenseurs avant d\'entrer dans l\'échange.', occasion: 'À chaque coup adverse, demande-toi ce qu\'il ne défend plus.', mat: 'Regarde tous ses échecs avant de jouer ton coup.', 'mat-rate': 'Avec son roi exposé, calcule d\'abord tous tes échecs.', position: 'Sans tactique, améliore ta pièce la moins active.' };

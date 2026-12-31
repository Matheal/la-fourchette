// Icônes de qualité des coups, sur l'échiquier et dans la liste. Se coupent avec S.set.icons.
import { S, save } from '../core/store.js'; import { key, START } from '../core/rules.js';
const t = (x, s = 54) => `<text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-size="${s}" font-weight="800" font-family="Arial,sans-serif" letter-spacing="-3" fill="#fff">${x}</text>`, p = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
export const MK = {
  brillant: ['Brillant', '#00767d', t('!!')], meilleur: ['Meilleur coup', '#23733a', '<path d="M50 20l9 20 22 2-17 15 5 22-19-12-19 12 5-22-17-15 22-2z" fill="#fff"/>'], excellent: ['Excellent', '#45731c', p('M22 52l15 15 27-33M50 67l3 2 27-33')], bon: ['Bon', '#5b6b45', p('M28 52l16 17 29-36')],
  livre: ['Théorie', '#7a5230', '<path d="M47 31q-12-7-25-5v43q13-2 25 5zM53 31q12-7 25-5v43q-13-2-25 5z" fill="#fff"/>'], 'imprécision': ['Imprécision', '#8a5c00', t('?!', 50)], erreur: ['Erreur', '#b8400a', t('?', 60)], gaffe: ['Gaffe', '#b3150c', t('??', 50)] };
export const on = () => S.set.icons !== false;
export const badge = k => MK[k] ? `<svg class="ib" viewBox="0 0 100 100" role="img" aria-label="${MK[k][0]}"><circle cx="50" cy="50" r="47" fill="${MK[k][1]}" stroke="#fff" stroke-width="6"/>${MK[k][2]}</svg>` : '';
/** Icône d'un jugement : un sacrifice juste passe brillant, un coup de théorie correct passe au livre */
export const kind = (j, book) => !j ? '' : book && j.drop < 10 ? 'livre' : j.sac ? 'brillant' : j.k;
/** Nombre de demi-coups encore dans la théorie. O : public/data/openings.json */
export const bookLen = (T, O, start) => { if (start && start !== START) return 0; for (let i = Math.min(30, T.length - 1); i > 0; i--) if (O[key(T[i])]) return i; return 0 };
/** Flèches gauche et droite, Début et Fin. S'arrête tout seul quand on quitte l'écran. */
export function keys(alive, go) { const f = e => { if (!alive()) return removeEventListener('keydown', f); if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.target.closest?.('input,select,textarea')) return; const d = { ArrowLeft: -1, ArrowRight: 1, Home: -1e4, End: 1e4 }[e.key]; if (d) { e.preventDefault(); go(d) } }; addEventListener('keydown', f) }
export const tgl = () => `<button type="button" class="btn o" id="ic" aria-pressed="${on()}">${on() ? 'Masquer' : 'Afficher'} les icônes</button>`;
export function bindTgl(redraw) { const b = document.getElementById('ic'); b.onclick = () => { S.set.icons = !on(); save(); b.textContent = `${on() ? 'Masquer' : 'Afficher'} les icônes`; b.setAttribute('aria-pressed', on()); redraw() } }

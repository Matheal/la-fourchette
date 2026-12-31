import { $, $$, E, TRAIN, say, esc } from './ui/common.js'; import { load, S, save, day, today } from './core/store.js'; import { accueil, progres, reglages, styles } from './views/home.js'; import { jouer } from './views/play.js'; import { puzzles, test, defi } from './views/puzzles.js'; import { erreurs, ouvertures, finales, cours } from './views/train.js'; import { parties, analyseView } from './views/games.js';
import { applyStyle } from './ui/theme.js';
load(); const V = { accueil, jouer, puzzles, erreurs, ouvertures, finales, cours, defi, test, parties, analyse: analyseView, progres, reglages, styles };
const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const NV = [['accueil', 'Accueil', 'M4 11l8-7 8 7v9h-5v-6H9v6H4z'], ['jouer', 'Jouer', 'M4 4h16v16H4zM12 4v16M4 12h16'], ['puzzles', 'S\'entraîner', 'M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8'], ['parties', 'Analyse', 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M15.5 15.5L21 21'], ['progres', 'Progrès', 'M4 20V11M10 20V5M16 20v-7M21 20H3']];
$('#nav').insertAdjacentHTML('beforeend', NV.map(([k, t, d]) => `<a href="#${k}">${ic(d)}<span>${t}</span></a>`).join('')); $('#nav').insertAdjacentHTML('afterend', `<a id="th" href="#styles" aria-label="Changer de style">${ic('M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200-.6-1.500.3-2.800 2-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10M7.500 12h.01M9.500 7.500h.01M14.500 7.500h.01')}Changer de style</a>`);
applyStyle();
let seq = 0; async function route() {
  const h = location.hash.slice(1), i = h.indexOf('-'), k0 = i < 0 ? h : h.slice(0, i), k = Object.hasOwn(V, k0) ? k0 : 'accueil', arg = i < 0 ? '' : h.slice(i + 1), id = ++seq; E.cancel(); const n = TRAIN.includes(k) || k === 'test' ? 'puzzles' : k === 'analyse' ? 'parties' : k === 'reglages' ? 'progres' : k; $$('#nav a').forEach(a => a.hash === '#' + n ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); scrollTo(0, 0);
  const v = $('#v'); try { await V[k](v, arg, () => id === seq) } catch (e) { console.error(e); if (id === seq) v.innerHTML = say('Aïe.', `Cet écran a planté : ${esc(e.message)}. Recharge la page.`) }
}
addEventListener('hashchange', route); route();
// Temps de travail : compté seulement si l'onglet est visible et utilisé depuis moins de 2 minutes
let act = Date.now(); for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => act = Date.now(), { passive: true }); setInterval(() => { if (!document.hidden && Date.now() - act < 120e3) { day(today()).min += .25; save() } }, 15e3);
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => { });

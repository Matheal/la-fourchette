import { S, save, act, level } from '../core/store.js'; import { Engine } from '../core/engine.js'; import { newTrophies, session } from '../core/progress.js'; import { primes } from '../core/motiv.js'; import { day, today } from '../core/store.js';
export const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
export const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
export const pick = a => { a = TON[S.set.ton]?.[a === NG ? 0 : a === YG ? 1 : 2] || a; return a[Math.random() * a.length | 0] };
export const E = new Engine(), BG = new Engine(); // E : coach et adversaire ; BG : analyses de fond
let tt, queue = [];
export function toast(t) { queue.push(t); if (queue.length === 1) nextToast() }
function nextToast() { const e = $('#toast'); e.textContent = queue[0] || ''; if (queue.length) { clearTimeout(tt); tt = setTimeout(() => { queue.shift(); nextToast() }, 2600) } }
/** Récompense : activité + points + trophées */
export function reward(kind, xp, why, n = 1) { const { up } = act(kind, xp, n); if (why) toast(`+${xp} points : ${why}`); if (up) { toast(`Niveau ${level().n} : ${level().name} !`); sound('win') } for (const [t, x] of primes()) { act('', x, 0); toast(`+${x} points : ${t}`); sound('win') } if (S.plan?.d === today()) { const B = session(); day().pl = B.filter(b => b.ok).length / B.length } for (const t of newTrophies()) { toast(`Trophée : ${t.n}`); sound('win') } save() }
// Pièces dessinées pour le site
export const BASE = 'M25 90h50v-6q0-6-7-7H32q-7 1-7 7z', P = {
  1: 'M50 20a14 14 0 0 1 9 24.7h6v6h-9c1 12 5 19 12 26H32c7-7 11-14 12-26h-9v-6h6A14 14 0 0 1 50 20z',
  2: 'M32 77c-1-15 15-20 17-32-5 5-9 5-14 6-3 5-7 7-11 5-4-3-5-7-2-11l13-19c1-5 3-9 6-15l7 8c20 1 31 18 30 40 0 8-1 13-3 18z',
  3: 'M50 9a5 5 0 0 1 3.6 8.6C63 25 69 34 69 43c0 7-4 12-9 15h4v6h-6c1 5 4 9 9 13H33c5-4 8-8 9-13h-6v-6h4c-5-3-9-8-9-15 0-9 6-18 15.4-25.4A5 5 0 0 1 50 9z',
  4: 'M28 18h11v8h6v-8h10v8h6v-8h11v20l-7 6v23l5 10H30l5-10V44l-7-6z',
  5: 'M17 24a5 5 0 1 1 5 4l11 20 1-28a5 5 0 1 1 5 0l11 25 11-25a5 5 0 1 1 5 0l1 28 11-20a5 5 0 1 1 5-4l-11 40 2 13H26l2-13z',
  6: 'M47 7h6v6h6v6h-6v7c5 1 8 6 7 11 9-7 25-4 25 10 0 11-11 17-13 30H28c-2-13-13-19-13-30 0-14 16-17 25-10-1-5 2-10 7-11v-7h-6v-6h6z' };
const DT = { 2: 'M38 32h.1', 3: 'M50 28v14M44 35h12', 4: 'M36 45h28M35 67h30', 5: 'M29 66h42', 6: 'M31 67h38M50 40v20' };
// Autres jeux de pièces
const GEO = ['', 'M50 24a15 15 0 0 1 8 27.700L70 78H30l12-26.300A15 15 0 0 1 50 24z', 'M30 78V50L44 18l9 11 21 14v14l-19-4 15 25z', 'M50 12L69 46 59 60h7v18H34V60h7L31 46z', 'M27 20h12v10h6V20h10v10h6V20h12v26H63v32H37V46H27z', 'M20 24l15 17 15-25 15 25 15-17-9 54H29z', 'M45 8h10v9h9v9h-9v8h19v44H26V34h19v-8h-9v-9h9z'], GB = 'M24 82h52v10H24z';
const PX = ['', '...........|...........|...........|....###....|...#####...|...#####...|....###....|...#####...|....###....|...#####...|..#######..', '...........|....#.#....|...#####...|..##.####..|.#########.|.####.####.|..##.#####.|....#####..|...#####...|..#######..|.#########.', '.....#.....|....###....|...##.##...|...#...#...|...##.##...|...#####...|....###....|....###....|...#####...|..#######..|.#########.', '...........|.##.###.##.|.##.###.##.|.#########.|..#######..|...#####...|...#####...|...#####...|..#######..|.#########.|.#########.', '#....#....#|##...#...##|##..###..##|##..###..##|###.###.###|###########|.#########.|..#######..|..#######..|.#########.|.#########.', '.....#.....|....###....|.....#.....|.###.#.###.|#####.#####|####...####|#####.#####|.####.####.|..#######..|.#########.|.#########.'].map(t => t.split('|').flatMap((r, y) => [...r].map((c, x) => c === '#' ? `M${6 + x * 8} ${6 + y * 8}h8v8h-8z` : '')).join(''));
export const SETS = [['club', 'Club'], ['geo', 'Géométrique'], ['pixel', 'Pixel'], ['lettres', 'Lettres']];
export const pc = (p, set = S.set.pcs) => { const a = Math.abs(p), k = p > 0 ? 'w' : 'x', V = x => `<svg viewBox="0 0 100 100" aria-hidden="true">${x}</svg>`;
  if (set === 'geo') return V(`<g class="${k}p" stroke-width="3.5" stroke-linejoin="round"><path d="${GEO[a]}"/><path d="${GB}"/></g>`);
  if (set === 'pixel') return V(`<path class="${k}p" stroke-width="6" d="${PX[a]}"/><path class="${k}p" style="stroke:none" shape-rendering="crispEdges" d="${PX[a]}"/>`);
  if (set === 'lettres') return V(`<circle class="${k}p" cx="50" cy="50" r="38" stroke-width="4"/><text x="50" y="68" text-anchor="middle" font-size="52" font-weight="800" style="font-family:system-ui,sans-serif;fill:var(--${k === 'w' ? 'ws' : 'L'})">${' PCFTDR'[a]}</text>`);
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><g class="${k}p" stroke-width="3.5" stroke-linejoin="round"><path d="${P[a]}"/><path d="${BASE}"/></g>${DT[a] ? `<path class="${k}d" d="${DT[a]}" fill="none" stroke-width="${a === 2 ? 7 : 3}" stroke-linecap="round"/>` : ''}</svg>` };
export const GUS = `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="gb" d="M20 100c0-24 8-34 20-41-8 3-14 4-19 1-5-3-6-8-2-13l16-21c1-6 3-10 7-16l8 9c22 1 36 20 35 46-1 14-4 24-8 35z"/><path class="gm_" d="M50 19c22 1 36 20 35 46-1 14-4 24-8 35H64c10-30 8-60-14-81z"/><circle cx="41" cy="34" r="8" fill="#fff" class="gl" stroke-width="2.5"/><circle cx="39.5" cy="35" r="3.2" fill="#111"/><path class="gl" d="M48 38q8 12 4 28" fill="none" stroke-width="1.5"/><path class="gn" d="M18 53c6-5 11-2 12 2 4-3 10-2 15 3-6 5-13 4-15 0-3 4-9 3-12-5z"/><path d="M28 96l18-9 18 9-18 4z" fill="#d3271a"/></svg>`;
/** Bulle du coach. t et x sont du HTML : échapper toute donnée externe avant. */
export const say = (t, x) => { if (S.set.voix) parle(`${t} ${x}`); return `<div class="card felt say" aria-live="polite">${GUS}<div><b>${t}</b><p>${x}</p></div></div>` };
/** Voix du navigateur, en français. Rend false si l'appareil n'en a pas. lent : pour dicter des coups */
export function parle(t, lent) { try { const y = window.speechSynthesis; if (!y) return false; const u = new SpeechSynthesisUtterance(String(t).replace(/<[^>]*>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/…$/, '')), fr = y.getVoices().filter(v => v.lang.startsWith('fr')); u.lang = 'fr-FR'; if (fr[0]) u.voice = fr.find(v => v.localService) || fr[0]; u.rate = lent ? .8 : 1.05; y.cancel(); y.speak(u); return true } catch { return false } }
export const muet = () => { try { window.speechSynthesis?.cancel() } catch { } };
export const NG = ['Mon pauvre ami.', 'J\'ai fait tomber mon monocle.', 'Même le pion a soupiré.', 'On va dire que ta main a glissé.', 'Je note ça dans le livre d\'or.', 'J\'ai vu des tabourets jouer mieux.', 'Ferme les yeux, on n\'a rien vu.', 'Ma moustache vient de friser toute seule.'];
export const YG = ['Voilà ! Je peux ranger mon mouchoir.', 'Propre. Je suis presque ému.', 'Tu vois, quand tu veux.', 'Excellent. Garde cette tête-là.', 'Je n\'aurais pas fait mieux. Enfin, si.', 'Élégant comme ma moustache.', 'On dirait presque que tu sais jouer.'];
// Ton de Gustave : [reproches, compliments]
const TON = { gentil: [['Pas grave, ça arrive.', 'On respire, et on regarde.', 'Presque. Regarde encore.', 'C\'est une erreur qui apprend.', 'Tu vas le trouver.'], ['Très bien vu !', 'Bravo, c\'est exactement ça.', 'Tu progresses, ça se voit.', 'Beau coup.', 'Continue comme ça.']], sec: [['Non.', 'Faux.', 'Erreur.', 'À revoir.'], ['Oui.', 'Exact.', 'Correct.', 'Juste.']] };
export const head = (t, p = '', r = '') => `<div class="top"><div><h1>${t}</h1>${p ? `<p>${p}</p>` : ''}</div>${r}</div>`;
export const btn = (id, t, c = '') => `<button type="button" class="btn ${c}" id="${id}">${t}</button>`;
export const link = (h, t, c = '') => `<a class="btn ${c}" href="#${h}">${t}</a>`;
const TB = [['puzzles', 'Puzzles'], ['erreurs', 'Tes erreurs'], ['ouvertures', 'Ouvertures'], ['finales', 'Finales'], ['cours', 'Cours'], ['salle', 'La salle'], ['maitres', 'Parties célèbres'], ['vision', 'Vision'], ['defi', 'Défis']];
export const TRAIN = TB.map(t => t[0]);
export const tabs = c => `<nav class="tabs" aria-label="Entraînement">${TB.map(([k, t]) => `<a href="#${k}"${k === c ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
export let RED = '#b3261b', GRN = '#17704f';
/** Flèches et cercles : orange et bleu en mode daltonien. Les autres modules voient la nouvelle valeur */
export const teintes = dal => { [RED, GRN] = dal ? ['#c85200', '#0b5cad'] : ['#b3261b', '#17704f'] };
// Sons synthétiques, sans fichier. Par jeu : [coup, prise], chaque note = fréquence, départ, durée, volume, onde
export const SONS = [['bois', 'Bois'], ['verre', 'Verre'], ['arcade', 'Borne d\'arcade'], ['feutre', 'Feutré']];
const BRUIT = { bois: [[[190, 0, .07, .25, 'triangle']], [[150, 0, .06, .3, 'triangle'], [240, .04, .06, .2, 'triangle']]], verre: [[[1250, 0, .12, .07]], [[1250, 0, .1, .08], [1680, .05, .16, .07]]], arcade: [[[330, 0, .05, .05, 'square']], [[220, 0, .05, .06, 'square'], [440, .05, .08, .05, 'square']]], feutre: [[[95, 0, .09, .3]], [[80, 0, .1, .35], [120, .05, .08, .2]]] };
let ac; const tone = (f, t, d, v = .12, y = 'sine') => { const o = ac.createOscillator(), g = ac.createGain(); o.type = y; o.frequency.value = f; g.gain.setValueAtTime(v, ac.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + t + d); o.connect(g).connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + d) };
export function sound(k) { if (!S.set.sound) return; try { ac ||= new AudioContext(); if (ac.state === 'suspended') ac.resume(); const B = BRUIT[S.set.sons] || BRUIT.bois; if (k === 'move') B[0].forEach(a => tone(...a)); if (k === 'take') B[1].forEach(a => tone(...a)); if (k === 'bad') { tone(180, 0, .16); tone(135, .13, .25) } if (k === 'good') { tone(520, 0, .12); tone(780, .1, .2) } if (k === 'win') [523, 659, 784, 1046].forEach((f, i) => tone(f, i * .1, .25)) } catch { } }
const cache = {}; export const data = n => cache[n] ||= fetch(new URL(`data/${n}.json`, document.baseURI)).then(r => { if (!r.ok) throw new Error('Données introuvables'); return r.json() }).catch(e => { delete cache[n]; throw e });
export const dmy = d => d ? d.split('-').reverse().slice(0, 2).join('/') : '';

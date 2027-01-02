// Chiffres tirés de tes parties. Tout est calculé ici, sur l'appareil.
import { states, find, toFen } from './rules.js'; import { outcome } from './games.js';
const V = { w: 1, d: .5, l: 0 }, mine = L => L.filter(g => !g.duo && outcome(g)), acc = g => g.done && g.acc ? g.acc[g.me > 0 ? 0 : 1] : null, moy = A => A.length ? A.reduce((a, b) => a + b, 0) / A.length : null;
/** n parties, points en %, précision moyenne, erreurs par partie */
export function bloc(L) { const G = mine(L), D = G.filter(g => g.done && g.J); return { n: G.length, pts: G.length ? Math.round(moy(G.map(g => V[outcome(g)])) * 100) : null, acc: D.length ? Math.round(moy(D.map(acc))) : null, err: D.length ? +moy(D.map(g => { const t0 = g.start && / b /.test(g.start) ? -1 : 1; return g.J.filter((j, i) => (i % 2 ? -t0 : t0) === g.me && j.drop >= 10).length })).toFixed(1) : null, an: D.length } }
/** Deux périodes de j jours qui se suivent : la plus récente, puis celle d'avant */
export const periodes = (L, j, now = Date.now()) => [0, 1].map(k => bloc(L.filter(g => g.at <= now - k * j * 864e5 && g.at > now - (k + 1) * j * 864e5)));
const grp = (L, f) => { const o = {}; for (const g of mine(L)) { const k = f(g); if (k == null) continue; (o[k] ||= []).push(g) } return Object.entries(o).map(([k, G]) => ({ k, ...bloc(G) })) };
const H = [[6, 12, 'Matin'], [12, 18, 'Après-midi'], [18, 23, 'Soir'], [23, 30, 'Nuit']], J = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
export const heures = L => { const R = grp(L, g => { if (!g.at) return null; const h = new Date(g.at).getHours(), x = h < 6 ? h + 24 : h; return H.find(z => x >= z[0] && x < z[1])[2] }); return H.map(h => R.find(r => r.k === h[2])).filter(Boolean) };
export const jours = L => { const R = grp(L, g => g.at ? J[new Date(g.at).getDay()] : null); return [1, 2, 3, 4, 5, 6, 0].map(i => R.find(r => r.k === J[i])).filter(Boolean) };
const TC = { rapid: 'Rapide', blitz: 'Blitz', bullet: 'Bullet', classical: 'Lente', daily: 'Par correspondance', correspondence: 'Par correspondance', ultraBullet: 'Bullet' };
export const cadences = L => grp(L, g => TC[g.tc] || (/^\d+\+\d+$/.test(g.tc || '') ? (t => t < 3 ? 'Bullet' : t < 10 ? 'Blitz' : t < 30 ? 'Rapide' : 'Lente')(+g.tc.split('+')[0]) : null)).sort((a, b) => b.n - a.n);
/** Séries de défaites jouées d'affilée (moins de 2 h entre deux parties) : la plus longue, et tes points juste après une défaite */
export function series(L) { const G = mine(L).filter(g => g.at).sort((a, b) => a.at - b.at); let cur = 0, max = 0, when = 0; const ap = []; G.forEach((g, i) => { const near = i && g.at - G[i - 1].at < 72e5; if (near && outcome(G[i - 1]) === 'l') ap.push(V[outcome(g)]); cur = outcome(g) === 'l' ? near ? cur + 1 : 1 : 0; if (cur > max) { max = cur; when = g.at } }); return { max, when, n: ap.length, pts: ap.length ? Math.round(moy(ap) * 100) : null } }
/** Ta victoire la plus précise du mois (AAAA-MM), vingt coups au moins */
export const belle = (L, mois) => mine(L).filter(g => g.date?.startsWith(mois) && g.done && outcome(g) === 'w' && g.ms.length >= 40).sort((a, b) => acc(b) - acc(a))[0] || null;
/** Cases où tu perds tes pièces juste après une erreur : case -> nombre, vues depuis ton camp */
export function pertes(L) { const o = {}; for (const g of mine(L)) { if (!g.J) continue; const T = states(g.ms, g.start); g.J.forEach((j, i) => { if (T[i].t !== g.me || j.drop < 10 || !g.ms[i + 1]) return; const m = find(T[i + 1], g.ms[i + 1]); if (!(m.x > 1)) return; const q = g.me > 0 ? m.t : (7 - (m.t >> 4)) * 16 + (m.t & 7); o[q] = (o[q] || 0) + 1 }) } return o }
/** Parties où tu étais gagnant sans gagner : la dernière position encore gagnante, à ton trait */
export function gachees(L) { return mine(L).filter(g => g.done && g.J && outcome(g) !== 'w').flatMap(g => { const T = states(g.ms, g.start); let k = -1; for (let i = 1; i < g.ms.length; i++) if (T[i].t === g.me && g.J[i - 1].cp * g.me >= 300) k = i; return k < 0 ? [] : [{ g, i: k, f: toFen(T[k]), cp: g.J[k - 1].cp * g.me, n: T[k].n }] }) }

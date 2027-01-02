// Profil dans localStorage, parties dans IndexedDB. Tout reste sur l'appareil ; export/import dans Réglages.
const K = 'fourchette.v1';
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return today(new Date(y, m - 1, d + n)) };
export const fresh = () => ({ v: 1, name: '', cc: '', xp: 0, days: {}, streak: { last: '', n: 0, best: 0 }, puz: { r: 1000, n: 0, ok: 0, seen: [], sprint: 0, survie: 0 }, themes: {}, play: { r: 1000, n: 0 }, hist: [], errs: [], op: {}, les: {}, fin: {}, tags: {}, phases: {}, troph: {}, test: null, plan: null, mine: [], miss: [], tour: null, week: null, cups: 0, lp: null, li: '', site: 'cc', vis: { c: 0, a: 0 }, exa: {}, mas: {}, tn: null, bil: '', fav: [], gym: {}, lines: [], obj: [], jr: {}, qt: null, ch: null, sz: null, divi: 0, rec: [], ex: null, chr: {}, mens: '', vus: {}, duel: [0, 0], lr: null, set: { style: 'tournoi', theme: '', sound: true, icons: true, coach: 'erreur', min: 60, bot: 2, tc: '0', ton: 'moqueur', pcs: 'club', rot: false, sons: 'bois', bc: null, dal: false, gros: false, nuit: false, voix: false, liste: false, auto: false, clav: false } });
export const merge = (a, b) => { for (const k in b) if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') merge(a[k], b[k]); else a[k] = b[k]; return a };
export let S = fresh();
export function load() { try { const t = localStorage.getItem(K); if (t) S = merge(fresh(), JSON.parse(t)) } catch { } return S }
export function save() { try { localStorage.setItem(K, JSON.stringify(S)) } catch { } }
export function replace(o) { S = merge(fresh(), o); save() }
export const day = (d = today()) => S.days[d] ||= { min: 0, xp: 0 };
export const LV = ['Pion', 'Pion passé', 'Cavalier', 'Cavalier fougueux', 'Fou', 'Fou furieux', 'Tour', 'Tour infernale', 'Dame', 'Roi du club'];
export const level = (x = S.xp) => { let n = 0, need = 200, b = 0; while (x - b >= need) { b += need; need = Math.round(need * 1.25); n++ } return { n: n + 1, cur: x - b, need, name: LV[Math.min(LV.length - 1, n >> 1)] } };
/** Compte une activité : met à jour le jour, la série et les points */
export function act(kind, xp = 0, n = 1) {
  const t = today(), d = day(t); if (kind) d[kind] = (d[kind] || 0) + n; const l0 = level().n; S.xp += xp; d.xp += xp;
  if (S.streak.last !== t) { const r = rest(t); S.streak.n = S.streak.last === addDays(t, -1) || r ? S.streak.n + 1 : 1; if (r) S.streak.rest = t; S.streak.last = t; S.streak.best = Math.max(S.streak.best, S.streak.n) }
  save(); return { up: level().n > l0 };
}
// Un jour de repos par semaine ne casse pas la série
const rest = t => S.streak.last === addDays(t, -2) && (!S.streak.rest || S.streak.rest <= addDays(t, -7));
export const streak = () => S.streak.last === today() || S.streak.last === addDays(today(), -1) || rest(today()) ? S.streak.n : 0;
// Elo : k grand au début, puis stable
export const elo = (r, opp, score, n) => Math.round(r + (n < 15 ? 60 : n < 40 ? 32 : 18) * (score - 1 / (1 + 10 ** ((opp - r) / 400))));
export function rated(kind, opp, score, themes = []) {
  const p = S[kind]; p.r = Math.max(300, elo(p.r, opp, score, p.n)); p.n++; if (score === 1 && kind === 'puz') p.ok++;
  for (const t of themes) { const h = S.themes[t] ||= { r: p.r, n: 0, ok: 0 }; h.r = Math.max(300, elo(h.r, opp, score, h.n + 8)); h.n++; h.ok += score === 1 }
  if (kind === 'puz') S.rec = [...S.rec, [score === 1 ? 1 : 0, themes[0] || '', today()]].slice(-60);
  const t = today(), h = S.hist.at(-1); if (h?.d === t) h[kind] = p.r; else S.hist.push({ d: t, puz: S.puz.r, play: S.play.r }); save();
}
// Répétition espacée : 1, 3, 7, 16, 35, 80 jours
const GAP = [1, 3, 7, 16, 35, 80];
export const srs = (c, ok) => { c.l = ok ? Math.min((c.l ?? -1) + 1, GAP.length - 1) : 0; c.due = addDays(today(), ok ? GAP[c.l] : 0); return c };
export const dueErr = () => S.errs.filter(e => e.due <= today());
export function addErr(e) { const o = S.errs.find(x => x.f === e.f); if (o) { o.due = today(); o.l = -1; o.n = (o.n || 1) + 1 } else S.errs.unshift({ due: today(), l: -1, d: today(), n: 1, ...e }); S.errs = S.errs.slice(0, 400); save() }
export const tag = t => { if (t) S.tags[t] = (S.tags[t] || 0) + 1 };
// IndexedDB
let db; const open = () => db ||= new Promise((ok, no) => { const r = indexedDB.open('fourchette', 1); r.onupgradeneeded = () => r.result.createObjectStore('games', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) });
const tx = async (m, f) => { const d = await open(); return new Promise((ok, no) => { const t = d.transaction('games', m), q = f(t.objectStore('games')); t.oncomplete = () => ok(q?.result); t.onerror = () => no(t.error) }) };
export const games = { all: async () => (await tx('readonly', s => s.getAll())).sort((a, b) => (b.at || 0) - (a.at || 0)), get: id => tx('readonly', s => s.get(id)), put: g => tx('readwrite', s => s.put(g)), del: id => tx('readwrite', s => s.delete(id)), clear: () => tx('readwrite', s => s.clear()) };

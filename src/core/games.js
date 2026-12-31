import { states, find, key, over, toFen, parsePGN, START, make, san } from './rules.js'; import { judge } from './judge.js'; import { S, games, addErr, tag, save, today } from './store.js';
export const opening = async (ms, start, data) => { if (start && start !== START) return ''; const O = await data('openings').catch(() => ({})), T = states(ms.slice(0, 30)); for (let i = T.length - 1; i > 0; i--) { const o = O[key(T[i])]; if (o) return frName(o[1]) } return '' };
const FRN = [['French Defense', 'Défense française'], ["Queen's Gambit Declined", 'Gambit dame refusé'], ["Queen's Gambit Accepted", 'Gambit dame accepté'], ["Queen's Gambit", 'Gambit dame'], ['Sicilian Defense', 'Défense sicilienne'], ['Italian Game', 'Partie italienne'], ['Ruy Lopez', 'Partie espagnole'], ['Caro-Kann Defense', 'Caro-Kann'], ['Slav Defense', 'Défense slave'], ['Scandinavian Defense', 'Défense scandinave'], ["King's Indian Defense", 'Est-indienne'], ['Nimzo-Indian Defense', 'Nimzo-indienne'], ['Indian Defense', 'Défense indienne'], ['Scotch Game', 'Partie écossaise'], ['English Opening', 'Partie anglaise'], ["King's Gambit", 'Gambit roi'], ["Queen's Pawn Game", 'Pion dame'], ["King's Pawn Game", 'Pion roi'], ['Pirc Defense', 'Défense Pirc'], ['Dutch Defense', 'Défense hollandaise'], ['Philidor Defense', 'Défense Philidor'], ['Vienna Game', 'Partie viennoise'], ['Four Knights Game', 'Quatre cavaliers'], ['Petrov', 'Défense russe'], ['Benoni Defense', 'Défense Benoni']];
export const frName = n => { const [a, ...b] = n.split(': '), f = t => FRN.reduce((x, [e, r]) => x.includes(e) ? x.replace(e, r) : x, t); const g = t => t.split(', ').map(x => x === 'Closed' ? 'fermée' : x === 'Exchange Variation' ? 'variante d\'échange' : x === 'Advance Variation' ? 'variante d\'avance' : x.replace(/^(.+) Variation$/, 'variante $1').replace(/^(.+) Attack$/, 'attaque $1').replace(/^(.+) Gambit$/, 'gambit $1')).join(', '); return [f(a), ...b.map(g)].join(' : ') };
const phase = s => { const n = [...s.b].filter(p => Math.abs(p) > 1 && Math.abs(p) < 6).length; return n <= 6 ? 'finale' : s.n <= 10 ? 'ouverture' : 'milieu' };
/** Analyse complète. Reprend là où elle s'est arrêtée. alive() à false interrompt. */
export async function analyse(g, eng, step, alive = () => true, depth = 13) {
  const T = states(g.ms, g.start), J = g.J ||= []; let prev = null;
  for (let i = J.length; i < g.ms.length; i++) {
    if (!alive()) return false; prev ||= await eng.run(toFen(T[i]), { depth }); const nx = over(T[i + 1]) === 'mat' || over(T[i + 1]) === 'pat' ? { lines: [] } : await eng.run(toFen(T[i + 1]), { depth }); if (!prev || !nx || !alive()) return false;
    const j = judge(T[i], find(T[i], g.ms[i]), prev, nx); J.push({ k: j.k, drop: +j.drop.toFixed(1), cp: j.cp * T[i].t, mate: j.mate * T[i].t, best: j.best, ref: j.ref, why: j.why, tag: j.tag, acc: +j.acc.toFixed(1), ...(j.sac ? { sac: 1 } : {}) }); prev = nx; step?.(J.length, g.ms.length);
  }
  if (!g.done) {
    g.done = true; const avg = c => { const a = J.filter((_, i) => T[i].t === c).map(j => j.acc); return a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0 }; g.acc = [avg(1), avg(-1)];
    J.forEach((j, i) => { if (T[i].t !== g.me) return; const p = S.phases[phase(T[i])] ||= { n: 0, acc: 0 }; p.n++; p.acc += j.acc; if (j.drop >= 10) { tag(j.tag); if (Math.abs(j.cp) < 900 || j.drop > 25) addErr({ f: toFen(T[i]), bad: g.ms[i], best: j.best, why: j.why, tag: j.tag, src: g.id }) } });
    save(); await games.put(g);
  }
  return true;
}
/** Dernières parties Chess.com via l'API publique */
export async function chesscom(user, have, data, n = 25) {
  const B = 'https://api.chess.com/pub/player/' + encodeURIComponent(user.trim().toLowerCase()), get = async u => { let r; try { r = await fetch(u) } catch { throw new Error('Chess.com ne répond pas. Vérifie ta connexion.') } if (r.status === 404) throw new Error('Ce pseudo n\'existe pas sur Chess.com.'); if (!r.ok) throw new Error('Chess.com refuse la demande pour l\'instant. Colle un PGN à la place.'); return r.json() };
  const ar = (await get(B + '/games/archives')).archives.reverse(), out = []; for (const a of ar.slice(0, 6)) {
    if (!a.startsWith('https://api.chess.com/')) continue; for (const x of (await get(a)).games.reverse()) {
      if (out.length >= n) break; const id = 'cc-' + (x.uuid || x.url); if (x.rules !== 'chess' || !x.pgn || have.has(id)) continue; const p = parsePGN(x.pgn); if (p.bad || p.ms.length < 6) continue;
      out.push({ id, src: 'Chess.com', url: x.url, white: x.white.username, black: x.black.username, wr: x.white.rating, br: x.black.rating, me: x.white.username.toLowerCase() === user.trim().toLowerCase() ? 1 : -1, res: x.white.result === 'win' ? '1-0' : x.black.result === 'win' ? '0-1' : '1/2-1/2', date: today(new Date(x.end_time * 1000)), at: x.end_time * 1000, tc: x.time_class, ms: p.ms, start: p.start, op: await opening(p.ms, p.start, data) });
    } if (out.length >= n) break;
  }
  for (const g of out) await games.put(g); return out;
}
export const outcome = g => g.res === '1/2-1/2' ? 'd' : g.res === '*' || !g.res ? '' : (g.res === '1-0') === (g.me > 0) ? 'w' : 'l';

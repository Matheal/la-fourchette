import { Board } from '../ui/board.js'; import { E, $, head, say, btn, link, pick, NG, YG, RED, GRN, sound, reward, esc } from '../ui/common.js';
import { fen, toFen, find, make, san, uci, over } from '../core/rules.js'; import { judge } from '../core/judge.js'; import { redo, mined } from '../core/recap.js'; import { S, games, save, srs } from '../core/store.js'; import { analyse } from '../core/games.js';
const LT = 'abcdefgh', NP = ['', 'un pion', 'un cavalier', 'un fou', 'une tour', 'la dame', 'le roi'];
/** Indice progressif : 1 la zone, 2 la pièce, 3 le coup */
export const hint = (s, m, n) => n === 1 ? `Regarde ${(m.t & 7) < 3 ? 'à l\'aile dame' : (m.t & 7) > 4 ? 'à l\'aile roi' : 'au centre'}${m.x ? '. Il y a quelque chose à prendre' : ''}.` : n === 2 ? `C'est ${NP[Math.abs(s.b[m.f])]} qui bouge, depuis la colonne ${LT[m.f & 7]}.` : `${san(s, m)}. Joue-le.`;
/** Enchaîne des positions [{f, best, bad?, why?, last?, from?}]. Tout coup presque aussi bon que le meilleur est accepté. */
export function quiz(v, Q, alive, { title, intro, back, kind }) {
  let k = 0, good = 0; const next = () => {
    if (k >= Q.length) { v.innerHTML = head(`${good} sur ${Q.length} du premier coup`) + `<div class="stack" style="max-width:760px">${say(good === Q.length ? pick(YG) : 'C\'est vu, c\'est retenu.', good === Q.length ? 'Tu ne referas pas celles-là.' : 'Celles que tu as ratées reviendront dans « Tes erreurs ».')}<div class="row">${link(...back)}${link('accueil', 'Accueil', 'o')}</div></div>`; return }
    const q = Q[k], s = fen(q.f), me = s.t; let miss = 0, h = 0, busy = false, fin = false; const L = q.from ? find(fen(q.from), q.last) : null;
    v.innerHTML = head(title, `Position ${k + 1} sur ${Q.length}`, link(back[0], 'Quitter', 'o')) + `<div class="two"><div class="stack"><div id="b"></div></div><div class="stack"><div id="s"></div><div class="row">${btn('hi', 'Un indice', 'b')}${btn('so', 'Voir la solution', 'o')}${btn('nx', 'Suivante')}</div></div></div>`;
    const here = () => alive() && $('#nx') && q === Q[k]; if (!q.best) { busy = true; E.run(q.f, { depth: 14 }).then(r => { if (!r || !here()) return; q.best = r.best; busy = false }).catch(() => { }) } const B = Board($('#b'), { async move(m) {
      if (busy || fin) return; busy = true; const n = make(s, m); B.set(n, { flip: me < 0, last: m, lock: true }); let ok = uci(m) === q.best, j;
      if (!ok) { $('#s').innerHTML = say('Je vérifie', 'Deux secondes…'); const a = await E.run(q.f, { depth: 14 }), b = over(n) ? { lines: [] } : await E.run(toFen(n), { depth: 13 }); if (!here()) return; busy = false; if (!a || !b) return show(); j = judge(s, m, a, b); ok = j.drop < 5 }
      busy = false; if (!ok) { miss++; sound('bad'); show([[m, RED]]); $('#s').innerHTML = say(pick(NG), (j.why || 'Il y a plus fort.') + ' Réessaie.'); return }
      fin = true; sound('good'); if (!miss) good++; const e = S.errs.find(e => e.f === q.f); if (e && !miss) { srs(e, true); save() } reward(kind, miss ? 4 : 10, ''); $('#s').innerHTML = say(miss ? 'Voilà.' : pick(YG), `${san(s, m)}. ${miss ? 'Retiens l\'idée, pas juste le coup.' : 'Du premier coup.'}`); $('#nx').disabled = false; $('#hi').disabled = $('#so').disabled = true; $('#nx').focus({ preventScroll: true })
    } }), show = arr => B.set(s, { me, flip: me < 0, last: L, arr });
    $('#nx').disabled = true; $('#nx').onclick = () => { k++; next() }; $('#hi').onclick = () => { if (busy || fin) return; miss++; h = Math.min(3, h + 1); const m = find(s, q.best); $('#s').innerHTML = say('Un indice', hint(s, m, h)); if (h === 3) show([[m, GRN]]) }; $('#so').onclick = () => { if (busy || fin) return; miss++; show([[q.best, GRN]]); $('#s').innerHTML = say('Suis la flèche', `${san(s, find(s, q.best))}. Joue-le, ça rentre mieux par les doigts.`) };
    show(q.bad ? [[q.bad, RED]] : []); $('#s').innerHTML = say(me > 0 ? 'Les Blancs jouent' : 'Les Noirs jouent', intro(q));
  }; next();
}
export async function rejouer(v, arg, alive) {
  const trois = arg.startsWith('3.'); if (trois) arg = arg.slice(2);
  const g = await games.get(decodeURIComponent(arg)).catch(() => null); if (!alive()) return; if (trois && g && !g.done) { v.innerHTML = head('Tes trois erreurs') + `<div class="stack" style="max-width:760px">${say('Je relis ta partie', 'Une petite minute…')}<div class="bar"><i id="pb" style="width:0"></i></div></div>`; if (!await analyse(g, E, (a, b) => { if ($('#pb')) $('#pb').style.width = a / b * 100 + '%' }, alive, 12).catch(() => false) || !alive()) return; reward('ana', 20, 'partie analysée') } let Q = g?.done ? redo(g) : []; if (trois) Q = Q.sort((a, b) => b.drop - a.drop).slice(0, 3); if (!Q.length) { location.hash = g ? 'analyse-' + arg : 'parties'; return }
  quiz(v, Q, alive, { title: 'Rejoue tes erreurs', kind: 'err', back: ['analyse-' + arg, 'Voir l\'analyse'], intro: () => 'La flèche rouge, c\'est ce que tu as joué. Trouve mieux.' });
}
export async function perso(v, arg, alive) {
  const L = await games.all().catch(() => []); if (!alive()) return; const all = mined(L).filter(q => arg !== 'manques' || q.miss), Q = all.filter(q => !S.mine.includes(q.id)).slice(0, 10);
  if (!Q.length) { v.innerHTML = head(arg ? 'Les cadeaux refusés' : 'Puzzles de tes parties') + `<div class="stack" style="max-width:760px">${say(all.length ? 'Tu les as tous faits.' : 'Il me faut de la matière.', all.length ? 'Joue ou importe d\'autres parties, et j\'en tirerai de nouveaux.' : 'Analyse quelques parties. Chaque fois que ton adversaire se trompe, j\'en fais un puzzle pour toi.')}<div class="row">${link('parties', 'Mes parties')}${all.length ? btn('ag', 'Tout recommencer', 'o') : ''}</div></div>`; if ($('#ag')) $('#ag').onclick = () => { const ids = new Set(all.map(q => q.id)); S.mine = S.mine.filter(i => !ids.has(i)); save(); perso(v, arg, alive) }; return }
  S.mine = S.mine.concat(Q.map(q => q.id)).slice(-1000); save();
  quiz(v, Q, alive, { title: arg ? 'Les cadeaux refusés' : 'Puzzles de tes parties', kind: 'puz', back: [arg ? 'perso-manques' : 'perso', 'Encore 10'], intro: q => `Ta partie contre ${esc(q.vs)}. Il vient de se tromper${q.miss ? ', et tu ne l\'avais pas vu' : ''}. Punis-le.` });
}

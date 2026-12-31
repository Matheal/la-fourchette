import { legal, check, nm, uci } from '../core/rules.js'; import { pc, $, sound } from './common.js'; import { badge, on } from './marks.js';
const NAME = ['', 'pion', 'cavalier', 'fou', 'tour', 'dame', 'roi'];
/** Échiquier : clic-clic, glisser ou clavier. o.move(m) reçoit un coup légal. set(état, {me, flip, last, lock, arr:[[uci|coup, couleur]], mark:[case, qualité]}) */
export function Board(el, o = {}) {
  el.innerHTML = '<div class="frame"><div class="bd"></div></div>'; const B = $('.bd', el); let sel = -1, down = -1, S, O = {}, pro = null; const sqs = [];
  for (let i = 0; i < 64; i++) { const b = document.createElement('button'); b.type = 'button'; B.append(b); sqs.push(b) }
  B.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 8 8" aria-hidden="true"></svg>'); const A = $(':scope>svg', B);
  const at = i => O.flip ? (7 - (i >> 3)) * 16 + 7 - (i & 7) : (i >> 3) * 16 + (i & 7), xy = q => O.flip ? [7.5 - (q & 7), 7.5 - (q >> 4)] : [(q & 7) + .5, (q >> 4) + .5];
  const own = q => S.b[q] * S.t > 0 && (!O.me || S.t === O.me) && !O.lock;
  const send = m => { sel = -1; sound(m.x ? 'take' : 'move'); o.move?.(m) };
  const go = q => { if (sel < 0) return false; const ms = legal(S).filter(m => m.f === sel && m.t === q); if (!ms.length) return false; if (ms.length > 1) promo(ms); else send(ms[0]); return true };
  const promo = ms => { pro?.remove(); pro = document.createElement('div'); pro.className = 'promo'; for (const m of ms) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = pc(m.p * S.t); b.setAttribute('aria-label', 'Promouvoir en ' + NAME[m.p]); b.onclick = e => { e.stopPropagation(); pro.remove(); pro = null; send(m) }; pro.append(b) } pro.onpointerdown = pro.onpointerup = e => e.stopPropagation(); B.append(pro); pro.firstChild.focus() };
  const draw = () => {
    const ms = sel >= 0 ? legal(S).filter(m => m.f === sel) : [], kc = check(S) ? S.b.indexOf(6 * S.t) : -1, L = O.last;
    sqs.forEach((b, i) => {
      const q = at(i), p = S.b[q], m = ms.find(m => m.t === q);
      b.className = [((q >> 4) + q & 1) ? 'd' : '', L && (q === L.f || q === L.t) ? 'l' : '', q === sel ? 's' : '', q === kc ? 'c' : '', m ? 'm' : '', m?.x ? 'x' : ''].filter(Boolean).join(' '); b.style.setProperty('--a_', 86 + q * 7 % 9 + 'deg');
      b.setAttribute('aria-label', nm(q) + (p ? ` ${NAME[Math.abs(p)]} ${p > 0 ? 'blanc' : 'noir'}` : ''));
      b.innerHTML = (i % 8 ? '' : `<em>${nm(q)[1]}</em>`) + (i > 55 ? `<em class="f">${nm(q)[0]}</em>` : '') + (p ? pc(p) : '') + (m ? '<i></i>' : '');
    });
    A.innerHTML = (O.arr || []).filter(a => a[0]).map(([m, c]) => { const [f, t] = typeof m === 'string' ? [sqi(m), sqi(m.slice(2))] : [m.f, m.t], [a, b] = xy(f), [x, y] = xy(t), l = Math.hypot(x - a, y - b), u = (x - a) / l, w = (y - b) / l, e = x - u * .45, g = y - w * .45; return `<g fill="${c}" stroke="${c}" opacity=".88"><path d="M${a + u * .3} ${b + w * .3}L${e} ${g}" stroke-width=".17"/><path stroke="none" d="M${x - u * .08} ${y - w * .08}L${e - w * .28} ${g + u * .28}L${e + w * .28} ${g - u * .28}z"/></g>` }).join(''); mark();
  };
  const mark = () => { $(':scope>.ib', B)?.remove(); const [q, k] = O.mark || []; if (!k || !on()) return; const [x, y] = xy(q); B.insertAdjacentHTML('beforeend', badge(k)); const e = $(':scope>.ib', B); e.style.left = Math.min(95, (x + .42) * 12.5) + '%'; e.style.top = Math.max(5, (y - .42) * 12.5) + '%' };
  const sqi = n => (8 - n[1]) * 16 + n.charCodeAt(0) - 97;
  const idx = e => { const r = B.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * 8), y = Math.floor((e.clientY - r.top) / r.height * 8); return x < 0 || y < 0 || x > 7 || y > 7 ? -1 : at(y * 8 + x) };
  const tap = q => { if (q < 0 || O.lock) return; if (go(q)) return; sel = own(q) && sel !== q ? q : -1; draw() };
  B.onpointerdown = e => { if (pro) { pro.remove(); pro = null; return } down = idx(e); if (own(down) && sel !== down) { tap(down); down = -2 - down } };
  B.onpointerup = e => { const q = idx(e); if (down < -1) { if (q !== -2 - down && q >= 0) go(q) || draw() } else if (q === down) tap(q); down = -1 };
  B.onclick = e => { if (e.detail === 0) { const i = sqs.indexOf(e.target.closest('button')); if (i >= 0) tap(at(i)) } };
  return { set(s, x = {}) { S = s; O = x; sel = -1; pro?.remove(); pro = null; draw() }, mark(m) { O.mark = m; mark() }, el: B };
}

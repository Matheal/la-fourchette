import { legal, check, nm, uci } from '../core/rules.js'; import { pc, $, sound, GRN, RED } from './common.js'; import { badge, on } from './marks.js';
const NAME = ['', 'pion', 'cavalier', 'fou', 'tour', 'dame', 'roi'];
/** Échiquier : clic-clic, glisser ou clavier. o.move(m) reçoit un coup légal. set(état, {me, flip, last, lock, arr:[[uci|coup, couleur]], mark:[case, qualité]}) */
export function Board(el, o = {}) {
  el.innerHTML = '<div class="frame"><div class="bd"></div></div>'; const B = $('.bd', el); let sel = -1, down = -1, S, O = {}, pro = null, drag = null, slid = false, rd = -1, usr = [], pm = null, ps = -1; const sqs = [];
  for (let i = 0; i < 64; i++) { const b = document.createElement('button'); b.type = 'button'; B.append(b); sqs.push(b) }
  B.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 8 8" aria-hidden="true"></svg>'); const A = $(':scope>svg', B);
  const at = i => O.flip ? (7 - (i >> 3)) * 16 + 7 - (i & 7) : (i >> 3) * 16 + (i & 7), xy = q => O.flip ? [7.5 - (q & 7), 7.5 - (q >> 4)] : [(q & 7) + .5, (q >> 4) + .5];
  const own = q => S.b[q] * S.t > 0 && (!O.me || S.t === O.me) && !O.lock;
  // Roquer en cliquant sur sa tour : rend la case d'arrivée du roi
  const rook = q => { if (sel >= 0 && S.r && legal(S).some(m => m.o && m.f === sel && m.t === q)) return q; if (sel < 0 || Math.abs(S.b[sel]) !== 6 || S.b[q] !== 4 * S.t || q >> 4 !== sel >> 4) return; const t = sel + (q > sel ? 2 : -2); return legal(S).some(m => m.f === sel && m.t === t) ? t : undefined };
  const send = m => { sel = -1; sound(m.x ? 'take' : 'move'); o.move?.(m) };
  const go = q => { if (sel < 0) return false; const ms = legal(S).filter(m => m.f === sel && m.t === (rook(q) ?? q)); if (!ms.length) return false; if (ms.length > 1) promo(ms); else send(ms[0]); return true };
  const promo = ms => { pro?.remove(); pro = document.createElement('div'); pro.className = 'promo'; for (const m of ms) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = pc(m.p * S.t); b.setAttribute('aria-label', 'Promouvoir en ' + NAME[m.p]); b.onclick = e => { e.stopPropagation(); pro.remove(); pro = null; send(m) }; pro.append(b) } pro.onpointerdown = pro.onpointerup = e => e.stopPropagation(); B.append(pro); pro.firstChild.focus() };
  const draw = () => {
    const ms = sel >= 0 ? legal(S).filter(m => m.f === sel) : [], kc = check(S) ? S.b.indexOf(6 * S.t) : -1, L = O.last;
    sqs.forEach((b, i) => {
      const q = at(i), p = S.b[q], m = ms.find(m => m.t === q);
      b.className = [((q >> 4) + q & 1) ? 'd' : '', L && (q === L.f || q === L.t) ? 'l' : '', q === sel ? 's' : '', q === kc ? 'c' : '', m ? 'm' : '', m?.x ? 'x' : '', q === ps || pm && (q === pm.f || q === pm.t) ? 'pm' : ''].filter(Boolean).join(' '); b.style.setProperty('--a_', 86 + q * 7 % 9 + 'deg');
      b.setAttribute('aria-label', nm(q) + (p ? ` ${NAME[Math.abs(p)]} ${p > 0 ? 'blanc' : 'noir'}` : ''));
      b.innerHTML = (i % 8 ? '' : `<em>${nm(q)[1]}</em>`) + (i > 55 ? `<em class="f">${nm(q)[0]}</em>` : '') + (p ? pc(p) : '') + (m ? '<i></i>' : '');
    });
    lay(); mark();
  };
  const lay = () => {
    A.innerHTML = [...(O.arr || []), ...usr].filter(a => a[0]).map(([m, c]) => { const [f, t] = typeof m === 'string' ? [sqi(m), sqi(m.slice(2))] : [m.f, m.t], [a, b] = xy(f), [x, y] = xy(t); if (f === t) return `<circle cx="${a}" cy="${b}" r=".44" fill="none" stroke="${c}" stroke-width=".09"/>`; const l = Math.hypot(x - a, y - b), u = (x - a) / l, w = (y - b) / l, e = x - u * .45, g = y - w * .45; return `<g fill="${c}" stroke="${c}" opacity=".88"><path d="M${a + u * .3} ${b + w * .3}L${e} ${g}" stroke-width=".17"/><path stroke="none" d="M${x - u * .08} ${y - w * .08}L${e - w * .28} ${g + u * .28}L${e + w * .28} ${g - u * .28}z"/></g>` }).join('');
  };
  const mark = () => { $(':scope>.ib', B)?.remove(); const [q, k] = O.mark || []; if (!k || !on()) return; const [x, y] = xy(q); B.insertAdjacentHTML('beforeend', badge(k)); const e = $(':scope>.ib', B); e.style.left = Math.min(95, (x + .42) * 12.5) + '%'; e.style.top = Math.max(5, (y - .42) * 12.5) + '%' };
  const sqi = n => (8 - n[1]) * 16 + n.charCodeAt(0) - 97;
  const idx = e => { const r = B.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * 8), y = Math.floor((e.clientY - r.top) / r.height * 8); return x < 0 || y < 0 || x > 7 || y > 7 ? -1 : at(y * 8 + x) };
  const tap = q => { if (q < 0 || O.lock) return; if (go(q)) return; sel = own(q) && sel !== q ? q : -1; draw() };
  const drop = () => { if (drag?.el) { drag.el.style.transform = drag.el.style.zIndex = ''; B.classList.remove('dr') } drag = null };
  B.onpointerdown = e => {
    if (pro) { pro.remove(); pro = null; return } const q = idx(e);
    if (e.button === 2) { drop(); rd = q; return } if (e.button) return; if (usr.length) { usr = []; lay() }
    down = q; if (O.pre) { const mine = q >= 0 && S.b[q] * O.me > 0; if (ps >= 0 && q >= 0 && !mine) { pm = { f: ps, t: q }; ps = -1 } else { pm = null; ps = mine && q !== ps ? q : -1 } draw(); return } if (q < 0 || !own(q) || rook(q) !== undefined) return;
    const was = sel === q; if (!was) { sel = q; draw() } const n = sqs.findIndex((_, i) => at(i) === q);
    drag = { q, was, el: $('svg', sqs[n]), x: e.clientX, y: e.clientY, on: false }; try { B.setPointerCapture(e.pointerId) } catch { }
  };
  B.onpointermove = e => { if (!drag?.el) return; const x = e.clientX - drag.x, y = e.clientY - drag.y; if (!drag.on && Math.hypot(x, y) < 5) return; drag.on = true; B.classList.add('dr'); drag.el.style.zIndex = 7; drag.el.style.transform = `translate(${x}px,${y}px) scale(1.12)` };
  B.onpointerup = e => {
    const q = idx(e); if (e.button === 2) { if (rd >= 0 && q >= 0) { const k = usr.findIndex(a => a[0].f === rd && a[0].t === q); if (k < 0) usr.push([{ f: rd, t: q }, e.shiftKey ? GRN : e.altKey ? RED : '#c96a00']); else usr.splice(k, 1); lay() } rd = -1; return }
    if (O.pre) { if (ps >= 0 && q >= 0 && q !== ps && q !== down) { pm = { f: ps, t: q }; ps = -1; draw() } down = -1; return } const d = drag; drop(); if (!d) { if (q === down) tap(q); down = -1; return } down = -1;
    if (q === d.q) { if (d.was && !d.on) { sel = -1; draw() } } else if (q >= 0) { slid = d.on; if (!go(q)) slid = false }
  };
  B.onpointercancel = drop; B.oncontextmenu = e => e.preventDefault();
  /** Fait glisser la pièce qui vient de bouger, sauf si c'est la main du joueur qui l'a posée */
  const slide = (p, s, m) => {
    const hand = slid; slid = false; if (hand || !p || !m || !p.b[m.f] || s.b[m.f] || !s.b[m.t] || p.b[m.t] === s.b[m.t] || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const mv = (f, t) => { const e = $('svg', sqs[sqs.findIndex((_, i) => at(i) === t)]), [a, b] = xy(f), [x, y] = xy(t), w = B.clientWidth / 8; e?.animate([{ transform: `translate(${(a - x) * w}px,${(b - y) * w}px)`, zIndex: 2 }, { transform: 'none', zIndex: 2 }], { duration: 220, easing: 'ease-out' }) };
    mv(m.f, m.t); if (!m.o && Math.abs(s.b[m.t]) === 6 && Math.abs(m.t - m.f) === 2) mv(m.t > m.f ? m.f + 3 : m.f - 4, (m.f + m.t) / 2);
  };
  B.onclick = e => { if (e.detail === 0) { const i = sqs.indexOf(e.target.closest('button')); if (i >= 0) tap(at(i)) } };
  return { set(s, x = {}) { const p = S; if (s !== p) usr = []; S = s; O = x; sel = -1; if (!x.pre) { pm = null; ps = -1 } drop(); pro?.remove(); pro = null; draw(); slide(p, s, x.last) }, mark(m) { O.mark = m; mark() },
    /** Coup préparé s'il est devenu légal, et l'oublie */
    pre(s) { const p = pm; pm = null; ps = -1; return p && legal(s).find(m => m.f === p.f && m.t === p.t && (!m.p || m.p === 5)) }, send, el: B };
}

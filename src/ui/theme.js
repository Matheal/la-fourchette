import { S, save } from '../core/store.js'; import { teintes } from './common.js'; import { STYLES, vars, fontUrl } from '../data/styles.js';
const mq = matchMedia('(prefers-color-scheme:dark)');
const soir = () => { const h = new Date().getHours(); return h >= 19 || h < 7 };
export const dark = () => S.set.nuit ? soir() : S.set.theme ? S.set.theme === 'dark' : mq.matches;
export const current = () => STYLES.find(s => s.id === S.set.style) || STYLES[0];
export function loadFont(st) { const id = 'font-' + st.id; if (document.getElementById(id)) return; const l = document.createElement('link'); l.id = id; l.rel = 'stylesheet'; l.href = fontUrl(st); document.head.append(l) }
export function applyStyle(id, mode) {
  if (id) S.set.style = id; if (mode !== undefined) S.set.theme = mode; if (id || mode !== undefined) save(); const st = current(), d = dark(), v = { ...vars(st, d) }, R = document.documentElement; loadFont(st);
  if (S.set.bc) { v['--L'] = S.set.bc[0]; v['--D'] = S.set.bc[1] } if (S.set.dal) { v['--go'] = d ? '#6db3ff' : '#0b5cad'; v['--red'] = d ? '#ff9d4d' : '#b04300' } teintes(S.set.dal); R.toggleAttribute('data-dal', !!S.set.dal); R.toggleAttribute('data-gros', !!S.set.gros);
  for (const k in v) R.style.setProperty(k, v[k]); R.style.colorScheme = d ? 'dark' : 'light'; R.dataset.style = st.id; R.dataset.mode = d ? 'dark' : 'light'; document.querySelector('meta[name=theme-color]')?.setAttribute('content', v['--nav']);
}
mq.addEventListener('change', () => { if (!S.set.theme) applyStyle() });
setInterval(() => { if (S.set.nuit && (document.documentElement.dataset.mode === 'dark') !== dark()) applyStyle() }, 6e4);

// Un style = police + formes + deux palettes. Ordre des couleurs dans KEYS. Lancer npm test après un changement (contrastes).
export const KEYS = ['bg', 'card', 'ink', 'mut', 'line', 'a', 'ai', 'a2', 'a2i', 'nav', 'navi', 'k', 'ki', 'L', 'D', 'wf', 'ws', 'xf', 'xs', 'red', 'go', 'hl'];
const s = (id, n, d, font, f, h, form, light, dark) => ({ id, n, d, font, form: { f, h, ...form }, light: light.split(' '), dark: dark.split(' ') });
export const STYLES = [
  s('tournoi', 'Tournoi', 'Net, bleu franc, l\'échiquier en vedette', 'Archivo:wght@400;500;700;800', 'Archivo,Arial,sans-serif', 'Archivo,Arial,sans-serif', { r: '4px', hw: 800, ls: '-.035em', hz: 1.15 },
    '#ffffff #f0f3fb #0c0f14 #535b69 #d3d9e8 #1746ff #ffffff #0c0f14 #ffffff #ffffff #0c0f14 #1746ff #ffffff #e6ecff #6b88ff #ffffff #0c0f14 #0c0f14 #0c0f14 #c4162a #1746ff #ffdb4de0',
    '#0b0e14 #161b26 #f3f6ff #a3adc2 #2c3445 #4d74ff #05070c #f3f6ff #0b0e14 #0b0e14 #f3f6ff #1c3fd1 #ffffff #dbe3ff #4f70f0 #ffffff #0c0f14 #0c0f14 #0c0f14 #ff8b8b #8ba4ff #ffdb4de0'),
  s('arcade', 'Arcade', 'Gros boutons, couleurs vives, zéro sérieux', 'Nunito:wght@500;700;900', 'Nunito,Verdana,sans-serif', 'Nunito,Verdana,sans-serif', { r: '16px', hw: 900, ls: '-.02em', hz: 1.05, push: '4px' },
    '#ffd23f #ffffff #23202b #5c5668 #e8dcb4 #c92a3d #ffffff #23202b #ffd23f #23202b #ffffff #0b6f8c #ffffff #e9fbff #28b4d8 #ffffff #23202b #23202b #23202b #b81f33 #0b6f8c #ff9f1cc0',
    '#1e1a2b #2d2740 #fff8e1 #c5bdd6 #4a4263 #ff7a86 #23101a #ffd23f #23202b #15121f #fff8e1 #0b6f8c #ffffff #e9fbff #28b4d8 #ffffff #23202b #23202b #23202b #ff97a0 #5fd6f5 #ff9f1cc0'),
  s('studio', 'Studio', 'Fin, graphite, un accent glacé', 'Sora:wght@400;500;600', 'Sora,Helvetica,sans-serif', 'Sora,Helvetica,sans-serif', { r: '8px', hw: 600, ls: '-.03em', hz: .92, bw: '1px' },
    '#eceef1 #fafbfc #15181d #565d68 #d0d4da #15181d #ffffff #b9e8fb #0b1a22 #fafbfc #15181d #23282f #eef3f7 #dfe3e8 #8b98a8 #ffffff #1b1f26 #15181d #0a0c0f #b3262f #176a8a #7fd6f7a0',
    '#101216 #1a1d23 #e8ebf0 #9aa3b0 #2e333c #a9e5ff #0b1a22 #a9e5ff #0b1a22 #16191e #e8ebf0 #20262e #e8f6fd #a3aebb #566171 #ffffff #1b1f26 #101317 #000000 #ff9292 #a9e5ff #a9e5ff80'),
  s('affiche', 'Affiche', 'Rouge, noir, lettres géantes', 'Anton&family=Work+Sans:wght@400;500;700', '"Work Sans",Arial,sans-serif', 'Anton,Impact,sans-serif', { r: '0px', hw: 400, ls: '0', hz: 1.4, tt: 'uppercase' },
    '#f4efe8 #ffffff #111111 #5a5450 #d5ccc2 #c81d14 #ffffff #111111 #ffffff #c81d14 #ffffff #111111 #ffffff #fffaf3 #c9483f #ffffff #111111 #111111 #111111 #b3150c #111111 #ffc400a0',
    '#c1180f #111111 #ffffff #d8cbc6 #44302d #ffffff #111111 #ffffff #111111 #111111 #ffffff #111111 #ffffff #fffaf3 #6b5f59 #ffffff #111111 #111111 #000000 #ffa79f #ffffff #ffc400a0'),
  s('club', 'Club bois', 'Le salon d\'origine, noyer et tapis vert', 'Alegreya:wght@700;800&family=Alegreya+Sans:wght@400;500;700', '"Alegreya Sans",Avenir,sans-serif', 'Alegreya,Georgia,serif', { r: '9px', hw: 800, ls: '0', hz: 1, fr: '#4a2415', fp: 'clamp(8px,1.4vw,16px)' },
    '#dfbf8e #f8ead0 #2a150c #6b4527 #c69f69 #17513e #ffffff #e0a93f #2a150c #3b1d11 #f6e2bf #17513e #f7ecd6 #ecd0a0 #9c6239 #fdf3dc #3a1b10 #2c1710 #0d0503 #a3231b #17513e #e0a93f90',
    '#1d100a #302017 #f6e7cd #cfae88 #543a29 #1c5c47 #ffffff #e0a93f #2a150c #3b1d11 #f6e2bf #1c5c47 #f7ecd6 #ecd0a0 #9c6239 #fdf3dc #3a1b10 #2c1710 #0d0503 #ff8f7d #7fcfae #e0a93f90'),
  s('gazette', 'Gazette', 'Le journal du matin et sa rubrique échecs', 'Playfair+Display:wght@800;900&family=Libre+Franklin:wght@400;500;700', '"Libre Franklin",Arial,sans-serif', '"Playfair Display",Georgia,serif', { r: '0px', hw: 900, ls: '-.02em', hz: 1.15, bw: '1px' },
    '#e9e9e4 #f6f6f2 #161616 #55554f #a9a9a2 #161616 #ffffff #ffe14d #161616 #e9e9e4 #161616 #ffe14d #161616 #ffffff #b4b4ad #ffffff #161616 #161616 #000000 #ad1f1f #161616 #ffe14dc0',
    '#141414 #1f1f1e #f1f1ec #aeaea6 #4b4b47 #f1f1ec #141414 #ffe14d #161616 #141414 #f1f1ec #ffe14d #161616 #e5e5df #85857e #ffffff #161616 #161616 #000000 #ff9b8f #f1f1ec #ffe14d90'),
  s('pixel', 'Pixel', 'Console portable de 1989', 'Pixelify+Sans:wght@400;600;700', '"Pixelify Sans","Courier New",monospace', '"Pixelify Sans","Courier New",monospace', { r: '0px', hw: 700, ls: '0', hz: 1, bw: '3px', push: '4px' },
    '#c4cfa1 #dbe3bf #1c2a12 #435331 #8b9a63 #2d4a1e #e8f0cc #8b1e4f #ffffff #a9a9ad #1c1c22 #2d4a1e #e8f0cc #dbe6b0 #86a04a #f4fadb #1c2a12 #1c2a12 #0c1407 #8b1e4f #2d4a1e #f2c14ec0',
    '#12180d #1e2716 #d4e2a6 #9db06f #42532c #a9c25a #12180d #ff8fb8 #2a0716 #0b0f08 #d4e2a6 #2d4a1e #e8f0cc #c3d38a #6d8a38 #f4fadb #1c2a12 #12180d #000000 #ff9ec0 #a9c25a #f2c14ea0'),
  s('ecole', 'École', 'Cahier à carreaux le jour, tableau noir le soir', 'Patrick+Hand&family=Schoolbell', '"Patrick Hand","Comic Sans MS",cursive', '"Patrick Hand","Comic Sans MS",cursive', { r: '6px', hw: 400, ls: '0', hz: 1.15, bw: '2px', fz: '18px' },
    '#fdfdfb #f1f5fd #1d2f6f #4c5a8c #b7c6ea #1d2f6f #ffffff #c8102e #ffffff #f1f5fd #1d2f6f #fff3a8 #1d2f6f #ffffff #a9c0f0 #ffffff #1d2f6f #1d2f6f #0f1a44 #c8102e #1d2f6f #ffe45cc0',
    '#1f3a34 #294841 #f4f7f2 #b9cdc4 #4b6b62 #f7e08a #1f2f2a #ffb3a7 #3a1510 #192f2a #f4f7f2 #15302a #f4f7f2 #dfe9e1 #6e9488 #ffffff #1f3a34 #14231f #0a1210 #ffb3a7 #f7e08a #f7e08a90'),
  s('sakura', 'Sakura', 'Rose poudré, prune, tout en douceur', 'Zen+Maru+Gothic:wght@500;700;900', '"Zen Maru Gothic",Verdana,sans-serif', '"Zen Maru Gothic",Verdana,sans-serif', { r: '20px', hw: 900, ls: '-.02em', hz: 1 },
    '#ffe1e8 #fff6f8 #43162e #81516a #f2bccb #a81e58 #ffffff #43162e #ffe1e8 #fff6f8 #43162e #43162e #ffe9ef #fff4f6 #ee95b0 #ffffff #6b2447 #43162e #2a0b1c #b01238 #a81e58 #ffd36ab0',
    '#2a0f1e #3c1a2d #ffe9ef #d9a9bd #633450 #ff9dbd #2a0f1e #ffd9e4 #43162e #210b17 #ffe9ef #a81e58 #ffffff #fbdde6 #c96a8b #ffffff #6b2447 #2f0f20 #14050d #ff9db0 #ff9dbd #ffd36aa0'),
  s('arene', 'Arène', 'Compétition nocturne, cyan et magenta', 'Chakra+Petch:wght@400;500;700', '"Chakra Petch",Arial,sans-serif', '"Chakra Petch",Arial,sans-serif', { r: '3px', hw: 700, ls: '-.01em', hz: 1.05, bw: '1px', tt: 'uppercase' },
    '#e3f4f6 #ffffff #0b1c2c #456070 #a8ccd4 #b8006e #ffffff #0b1c2c #5ff2f7 #0b1c2c #e3f4f6 #0b1c2c #e3f4f6 #ffffff #55bcc9 #ffffff #0b1c2c #0b1c2c #000000 #b8003e #00707c #ff4fb890',
    '#07060d #14121f #eafcff #98a9ba #2f3550 #ff4fb8 #14000c #2ee6ee #04191b #0d0b16 #eafcff #241031 #ffe6f6 #a7e9ee #2a7f93 #ffffff #0a0912 #0d0b16 #ff4fb8 #ff8aa8 #2ee6ee #ff4fb870'),
];
export const vars = (st, dark) => { const o = {}; KEYS.forEach((k, i) => o['--' + k] = st[dark ? 'dark' : 'light'][i]); const f = st.form; return Object.assign(o, { '--f': f.f, '--h': f.h, '--r': f.r, '--hw': f.hw, '--ls': f.ls, '--hz': f.hz, '--tt': f.tt || 'none', '--bw': f.bw || '0px', '--push': f.push || '0px', '--fr': f.fr || 'transparent', '--fp': f.fp || '0px', '--fz': f.fz || '16.5px' }) };
export const fontUrl = st => `https://fonts.googleapis.com/css2?family=${st.font}&display=swap`;

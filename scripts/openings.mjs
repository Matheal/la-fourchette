// Catalogue des noms d'ouvertures (lichess-org/chess-openings, CC0) : position -> [ECO, nom]
import { writeFileSync } from 'fs'; import { parsePGN, states, key } from '../src/core/rules.js';
const o = {}; for (const l of 'abcde') { const t = await (await fetch(`https://raw.githubusercontent.com/lichess-org/chess-openings/master/${l}.tsv`)).text(); for (const r of t.trim().split('\n').slice(1)) { const [e, n, p] = r.split('\t'), g = parsePGN(p); if (g.bad) { console.log('KO', n, g.bad); continue } o[key(states(g.ms).at(-1))] = [e, n] } }
writeFileSync('public/data/openings.json', JSON.stringify(o)); console.log(Object.keys(o).length);

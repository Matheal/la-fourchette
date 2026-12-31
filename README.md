# La Fourchette

Club d'échecs personnel : coach qui explique chaque erreur, puzzles adaptés, répertoire, finales, cours, import Chess.com et analyse gratuite. 100 % dans le navigateur, sans serveur.

```bash
npm install
npm run dev      # http://localhost:5199
npm test         # règles, coach, puzzles
npm run build    # site statique dans dist/
node scripts/check-content.mjs   # Stockfish relit ouvertures, finales et cours
```

- `src/core` : règles, moteur, coach (`judge.js`), progression, séance du jour, import
- `src/views` : écrans ; `src/ui` : échiquier, coach, sons
- `src/data` : ouvertures, finales, cours. Après un ajout, relancer `check-content.mjs`
- `scripts/puzzles.mjs`, `scripts/openings.mjs` : régénèrent `public/data`

Profil dans localStorage, parties dans IndexedDB, export et import dans Réglages.

Licence GPL-3.0-or-later (Stockfish.js est sous GPL 3). Puzzles et noms d'ouvertures : Lichess, CC0.

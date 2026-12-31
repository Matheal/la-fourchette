export const EG = [
  { id: 'dame', n: 'Mat avec la dame', l: 1, f: '4k3/8/8/8/8/8/8/3QK3 w - - 0 1', me: 1, g: 'win', t: 'Enferme-le avec la dame, puis amène ton roi. Laisse-lui toujours une case, sinon c\'est pat.' },
  { id: 'tour', n: 'Mat avec la tour', l: 1, f: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1', me: 1, g: 'win', t: 'La tour coupe une rangée, ton roi pousse l\'autre vers le bord.' },
  { id: 'opposition', n: 'Le roi devant le pion', l: 1, f: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', me: 1, g: 'win', t: 'Ton roi passe devant le pion, sur le côté. Le pion suit.' },
  { id: 'carre', n: 'La règle du carré', l: 1, f: 'k7/8/8/8/6P1/8/8/K7 w - - 0 1', me: 1, g: 'win', t: 'Son roi n\'est pas dans le carré du pion. Cours !' },
  { id: 'nulle-pion', n: 'Tenir contre un pion', l: 2, f: '4k3/8/8/8/4P3/4K3/8/8 b - - 0 1', me: -1, g: 'draw', t: 'Place-toi devant le pion, et recule toujours tout droit.' },
  { id: 'percee', n: 'La percée', l: 2, f: '8/ppp5/8/PPP5/8/7k/8/7K w - - 0 1', me: 1, g: 'win', t: 'Trois pions contre trois. Sacrifie-en deux, le dernier passera. Commence par celui du milieu.' },
  { id: 'eloigne', n: 'Le pion passé éloigné', l: 2, f: '8/5pk1/6p1/P7/8/6P1/5PK1/8 w - - 0 1', me: 1, g: 'win', t: 'Ton pion a attire son roi loin. Pendant ce temps, le tien mange le reste.' },
  { id: 'fous', n: 'Mat avec deux fous', l: 2, f: '4k3/8/8/8/8/8/8/2B1KB2 w - - 0 1', me: 1, g: 'win', t: 'Les deux fous côte à côte font un mur. Pousse-le vers un coin avec ton roi.' },
  { id: 'dame-pion', n: 'Dame contre pion en 7e', l: 3, f: '8/8/8/3Q4/8/8/2kp4/7K w - - 0 1', me: 1, g: 'win', t: 'Donne échec jusqu\'à forcer son roi devant son pion. Là, ton roi gagne un pas. Recommence.' },
  { id: 'lucena', n: 'Le pont de Lucena', l: 3, f: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1', me: 1, g: 'win', t: 'Échec sur la colonne d, puis tour en 4e rangée. Quand les échecs pleuvent, elle fait parapluie.' },
  { id: 'philidor', n: 'La défense de Philidor', l: 3, f: '3k4/R7/8/3KP3/8/8/8/1r6 b - - 0 1', me: -1, g: 'draw', t: 'Ta tour garde la 6e rangée. Dès que le pion y avance, file tout en bas et donne des échecs par derrière.' },
  { id: 'mauvais-fou', n: 'Le fou de la mauvaise couleur', l: 3, f: '7k/8/6K1/7P/8/3B4/8/8 b - - 0 1', me: -1, g: 'draw', t: 'Le coin h8 n\'est pas de la couleur de son fou. Reste dans le coin, il ne peut rien faire.' },
];

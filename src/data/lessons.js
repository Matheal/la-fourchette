// p : ligne depuis le départ, ou f : position. q : coups acceptés, ok : réponse du coach, arr : flèches.
// ex : exercices tirés de la base de puzzles (thème, cotes, nombre, p : types de pièce du premier coup). l : niveau.
const FR = 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3';
export const NV = [[1, 'Ne plus rien donner', '800 à 1000'], [2, 'Voir plus loin', '1000 à 1300'], [3, 'Jouer avec un plan', '1300 à 1600'], [4, 'Viser 2000', '1600 à 2000']];
export const LS = [
  // Niveau 1
  { l: 1, id: 'question', n: 'La question qui sauve', d: 'Arrêter les gaffes', s: [
    { p: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4', t: 'Un pion gratuit ?', x: 'Tu attaques d4 deux fois, il n\'est défendu qu\'une fois. Avant de prendre, une question : quel échec, quelle prise mon adversaire aura-t-il après ?', arr: ['c6d4'] },
    { p: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 Nxd4 Qxd4', t: 'La réponse', x: 'À toi, avec les Blancs. Trouve l\'échec qui punit la gourmandise.', q: ['d3b5'], ok: 'Échec, et ta dame blanche regarde la sienne. C\'est fini. Une seule question aurait tout évité.' },
    { p: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4', t: 'Rejoue-la bien', x: 'De retour avec les Noirs. Enlève l\'échec en b5, et là, d4 sera vraiment menacé.', q: ['c8d7'], ok: 'Voilà. Échecs, prises, menaces : cherche-les pour toi et pour lui, à chaque coup.' }], ex: { th: 'hangingPiece', r: [400, 900], n: 4 } },
  { l: 1, id: 'compter', n: 'Compter avant de prendre', d: 'Arrêter les gaffes', s: [
    { f: '3r2k1/pp2nppp/8/3p4/8/2N2B2/PPP2PPP/3R2K1 w - - 0 1', t: 'Trois contre deux', x: 'Sur d5, tu as trois attaquants : cavalier, fou et tour. Lui a deux défenseurs. Plus d\'attaquants que de défenseurs, et tu commences par une pièce pas trop chère : c\'est bon. Prends.', q: ['c3d5', 'f3d5'], ok: 'Compte les attaquants, compte les défenseurs, puis regarde la valeur de ce que tu donnes en premier.' },
    { f: '3r2k1/pp3ppp/2p5/3p4/8/2N2B2/PPP2PPP/3R2K1 w - - 0 1', t: 'Le prix compte aussi', x: 'Ici d5 est gardé par un pion. Si ton cavalier prend, le pion reprend : tu donnes 3 points pour commencer. Toujours demander qui reprend, et avec quoi.', arr: ['c6d5', 'c3d5'] }], ex: { th: 'hangingPiece', r: [600, 1000], n: 4 } },
  { l: 1, id: 'sauver', n: 'Ta pièce est attaquée, et alors ?', d: 'Arrêter les gaffes', s: [
    { p: 'e4 e5 Nf3', t: 'Défendre', x: 'Il attaque ton pion e5. Plutôt que de le bouger, protège-le en sortant une pièce.', q: ['b8c6'], ok: 'Défendre et se développer dans le même coup, c\'est tout bénéfice.' },
    { p: 'e4 e5 Nf3 d6 Bb5', t: 'Bloquer', x: 'Échec. Tu peux fuir ou bloquer. Bloque avec le pion qui attaque son fou en même temps.', q: ['c7c6'], ok: 'Son fou doit reculer, tu as gagné un coup.' },
    { p: 'e4 e5 Nf3 Nf6', t: 'Contre-attaquer', x: 'Dernière option : ignorer la menace et en créer une aussi forte. Ici les Noirs laissent e5 et visent e4. Ça marche si ta menace vaut au moins la sienne.', arr: ['f6e4'] }], ex: { th: 'defensiveMove', r: [400, 1100], n: 4 } },
  { l: 1, id: 'fourchette-cavalier', n: 'La fourchette du cavalier', d: 'Tactique', s: [
    { f: 'r3k3/pp3ppp/8/3N4/8/8/PPP2PPP/4K3 w q - 0 1', t: 'Roi et tour', x: 'Ton cavalier peut attaquer deux pièces d\'un coup. Trouve la case qui fait échec et vise la tour.', q: ['d5c7'], ok: 'Il doit bouger son roi, tu prends la tour. La case c7 est célèbre pour ça.' },
    { f: 'r1q3k1/pp3ppp/8/3N4/8/8/PPP2PPP/3R2K1 w - - 0 1', t: 'Roi et dame', x: 'Même idée, plus gros butin. Roi et dame sont sur la même couleur de case : c\'est l\'indice.', q: ['d5e7'], ok: 'Deux pièces sur la même couleur ? Cherche toujours la case du cavalier.' }], ex: { th: 'fork', r: [400, 1000], n: 5, p: [2] } },
  { l: 1, id: 'fourchette-autres', n: 'Fourchettes de pion et de dame', d: 'Tactique', s: [
    { f: 'rnbqk2r/ppp2ppp/3b1n2/8/3PP3/2N2N2/PPP1B1PP/R1BQ1RK1 w kq - 0 1', t: 'Le petit pion', x: 'Un pion qui avance peut attaquer deux pièces. Trouve la poussée.', q: ['e4e5'], ok: 'Le fou et le cavalier sont attaqués par un simple pion. L\'un des deux va tomber.' },
    { f: 'rnbqkb1r/ppp2ppp/3p4/4p3/4n3/2P2N2/PP1P1PPP/RNBQKB1R w KQkq - 0 1', t: 'L\'échec qui ramasse', x: 'Son cavalier e4 n\'est défendu par personne. Trouve l\'échec de dame qui le vise aussi.', q: ['d1a4'], ok: 'Échec d\'abord, cavalier ensuite. Une pièce sans défenseur est une cible pour ta dame.' }], ex: { th: 'fork', r: [400, 1000], n: 5, p: [1, 5] } },
  { l: 1, id: 'clouage', n: 'Le clouage', d: 'Tactique', s: [
    { f: '4k3/pp3ppp/8/4q3/8/8/PP3PPP/3R1RK1 w - - 0 1', t: 'Elle ne peut plus bouger', x: 'Une pièce clouée ne peut pas partir, parce que le roi est derrière. Cloue sa dame.', q: ['f1e1', 'd1e1'], ok: 'Sa dame est perdue contre une tour.' },
    { f: '4k2r/ppp2ppp/3p4/4n3/8/8/PPP2PPP/2B1R1K1 w - - 0 1', t: 'Attaque ce qui est cloué', x: 'Le cavalier e5 est cloué sur son roi. Ne te presse pas de le prendre : attaque-le avec moins cher que lui.', q: ['f2f4'], ok: 'Il ne peut pas fuir, et ton pion le mange au prochain coup.' }], ex: { th: 'pin', r: [400, 1100], n: 5 } },
  { l: 1, id: 'enfilade', n: 'L\'enfilade', d: 'Tactique', s: [
    { f: '3q4/5ppp/8/3k4/8/8/5PPP/R5K1 w - - 0 1', t: 'Le clouage à l\'envers', x: 'La grosse pièce est devant, l\'autre derrière. Donne l\'échec qui traverse.', q: ['a1d1'], ok: 'Le roi s\'écarte, la dame tombe.' },
    { f: '6r1/pp4pp/8/3k4/8/6P1/PP3P1P/3B2K1 w - - 0 1', t: 'En diagonale', x: 'Même chose avec le fou. Regarde ce qu\'il y a derrière son roi.', q: ['d1b3'], ok: 'Roi et pièce sur la même ligne : cherche l\'enfilade.' }], ex: { th: 'skewer', r: [400, 1100], n: 4 } },
  { l: 1, id: 'couloir', n: 'Le mat du couloir', d: 'Mats', s: [
    { f: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', t: 'Prisonnier de ses pions', x: 'Son roi est enfermé par ses propres pions. Termine.', q: ['d1d8'], ok: 'Le mat le plus fréquent entre débutants.' },
    { f: 'r5k1/5ppp/8/8/8/8/1R3PPP/6K1 w - - 0 1', t: 'À ton tour de faire attention', x: 'Il menace mat en a1. Ouvre une fenêtre à ton roi avec un pion.', q: ['h2h3', 'g2g3', 'h2h4', 'g2g4', 'f2f3', 'f2f4'], ok: 'Un petit coup de pion, et tu dors tranquille jusqu\'à la fin de la partie.' }], ex: { th: 'backRankMate', r: [400, 1000], n: 5 } },
  { l: 1, id: 'mats', n: 'Trois mats à reconnaître', d: 'Mats', s: [
    { f: '5rk1/5p1p/5PpQ/8/8/8/5PPP/6K1 w - - 0 1', t: 'Dame soutenue', x: 'Ton pion f6 protège la case g7. Conclus.', q: ['h6g7'], ok: 'Dame collée au roi et protégée : il ne peut rien faire.' },
    { f: '7k/R7/8/8/8/8/8/1R4K1 w - - 0 1', t: 'L\'escalier', x: 'Une tour garde la 7e rangée, l\'autre donne le coup de grâce.', q: ['b1b8'], ok: 'Deux tours, deux rangées. Très facile à refaire en partie.' },
    { p: 'e4 e5 Bc4 Nc6 Qh5 Nf6', t: 'Le mat du berger', x: 'Il a oublié de défendre f7. Punis-le.', q: ['h5f7'], ok: 'Connais-le surtout pour ne jamais le subir.' }], ex: { th: 'mateIn1', r: [400, 800], n: 6 } },
  { l: 1, id: 'dame-tot', n: 'Punir une dame trop pressée', d: 'Ouverture', s: [
    { p: 'e4 e5 Qh5', t: 'Il sort sa dame au 2e coup', x: 'Il attaque e5. Défends en développant une pièce.', q: ['b8c6'], ok: 'e5 est défendu et une pièce est sortie. Lui, il a une dame qui se promène.' },
    { p: 'e4 e5 Qh5 Nc6 Bc4', t: 'Attention, f7 !', x: 'Il menace mat en f7. Pare la menace en chassant la dame.', q: ['g7g6'], ok: 'Elle doit repartir. Tu gagnes un coup à chaque visite.' },
    { p: 'e4 e5 Qh5 Nc6 Bc4 g6 Qf3', t: 'Il insiste', x: 'Encore mat en f7. Pare en sortant ton cavalier.', q: ['g8f6'], ok: 'Trois pièces utiles pour toi, une dame perdue pour lui. Voilà la vraie punition.' }] },
  { l: 1, id: 'ouverture', n: 'Tes dix premiers coups', d: 'Ouverture', s: [
    { p: 'e4 e5', t: 'Sors tes pièces', x: 'Un pion au centre, puis les cavaliers et les fous. Sors un cavalier en attaquant e5.', q: ['g1f3'], ok: 'Développer avec une menace, c\'est gagner du temps.' },
    { p: 'e4 e5 Nf3 Nc6 Bc4 Bc5', t: 'Mets ton roi à l\'abri', x: 'Cavalier et fou sont sortis. Roque.', q: ['e1g1'], ok: 'Roi en sécurité, tour qui se réveille. Vise le roque avant le 10e coup.' },
    { p: 'e4 e5 Nf3 Nc6 Bc4 Nd4', t: 'Méfie-toi des cadeaux', x: 'Il te laisse e5. Si tu prends, sa dame sort en g5 et attaque ton cavalier et g2. Réponds simplement : échange.', q: ['f3d4'], ok: 'En ouverture, un pion gratuit est souvent un piège.' }], ex: { th: 'opening', r: [400, 900], n: 4 } },
  { l: 1, id: 'sans-pat', n: 'Mater sans faire pat', d: 'Conclure ses parties', s: [
    { f: '7k/8/5K2/8/8/8/6Q1/8 w - - 0 1', t: 'Conclus', x: 'Ton roi aide la dame. Trouve le mat.', q: ['g2g7'], ok: 'Le roi protège la dame, la dame prend toutes les cases.' },
    { f: 'k7/8/1K6/8/8/8/8/2Q5 w - - 0 1', t: 'Le piège du pat', x: 'Dame en c7, et il n\'a plus de coup sans être en échec : pat, partie nulle. Trouve le vrai mat.', q: ['c1c8'], ok: 'Avant chaque coup, demande-toi s\'il lui reste une case. Sinon, il faut que ce soit échec.' }] },
  // Niveau 2
  { l: 2, id: 'decouverte', n: 'L\'attaque à la découverte', d: 'Tactique', s: [
    { f: 'r2q1rk1/pp3ppp/8/8/8/3B4/PPP1QPPP/3R2K1 w - - 0 1', t: 'Ouvre la ligne', x: 'Ta tour regarde sa dame, mais ton fou est au milieu. Pars avec un échec.', q: ['d3h7'], ok: 'Il doit s\'occuper de l\'échec, et sa dame tombe.' }], ex: { th: 'discoveredAttack', r: [800, 1300], n: 5 } },
  { l: 2, id: 'double-echec', n: 'L\'échec double', d: 'Tactique', s: [
    { f: 'rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 1', t: 'Deux échecs d\'un coup', x: 'Face à un échec double, impossible de bloquer ou de prendre : le roi doit bouger. Donne celui qui ne laisse aucune issue.', q: ['d2g5'], ok: 'Roi en c7 : fou d8 mat. Roi en e8 : tour d8 mat.' },
    { f: 'rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 1', t: 'Le coup d\'avant', x: 'Maintenant, trouve comment on y arrive. Richard Réti l\'a joué en 1910.', q: ['d3d8'], ok: 'Une dame offerte pour attirer le roi, puis l\'échec double. Magnifique.' }], ex: { th: 'doubleCheck', r: [800, 1400], n: 4 } },
  { l: 2, id: 'deviation', n: 'La déviation', d: 'Tactique', s: [
    { f: '2r3k1/5ppp/8/2b5/8/8/5PPP/2QR2K1 w - - 0 1', t: 'Trop de travail', x: 'Sa tour défend le fou et garde le couloir. Elle ne peut pas faire les deux.', q: ['c1c5'], ok: 'Si elle reprend, tour d8 mat. Cherche les pièces qui ont deux métiers.' }], ex: { th: 'deflection', r: [800, 1350], n: 5 } },
  { l: 2, id: 'attraction', n: 'L\'attraction', d: 'Tactique', s: [
    { f: '5rk1/5pp1/6P1/8/8/8/PP6/1K1Q3R w - - 0 1', t: 'Viens par ici', x: 'Attire son roi dans le coin, ta dame arrivera avec échec.', q: ['h1h8'], ok: 'Il prend, dame h1 échec, puis dame h7 mat.' }], ex: { th: 'attraction', r: [800, 1350], n: 5 } },
  { l: 2, id: 'defenseur', n: 'Éliminer le défenseur', d: 'Tactique', s: [
    { f: 'r4rk1/pp3ppp/5n2/6B1/8/3Q4/PPB2PPP/6K1 w - - 0 1', t: 'Qui garde h7 ?', x: 'Ta dame et ton fou visent h7. Un seul défenseur t\'empêche de mater. Supprime-le.', q: ['g5f6'], ok: 'S\'il reprend, c\'est mat en h7. Quand une attaque bute sur un défenseur, attaque le défenseur.' }], ex: { th: 'capturingDefender', r: [700, 1400], n: 4 } },
  { l: 2, id: 'enfermee', n: 'Enfermer une pièce', d: 'Tactique', s: [
    { f: '6k1/pp3ppp/8/8/8/8/bPP2PPP/2K4R w - - 0 1', t: 'Le fou trop gourmand', x: 'Il a mangé en a2. Referme la porte.', q: ['b2b3'], ok: 'Ton roi vient le chercher en b2. Avant d\'aller manger loin, vérifie le chemin du retour.' }], ex: { th: 'trappedPiece', r: [700, 1400], n: 4 } },
  { l: 2, id: 'mat-en-2', n: 'Forcer un mat en 2', d: 'Mats', s: [
    { f: 'r2r2k1/5ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1', t: 'Commence par l\'échec', x: 'Chaque échec lui laisse très peu de réponses. Trouve la suite qui force tout.', q: ['d2d8'], ok: 'Il n\'a qu\'une reprise, et ta tour mate. Plus ses réponses sont forcées, plus c\'est facile à calculer.' }], ex: { th: 'mateIn2', r: [800, 1300], n: 6 } },
  { l: 2, id: 'etouffe', n: 'Le mat à l\'étouffée', d: 'Mats', s: [
    { f: '6rk/6pp/7N/8/8/8/5PPP/6K1 w - - 0 1', t: 'La dernière image', x: 'Son roi est emmuré par ses propres pièces. Seul un cavalier peut conclure.', q: ['h6f7'], ok: 'Retiens cette image.' },
    { f: '5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1', t: 'Comment on y arrive', x: 'Il reste une case libre à son roi, en g8. Force-le à la boucher lui-même.', q: ['c4g8'], ok: 'La tour doit prendre, et le cavalier mate en f7. Un grand classique.' }], ex: { th: 'smotheredMate', r: [400, 1700], n: 4 } },
  { l: 2, id: 'point-f7', n: 'La faiblesse de f7', d: 'Ouverture', s: [
    { p: 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6', t: 'Le mat de Légal', x: 'Ton cavalier f3 semble cloué sur ta dame. Et si tu le bougeais quand même ?', q: ['f3e5'], ok: 'S\'il prend ta dame : fou f7 échec, roi e7, cavalier d5 mat.' },
    { p: 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1', t: 'Il a pris la dame', x: 'Continue. Au début, f7 n\'est gardé que par le roi.', q: ['c4f7'], ok: 'Roi e7 forcé, et cavalier d5 mat.' }], ex: { th: 'attackingF2F7', r: [500, 1500], n: 4 } },
  { l: 2, id: 'simplifier', n: 'Quand échanger', d: 'Conclure ses parties', s: [
    { f: '3r2k1/5pp1/7p/8/8/2N5/5PPP/3R2K1 w - - 0 1', t: 'Tu as une pièce de plus', x: 'En avance, échange les pièces : il lui reste de moins en moins pour se battre. Fais-le.', q: ['d1d8'], ok: 'Cavalier contre rien. En avance, échange les pièces. En retard, échange les pions.' }] },
  { l: 2, id: 'opposition', n: 'L\'opposition', d: 'Finales', s: [
    { f: '8/4k3/8/8/4K3/8/4P3/8 w - - 0 1', t: 'Le duel des rois', x: 'Deux rois face à face avec une case entre eux : celui qui doit jouer cède le passage. Prends l\'opposition.', q: ['e4e5'], ok: 'C\'est à lui de bouger, il doit s\'écarter.' },
    { f: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', t: 'La règle d\'or', x: 'Roi en 6e rangée devant son pion : c\'est toujours gagné. Contourne.', q: ['e6d6', 'e6f6'], ok: 'Le pion passe derrière toi. Va jouer cette finale en entier dans l\'onglet Finales.' }], ex: { th: 'pawnEndgame', r: [500, 1300], n: 4 } },
  { l: 2, id: 'mauvais-fou', n: 'Le mauvais fou de la Française', d: 'Ta défense', s: [
    { f: FR, t: 'Ton pire ami, le fou c8', x: 'Tes pions e6 et d5 sont sur cases claires. Ton fou c8 aussi. Il est coincé derrière ses propres copains.', arr: ['c8e6'] },
    { f: FR, t: 'Attaque la base', x: 'Une chaîne de pions s\'attaque par le bas. Celle des Blancs repose sur d4. Joue le coup qui la frappe.', q: ['c7c5'], ok: 'Si d4 tombe, e5 devient un orphelin.' },
    { f: 'r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP2BPPP/RNBQK2R b KQkq - 3 6', t: 'Et le fou, alors ?', x: 'Il vient en d7, puis parfois en b5 pour s\'échanger contre le bon fou blanc. Joue le premier pas.', q: ['c8d7'], ok: 'Ton mauvais fou devient un problème pour les Blancs.' }] },
  { l: 2, id: 'colonne', n: 'Colonnes ouvertes et 7e rangée', d: 'Stratégie', s: [
    { f: 'r4rk1/pp3ppp/8/8/8/8/PP3PPP/R4RK1 w - - 0 1', t: 'Premier arrivé, premier servi', x: 'La colonne d est ouverte. Mets-y une tour avant lui.', q: ['a1d1', 'f1d1'], ok: 'Une tour sur une colonne ouverte vaut mieux que deux tours qui dorment.' },
    { f: '3r2k1/pp3pp1/7p/8/8/8/PP3PPP/2R2RK1 w - - 0 1', t: 'La cave à pions', x: 'La 7e rangée est l\'endroit rêvé pour une tour : elle attaque les pions restés à la maison. Vas-y.', q: ['c1c7'], ok: 'b7 est attaqué, et son roi est coincé en 8e rangée.' }], ex: { th: 'rookEndgame', r: [600, 1300], n: 4 } },
  // Niveau 3
  { l: 3, id: 'avant-poste', n: 'L\'avant-poste du cavalier', d: 'Stratégie', s: [
    { f: 'r2q1rk1/pp3ppp/3p1b2/4p3/4P3/2N5/PPP2PPP/R2Q1RK1 w - - 0 1', t: 'Une case pour la vie', x: 'Aucun pion noir ne pourra jamais attaquer d5. Un cavalier y serait indélogeable. Installe-le.', q: ['c3d5'], ok: 'Il domine tout l\'échiquier. Cherche toujours les cases que les pions adverses ne contrôlent plus.' }] },
  { l: 3, id: 'minorite', n: 'Un plan pour ton gambit dame', d: 'Stratégie', s: [
    { f: 'r1bqr1k1/pp1nbppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 0 10', t: 'L\'attaque de minorité', x: 'Tu as deux pions à l\'aile dame contre trois. Le plan : b4, puis b5, pour lui laisser un pion faible en c6.', arr: ['b2b4', 'b4b5'] },
    { f: 'r1bqr1k1/pp1nbppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 0 10', t: 'Prépare la poussée', x: 'Mets une tour derrière le pion b.', q: ['a1b1', 'f1b1'], ok: 'Ensuite b4, a4, b5. Un plan pour dix coups, et lui se demande ce que tu fais.' }] },
  { l: 3, id: 'pion-isole', n: 'Le pion isolé', d: 'Stratégie', s: [
    { f: 'r2q1rk1/pp3ppp/2n1bn2/3p4/8/2N1PN2/PP2BPPP/R2Q1RK1 w - - 0 1', t: 'Bloque-le', x: 'd5 n\'a plus de pion voisin pour le défendre. Commence par l\'empêcher d\'avancer : mets un cavalier juste devant.', q: ['f3d4'], ok: 'Un pion bloqué devient une cible fixe. Ensuite, empile tes pièces contre lui.' },
    { f: 'r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PPB2PPP/R1BQR1K1 w - - 0 1', t: 'Et si c\'est le tien ?', x: 'Tu as plus d\'espace et des lignes ouvertes. Joue vite et garde les pièces, avec l\'idée de pousser d5 au bon moment. En finale, il ne sera plus qu\'une faiblesse.', arr: ['d4d5'] }] },
  { l: 3, id: 'faiblesse', n: 'Viser une faiblesse', d: 'Stratégie', s: [
    { f: 'r2r2k1/1p3ppp/p2p1n2/4p3/4P3/2N5/PPP2PPP/R2R2K1 w - - 0 1', t: 'Le pion arriéré', x: 'd6 ne peut plus être défendu par un pion, et il ne peut pas avancer. Prépare-toi à mettre tes deux tours sur la colonne d.', q: ['d1d2', 'd1d3'], ok: 'Un plan simple : trouve la faiblesse, puis ajoute un attaquant à chaque coup.' }], ex: { th: 'rookEndgame', r: [1000, 1500], n: 3 } },
  { l: 3, id: 'pire-piece', n: 'Améliore ta pire pièce', d: 'Stratégie', s: [
    { f: 'r2q1rk1/pb1nbppp/1p2pn2/2pp4/3P1B2/2PBPN1P/PP3PP1/RN1Q1RK1 w - - 0 1', t: 'Pas d\'idée ? Cherche la dormeuse', x: 'Quand tu ne sais pas quoi faire, demande-toi quelle pièce travaille le moins. Puis réveille-la.', q: ['b1d2'], ok: 'Un cavalier de plus dans la partie, et tes tours sont reliées.' },
    { f: 'r4rk1/pp1q1ppp/2n5/3p4/3P4/2P2N2/P2Q1PPP/R4RK1 w - - 0 1', t: 'Les tours aussi', x: 'Deux colonnes sont ouvertes, b et e. Mets une tour sur l\'une des deux.', q: ['a1b1', 'f1b1', 'a1e1', 'f1e1'], ok: 'Ce conseil marche dans presque toutes les positions calmes.' }] },
  { l: 3, id: 'bon-fou', n: 'Fou contre cavalier', d: 'Stratégie', s: [
    { f: '6k1/5ppp/8/n7/8/1P3B2/5PPP/6K1 w - - 0 1', t: 'Le cavalier au bord', x: 'Un cavalier au bord a quatre cases au lieu de huit. Ton fou peut toutes les contrôler. Trouve sa case.', q: ['f3d5'], ok: 'Il ne peut plus bouger sans se faire prendre. Ensuite b4 le mange.' },
    { f: '6k1/pp3ppp/8/3n4/8/8/PP3PPP/3B2K1 w - - 0 1', t: 'Qui préférer ?', x: 'Position ouverte, pions des deux côtés : le fou est meilleur, il voit loin. Position bouchée : le cavalier est meilleur, il saute.', arr: ['d1b3', 'd1f3'] }] },
  { l: 3, id: 'ruptures', n: 'Les ruptures de ta Française', d: 'Ta défense', s: [
    { p: 'e4 e6 d4 d5 e5', t: 'La première', x: 'Son centre t\'étouffe. Attaque-le par la base.', q: ['c7c5'], ok: 'À jouer presque toujours contre la variante d\'avance.' },
    { p: 'e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4', t: 'La deuxième', x: 'La base a été attaquée. Maintenant, attaque la tête de la chaîne.', q: ['f7f6'], ok: 'e5 disparaît, tes pièces respirent et ta tour aura la colonne f.' }], ex: { th: 'francaise', r: [1000, 1600], n: 5 } },
  { l: 3, id: 'cadeau-grec', n: 'Le sacrifice en h7', d: 'Attaque', s: [
    { f: 'rnbq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1', t: 'Le cadeau grec', x: 'Plus de cavalier en f6, ton fou vise h7, ton cavalier peut aller en g5 et ta dame en h5. Tout y est. Lance l\'attaque.', q: ['d3h7'], ok: 'Il y a un fou à donner, et un roi à aller chercher.' },
    { f: 'rnbq1r2/pppn1ppk/4p3/3pP3/1b1P4/2N2N2/PPP2PPP/R1BQK2R w KQ - 0 2', t: 'La suite', x: 'Il a pris. Continue avec échec.', q: ['f3g5'], ok: 'Ta dame arrive en h5. Attention, avec la Française tu peux être de l\'autre côté : garde un œil sur h7.' }], ex: { th: 'kingsideAttack', r: [1200, 1650], n: 5 } },
  { l: 3, id: 'sacrifice', n: 'Donner pour gagner', d: 'Attaque', s: [
    { f: '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1', t: 'Morphy à l\'opéra, 1858', x: 'Paul Morphy a fini cette partie par un sacrifice de dame. Retrouve-le.', q: ['b3b8'], ok: 'Cavalier prend, tour d8 mat. Un sacrifice se juge sur ce qui reste à la fin, pas sur ce qu\'on donne.' }], ex: { th: 'sacrifice', r: [1200, 1650], n: 5 } },
  { l: 3, id: 'defendre', n: 'Se défendre sous la pression', d: 'Arrêter les gaffes', s: [
    { f: '5rk1/1b3ppp/8/8/6q1/8/5PPP/1Q3RK1 w - - 0 1', t: 'Pas de panique', x: 'Il menace mat en g2. Dans l\'ordre, regarde : puis-je prendre une pièce qui attaque ? Bloquer ? Fuir ?', q: ['b1b7'], ok: 'La menace a disparu, et une pièce est tombée. Souvent, l\'attaque ne tient qu\'à une seule pièce.' }], ex: { th: 'defensiveMove', r: [1200, 1650], n: 5 } },
  { l: 3, id: 'intermediaire', n: 'Le coup intermédiaire', d: 'Tactique', s: [
    { f: '4r1k1/5pp1/7p/8/3q4/5N2/5PPP/4R1K1 w - - 0 1', t: 'Attends avant de reprendre', x: 'Il vient de prendre ta dame en d4, et ton cavalier peut reprendre. Mais as-tu mieux à faire d\'abord ?', q: ['e1e8'], ok: 'Échec, tu gagnes une tour, et sa dame est toujours en prise. Ne reprends jamais par réflexe.' }], ex: { th: 'intermezzo', r: [1000, 1700], n: 4 } },
  { l: 3, id: 'calculer', n: 'Calculer sans se perdre', d: 'Méthode', s: [
    { f: '6k1/pp3ppp/8/8/8/1q6/5PPP/R2Q2K1 w - - 0 1', t: 'Échecs, prises, menaces', x: 'Une dame gratuite en b3 ! Mais regarde toujours les échecs avant les prises.', q: ['d1d8'], ok: 'Mat. Deux secondes de plus, et la partie est finie.' },
    { f: 'r2r2k1/5ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1', t: 'La méthode', x: 'Un : liste deux ou trois coups candidats. Deux : pour chacun, cherche sa meilleure réponse, pas celle qui t\'arrange. Trois : arrête-toi quand il n\'y a plus ni échec ni prise, et juge la position.', arr: ['d2d8'] }], ex: { th: 'mateIn3', r: [1000, 1700], n: 5 } },
  { l: 3, id: 'pendule', n: 'Gérer sa pendule', d: 'Tournoi et partie longue', s: [
    { p: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3', t: 'Les coups connus', x: 'Dans ton répertoire, joue vite. Le temps gagné ici te servira plus tard.' },
    { f: 'r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2NBPN2/PP3PPP/R2QK2R b KQ - 0 8', t: 'Le moment critique', x: 'Réfléchis longtemps quand il y a une prise possible, un échec ou un changement de structure. Ici, prendre en c4 change tout : c\'est là qu\'il faut du temps.', arr: ['d5c4'] },
    { f: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', t: 'Garde du temps', x: 'En 15 minutes, essaie d\'en garder 4 pour la finale. Les demi-points se perdent là, pas dans l\'ouverture.' }] },
  // Niveau 4
  { l: 4, id: 'coup-calme', n: 'Le coup calme', d: 'Attaque', s: [
    { f: '5rk1/5p1p/5Pp1/8/8/8/5PPP/2Q3K1 w - - 0 1', t: 'Sans échec', x: 'Pas besoin d\'échec pour que ce soit fini. Trouve la menace qu\'il ne peut pas parer.', q: ['c1h6'], ok: 'Dame g7 mat arrive, et il n\'y peut rien. Les coups calmes sont les plus durs à voir, pour lui aussi.' }], ex: { th: 'quietMove', r: [1400, 2000], n: 5 } },
  { l: 4, id: 'prophylaxie', n: 'Que veut-il faire ?', d: 'Stratégie', s: [
    { f: '2r2rk1/pp1qbppp/2npbn2/4p3/4P1P1/1NN1BP2/PPPQ3P/2KR1B1R w - - 0 1', t: 'Le coup de prudence', x: 'Tu vas attaquer à l\'aile roi, lui sur la colonne c. Avant de foncer, mets ton roi mieux à l\'abri.', q: ['c1b1'], ok: 'Le roi quitte la colonne c et défend a2. Un coup de préparation qui évite dix soucis.' }], ex: { th: 'defensiveMove', r: [1500, 2000], n: 4 } },
  { l: 4, id: 'tour-active', n: 'La tour active', d: 'Finales', s: [
    { f: '6k1/r4pp1/p6p/8/8/7P/P4PP1/2R3K1 w - - 0 1', t: 'Attaque, ne défends pas', x: 'Sa tour est coincée à garder a6. Mets la tienne là où elle l\'oblige à rester.', q: ['c1c6'], ok: 'En finale de tours, l\'activité vaut souvent un pion.' }], ex: { th: 'rookEndgame', r: [1400, 2000], n: 5 } },
  { l: 4, id: 'tour-derriere', n: 'La tour derrière le pion', d: 'Finales', s: [
    { f: 'r5k1/5pp1/7p/P7/8/7P/5PP1/3R2K1 w - - 0 1', t: 'La règle de Tarrasch', x: 'Sa tour vise ton pion a5. Défends-le par-derrière : plus il avancera, plus ta tour aura de place.', q: ['d1a1'], ok: 'La sienne est coincée devant et perd une case à chaque poussée. La tour va derrière le pion passé, le tien comme le sien.' }], ex: { th: 'advancedPawn', r: [1400, 2000], n: 4 } },
  { l: 4, id: 'promotion', n: 'Faire passer un pion', d: 'Finales', s: [
    { f: '3r2k1/1P3ppp/8/8/8/8/5PPP/2R3K1 w - - 0 1', t: 'Dégage la route', x: 'Sa tour garde b8. Coupe-la.', q: ['c1c8'], ok: 'S\'il prend, tu reprends en faisant une dame, et c\'est mat. Un pion en 7e vaut presque une pièce.' }], ex: { th: 'promotion', r: [1300, 2000], n: 5 } },
  { l: 4, id: 'zugzwang', n: 'Le zugzwang', d: 'Finales', s: [
    { f: '8/8/8/2K1p3/4P1k1/8/8/8 w - - 0 1', t: 'Celui qui joue a perdu', x: 'Le premier roi qui arrive à côté du pion adverse trop tôt perd. Ne va pas en d5 tout de suite, approche par-derrière.', q: ['c5d6'], ok: 'Il va en f4, tu vas en d5, et c\'est à lui de lâcher son pion.' }], ex: { th: 'zugzwang', r: [1000, 2000], n: 4 } },
  { l: 4, id: 'philidor', n: 'Tenir une finale de tours', d: 'Finales', s: [
    { f: '3k4/R7/8/3KP3/8/8/8/1r6 b - - 0 1', t: 'La position de Philidor', x: 'Un pion de moins, mais c\'est nulle. Mets ta tour sur la 6e rangée pour interdire le passage à son roi.', q: ['b1b6'], ok: 'Tu attends. Tant que le pion ne bouge pas, rien ne passe.' },
    { f: '3k4/R7/1r2P3/3K4/8/8/8/8 b - - 0 2', t: 'Le pion a avancé', x: 'Son roi n\'a plus d\'abri en 6e. File tout en bas pour donner des échecs par-derrière.', q: ['b6b1', 'b6b2', 'b6b3'], ok: 'Il ne peut plus se cacher : nulle. Va la jouer en entier dans l\'onglet Finales.' }] },
  { l: 4, id: 'lucena', n: 'Gagner une finale de tours', d: 'Finales', s: [
    { f: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1', t: 'Écarte son roi', x: 'Ton roi est devant ton pion, il doit sortir. Commence par repousser le sien.', q: ['c1d1'], ok: 'Il doit s\'éloigner d\'une colonne.' },
    { f: '1K6/1P2k3/8/8/8/8/r7/3R4 w - - 0 2', t: 'Construis le pont', x: 'Mets ta tour en 4e rangée. Elle bloquera le dernier échec.', q: ['d1d4'], ok: 'Ton roi sort, et quand les échecs deviennent gênants, ta tour s\'interpose. C\'est gagné.' }] },
  { l: 4, id: 'qualite', n: 'Sacrifier la qualité', d: 'Stratégie', s: [
    { f: '2r2rk1/pp1bppbp/3p1np1/q7/3NP1P1/2N1BP2/PPP1Q2P/1K1R3R b - - 0 1', t: 'Une tour pour un cavalier', x: 'Avec les Noirs. Le cavalier c3 protège son roi presque à lui tout seul. Ta tour vaut plus que lui sur le papier, mais pas ici.', q: ['c8c3'], ok: 'S\'il reprend, ses pions sont en miettes et ta dame entre. Donne une tour pour un cavalier quand tu obtiens des cibles qui durent.' }], ex: { th: 'sacrifice', r: [1600, 2050], n: 5 } },
  { l: 4, id: 'finale-pions', n: 'Calculer une finale de pions', d: 'Finales', s: [
    { f: 'k7/8/8/8/6P1/8/8/K7 w - - 0 1', t: 'La règle du carré', x: 'Dessine un carré entre le pion et la case de promotion. Si son roi n\'y entre pas, tu fais dame. Cours.', q: ['g4g5'], ok: 'Pas besoin de calculer coup par coup.' },
    { f: '8/ppp5/8/PPP5/8/7k/8/7K w - - 0 1', t: 'La percée', x: 'Trois pions contre trois, et pourtant tu gagnes. Commence par celui du milieu.', q: ['b5b6'], ok: 'Quelle que soit la prise, un autre pion passe.' }], ex: { th: 'pawnEndgame', r: [1500, 2050], n: 5 } },
  { l: 4, id: 'analyser', n: 'Apprendre de ses parties', d: 'Méthode', s: [
    { p: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6', t: 'Un : où as-tu quitté la théorie ?', x: 'Après chaque partie sérieuse, retrouve le premier coup que tu ne connaissais pas. Apprends juste celui-là.' },
    { f: 'r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2NBPN2/PP3PPP/R2QK2R b KQ - 0 8', t: 'Deux : où as-tu hésité ?', x: 'Note les moments où tu as réfléchi longtemps. Écris ce que tu croyais avant de regarder le moteur. C\'est là que tu progresses.' },
    { f: '4r1k1/5pp1/7p/8/3q4/5N2/5PPP/4R1K1 w - - 0 1', t: 'Trois : une seule leçon', x: 'Choisis une erreur, pas dix. Retiens une phrase, par exemple : je regarde les échecs avant de reprendre. Tes erreurs reviendront de toute façon dans « Tes erreurs ».' }] },
];
/** Exercices d'une leçon : toujours les mêmes, du plus facile au plus dur */
export const drills = (all, e, rules) => { if (!e) return []; const { fen, find, make } = rules, C = all.filter(p => p[3] >= e.r[0] && p[3] <= e.r[1] && (p[4].split(' ').includes(e.th) || p[5] === e.th) && (!e.p || (() => { const m = p[2].split(' '), s0 = fen(p[1]), s = make(s0, find(s0, m[0])); return e.p.includes(Math.abs(s.b[find(s, m[1]).f])) })())).sort((a, b) => a[3] - b[3] || (a[0] < b[0] ? -1 : 1)); return [...Array(Math.min(e.n, C.length))].map((_, i) => C[Math.floor((i + .5) * C.length / Math.min(e.n, C.length))]) };

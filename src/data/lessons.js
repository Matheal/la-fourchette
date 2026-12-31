// p : ligne depuis le départ, ou f : position. q : coups acceptés, ok : réponse du coach
const FR = 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3';
export const LS = [
  { id: 'question', n: 'La question qui sauve', d: 'Arrêter les gaffes', s: [
    { p: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4', t: 'Un pion gratuit ?', x: 'Tu attaques d4 deux fois, il n\'est défendu qu\'une fois. Avant de prendre, une question : quel échec, quelle prise mon adversaire aura-t-il après ?', arr: ['c6d4'] },
    { p: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 Nxd4 Qxd4', t: 'La réponse', x: 'À toi, avec les Blancs. Trouve l\'échec qui punit la gourmandise.', q: ['d3b5'], ok: 'Échec, et ta dame blanche regarde la sienne. C\'est fini. Une seule question aurait tout évité.' },
    { p: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4', t: 'Rejoue-la bien', x: 'De retour avec les Noirs. Enlève l\'échec en b5, et là, d4 sera vraiment menacé.', q: ['c8d7'], ok: 'Voilà. Échecs, prises, menaces : cherche-les pour toi et pour lui, à chaque coup.' }] },
  { id: 'mauvais-fou', n: 'Le mauvais fou de la Française', d: 'Ta défense', s: [
    { f: FR, t: 'Ton pire ami, le fou c8', x: 'Tes pions e6 et d5 sont sur cases claires. Ton fou c8 aussi. Il est coincé derrière ses propres copains.', arr: ['c8e6'] },
    { f: FR, t: 'Attaque la base', x: 'Une chaîne de pions s\'attaque par le bas. Celle des Blancs repose sur d4. Joue le coup qui la frappe.', q: ['c7c5'], ok: 'Si d4 tombe, e5 devient un orphelin.' },
    { f: 'r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP2BPPP/RNBQK2R b KQkq - 3 6', t: 'Et le fou, alors ?', x: 'Il vient en d7, puis parfois en b5 pour s\'échanger contre le bon fou blanc. Joue le premier pas.', q: ['c8d7'], ok: 'Ton mauvais fou devient un problème pour les Blancs.' }] },
  { id: 'dame-tot', n: 'Punir une dame trop pressée', d: 'Ouverture', s: [
    { p: 'e4 e5 Qh5', t: 'Il sort sa dame au 2e coup', x: 'Il attaque e5. Défends en développant une pièce.', q: ['b8c6'], ok: 'e5 est défendu et une pièce est sortie. Lui, il a une dame qui se promène.' },
    { p: 'e4 e5 Qh5 Nc6 Bc4', t: 'Attention, f7 !', x: 'Il menace mat en f7. Pare la menace en chassant la dame.', q: ['g7g6'], ok: 'Elle doit repartir. Tu gagnes un coup à chaque visite.' },
    { p: 'e4 e5 Qh5 Nc6 Bc4 g6 Qf3', t: 'Il insiste', x: 'Encore mat en f7. Pare en sortant ton cavalier.', q: ['g8f6'], ok: 'Trois pièces utiles pour toi, une dame perdue pour lui. Voilà la vraie punition.' }] },
  { id: 'colonne', n: 'Colonnes ouvertes et 7e rangée', d: 'Stratégie', s: [
    { f: 'r4rk1/pp3ppp/8/8/8/8/PP3PPP/R4RK1 w - - 0 1', t: 'Premier arrivé, premier servi', x: 'La colonne d est ouverte. Mets-y une tour avant lui.', q: ['a1d1', 'f1d1'], ok: 'Une tour sur une colonne ouverte vaut mieux que deux tours qui dorment.' },
    { f: '3r2k1/pp3pp1/7p/8/8/8/PP3PPP/2R2RK1 w - - 0 1', t: 'La cave à pions', x: 'La 7e rangée est l\'endroit rêvé pour une tour : elle attaque les pions restés à la maison. Vas-y.', q: ['c1c7'], ok: 'b7 est attaqué, et son roi est coincé en 8e rangée.' }] },
  { id: 'avant-poste', n: 'L\'avant-poste du cavalier', d: 'Stratégie', s: [
    { f: 'r2q1rk1/pp3ppp/3p1b2/4p3/4P3/2N5/PPP2PPP/R2Q1RK1 w - - 0 1', t: 'Une case pour la vie', x: 'Aucun pion noir ne pourra jamais attaquer d5. Un cavalier y serait indélogeable. Installe-le.', q: ['c3d5'], ok: 'Il domine tout l\'échiquier. Cherche toujours les cases que les pions adverses ne contrôlent plus.' }] },
  { id: 'minorite', n: 'Un plan pour ton gambit dame', d: 'Stratégie', s: [
    { f: 'r1bqr1k1/pp1nbppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 0 10', t: 'L\'attaque de minorité', x: 'Tu as deux pions à l\'aile dame contre trois. Le plan : b4, puis b5, pour lui laisser un pion faible en c6.', arr: ['b2b4', 'b4b5'] },
    { f: 'r1bqr1k1/pp1nbppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 0 10', t: 'Prépare la poussée', x: 'Mets une tour derrière le pion b.', q: ['a1b1', 'f1b1'], ok: 'Ensuite b4, a4, b5. Un plan pour dix coups, et lui se demande ce que tu fais.' }] },
  { id: 'simplifier', n: 'Quand échanger', d: 'Conclure ses parties', s: [
    { f: '3r2k1/5pp1/7p/8/8/2N5/5PPP/3R2K1 w - - 0 1', t: 'Tu as une pièce de plus', x: 'En avance, échange les pièces : il lui reste de moins en moins pour se battre. Fais-le.', q: ['d1d8'], ok: 'Cavalier contre rien. En avance, échange les pièces. En retard, échange les pions.' }] },
  { id: 'opposition', n: 'L\'opposition', d: 'Finales', s: [
    { f: '8/4k3/8/8/4K3/8/4P3/8 w - - 0 1', t: 'Le duel des rois', x: 'Deux rois face à face avec une case entre eux : celui qui doit jouer cède le passage. Prends l\'opposition.', q: ['e4e5'], ok: 'C\'est à lui de bouger, il doit s\'écarter.' },
    { f: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', t: 'La règle d\'or', x: 'Roi en 6e rangée devant son pion : c\'est toujours gagné. Contourne.', q: ['e6d6', 'e6f6'], ok: 'Le pion passe derrière toi. Va jouer cette finale en entier dans l\'onglet Finales.' }] },
  { id: 'pendule', n: 'Gérer sa pendule', d: 'Tournoi et partie longue', s: [
    { p: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3', t: 'Les coups connus', x: 'Dans ton répertoire, joue vite. Le temps gagné ici te servira plus tard.' },
    { f: 'r1bq1rk1/pp1nbppp/2p1pn2/3p2B1/2PP4/2NBPN2/PP3PPP/R2QK2R b KQ - 0 8', t: 'Le moment critique', x: 'Réfléchis longtemps quand il y a une prise possible, un échec ou un changement de structure. Ici, prendre en c4 change tout : c\'est là qu\'il faut du temps.', arr: ['d5c4'] },
    { f: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', t: 'Garde du temps', x: 'En 15 minutes, essaie d\'en garder 4 pour la finale. Les demi-points se perdent là, pas dans l\'ouverture.' }] },
];

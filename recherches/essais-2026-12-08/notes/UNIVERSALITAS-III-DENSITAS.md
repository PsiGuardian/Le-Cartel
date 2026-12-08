# INTERIORA III.1 — DENSITAS

Extension d'observation d'AUTONOMIA. Aucun changement de son noyau ni de l'observateur topologique. BASE-DENSITAS.sha256 identifie les fichiers de départ. Le laboratoire autonome incorpore ces modules et densitas.js/densitas-ui.js.

## Contrat et conventions

Grille cartésienne fixe sur [0,side]^dim, 4–64 cellules par axe. Le domaine reste celui de l'origine en mode libre. La rasterisation découpe les segments par les plans de grille après clipping. Les intervalles de longueur positive sont affectés à leur cellule médiane ; un segment situé sur une frontière de cellule appartient au côté supérieur (face externe : dernière cellule). Float64, pas de certification exacte aux dégénérescences. Les traces répétées cumulent leurs longueurs mais n'augmentent pas le nombre de cellules distinctes traversées. Ni le cadre initial ni les points de contact ne sont comptés comme segments historiques, sauf s'ils sont effectivement tracés par le moteur.

Densité linéique = longueur historique cumulée / mesure du domaine. Occupation = fraction des cellules traversées, non fraction matérielle du volume : une arête de largeur nulle n'a pas de volume. Le centre désigne [side/4,3side/4) sur chaque axe (mesure directe du stock), et les cellules dont le centre tombe dans cette moitié (occupation). Les stocks aux angles actifs, aux rayons et aux jonctions positives sont déposés une seule fois à leurs positions courantes. Les stocks hors domaine sont comptabilisés séparément ; les réserves de perte, dormantes et frontières sont non localisées car AUTONOMIA ne conserve pas leur position. Les densités sont en unités normalisées du modèle, non en J/m³ sans calibration. Un vide enclavé est une cellule vide non accessible depuis le bord par voisinage de faces ; ce diagnostic dépend de la grille, ne démontre ni membrane ni étanchéité. Les surfaces candidates restent celles de l'observateur AUTONOMIA, sans rétroaction physique nouvelle.

## Parcimonie

WeakMap par état, une résolution active : curseur append-only et cache des longueurs. Seules les nouvelles traces sont rasterisées. Le cache des vides et des statistiques géométriques est invalidé si de nouvelles traces arrivent. L'énergie est reconstruite depuis les états vivants et les jonctions positives à chaque observation ; le parcours des cellules et la classification des vides restent globaux à la grille. Aucune boucle de simulation dans l'observateur. Mesure manuelle par défaut, automatique optionnelle. Les coupes utilisent les cartes existantes. Changer de résolution reconstruit le cache. Au g10 de référence, 3094 nouvelles traces sur 19107 ; une mesure exploratoire Node 22.16.0 : 11,70 ms contre 40,29 ms pour une reconstruction complète, tableaux de longueurs identiques ; pas de benchmark statistique ni GPU.

## Expériences

node tests/benchmark-densitas.cjs experience-stock-symetrie.csv

Cube côté 8, 8 origines égales, défauts AUTONOMIA sauf bias=.5/.363 et armShare=0..1 par .1. 22 expériences atteignent g10. Grille 24³. Maximum d'occupation centrale observé 98,148 % à .3 (symétrie .5), 67,593 % à .4 (bias .363). Le nombre de traces n'est pas un proxy de remplissage : à bias .5, .9 donne 31584 traces et 52,89 % d'occupation centrale ; .3 donne 23717 traces et 98,15 %. Le stock central est mesuré indépendamment de la grille : environ 30,60 % et 9,91 % respectivement. Aucune des 22 expériences ne remplit le critère descriptif de plateau (5 générations consécutives, variation maximale des indicateurs <= 1e-4). Pas d'équilibre démontré. Les contrôles supplémentaires de résolution 16,24,32,48 confirment la non-monotonie, mais l'optimum échantillonné varie avec la résolution. Un passage de régime est une variation observée, non une transition physique démontrée.

## Qualification

node --test tests/codex-*.cjs : 60 tests, 50 historiques et 10 nouveaux. Clipping, diagonales, convention de frontières, inversion, cache append-only, stocks hors domaine, vides 2D/3D, plateau, comparaison incrémentale et moteur inchangé, extrêmes 0/100 %. Contrôle Chromium (HTML chargé en mémoire) : g8, mesure automatique et répétée, changement de coupe et résolution, balayage 0/50/100 à g3, aucune erreur JS. Pas de test GPU ou simulation de plusieurs heures.

| ID | État |
|---|---|
| DEN-01 | Stock localisé recalculé depuis les états vivants ; mise à jour par delta des stocks ouverte |
| DEN-02 | Occupation voxelisée qualifiée |
| DEN-03 | Cartes de coupes qualifiées |
| DEN-04 | Vides enclavés candidats qualifiés |
| DEN-05 | Balayage 0–100 % qualifié |
| DEN-06 | Maxima échantillonnés, seuil universel ouvert |
| DEN-07 | Comparaison de deux symétries qualifiée |
| DEN-08 | Indicateurs descriptifs, transitions critiques ouvertes |
| DEN-09 | Traces et stocks distincts qualifiés |
| DEN-10 | Diagnostic de plateau, équilibre non établi |
| DEN-11 | Observation topologique héritée, frontières dynamiques non implémentées |
| DEN-12 | Rasterisation différentielle qualifiée, coût global de grille résiduel |

Aucun dépôt distant modifié. Patch additif : ajouter les quatre fichiers densitas* / UNIVERSALITAS-III-DENSITAS.md et tests dédiés aux sources AUTONOMIA. Archive inclut les dépendances historiques pour reproduction locale.

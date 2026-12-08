# UNIVERSALITAS III · CONSTITUTIO II — INTERIORA

ANGLE · ÉNERGIE · SYMÉTRIE · PERTE · TEMPS

Candidat expérimental. Extension indépendante de CONSTITUTIO — CONFLUENTIA, et non remplacement du témoin orthogonal. Le mécanisme est inspiré de la direction pondérée des bras d'ORIGEN et de l'appariement simultané de CONSTITUTIO ; aucun code upstream ni framework n'est modifié. Le modèle ne démontre ni champ électromagnétique ni émergence physique de l'espace.

## Contrat et états

L'angle source est défini par un sommet p et deux bras unitaires, ou trois bras indépendants pour un trièdre. Dans un carré ou un cube, les bras initiaux sont les arêtes incidentes orientées vers l'intérieur. Dans le témoin angle isolé, l'ouverture est réglable. Les bras sont des traces géométriques, pas des stocks énergétiques supplémentaires. Le générateur possède un stock e et des proportions de distribution w_i réglables (somme 1). Le segment apparaît au sommet p, et non au bout d'un bras. La direction est d = normalize(sum_i w_i u_i). Pour deux bras égaux, elle est leur bissectrice ; pour trois bras orthogonaux égaux, elle est leur diagonale intérieure. Cette direction est un postulat du modèle, non une force calculée. Un générateur à deux bras reste dans leur plan, tandis qu'un trièdre dispose d'un espace 3D préexistant.

Un générateur débite sa totalité : (1−loss)e est transmis, loss*e est inscrit en réserve. La fraction emit du stock transmis anime le nouveau segment ; le reliquat est réparti uniformément entre les sous-cônes créés en remplaçant chacun des bras originaux par le nouveau rayon. Pour un angle à deux bras il y a deux sous-angles ; pour un trièdre trois sous-cônes si la direction est strictement intérieure. Les cônes dégénérés sont exclus ; une direction confondue avec un bras ne crée pas de nouveau cône. Le reliquat sans sous-cône rejoint la réserve dormante. Une émission nulle, sous seuil ou bloquée d'emblée immobilise le stock transmis dans la réserve dormante. Les sous-angles sont activables au pas suivant. Les nouveaux bras partagent la géométrie effectivement émise, leur stock provient exclusivement du parent. Aucun stock n'est dérivé du nombre d'arêtes. Les naissances gardent un identifiant, les bras, les identifiants parentaux, le masque des sources, la profondeur et la génération. Une subdivision dans le même sommet constitue un raffinement angulaire, pas une nouvelle position.

## Rencontre et couplage

Les fronts se déplacent à vitesse unitaire durant un intervalle, coupés aux frontières du domaine. Deux fronts de départ a et b, de directions d et f, se rencontrent si a+t*d ≈ b+t*f pour un même t strictement positif, inférieur ou égal aux durées admissibles. Le prédicat calcule le minimum de la distance relative, avec tolérance spatiale 1e-8 et seuil temporel 1e-9, en Float64. Les départs simultanés du même point (t=0) et les directions identiques ne sont pas des rencontres. Un croisement des traces à des instants différents n'est pas un couplage. L'index de présélection couvre toutes les cellules entières intersectant l'AABB élargie de chaque déplacement. Les paires sont dédupliquées localement. Les rencontres sont ordonnées par instant ; les temps à 1e-9 près sont traités ensemble.

À chaque événement simultané, pour les stocks e_i et e_j et S_i, somme des stocks de tous les partenaires admissibles de i à ce même instant, le débit mutuel est q_ij=min(e_i*e_j/S_i, e_j*e_i/S_j). C'est la règle proportionnelle de CONSTITUTIO appliquée au graphe local des rencontres. La somme des débits de i est au plus e_i en arithmétique réelle. Le stock apparié 2q crée un générateur au point de rencontre avec deux bras orientés vers les provenances des fronts. Si les bras sont colinéaires, le stock apparié est immobilisé en maintien (aucune direction intérieure non nulle n'est sélectionnée). Le générateur de rencontre peut ensuite suivre exactement le même protocole que les angles sources. L'excédent continue sa trajectoire. Les traces d'une contribution entièrement débitée s'arrêtent à l'instant de rencontre, à la tolérance de groupement temporelle près. Une contribution partiellement débitée poursuit sa trace ; la jonction est enregistrée séparément. Pas de remaillage topologique des arêtes. Pas de transmission tardive, de mécanique ou de diffusion sur les anciennes traces.

Bilan : stock initial = actif + réserve de perte + maintien + dormant + frontière. Les pertes sont des transferts comptables. La frontière est un domaine prescrit et non une paroi générée. Le couplage peut être désactivé pour isoler l'effet des rencontres. Les rencontres colinéaires ne créent pas un nouveau générateur. La distinction structure source / structure émergée relève ici de rôles géométriques et énergétiques, pas d'une distinction physique matière/champ démontrée.

## PARSIMONIA

Noyau indépendant du DOM. Pas explicite. Calcul sur générateurs et rayons actifs ; aucun parcours ni copie des anciennes traces pendant la propagation. Les nouvelles traces et rencontres sont ajoutées seulement après validation du pas. Index spatial reconstruit uniquement pour les fronts du pas. La présélection peut rester quadratique pour un amas dense. Le budget, conservateur, compte traces, rencontres et contributions temporaires ; une borne auxiliaire limite également les tests de présélection à max(100000,40*budget). Ce ne sont pas des bornes d'octets. Saturation : rejet du pas sans mutation de l'état. Aucun plafond de génération. Front vide : aucune résolution supplémentaire. Canvas redessine l'historique lors des changements d'état ou de caméra ; pas de benchmark GPU. Export complet d'observation JSON, pas d'import/reprise.

## Expérience de référence

Cube de côté 8, huit angles actifs à parts égales, symétrie 50/50, part troisième bras 1/3, fraction émise 65 %, perte 1,3 %, seuil 1e-5. Les valeurs sont normalisées, pas des joules mesurés. Une génération est un pas de modèle, pas une durée physique étalonnée.

| Génération | Naissances cumulées | Naissances récursives | Générateurs créés aux rencontres | Rencontres par paires cumulées | Stock en maintien |
|---:|---:|---:|---:|---:|---:|
|1|8|0|0|0|0 %|
|4|320|312|0|0|0 %|
|7|968|960|84|88|8,473 %|
|10|2132|2124|588|592|8,473 %|

Les 588 générateurs créés aux rencontres sont cumulés, non nécessairement encore actifs, et ne désignent pas 588 positions uniques. Sans couplage à g10 : 968 naissances, 868 rencontres par paires, 0 générateur de rencontre, 0 maintien. Avec couplage : 6824 traces de déplacement (non uniques), 1044 générateurs actifs, 1104 rayons actifs, erreur du bilan -4,44e-16 à g10. Le premier événement enregistré est g7, p ≈ (1,4641 ; 2,2316 ; 4) ; il appartient à un ensemble d'événements simultanés. Il ne se situe pas au centre, lequel n'est pas une cible. Pour deux origines opposées, sans raffinement, perte ni seuil, le premier événement est au centre à g7 ; le stock est intégralement maintenu, comme prévu par la symétrie et les conditions initiales.

## Qualification

Node 22.16.0 : `node --test tests/codex-interiora.cjs` : 15/15. Les 13 tests ciblés de `tests/codex-constitutio.cjs` de CONSTITUTIO passent également, sans modifier ce moteur. Comparaison de l'index avec un oracle exhaustif sur 160 mouvements dont 40 construits pour provoquer des rencontres. Vérifications de naissance au sommet, bissectrice, asymétrie, raffinement, filiation, trièdres, couplage, bilan, frontières, budget et veille. Chromium headless : HTML autonome chargé en mémoire, angle, cube, récursivité, vues, lecture/pause, export et largeur mobile vérifiés ; captures inspectées. Ouverture file:// bloquée par la politique du navigateur de test ; aucune qualification sur le matériel utilisateur.

## Registre

- CST-17 : extension non orthogonale partielle (rayons Float64 et rencontre simultanée, pas de collision physique).
- CST-26 : récursivité locale réalisée sous frontières prescrites ; libre constitution de nouvelles enveloppes ouverte.
- ITA-01 : segment intérieur au sommet — qualifié.
- ITA-02 : direction pondérée et sous-angles — qualifiés sous hypothèses.
- ITA-03 : trièdre et origines multiples — qualifiés.
- ITA-04 : rencontres continues dans un pas, appariement et générateurs secondaires — qualifiés sur cas ciblés.
- ITA-05 : conservation du stock et filiation — qualifiées sur cas ciblés.
- ITA-06 : champs, énergie propre des bras, réactivation de maintiens et frontière autoformée — ouverts.

# ANGULUS PRIMORDIALIS VI — COHAERENTIA

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [CONFLUENTIA](ANGULUS-PRIMORDIALIS-V-CONFLUENTIA.md).
Premier incrément : identités d'interface, redistribution rationnelle,
index spatial persistant et diagnostic d'intersection des parallélépipèdes.
Réutilise CONFLUENTIA et ses dépendances DIMENSIO/METRICA. Le
[CODEX XXVI — REDISTRIBUTIO](../theoremes/XXVI-REDISTRIBUTIO.md)
fournit les conditions de conservation. Aucune nouvelle loi physique,
modification d'ELECTRA, du synopsis ou des frameworks.

## PRI-46 — Identité transitive

Un sommet natif a des paramètres rationnels réduits (i/nx,j/ny,k/nz).
Les faces explicitement raccordées induisent des identifications entre
points par permutation et complément 1-u des paramètres tangentiels.
L'équivalence est la clôture transitive de ces identifications, et non
une comparaison des positions réalisées. Pour une requête, identity
parcourt les interfaces incidentes au point courant, conserve les
paramètres rationnels, et retourne la plus petite clé lexicographique
des alias ainsi que leurs coordonnées et leur caractère natif ou virtuel.
Une interface 2 contre 3 peut donc identifier un point natif avec un
point virtuel non présent dans le maillage voisin. Les alias ne
matérialisent pas un nouveau maillage. Dans un cycle de quatre domaines,
les deux chemins vers le quatrième donnent la même identité.

Si deux chemins atteignent le même domaine avec des paramètres
différents, la fonction refuse la requête (holonomie paramétrique non
triviale). Ce contrôle est effectué pour le point demandé, pas une
certification exhaustive de tous les points du graphe.
Les identités sont stables à topologie, identifiants et paramètres
inchangés, indépendamment de la métrique ; un changement de topologie
peut modifier la clé canonique. Les coïncidences dues au repliement
ne créent aucune identification supplémentaire.
Le coût par requête est au pire O(VE) pour V domaines et E interfaces,
sans énumération des sommets. Une indexation de l'adjacence reste possible.

## PRI-49 — Transfert conservatif

Pour un raccordement de faces affines entières déjà validé, supposer
une densité constante sur chaque cellule source de l'interface.
Pour chaque source i et destination j, les poids sont
w_ji = aire(intersection_ji)/aire(source_i).
Les paramètres normalisés ont un jacobien de surface commun sur les
faces conformes géométriquement. La même formule s'applique dans le
domaine paramétrique à une face repliée, mais ne représente alors pas
une densité physique par unité de surface réelle.
La partition couvre intégralement chaque source : somme_j w_ji=1.
Ainsi la somme des stocks redistribués est identique à la somme initiale
(CODEX XXVI). Les poids non négatifs préservent la non-négativité.

Le noyau réutilise CONFLUENTIA.partition. Pour chaque axe, il exprime
les longueurs des intervalles élémentaires sur une grille de ticks de
dénominateur PPCM, sans construire cette grille uniforme. Les longueurs
et produits de deux longueurs sont des entiers exactement représentables
pour les subdivisions <=1000 admises par CONFLUENTIA. Les stocks
sources sont des BigInt signés et les sorties des numérateurs BigInt
avec un dénominateur commun BigInt égal au produit des deux largeurs
de cellule source en ticks. Les permutations et inversions réindexent
les cellules de destination. La conservation est contrôlée exactement :
output = input * denominator. Les résultats représentent des rationnels
et ne sont pas arrondis en stocks entiers. Réinjecter une sortie rationnelle
dans un transfert suivant nécessite une mise à l'échelle explicite ;
aucune politique de quantification ou gestion d'une réserve de reste
n'est introduite. Limite d'un million de patches par requête.
Les champs sont scalaires extensifs, pas des composantes vectorielles
transformées par une rotation ; pas de loi de flux, de travail ou
de conservation mécanique complète. Les poids sont des fractions
d'aire paramétrique dans un contrat d'interface valide, pas une
correction du défaut géométrique éventuel toléré par CONFLUENTIA.

## PRI-50/51 — Index spatial et refit

buildIndex utilise les AABB produites par CONFLUENTIA.bounds.
Un arbre binaire équilibré est construit par tri des centres sur
l'axe de plus grande étendue, puis séparation à la médiane.
Chaque nœud contient la boîte englobante de ses descendants.
query traverse seulement les nœuds dont la boîte rencontre celle
de la requête ; les résultats sont des candidats AABB, pas des
intersections établies.

refit(index,previous,next) suppose un index de previous et deux
observations valides, de même ensemble d'identifiants.
Les snapshots et l'index sont traités comme valeurs en lecture seule
par l'appelant. CONFLUENTIA.changed fournit les descripteurs et origines
modifiés ; seules leurs AABB et les chemins jusqu'à la racine sont
reconstruits. Les branches non touchées sont partagées par référence.
Pour k feuilles modifiées, coût de refit O(V+k log V), à cause du
diagnostic global O(V) et des chemins équilibrés ; les chemins
communs peuvent être reconstruits plusieurs fois. L'arbre n'est pas
rééquilibré et sa qualité spatiale peut se dégrader après de grands
déplacements. Le calcul du graphe CONFLUENTIA.solve reste global :
PRI-50 est partiel, l'invalidation de la géométrie elle-même n'est
pas encore incrémentale. Aucune preuve de gain pour toutes les
distributions, aucun benchmark de rendu ou d'énergie.

## PRI-52 — Diagnostic d'intersection oblique

Pour deux parallélépipèdes tridimensionnels non dégénérés, le théorème
des axes séparateurs autorise une recherche sur les normales de faces
des deux corps (trois par corps) et les produits vectoriels des
directions de leurs arêtes (neuf axes). Les axes nuls sont ignorés.
L'intervalle projeté de chaque corps est calculé par somme des minima
et maxima des projections de ses trois bases, avec la translation
relative. En arithmétique réelle, un intervalle strictement disjoint
sur l'un des axes sépare les deux solides ; des recouvrements stricts
sur tous les axes non nuls impliquent une intersection des intérieurs.

Le diagnostic Float64 intersection retourne disjoint, overlap,
uncertain ou zero-volume. Les cas de contact ou d'axes presque nuls
sont classés uncertain sauf si un axe testé établit numériquement
une séparation. Seuil normalisé 1e-12 pour quasi-dégénérescence
et axes presque nuls, tolérance absolue 1e-9 par défaut pour les
projections. Un angle multiple de 180 degrés donne zero-volume,
qui n'exclut pas un contact de surfaces. Il ne s'agit pas d'un
prédicat certifié par intervalles ; les grands décalages et valeurs
extrêmes peuvent dégrader les résultats. Aucun volume d'intersection,
union oblique, résolution de collision ou aire extérieure n'est calculé.

## PRI-EXP-08 — Qualification

Node v22.16.0 :
node --test tests/codex-dimensio.cjs tests/codex-metrica.cjs tests/codex-compositio-local.cjs tests/codex-confluentia.cjs tests/codex-cohaerentia.cjs
26/26 tests réussis, dont cinq nouveaux.
- Identité commune à quatre domaines par deux chemins, alias virtuel
  sur interface 2/3, identités distinctes au repliement.
- 20 correspondances orientées et inversées, aller-retour.
- 75 configurations de redistribution signée, comparées exactement
  à un oracle indépendant qui énumère toutes les paires de cellules ;
  conservation et densité uniforme dans les mêmes configurations.
- 67 requêtes AABB comparées à un parcours direct sur 64 domaines,
  sept nœuds reconstruits et branche opposée conservée par référence.
- Recouvrement oblique positif, contact incertain, domaines séparés
  et domaine replié (volume nul).
Les quatre noyaux antérieurs ont été vérifiés par SHA Git avant
exécution. Pas de test historique intégral du CODEX ni de qualification
visuelle ou physique.

## PRI-EXP-09 — Benchmark de refit

node tests/benchmark-cohaerentia.cjs
Chaînes de 16,64,128 domaines unitaires, dernier domaine modifié
de 90 à 45 degrés. Graphe résolu avant chronométrage. 500 refits
indépendants depuis le même état initial, comparés à 500 constructions
intégrales de l'index sur le snapshot final ; trois échauffements,
médiane de neuf mesures alternées, Node v22.16.0.

| Domaines | Refit ms | Construction ms | Nœuds refit | Nœuds complets |
|---:|---:|---:|---:|---:|
|16|1.572187|9.092989|5|31|
|64|4.118406|39.798373|7|127|
|128|7.868507|88.091251|8|255|

Les résultats de la requête finale sont identiques entre refit et
reconstruction dans chaque cas. Le benchmark inclut la détection
des changements, mais pas la résolution du graphe. Il mesure un cas
favorable à une modification locale de feuille ; aucune économie
énergétique ou accélération générale du simulateur n'est déduite.

## Registre

| ID | État |
|---|---|
| PRI-46 | Identités paramétriques transversales implémentées et testées ; holonomie globale ouverte |
| PRI-47/48 | Rotations relatives et cycles rotationnels non implémentés ; restent ouverts |
| PRI-49 | Redistribution scalaire exacte sur interface conforme géométriquement, testée |
| PRI-50 | Refitting local de l'index implémenté ; reconstruction du graphe toujours globale |
| PRI-51 | BVH médian et requêtes AABB testés |
| PRI-52 | Diagnostic SAT ciblé implémenté ; certification numérique et volumes ouverts |
| PRI-53 | Frontières extérieures générales non implémentées |
| PRI-54 | Invariants d'identité, de conservation scalaire et de requête qualifiés sur cas ciblés |
| PRI-55 | 26 tests cumulés et microbenchmark spatial ; qualification multidomaine générale ouverte |

Suite publiée : [COHAERENTIA II — ROTATIO](ANGULUS-PRIMORDIALIS-VI-2-ROTATIO.md). Réutiliser la
résolution de graphe pour les transformations rigides relatives
et leurs cycles ; distinguer la fermeture d'une rotation de celle
d'une translation, qualifier les chemins alternatifs et la
reconstruction locale transactionnelle. Ensuite poursuivre les
volumes d'intersection, les frontières d'union et la qualification.

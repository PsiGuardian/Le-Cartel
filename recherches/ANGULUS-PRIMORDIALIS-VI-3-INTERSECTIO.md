# ANGULUS PRIMORDIALIS VI.3 — INTERSECTIO

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [ROTATIO](ANGULUS-PRIMORDIALIS-VI-2-ROTATIO.md).
Recherche géométrique autonome, sans nouvelle loi physique. Le nouveau
noyau réutilise les domaines réalisés de CONFLUENTIA/ROTATIO et leur
diagnostic de changement. Le SAT de COHAERENTIA et l'union orthogonale
spécialisée de CONFLUENTIA sont conservés : le calcul exact ci-dessous
répond à une question de mesure, pas de simple présélection.

## PRI-52 — Demi-espaces et intersection rationnelle

Pour une base tridimensionnelle indépendante a,b,c et une origine o,
le domaine est o+[0,1]a+[0,1]b+[0,1]c. Les six demi-espaces sont
obtenus avec les produits vectoriels cycliques b×c,c×a,a×b,
orientés en fonction du signe du déterminant de la base. Pour la
normale n de l'axe a, les deux inégalités sont n·x<=n·(o+a)
et -n·x<=-n·o. Les deux autres couples suivent par permutation.
Cette construction n'exige ni orthogonalité ni rotation pure.

Tout Float64 fini représente exactement un rationnel dyadique.
Décoder son signe, sa mantisse et son exposant IEEE-754 ; choisir
un exposant entier commun e<=0 ; exprimer origines et bases comme
entiers multipliés par 2^e. Le rebasing sur l'origine du premier
solide a lieu sur les entiers, sans soustraction Float64 préalable.
Les normales et seconds membres sont alors des entiers BigInt.
Les demi-espaces identiques sont dédupliqués par réduction du PGCD,
sans inverser leur sens. Pour chaque triplet de plans indépendants,
la règle de Cramer donne un sommet rationnel ; les autres inégalités
sont contrôlées exactement par produits croisés. La liste réduite
des sommets est dédupliquée par leurs fractions canoniques.

Un polytope borné non vide possède des sommets. Chacun possède trois
normales actives indépendantes, y compris si l'intersection est de
dimension inférieure à trois : sinon un déplacement non nul dans
leur noyau serait possible dans les deux sens et contredirait
l'extrémalité. L'énumération est donc exhaustive sous les hypothèses.
Sur chaque plan actif, construire l'enveloppe convexe 2D des sommets
par projection sur les deux axes complémentaires à une composante
non nulle de la normale. Le tri rationnel et les tests d'orientation
sont exacts. La normale oriente le contour vers l'extérieur.
Le volume est la somme orientée des tétraèdres associés à la
triangulation des faces, ramenée à l'unité d'origine par 2^(3e) :

$$
V=\frac{1}{6}\sum_{(a,b,c)}a\cdot(b\times c).
$$

Le noyau réduit chaque fraction et retourne exactVolume={n,d},
avec n,d BigInt et d>0. Les sommets sont des triplets de rationnels
dans le repère translaté dont origin donne l'origine réalisée.
Les faces sont des listes d'indices de sommets. Les nombres volume
et area sont des approximations Float64 (l'aire utilise des racines
carrées). approximate n'est pas un convertisseur correctement
arrondi certifié, et peut sous-déborder ou déborder aux valeurs
extrêmes. Le résultat rationnel demeure l'autorité du volume.

L'exactitude est celle des données binaires réalisées, pas celle des
angles trigonométriques idéaux. Des raccordements tolérés par ROTATIO
peuvent présenter des écarts exacts très petits : INTERSECTIO ne
les masque pas. Les domaines explicitement repliés (alpha multiple
de 180°) sont traités selon leur rang primordial connu, volume nul,
statut folded-input ; le noyau ne prétend pas résoudre leurs
contacts de surface, ni exploiter une éventuelle fausse épaisseur
due aux arrondis de rotation. Une base non repliée de déterminant
exact nul est refusée.

L'intersection vide a dimension -1 ; les contacts ponctuel,
linéique et surfacique ont dimensions 0,1,2. Pour une intersection
surfacique, area est l'aire du polygone de contact comptée une fois
(même s'il existe deux orientations de plans actifs). Pour les
solides repliés, dimension et area sont non établies (null).

## PRI-53 — Mesures d'union

Pour deux solides pleins, V(A union B)=V(A)+V(B)-V(A intersection B).
Pour jusqu'à quatre domaines, union applique l'inclusion-exclusion
à tous les sous-ensembles non vides, en réutilisant la même
intersection exacte. Aucun volume de recouvrement multiple n'est
compté plusieurs fois. Une paire de solides a au plus douze plans,
un groupe de quatre au plus vingt-quatre. L'énumération des triplets
et le contrôle de tous les plans sont O(P^4) tests arithmétiques au
pire, hors coûts de BigInt et des enveloppes ; l'inclusion-exclusion
est exponentielle. Limite explicite de quatre domaines, pas de
prétention à une union globale de terrain arbitraire.

Pour deux parallélépipèdes pleins avec intersection volumique
positive, l'aire de la frontière extérieure vaut
A(A)+A(B)-A(A intersection B). En effet, les portions de faces
à l'intérieur de l'autre solide disparaissent ; une portion
coplanaire de même normale est comptée une fois au lieu de deux.
Ces contributions correspondent à la frontière de l'intersection.
Pour un contact de dimension 2 sans volume, les deux faces
opposées internes disparaissent : soustraire deux fois l'aire de
contact. Les contacts d'arête et de sommet ne changent pas l'aire.
Les aires sont des mesures Float64, pas des certificats rationnels.
L'aire extérieure n'est pas calculée en présence d'un domaine
replié. Le noyau reconstruit la frontière de l'intersection, mais
ne construit pas encore les polygones de la frontière de l'union,
ni leur provenance, ni l'aire extérieure d'une union de trois
domaines ou plus. PRI-53 reste donc partiel.

## PRI-50 — Cache transactionnel des paires

pairCache construit les mesures de toutes les paires de 32 domaines
au maximum. updateCache compare le snapshot précédent au suivant
par CONFLUENTIA.changed ; seules les paires incidentes aux domaines
modifiés sont recalculées. Les autres résultats sont partagés
par référence et les Map précédentes ne sont pas modifiées.
Hypothèses : même ensemble d'identifiants, snapshots et résultats
traités en lecture seule, domaines construits selon les contrats
existants. Le parcours et la copie de la Map de paires restent
quadratiques en nombre de domaines. Le cache ne réutilise pas
encore le BVH pour exclure des paires ; il n'accélère pas les
intersections multiples ni la reconstruction de frontière.

## PRI-EXP-12 — Qualification analytique

Node v22.16.0.
node --test tests/codex-dimensio.cjs tests/codex-metrica.cjs tests/codex-compositio-local.cjs tests/codex-confluentia.cjs tests/codex-cohaerentia.cjs tests/codex-rotatio.cjs tests/codex-intersectio.cjs

38/38 tests réussis, sept nouveaux :
- recouvrement, inclusion, coïncidence, volume dyadique exact 1/2^52 ;
- contacts de dimensions 2,1,0, séparation de 2^-52 et rang replié ;
- prismes cisaillés, intersection exacte 1/2, réflexion, symétrie ;
- 125 comparaisons avec l'oracle indépendant des intervalles alignés ;
- unions de trois et quatre boîtes superposées, comparaison à boxUnion ;
- intégration ROTATIO, actualisation locale et comparaison exacte
  des caches complet et partiel ;
- cubes centrés tournés de 45°, intersection approchée 2sqrt(2)-2,
  invariance par rotation signée et translation de 2^40.
Un premier lancement cumulé échouait à cause de la syntaxe JS
-2**40 dans le nouveau test ; parenthèses ajoutées, puis 38/38.
Sources antérieures vérifiées par empreintes Git ; aucun code
antérieur modifié. Pas de test historique intégral ni de qualification
visuelle. Les tests ne couvrent pas tous les conditionnements
extrêmes des aires, toutes les topologies ou les interfaces tolérées.

## PRI-EXP-13 — Benchmark local

node tests/benchmark-intersectio.cjs

Chaînes de 8,16,32 domaines unitaires, dernière ouverture 90 -> -45°.
Snapshots ROTATIO et cache initial préparés avant chronométrage.
Deux échauffements, médiane de cinq mesures alternées d'une mise
à jour ou d'une reconstruction du cache complet. Résultats de
toutes les paires comparés exactement par deepEqual avant mesure.

| Domaines | Local ms | Complet ms | Paires locales | Paires complètes |
|---:|---:|---:|---:|---:|
|8|1.500520|3.541000|7|28|
|16|3.336998|10.398609|15|120|
|32|5.008793|31.711199|31|496|

Pour 32 domaines : gain observé d'environ 6.33, et 93.75% des
recalculs de paires évités. Cas de feuille favorable. Ne comprend
pas la résolution du graphe, la construction du cache initial,
le rendu ni la simulation physique. Aucune mesure énergétique.
Pas de comparaison de vitesse avec un autre solveur volumétrique
exact ou une méthode adaptative Float64/BigInt.

## Registre

| ID | État |
|---|---|
| PRI-52 | Intersection convexe, volume rationnel et dimensions de contact implémentés ; surfaces repliées ouvertes |
| PRI-53 | Union volumique jusqu'à quatre domaines, aire extérieure de deux ; maillage de l'union ouvert |
| PRI-50 | Cache de paires incrémental qualifié sur cas ciblés ; présélection hiérarchique à intégrer |
| PRI-54 | Invariants volumiques exacts relativement aux entrées ; qualification ciblée |
| PRI-55 | 38 tests cumulés et microbenchmark ; qualification intégrée générale ouverte |

Suite publiée : [COHAERENTIA IV — EXTERIORA](ANGULUS-PRIMORDIALIS-VI-4-EXTERIORA.md). Construire les fragments
exposés des faces par découpage rationnel, éliminer les interfaces
internes, traiter les coplanarités, orienter et auditer la frontière
d'union, vérifier les bilans de volume et d'aire. Réutiliser ensuite
le BVH pour les mises à jour locales, avec présélection conservatrice
et traitement explicite des configurations dégénérées. Pas de
transfert aux frameworks ni de modification du synopsis ou d'ELECTRA.

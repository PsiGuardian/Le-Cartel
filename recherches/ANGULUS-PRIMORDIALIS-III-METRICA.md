# ANGULUS PRIMORDIALIS III — METRICA

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [DIMENSIO](ANGULUS-PRIMORDIALIS-II-DIMENSIO.md).
Recherche mathématique autonome, sans hypothèse physique ni modification
du synopsis, d'ELECTRA ou des frameworks.

## PRI-16 — Continuité métrique

Soit G=R R^T la matrice de Gram de DIMENSIO, R étant sa factorisation
explicite. Pour deux coefficients de points x,y, posons v=x-y.
Par l'inégalité triangulaire inverse,

$$
\left|\|R'^Tv\|-\|R^Tv\|\right|
\le \|(R'-R)^Tv\|
\le \|R'-R\|_F\|v\|_2.
$$

La factorisation est continue en alpha,beta,rho sur le domaine réel
|rho|<=1, y compris au changement de rang. Distances, aires et volumes
sont donc continus pour des coefficients fixes. La dérivabilité
n'est pas garantie aux dégénérescences ou aux extrémités de rho.
La fonction interpolate évalue une interpolation affine des paramètres
angulaires et de rho, pour une phase u dans [0,1]. Elle ne fait pas
avancer l'horloge des ères ; aucun mouvement physique n'est imposé.
Cette interpolation optionnelle est distincte des transitions
discrètes de DIMENSIO.

## PRI-17/18 — Identités et reconstruction

Une égalité de positions dans la pseudo-métrique n'implique pas
une égalité d'identités. Dans le modèle H,V,U,W, à l'angle nul,
H-U appartient au noyau de G. Les points de coefficients H et U
sont à distance nulle ; à alpha=90 degrés et rho=1, leur distance
vaut sqrt(2). Les coefficients conservés permettent de retrouver
exactement la relation initiale en rétablissant ses paramètres,
en arithmétique réelle. La seule position rabattue ne suffit pas
à retrouver l'identité ni les coefficients d'origine.
Les erreurs de calcul Float64 ne sont pas certifiées universellement.

## PRI-19/20/21/22/23/24 — Grilles affines implicites

Un domaine de paramètres [0,1]^3 est défini par une origine o et trois
vecteurs de coefficients B=(b1,b2,b3). Pour une subdivision entière
(n1,n2,n3), le sommet (i,j,k) possède les coefficients

$$
p_{ijk}=o+(i/n_1)b_1+(j/n_2)b_2+(k/n_3)b_3.
$$

Son identifiant local est (i*(n2+1)+j)*(n3+1)+k. Il reste inchangé
pour une grille fixe sous toute modification de la métrique.
La grille est immuable et stocke seulement origine, trois bases et
trois nombres de subdivisions. Les sommets, arêtes et quadrilatères
frontières sont générés à la demande. Les cellules sont implicites
par leurs indices, sans liste de cellules matérialisée. La géométrie
continue du domaine est l'image de l'application affine ci-dessus ;
la topologie des indices reste définie même si l'application n'est
plus injective. Les six faces paramétriques et leurs subdivisions
sont conservées lors du rabattement. Les identifiants sont locaux à
une grille, pas globalement uniques entre grilles différentes.

Pour chaque direction a, notons N_a=n_a*(n_b+1)*(n_c+1) avec b,c les
deux autres directions. Toutes les arêtes dans la direction a ont
la même longueur ||b_a||_G/n_a. Par conséquent :

$$
L_{\rm arêtes}=\sum_{a=1}^3N_a\|b_a\|_G/n_a,
\quad A_{\partial}=2\sum_{a<b}\operatorname{aire}_G(b_a,b_b),
\quad V=\operatorname{vol}_G(b_1,b_2,b_3).
$$

Le volume par cellule vaut V/(n1*n2*n3). Preuve : linéarité de
l'application affine et homogénéité des longueurs, aires et volumes
de Gram ; les subdivisions pavent le domaine de paramètres.
La surface est comptée avec multiplicité des faces paramétriques :
après rabattement elle ne représente pas nécessairement l'aire
de l'union géométrique ni une frontière extérieure. Le volume
est une mesure tridimensionnelle, nulle au rang inférieur à 3,
y compris pour une grille plongée dans une réalisation de rang 4.
Rang de la métrique ambiante et rang des trois bases ne sont pas
nécessairement identiques.

Les mesures globales sont indépendantes de la subdivision, à
l'exception de la longueur totale des arêtes et des mesures par
cellule. La représentation ne nécessite pas de parcours global
pour ces observables agrégées. Complexité O(1) en nombre de cellules
pour measure et stockage du descripteur fixe ; O(1) pour point ;
itérations edges et boundary proportionnelles au nombre d'éléments
énumérés (edges parcourt les sommets). Une énumération intégrale
ou un rendu intégral coûte toujours selon la taille de la grille.
Aucune collision, matière, énergie ou topologie non affine ajoutée.

## Contrat et qualification

Noyau : recherches/metrica.js, réutilise recherches/dimensio.js,
sans duplication de la métrique. Export Node CommonJS et navigateur
METRICA. API grid, id, point, edges, boundary, measure, interpolate,
distanceChangeBound. Limites : 1..1000 subdivisions par axe ; les
vecteurs doivent être finis ; la grille suppose une métrique valide
fournie par DIMENSIO. Les générateurs sont paresseux, mais une
matérialisation massive reste à la charge de l'appelant. Pas de
garantie générale contre tous les arrondis, débordements ou sous-flux
pour des coefficients extrêmes. Aucune modification du laboratoire
DIMENSIO ; une visualisation METRICA dédiée reste à développer.

PRI-EXP-04 (Angle, Symétrie, Perte, Temps) :
node --test tests/codex-dimensio.cjs tests/codex-metrica.cjs
9/9 tests réussis, Node v22.16.0. Quatre nouveaux tests :
- identités, connectivité et nombres de faces/arêtes lors du repliement ;
- 125 configurations de comparaison avec réalisation cartésienne
  explicite et parcours des arêtes, triangulation de la frontière,
  déterminant de Gram des trois bases pour le volume ;
- 201 échantillons de phase et contrôle de la borne de continuité ;
- indépendance des mesures globales de la subdivision, jusqu'au
  descripteur de 10^9 cellules (1 003 003 001 identifiants), sans
  matérialisation de cette grille. Contrôles d'admission.
Les comparaisons emploient la même réalisation DIMENSIO, mais des
calculs d'agrégation indépendants. Tolérances numériques explicites
dans les tests, pas de certification d'erreur globale.

## PRI-25 — Microbenchmark à résultat équivalent

PRI-EXP-05 (Temps, Angle, Symétrie, Perte) :
node tests/benchmark-metrica.cjs
24 configurations synchrones de 0 à 345 degrés, rho=1, bases
(1,.2,0,.1), (0,1,.2,0), (.1,0,1,.3). Trois échauffements puis
médiane de sept mesures alternées. Node v22.16.0.
Comparaison de la somme des longueurs d'arêtes obtenue par measure
(qui calcule aussi les aires et volumes) et par reconstruction
cartésienne de tous les sommets dans un Float64Array préalloué,
suivie d'un parcours des arêtes. La construction des métriques et
l'allocation du tableau cartésien sont hors chronométrage.

| Subdivision | Cellules | Sommets | Agrégé ms | Parcours ms | Buffer cartésien octets | Erreur relative max |
|---:|---:|---:|---:|---:|---:|---:|
|8³|512|729|0.267065|2.709889|23328|4.02e-14|
|24³|13824|15625|0.265813|56.548661|500000|5.08e-13|
|48³|110592|117649|0.212755|423.691077|3764768|5.31e-12|

Ce gain concerne uniquement l'agrégation analytique d'une famille
affine. Une implémentation cartésienne qui réutilise les mêmes
symétries peut elle aussi éviter le parcours ; aucun avantage
intrinsèque de toute représentation angulaire n'est démontré.
Les mesures ne comparent ni rendu, ni collisions, ni simulation
dynamique complète, ni consommation électrique. Les temps courts
restent sensibles au bruit de mesure ; ne pas extrapoler les ratios
à un environnement non affine.

## Registre

| ID | État |
|---|---|
| PRI-16 | Borne et continuité démontrées sous hypothèses ; interpolation testée |
| PRI-17 | Identités locales préservées |
| PRI-18 | Reconstruction conditionnelle par coefficients conservés |
| PRI-19 | Points implicites et accès direct implémentés |
| PRI-20 | Surfaces affines paramétriques et frontière discrète implémentées |
| PRI-21 | Domaines volumiques affines et mesures implémentés |
| PRI-22 | Déformation commune par métrique testée |
| PRI-23 | Invariants de subdivision et de connectivité qualifiés |
| PRI-24 | Prototype de domaine structuré ; environnement complexe non affine ouvert |
| PRI-25 | Microbenchmark agrégé qualifié ; simulation complète ouverte |

Suite publiée : [ANGULUS PRIMORDIALIS IV — COMPOSITIO](ANGULUS-PRIMORDIALIS-IV-COMPOSITIO.md) : assemblage de domaines
affines, identités d'interface, transitions locales, détection des
recouvrements et mesures sans double comptage. Comparer les coûts à
un modèle cartésien exploitant les mêmes structures.

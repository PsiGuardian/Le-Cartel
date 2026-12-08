# ANGULUS PRIMORDIALIS V — CONFLUENTIA

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [COMPOSITIO](ANGULUS-PRIMORDIALIS-IV-COMPOSITIO.md).
Noyau expérimental de géométrie relationnelle, indépendant du synopsis,
sans loi physique. Réutilise DIMENSIO et METRICA ; conserve COMPOSITIO
comme spécialisation des chaînes parallèles.

## PRI-36/37/38/39 — Graphe affine et compatibilité

Un domaine est un parallélépipède paramétrique de trois bases dérivées
de DIMENSIO (alpha libre, beta=0, rho=1), puis orientées par une
permutation signée déclarée des trois axes. Les réflexions sont admises.
Les longueurs sont positives et <=1e6 ; subdivisions 1..1000.
Le repère de réalisation est commun, sans résolution de rotations
arbitraires. Le modèle permet aussi des domaines repliés.

Pour une face normalisée, F(u,v)=b+u*t1+v*t2, où b est l'origine
locale de face. Un raccordement spécifie deux faces entières et une
permutation signée de leurs paramètres (inversion par 1-u ou 1-v).
Après cette réindexation, les deux tangentes doivent coïncider.
Leurs bases de face imposent O_j-O_i=delta_ij. La translation
d'un domaine racine est fixée à zéro. Dans un graphe connexe,
la condition nécessaire et suffisante de compatibilité des translations
en arithmétique réelle est l'annulation de la somme des delta orientés
sur chaque cycle. Nécessité : télescopage des origines. Suffisance :
intégrer les delta le long d'un arbre couvrant, puis vérifier les
arêtes hors arbre ; les chemins alternatifs donnent la même origine.
Le rang cyclomatique vaut E-V+1. Une résolution par parcours en largeur
coûte O(V+E), hors construction des domaines.

En logiciel, résidus de tangentes et de cycles comparés séparément
à une tolérance absolue 1e-9 par défaut, dans les unités du modèle.
Ce ne sont pas des certificats d'erreur globale : un défaut de face
peut cumuler les résidus de tangentes et d'origine. Le code refuse
une face déjà connectée, un graphe non connexe ou des données invalides.
Limites 128 domaines, 512 arêtes. Une face compatible ne garantit
ni des intérieurs disjoints ni une orientation normale opposée.

## PRI-40 — Interfaces non conformes

Pour m,n subdivisions uniformes d'une arête, les nœuds communs sont
les multiples de 1/gcd(m,n), y compris les extrémités. Preuve :
i/m=j/n implique i*n=j*m ; après division par le pgcd, les deux
dénominateurs sont premiers entre eux. La réunion possède
m+n-gcd(m,n)+1 nœuds, donc m+n-gcd(m,n) intervalles.
Elle est la partition minimale contenant les deux ensembles.
Les fractions réduites sont triées par produits croisés entiers
(bornes <=1000, produits exactement représentables en Float64).
Le produit des deux partitions tangentielles définit les patches
d'interface et le produit des nombres de nœuds communs donne leur
nombre. Les inversions conservent les partitions uniformes ; une
permutation réassocie les subdivisions aux bons axes.

Exemple : m=999,n=1000, 1998 intervalles contre 999000 pour un
raffinement uniforme par ppcm. Le noyau ne crée pas les patches
en mémoire, mais retourne leurs partitions et leur nombre.
Il ne constitue pas encore un opérateur de transfert de champs,
un solveur de contraintes de maillage, ni une identification
globale des sommets le long de plusieurs interfaces.

## PRI-41/42 — Invalidation et présélection

changed compare deux observations de même ensemble d'identifiants,
en repérant les descripteurs remplacés et les origines déplacées.
Dans la chaîne A-B-C, modifier le dépliement de B conserve A,
modifie B et déplace C. Le calcul actuel refait tout le parcours
avant ce diagnostic ; ni cache incrémental ni preuve d'économie CPU.
Les changements d'interface sans changement d'origine ne sont pas
recensés par changed ; l'appelant doit garder une topologie fixe
pour l'utiliser comme diagnostic des domaines modifiés.

Les boîtes englobantes AABB dérivent directement des trois bases
et de l'origine : sur chaque axe, somme des composantes négatives
pour le minimum et des positives pour le maximum. Un balayage
trié sur le premier axe élimine les intervalles disjoints,
puis vérifie les deux autres axes. Les paires restantes sont
des candidates, pas des intersections établies. La complexité
reste quadratique au pire ; aucun BVH ni prédicat certifié
par intervalles, notamment près des seuils numériques.

## PRI-43 — Union de boîtes orthogonales

Pour au plus 32 domaines, boxUnion admet seulement les domaines
non dégénérés dont les trois bases sont alignées sur des axes
distincts du repère commun. Les angles multiples de 180 degrés
sont exclus du volume 3D (pas de leur identité géométrique).
Un domaine oblique est refusé, jamais remplacé par sa boîte
englobante pour calculer son volume.

Partitionner x et y par les coordonnées des faces des boîtes.
Dans chaque rectangle élémentaire, la liste des intervalles z
occupés est constante dans son intérieur. Trier et fusionner ces
intervalles donne leur longueur d'union L. Sommer dx*dy*L fournit
le volume de l'union, sans compter plusieurs fois les régions
superposées. Preuve : intégration sur les rectangles disjoints,
les frontières étant de volume nul. La décomposition combinatoire
est exacte en arithmétique réelle ; les mesures sont Float64.
Complexité naïve O(V^3 log V) au pire, bornée ici à 32 domaines.
Les nombres extrêmes, sous-flux, arrondis des origines et
soustractions ne font pas l'objet d'une certification globale.
La différence somme-union représente un excès de multiplicité,
pas une somme des intersections par paire en cas de superposition
multiple. L'aire extérieure et les unions de polyèdres obliques
restent ouvertes.

## PRI-44/45 — Laboratoire et qualification

[Laboratoire CONFLUENTIA](confluentia.html) : réseau ramifié,
cycle carré, cycle volontairement incompatible et deux domaines
superposables ; angle et subdivisions de B réglables, projection
oblique, résidus, patches et nœuds communs, candidats AABB,
volume d'union si admissible. Quatre fichiers nécessaires :
HTML, dimensio.js, metrica.js et confluentia.js. Aucune boucle
automatique ni dépendance externe. Le dessin ne constitue pas
un solveur spatial.

PRI-EXP-07 : Node v22.16.0, commande
node --test tests/codex-dimensio.cjs tests/codex-metrica.cjs tests/codex-compositio-local.cjs tests/codex-confluentia.cjs
21/21 tests réussis, dont six nouveaux tests :
- graphe ramifié avec cycle carré, résidu nul, rejet d'un cycle incompatible ;
- permutation signée et inversion de paramètre, rejet de tangentes incompatibles ;
- partitions rationnelles pour 900 paires de subdivisions, exemple non conforme ;
- diagnostic de changement local et propagation des origines ;
- rejet des graphes déconnectés et faces dupliquées ;
- union de quatre cubes, superposition complète, domaine replié et refus d'obliquité.
Deux cubes coïncidents : somme=2, union=1, excès=1. Cycle carré :
somme=union=4. Interface 3x4 contre 5x6 : 56 patches, 6 nœuds communs.

Chromium/Playwright : cycle valide, cycle incompatible refusé,
superposition de deux cubes, refus de l'union oblique, largeur mobile
sans débordement horizontal et aucune erreur de page. Le test charge
le HTML et les trois scripts en ligne dans le même document ;
le déploiement GitHub Pages et le chargement externe des scripts
n'ont pas été vérifiés. Capture contrôlée visuellement pour le cycle.
Pas de benchmark de performance, de campagne historique intégrale
ou de transfert aux frameworks.

## Registre

| ID | État |
|---|---|
| PRI-36/37 | Raccordements multi-orientés déclarés et graphes qualifiés |
| PRI-38/39 | Compatibilité des translations démontrée sous hypothèses ; rotations générales ouvertes |
| PRI-40 | Partition non conforme qualifiée ; transfert et identités globales ouverts |
| PRI-41 | Diagnostic après reconstruction ; invalidation incrémentale ouverte |
| PRI-42 | Balayage AABB implémenté ; hiérarchie spatiale ouverte |
| PRI-43 | Union orthogonale implémentée ; intersections générales et aire extérieure ouvertes |
| PRI-44 | Réseaux affines irréguliers par composition ; terrain général ouvert |
| PRI-45 | Laboratoire ciblé testé |

Suite publiée : [ANGULUS PRIMORDIALIS VI — COHAERENTIA](ANGULUS-PRIMORDIALIS-VI-COHAERENTIA.md) :
identités d'interface transversales aux cycles, compatibilité des
rotations, transfert conservatif sur partitions non conformes,
invalidation locale effective et hiérarchie de présélection.

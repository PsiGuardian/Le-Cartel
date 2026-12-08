# ANGULUS PRIMORDIALIS VI.2 — ROTATIO

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [COHAERENTIA](ANGULUS-PRIMORDIALIS-VI-COHAERENTIA.md).
Recherches mathématiques autonomes, sans hypothèse de dynamique physique.
Réutilise DIMENSIO, METRICA, CONFLUENTIA et COHAERENTIA.
Le synopsis, ELECTRA et le Livre III ne sont pas modifiés.

## PRI-47/48 — Rotations et translations relatives

Les deux opérations communes de CONFLUENTIA, facePair (correspondance
paramétrique et tangentes) et topology (validation, adjacence et arbre
couvrant), sont désormais factorisées et exportées. Le solveur à
orientations déjà déclarées reste une spécialisation de translation.
ROTATIO réutilise ces opérations pour des repères locaux tournants ;
il ne relance pas CONFLUENTIA.solve pour construire une seconde géométrie.
Les snapshots réalisés sont utilisables par les observateurs existants.

Pour deux tangentes indépendantes a,b d'une face, construire un repère
orthonormé direct F dont les colonnes sont x=a/|a|, z=(x cross b)/|x cross b|,
y=z cross x, rangées dans l'ordre x,y,z. Le code normalise aussi b avant
le produit vectoriel et refuse une face de sinus relatif <=1e-10.
Les tangentes de B sont d'abord réindexées par la permutation signée
de l'interface, et son ancre corrigée pour les paramètres inversés.
R=F_A F_B^T est une rotation propre (det R=+1 en arithmétique réelle).
Si les deux tangentes correspondantes ont la même matrice de Gram,
cette rotation unique les fait coïncider. Sinon le raccordement
rigide est impossible. La translation t=b_A-R*b_B aligne les ancres.
La vérification numérique porte sur les deux tangentes réalisées.

T=(R,t) agit par x -> Rx+t. Composition :
T1*T2=(R1 R2,t1+R1 t2). Inverse : (R^T,-R^T t).
Ces opérations attendent des rotations propres valides ; elles ne
valident pas un tenseur quelconque fourni directement par un appelant.
Les poses sont dérivées à partir des domaines admis par CONFLUENTIA.domain.
Les matrices relatives sont générales, non limitées aux permutations
signées. Les paramètres locaux des domaines restent ceux de DIMENSIO
et de CONFLUENTIA.

La racine est fixée à la pose identité. Chaque arête i->j impose
P_j=P_i*T_ij. La nécessité de la fermeture des cycles découle du
télescopage ordonné des transformations ; la suffisance découle
de la construction sur un arbre couvrant et du contrôle des arêtes
hors arbre. En arithmétique réelle, les chemins compatibles produisent
la même pose. Une rotation de cycle non identité ne se corrige pas
par une translation. En particulier, il ne faut pas additionner
les angles indépendamment des axes.

Les contrôles Float64 utilisent ||R_attendu-R_observé||_F et
||t_attendu-t_observé||_2, avec seuils distincts par défaut 1e-9.
Le seuil rotationnel est une norme matricielle, pas un angle en radians.
Les erreurs de tangentes, de poses et la dérive des produits de
matrices ne constituent pas une certification d'erreur globale.
Le solveur ne fait pas de relaxation des contraintes. Un raccordement
à une face dégénérée est refusé ; l'admission d'un volume replié dont
la face reste non dégénérée demeure possible. Aucune garantie de
non-interpénétration ou d'orientation extérieure opposée des solides.
Les tolérances absolues peuvent nécessiter une adaptation aux échelles.

## PRI-46 — Holonomie des identités paramétriques

Réutilisation de COHAERENTIA.identity, qui suit les identifications de
faces et refuse deux paramètres différents atteints dans un même
domaine. Sur le domaine cubique, toute composition de correspondances
admissibles sur un chemin de faces est une permutation signée de
coordonnées, avec éventuelles coordonnées constantes 0 ou 1.
Le domaine d'admission du chemin est déterminé par les strates
(coordinate fixée à 0, à 1 ou intérieure). Les 26 strates du bord
sont représentées par des échantillons exacts : chaque coordonnée
prend 0, 1, ou sa propre valeur intérieure parmi 1/7,2/7,3/7.
Ces trois valeurs et leurs compléments sont six valeurs distinctes,
différentes de 0 et 1. Pour une strate donnée, les valeurs admissibles
distinguent toutes les expressions coordonnées non identiques sur
cette strate. Les chemins admis pour un représentant sont les
mêmes que pour tout point de sa strate. Ainsi l'audit fini détecte
les conflits paramétriques de chemins dans cette famille restreinte
de correspondances ; il ne s'agit pas d'un audit de toute transformation
paramétrique non affine ni de la géométrie physique.

auditIdentities construit une vue de test avec subdivisions 7,
sans modifier les maillages réels. 26 requêtes par domaine, en
arithmétique rationnelle existante. Le coût de l'audit peut être
important (les requêtes réutilisent le parcours de COHAERENTIA),
mais il n'est exécuté qu'à la création d'une topologie fixe.
Le contrôle exclut les identifications non triviales de points
distincts d'un même domaine, même si elles pourraient être
intentionnelles dans d'autres topologies.

## PRI-50 — Mise à jour locale transactionnelle

solve valide une topologie connexe, fixe la racine, réalise les
relations et les poses, puis audite les identités.
update(state,domain) remplace un seul descripteur local existant,
sans changer l'identifiant ni les subdivisions. Les relations incidentes
sont recalculées ; les enfants dont l'arête d'arbre change sont examinés
dans l'ordre parent-enfant. Si une pose change, propager à ses enfants.
Les arêtes incidentes aux poses modifiées et les relations modifiées
sont vérifiées avant de retourner le nouvel état. Les arêtes non
touchées gardent leurs relations et poses déjà vérifiées.
Les nouveaux descripteurs réalisés sont reconstruits seulement
pour le domaine édité et ceux dont la pose a changé.
Un rejet ne modifie pas l'état précédent. Les valeurs sont à traiter
comme immuables par l'appelant ; les Map et les tableaux exposés
ne sont pas intégralement protégés contre une mutation extérieure.
Aucune transaction distribuée, concurrence ou horloge physique.
Le champ errors d'update contient les maxima sur les seules arêtes
recontrôlées, contrairement à solve/rebuild qui les calculent partout.
work dénombre les relations, poses, domaines et vérifications.
rebuild(state,domain) est une reconstruction géométrique complète
réutilisant la même topologie et l'audit paramétrique déjà validé ;
elle sert d'oracle de non-régression et de référence de benchmark.
Les copies superficielles de Map et du tableau de liens coûtent
encore O(V+E), même si les calculs géométriques ne concernent qu'une
feuille. Un changement de racine peut affecter tous les descendants.
Aucune économie générale d'énergie électrique n'est revendiquée.

## PRI-EXP-10 — Qualification

Node v22.16.0 :
node --test tests/codex-dimensio.cjs tests/codex-metrica.cjs tests/codex-compositio-local.cjs tests/codex-confluentia.cjs tests/codex-cohaerentia.cjs tests/codex-rotatio.cjs

31/31 tests réussis, dont cinq nouveaux :
- composition SE(3), non-commutativité et inverse ;
- face inclinée à 37 degrés, volume conservé sous rotation,
  intégration avec identité, index et observation de translation ;
- cycle carré, repères locaux distincts, ordre inverse des arêtes,
  rejet des défauts de rotation et de translation ; 104 échantillons
  d'identité sur quatre domaines ;
- cinq positions de modification sur une chaîne de 64 domaines,
  comparaison avec la reconstruction complète, partage des
  descripteurs inchangés, rejet sans mutation ;
- transaction cyclique compatible et incompatible, refus de face
  dégénérée et témoin d'holonomie paramétrique.

Les sources des cinq noyaux précédents ont été contrôlées par SHA Git
avant exécution. Le code CONFLUENTIA factorisé et ROTATIO ont été
testés ensemble. Pas de campagne CODEX historique intégrale,
ni de qualification visuelle ou de transfert aux frameworks.

## PRI-EXP-11 — Benchmark de reconstruction locale

node tests/benchmark-rotatio.cjs

Chaînes de 16,64,128 domaines. Modification de la première ou
dernière feuille, ouverture 90 -> 45 degrés. 200 opérations
indépendantes depuis le même état, trois échauffements, médiane
de sept mesures alternées. Les deux méthodes réutilisent la
topologie et l'audit d'identité. Les descripteurs de remplacement
sont préparés avant le chronométrage. Comparaison des poses
finales à une tolérance de 1e-9. Node v22.16.0.

| Domaines | Modification | Local ms | Complet ms | Relations recalculées | Poses recalculées | Domaines reconstruits |
|---:|---|---:|---:|---:|---:|---:|
|16|Feuille|3.149580|32.033970|1|1|1|
|16|Racine|19.498572|29.994732|1|15|16|
|64|Feuille|5.159313|124.638330|1|1|1|
|64|Racine|78.407066|129.464895|1|63|64|
|128|Feuille|6.719312|267.937578|1|1|1|
|128|Racine|161.004830|264.483051|1|127|128|

Les coûts complets sont V-1 relations, V-1 poses et V domaines
pour cette chaîne. Le benchmark inclut les copies et vérifications
de chaque transaction, mais exclut le refit du BVH, les collisions,
le rendu et la simulation physique. Cas local favorable : gain
environ 39.9 pour 128 domaines. Cas racine : environ 1.64.
Aucune extrapolation à des graphes arbitraires ou à un simulateur
complet. Les mesures d'intersection et d'union restent inchangées.

## Registre

| ID | État |
|---|---|
| PRI-46 | Audit des strates paramétriques implémenté dans le périmètre des faces signées |
| PRI-47/48 | Composition rigide et fermeture cyclique qualifiées sur cas ciblés |
| PRI-49 | Transfert scalaire existant inchangé |
| PRI-50 | Reconstruction géométrique locale et transaction à topologie fixe qualifiées ; copies globales restantes |
| PRI-51 | BVH existant compatible avec les vues réalisées ; refit non chronométré conjointement |
| PRI-52 | SAT existant conservé ; volume d'intersection oblique à développer |
| PRI-53 | Frontières extérieures générales à développer |
| PRI-54 | Invariants géométriques qualifiés sous hypothèses ; certification numérique ouverte |
| PRI-55 | 31 tests et benchmark géométrique ciblé ; qualification intégrée ouverte |

Suite publiée : [COHAERENTIA III — INTERSECTIO](ANGULUS-PRIMORDIALIS-VI-3-INTERSECTIO.md). Calculer les volumes
d'intersection de parallélépipèdes obliques par découpage convexe,
traiter les dégénérescences, puis reconstruire les frontières
extérieures sans double comptage. Comparer à des cas analytiques
et qualifier les erreurs numériques et les coûts. Ne pas remplacer
les diagnostics incertains par des volumes arbitraires.

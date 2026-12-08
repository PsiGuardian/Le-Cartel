# ANGULUS PRIMORDIALIS II — DIMENSIO

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [ANGULUS PRIMORDIALIS](ANGULUS-PRIMORDIALIS.md).
Recherche mathématique autonome dans Le-Cartel, indépendante du synopsis.
Le modèle ne déduit aucune nouvelle loi physique. ELECTRA et le Livre III
du CODEX restent inchangés.

## PRI-08 — Concordance et parcimonie dimensionnelle

Conservons les quatre directions unitaires H,V,U,W, avec H et V
orthogonales, H·U=cos(alpha), V·W=cos(beta), H·W=V·U=0.
Notons c=cos(alpha), s=sin(alpha), d=cos(beta), t=sin(beta).
Les composantes de U et W orthogonales à H,V ont respectivement
des normes |s| et |t|. Par Cauchy-Schwarz, leur produit scalaire k
satisfait |k|<=|st|. Si st est non nul, écrire k=rho*st.
Sinon k=0 et rho est indéterminé par les observations de cet état.
La convention d'orientation signée des ouvertures est celle du modèle I.

$$
G_\rho=\begin{pmatrix}
1&0&c&0\\0&1&0&d\\c&0&1&\rho st\\0&d&\rho st&1
\end{pmatrix},\qquad -1\le\rho\le1.
$$

Le complément de Schur du bloc identité est
S=[[s²,rho*s*t],[rho*s*t,t²]]. Il est positif semi-défini sur
le domaine retenu, par factorisation S=F F^T avec
F=[[s,0],[rho*t,sqrt((1-rho)(1+rho))*t]].
Donc G est une matrice de Gram réalisable, et

$$
\det G_\rho=s^2t^2(1-\rho^2),\quad
\operatorname{rang}(G_\rho)=2+\operatorname{rang}(S).
$$

- Si s=t=0 : rang 2.
- Si un seul sinus est non nul : rang 3.
- Si les deux sont non nuls : rang 3 pour |rho|=1, rang 4 sinon.

Les relations initiales n'imposent donc pas rho=1. Un postulat de
parcimonie (minimiser le rang parmi les réalisations compatibles)
sélectionne |rho|=1 lorsque les deux ouvertures sont non dégénérées.
La concordance positive des directions auxiliaires signées sélectionne
rho=1. Pour cette réalisation, les plans engendrés par H et la
direction auxiliaire, et par V et la même direction auxiliaire,
partagent une droite et ont un angle dièdre de 90 degrés. Leur
orthogonalité résulte alors de H·V=0. Ces conclusions sont conditionnelles :
le principe de parcimonie et le choix de concordance ne sont pas
déduits de l'état replié. Une évolution temporelle de rho reste ouverte ;
le laboratoire le fixe au début de chaque expérience.

## PRI-09 — Distances et mesures

Pour des coefficients de branches x,y dans R^4, la distance induite
est sqrt((x-y)^T G (x-y)). C'est une pseudo-distance sur les
coefficients et une distance sur leur quotient par ker(G).
Pour deux déplacements a,b, l'aire du parallélogramme est la racine
du déterminant de leur Gram 2x2. Pour trois déplacements, le volume
3-dimensionnel est la racine du déterminant de leur Gram 3x3.
Ces formules résultent de l'identité de Gram ; dans une réalisation,
Cauchy-Binet permet de calculer ces mesures par la norme des mineurs
d'ordre 2 ou 3. Pour H,V,U unitaires, le volume vaut |sin(alpha)|.
Il ne s'agit pas d'un volume rempli et aucune distribution de matière
n'est introduite. Les coefficients des points et longueurs sont des
données supplémentaires ; les angles seuls ne représentent pas
toutes les positions indépendantes de l'espace.

Le noyau logiciel utilise une factorisation explicite R telle que
G=R R^T en arithmétique réelle, les lignes étant les branches :
H=(1,0,0,0), V=(0,1,0,0), U=(c,0,s,0),
W=(0,d,rho*t,sqrt((1-rho)(1+rho))*t).
Ces coordonnées sont des grandeurs dérivées, non l'état primordial.
La distance se calcule sur la différence des coefficients, puis par
la norme de sa réalisation ; les mesures utilisent les mineurs.
Il n'y a pas de garantie Float64 universelle pour des valeurs extrêmes,
des produits de mineurs débordants ou des angles sous-normaux.

## PRI-10/12 — Repliement, rang et mémoire

À rho=1, alpha=beta=90 degrés, U et W coïncident et H,V,U
sont orthogonaux. Le retour à alpha=beta=0 redonne le rang 2,
sans supprimer les étiquettes des branches ni l'historique.
Une perte de rang est une perte de discernabilité dans la métrique,
pas nécessairement une perte d'information de l'état complet.
L'inversion des ouvertures restaure la géométrie si les mêmes angles
et la même concordance sont retrouvés, mais ne renverse ni l'ère
ni le temps. La réversibilité d'une dynamique physique n'est pas établie.

Chaque transition clôt une ère de durée finie strictement positive.
La durée peut varier sans modifier la suite des angles. Il n'y a
ni échéance automatique ni boucle de simulation cachée.
Le temps est une somme Float64 ; un incrément perdu par arrondi est
refusé. L'historique est conservé en mémoire pendant l'expérience,
non persisté après rechargement. Sa copie et son affichage coûtent
O(n) par transition dans ce prototype. Le rang annoncé est celui de
la factorisation paramétrique évaluée : aux valeurs extrêmes,
arrondis et sous-flux peuvent altérer la classification.

## PRI-11 — Énergie : indétermination

Les mêmes états géométriques peuvent recevoir des potentiels
différents, par exemple zéro ou K*(1-cos(alpha)) pour K>0.
La géométrie ne sélectionne aucun de ces potentiels et ne fixe pas
le coefficient K, une inertie, ni une loi de dissipation. Les durées
d'ère ne définissent pas une trajectoire continue entre les états.
Aucune énergie physique n'est calculée ou imposée dans DIMENSIO.

## PRI-13/14 — Comparaison numérique et coût

PRI-EXP-02 (Angle, Symétrie, Perte) :
pour alpha=1e-8 degré, beta=0, rho=1, H et U unitaires,
sqrt(2-2*cos(alpha)) retourne 0 en Float64, alors que le calcul
factorisé retourne 1.7453292519943295e-10. Cela motive la
factorisation ; aucune certification d'erreur globale n'est revendiquée.

PRI-EXP-03 (Temps, Perte, Énergie) :
Node v22.16.0, une géométrie fixe alpha=15°, beta=35°, rho=.5,
20 000 vecteurs x_i=(sin(i),cos(.3i),sin(.7i),cos(.2i)).
Normes comparées par forme quadratique Gram, distance factorisée
avec validation des entrées, et norme de coordonnées dérivées
précalculées. Cinq échauffements, médiane de neuf mesures.
Écart maximal observé Gram/facteur 8.881784197001252e-16.
Médianes observées : 0.609 ms (Gram), 5.268 ms (facteur),
1.208 ms (coordonnées précalculées). Le dernier temps exclut
la construction des coordonnées ; la comparaison inclut des
différences de validation et d'allocation. Aucun gain CPU
général démontré ; aucune mesure d'énergie consommée.
Les états, allocations et contraintes de simulation réelle
devront être comparés à résultat équivalent.

## PRI-15 — Laboratoire

[DIMENSIO](dimensio.html) est un laboratoire HTML/SVG autonome sans
dépendance externe, utilisant le même noyau que les tests Node.
Deux fichiers nécessaires : dimensio.html et dimensio.js.
Le dessin est une projection 2D et n'est pas une preuve de rang.
Il expose le rang paramétrique, les profondeurs relatives, la
matrice de Gram, une distance, une aire, un volume et l'historique.
Réglages : concordance au départ, incréments H/V indépendants,
durée à chaque transition et repliement explicite.

Qualification :
- node --test tests/codex-dimensio.cjs : 5/5 tests, dont 3125 cas
  d'angles et de concordance et 625 contrôles de mesures
  (grilles partiellement recouvrantes).
- Chromium/Playwright : ère 0, ère 6 au temps 21 (durées 1..6),
  repliement ère 7, rang 4, rejet durée nulle, aucune erreur JS ;
  captures desktop et mobile. Le navigateur de test refusant
  file://, le HTML et son script exact ont été chargés en ligne
  dans le même document par le banc de test. L'accès GitHub Pages
  et l'ouverture file:// sur une machine utilisateur restent à vérifier.
- Pas de test intégral des CODEX historiques ni de transfert aux
  frameworks ; le noyau et les fichiers existants restent indépendants.

## Registre

| ID | État |
|---|---|
| PRI-08 | Résultat conditionnel démontré ; postulat de parcimonie explicite |
| PRI-09 | Mesures implémentées et testées ; surfaces continues ouvertes |
| PRI-10 | Repliement avec mémoire implémenté ; dynamique réversible ouverte |
| PRI-11 | Indétermination identifiée ; loi physique non définie |
| PRI-12 | Classification de rang démontrée sous hypothèses ; transitions continues ouvertes |
| PRI-13 | Comparaison locale numérique effectuée |
| PRI-14 | Microbenchmark exploratoire ; économie générale non établie |
| PRI-15 | Prototype interactif qualifié sur cas ciblés |

Suite publiée : [ANGULUS PRIMORDIALIS III · METRICA](ANGULUS-PRIMORDIALIS-III-METRICA.md) — étudier la continuité
de la métrique, la préservation des identités lors des dégénérescences,
la reconstruction de formes et la comparaison à géométrie équivalente.

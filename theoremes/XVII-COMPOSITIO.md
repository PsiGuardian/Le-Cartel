# CODEX XVII — COMPOSITIO

## Composition des symétries et réduction des systèmes couplés

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [XV — ORBITA](XV-ORBITA.md), [XV.1 — VECTORIALIS](XV.1-ORBITA-VECTORIALIS.md), [XVI — STABILITAS](XVI-STABILITAS.md).

## 1. Systèmes indépendants

Soient $s$ systèmes d'espaces d'états $V_i$, chacun muni d'une action de groupe $T_i:G_i\to\operatorname{Bij}(V_i)$ et d'une évolution déterministe $F_i$ telle que $F_i T_i(g_i)=T_i(g_i)F_i$.

Sur $V=\prod_i V_i$, définissons $G=\prod_i G_i$, $T(g)X=(T_i(g_i)x_i)_i$ et $F(X)=(F_i(x_i))_i$.

**Théorème.** $F$ est équivariante sous $G$. Les états invariants sont exactement le produit des états invariants de chaque système. Les évolutions réduites peuvent être exécutées indépendamment.

**Preuve.** Composante par composante,

$$
(F(T(g)X))_i=F_i(T_i(g_i)x_i)=T_i(g_i)F_i(x_i)=(T(g)F(X))_i.
$$

L'invariance de $X$ sous tous les $g$ équivaut à celle de chaque $x_i$ sous son groupe, en prenant les identités dans les autres composantes. La conservation temporelle découle de VIII. Si $P_i$ et $J_i$ reconstruisent et extraient les états invariants, $P=\prod_iP_i$ et $J=\prod_iJ_i$ donnent $F(Py)=Pf(y)$ avec $f_i=J_i F_i P_i$.

Dans des espaces vectoriels de dimensions finies $N_i$, les dimensions invariantes $q_i$ s'additionnent :

$$
N=\sum_i N_i,\qquad q=\sum_i q_i.
$$

Pour des réseaux scalaires disjoints, les nombres d'orbites s'additionnent également. Le facteur idéal de réduction des inconnues vaut $N/q$ si $q>0$ ; ce n'est pas une accélération CPU garantie. Il ne faut pas multiplier les réductions des systèmes disjoints. Un réseau construit sur un produit cartésien d'indices est un autre objet : ses orbites sous l'action produit sont les produits des orbites des facteurs, et leur nombre est alors le produit des nombres d'orbites.

## 2. Systèmes couplés

Soient désormais des espaces vectoriels et des actions linéaires. L'évolution complète est $\Phi=F+C$, où $C$ représente la contribution du couplage. Les opérateurs peuvent dépendre du temps, auquel cas les conditions suivantes doivent être satisfaites à chaque étape pertinente.

Définissons

$$
H=\{g\in G:C(T(g)X)=T(g)C(X)\text{ pour tout }X\}.
$$

**Théorème.** $H$ est un sous-groupe et $\Phi$ est équivariante sous $H$. Il s'agit du groupe exact des symétries de $\Phi$ à l'intérieur de $G$, puisque $F$ est déjà équivariante sous $G$.

**Preuve.** L'identité, les compositions et les inverses commutent avec $C$ dès lors que les transformations considérées commutent avec lui. Pour $g\in H$,

$$
\Phi(T(g)X)=F(T(g)X)+C(T(g)X)=T(g)\Phi(X).
$$

Réciproquement, si $\Phi$ commute avec $T(g)$, soustraire l'égalité d'équivariance de $F$ donne celle de $C$.

Après perturbation, intersecter $H$ avec le stabilisateur de l'état initial et les symétries de toutes les règles ultérieures, conformément à XVI. Pour une loi non additive ou un couplage modifiant directement les règles, vérifier l'équivariance de $\Phi$ elle-même.

![Composition de deux réseaux](../illustrations/codex-xvii-compositio.svg)

## 3. Projection des symétries résiduelles

Notons $\pi_i:H\to G_i$ la projection sur le groupe du système $i$. L'action est toujours composante par composante.

**Proposition.**

$$
\operatorname{Fix}_V(H)=\prod_i\operatorname{Fix}_{V_i}(\pi_i(H)).
$$

**Preuve.** $X$ est fixé par tout $h\in H$ exactement lorsque chaque $x_i$ est fixé par toutes les composantes $\pi_i(h)$. Ces composantes parcourent précisément $\pi_i(H)$.

En particulier, si $\pi_i(H)=G_i$ pour chaque $i$, alors

$$
\operatorname{Fix}_V(H)=\operatorname{Fix}_V(G)
$$

même si $H$ est strictement plus petit que $G$.

C'est le cas d'un sous-groupe diagonal $H=\{(g,g):g\in G_0\}$ de $G_0\times G_0$. Il conserve les mêmes espaces invariants pour les états composés, tout en imposant que les transformations des deux systèmes soient coordonnées. Le couplage peut donc supprimer des symétries indépendantes sans augmenter le nombre d'inconnues. Cela ne rend pas les évolutions indépendantes : les équations réduites peuvent rester couplées.

## 4. Opérateurs linéaires et reconstruction

Pour un opérateur linéaire complet $A=(A_{ij})$ par blocs, l'équivariance sous $H$ équivaut aux conditions

$$
A_{ij}T_j(g_j)=T_i(g_i)A_{ij}
\quad\text{pour tout }g\in H\text{ et tous }i,j.
$$

Cette équivalence s'obtient par identification des blocs de $AT(g)=T(g)A$.

Choisissons les reconstructions $P_i$ des espaces invariants sous les groupes projetés et leurs inverses d'extraction $J_i$ sur les images. Pour $P=\operatorname{diag}(P_i)$ et $J=\operatorname{diag}(J_i)$, l'invariance de l'image de $P$ sous $A$ donne

$$
B=JAP,\qquad AP=PB,\qquad B_{ij}=J_i A_{ij}P_j.
$$

Par récurrence, $A^n P=PB^n$. Les blocs hors diagonale sont les interactions réduites ; ils ne sont pas supprimés. Pour un opérateur linéaire variable, utiliser les produits ordonnés correspondants. Pour des évolutions non linéaires équivariantes, $f=J\Phi P$ remplace $B$.

## 5. Conservation des échanges

Si chaque système possède un bilan énergétique $E_i$ et que les échanges internes au système composé sont comptabilisés par des quantités $q_{ij}$ émises par $i$ et reçues par $j$, alors

$$
\Delta E_i=s_i+\sum_{j\ne i}(q_{ji}-q_{ij}),
\qquad \Delta\sum_iE_i=\sum_i s_i,
$$

où $s_i$ représente le bilan des échanges extérieurs. La preuve est l'annulation des flux internes (XII — TRANSMISSIO).

Les états reconstruits doivent conserver leurs multiplicités, orientations et unités (XV, XV.1). La réduction préserve ainsi les bilans que l'évolution complète conserve, mais l'équivariance seule ne prouve aucune conservation physique. Pour des énergies d'interaction, inclure explicitement leur stockage dans le bilan sans double comptage.

## 6. Exemple : deux anneaux hexagonaux

Deux anneaux $A,B$ à six sommets chacun, numérotés de 0 à 5. Chaque sommet est relié à ses deux voisins. Au couplage, on ajoute une liaison entre les sommets de même numéro des deux anneaux. Les échanges simultanés suivent la règle illustrative

$$
x_i'=x_i+\frac14\sum_{j\sim i}(x_j-x_i).
$$

La règle est une combinaison convexe ; sur ce graphe non orienté, le total est conservé. Chaque anneau indépendant possède 12 transformations diédriques. Dans le groupe candidat $D_6\times D_6$ (qui distingue les deux anneaux), les 144 transformations respectent le graphe indépendant. Après couplage, une permutation préserve les liaisons inter-anneaux si et seulement si elle applique la même permutation aux deux anneaux : il reste exactement 12 transformations diagonales. Les permutations qui échangent les deux anneaux ne sont pas incluses dans ce groupe candidat.

Avec tous les sommets de $A$ à 1 et ceux de $B$ à 0, l'énergie totale vaut 6. Deux inconnues suffisent, même après couplage :

$$
a'=\frac{3a+b}{4},\qquad b'=\frac{a+3b}{4}.
$$

D'où $a_n=(1+2^{-n})/2$, $b_n=(1-2^{-n})/2$, et $6a_n+6b_n=6$.

Si une unité est transférée du sommet 3 de $A$ au sommet 0 de $A$, son état devient $(2,1,1,0,1,1)$ ; $B$ reste initialement nul. La réflexion autour des sommets 0 et 3 subsiste. Les classes de chaque anneau deviennent $\{0\},\{1,5\},\{2,4\},\{3\}$. Le système couplé possède huit inconnues représentatives ; sans couplage, cette même perturbation autoriserait quatre représentants pour $A$ et un pour $B$.

Pour les quatre représentants $x=(x_0,x_1,x_2,x_3)$ d'un anneau et ceux $y$ de l'autre,

$$
4x'=(x_0+2x_1+y_0,\ x_1+x_0+x_2+y_1,\ x_2+x_1+x_3+y_2,\ x_3+2x_2+y_3).
$$

La seconde équation s'obtient en échangeant $x$ et $y$.

| Configuration | Symétries garanties dans le groupe candidat | Inconnues | Réduction idéale |
|---|---:|---:|---:|
| Anneaux indépendants, uniformes | 144 | 2/12 | 83,33 % |
| Anneaux couplés, uniformes par anneau | 12 | 2/12 | 83,33 % |
| Anneaux couplés, perturbation décrite | 2 | 8/12 | 33,33 % |

## 7. Vérification reproductible

Le [script Node.js](../tests/codex-xvii-compositio.cjs) compare l'évolution complète et les équations réduites, sur les étapes 0 à 32 incluses pour chacune des trois configurations. Les calculs utilisent des entiers arbitraires avec dénominateur commun $4^n$.

Résultat lors de la qualification de l'algorithme de test : **99/99 états exactement identiques** ; positivité, conservation du total égal à 6, conservation des symétries initialement certifiées et comptage des symétries du graphe vérifiés. Ce test porte sur le réseau illustratif, pas sur HYDROS ou ELECTRA. Il ne mesure aucun gain CPU.

## 8. Application et limites

- HYDROS : exploiter les symétries compatibles des milieux et des interfaces ; conserver les interactions entre sous-domaines.
- MORPHOS : composer des structures réduites sans confondre les groupes indépendants et les groupes coordonnés.
- COUPLING : certifier les contrats et synchronisations ; une différence d'horloge ou un événement d'interface peut invalider une symétrie.
- ZETA : partager une résolution seulement lorsque les états complets et les règles, y compris les échanges d'information, sont équivalents.

Le calcul du groupe maximal, la reconstruction et les communications peuvent dépasser l'économie attendue. Un sous-groupe certifié moins coûteux reste valide. La pression elliptique conserve ses dépendances globales. La réduction n'implique ni autonomie physique des sous-domaines ni existence d'une nouvelle dimension.

## 9. Formulation et statut

> La composition de systèmes symétriques permet de conserver leurs réductions tant que leurs échanges respectent les équivalences nécessaires. Une réduction des symétries indépendantes n'entraîne pas nécessairement une augmentation du nombre d'inconnues.

**Statut :** démontré sous hypothèses. Résultats issus des actions de groupes, espaces invariants et opérateurs équivariants établis ; aucune revendication de nouveauté mathématique. Exemple qualifié en arithmétique exacte, intégration et performances des frameworks non qualifiées.

[Registre](README.md) · Prochain développement : XVIII — PROJECTIO.

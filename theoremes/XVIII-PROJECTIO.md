# CODEX XVIII — PROJECTIO

## Extraction de la symétrie et séparation orthogonale des différences

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [IX — INVARIANTIA](IX-XIV.md), [XV — ORBITA](XV-ORBITA.md), [XV.1 — ORBITA VECTORIALIS](XV.1-ORBITA-VECTORIALIS.md), [XVI — STABILITAS](XVI-STABILITAS.md).

## 1. Hypothèses et énoncé

Soit $V$ un espace euclidien réel de dimension finie, $G$ un groupe fini, et $T:G\to O(V)$ une représentation linéaire orthogonale. L'action doit respecter le produit scalaire choisi, éventuellement pondéré par les masses ou volumes.

Définissons l'opérateur de moyenne du groupe (opérateur de Reynolds) :

$$
P_G=\frac1{|G|}\sum_{g\in G}T_g.
$$

**Théorème.** $P_G$ est la projection orthogonale sur le sous-espace invariant $W_G=\{x:T_gx=x,\ \forall g\in G\}$. Tout état se décompose de manière unique en

$$
x=s+d,\qquad s=P_Gx,\qquad d=(I-P_G)x,
$$

avec $s\in W_G$, $d\in W_G^\perp$. La partie $s$ est l'état invariant le plus proche de $x$ dans la norme choisie.

![Décomposition d'un état en symétrie et différences](../illustrations/codex-xviii-projectio.svg)

## 2. Démonstration

Pour tout $h\in G$, la multiplication $g\mapsto hg$ permute $G$. Ainsi

$$
T_hP_G=\frac1{|G|}\sum_g T_{hg}=P_G.
$$

L'image est donc invariante. Réciproquement, pour $w\in W_G$, chaque terme $T_gw=w$, donc $P_Gw=w$. Ainsi $\operatorname{im}P_G=W_G$ et $P_G^2=P_G$.

L'orthogonalité de l'action donne $T_g^*=T_{g^{-1}}$. L'inversion permutant les éléments du groupe,

$$
P_G^*=\frac1{|G|}\sum_g T_{g^{-1}}=P_G.
$$

Une projection idempotente et autoadjointe est orthogonale. En particulier, $P_Gd=0$ et $\langle s,d\rangle=0$.

Pour tout $w\in W_G$, le théorème de Pythagore donne

$$
\|x-w\|^2=\|d\|^2+\|s-w\|^2.
$$

Le minimum unique est atteint en $w=s$. Ceci démontre l'optimalité de la projection dans la norme retenue, et non une optimalité parmi tous les modèles possibles.

## 3. Mesure exacte de la différence et conservation

$$
\|x\|^2=\|P_Gx\|^2+\|(I-P_G)x\|^2.
$$

La quantité $\delta_G(x)=\|d\|$ mesure exactement la distance à l'espace invariant. Une autre expression est

$$
\delta_G(x)^2=\frac1{2|G|}\sum_{g\in G}\|x-T_gx\|^2.
$$

**Preuve.** Développer les carrés et utiliser $\|T_gx\|=\|x\|$ donne $\|x\|^2-\langle x,P_Gx\rangle=\|d\|^2$.

Pour toute forme linéaire invariante $\ell$ (c'est-à-dire $\ell T_g=\ell$), on a $\ell(P_Gx)=\ell(x)$ et $\ell(d)=0$, directement par moyenne. Pour des stocks scalaires et une action par permutations, la somme et la non-négativité sont donc préservées par projection. Le résidu signé n'est pas un stock physique.

Pour des vitesses dans un produit scalaire massique invariant, l'énergie cinétique quadratique satisfait $E_c(x)=E_c(s)+E_c(d)$. Supprimer $d$ retire alors réellement cette contribution cinétique de la représentation ; sa valeur doit être comptabilisée si le modèle impose la conservation de l'énergie. Pour un champ de stocks, la norme quadratique n'est pas en général l'énergie physique : ne pas confondre dispersion, énergie et erreur numérique.

## 4. Évolution linéaire équivariante

Soit $A:V\to V$ linéaire, tel que $AT_g=T_gA$ pour tout $g$. En sommant ces égalités,

$$
AP_G=P_GA.
$$

Il en résulte que $A$ préserve séparément $W_G$ et son complément orthogonal. Pour $x_{n+1}=A_nx_n+f_n$, avec chaque $A_n$ linéaire équivariant,

$$
s_{n+1}=A_ns_n+P_Gf_n,\qquad
d_{n+1}=A_nd_n+(I-P_G)f_n.
$$

Les deux équations sont indépendantes ; leurs solutions se recombinent exactement. La partie symétrique peut utiliser ORBITA, et la partie différentielle peut utiliser une autre représentation compatible. En l'absence de source différentielle, si $\|A_n|_{W_G^\perp}\|\le L_n$, alors

$$
\|d_n\|\le\left(\prod_{j=0}^{n-1}L_j\right)\|d_0\|.
$$

Avec sources différentielles, appliquer la récurrence de VIII. Une symétrie n'implique pas que les différences décroissent ; il faut une propriété de stabilité supplémentaire. Une perturbation globalement distribuée ne devient pas locale du seul fait de cette décomposition.

## 5. Limite essentielle : non-linéarité

Une règle déterministe non linéaire équivariante $F$ préserve $W_G$, mais ne commute pas nécessairement avec $P_G$.

Contre-exemple : sur $\mathbb R^2$, le groupe échange les deux coordonnées, $F(x_1,x_2)=(x_1^2,x_2^2)$ et $x=(0,2)$. Alors $P_Gx=(1,1)$, $F(P_Gx)=(1,1)$ tandis que $P_GF(x)=(2,2)$.

La décomposition exacte reste

$$
s'=P_GF(s+d),\qquad d'=(I-P_G)F(s+d),
$$

mais les équations ne sont plus indépendantes. Si $F$ est $L$-lipschitzienne et équivariante, alors $F(s)\in W_G$ et

$$
\|P_GF(s+d)-F(s)\|\le L\|d\|,
\qquad
\|(I-P_G)F(s+d)\|\le L\|d\|.
$$

Ces bornes résultent de la contractivité des projections orthogonales appliquées à $F(s+d)-F(s)$. Elles contrôlent l'omission du résidu pour un pas ; sur plusieurs pas, propager les erreurs selon VIII et XIV. La convection non linéaire de Navier–Stokes ne doit pas être traitée comme un opérateur linéaire commutant avec la moyenne.

## 6. Raffinement par sous-groupes

Soit $H\subseteq G$ un sous-groupe. Alors $W_G\subseteq W_H$. Les projections orthogonales vérifient

$$
P_HP_G=P_GP_H=P_G.
$$

La première égalité suit de l'inclusion ; la seconde s'obtient par passage aux adjoints. Ainsi

$$
\|x-P_Gx\|^2
=\|x-P_Hx\|^2+\|P_Hx-P_Gx\|^2.
$$

Les deux différences sont orthogonales car la première appartient à $W_H^\perp$ et la seconde à $W_H$. Le relâchement d'une symétrie ne peut donc augmenter l'erreur de meilleure approximation. Cela complète STABILITAS : on peut subdiviser les classes en fonction du résidu effectivement admissible, sans prétendre que le groupe optimal soit facile à trouver.

## 7. Exemple calculé : anneau hexagonal

Prenons $x=(4,1,0,1,0,0)$ et le groupe diédral $D_6$ agissant par permutation des six sommets.

$$
s=(1,1,1,1,1,1),\qquad d=(3,0,-1,0,-1,-1).
$$

Le total scalaire est 6 ; $\|x\|^2=18$, $\|s\|^2=6$, $\|d\|^2=12$.

L'évolution illustrative est

$$
x_i'=\frac{2x_i+x_{i-1}+x_{i+1}}4
$$

avec indices modulo 6. L'opérateur commute avec les rotations et réflexions de l'anneau. Il est une matrice doublement stochastique non négative ; par convexité du carré et sommation, $\|Ax\|^2\le\|x\|^2$. Il conserve les stocks non négatifs et leur somme. La partie symétrique est fixe et la différence est non expansive.

| Étape | Norme quadratique de la différence |
|---:|---:|
| 0 | 12 |
| 1 | 2,875 |
| 2 | 1,3984375 |
| 4 | 0,433929443359375 |
| 8 | 0,04343124991282821 |
| 32 | environ 4,3726323e-8 |

La baisse observée est propre à ce modèle diffusif. Ce n'est pas une loi générale de l'énergie ni une simulation d'ELECTRA.

## 8. Qualification vectorielle

Un carré et son centre portent cinq vecteurs polaires plans, soit dix composantes. Les huit actions du groupe diédral $D_4$ combinent permutations des points et matrices de rotation/réflexion signées exactes. La projection a pour image la droite des champs radiaux de même amplitude aux sommets, nuls au centre. L'espace invariant possède donc une seule dimension sur dix, conformément à XV.1.

Le [script reproductible Node.js](../tests/codex-xviii-projectio.cjs) vérifie, en entiers arbitraires avec dénominateurs communs, 33 états scalaires (étapes 0 à 32) : idempotence, résidu dans le noyau, orthogonalité, reconstruction, identité de Pythagore, commutation, somme, positivité et borne de norme. Sur les dix vecteurs de la base canonique du cas vectoriel, il vérifie l'idempotence, l'image de rang un et l'autoadjonction (100 produits scalaires de base). Toutes ces vérifications ont réussi dans l'exécution de qualification. Elles illustrent la preuve générale sans s'y substituer.

## 9. Application aux frameworks et limites

- HYDROS : extraire les parties invariantes de champs scalaires, vectoriels ou tensoriels ; mutualiser les opérateurs linéaires compatibles et suivre les résidus. Vérifier les conditions aux limites, les opérateurs discrets et les produits scalaires physiques.
- MORPHOS : mesurer les écarts géométriques après mise en correspondance des points, sans supposer que toutes les géométries possèdent des correspondances valides.
- COUPLING : propager les invalidations lorsque les symétries, les entrées ou les bornes changent.
- ZETA : utiliser une projection seulement si les états concernés admettent un espace et une norme pertinents ; préserver l'information individuelle nécessaire.

Pour une action par permutations sur des stocks scalaires, le calcul de la moyenne de groupe se réduit à une moyenne par orbite : inutile d'énumérer tout le groupe. Pour les vecteurs, les transformations et contraintes des stabilisateurs doivent être prises en compte. Le calcul du résidu complet peut lui-même coûter cher ; une représentation compacte ou un certificat approprié est nécessaire pour gagner du temps. Aucun gain CPU n'est garanti ni mesuré ici.

## 10. Formulation et statut

> Toute organisation admet une partie symétrique relativement à un groupe d'isométries choisi, et une différence orthogonale. La première peut être mutualisée ; la seconde doit être conservée ou approximée sous une borne d'erreur démontrée. Leur évolution indépendante n'est garantie que lorsque les opérateurs respectent la décomposition.

**Statut :** démontré sous hypothèses. Fondé sur l'opérateur de Reynolds et les projections orthogonales, notions mathématiques établies. Exemple qualifié en arithmétique exacte ; aucune revendication de nouveauté mathématique, aucune qualification des performances ou du code des frameworks.

[Registre](README.md) · Prochain développement : XIX — DISSYMMETRIA.

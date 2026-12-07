# CODEX XIX — DISSYMMETRIA

## Mesure, propagation et anticipation des ruptures de symétrie

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [XIV — TEMPUS](IX-XIV.md), [XVI — STABILITAS](XVI-STABILITAS.md), [XVIII — PROJECTIO](XVIII-PROJECTIO.md).

## 1. Hypothèses et mesure

Soit $V$ un espace euclidien réel de dimension finie, muni d'une action orthogonale d'un groupe fini $G$. On reprend la projection orthogonale $P=P_G$ sur l'espace invariant $W$ de PROJECTIO, et $Q=I-P$.

Pour une évolution déterministe $x_{n+1}=F_n(x_n)$, posons

$$
s_n=Px_n,\qquad d_n=Qx_n,\qquad \delta_n=\|d_n\|.
$$

La dissymétrie $\delta_n$ mesure exactement la distance à $W$ dans la norme choisie. Elle n'est ni une perte énergétique physique ni, en général, l'erreur cumulée d'une simulation réduite.

## 2. Théorème — Production et amplification

Supposons disponibles des majorants non négatifs $a_n,b_n$ vérifiant, pour les états considérés,

$$
\|Q(F_n(s_n+d_n)-F_n(s_n))\|\le a_n\|d_n\|,
\qquad \|QF_n(s_n)\|\le b_n.
$$

Alors

$$
\boxed{\delta_{n+1}\le a_n\delta_n+b_n.}
$$

**Preuve.** Par linéarité de $Q$ et inégalité triangulaire,

$$
\|QF_n(s_n+d_n)\|\le
\|Q(F_n(s_n+d_n)-F_n(s_n))\|+\|QF_n(s_n)\|.
$$

Le premier terme mesure l'influence d'une différence préexistante ; le second mesure la production de différence à partir d'un état invariant. Un majorant Lipschitz de $F_n$ fournit un choix admissible de $a_n$, puisque $\|Q\|\le1$. Une borne transverse spécifique peut être plus précise.

Si $F_n$ est équivariante, elle préserve $W$ ; on peut donc prendre $b_n=0$. En revanche, $a_n$ peut être supérieur à 1. Une règle symétrique n'implique pas la stabilité des perturbations.

Pour $s\in W$, l'identité de PROJECTIO donne une mesure du défaut d'équivariance sur cet état :

$$
\|QF_n(s)\|^2=
\frac1{2|G|}\sum_{g\in G}
\|F_n(T_gs)-T_gF_n(s)\|^2.
$$

En effet, $T_gs=s$. Cette identité ne permet pas de déduire un majorant global à partir d'un échantillon isolé.

## 3. Propagation dans le temps

Par récurrence, avec produits vides égaux à 1,

$$
\delta_n\le
\left(\prod_{j=0}^{n-1}a_j\right)\delta_0+
\sum_{k=0}^{n-1}b_k\prod_{j=k+1}^{n-1}a_j.
$$

Pour des majorants constants $a,b\ge0$, cela donne

$$
\delta_n\le
\begin{cases}
a^n\delta_0+b(1-a^n)/(1-a),&a\ne1,\\
\delta_0+nb,&a=1.
\end{cases}
$$

Si $a<1$, la borne tend vers $b/(1-a)$ ; si $b=0$, elle tend vers zéro. Si $a=1$, elle peut croître linéairement. Si $a>1$, elle peut croître exponentiellement. Ces affirmations portent sur la borne et non sur la croissance effective de toute trajectoire.

![Propagation de trois enveloppes de dissymétrie](../illustrations/codex-xix-dissymmetria.svg)

## 4. Opérateurs linéaires

Pour $F_n(x)=A_nx+f_n$, la décomposition exacte est

$$
\begin{aligned}
s_{n+1}&=PA_nP s_n+PA_nQ d_n+Pf_n,\\
d_{n+1}&=QA_nP s_n+QA_nQ d_n+Qf_n.
\end{aligned}
$$

On peut choisir $a_n=\|QA_nQ\|$ et $b_n\ge\|QA_nP s_n+Qf_n\|$. Si $A_n$ commute avec $P$, les deux blocs croisés sont nuls. Si de plus $f_n$ est invariant, il n'y a pas de production de dissymétrie. Cette formulation distingue les interactions transverses de la dynamique symétrique.

## 5. Corollaire — Influence quadratique des perturbations

Supposons maintenant $F$ équivariante et différentiable sur un voisinage invariant de $s\in W$. Pour $d\in W^\perp$, supposons que le segment $s+td$, $0\le t\le1$, est dans le domaine, et que

$$
\|DF(s+td)-DF(s)\|\le Mt\|d\|.
$$

Alors

$$
\boxed{\|PF(s+d)-F(s)\|\le\frac M2\|d\|^2.}
$$

**Preuve.** Différencier $F(T_gx)=T_gF(x)$ en $s=T_gs$ donne $DF(s)T_g=T_gDF(s)$. Le dérivé commute donc avec $P$. Comme $Pd=0$, on a $PDF(s)d=DF(s)Pd=0$. Le développement avec reste intégral donne

$$
F(s+d)-F(s)=DF(s)d+
\int_0^1[DF(s+td)-DF(s)]d\,dt.
$$

Appliquer $P$, utiliser sa contractivité et intégrer $Mt\|d\|^2$ établit la borne.

Ainsi la différence peut influencer la partie symétrique seulement au second ordre, sous ces hypothèses. Cela ne signifie pas que la perturbation elle-même est du second ordre, ni qu'elle puisse être supprimée. Sans équivariance ou régularité suffisante, un terme du premier ordre peut subsister.

Exemple : pour l'échange des deux coordonnées, $F(x,y)=(x^2,y^2)$, $x=s+d$, $y=s-d$ en notation moyenne/demi-différence. Alors la nouvelle moyenne vaut $s^2+d^2$ et la nouvelle demi-différence $2sd$. La correction de moyenne est exactement quadratique.

## 6. Échéance de raffinement et distinction des erreurs

Soit $D_0\ge\delta_0$ et $D_{n+1}=a_nD_n+b_n$ avec des majorants valides sur la trajectoire considérée. Par récurrence, $\delta_n\le D_n$. Une tolérance $\varepsilon$ sur la distance à $W$ est garantie jusqu'avant le premier indice où $D_n>\varepsilon$. Le dépassement de la borne impose une réévaluation du certificat, pas nécessairement la preuve d'une dissymétrie excessive. Un raffinement par sous-groupes peut ensuite diminuer la distance (XVIII).

Il faut distinguer cette distance de l'erreur de simulation $e_n=\|x_n-\widehat x_n\|$. Si $\widehat x_n\in W$, PROJECTIO donne l'identité

$$
e_n^2=\delta_n^2+\|Px_n-\widehat x_n\|^2.
$$

En particulier, une faible dissymétrie ne suffit pas à garantir une faible erreur de simulation. Pour tout état approché, même hors de $W$,

$$
|\delta_G(x_n)-\delta_G(\widehat x_n)|\le e_n,
$$

par inégalité triangulaire et contractivité de $Q$. Une mesure sur un état approché nécessite donc un certificat d'erreur additionnel pour être transférée à l'état de référence.

Si un solveur réduit évolue uniquement selon $\widehat x_{n+1}=PF_n(\widehat x_n)$, son défaut de pas dans le système complet vaut $\|QF_n(\widehat x_n)\|$ ; les erreurs cumulées doivent être contrôlées selon VIII et XIV. Le corollaire quadratique ne dispense pas de ce contrôle.

## 7. Exemple et vérification exacte

Sur deux coordonnées, écrivons $s=(x+y)/2$, $d=(x-y)/2$ et définissons

$$
s'=s,\qquad d'=(A d+B s)/4.
$$

Avec $s=8$, la mesure euclidienne de dissymétrie est $\sqrt2|d|$. Le majorant pour la demi-différence est

$$
D'=|A|D/4+|B|s/4.
$$

| Cas | $A$ | $B$ | $d_0$ | Comportement illustré |
|---|---:|---:|---:|---|
| Atténuation | 2 | 0 | 8 | décroissance |
| Production | 3 | 1 | 0 | apparition puis saturation |
| Amplification | 5 | 1 | 1 | croissance |
| Compensation | 3 | -1 | 8 | borne non nécessairement atteinte |
| Symétrie exacte | 5 | 0 | 0 | invariance malgré amplification possible |

La somme des coordonnées vaut 16. Ce sont des états scalaires signés abstraits : dans le cas amplifiant, ils ne sont pas interprétables comme deux stocks énergétiques non négatifs.

Le [script Node.js reproductible](../tests/codex-xix-dissymmetria.cjs) vérifie les étapes 0 à 32 de chaque cas en entiers arbitraires avec dénominateur commun $4^n$. Les **165 états** passent les vérifications de reconstruction, de conservation de somme et de majoration ; la borne est atteinte dans les quatre cas sans compensation, et la symétrie exacte reste intacte. Les **289 cas entiers** de l'exemple quadratique vérifient les identités de moyenne et de demi-différence. Ce test n'est ni une preuve générale à lui seul ni une qualification de HYDROS.

## 8. Applications et limites

- HYDROS : distinguer production de différences et amplification, exploiter des opérateurs transverses lorsque leurs bornes sont certifiables ; surveiller les gradients et les invariants physiques en plus de la norme choisie.
- MORPHOS : mesurer les défauts de symétrie de structures mises en correspondance et certifier les seuils de raffinement.
- COUPLING : planifier une échéance de réévaluation à partir des majorants effectivement disponibles ; invalider les certificats lorsque les conditions changent.
- ZETA : n'appliquer cette décomposition qu'aux représentations dont l'espace, la norme et les transformations sont pertinents.

Dans Navier–Stokes, l'advection non linéaire peut coupler les parties symétrique et différentielle. Le corollaire quadratique est conditionnel à la régularité et à l'équivariance de l'opérateur considéré ; en dimension infinie, il faut préciser les espaces fonctionnels, les normes et la régularité des solutions. Aucune borne uniforme de régularité globale du fluide n'est déduite ici.

## 9. Formulation et statut

> La différence évolue par production et amplification. La symétrie exacte se conserve sous une règle équivariante, mais la stabilité des perturbations exige un contrôle supplémentaire. La dissymétrie peut être anticipée lorsque ses majorants sont établis ; le calcul est raffiné avant que sa précision ne cesse d'être garantie.

**Statut :** démontré sous hypothèses ; exemples vérifiés en arithmétique exacte. Fondé sur les projections orthogonales, estimations lipschitziennes, récurrences majorantes et développements de Taylor établis. Aucune revendication de nouveauté mathématique ni mesure de gain CPU dans les frameworks.

[Registre](README.md) · Prochain développement : XX — RECONSTRUCTIO.

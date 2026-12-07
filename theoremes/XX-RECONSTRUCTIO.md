# CODEX XX — RECONSTRUCTIO

## Reconstruction exacte et évaluation directe des grandeurs d'une organisation réduite

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [XV — ORBITA](XV-ORBITA.md), [XV.1 — ORBITA VECTORIALIS](XV.1-ORBITA-VECTORIALIS.md), [XVIII — PROJECTIO](XVIII-PROJECTIO.md), [XIX — DISSYMMETRIA](XIX-DISSYMMETRIA.md).

## 1. Hypothèses et énoncé

Soit un ensemble fini d'indices partitionné en orbites $\mathcal C_\alpha$ par un groupe $G$. On reprend la reconstruction vectorielle de XV.1 : un représentant $y_\alpha$ appartient à l'espace des vecteurs fixés par le stabilisateur de son indice représentatif. Pour chaque indice $i\in\mathcal C_\alpha$, $U_i=\rho(g_i)$ est une transformation orthogonale transportant le représentant vers $i$.

Notons $R$ l'opérateur de reconstruction, $(Ry)_i=U_i y_\alpha$, et $m_\alpha=|\mathcal C_\alpha|$. Pour des poids strictement positifs $w_i=w_\alpha$ constants par orbite, définissons

$$
\langle x,z\rangle_w=\sum_i w_i\langle x_i,z_i\rangle,\qquad
\langle y,t\rangle_M=\sum_\alpha m_\alpha w_\alpha\langle y_\alpha,t_\alpha\rangle.
$$

**Théorème.** La reconstruction est une isométrie entre l'espace réduit muni de cette métrique pondérée et l'espace invariant complet :

$$
\boxed{\langle Ry,Rt\rangle_w=\langle y,t\rangle_M.}
$$

En particulier, les normes, les distances et les angles entre champs non nuls sont préservés dans ces métriques. La dimension réduite reste celle de XV.1.

**Preuve.** Pour chaque indice, $\langle U_i y_\alpha,U_i t_\alpha\rangle=\langle y_\alpha,t_\alpha\rangle$ par orthogonalité. Sommer sur les orbites établit l'identité. La préservation des angles suit du rapport du produit scalaire au produit des normes. Il s'agit des angles dans l'espace des champs, et non de tous les angles entre éléments spatiaux.

![Reconstruction de deux orbites de vecteurs](../illustrations/codex-xx-reconstructio.svg)

## 2. Reconstruction et compression orthogonale

En bases orthonormées des espaces représentatifs, posons $W=\operatorname{diag}(w_i I)$ et $M=\operatorname{diag}(m_\alpha w_\alpha I)$, où les blocs réduits sont restreints aux espaces des stabilisateurs.

$$
R^{\mathsf T}WR=M,\qquad
J=M^{-1}R^{\mathsf T}W.
$$

Les espaces de dimension nulle ne nécessitent aucune coordonnée. On a $JR=I$. Pour un champ quelconque $x$, le champ reconstruit $RJx$ est la projection orthogonale pour la métrique $W$ sur l'image de $R$.

**Preuve.** $RJ$ est idempotent par $JR=I$. De plus, $(RJ)^{\mathsf T}W=WRJ$ ; la projection est donc autoadjointe dans le produit scalaire pondéré. L'image de $R$ est exactement l'espace invariant (XV.1). On retrouve PROJECTIO lorsqu'un groupe fini agit par isométries pour cette métrique.

Pour chaque orbite, $J$ revient à transporter les vecteurs vers le repère du représentant, en prendre la moyenne, puis projeter sur l'espace autorisé par le stabilisateur. Cette dernière projection est nécessaire lorsque cet espace n'est pas tout l'espace des composantes.

Par Pythagore,

$$
\|x\|_w^2=\|Jx\|_M^2+\|x-RJx\|_w^2.
$$

Si $x$ n'est pas invariant, le représentant seul ne contient pas la différence. Une reconstruction exacte exige de conserver également ce résidu ; son omission doit être justifiée par une tolérance et les invariants physiques. Cette identité quantifie l'erreur instantanée, non son accumulation temporelle.

## 3. Grandeurs globales sans reconstruction explicite

### Grandeurs scalaires invariantes

Pour une quantité locale $\varphi_i$ satisfaisant $\varphi_i(U_i y)=\varphi_{r_\alpha}(y)$ sur les états admissibles, le total s'écrit

$$
\sum_i\varphi_i((Ry)_i)=\sum_\alpha m_\alpha\varphi_{r_\alpha}(y_\alpha).
$$

C'est la somme d'une constante par orbite. La multiplicité seule n'est valide que pour les contributions ainsi invariantes.

### Observables linéaires

Soit $Lx=\sum_i L_i x_i$ une observable linéaire à valeurs dans un espace vectoriel commun. Alors

$$
\boxed{L(Ry)=\sum_\alpha C_\alpha y_\alpha,\qquad
C_\alpha=\sum_{i\in\mathcal C_\alpha} L_i U_i.}
$$

La preuve est une substitution et un regroupement des termes. Les matrices $C_\alpha$ peuvent être calculées une seule fois tant que géométrie, poids et transformations pertinents restent inchangés. Cette formule conserve les orientations ; remplacer chaque $C_\alpha$ par une simple multiplicité serait généralement faux.

### Observables quadratiques

Pour une matrice symétrique $A$ quelconque et $q(x)=x^{\mathsf T}Ax$,

$$
\boxed{q(Ry)=y^{\mathsf T}A_{\rm red}y,\qquad A_{\rm red}=R^{\mathsf T}AR.}
$$

Les blocs réduits valent

$$
(A_{\rm red})_{\alpha\beta}=
\sum_{i\in\mathcal C_\alpha,j\in\mathcal C_\beta}U_i^{\mathsf T}A_{ij}U_j
$$

restreints et projetés dans les espaces représentatifs. La preuve découle de la substitution de $Ry$ et de la multiplication par blocs. Si $A$ est positive, $A_{\rm red}$ est positive. Si $A$ est définie positive, l'injectivité de $R$ donne la stricte positivité sur l'espace réduit. Pour une observable bilinéaire, la même substitution s'applique à deux reconstructions éventuellement différentes.

Aucune hypothèse de commutation de $A$ avec le groupe n'est nécessaire pour évaluer cette observable sur les champs invariants. Pour réduire exactement l'évolution gouvernée par $A$, il faut en revanche l'invariance de l'espace réduit (XV).

### Interactions géométriques

Pour un ensemble de paires ou de contacts préservé par $G$, et une contribution scalaire invariante sous action simultanée sur les deux extrémités, on peut sommer par orbites de paires :

$$
\sum_{e\in E}\psi(e,x)=\sum_{\mathcal O\in E/G}|\mathcal O|\psi(e_{\mathcal O},x).
$$

Ici $x$ est invariant et la fonction $\psi$ doit satisfaire $\psi(ge,x)=\psi(e,x)$ sur cet état, avec toutes les données d'interaction transformées correctement. Les paires orientées ou non orientées doivent être comptées selon la convention de l'observable. Ne pas remplacer une multiplicité de paires par le produit des tailles des orbites de sommets : toutes les paires ne sont pas nécessairement présentes ni équivalentes. Les distances et angles entre éléments sont préservés lorsqu'une même isométrie géométrique est appliquée simultanément à leurs positions ou directions ; les transformations indépendantes des deux éléments peuvent modifier ces grandeurs.

## 4. Application mécanique

Pour des masses constantes $\mu_\alpha$ par orbite, prendre $w_\alpha=\mu_\alpha$. L'énergie cinétique du champ de vitesse est

$$
E_c=\frac12\sum_\alpha m_\alpha\mu_\alpha\|y_\alpha\|^2.
$$

La quantité de mouvement et, en dimension trois, le moment cinétique autour d'une origine $o$ valent

$$
p=\sum_\alpha\mu_\alpha\left(\sum_{i\in\mathcal C_\alpha}U_i\right)y_\alpha,
$$

$$
L_o=\sum_\alpha\mu_\alpha
\left(\sum_{i\in\mathcal C_\alpha}[r_i-o]_\times U_i\right)y_\alpha.
$$

La matrice $[a]_\times$ représente le produit vectoriel par $a$ à gauche. Les positions $r_i$ et l'origine doivent être connues ; les coefficients du moment cinétique sont à actualiser si la géométrie évolue. En dimension deux, utiliser le déterminant scalaire. Les mêmes principes valent pour les moments des forces.

Ces identités assurent une évaluation fidèle, pas la conservation temporelle de ces grandeurs. Cette dernière dépend de la loi physique et des échanges.

## 5. Exemple exact : deux anneaux carrés

Deux anneaux de quatre points sont situés aux rayons 1 et 2, autour d'une origine commune. Les masses individuelles valent respectivement 2 et 3. Les transformations sont les rotations de multiples de 90 degrés. Les représentants de vitesse au point situé sur l'axe horizontal positif sont $u=(a,b)$ et $v=(c,d)$.

Les 16 composantes du champ complet se réduisent à 4. Les formules directes donnent

$$
E_c=4(a^2+b^2)+6(c^2+d^2),
\qquad p=(0,0),
$$

$$
L_o=8b+24d.
$$

Pour la somme quadratique des différences de vitesse sur les quatre arêtes non orientées de chaque anneau et les quatre liaisons radiales correspondantes,

$$
Q_E=8(\|u\|^2+\|v\|^2)+4\|u-v\|^2.
$$

En effet, deux vecteurs liés par une rotation de 90 degrés vérifient $\|u-R_{90}u\|^2=2\|u\|^2$ ; quatre arêtes donnent $8\|u\|^2$. Les quatre liaisons radiales donnent quatre contributions identiques $\|u-v\|^2$. Ce terme est une observable quadratique illustrative, pas une énergie d'interaction physique sans coefficient et modèle appropriés.

Pour $u=(1,2)$ et $v=(3,1)$, on obtient $E_c=80$, $p=(0,0)$, $L_o=40$, $Q_E=140$.

## 6. Qualification exacte

Le [script Node.js reproductible](../tests/codex-xx-reconstructio.cjs) compare les formules réduites aux sommes complètes pour les 625 champs dont les quatre composantes représentatives parcourent les entiers de -2 à 2. La norme massique, les deux composantes de quantité de mouvement, le moment cinétique et la somme sur les arêtes concordent exactement dans chaque cas.

Sur les 16 vecteurs de la base canonique du champ complet, le script vérifie également l'orthogonalité du résidu et Pythagore, en utilisant le dénominateur commun 4. Toutes les vérifications ont réussi en arithmétique BigInt. Ces exemples illustrent les démonstrations ; aucun gain CPU n'est mesuré et aucun solveur HYDROS ou MORPHOS n'a été testé ici.

## 7. Application et limites

- HYDROS : calculer directement les bilans massiques, cinétiques et les moments depuis les représentants ; vérifier les termes d'interaction et les poids physiques.
- MORPHOS : reconstruire les formes et leurs orientations à partir des transformations certifiées ; préserver les incidences et les orbites de paires.
- COUPLING : invalider les coefficients préagrégés lorsque les dépendances, poids ou transformations changent.
- ZETA : ne partager que les représentations et observables ayant une sémantique mathématique adaptée.

Le stockage des transformations et des coefficients réduits, leur recalcul et la matérialisation des états complets ont un coût. Les matrices réduites peuvent être denses. Pour un nombre limité d'observables linéaires, après préagrégation, leur évaluation peut dépendre seulement du nombre de représentants, mais le gain réel exige une mesure. Une reconstruction de tous les éléments nécessite au moins d'écrire toutes les valeurs demandées. Aucun gain de complexité global automatique ne découle de la seule isométrie.

## 8. Formulation et statut

> La représentation réduite conserve les grandeurs de l'organisation si elle préserve les multiplicités, orientations, poids et interactions nécessaires à leur reconstruction. Les grandeurs compatibles peuvent être évaluées directement depuis les représentants.

**Statut :** démontré sous hypothèses. Extension et regroupement des identités déjà établies dans ORBITA VECTORIALIS et PROJECTIO, des opérateurs adjoints et des formes quadratiques. Aucune revendication de nouveauté mathématique ; exemples vérifiés exactement, gains informatiques et intégration à qualifier.

[Registre](README.md) · Prochain développement : XXI — AGGREGATIO.

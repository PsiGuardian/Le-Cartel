# CODEX XXXIII — ORTHOGONALITAS

## Décomposition orthogonale des champs de vitesse

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [IX — INVARIANTIA et XIII — PRESSURA](IX-XIV.md), [XVIII — PROJECTIO](XVIII-PROJECTIO.md), [XX — RECONSTRUCTIO](XX-RECONSTRUCTIO.md).

## 1. Hypothèses et théorème

Soit V=R^n l'espace discret des vitesses et Q=R^m celui des contraintes. Soit D:V→Q un opérateur linéaire de divergence, incluant la convention de frontière retenue. On fixe deux matrices symétriques définies positives M et W, définissant les produits scalaires de V et Q. M peut représenter les masses associées aux degrés de liberté de vitesse ; W peut représenter les volumes de quadrature des contraintes.

L'adjoint dans ces métriques est

$$
D^*=M^{-1}D^{\mathsf T}W,\qquad
\langle Dv,p\rangle_W=\langle v,D^*p\rangle_M.
$$

Dans le cas euclidien M=W=I, on retrouve exactement PRESSURA (XIII). Posons A=DD^*.

**Théorème.** Pour toute vitesse provisoire v, le système Ap=Dv est compatible. Toute solution p produit la même décomposition

$$
\boxed{v=u+q,\qquad u=v-D^*p,\qquad q=D^*p,}
$$

avec

$$
Du=0,\quad q\in(\ker D)^{\perp_M},\quad
\langle u,q\rangle_M=0.
$$

Cette décomposition est unique, même si p ne l'est pas.

![Décomposition orthogonale](../illustrations/codex-xxxiii-orthogonalitas.svg)

## 2. Démonstration et compatibilité

A est autoadjoint et positif semi-défini dans Q, car

$$
\langle p,Ap\rangle_W=\|D^*p\|_M^2.
$$

Ainsi ker A=ker D^*. En dimension finie, im A=(ker A)^{perp_W}=im D. Donc Dv appartient à im A et le système admet une solution. Deux solutions diffèrent d'un élément de ker A, annihilé par D^*. La correction est unique indépendamment de la jauge.

Par substitution, Du=Dv-Ap=0. Pour tout z∈ker D, l'adjonction donne

$$
\langle z,D^*p\rangle_M=\langle Dz,p\rangle_W=0.
$$

L'identité (ker D)^{perp_M}=im D^* suit de l'adjonction et de l'égalité des dimensions (rang de D et de son adjoint). Les deux sous-espaces sont complémentaires, d'où l'unicité.

L'opérateur A n'est pas nécessairement symétrique dans les coordonnées euclidiennes si W≠I. On peut employer la matrice symétrique semi-définie positive S=D M^{-1}D^T et le multiplicateur lambda=Wp : S lambda=Dv. Dans le cas singulier, travailler sur le complément du noyau ou utiliser une jauge compatible. Le cas D=0 donne u=v et q=0.

## 3. Projection et optimalité

Notons P la projection M-orthogonale sur ker D et Q_c=I-P (à distinguer de l'espace des contraintes Q). Avec A^{dagger_W} l'inverse de A sur (ker A)^{perp_W}, prolongé par zéro sur le noyau,

$$
P=I-D^* A^{\dagger_W} D.
$$

P²=P, P est M-autoadjoint, DP=0, et Pz=z pour z∈ker D. Ces propriétés découlent directement de la décomposition unique.

Pour toute vitesse admissible z∈ker D,

$$
\boxed{\|v-z\|_M^2=\|q\|_M^2+\|u-z\|_M^2.}
$$

La preuve est Pythagore : q est orthogonal à u-z. Ainsi u est l'unique minimiseur de 1/2||v-z||_M² sous Dz=0. La correction est la plus petite modification dans la métrique fixée. P est non expansif : ||Pv-Pw||_M≤||v-w||_M par linéarité et Pythagore. Une projection exacte répétée ne modifie pas davantage le résultat.

Cette optimalité concerne la contrainte discrète choisie, non la fidélité de la trajectoire à Navier–Stokes.

## 4. Identité énergétique

$$
\boxed{\|v\|_M^2=\|u\|_M^2+\|q\|_M^2.}
$$

Si M est la métrique physique d'énergie cinétique, K(v)=1/2 v^T M v, alors

$$
K(v)-K(u)=\tfrac12\|q\|_M^2
=\tfrac12\langle p,Dv\rangle_W\ge0.
$$

La seconde égalité vient de ||D^*p||_M²=<p,Ap>_W. Le produit est indépendant de la jauge. Si M est une autre métrique numérique, il s'agit d'une identité quadratique, pas nécessairement d'énergie physique.

La diminution de l'énergie cinétique du champ provisoire lors d'une projection homogène ne démontre ni dissipation thermique ni conservation du bilan total du système physique. Le champ provisoire n'est pas nécessairement un état physique admissible. Dans l'équation continue incompressible, le travail de pression global est nul sous des conditions appropriées (divergence nulle et flux de travail de pression nul aux frontières). Cela ne contredit pas la diminution lors d'une projection d'un champ non admissible. Les frontières mobiles, les sources et autres sous-étapes doivent être comptabilisées séparément.

## 5. Pression approchée et résidu

Soit p_hat une pression approchée quelconque et u_hat=v-D^*p_hat. Alors

$$
D\widehat u=Dv-A\widehat p=r,
\qquad \widehat u-u=D^*(p-\widehat p).
$$

L'erreur appartient au complément orthogonal de ker D, donc

$$
\boxed{P\widehat u=u,\qquad
\|\widehat u\|_M^2=\|u\|_M^2+\|\widehat u-u\|_M^2.}
$$

En particulier l'énergie cinétique excédentaire par rapport à la projection exacte est la moitié du carré de cette erreur, lorsque M représente les masses. Cela ne signifie pas que K(u_hat)≤K(v) pour une pression approximative arbitraire : une surcorrection peut augmenter la norme du champ provisoire.

Si r=0, l'erreur est à la fois dans ker D et son complément orthogonal, donc nulle. Un résidu non nul n'est pas à lui seul une mesure universelle d'erreur de vitesse : PRESSURA établit le rôle de la plus petite valeur propre positive, et CERTIFICATIO (XXXVIII) précisera l'identité résiduelle quadratique. Le produit scalaire et la jauge doivent être cohérents.

## 6. Contraintes affines et bilans supplémentaires

Pour une contrainte Dz=b, supposons b∈im D. Choisissons v_b tel que Dv_b=b. L'ensemble admissible est v_b+ker D. Le champ le plus proche de v est

$$
u_b=v_b+P(v-v_b).
$$

Équivalemment, résoudre Ap=Dv-b puis u_b=v-D^*p. La correction est orthogonale aux déplacements tangents ker D ; pour tout z admissible, ||v-z||_M²=||v-u_b||_M²+||u_b-z||_M². En revanche u_b lui-même n'est pas nécessairement orthogonal à la correction. La norme et l'énergie cinétique peuvent augmenter, par exemple pour v=0 et une contrainte imposant une vitesse non nulle. Si b est incompatible, il n'existe pas de projection satisfaisant exactement la contrainte.

Pour toute observable linéaire l(v)=<z,v>_M avec z∈ker D, la projection conserve l(v), car l(q)=0. La conservation de la quantité de mouvement requiert notamment que les modes de translation correspondants appartiennent au noyau de D. Elle n'est pas universelle en présence de frontières ou de contraintes imposées. Une vorticité discrète C v est préservée par la correction si C D^*=0 ; cette compatibilité des opérateurs doit être démontrée, et non supposée. Un champ de divergence nulle n'est pas nécessairement irrotationnel et ne garantit pas à lui seul toutes les contraintes de frontière.

## 7. Exemple exact sur un cycle

Considérons trois flux de vitesse orientés autour d'un cycle, avec divergence

$$
D=\begin{pmatrix}1&0&-1\\-1&1&0\\0&-1&1\end{pmatrix}.
$$

Le noyau est formé des vecteurs constants. Dans la métrique euclidienne, v=(6,0,3)^T donne u=(3,3,3)^T, q=(3,-3,0)^T. La divergence provisoire est (3,-6,3)^T. Le carré de la norme de v vaut 45, celui de u vaut 27, celui de q vaut 18. Le produit scalaire u·q est nul.

Avec M=diag(1,2,3) et W=I, la projection donne u=(5/2,5/2,5/2)^T, la moyenne pondérée par les masses. La correction q=(7/2,-5/2,1/2)^T satisfait <u,q>_M=0. Les carrés des normes massiques sont respectivement 63, 75/2 et 51/2. Le multiplicateur p=(0,-7/2,3/2)^T fournit D^Tp=Mq. Ajouter une constante à p ne change pas la correction. Ces trois vitesses sont des degrés de liberté de flux d'un modèle discret illustratif, non un solveur de fluide complet.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxxiii-orthogonalitas.cjs) utilise exclusivement BigInt avec dénominateurs communs pour les fractions. L'algorithme de test a été exécuté dans un environnement JavaScript.

- 3 375 champs sur un cycle de trois flux, avec masses entières 1 à 3 et vitesses de -2 à 2 : divergence nulle, décomposition, orthogonalité massique, identité énergétique et contractivité.
- 16 875 comparaisons avec des champs admissibles : identité exacte de distance minimale.
- 3 375 changements de jauge : correction inchangée.
- 10 125 pressions approchées par perturbation du multiplicateur : identité énergétique de l'erreur et divergence résiduelle exacte.
- 3 375 projections affines : satisfaction de la contrainte et orthogonalité à son espace tangent.
- Cas de divergence nulle identiquement et contre-exemple de métrique incorrecte. Les cas de contraintes affines non homogènes sont démontrés et illustrés algébriquement.

Toutes les assertions ont réussi lors de la qualification de l'algorithme de test. La campagne utilise des masses diagonales et W=I ; le cas de matrices générales définies positives est démontré mais non testé spécifiquement. Aucun solveur natif, maillage réel, opérateur de frontière, ou benchmark matériel n'est qualifié. Les tests construisent les multiplicateurs de pression par la structure exacte du cycle ; ils ne qualifient pas un solveur linéaire général.

## 9. Applications et responsabilités

HYDROS possède les opérateurs de divergence, adjoints, métriques physiques, conditions aux limites, résolution de pression et bilans. MORPHOS fournit la géométrie et les incidences nécessaires ; COUPLING coordonne l'ordonnancement, les versions et invalidations, sans reproduire les solveurs. ARKHÉ Origins exploite les capacités génériques qualifiées. Les opérateurs creux, réductions de symétrie et caches doivent conserver les identités d'adjonction et les contraintes pertinentes. Vérifier la compatibilité des données, les jauges par composante, les erreurs numériques et les conditions physiques réelles.

Cette décomposition est une application finie de la projection orthogonale, apparentée à la décomposition de Helmholtz–Hodge. Elle n'est pas une preuve de régularité des solutions de Navier–Stokes, ni une garantie de réduction du temps CPU. Toute modification d'opérateur, de frontière, de métrique ou de support peut changer la projection.

## 10. Formulation et statut

> La correction imposée par une contrainte linéaire homogène peut être séparée orthogonalement du mouvement admissible, dans la métrique appropriée. La projection conserve la composante admissible et réalise la modification minimale requise. L'énergie quadratique de la correction doit être distinguée d'une dissipation physique.

**Statut :** démontré sous hypothèses. Application des principes établis d'adjonction, projection orthogonale, algèbre linéaire et décomposition discrète des champs. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration dans les frameworks non qualifiée.

[Registre](README.md) · Prochain développement : XXXIV — CORRECTIO.

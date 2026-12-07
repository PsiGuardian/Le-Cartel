# CODEX XXXIV — CORRECTIO

## Réutilisation des résolutions et correction résiduelle

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [IX — INVARIANTIA et XIII — PRESSURA](IX-XIV.md), [XXVII — CAUSALITAS](XXVII-CAUSALITAS.md), [XXIX — MEMORIA](XXIX-MEMORIA.md), [XXX — CUSTODIA](XXX-CUSTODIA.md), [XXXIII — ORTHOGONALITAS](XXXIII-ORTHOGONALITAS.md).

## 1. Théorème — Correction résiduelle à opérateur fixe

Soit A un opérateur linéaire entre espaces réels de dimension finie. Le nouveau second membre b_1 appartient à im A. Une ancienne estimation p_0 est disponible, pas nécessairement exacte. Posons

$$
r_1=b_1-Ap_0.
$$

**Théorème.** Le problème de correction A delta p=r_1 est compatible et

$$
\boxed{p_1=p_0+\delta p,\qquad A\delta p=r_1}
$$

résout exactement Ap_1=b_1. Réciproquement, toute solution p_1 fournit une correction delta p=p_1-p_0 satisfaisant cette équation.

**Preuve.** Comme b_1 et Ap_0 appartiennent à im A, leur différence aussi. Par linéarité, A(p_0+delta p)=Ap_0+r_1=b_1. La réciproque est obtenue par soustraction.

Si b_0 est l'ancien second membre, et r_0=b_0-Ap_0, alors

$$
\boxed{r_1=r_0+(b_1-b_0).}
$$

Dans le cas particulier r_0=0, la correction est gouvernée uniquement par la variation du second membre. Sinon omettre r_0 conserve l'erreur héritée. Pour une correction approchée d, le nouveau résidu exact vaut r_1-Ad ; il doit être contrôlé avec les critères du nouveau problème.

![Correction résiduelle et portée globale](../illustrations/codex-xxxiv-correctio.svg)

## 2. Singularité, jauge et compatibilité

Si A est inversible, la correction et la solution sont uniques. Si A est singulier, elles sont uniques modulo ker A. Dans le cadre de PRESSURA et ORTHOGONALITAS, A=DD^*, où D est la divergence et D^* son adjoint dans les métriques appropriées. Alors im A=im D et ker A=ker D^*. Le second membre Dv est compatible ; les corrections de pression qui diffèrent par un élément du noyau produisent la même correction de vitesse.

Une jauge cohérente peut être imposée sur le complément du noyau, par exemple une moyenne pondérée nulle sur chaque composante connexe lorsque les constantes par composante constituent précisément le noyau. Il ne faut pas présumer que toute géométrie possède ce noyau. Si une contrainte affine Du=g est imposée, le second membre Dv-g est compatible si et seulement si g∈im D.

Une projection arbitraire du second membre sur im A peut changer le problème physique ; un défaut de compatibilité doit être diagnostiqué et traité explicitement.

## 3. Théorème — Correction du champ de vitesse

Fixons D, D^*, leurs métriques et les conditions homogènes. Soit P la projection exacte sur ker D (XXXIII). Pour deux champs provisoires v_0 et v_1=v_0+delta v, avec p_0 exact et u_0=v_0-D^*p_0,

$$
A\delta p=D\delta v,\qquad
\boxed{u_1=u_0+\delta v-D^*\delta p=u_0+P\delta v.}
$$

**Preuve.** Le second membre de pression varie de D delta v. Appliquer le théorème 1 puis développer v_1-D^*(p_0+delta p). La dernière égalité est la définition de P. Par orthogonalité,

$$
\|u_1-u_0\|_M^2+\|D^*\delta p\|_M^2=\|\delta v\|_M^2.
$$

La variation du champ projeté est donc non expansive dans la métrique massique. Si D delta v=0, aucune nouvelle correction de pression n'est nécessaire (modulo la jauge), et u_1=u_0+delta v. Si delta v appartient à im D^*, sa projection est nulle.

Pour une estimation antérieure p_hat0 et u_hat0=v_0-D^*p_hat0, résoudre A d=Dv_1-Ap_hat0, puis former u_hat0+delta v-D^*d. Une résolution exacte de cette correction produit u_1 exact. Une résolution approchée laisse le résidu r'=Dv_1-A(p_hat0+d), égal à la divergence finale.

Avec A autoadjoint positif semi-défini dans la métrique W et lambda_+>0 sa plus petite valeur propre strictement positive, PRESSURA donne

$$
\|\widehat u_1-u_1\|_M\le \|r'\|_W/\sqrt{\lambda_+}.
$$

Cette version pondérée découle de la décomposition spectrale de A dans le produit scalaire W et de l'identité ||D^*z||_M²=<z,Az>_W. Si A=0, D=0 et la correction est nulle. Ce certificat concerne la projection du nouveau champ provisoire, pas son erreur par rapport à la trajectoire physique continue.

## 4. Réduction par sous-espace invariant

Supposons A autoadjoint dans une métrique fixée. Soit S un sous-espace invariant par A, contenant le résidu r_1. Son complément orthogonal est également invariant : pour x∈S^perp et y∈S, <Ax,y>=<x,Ay>=0. Comme r_1∈im A, la décomposition orthogonale d'une solution de A delta p=r_1 fournit une solution dans S ; sa composante dans S^perp appartient au noyau. La solution de jauge orthogonale au noyau appartient à S.

Il suffit donc de résoudre la restriction à S, si le résidu, l'invariance et les conventions de jauge sont certifiés. Cela permet d'exploiter une symétrie du résidu même si la solution antérieure et le nouveau second membre complets ne possèdent pas cette symétrie. INVARIANTIA, ORBITA et SEPARATIO fournissent des mécanismes pour identifier de tels sous-espaces sous leurs hypothèses.

Un résidu à support spatial réduit n'implique pas que ce support soit un sous-espace invariant. Exemple : pour

$$
A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix},
\qquad r_1=(1,0,0)^T,
$$

la correction est (3/4,1/2,1/4)^T. Elle est globale malgré la perturbation locale. CAUSALITAS interdit de confondre la localité du stencil avec celle de la solution elliptique.

## 5. Théorème — Changement d'opérateur

Soit A_1=A_0+Delta A sur les mêmes espaces (ou après un transfert explicite et compatible de représentation). Le nouveau problème A_1 p_1=b_1 est supposé compatible. Posons r_0=b_0-A_0 p_0. Alors

$$
\boxed{r_1=b_1-A_1p_0=r_0+(b_1-b_0)-(\Delta A)p_0.}
$$

Résoudre A_1 delta p=r_1 et poser p_1=p_0+delta p.

**Preuve.** Développer A_1 puis appliquer le théorème 1 au nouvel opérateur.

Ce résultat ne permet pas de résoudre la correction avec A_0 à la place de A_1 sans justification. Si D, D^*, les métriques ou les frontières changent, l'identité de projection fixe de la section 3 ne s'applique plus directement. La correction de vitesse doit utiliser le nouvel adjoint ; la jauge et la compatibilité doivent être vérifiées à nouveau. Un changement de nombre d'inconnues exige en outre une correspondance des espaces et un transfert qualifié (REDISTRIBUTIO si applicable).

### Cas particulier — Modification de rang un

Supposons A_0 symétrique définie positive et A_1=A_0+alpha h h^T, avec 1+alpha h^T A_0^{-1}h>0. Cette condition garantit que A_1 reste définie positive : conjuguer par A_0^{-1/2}, puis examiner l'identité plus une matrice de rang un.

Pour le nouveau second membre, calculer x=A_0^{-1}b_1 et z=A_0^{-1}h. Alors

$$
\boxed{p_1=x-\frac{\alpha h^T x}{1+\alpha h^T z}\,z.}
$$

**Preuve.** A_1 x=b_1+alpha h(h^T x) et A_1 z=h(1+alpha h^T z). Leur combinaison donne b_1. L'unicité conclut. C'est l'identité classique de Sherman–Morrison appliquée à un second membre.

Les deux résolutions avec A_0 peuvent exploiter des facteurs déjà disponibles ; z est réutilisable si A_0 et h ne changent pas. Pour une suite de modifications, vérifier leur accumulation, le conditionnement et la validité des facteurs. Un dénominateur proche de zéro exige une attention numérique particulière. Dans un système singulier, ce cas ne s'applique qu'après restriction justifiée à un espace où l'opérateur est défini positif et où la modification est compatible. Il ne permet pas de conserver artificiellement un ancien noyau si le nouveau problème le change.

## 6. Exemple calculé

Avec la matrice tridiagonale de la section 4, prenons p_0=(1,2,1)^T, b_0=(0,2,0)^T et delta b=(1,0,0)^T. La correction vaut (3/4,1/2,1/4)^T ; la nouvelle solution est (7/4,5/2,5/4)^T. La vérification directe donne b_1=(1,2,0)^T.

Si l'ancienne estimation est plutôt p_hat0=(1,1,1)^T, son résidu vaut (-1,2,-1)^T. Le nouveau résidu est (0,2,-1)^T, pas (1,0,0)^T. La correction exacte vaut (3/4,3/2,1/4)^T, donnant la même solution finale. La correction ne remet pas arbitrairement l'erreur héritée à zéro.

## 7. Réutilisation et coût

Une factorisation exacte ou un préconditionneur construit pour A peut être réutilisé si son contrat reste valide. La factorisation et la solution sont deux objets distincts ; un changement de second membre invalide en général la solution mais pas les facteurs. Un préconditionneur obsolète peut parfois rester exploitable avec une garantie actualisée, sans être une factorisation exacte du nouvel opérateur.

Une correction de faible amplitude ne garantit pas moins d'itérations du gradient conjugué : la distribution spectrale du résidu, la tolérance absolue ou relative, le préconditionneur et les arrondis interviennent. Un résidu nul permet de ne pas résoudre de nouveau système ; un résidu suffisamment petit permet de s'arrêter sous certificat. Le système corrigé conserve sinon la dimension de l'original, sauf réduction de sous-espace démontrée. Aucune réduction universelle du coût n'est établie.

En arithmétique finie, recalculer ou certifier le vrai résidu du problème courant pour prévenir les dérives par accumulation. Ne pas former explicitement un inverse dense de grande taille uniquement pour réutiliser un opérateur creux. Les facteurs, solveurs itératifs, symétries et méthodes de correction existants doivent être recherchés et réutilisés avant toute nouvelle implémentation.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxxiv-correctio.cjs) utilise BigInt et des dénominateurs communs. Son algorithme a été exécuté dans un environnement JavaScript :

- 729 corrections à opérateur fixe sur une matrice tridiagonale SPD, avec solutions antérieures et variations de second membre de composantes -1, 0, 1. Comparaison exacte à la résolution directe par l'inverse analytique.
- 1 458 corrections à partir d'estimations antérieures inexactes : résidu hérité et égalité avec la solution directe.
- 5 832 modifications SPD de rang un, dont des diminutions admissibles : vérification exacte du nouveau système et de la formule de Sherman–Morrison.
- 5 832 vérifications du résidu à opérateur modifié et de l'équation de correction correspondante (sur les mêmes configurations de rang un).
- 729 mises à jour de projection de vitesse sur un cycle à trois flux, et 2 187 contrôles de jauge sur les systèmes singuliers correspondants.
- Contre-exemple de correction globale pour une perturbation locale, et vérification de la compatibilité du second membre d'un Laplacien de cycle.

Toutes les assertions ont réussi lors de la qualification de l'algorithme de test. L'inverse analytique de petite dimension sert d'oracle ; ce n'est pas une stratégie recommandée pour un grand maillage. Le théorème de réduction par sous-espace et les métriques pondérées générales sont démontrés mais non testés spécifiquement ici. Aucun solveur natif, benchmark, préconditionneur réel ou changement de maillage n'est qualifié.

## 9. Applications et responsabilités

HYDROS possède les opérateurs, adjoints, conditions de frontière, facteurs, solveurs et critères d'arrêt physiques. MORPHOS fournit les changements géométriques et topologiques pertinents ; COUPLING garantit la validité des versions, instantanés et invalidations interframework. ARKHÉ Origins exploite les capacités génériques qualifiées. Le calcul du résidu, la maintenance des facteurs, la convergence, la stabilité et les coûts mémoire et CPU doivent être qualifiés sur les véritables modèles avant toute intégration.

## 10. Formulation et statut

> Une résolution antérieure peut être conservée comme référence. La correction doit satisfaire le résidu du problème courant, incluant les erreurs héritées et les changements de l'opérateur. Une perturbation locale ne garantit pas une correction locale ; les réductions et économies doivent être certifiées séparément.

**Statut :** démontré sous hypothèses. Application des principes établis de superposition, correction résiduelle, projection orthogonale, sous-espaces invariants et identité de Sherman–Morrison. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XXXV — SPECTRUM.

# CODEX XLII — REFINATIO

## Raffinement progressif et décroissance garantie de l'erreur

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [XVIII — PROJECTIO](XVIII-PROJECTIO.md), [XXI — AGGREGATIO](XXI-AGGREGATIO.md), [XXVI — REDISTRIBUTIO](XXVI-REDISTRIBUTIO.md), [XXX — CUSTODIA](XXX-CUSTODIA.md), [XXXIX — VARIATIO](XXXIX-VARIATIO.md), [XL — INTERPOLATIO](XL-INTERPOLATIO.md), [XLI — COVARIANTIA](XLI-COVARIANTIA.md).

## 1. Hypothèses et théorème

Soit H un espace de Hilbert réel ou complexe muni d'une métrique fixe, et x∈H un état de référence fixé. Soient V_0⊂V_1⊂... des sous-espaces linéaires fermés, et P_k leurs projections orthogonales. En dimension finie, tout sous-espace est fermé. Posons x_k=P_k x et E_k=||x−x_k||².

**Théorème.** Pour tout k,

$$
\boxed{E_k=E_{k+1}+\|x_{k+1}-x_k\|^2.}
$$

En particulier E_{k+1}≤E_k.

**Preuve.** L'emboîtement implique que x_{k+1}−x_k∈V_{k+1}. Le résidu x−x_{k+1} est orthogonal à V_{k+1}, donc à cette différence. Décomposer x−x_k=(x−x_{k+1})+(x_{k+1}−x_k), puis appliquer Pythagore. L'amélioration est stricte si et seulement si x_{k+1}≠x_k. Cette identité concerne l'erreur quadratique dans la même métrique, et non une erreur arbitraire ou la trajectoire temporelle du système.

![Raffinement par moyennes orthogonales](../illustrations/codex-xlii-refinatio.svg)

## 2. Décomposition hiérarchique

Pour i≤j, P_iP_j=P_jP_i=P_i. En effet, P_j fixe V_i, et l'erreur de P_j est orthogonale à V_i. Donc P_{k+1}−P_k est le projecteur orthogonal sur W_k=V_{k+1}∩V_k^perp : il est autoadjoint, idempotent et possède exactement cette image. Les W_k sont mutuellement orthogonaux et orthogonaux à V_0.

Pour tout n,

$$
x_n=P_0x+\sum_{k=0}^{n-1}(P_{k+1}-P_k)x,\qquad
\boxed{E_0=E_n+\sum_{k=0}^{n-1}\|(P_{k+1}-P_k)x\|^2.}
$$

Ainsi le détail ajouté à chaque niveau mesure exactement la réduction quadratique d'erreur. Il est possible de stocker une base grossière et ses détails orthogonaux, avec une reconstruction adaptée. L'omission de détails connus dans cette décomposition entraîne une erreur quadratique égale à la somme de leurs normes carrées, plus l'erreur du dernier niveau disponible. Aucun détail inconnu n'est reconstitué par cette identité.

Si V_infty est la fermeture de l'union des espaces, x_k converge en norme vers P_infty x. Preuve : pour tout y dans l'union, la distance à V_k est au plus ||x−y|| dès que k contient y ; la densité de l'union dans V_infty implique E_k→||x−P_infty x||². Comme x_k∈V_infty, Pythagore donne ||P_infty x−x_k||²=E_k−||x−P_infty x||²→0. La convergence vers x exige x∈V_infty. L'emboîtement seul n'impose ni vitesse de convergence ni convergence exacte vers x.

## 3. Raffinement de partitions conservatives

Sur un ensemble fini de valeurs x_i dans un espace hilbertien, prendre des poids fixes w_i>0 et la norme ||x||_w²=sum_i w_i||x_i||². Pour une partition P, V_P est l'espace des champs constants sur chaque bloc. Sa projection est la moyenne pondérée de chaque bloc (VARIATIO). Pour une subdivision d'un bloc B en enfants C_j, les poids et moyennes sont W_B=sum_{i∈B}w_i, W_j=sum_{i∈C_j}w_i, m_B=sum_{i∈B}w_i x_i/W_B et m_j analogues. Alors

$$
\boxed{E_B-\sum_j E_{C_j}=\sum_j W_j\|m_j-m_B\|^2,\qquad
E_B=\sum_{i∈B}w_i\|x_i-m_B\|^2.}
$$

Preuve : les champs constants sur les parents appartiennent à l'espace des champs constants sur les enfants. Appliquer le théorème 1 localement. Les moyennes vérifient sum_j W_j m_j=W_B m_B, donc les quantités extensives de la forme w_i x_i sont conservées à chaque niveau. Les mêmes arguments valent dans L² d'une mesure positive fixe pour des partitions mesurables finies en cellules de mesure positive.

Si les valeurs sont des vitesses et les poids des masses, la quantité de mouvement est conservée et la hausse de l'énergie cinétique résolue lors d'une subdivision exacte vaut la moitié du gain quadratique. Cette énergie correspond à une partie de la dispersion cinétique préexistante ; elle n'est pas créée par le raffinement. Une représentation conservative de l'énergie totale doit conserver et restituer les stocks non résolus conformément à AGGREGATIO et REDISTRIBUTIO. Les moments cinétiques, contacts et contraintes différentielles exigent des conditions séparées.

## 4. Enrichissement polynomial, contraintes et Galerkin

Sur un même domaine et dans une même norme L², les espaces de polynômes de degrés croissants sont emboîtés. Sur une partition raffinée, les polynômes par cellule de degré fixé contiennent les restrictions des anciens polynômes ; un enrichissement local en degré et une subdivision peuvent donc être combinés. Pour des espaces conformes, il faut vérifier les conditions aux interfaces et aux frontières. La projection L² optimale n'est pas nécessairement l'interpolation nodale d'INTERPOLATIO.

Pour un opérateur symétrique défini positif A, définir le produit scalaire <u,v>_A=<u,Av>. Si Ax=b, une résolution de Galerkin sur V_k satisfait <v,Ax_k−b>=0 pour tout v∈V_k. Elle est alors la projection orthogonale de x dans cette métrique, et

$$
\boxed{\|x-x_k\|_A^2-\|x-x_{k+1}\|_A^2=\|x_{k+1}-x_k\|_A^2.}
$$

Pour un opérateur singulier positif, travailler sur le complément du noyau ou dans le quotient muni de la norme énergétique, avec compatibilité. Ce résultat relie REFINATIO aux espaces de Krylov de CONVERGENTIA ; les opérateurs et métriques doivent rester identiques. Un changement de maillage modifiant l'opérateur discret ne satisfait pas automatiquement cette hypothèse.

Plus généralement, pour des ensembles admissibles emboîtés C_k⊂C_{k+1}, l'infimum de la distance à x ne peut augmenter, même si les ensembles ne sont pas linéaires. Pour des convexes fermés non vides, les projections métriques existent et sont uniques. Leur optimalité donne <x−x_{k+1},x_k−x_{k+1}>≤0 (partie réelle en complexe), par dérivation du carré de la distance le long du segment admissible. En développant le carré,

$$
E_k\ge E_{k+1}+\|x_{k+1}-x_k\|^2.
$$

L'égalité n'est pas générale pour des contraintes convexes. Les contraintes de conservation ou admissibilité doivent réellement rester emboîtées ; une projection libre ne garantit pas la positivité des reconstructions polynomiales.

## 5. Résolutions approchées et admission d'un raffinement

Soit z∈V_{k+1} une approximation effectivement calculée, éventuellement inexacte. Par orthogonalité,

$$
\boxed{\|x-z\|^2=E_{k+1}+\|z-x_{k+1}\|^2.}
$$

Par rapport à la projection grossière exacte x_k, le gain réalisé est le gain optimal moins le défaut de résolution du nouvel espace :

$$
E_k-\|x-z\|^2=\|x_{k+1}-x_k\|^2-\|z-x_{k+1}\|^2.
$$

La précision ne se dégrade pas si et seulement si le défaut quadratique de la nouvelle résolution ne dépasse pas le gain optimal. Sans connaître x, cette condition peut être suffisamment certifiée à l'aide d'un majorant du défaut et d'un minorant du gain. Plus généralement, des bornes valides sur les erreurs des représentations effectivement calculées autorisent l'admission si U_new≤L_old. Si les intervalles se recouvrent, le résultat est indécis, non nécessairement défavorable.

Une prolongation exacte du champ grossier dans l'espace enrichi est un candidat de même erreur. Elle permet de conserver la représentation précédente en cas de non-qualification du candidat enrichi, lorsque la référence, les contraintes et la métrique n'ont pas changé. Elle n'ajoute aucune connaissance de l'état réel. La référence fine peut être conceptuelle et inaccessible ; les identités exactes ne permettent pas de mesurer gratuitement l'erreur ou de retrouver des détails perdus. Les estimations doivent être obtenues par des données, une résolution ou des certificats indépendants.

## 6. Choix local et limites de l'optimisation

Pour des blocs disjoints et une métrique additive, les gains de subdivisions indépendantes s'additionnent. Si une étape autorise exactement q subdivisions indépendantes de même coût, aux gains connus non négatifs, choisir les q plus grands gains maximise la réduction immédiate : tout choix omettant un gain supérieur au profit d'un gain inférieur peut être amélioré par échange.

Avec des coûts différents et un budget indivisible, le rapport gain/coût n'est pas en général un optimum global (problème de sac à dos). Avec des dépendances de raffinement, même le plus grand gain immédiat peut être sous-optimal sur plusieurs étapes. Un bloc (0,4,0,4) de poids égaux possède une moyenne 2 et une erreur 16. Une subdivision en deux paires de moyenne 2 apporte un gain nul ; subdiviser ensuite les paires révèle les variations. Un gain nul ne prouve donc pas l'homogénéité du champ. Il faut distinguer le détail du niveau proposé et l'ensemble des détails encore non résolus.

Une règle adaptative peut accepter un ensemble de subdivisions dont le gain certifié représente au moins une fraction rho∈(0,1] de l'erreur actuelle : si G_k≥rho E_k, alors E_{k+1}≤(1−rho)E_k, puis E_n≤(1−rho)^n E_0. Cela est une garantie conditionnelle ; la disponibilité et l'identification de tels gains ne sont pas affirmées universellement. Avec des minorants de gains et un majorant d'erreur, on peut certifier cette condition sans connaître E_k exactement.

## 7. Exemple calculé

Quatre valeurs scalaires (0,2,6,8), de poids unité, dans la norme euclidienne. Le niveau constant a une moyenne 4, une projection (4,4,4,4) et une erreur quadratique 40. Les deux blocs (0,2) et (6,8) ont des moyennes 1 et 7. La projection (1,1,7,7) possède une erreur quadratique 4 et un gain 36. Les quatre singletons reproduisent le champ exactement, avec un dernier gain 4.

Le total 16 est conservé à chaque niveau. Les détails sont (-3,-3,3,3) et (-1,1,-1,1), orthogonaux, de normes carrées respectives 36 et 4. En partant seulement du champ grossier (4,4,4,4), on ne peut pas retrouver ces détails sans information supplémentaire.

## 8. Limites essentielles

- Le nombre de degrés de liberté seul ne garantit rien : pour la référence e_1 dans R³, span(e_1) donne une erreur nulle, tandis que span(e_2,e_3), pourtant plus grand en dimension, donne une erreur 1.
- Une interpolation non optimale peut dégrader la précision même dans des espaces emboîtés. Sur cinq points équidistants avec valeurs (1,0,0,0,1), l'interpolant constant au centre vaut 0 (erreur quadratique 2), tandis que l'interpolant affine aux extrémités vaut 1 (erreur quadratique 3). Les projections optimales, elles, respectent la garantie.
- Une norme globale L² ne garantit pas une décroissance de l'erreur maximale ou de chaque erreur locale. Une autre métrique, une référence évolutive ou un changement de loi nécessite une nouvelle analyse.
- La diminution de l'erreur de représentation ne constitue pas un certificat d'erreur temporelle, de stabilité, de conservation générale ou de convergence vers la solution d'une équation continue. CUSTODIA et les contrats physiques restent nécessaires.

## 9. Qualification reproductible

Le [script Node.js](../tests/codex-xlii-refinatio.cjs) a été exécuté dans un environnement JavaScript en arithmétique exacte BigInt, avec dénominateurs communs.

- 2 916 configurations de champs à deux composantes sur six éléments : 729 champs et quatre distributions de poids ; quatre niveaux emboîtés de partitions.
- 8 748 transitions : identité de Pythagore, composition des projections et orthogonalité des détails, dont 168 transitions de gain nul.
- 75 816 contrôles locaux de conservation par composante ; 34 992 contributions locales accumulées et égalités de gains globaux ; 2 916 identités télescopiques jusqu'aux singletons.
- 8 748 contrôles de défaut de résolution d'un candidat dans le nouvel espace.
- 2 500 enrichissements orthogonaux sur 625 champs scalaires de quatre points, dans des espaces polynomiaux de degrés 0 à 3 (en partant de l'espace nul).
- Contre-exemples de perte de précision pour une interpolation non optimale ou un espace non emboîté, et de gain immédiat nul malgré des détails présents.

Toutes les assertions ont réussi, y compris lors de la réexécution intégrale après renforcement des contre-exemples. Les espaces de Hilbert généraux, ensembles convexes et systèmes de Galerkin sont démontrés mais non testés spécifiquement ici. Aucun maillage réel, moteur, estimateur a posteriori ni benchmark matériel n'est qualifié.

## 10. Intégration et statut

MORPHOS possède la subdivision géométrique, les correspondances entre cellules et la qualification des formes. HYDROS possède les espaces de représentation physique, projections, bilans et estimateurs d'erreur associés. ZETA peut appliquer le principe à ses propres représentations si la métrique est justifiée. COUPLING coordonne la validité, les versions et transactions de changement de représentation. ARKHÉ Origins exploite les capacités génériques qualifiées. Rechercher les primitives existantes avant de les étendre.

> Dans une métrique hilbertienne fixe, l'enrichissement d'un espace d'approximation emboîté ne peut détériorer sa meilleure projection. Le détail orthogonal ajouté mesure exactement le gain quadratique. Le raffinement effectif doit être admis sous contrôle de ses erreurs, de ses invariants et de son coût.

**Statut :** démontré sous hypothèses. Application des principes établis de projection orthogonale, Pythagore, approximation de Galerkin et analyse hiérarchique. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XLIII — DISPERSIO.

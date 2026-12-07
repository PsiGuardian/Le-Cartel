# CODEX XXXVI — SEPARATIO

## Séparation fréquentielle et exploitation des symétries partielles

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [IX — INVARIANTIA et XIII — PRESSURA](IX-XIV.md), [XV — ORBITA](XV-ORBITA.md), [XVIII — PROJECTIO](XVIII-PROJECTIO.md), [XXXIII — ORTHOGONALITAS](XXXIII-ORTHOGONALITAS.md), [XXXIV — CORRECTIO](XXXIV-CORRECTIO.md), [XXXV — SPECTRUM](XXXV-SPECTRUM.md).

## 1. Hypothèses et séparation exacte

Considérons n≥2 sections indexées par x modulo n, chacune possédant le même espace transversal de m degrés de liberté. La structure transversale peut être non uniforme et inclure des frontières ou obstacles, à condition que l'identification des sections et l'invariance de l'opérateur soient exactes. Travaillons dans la complexification V=(C^m)^n. Posons T p(x)=p(x+1) et ζ=exp(2π i/n). T^n=I et T est unitaire dans la métrique euclidienne, ou dans une métrique hermitienne positive invariante par T.

Soit A:V→V linéaire, satisfaisant AT=TA. Pour chaque k de 0 à n−1, définissons

$$
P_k=\frac1n\sum_{\ell=0}^{n-1}\zeta^{-k\ell}T^\ell,\qquad
V_k=\{p:Tp=\zeta^k p\}.
$$

**Théorème.** Les V_k forment une décomposition orthogonale de V, les P_k sont leurs projecteurs orthogonaux, et A préserve chacun des V_k. Ainsi

$$
\boxed{AP_k=P_kA,\quad P_kP_l=\delta_{kl}P_k,\quad
\sum_kP_k=I.}
$$

**Preuve.** Sur un champ p(x)=ζ^{jx}v, T agit par multiplication par ζ^j. La somme géométrique définissant P_k vaut 1 si j=k, 0 sinon. Les modes de Fourier de l'axe, associés à une base transversale, constituent une base de V, ce qui donne les identités de projection et de complétude. L'orthogonalité résulte de l'unitarité de T : ses espaces propres de valeurs distinctes sont orthogonaux. La commutation avec A résulte de la formule polynomiale en T. Par conséquent A laisse V_k invariant. Réciproquement, si A préserve tous les V_k, alors AT=TA, car T agit scalairement sur chaque V_k.

![Séparation partielle des modes](../illustrations/codex-xxxvi-separatio.svg)

## 2. Forme des opérateurs réduits

La commutation avec T équivaut à une structure par blocs circulants sur l'axe :

$$
(Ap)(x)=\sum_{s=0}^{n-1} C_s p(x+s).
$$

En effet, l'identité AT=TA impose que les blocs matriciels A_{x,y} ne dépendent que de y−x modulo n ; l'inverse est immédiat. Les C_s agissent uniquement sur les inconnues transversales. En appliquant A à ζ^{kx}v, on obtient

$$
\boxed{A_k=\sum_s \zeta^{ks}C_s,\qquad
\widetilde{Ap}_k=A_k\widetilde p_k.}
$$

Les coefficients de Fourier sont normalisés par 1/√n à l'aller et au retour. La résolution Ap=b devient n problèmes indépendants de dimension m :

$$
\boxed{A_k\widetilde p_k=\widetilde b_k.}
$$

Pour des coefficients réels, A_{n−k} est le conjugué de A_k et les données réelles possèdent la même conjugaison. Il suffit alors de traiter une paire de modes conjugués ensemble ; les modes k=0 et k=n/2 (si n est pair) sont réels. Un mode complexe représente deux composantes réelles. En général A_k peut être complexe, même si A est réel et symétrique : la condition d'autoadjonction euclidienne est C_{−s}=C_s^*, et chaque bloc A_k est alors hermitien. Pour un produit scalaire invariant plus général, l'autoadjonction et la positivité sont conservées dans la métrique induite sur chaque bloc.

La même preuve s'étend à plusieurs translations cycliques commutantes : décomposer selon leurs espaces propres conjoints par une transformée de Fourier partielle multidimensionnelle.

## 3. Compatibilité, jauge et modes absents

Si A est hermitien positif semi-défini, chacun de ses blocs l'est aussi. Le système est compatible exactement lorsque chaque b_k appartient à im A_k. Le noyau global est la somme directe des noyaux des blocs. Dans la jauge orthogonale au noyau, la solution canonique est

$$
\boxed{\widetilde p_k=A_k^+\widetilde b_k,}
$$

où A_k^+ désigne le pseudo-inverse dans la métrique induite. Si b_k=0, alors p_k=0 dans cette jauge. Si A_k est inversible, c'est l'unique solution ; s'il est singulier, des composantes de noyau sont possibles mais sont exclues par la jauge. En pression, lorsque A=DD^*, les composantes de noyau ne modifient pas la correction de vitesse. Cette propriété exige les opérateurs adjoints et métriques de XXXIII.

Pour une correction résiduelle (CORRECTIO), un mode absent du résidu courant peut être omis même si la pression antérieure possède ce mode. On corrige les modes présents et on conserve les autres, sous réserve de la jauge et de l'exactitude du résidu. Une évolution linéaire commutant avec T à chaque pas conserve les modes absents tant qu'aucune source ne les excite. Un changement d'opérateur préservant T conserve la séparation mais impose d'actualiser les blocs modifiés.

## 4. Cas de pression à géométrie transversale variable

Soit B un opérateur transversal hermitien positif semi-défini (par exemple un Laplacien de graphe pondéré) et C une matrice diagonale strictement positive des coefficients axiaux, pouvant varier d'un degré de liberté transversal à l'autre. Avec un pas axial h constant, définissons

$$
(Ap)(x)=Bp(x)+\frac{C}{h^2}\,[2p(x)-p(x+1)-p(x-1)].
$$

Le stencil et les coefficients sont identiques d'une section à l'autre. SPECTRUM donne

$$
\boxed{A_k=B+\frac{4\sin^2(\pi k/n)}{h^2}C.}
$$

Ainsi le bloc constant est B ; chaque bloc non constant est défini positif, car C l'est. Si B est le Laplacien d'un graphe transversal connexe, le noyau global est réduit à la constante globale. Si B possède plusieurs composantes connexes, vérifier toutes les conditions de compatibilité du bloc constant. L'hypothèse C>0 est utilisée pour la positivité stricte des modes non constants ; des coefficients nuls exigent une analyse supplémentaire.

Si β_min et β_max sont les extrêmes de B, et c_min>0, c_max les extrêmes de C, les quotients de Rayleigh fournissent

$$
\beta_{\min}+\mu_k c_{\min}\le\lambda_{\min}(A_k),
\qquad \lambda_{\max}(A_k)\le\beta_{\max}+\mu_k c_{\max},
\qquad \mu_k=4h^{-2}\sin^2(\pi k/n).
$$

Pour k=0, utiliser la plus petite valeur propre strictement positive de B lorsqu'elle existe. Les bornes des blocs peuvent être plus informatives que les extrêmes globaux. Les obstacles extrudés et conditions aux limites transversales peuvent être incorporés si leur représentation, leurs métriques et leurs coefficients préservent réellement T. Une géométrie répétée ne suffit pas lorsque les coefficients physiques ou conditions imposées dépendent de x. Un second membre non invariant ne brise pas, à lui seul, la séparation.

## 5. Erreur d'omission et résidu modal

Dans la métrique euclidienne (ou une métrique identique par section), Parseval donne, pour un ensemble K de modes conservés,

$$
\left\|p-\sum_{k\in K}P_kp\right\|^2
=\sum_{k\notin K}\|\widetilde p_k\|^2.
$$

Dans une métrique générale invariante par T, employer les normes induites des blocs. Pour des champs réels, K doit respecter les paires conjuguées. Si p est dans la jauge canonique et si b_k=0 pour tous les modes omis, la suppression est exacte. Sinon, avec des bornes certifiées l_k>0 des plus petites valeurs propres positives des blocs omis, la perte quadratique de pression est au plus

$$
\boxed{\sum_{k\notin K}\frac{\|\widetilde b_k\|^2}{l_k^2}.}
$$

Dans le cas A=DD^*, la perte quadratique de correction de vitesse est l'énergie d'opérateur de l'erreur de pression :

$$
\|D^*(p-p_K)\|^2
=\sum_{k\notin K}\langle \widetilde p_k,A_k\widetilde p_k\rangle
\le\sum_{k\notin K}\frac{\|\widetilde b_k\|^2}{l_k}.
$$

Ces relations viennent de la décomposition orthogonale et du spectre positif sur chaque bloc, conformément à PRESSURA et SPECTRUM. Les mêmes majorations s'appliquent au résidu modal de tout champ de pression approché, en sommant sur tous les modes concernés. Un bloc identiquement nul et compatible ne produit aucune correction et n'a pas besoin de l_k. Un seuil numérique de faible amplitude ne constitue pas un certificat d'omission exacte. Les erreurs, contraintes et normes de la simulation complète doivent être contrôlées séparément.

## 6. Limites : rupture de symétrie et non-linéarité

Si A change en A+E, avec AT=TA mais ET≠TE, alors les blocs hors diagonale P_k E P_l peuvent être non nuls. Une résolution séparée de A ne résout plus exactement le nouveau problème. Pour une estimation p_hat issue de l'opérateur symétrique, calculer le vrai résidu b−(A+E)p_hat ; une correction ou un certificat doit utiliser le nouvel opérateur (CORRECTIO). Un coefficient multiplicatif dépendant de x peut transformer un champ constant en champ non constant.

Même une règle non linéaire équivariante par translation ne préserve pas nécessairement chaque espace de Fourier. Pour des modes exponentiels, leur produit point par point a la fréquence k+l modulo n. Ainsi, sur C4, le carré du cosinus de fréquence 1 produit une composante constante et une composante de fréquence 2. La convection non linéaire d'un fluide peut générer de nouveaux modes. Une réduction exacte de la dynamique exige un sous-espace invariant par la règle complète et ses sources, pas seulement la commutation de son opérateur de pression. La seule absence instantanée d'un mode ne certifie pas son absence future.

## 7. Exemple calculé

Quatre sections périodiques, chacune avec trois degrés de liberté transversaux, h=1 dans les unités du modèle :

$$
B=\begin{pmatrix}1&-1&0\\-1&2&-1\\0&-1&1\end{pmatrix},
\qquad C=\operatorname{diag}(1,2,4).
$$

Les valeurs axiales sont μ=(0,2,4,2). Pour le mode réel cos(πx/2), prenons v=(1,2,−1)^T. Le bloc est

$$
A_1=\begin{pmatrix}3&-1&0\\-1&6&-1\\0&-1&9\end{pmatrix},
\qquad A_1v=(1,12,-11)^T.
$$

Le second membre spatial sur les quatre sections est donc (b_1,0,−b_1,0), avec b_1=(1,12,−11)^T. La résolution du bloc reconstruit p=(v,0,−v,0) exactement. Dans la base réelle cosinus/sinus de cet opérateur particulier, les deux composantes sont découplées et le sinus absent n'a pas besoin d'être résolu. Pour un bloc général complexe, les deux composantes peuvent être couplées.

Sur un domaine 128×64×64, un axe de 128 sections et un second membre limité à k=0 et k=±1 donnent 3×4096=12 288 degrés de liberté réels actifs au lieu de 524 288, soit une réduction dimensionnelle d'un facteur 128/3≈42,67. Cela suppose un opérateur invariant, une jauge compatible et un support modal exactement connu. Ce facteur ne représente pas un gain CPU. Un champ spatial dense peut exiger une FFT partielle et une reconstruction sur toutes les cellules ; le coût de chaque bloc, la mémoire et les communications restent à mesurer.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxxvi-separatio.cjs) a été exécuté sous forme d'algorithme JavaScript. Tous les contrôles utilisent BigInt, sans approximation trigonométrique : la période quatre possède une base réelle de coefficients entiers.

- 108 champs isolés, soit 27 configurations par composante réelle (constante, cosinus, sinus, alternée). Vérification de l'action du stencil complet et résolution exacte des blocs de dimension trois par la règle de Cramer ; jauge du bloc nul imposée par ajout d'une matrice de rang un, sur des seconds membres compatibles.
- 729 champs composés : superposition, analyse de Fourier réelle, absence exacte de la composante sinus et identité quadratique d'énergie entre espace réel et espace modal.
- 625 configurations d'un opérateur réel par blocs circulants non symétrique avec couplages directionnels : vérification exacte du bloc complexe à fréquence 1, en séparant parties réelle et imaginaire.
- Contre-exemples de mélange modal par coefficient axial variable, génération non linéaire de fréquences et erreur non nulle lors de l'omission d'un mode présent.

Toutes les assertions ont réussi. Les tests de résolution utilisent un exemple à trois degrés de liberté transversaux et une période quatre ; ils ne constituent pas une qualification générale des FFT, des solveurs creux ou des maillages physiques. Les bornes spectrales générales et les métriques invariantes non euclidiennes sont démontrées, mais ne font pas l'objet d'une campagne spécifique dans ce script.

## 9. Applications et responsabilités

HYDROS possède les opérateurs de pression, la détection et qualification de leur structure, les solveurs de blocs, les FFT et les certificats. Réutiliser les capacités existantes avant d'ajouter un chemin spécialisé. MORPHOS fournit les identifications géométriques transversales et les changements de topologie. COUPLING coordonne les versions, invalidations et éventuelles résolutions indépendantes selon CONCURRENTIA, sans dupliquer les solveurs. ARKHÉ Origins exploite uniquement les capacités qualifiées.

Avant intégration, mesurer le coût des transformations partielles (classiquement O(nm log n)), des résolutions de blocs, de la reconstruction et du contrôle des résidus. Si tous les modes sont actifs, la séparation conserve le nombre total de degrés de liberté, mais change la structure du problème. Une réduction de dimension exacte ne garantit pas une réduction proportionnelle du temps de calcul. Aucune modification native ni aucun benchmark de HYDROS n'est effectué ici.

## 10. Formulation et statut

> Une organisation n'a pas besoin d'être globalement symétrique pour que ses résolutions soient séparables. Lorsqu'un opérateur linéaire préserve une translation cyclique, ses modes de Fourier selon cet axe sont indépendants. Les modes absents peuvent être omis exactement dans une jauge appropriée ; les autres omissions doivent être certifiées.

**Statut :** démontré sous hypothèses. Application des principes établis de Fourier discret, de représentation des groupes cycliques et de diagonalisation par blocs circulants. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XXXVII — CONVERGENTIA.

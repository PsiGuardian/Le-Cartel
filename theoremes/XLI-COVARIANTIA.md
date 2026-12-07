# CODEX XLI — COVARIANTIA

## Invariance géométrique et équivalence des résolutions orientées

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [IX — INVARIANTIA](IX-XIV.md), [XV.1 — ORBITA VECTORIALIS](XV.1-ORBITA-VECTORIALIS.md), [XX — RECONSTRUCTIO](XX-RECONSTRUCTIO.md), [XXXIV — CORRECTIO](XXXIV-CORRECTIO.md), [XXXIX — VARIATIO](XXXIX-VARIATIO.md), [XL — INTERPOLATIO](XL-INTERPOLATIO.md).

## 1. Hypothèses et conventions

Soit Q∈R^{d×d} orthogonale, Q^T Q=I. Une isométrie spatiale est x'=Qx+t, avec translation t fixe. Pour une rotation propre, det Q=+1 ; det Q=−1 correspond à une transformation orthogonale impropre. On adopte une convention active : le point ou vecteur est transporté vers le repère commun par Q. Un changement passif de coordonnées utilise la transformation inverse correspondante, sans changer l'objet physique.

Les vecteurs polaires (déplacements, forces, vitesses sous transformation spatiale fixe) se transforment par v'=Qv. Les tenseurs d'ordre deux considérés ici sont représentés dans des bases orthonormées et se transforment par S'=Q S Q^T. Les grandeurs scalaires invariantes sont inchangées au point correspondant. Les règles propres aux pseudo-vecteurs et aux repères mobiles sont précisées plus loin.

![Invariance et covariance](../illustrations/codex-xli-covariantia.svg)

## 2. Théorème — Isométrie des vecteurs et des tenseurs

Pour tout couple de vecteurs u,v :

$$
\boxed{(Qu)^T(Qv)=u^Tv,\quad \|Qv\|_2=\|v\|_2.}
$$

Preuve : remplacer Q^T Q par I. Il en résulte l'invariance de la distance et de l'angle entre vecteurs non nuls. La translation disparaît dans les différences de positions. Les diamètres, distances à un point transporté, rayons de couverture et volumes euclidiens non orientés sont invariants (la valeur absolue du déterminant de Q vaut 1).

Pour deux tenseurs d'ordre deux S,T, le produit de Frobenius est tr(S^T T). En utilisant la cyclicité de la trace,

$$
\begin{aligned}
\langle QSQ^T,QTQ^T\rangle_F
&=\operatorname{tr}(QS^TTQ^T)\\
&=\operatorname{tr}(S^TT).
\end{aligned}
$$

D'où

$$
\boxed{\|QSQ^T\|_F=\|S\|_F,\quad
\|QSQ^T-QTQ^T\|_F=\|S-T\|_F.}
$$

La norme d'opérateur euclidienne est également préservée, puisque Q transporte bijectivement la sphère unité sur elle-même. La conjugaison préserve le polynôme caractéristique, donc les valeurs propres avec multiplicité, la trace et le déterminant. Pour les tenseurs symétriques, leurs directions propres sont transportées par Q, avec l'indétermination habituelle dans les espaces propres multiples.

Plus généralement, pour un tenseur d'ordre r exprimé dans des bases orthonormées, la transformation Q sur chacun des indices est orthogonale dans le produit de Frobenius : le produit scalaire contracte chaque paire de matrices Q en une identité. La même preuve vaut pour des transformations orthogonales distinctes sur chaque espace d'indice.

Ces normes sont des invariants, pas des descripteurs complets d'une organisation. Par exemple (1,0) et (0,1) ont la même norme, mais des projections différentes sur une direction externe fixe. Des tenseurs de même norme de Frobenius peuvent avoir des spectres différents : diag(5,0) et diag(3,4) ont tous deux une norme de Frobenius de 5, mais ne sont pas orthogonalement semblables.

## 3. Théorème — Transport des résolutions linéaires

Soient des espaces d'entrée et de sortie de dimension finie, munis de leurs métriques, et U,V des isométries vers les espaces correspondants de la nouvelle organisation. Pour Ax=b, définissons

$$
A'=VAU^{-1},\qquad b'=Vb.
$$

Alors

$$
\boxed{A'x'=b'\ \Longleftrightarrow\ Ax=b,\quad x'=Ux.}
$$

Preuve : A'(Ux)=VAx. Les ensembles de solutions sont transportés bijectivement, même si la solution n'est pas unique. Les noyaux et images se correspondent ; le rang est conservé. Si la solution de norme minimale est recherchée et U est une isométrie, elle est également transportée. Pour une même métrique euclidienne et U=V=Q, A'=QAQ^T, et une matrice SPD reste SPD avec le même spectre et conditionnement. Pour deux isométries distinctes, les valeurs singulières sont conservées dans les métriques correspondantes, mais on ne doit pas conclure en général à la conservation des valeurs propres.

Le résidu d'une estimation x_hat'=U x_hat est r'=V(b−A x_hat). Sa norme est inchangée. Si les métriques sont données par matrices G et G', la condition exacte est U^T G' U=G ; une métrique anisotrope doit être transportée aussi, G'=U^{-T} G U^{-1}. Une rotation orthogonale euclidienne ne préserve pas nécessairement une métrique anisotrope maintenue fixe.

Pour une équation de divergence D:Vitesse→Contraintes, avec isométries U et V respectant les métriques, D'=V D U^{-1} et (D')*=U D* V^{-1}, par la définition de l'adjoint. Donc A'=D'(D')*=V A V^{-1}. La projection de pression, ses résidus et ses certificats sont transportés exactement (ORTHOGONALITAS, CERTIFICATIO). Il faut réellement transformer les conditions de frontière, les métriques, les sources et les degrés de liberté discrets. Une rotation arbitraire d'une grille cartésienne fixe n'est pas en général une permutation de ses cellules.

## 4. Théorème — Équivalence des évolutions

Soit F_0 la règle déterministe d'une organisation de référence et F_1 celle d'une autre organisation. Soit U une bijection d'états, incluant la correspondance des indices et des composantes, telle que

$$
\boxed{F_1(Ux)=UF_0(x)}
$$

pour tous les états concernés, avec paramètres, entrées, événements et conditions de frontière transformés. Si x'_0=Ux_0, une induction donne x'_n=Ux_n pour toute étape où ces hypothèses restent satisfaites. Pour des règles variables dans le temps, exiger la même identité à chaque étape ; si U varie avec l'étape, la condition devient F_{1,n}U_n=U_{n+1}F_{0,n}.

Une seule évolution de référence suffit mathématiquement pour les copies ainsi équivalentes. COVARIANTIA généralise ici le transport entre organisations distinctes ; ORBITA VECTORIALIS traitait la réduction d'un champ invariant au sein d'une organisation. Une symétrie intrinsèque de forme n'est pas une preuve d'équivalence des interactions avec le reste du monde.

Pour un problème linéaire cible réel A_1,b_1 et une solution de référence exacte A_0x_0=b_0, la reconstruction proposée x'=Ux_0 possède le résidu

$$
\boxed{r_1=(b_1-Vb_0)-(A_1-VA_0U^{-1})Ux_0.}
$$

Preuve : développer b_1−A_1 Ux_0 et utiliser l'équation de référence. Si x_0 est approchée, ajouter V(b_0−A_0x_0). Si A_1 est inversible, ||x_1−x'||≤||A_1^{-1}|| ||r_1|| dans les normes compatibles. Pour une pression singulière compatible, utiliser son complément du noyau et CERTIFICATIO. La rotation candidate est ainsi un point de départ possible pour CORRECTIO, pas une preuve de réutilisation exacte si l'équivalence est rompue.

## 5. Théorème — Transport des certificats géométriques

Pour un champ f et une isométrie spatiale R(x)=Qx+t, soit f'(R(x))=Uf(x), avec U une isométrie linéaire de l'espace des valeurs. Alors la variation de f' sur R(K) égale celle de f sur K, et tout majorant de Lipschitz reste valide. La chaîne de dérivation donne

$$
Df'(R(x))[a]=U Df(x)[Q^Ta],
$$

$$
D^2f'(R(x))[a,b]=U D^2f(x)[Q^Ta,Q^Tb].
$$

Les normes d'opérateur correspondantes sont donc identiques, car Q^T et U sont des isométries. En particulier les majorants de régularité de VARIATIO et INTERPOLATIO se transportent sans modification.

Si les coefficients d'interpolation sur la cellule transportée sont définis par lambda'_i(R(x))=lambda_i(x), les identités de partition de l'unité, positivité et reproduction affine sont préservées. En effet, sum_i lambda_i(Qx_i+t)=Qx+t. La reconstruction vérifie

$$
\boxed{I'f'(R(x))=U If(x).}
$$

Les coordonnées barycentriques d'un simplexe non dégénéré satisfont automatiquement cette correspondance par unicité. Pour une autre famille de poids, il faut vérifier le contrat. La dispersion géométrique sum_i lambda_i ||x_i−x||² et les erreurs uniformes ou quadratiques (avec mesure transportée) sont conservées. Les intégrales d'un champ scalaire invariant sont préservées par changement de variables ; les intégrales vectorielles sont transportées par U. Les limiteurs restent équivalents si leurs domaines admissibles et leurs règles de sélection sont transportés.

## 6. Applications physiques et limites

Pour des rotations propres fixes, la masse est inchangée, le moment linéaire devient Qp, l'énergie cinétique de translation m||v||²/2 reste identique, et le tenseur d'inertie autour d'un centre transporté devient Q I Q^T. Cette dernière relation suit de I=∫(||r||² Id−rr^T)dm pour les déplacements relatifs au centre. Si omega'=Q omega et I'=Q I Q^T, l'énergie de rotation omega^T I omega/2 est inchangée. Le travail F·delta x est invariant si la force et le déplacement sont tous deux transportés ; pour une contrainte S et une déformation E transformées par conjugaison, la contraction S:E est invariante par l'identité de Frobenius.

En dimension trois, pour toute transformation orthogonale,

$$
\boxed{(Qu)\times(Qv)=\det(Q)Q(u\times v).}
$$

Preuve : prendre le produit scalaire avec Qw et utiliser la transformation du déterminant du triplet (u,v,w). Comme Qw parcourt l'espace, l'identité suit. Les moments cinétiques, couples et autres pseudo-vecteurs construits par produit vectoriel suivent donc la règle axiale det(Q)Q. Pour des réflexions, une loi physique chirale ou des données orientées peuvent empêcher l'équivalence ; det Q=−1 n'est pas une rotation propre.

Une rotation active d'un objet dans un champ gravitationnel fixe ne tourne pas automatiquement la gravité. Exemple : A=diag(1,4,9), x=(1,0,0) et y=(0,1,0) ont même norme mais x^T A x=1 et y^T A y=4 si A reste fixe. Si A est transporté avec x, la forme quadratique est conservée. Les propriétés anisotropes, obstacles, contacts, états internes, sources et frontières doivent être inclus dans le contrat d'équivalence. Le choix d'une orientation canonique peut ne pas être unique (symétries internes) ; une reconstruction doit respecter le stabilisateur ou conserver les informations distinguant les états (XV.1).

Pour une transformation active dépendante du temps x'=Q(t)x+t_0(t), la dérivation donne v'=Qv+dot(Q)x+dot(t_0). Une rotation ou translation mobile n'est donc pas un simple transport des vitesses. Les accélérations contiennent aussi des termes supplémentaires. Pour un repère non inertiel, les équations doivent être transformées avec les termes cinématiques appropriés. Une homothétie ou un cisaillement n'est pas une isométrie euclidienne et ne bénéficie pas des garanties précédentes. Une similitude de facteur s>0 multiplie les longueurs par s ; les unités, coefficients et lois physiques doivent être traités séparément.

## 7. Exemple calculé

En dimension deux, prenons Q=(1/5)[[3,-4],[4,3]], v=(3,4) et A=diag(1,4). Alors Qv=(-7/5,24/5), de norme 5 comme v, et

$$
A'=\frac1{25}\begin{pmatrix}73&-36\\-36&52\end{pmatrix}.
$$

Avec b=Av=(3,16), b'=Qb=(-11,12). On vérifie A'(Qv)=b'. La forme quadratique est v^T A v=73 et (Qv)^T A'(Qv)=73. Si A reste fixe, la forme quadratique du vecteur tourné vaut 2353/25, différente de 73.

Il suffit donc d'une solution connue dans le repère de référence pour reconstruire celle du système conjugué. Ce résultat algébrique n'établit pas à lui seul l'équivalence de deux objets dans un monde physique.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xli-covariantia.cjs) utilise exclusivement BigInt et des dénominateurs communs pour les rotations rationnelles. Son algorithme a été exécuté dans un environnement JavaScript.

- 96 transformations orthogonales en 3D : 48 permutations signées et leurs 48 compositions avec une rotation rationnelle de cosinus 3/5 et sinus 4/5 ; contrôle de Q^T Q et du signe du déterminant.
- 2 592 contrôles de normes vectorielles ; 69 984 contrôles de produits scalaires et distances, et autant de contrôles de transformation axiale par produit vectoriel.
- 7 776 contrôles de tenseurs d'ordre deux (Frobenius, trace et déterminant), 7 776 équations linéaires transportées à partir de solutions connues et 7 776 contrôles de formes quadratiques.
- 3 360 configurations barycentriques sur un tétraèdre : positions avec translation, reconstruction vectorielle et invariance de la dispersion géométrique.
- 2 592 contrôles de travail et couple, et 2 592 contrôles de transport d'une projection orthogonale.
- Contre-exemples de métrique anisotrope fixe, de force fixe et de changement d'échelle non orthogonal.

Toutes les assertions ont réussi. Les équations transportées sont vérifiées par substitution, sans qualifier un solveur linéaire général. Les tenseurs d'ordre supérieur, les métriques générales, les dérivées et évolutions temporelles sont couverts par les démonstrations mais ne sont pas testés spécifiquement ici. Aucun moteur, maillage réel, problème de contact ou benchmark matériel n'est qualifié.

## 9. Intégration et statut

MORPHOS possède les transformations géométriques, correspondances, repères et représentations de formes. HYDROS possède les lois de transformation des grandeurs physiques, métriques, contraintes, opérateurs, bilans et certificats. ZETA possède l'équivalence de ses états et règles cognitives lorsqu'elle existe ; une orientation géométrique commune ne prouve pas une équivalence cognitive. COUPLING coordonne les contrats, versions, événements et invalidations interframework. ARKHÉ Origins exploite les capacités génériques qualifiées. Rechercher les fonctions existantes avant d'implémenter.

La mise en cache d'une résolution exige un contrat couvrant la géométrie, les paramètres, les conditions et le contexte d'interaction (MEMORIA). Les invariants scalaires peuvent aider à présélectionner des candidats, mais ne suffisent pas à certifier leur équivalence. Le coût d'identification, de transformation et de reconstruction doit être mesuré avant de revendiquer une économie.

> Une isométrie préserve les grandeurs intrinsèques et transporte les grandeurs orientées selon leur nature. Une résolution peut être réutilisée exactement lorsque ses équations, ses données et ses métriques se correspondent sous cette transformation. L'égalité de quelques invariants ne suffit pas à démontrer l'équivalence de deux organisations.

**Statut :** démontré sous hypothèses. Application des principes établis d'isométrie, covariance tensorielle, conjugaison et équivariance. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XLII — REFINATIO.

# CODEX XXX — CUSTODIA

## Invariance des enveloppes d'erreur et surveillance différentielle

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [XIV — TEMPUS](IX-XIV.md), [XIX — DISSYMMETRIA](XIX-DISSYMMETRIA.md), [XXVII — CAUSALITAS](XXVII-CAUSALITAS.md), [XXIX — MEMORIA](XXIX-MEMORIA.md).

## 1. Hypothèses

Reprenons la récurrence majorante locale du théorème VIII. Sur un ensemble fixe de N composantes, les erreurs non négatives e_n mesurent les écarts entre une trajectoire de référence et une trajectoire approchée, dans les normes locales déclarées. Supposons que

$$
0\le e_{n+1}\le A_n e_n+\rho_n,\qquad A_n\ge0,\quad \rho_n\ge0.
$$

Les inégalités vectorielles et matricielles sont composante par composante. Les coefficients d'influence A_n et les défauts majorés rho_n doivent être certifiés sur le domaine des deux trajectoires ; ils ne sont pas déduits d'une ressemblance visuelle ou d'un échantillon isolé. Le défaut comprend les approximations pertinentes de la méthode : réduction, cache approché, discrétisation relative à la référence choisie, arrondis si nécessaire.

## 2. Théorème — Enveloppe invariante

Soit b un vecteur non négatif fixe. Si

$$
\boxed{e_0\le b,\qquad A_n b+\rho_n\le b\quad\text{pour tout }n,}
$$

alors

$$
\boxed{0\le e_n\le b\quad\text{pour tout }n.}
$$

**Preuve.** Supposons e_n≤b. La non-négativité de A_n implique A_n e_n≤A_n b. Par la récurrence majorante, e_{n+1}≤A_n b+rho_n≤b. L'hypothèse initiale et l'induction concluent.

Pour la récurrence affine majorante elle-même, la condition A_n b+rho_n≤b est nécessaire et suffisante à l'invariance de la boîte [0,b] pour tous ses états et toutes les étapes autorisées : la suffisance vient de la monotonie ; la nécessité s'obtient en appliquant la récurrence à son sommet b. Pour l'erreur réelle, cette condition est seulement suffisante en général, car les majorants peuvent surestimer les différences.

Si b≤epsilon, où epsilon est le vecteur des tolérances, la précision locale est certifiée. Pour une tolérance globale, vérifier la relation entre les normes locales et la norme ou observable globale ; des bornes locales ne s'additionnent pas implicitement en une même tolérance.

![Enveloppe invariante et marges](../illustrations/codex-xxx-custodia.svg)

## 3. Règles variables et certificat commun

Pour une famille de couples admissibles (A,rho), un certificat commun satisfait

$$
\sup_{(A,\rho)}(Ab+\rho)_i\le b_i\quad(\forall i).
$$

Une manière suffisante, parfois plus conservative, consiste à établir des majorants fixes A≤Abar et rho≤rhobar, et à vérifier Abar b+rhobar≤b. La preuve précédente s'applique à toute succession de règles de cette famille, même choisies en fonction de l'état, si les bornes restent valides.

La stabilité isolée des règles ne suffit pas. Les matrices

$$
A_1=\begin{pmatrix}0&2\\0&0\end{pmatrix},\qquad
A_2=\begin{pmatrix}0&0\\2&0\end{pmatrix}
$$

vérifient A_1²=A_2²=0, mais A_2 A_1(0,1)^T=(0,4)^T. Leur alternance amplifie cette composante par quatre tous les deux pas. Aucune boîte commune finie contenant (0,1)^T ne peut être invariante sous cette alternance.

Pour un calendrier connu, une suite de certificats b_n est également admissible si e_0≤b_0 et A_n b_n+rho_n≤b_{n+1}≤epsilon_{n+1}. Une borne vérifiée uniquement à la fin d'un bloc temporel ne garantit pas les instants intermédiaires : une amplification par 2 suivie d'une multiplication par 0 peut dépasser la tolérance avant de revenir à zéro.

## 4. Construction d'une enveloppe pour des coefficients fixes

Pour A≥0 et rho≥0 constants, si le rayon spectral r(A)<1, la série matricielle de Neumann converge :

$$
\boxed{b_*=(I-A)^{-1}\rho=\sum_{k=0}^{\infty}A^k\rho.}
$$

Chaque terme est non négatif, donc b_*≥0 et Ab_*+rho=b_*.

**Minimalité.** Pour toute enveloppe b≥0 vérifiant Ab+rho≤b, une induction donne b≥sum_{k=0}^{m-1} A^k rho+A^m b≥sum_{k=0}^{m-1} A^k rho. En passant à la limite, b≥b_*. Ainsi b_* est la plus petite enveloppe affine invariante non négative, et non nécessairement une borne suffisante pour l'erreur initiale donnée.

Pour couvrir e_0, prendre v=(I-A)^{-1}1, dont les composantes sont au moins 1, et choisir c≥0 tel que e_0≤b_*+cv. Alors b=b_*+cv vérifie b-Ab-rho=c1≥0. Il faut encore contrôler b≤epsilon. Cette construction ne garantit pas la faisabilité sous une tolérance imposée.

Sans hypothèse de rayon spectral strictement inférieur à un, des enveloppes peuvent néanmoins exister, notamment A=I, rho=0. L'itération z_0=e_0, z_{k+1}=max(z_k,Az_k+rho), maximum composante par composante, est croissante. Si une enveloppe admissible b≥e_0 existe, cette itération est bornée par b, converge et sa limite est, par continuité, la plus petite enveloppe invariante couvrant e_0. Une itération finie ne certifie pas à elle seule sa convergence ni l'invariance de son dernier terme.

## 5. Contraction pondérée et budget de défaut

Pour b strictement positif composante par composante, introduisons

$$
\|z\|_{\infty,b}=\max_i |z_i|/b_i,\qquad
q=\max_i (Ab)_i/b_i.
$$

Par positivité de A, la norme induite de A est exactement q : l'inégalité supérieure découle de |Az|≤A|z|≤||z||_{infty,b}Ab ; l'égalité est atteinte en z=b.

Si q<1 et rho≤(1-q)b, l'enveloppe b est invariante. Avec s=max_i rho_i/b_i,

$$
\|e_n\|_{\infty,b}\le q^n\|e_0\|_{\infty,b}
+s\sum_{k=0}^{n-1}q^k.
$$

Cette borne scalaire est une condition suffisante qui peut être plus conservative que le test direct par ligne. Le test par ligne autorise un budget différent pour chaque composante. Une enveloppe invariante n'implique pas que l'erreur réelle converge vers zéro, ni même qu'elle diminue à chaque pas.

## 6. Théorème — Marges et invalidation locale

Définissons la marge du certificat fixe :

$$
m=b-Ab-\rho\ge0.
$$

Si A'=A+Delta A≥0 et rho'=rho+Delta rho≥0, avec b inchangé, la marge exacte devient

$$
\boxed{m'=m-(\Delta A)b-\Delta\rho.}
$$

La preuve est une soustraction directe. Pour une modification affectant seulement certaines lignes de A ou certaines composantes de rho, seules ces lignes du certificat doivent être réévaluées, à condition que l'invariance des autres coefficients soit elle-même établie.

Si seule l'enveloppe change de b à b+d≥0, avec A et rho fixes,

$$
\boxed{m'=m+(I-A)d.}
$$

Modifier une composante de b affecte donc sa propre ligne et les lignes où sa colonne dans A est non nulle. L'augmentation d'une tolérance locale peut consommer la marge d'autres composantes ; une réparation ne doit pas être acceptée sans vérifier ces dépendances. Pour une modification simultanée de A, rho et b, utiliser la formule complète (b+d)-(A+Delta A)(b+d)-(rho+Delta rho), qui inclut le terme croisé -Delta A d.

La marge représente une capacité numérique de majoration supplémentaire, non une réserve d'énergie physique.

## 7. Politique de surveillance

1. Établir la validité des coefficients, défauts, domaine, versions, topologie, entrées et tolérances pour l'intervalle considéré.
2. Certifier l'erreur initiale et les marges par ligne.
3. Réutiliser le certificat tant que ses hypothèses restent valides (MEMORIA).
4. Lors d'un événement pertinent, invalider les lignes réellement dépendantes (CAUSALITAS), puis vérifier les marges modifiées avant d'admettre le prochain pas.
5. Si une marge devient négative, la garantie est perdue, mais cela ne démontre pas un dépassement réel. Réduire les défauts certifiés, raffiner, changer de méthode ou établir un nouveau certificat couvrant l'erreur héritée. Ne jamais remettre cette erreur à zéro sans preuve.

Si la validité d'un coefficient ne peut être surveillée sans examiner toute la trajectoire, une vérification globale reste nécessaire. Si les défauts sont évalués à chaque pas sans majorant uniforme, ce coût n'est pas supprimé par CUSTODIA. En présence de changements de support ou de norme, certifier le transfert de l'enveloppe ; une simple réaffectation d'identifiants ne suffit pas.

## 8. Exemple exact

Prenons

$$
A=\begin{pmatrix}1/2&1/4\\1/4&1/2\end{pmatrix},
\quad\rho=\begin{pmatrix}1/2\\1/4\end{pmatrix},
\quad b=\begin{pmatrix}2\\2\end{pmatrix}.
$$

Alors Ab+rho=(2,7/4)^T et m=(0,1/4)^T. Toute erreur initiale comprise dans la boîte reste bornée par (2,2)^T. Le rayon spectral vaut 3/4 et la plus petite enveloppe non négative est b_*=(5/3,4/3)^T.

Si le second défaut augmente de 1/8, la seconde marge devient 1/8 et le certificat reste valide. S'il augmente de 1/2 par rapport à la valeur initiale, cette marge devient -1/4 : il faut réévaluer la certification avant le prochain pas, sans conclure que l'erreur réelle dépasse déjà 2.

## 9. Qualification reproductible

Le [script Node.js](../tests/codex-xxx-custodia.cjs) utilise des entiers arbitraires (BigInt), avec dénominateurs communs.

- 64 couples de matrices non négatives et défauts certifiés pour b=(4,8,12)^T, avec coefficients de dénominateur 8 ; 512 vérifications des sommets de la boîte.
- 16 384 pas (512 trajectoires de 32 pas) alternant des couples de cette famille, avec sous-solutions non négatives : vérification exacte de l'invariance.
- 576 cas de modification d'un coefficient et d'un défaut d'une même ligne, et autant de modifications d'une composante de l'enveloppe : concordance des formules différentielles et du recalcul complet des marges.
- 32 itérations croissantes depuis zéro pour l'exemple à deux composantes, et vérification exacte du point fixe minimal (5/3,4/3)^T.
- Contre-exemple de matrices nilpotentes individuellement mais amplifiantes en alternance, et de certificat terminal insuffisant.

Toutes les assertions ont réussi lors de l'exécution de qualification de l'algorithme de test. Les résultats ne mesurent ni un gain CPU ni la précision d'un solveur physique natif. La validité des majorants dans HYDROS, MORPHOS, ZETA et COUPLING doit être établie séparément.

## 10. Applications et limites

- HYDROS : fournir des majorants d'influence et de défaut compatibles avec les lois, les normes et les contraintes physiques, notamment pour le raffinement adaptatif. Le contrôle de pression elliptique peut avoir des dépendances globales (XIII).
- MORPHOS : fournir les informations géométriques et topologiques nécessaires à ces certificats, sans dupliquer les solveurs.
- ZETA : borner les approximations des traitements pour lesquels une métrique et des dépendances pertinentes existent.
- COUPLING : organiser la durée de validité, les versions et invalidations des certificats ; ordonnancer les réévaluations nécessaires.
- ARKHÉ Origins : exploiter les capacités génériques certifiées dans les limites de tolérance choisies.

La borne concerne la référence explicitement définie. Une erreur par rapport à un schéma numérique de référence n'est pas automatiquement une erreur par rapport à la solution physique continue. Une enveloppe d'erreur ne garantit pas à elle seule la conservation de masse, d'énergie, de quantité de mouvement ou la validité des contraintes. Les coûts de certification et de maintenance doivent être mesurés. Aucun théorème de régularité globale de Navier–Stokes n'est déduit.

## 11. Formulation et statut

> Une erreur n'a pas besoin d'être connue exactement à chaque évolution lorsque son enveloppe est démontrée invariante. Tant que les conditions du certificat persistent, sa garantie persiste. Toute modification pertinente doit être contrôlée avant qu'elle ne puisse invalider cette garantie.

**Statut :** démontré sous hypothèses. Application des principes établis des systèmes positifs, des ensembles invariants, des séries de Neumann et des normes pondérées. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XXXI — INFLUENTIA.

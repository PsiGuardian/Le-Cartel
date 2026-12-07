# CODEX XXXI — INFLUENTIA

## Propagation inverse de l'influence et allocation ciblée de la précision

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [XIV — TEMPUS](IX-XIV.md), [XXVII — CAUSALITAS](XXVII-CAUSALITAS.md), [XXIX — MEMORIA](XXIX-MEMORIA.md), [XXX — CUSTODIA](XXX-CUSTODIA.md).

## 1. Hypothèses et grandeur cible

Sur un horizon fini de N pas, reprenons la récurrence majorante du théorème VIII :

$$
0\le e_{n+1}\le A_n e_n+\rho_n,\qquad A_n\ge0,\quad \rho_n\ge0,\quad e_0\le b_0.
$$

Les vecteurs d'erreur locale sont non négatifs et les inégalités sont composante par composante. Les matrices d'influence et les défauts sont des majorants certifiés sur les trajectoires et le domaine pertinents. Ils peuvent varier d'un pas à l'autre. On suppose également b_0≥0.

Soit J une grandeur scalaire d'intérêt à l'instant N. Supposons établie la borne

$$
|J(X_N)-J(\widehat X_N)|\le c^{\mathsf T}e_N,\qquad c\ge0.
$$

Par exemple, pour une observable linéaire de composantes scalaires de coefficients a_i et des erreurs absolues, on peut prendre c_i=|a_i|. Une erreur propre à l'évaluation de J doit être ajoutée si elle n'est pas déjà comptabilisée.

Le poids dépend de la grandeur cible, des unités, de la norme locale et du calendrier des interactions. Il n'est pas une nouvelle grandeur énergétique.

## 2. Théorème — Propagation inverse

Définissons les poids d'influence à rebours :

$$
w_N=c,\qquad w_n=A_n^{\mathsf T}w_{n+1}.
$$

Tous les poids sont non négatifs, par récurrence inverse. Alors

$$
\boxed{
|J(X_N)-J(\widehat X_N)|
\le w_0^{\mathsf T}b_0+
\sum_{n=0}^{N-1}w_{n+1}^{\mathsf T}\rho_n.
}
$$

**Preuve.** Multiplier l'inégalité d'évolution par le vecteur non négatif w_{n+1} :

$$
w_{n+1}^{\mathsf T}e_{n+1}
\le w_n^{\mathsf T}e_n+w_{n+1}^{\mathsf T}\rho_n.
$$

Sommer de n=0 à N-1 ; les termes intermédiaires se télescopent. Puis utiliser e_0≤b_0 et w_0≥0. Le résultat est démontré.

Si b_{n+1}=A_n b_n+rho_n est la récurrence majorante affine exacte, l'identité

$$
c^{\mathsf T}b_N=w_0^{\mathsf T}b_0+\sum_{n=0}^{N-1}w_{n+1}^{\mathsf T}\rho_n
$$

est exacte. La méthode inverse décompose ainsi le même certificat que la propagation directe, par origine et date des défauts. Elle ne constitue pas un majorant intrinsèquement plus petit que celui de la récurrence directe.

Le défaut rho_n est injecté à l'instant n+1 ; il doit être multiplié par w_{n+1}, et non w_n. Le calcul à rebours est un calcul de dépendances, pas une propagation physique rétroactive.

![Propagation inverse des poids sur quatre éléments](../illustrations/codex-xxxi-influentia.svg)

## 3. Influence, chemins et précision du certificat

Pour un défaut unitaire ajouté à la composante i à l'instant n+1, son effet sur la grandeur c^T b_N de la récurrence affine est exactement w_{n+1,i}, si tous les autres coefficients et défauts sont fixés. En effet, en notant v_i le vecteur de base correspondant,

$$
w_{n+1,i}=c^{\mathsf T}A_{N-1}\cdots A_{n+1}v_i.
$$

Un produit vide est l'identité. Le développement du produit donne une somme de produits de coefficients le long des chemins temporels jusqu'aux cibles de poids final positif. Comme les coefficients sont non négatifs, le poids est nul si et seulement si aucun chemin de produit strictement positif ne relie ce sommet à une cible de poids positif.

Un poids nul permet d'exclure la contribution de ce défaut au certificat de cette cible sur cet horizon, tant que les majorants et leurs hypothèses restent valides. Il ne garantit pas l'absence de conséquences sur les autres cibles, sur les invariants physiques ou au-delà de l'horizon. Un poids positif désigne une influence possible dans le modèle majorant, non une différence physique nécessairement observée.

Pour expliciter le caractère conservatif, définissons le reliquat non négatif

$$
s_n=A_ne_n+\rho_n-e_{n+1}.
$$

La même sommation donne l'identité

$$
c^{\mathsf T}e_N=w_0^{\mathsf T}e_0+
\sum_n w_{n+1}^{\mathsf T}\rho_n-
\sum_n w_{n+1}^{\mathsf T}s_n.
$$

L'écart avec le certificat comporte donc aussi l'éventuel excès de b_0 sur e_0. Le majorant est optimal pour la seule classe abstraite des récurrences non négatives satisfaisant ces inégalités : le choix e_0=b_0 et de l'égalité à chaque pas l'atteint. Cela n'établit pas que la trajectoire physique ou la grandeur J puisse l'atteindre ; les erreurs réelles peuvent être corrélées et se compenser.

## 4. Allocation d'un budget de précision

Pour une tolérance finale epsilon, posons

$$
B=\varepsilon-w_0^{\mathsf T}b_0.
$$

Si B≥0, toute allocation des défauts certifiés respectant

$$
\boxed{\sum_{n,i}w_{n+1,i}\rho_{n,i}\le B}
$$

garantit la précision de la cible. Si B<0, ce certificat ne laisse aucun budget supplémentaire : il faut resserrer les majorants ou réévaluer la stratégie ; cela ne prouve pas une violation de la tolérance réelle.

Pour des fractions gamma_{n,i}≥0 de somme au plus 1, on peut allouer, aux poids strictement positifs,

$$
\rho_{n,i}\le \frac{\gamma_{n,i} B}{w_{n+1,i}}.
$$

Les poids nuls ne sont pas soumis à cette contrainte particulière, mais restent soumis aux autres exigences. Lorsque les poids sont constants, une réduction delta du défaut local améliore le certificat de w_{n+1,i} delta. Pour comparer deux raffinements, il est donc pertinent de comparer la réduction certifiée à leur coût, pas seulement la taille de l'erreur locale.

Avec plusieurs cibles, chaque cible conserve son propre budget. Une somme pondérée de cibles ne garantit pas automatiquement chaque tolérance individuelle. Les contraintes de CUSTODIA, de conservation, de stabilité et d'admissibilité doivent être ajoutées.

Une optimisation des coûts peut être formulée sous ces contraintes, mais aucun choix glouton universel n'est démontré : les raffinements peuvent changer A_n, les défauts des autres régions, les coûts ou les dépendances. Dans ce cas, les poids et le certificat doivent être recalculés ou revalidés avant d'utiliser la réduction annoncée.

## 5. Extension — Observations à plusieurs instants

Supposons que l'erreur de la grandeur cumulée soit majorée par

$$
\sum_{n=0}^N c_n^{\mathsf T}e_n,\qquad c_n\ge0.
$$

Définissons

$$
w_N=c_N,\qquad w_n=c_n+A_n^{\mathsf T}w_{n+1}.
$$

Alors

$$
\boxed{
\sum_{n=0}^N c_n^{\mathsf T}e_n
\le w_0^{\mathsf T}b_0+\sum_{n=0}^{N-1}w_{n+1}^{\mathsf T}\rho_n.
}
$$

**Preuve.** L'inégalité multipliée par w_{n+1} devient w_{n+1}^T e_{n+1}≤w_n^T e_n-c_n^T e_n+w_{n+1}^T rho_n. Sommer puis utiliser w_N=c_N.

Une somme d'erreurs observées, une intégration temporelle discrète à poids non négatifs et plusieurs observations agrégées sont ainsi couvertes. Une garantie à tous les instants ou sur un maximum doit être construite explicitement ; une seule cible finale ne certifie pas les instants intermédiaires.

## 6. Distinction avec l'adjoint signé

Pour un modèle d'erreur linéaire signé exact z_{n+1}=B_n z_n+d_n et une observable linéaire l^T z_N, poser p_N=l, p_n=B_n^T p_{n+1}. Le même télescopage, cette fois avec des égalités, donne

$$
l^{\mathsf T}z_N=p_0^{\mathsf T}z_0+\sum_n p_{n+1}^{\mathsf T}d_n.
$$

Cette identité permet de comptabiliser les compensations de signes. Elle ne permet pas de multiplier une inégalité composante par composante par un poids négatif sans changer son sens. Pour des erreurs absolues, A_n=|B_n| (valeur absolue par coefficient) donne un majorant valide, mais potentiellement moins précis. Une linéarisation autour d'une trajectoire n'est pas un modèle d'erreur exact sans contrôle des termes non linéaires restants.

Exemple : z=(1,1), B de première ligne (1,-1), et observation de la première sortie. L'erreur signée finale est nulle alors que le majorant absolu peut valoir 2. Les deux résultats ne se contredisent pas.

## 7. Exemple calculé — Quatre régions

Prenons une récurrence majorante constante

$$
A=\frac14\begin{pmatrix}
2&1&0&0\\1&2&1&0\\0&1&2&1\\0&0&1&2
\end{pmatrix},\qquad c=(1,0,0,0)^{\mathsf T}.
$$

Cette matrice est un modèle d'influence numérique, non une loi de conservation d'énergie physique. À trois pas de l'observation, les poids valent

$$
w_{N-3}=\frac1{64}(14,14,6,1)^{\mathsf T}.
$$

À deux pas : (5,4,1,0)^T/16 ; à un pas : (2,1,0,0)^T/4 ; à l'instant cible : (1,0,0,0)^T.

Pour des erreurs initiales majorées par (1,1,2,4)^T et sans nouveaux défauts, la borne de l'erreur finale de la première région est 44/64=0,6875. Les contributions de ces quatre régions sont respectivement 14/64, 14/64, 12/64 et 4/64. Réduire d'une même quantité la borne de la première région ou de la quatrième n'a donc pas le même effet : à réduction locale égale, le bénéfice certifié est quatorze fois plus grand pour la première région, sous coefficients fixes.

La région la plus éloignée est moins influente dans cet exemple précis. Une contrainte globale, une autre cible ou une autre dynamique peut changer complètement ce classement.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxxi-influentia.cjs) utilise des entiers arbitraires (BigInt), avec dénominateurs communs pour les coefficients rationnels. L'algorithme de test a été exécuté dans un environnement JavaScript.

- 512 configurations de quatre pas sur trois composantes, avec matrices non négatives de dénominateur 4, défauts de dénominateur 4, états initiaux et poids cibles binaires : égalité exacte de la majoration directe et de la décomposition inverse.
- 6 144 injections unitaires de défauts (sur les numérateurs des défauts rationnels) : concordance de la réponse directe et du poids inverse, dont 1 750 poids nuls.
- 2 048 pas de sous-solutions non négatives et 512 identités de reliquats : validation de la borne et de la décomposition du défaut de saturation.
- 512 observations cumulées : égalité des formules directe et inverse avec poids à plusieurs instants.
- Contre-exemple de compensation signée et vérification exacte des poids de l'exemple à quatre régions.

Toutes les assertions ont réussi lors de la qualification de l'algorithme. Les tests ne valident pas la construction des majorants pour des solveurs physiques réels, ne prouvent pas de gain CPU et ne constituent pas une qualification native des frameworks.

## 9. Applications et limites

- HYDROS : fournir des majorants d'influence certifiés pour ses lois et solveurs, et définir les observables physiques et normes concernées. Pour une projection elliptique, les poids peuvent être globaux malgré un stencil local.
- MORPHOS : fournir géométrie, incidence et dépendances des transformations, sans reproduire les lois physiques.
- COUPLING : ordonnancer les certificats par cible et horizon, réutiliser les poids dont les dépendances restent valides, invalider ceux qui changent.
- ZETA : appliquer le mécanisme aux grandeurs d'intérêt disposant de métriques et majorants vérifiables.
- ARKHÉ Origins : définir les besoins applicatifs de précision et exploiter les capacités génériques qualifiées. La visibilité d'un élément ne constitue pas une preuve d'absence d'influence physique.

Le coût du calcul inverse, des données nécessaires, du stockage des poids, de leur invalidation et des raffinements doit être comparé aux économies obtenues. Une modification de cible ou de calendrier exige une nouvelle validation. Une certification relative à une référence discrète n'est pas une preuve de précision par rapport à la physique continue. Aucun invariant physique ne peut être écarté au seul motif qu'il est absent de la grandeur d'intérêt.

## 10. Formulation et statut

> La précision d'une résolution doit tenir compte de l'influence de ses défauts sur les grandeurs recherchées. Les exigences de précision peuvent être propagées à rebours à travers les dépendances temporelles, afin de borner la contribution de chaque défaut local et d'allouer les ressources numériques sans dépasser les tolérances certifiées.

**Statut :** démontré sous hypothèses. Application des principes établis de dualité matricielle, des systèmes positifs, des adjoints discrets et du contrôle d'erreur orienté vers une grandeur d'intérêt. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XXXII — PRAEVISIO.

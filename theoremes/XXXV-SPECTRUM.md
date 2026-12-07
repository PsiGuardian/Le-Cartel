# CODEX XXXV — SPECTRUM

## Structure spectrale du Laplacien discret et certification des résolutions de pression

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [IX — INVARIANTIA et XIII — PRESSURA](IX-XIV.md), [XV — ORBITA](XV-ORBITA.md), [XXXIII — ORTHOGONALITAS](XXXIII-ORTHOGONALITAS.md), [XXXIV — CORRECTIO](XXXIV-CORRECTIO.md).

## 1. Hypothèses et opérateur

Considérons un domaine cartésien périodique de dimension d, discrétisé uniformément le long de chaque axe j en n_j≥2 cellules de pas h_j>0. Les longueurs physiques sont L_j=n_j h_j, et le nombre total de cellules N=∏_j n_j. Les indices i_j sont pris modulo n_j. L'opérateur positif A=-Δ_h est défini par

$$
(Ap)_i=\sum_{j=1}^d\frac{2p_i-p_{i+e_j}-p_{i-e_j}}{h_j^2}.
$$

Pour n_j=2 les deux voisins coïncident et les deux contributions sont conservées. Un axe réduit à une cellule peut être omis, sa contribution étant nulle. Le produit scalaire est euclidien, ou multiplié par le volume uniforme des cellules. La grille est complète, sans obstacles ni variation spatiale des coefficients. Les résultats s'appliquent à PRESSURA si le produit discret DD^* coïncide réellement avec cet opérateur, avec les mêmes métriques. C'est notamment le cas d'une divergence de différences entre flux de faces et de son adjoint euclidien sur une grille périodique uniforme.

La pression p désigne ici le multiplicateur de projection, avec les facteurs physiques et temporels incorporés conformément au contrat de PRESSURA. Elle ne s'identifie pas nécessairement à une pression en pascals. Une divergence centrée sur une grille colocalisée peut conduire à un autre opérateur, voire à des modes nuls supplémentaires ; il faut vérifier le stencil effectif.

![Modes propres et spectre](../illustrations/codex-xxxv-spectrum.svg)

## 2. Théorème — Modes propres de Fourier

Pour k_j∈{0,…,n_j−1}, définissons les modes normalisés dans la métrique euclidienne

$$
\phi_k(i)=N^{-1/2}\exp\left(2\pi\mathrm i\sum_j\frac{k_j i_j}{n_j}\right).
$$

**Théorème.** Ces N modes constituent une base orthonormale complexe et vérifient

$$
\boxed{A\phi_k=\lambda_k\phi_k,\qquad
\lambda_k=4\sum_{j=1}^d\frac{\sin^2(\pi k_j/n_j)}{h_j^2}.}
$$

**Preuve.** Une translation de ±e_j multiplie le mode par exp(±2π i k_j/n_j). En substituant dans le stencil, la contribution de l'axe est (2−2 cos(2π k_j/n_j))/h_j². L'identité 2−2 cos(2θ)=4 sin²θ donne la valeur propre annoncée. L'orthogonalité résulte du produit des sommes géométriques de racines de l'unité sur chaque axe : la somme vaut zéro si les fréquences diffèrent sur au moins un axe, et N avant normalisation sinon. Les N modes sont donc une base. Pour des champs réels, les coefficients de fréquences opposées sont conjugués ; on peut aussi prendre des sinus et cosinus réels.

Toutes les valeurs propres sont non négatives ; le seul mode nul est k=0, car chacun des termes s'annule uniquement lorsque k_j=0 dans la plage choisie. Le noyau est donc l'espace des constantes. Le second membre b doit être de moyenne nulle pour que Ap=b soit compatible. La solution est unique à une constante près. La jauge de moyenne nulle fixe cette constante.

## 3. Théorème — Extrêmes spectraux

La plus petite valeur propre strictement positive est

$$
\boxed{\lambda_+=4\min_j\frac{\sin^2(\pi/n_j)}{h_j^2}.}
$$

En effet, tout mode non constant possède un indice non nul sur au moins un axe. Sur cet axe le sinus carré minimal non nul est sin²(π/n_j), atteint pour k_j=1 ou n_j−1. Les autres axes contribuent des termes non négatifs. Le minimum est atteint par un mode actif seulement sur un axe minimisant cette expression.

La plus grande valeur propre est

$$
\boxed{\lambda_{\max}=4\sum_j\frac{\sin^2(\pi\lfloor n_j/2\rfloor/n_j)}{h_j^2}.}
$$

Chaque terme indépendant est maximisé à l'indice entier le plus proche de n_j/2. Si tous les n_j sont pairs, lambda_max=4∑_j h_j^{-2}. Pour une grille cubique isotrope n_j=n, h_j=h, avec n pair,

$$
\kappa(A|_{\mathbf1^\perp})=\frac{\lambda_{\max}}{\lambda_+}
=\frac{d}{\sin^2(\pi/n)}.
$$

Le conditionnement de l'opérateur complet singulier n'est pas fini : ce rapport concerne explicitement le sous-espace de moyenne nulle. CONVERGENTIA (XXXVII) traitera le lien avec les solveurs itératifs.

## 4. Taille physique et résolution

Écrivons chaque minimum axial sous la forme

$$
\frac{4n_j^2}{L_j^2}\sin^2(\pi/n_j).
$$

Pour n_j≥2, l'inégalité 2x/π≤sin x≤x sur [0,π/2] fournit, avec L_max=max_j L_j,

$$
\boxed{\frac{16}{L_{\max}^2}\le\lambda_+\le\frac{4\pi^2}{L_{\max}^2}.}
$$

À longueurs physiques fixes, lorsque tous les pas tendent vers zéro, lambda_+ tend vers 4π²/L_max². À pas fixes et taille croissante, lambda_+ tend vers zéro si au moins une longueur devient infinie. Une grille anisotrope à résolution finie nécessite le minimum axial exact ; la longueur maximale seule ne détermine pas toujours l'axe minimisant.

À domaine cubique fixe et raffinement uniforme, lambda_max croît comme h^{-2}, tandis que lambda_+ tend vers une constante positive. Le conditionnement augmente donc quadratiquement en n. À pas fixe, élargir le domaine dégrade au contraire directement le contrôle des modes de grande longueur d'onde par le résidu.

Cette analyse concerne le spectre du schéma discret et non son erreur de discrétisation par rapport à la solution continue. Le raffinement augmente le nombre de degrés de liberté et peut améliorer la précision de discrétisation, tout en détériorant le conditionnement algébrique.

## 5. Théorème — Bornes de résidu

Soit Ap=b compatible, et p_hat une approximation. Posons r=b-A p_hat et e=p-p_hat. Notons e_perp=e−mean(e)1, l'erreur de pression indépendante de la jauge. Alors r=A e_perp. Dans la norme euclidienne, ou la norme multipliée par le volume uniforme des cellules, Parseval donne

$$
\boxed{\frac{\|r\|}{\lambda_{\max}}\le\|e_\perp\|\le\frac{\|r\|}{\lambda_+}.}
$$

**Preuve.** En base de Fourier, pour tout mode non nul, r_k=lambda_k e_k. Sommer les carrés et borner lambda_k entre lambda_+ et lambda_max.

En outre, si A=DD^*, l'erreur de vitesse de projection est D^*e. Comme ||D^*e||²=<e,Ae>, appliquer les mêmes bornes spectrales, ou PRESSURA, pour obtenir

$$
\boxed{\frac{\|r\|}{\sqrt{\lambda_{\max}}}\le\|u-\widehat u\|\le\frac{\|r\|}{\sqrt{\lambda_+}}.}
$$

Les normes de vitesse et de contrainte doivent être celles du couple d'opérateurs adjoints. Les bornes sont optimales uniformément : choisir une erreur dans un mode propre extrême donne l'égalité correspondante, y compris pour un champ réel (prendre une partie réelle ou imaginaire non nulle).

Pour une tolérance de vitesse epsilon_u, le critère suffisant ||r||≤sqrt(lambda_+) epsilon_u garantit cette précision de projection. Pour une tolérance de pression de jauge fixée epsilon_p, prendre ||r||≤lambda_+ epsilon_p. Si les deux critères sont requis, utiliser le plus strict. Une tolérance relative au second membre ne remplace pas automatiquement un budget absolu. Si lambda_+ est évalué numériquement pour une certification rigoureuse, employer un minorant garanti de sa valeur, et un majorant garanti de la norme résiduelle.

Le résultat ne contrôle pas les erreurs antérieures du champ provisoire, les autres sous-étapes de simulation ou la solution physique continue. CERTIFICATIO (XXXVIII) précisera l'identité quadratique résiduelle.

## 6. Résolution spectrale et correction

Avec la transformée de Fourier orthonormale, l'équation Ap=b devient, mode par mode,

$$
\lambda_k\widetilde p_k=\widetilde b_k.
$$

Pour un second membre compatible, la solution de moyenne nulle est donnée par

$$
\boxed{\widetilde p_0=0,\qquad
\widetilde p_k=\frac{\widetilde b_k}{\lambda_k}\quad(k\ne0).}
$$

La transformation inverse reconstruit p. Un mode nul de b implique un mode nul de p dans cette jauge. Le mode constant de b doit être nul ; il ne faut pas masquer une incompatibilité physique en l'effaçant sans diagnostic.

CORRECTIO permet de réutiliser une pression antérieure : appliquer cette formule au résidu courant pour calculer delta p. Les valeurs propres et leurs inverses non nuls peuvent être conservés tant que l'opérateur et ses conventions restent valides. Une FFT multidimensionnelle fournit classiquement un coût O(N∑_j log n_j)=O(N log N) pour la transformation et sa réciproque, avec O(N) divisions modales. Ce coût asymptotique ne préjuge pas des constantes, transferts, allocations, de la précision finie ou des performances des bibliothèques. La décomposition spectrale n'est pas une preuve de gain par rapport à un solveur déjà optimisé. Le caractère périodique global n'autorise pas une correction spatiale locale arbitraire.

Une extension directe à des coefficients constants positifs a_j par axe remplace chaque terme de lambda_k par a_j fois ce terme, si l'opérateur est défini avec ces coefficients. Le minimum et le maximum se calculent de la même façon ; les estimations de longueur de la section 4 correspondent au cas a_j=1. Les coefficients variables, obstacles, maillages non uniformes et frontières non périodiques requièrent un spectre différent ou des majorants/minorants justifiés. La FFT peut éventuellement intervenir comme préconditionneur, mais la formule diagonale seule ne résout plus le problème général.

## 7. Exemple — Domaine cubique

Pour une grille 32³ de côté physique 1 m et pas 1/32 m :

$$
\lambda_+=4096\sin^2(\pi/32)\approx39{,}35175\ {\rm m}^{-2},
\qquad \lambda_{\max}=12288\ {\rm m}^{-2}.
$$

Le rapport spectral est d'environ 312,26. Dans le modèle euclidien compatible, un résidu de norme 10^{-3} dans les unités du second membre fournit une borne d'erreur de pression de jauge fixée d'environ 2,54×10^{-5} et une borne d'erreur de vitesse d'environ 1,59×10^{-4}, dans les unités correspondantes. Il ne faut pas attribuer automatiquement ces valeurs à des pascals ou m/s sans connaître la normalisation des champs et de leurs normes.

Pour des résidus de même norme mais entièrement portés par un mode de valeur propre minimale ou maximale, le rapport entre les erreurs de pression est kappa ; celui entre les erreurs de vitesse est sqrt(kappa). Le contenu fréquentiel est donc déterminant.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxxv-spectrum.cjs) a été exécuté sous forme d'algorithme JavaScript. Les tests exacts utilisent BigInt, des bases réelles trigonométriques multipliées par des constantes appropriées et des coefficients axiaux entiers 1, 4, 9 (pas 1, 1/2, 1/3).

- 65 produits scalaires vérifiant l'orthogonalité des bases réelles en dimensions axiales 2, 3, 4, 6.
- 84 grilles (4 en 1D, 16 en 2D et 64 en 3D), avec 3 615 modes tensoriels vérifiés exactement par application du stencil, y compris les axes à deux cellules et les dimensions impaires. Les extrêmes spectraux et l'unicité du mode nul sont contrôlés sur chaque grille.
- 672 champs entiers centrés : compatibilité, bornes de pression et de vitesse, inégalités de Rayleigh et égalité avec l'énergie quadratique du gradient discret.
- 309 modes extrêmes vérifiant exactement les égalités de saturation des bornes.
- 2 079 modes cosinus pour les tailles axiales de 2 à 64 : contrôle en virgule flottante de l'équation propre (erreur absolue normalisée par 4/h² inférieure à 2×10^{-13}, maximum observé environ 2,78×10^{-14}).
- Trois résolutions par transformée de Fourier directe sur des grilles 5×7, 5×4×3, 8×7×5 : 375 comparaisons de composantes avec un champ de pression connu de moyenne nulle, à tolérance absolue 10^{-10}.

Toutes les assertions ont réussi. Les contrôles flottants sont des vérifications numériques, non des preuves d'arrondis certifiés. La transformée directe est un oracle de test, pas une implémentation FFT ni un benchmark. Les opérateurs natifs de HYDROS, la robustesse sur de grands maillages, les frontières réelles et les gains de performance ne sont pas qualifiés.

## 9. Applications et responsabilités

HYDROS possède les opérateurs, adjoints, unités, conditions de frontière, solveurs et critères d'arrêt. Avant toute intégration, identifier ses capacités FFT existantes, vérifier le stencil réel et les métriques, puis comparer la résolution spectrale à la référence itérative, à tolérance physique identique. MORPHOS fournit les caractéristiques géométriques utiles ; COUPLING coordonne versions, invalidations et ordonnancement sans dupliquer les solveurs. ARKHÉ Origins exploite les capacités génériques qualifiées. Aucune modification native n'est effectuée par ce théorème.

## 10. Formulation et statut

> Dans un domaine cartésien périodique uniforme, la résolution de pression se décompose exactement en modes de Fourier. Leurs valeurs propres déterminent les facteurs d'amplification des résidus et les conditions de précision. La dimension physique du domaine et la résolution du maillage doivent être distinguées.

**Statut :** démontré sous hypothèses. Application des résultats établis sur les matrices circulantes, Fourier discret, le Laplacien périodique et les estimations spectrales. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement pour les tailles spécifiées, et numériquement pour les autres ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XXXVI — SEPARATIO.

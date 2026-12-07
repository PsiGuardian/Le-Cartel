# CODEX VIII — PARSIMONIA GEOMETRICA

## Théorème de réduction symétrique et d'intensification différentielle des calculs

**Angle · Énergie · Symétrie · Perte · Temps**

Ce théorème réunit les principes de conservation de la symétrie, de réduction par équivalence et de contrôle des erreurs. Il s'applique aux systèmes discrets en interaction, indépendamment de leur dimension géométrique.

| Catégorie | Rôle |
|---|---|
| Angle | Géométrie des états et de leurs interactions |
| Énergie | Quantités physiques et bilans |
| Symétrie | Équivalence des états et mutualisation |
| Perte | Transmission et transformation de l'énergie |
| Temps | Évolution, propagation et validité des équivalences |

L'erreur numérique est distinguée de la perte énergétique physique.

## 1. Énoncé

Soit un système de $N$ éléments dont l'état complet évolue selon une règle déterministe $F_n$.

Les éléments appartenant à une même classe de symétrie peuvent être représentés par une évolution commune, si les états, les interactions et les conditions d'évolution respectent cette symétrie.

Une réduction approximative est admissible si son erreur, propagée dans le temps, respecte une tolérance explicite. Lorsque cette condition cesse d'être garantie, il faut réévaluer les classes et individualiser les résolutions concernées, ou employer une autre résolution satisfaisant la tolérance.

## 2. Définition et hypothèses

Soit $X_n=(x_{1,n},\ldots,x_{N,n})$ l'état complet et

$$
X_{n+1}=F_n(X_n).
$$

Une transformation $S$ agit sur les indices et, si nécessaire, sur les composantes géométriques de leurs états.

L'évolution est équivariante si, pour chaque instant considéré,

$$
F_n(SX)=S F_n(X).
$$

Cette hypothèse doit inclure les interactions, les sources, les conditions aux limites, les paramètres et le traitement des événements simultanés. Une ressemblance visuelle ou une égalité locale momentanée ne suffit pas.

## 3. Conservation de la symétrie

**Proposition.** Si $SX_0=X_0$ et si chaque $F_n$ est équivariante sous $S$, alors $SX_n=X_n$ pour tout $n$.

**Démonstration.** Supposons $SX_n=X_n$. Par équivariance,

$$
SX_{n+1}=SF_n(X_n)=F_n(SX_n)=F_n(X_n)=X_{n+1}.
$$

L'hypothèse initiale et la récurrence concluent la démonstration.

Plus généralement,

$$
(F_{n-1}\circ\cdots\circ F_0)(SX)
=S(F_{n-1}\circ\cdots\circ F_0)(X).
$$

Une succession entière d'évolutions peut donc être reconstruite par symétrie lorsque les hypothèses restent satisfaites.

## 4. Réduction quantitative des résolutions

Soit $G$ un groupe de transformations préservant l'état initial et les règles d'évolution. Les orbites de son action sur les éléments forment $K$ classes $\mathcal C_1,\ldots,\mathcal C_K$.

Un représentant par orbite suffit à reconstruire l'état complet. En effet, si $j=g(i)$, l'invariance de l'état impose $x_j=g(x_i)$, avec l'action appropriée sur les composantes. Les représentants doivent également respecter les transformations qui les laissent fixes.

Notons $J$ l'extraction des représentants et $I$ la reconstruction des états invariants, de sorte que $IJX=X$ sur cet espace. L'évolution réduite

$$
Y_{n+1}=JF_n(IY_n),\qquad Y_0=JX_0
$$

satisfait exactement $IY_n=X_n$ en arithmétique exacte, par récurrence et conservation de l'invariance.

Cette identité établit l'existence d'une représentation réduite. Elle ne garantit pas à elle seule une implémentation moins coûteuse : le calcul de la règle réduite doit exploiter réellement les orbites et leurs interactions.

Si chaque résolution individuelle a le même coût et si une seule résolution de même coût suffit par classe, le facteur idéal et la proportion de résolutions évitables sont

$$
R=\frac{N}{K},\qquad P=1-\frac{K}{N}.
$$

![Réduction de 64 résolutions à une résolution commune](illustrations/codex-viii-reduction.svg)

Exemple : pour un million d'éléments et mille classes, le facteur idéal vaut 1 000 et la proportion évitable 99,9 %. Ce n'est pas une accélération CPU mesurée. La détection des classes, les interactions, la reconstruction et les communications ont un coût.

## 5. Propagation locale des différences

Soit un graphe fixe de dépendances dans lequel la mise à jour d'un élément dépend seulement de son état et des voisins immédiats. Comparons deux évolutions soumises aux mêmes règles et conditions extérieures, dont les états initiaux diffèrent uniquement en un élément $j$.

**Proposition.** Pour une distance $d(i,j)$ mesurant le plus court chemin de dépendance de $j$ vers $i$,

$$
d(i,j)>n\ \Longrightarrow\ x_{i,n}=\widehat x_{i,n}.
$$

**Démonstration.** À l'instant initial, seul $j$ diffère. Si aucun élément à distance supérieure à $n$ ne diffère, les entrées de chaque élément à distance supérieure à $n+1$ sont identiques dans les deux évolutions. Sa mise à jour déterministe est donc identique. La récurrence conclut.

![Propagation dans un circuit à huit éléments](illustrations/codex-viii-propagation.svg)

La zone ainsi délimitée est potentiellement affectée : toutes ses composantes ne changent pas nécessairement. Ce résultat justifie les invalidations locales, sous l'hypothèse de dépendances locales effectives. Pour des dépendances variables, il faut suivre les chemins causaux dans le temps.

Une résolution implicite ou globale, telle qu'une projection de pression elliptique, ne satisfait pas automatiquement cette hypothèse.

## 6. Contrôle global des différences

Soient $X_n$ l'état exact et $\widehat X_n$ l'état réduit reconstruit dans le même espace normé. Définissons

$$
e_n=\|X_n-\widehat X_n\|,\qquad
r_n=\|F_n(\widehat X_n)-\widehat X_{n+1}\|.
$$

Supposons que $F_n$ soit Lipschitzienne sur le domaine contenant les états considérés, avec constante $L_n\geq0$.

$$
\|F_n(X)-F_n(Y)\|\leq L_n\|X-Y\|.
$$

**Démonstration.** En ajoutant puis retranchant $F_n(\widehat X_n)$, l'inégalité triangulaire donne

$$
\begin{aligned}
e_{n+1}
&=\|F_n(X_n)-\widehat X_{n+1}\|\\
&\leq \|F_n(X_n)-F_n(\widehat X_n)\|+r_n\\
&\leq L_ne_n+r_n.
\end{aligned}
$$

Par itération, avec les produits vides égaux à 1,

$$
e_n\leq
\left(\prod_{j=0}^{n-1}L_j\right)e_0+
\sum_{k=0}^{n-1}\left(\prod_{j=k+1}^{n-1}L_j\right)r_k.
$$

Pour $L_n=L$, on retrouve

$$
e_n\leq L^ne_0+\sum_{k=0}^{n-1}L^{n-1-k}r_k.
$$

| Régime | Conséquence pour la borne |
|---|---|
| $L<1$ | Atténuation des erreurs antérieures |
| $L=1$ | Accumulation possible |
| $L>1$ | Amplification possible |

Ces estimations ne garantissent pas que chaque perturbation atteigne la borne.

## 7. Intensification différentielle locale

Pour chaque composante, supposons disponibles des coefficients d'influence non négatifs $a_{ij,n}$ vérifiant

$$
\|F_{i,n}(X)-F_{i,n}(Y)\|
\leq\sum_j a_{ij,n}\|x_j-y_j\|.
$$

En définissant les erreurs et résidus locaux comme à la section précédente, l'inégalité triangulaire appliquée composante par composante donne

$$
\boxed{\mathbf e_{n+1}\leq A_n\mathbf e_n+\mathbf r_n}
$$

où $A_n=(a_{ij,n})$, et les inégalités sont composante par composante.

Si $\mathbf b_0\geq\mathbf e_0$ et si $\boldsymbol\rho_n\geq\mathbf r_n$ sont des majorants certifiés, la récurrence

$$
\mathbf b_{n+1}=A_n\mathbf b_n+\boldsymbol\rho_n
$$

assure $\mathbf b_n\geq\mathbf e_n$ à tout instant. La démonstration découle de la non-négativité de $A_n$ et d'une récurrence.

La décision numérique peut alors suivre les règles suivantes :

- Équivalence exacte : mutualiser sans erreur supplémentaire.
- Écart borné et admissible : autoriser une mutualisation approximative.
- Borne non admissible : subdiviser, recalculer ou changer de méthode ; contrôler à nouveau la borne.
- Propagation : réévaluer les dépendances concernées.
- Retour à l'équivalence : mutualiser à nouveau si l'équivalence est établie.

![Intensification différentielle autour d'une perturbation](illustrations/codex-viii-intensification.svg)

Les différences géométriques sont des indicateurs de raffinement, non des preuves suffisantes de l'erreur. Le contrôle final appartient aux majorants effectivement établis. La tolérance est un paramètre numérique, non une nouvelle propriété physique.

## 8. Application à Navier–Stokes et HYDROS

Pour une équation discrète de pression $Ap=b$, posons $r=b-A\widehat p$.

Si $A$ est symétrique définie positive sur l'espace considéré (après fixation de la jauge et élimination de tout noyau pertinent), alors

$$
p-\widehat p=A^{-1}r.
$$

La norme spectrale de l'inverse vaut $1/\lambda_{\min}(A)$, d'où

$$
\boxed{\|p-\widehat p\|_2\leq
\frac{\|r\|_2}{\lambda_{\min}(A)}}.
$$

Une borne inférieure strictement positive et démontrée de $\lambda_{\min}(A)$ peut être utilisée à sa place. Un résidu local faible ne suffit pas à lui seul à établir une faible erreur globale.

| Phénomène | Réduction recherchée | Intensification nécessaire |
|---|---|---|
| Pression | Symétries de l'opérateur et des conditions globales | Résidu et erreur non admissibles |
| Vitesse | Champs équivalents | Gradients ou défauts de résolution |
| Agitation | États statistiques communs | Différences énergétiques |
| Tourbillons | Invariances géométriques | Concentration des gradients |
| Fluide–solide | Contacts équivalents | Modification des interfaces |
| Surfaces libres | Régions homogènes | Variation des interfaces |
| Turbulence | Régimes statistiquement équivalents | Fluctuations non représentées |

Ces applications constituent des pistes algorithmiques à qualifier, et non des résultats de performance déjà mesurés. Ce théorème ne démontre ni l'existence globale ni la formation de singularités pour Navier–Stokes.

## 9. Application aux frameworks

| Framework | Responsabilité |
|---|---|
| HYDROS | Réduire les résolutions physiques équivalentes et contrôler les bilans. |
| MORPHOS | Mutualiser les géométries, transformations et structures symétriques. |
| ZETA | Mutualiser les traitements cognitifs dont les entrées et les états pertinents sont équivalents. |
| COUPLING | Propager les invalidations et ordonnancer les réactivations causales. |
| ARKHÉ Origins | Intégrer les capacités qualifiées sans reproduire leurs mécanismes. |

Privilégier la réutilisation des capacités existantes, notamment PROVISORIA et PARSIMONIA. La conservation physique, la cohérence causale et les différences individuelles restent impératives.

## 10. Corollaire — Le calcul minimal admissible

Soient $C(\mathcal R)$ le coût d'une stratégie de réduction et $B(\mathcal R)$ une borne d'erreur démontrée. L'objectif est

$$
\inf_{\mathcal R\in\mathcal A,\ B(\mathcal R)\leq\varepsilon}
C(\mathcal R),
$$

où $\mathcal A$ contient les stratégies satisfaisant les invariants physiques et causaux requis. Si l'infimum est atteint, il définit un minimum admissible.

À $\varepsilon=0$, la réduction recherchée est exacte. Une tolérance positive autorise une approximation contrôlée.

Cette formulation ne garantit ni l'existence d'un minimiseur ni la capacité d'un algorithme à le trouver. Une optimisation pratique doit intégrer les coûts de détection, de contrôle et de reconstruction.

## 11. Formulation du CODEX

> La symétrie permet de mutualiser les évolutions équivalentes. La différence impose leur individualisation lorsqu'elle affecte le résultat et que la réduction ne respecte plus les exigences de précision. Le temps détermine leur propagation. La géométrie organise leurs interactions. L'énergie et ses transmissions contraignent leur cohérence physique.

Toute évolution doit être calculée avec le minimum de résolutions nécessaire à la conservation des propriétés du système, dans les limites d'erreur explicitement admises.

**Portée scientifique.** Ce document rassemble des résultats conditionnels démontrables fondés sur des notions mathématiques établies (équivariance, orbites, dépendances locales, estimations lipschitziennes et résidus). Le CODEX en propose une formulation unifiée pour la conception de simulateurs. Il ne revendique pas leur nouveauté mathématique ni une résolution du problème du millénaire. Les illustrations sont des schémas explicatifs, non des résultats de simulation.

[Retour au dépôt](README.md) · [Codex des régimes de forme](CODEX-REGIMES.md) · [Simulation ELECTRA](https://psiguardian.github.io/Le-Cartel/)

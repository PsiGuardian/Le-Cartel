# CODEX XVI — STABILITAS

## Conservation des symétries résiduelles après perturbation

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [IX — INVARIANTIA](IX-XIV.md), [XV — ORBITA](XV-ORBITA.md), [XV.1 — ORBITA VECTORIALIS](XV.1-ORBITA-VECTORIALIS.md).

## 1. Hypothèses et énoncé

Soit un groupe $G$ agissant sur les éléments d'un système, sur leurs états complets et, si nécessaire, sur les paramètres, sources et conditions aux limites. Notons $T_g$ l'action sur les états. Pour une évolution déterministe $X_{n+1}=F_n(X_n)$, posons

$$
\operatorname{Eq}(F_n)=\{g\in G:F_nT_g=T_gF_n\},
\qquad \operatorname{Stab}(X_n)=\{g\in G:T_gX_n=X_n\}.
$$

Les égalités d'opérateurs sont prises sur un domaine invariant sous l'action. Toutes les entrées pertinentes sont incluses dans l'état ou dans la règle $F_n$.

Après perturbation à l'instant $k$, définissons, pour un horizon fini $m\ge k$,

$$
H_{k,m}=\operatorname{Stab}(X_k)\cap
\bigcap_{n=k}^{m-1}\operatorname{Eq}(F_n).
$$

**Théorème.** $H_{k,m}$ est un sous-groupe de $G$, et

$$
T_hX_n=X_n\quad
(h\in H_{k,m},\ k\le n\le m).
$$

Il fournit la plus grande symétrie commune aux données initiales de cet intervalle et aux règles entières sur cet intervalle, parmi les transformations de $G$. La trajectoire particulière peut posséder davantage de symétries ; le résultat n'affirme pas que ce sous-groupe épuise toutes les réductions possibles.

## 2. Démonstration

Le stabilisateur est un sous-groupe : l'identité fixe l'état, la composition de deux transformations le fixant le fixe également, et l'inverse d'une transformation qui le fixe le fixe aussi.

De même, les transformations commutant avec un opérateur forment un sous-groupe : la commutation se conserve par composition et par inversion de transformations inversibles. L'intersection de ces sous-groupes est un sous-groupe.

Pour tout $h\in H_{k,m}$, l'état $X_k$ est invariant. Si $T_hX_n=X_n$, alors

$$
T_hX_{n+1}=T_hF_n(X_n)=F_n(T_hX_n)=F_n(X_n)=X_{n+1}.
$$

La récurrence établit le résultat. La maximalité parmi les sous-groupes satisfaisant toutes ces conditions découle directement de leur intersection.

### Cas d'un opérateur linéaire et d'une perturbation additive

Si $AX=b$ admet une solution unique, le sous-groupe garanti après remplacement par $A',b'$ est

$$
H=\{g\in G:T_gA'=A'T_g,\ T_gb'=b'\}.
$$

En effet, $A'T_gX'=T_gA'X'=T_gb'=b'$ ; l'unicité impose $T_gX'=X'$.

Pour des champs linéaires, si $X$ est invariant sous $G$ et $X'=X+\delta X$, alors, relativement à $G$,

$$
\operatorname{Stab}(X')=\operatorname{Stab}(\delta X).
$$

C'est une conséquence de $T_g(X+\delta X)-(X+\delta X)=T_g\delta X-\delta X$. Il faut encore intersecter avec les symétries des règles modifiées. Pour des paramètres transformés non linéairement, tester directement les données nouvelles.

## 3. Raffinement des orbites sans reconstruction globale obligatoire

Si $H\subseteq G$, chaque orbite de $H$ est incluse dans une orbite de $G$ :

$$
H i\subseteq G i.
$$

La partition de $H$ raffine donc celle de $G$. Pour un ensemble fini de $N$ éléments,

$$
K_G\le K_H\le N.
$$

Cette inclusion est immédiate puisque toute transformation de $H$ appartient à $G$. Les anciennes classes se subdivisent seulement là où l'action de $H$ l'exige. Les nouvelles valeurs représentatives peuvent être extraites de l'état reconstruit avant application de la perturbation, puis corrigées par celle-ci. Pour des vecteurs, appliquer les transformations de XV.1 ; un stabilisateur de point plus petit peut aussi autoriser davantage de composantes indépendantes.

La répartition des classes est un critère d'équivalence, pas un certificat d'immobilité. Les représentants dont les entrées changent doivent être recalculés, y compris si leur classe n'est pas subdivisée. Une pression elliptique peut être affectée partout.

![Deux classes avant perturbation, cinq après](../illustrations/codex-xvi-stabilitas.svg)

## 4. Évolution des garanties dans le temps

Si $H_n$ est un sous-groupe déjà certifié et qu'un événement transforme l'état en $\widetilde X_n$ et la règle en $\widetilde F_n$, un choix conservatif est

$$
H_{n+1}^{\rm cert}=H_n\cap\operatorname{Stab}(\widetilde X_n)
\cap\operatorname{Eq}(\widetilde F_n).
$$

Les garanties obtenues par cette seule procédure sont décroissantes. Les symétries réelles ne le sont pas nécessairement : une évolution non injective, une compensation ou un changement des données peut rétablir des égalités.

Pour regrouper à nouveau des classes, vérifier l'invariance de l'état et des conditions d'évolution, ou établir une borne d'erreur selon VIII et XIV. Une proximité numérique ne constitue pas une symétrie exacte. Lorsque les entrées futures sont inconnues, la garantie doit être réévaluée à chaque événement pertinent.

## 5. Exemple exact : noyau et hexagone

Reprenons le réseau diffusif de XV : un centre et six sommets numérotés de 0 à 5 autour du centre. Le centre est relié aux six sommets ; chaque sommet est relié au centre et à ses deux voisins. Les échanges simultanés sont

$$
E_i'=E_i+\frac18\sum_{j\sim i}(E_j-E_i).
$$

L'opérateur respecte les douze transformations du groupe diédral $D_6$ (six rotations et six réflexions). Initialement, le centre contient 6 unités, les sommets 0 ; deux orbites scalaires suffisent.

Redistribuons une unité du centre au sommet 0. Le centre contient désormais 5, le sommet 0 contient 1, les autres 0. Parmi les douze transformations, seules l'identité et la réflexion $i\mapsto-i\pmod6$ préservent cet état. La règle restant inchangée, cette réflexion est garantie pour toute la suite.

Les nouvelles classes sont le centre, le sommet 0, les sommets 1 et 5, les sommets 2 et 4, et le sommet 3. Notons leurs valeurs $c,a,b,d,e$. La règle réduite est

$$
\begin{aligned}
8c'&=2c+a+2b+2d+e,\\
8a'&=5a+c+2b,\\
8b'&=5b+c+a+d,\\
8d'&=5d+c+b+e,\\
8e'&=5e+c+2d.
\end{aligned}
$$

Le bilan conserve $c+a+2b+2d+e=6$. Chaque ligne divisée par 8 est une combinaison convexe ; les stocks restent non négatifs.

| Étape | c | a | b | d | e |
|---:|---:|---:|---:|---:|---:|
| 0 | 5 | 1 | 0 | 0 | 0 |
| 1 | 11/8 | 10/8 | 6/8 | 5/8 | 5/8 |
| 2 | 59/64 | 73/64 | 56/64 | 47/64 | 46/64 |

**Vérification numérique exacte :** comparaison des deux évolutions (7 et 5 inconnues) aux étapes 0 à 32 incluses, en entiers arbitraires avec dénominateur commun $8^n$. Les 33 états concordent exactement, les stocks restent non négatifs, l'énergie totale vaut exactement 6, et les deux transformations résiduelles sont conservées. Les douze transformations ont été testées à chaque état ; exactement deux préservent chacun des 33 états perturbés. Le [script reproductible](../tests/codex-xvi-stabilitas.cjs) utilise uniquement Node.js et BigInt.

Avant perturbation : 2 inconnues sur 7. Après : 5 sur 7, soit encore 2 inconnues évitables sur 7 (28,57 %). Cela ne mesure pas un gain CPU. Ce réseau diffusif est un exemple mathématique ; il ne constitue pas un test de HYDROS ou d'ELECTRA.

Pour un champ vectoriel polaire plan sur la même géométrie, XV.1 donne une dimension de 1 sous $D_6$ : le centre est nul et la réflexion d'un sommet impose une direction radiale. Sous la réflexion résiduelle, le centre et les deux sommets fixes disposent chacun d'une composante, et les deux paires de sommets disposent chacune de deux composantes, soit $3+4=7$ degrés de liberté sur 14. Ces dimensions concernent les espaces invariants, pas nécessairement tous les états effectivement atteints.

## 6. Application aux frameworks

- HYDROS : conserver les symétries communes aux matériaux, obstacles, sources, opérateurs et états ; affiner les classes si une perturbation les modifie. Ne pas tronquer les dépendances globales de pression.
- MORPHOS : subdiviser les classes de structures géométriques après déformation, en respectant les orientations et les stabilisateurs de points.
- COUPLING : identifier les événements invalidant une garantie, maintenir les échéances et propager les dépendances. Les règles physiques restent sous l'autorité du moteur compétent.
- ZETA : conserver les traitements partagés uniquement lorsque les entrées et les états pertinents restent équivalents, y compris mémoire et contexte.

Avant implémentation, réutiliser les mécanismes existants ; mesurer le coût de détection des symétries, de subdivision et de reconstruction. Le calcul du groupe maximal peut être plus coûteux que la résolution ; un sous-groupe certifié moins coûteux reste valide.

## 7. Formulation et statut

> La disparition d'une symétrie n'impose pas la disparition de toutes les équivalences. Il faut conserver les symétries communes aux états et aux règles, subdiviser les classes lorsqu'elles cessent d'être équivalentes, puis réévaluer les dépendances nécessaires.

**Statut :** démontré sous hypothèses ; exemple vérifié en arithmétique exacte. Résultat fondé sur la théorie établie des stabilisateurs, des actions de groupes et de l'équivariance, sans revendication de nouveauté mathématique. Aucune qualification de performances dans les frameworks à ce stade.

[Registre](README.md) · Prochain développement : XVII — COMPOSITIO.

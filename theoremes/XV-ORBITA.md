# CODEX XV — ORBITA

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [IX — INVARIANTIA](IX-XIV.md).

## 1. Énoncé

Soit un réseau fini de $N$ éléments dont la matrice d'interaction scalaire est $A=(a_{ij})$. Un groupe $G$ agit par permutations sur les indices et préserve les interactions : $a_{g(i),g(j)}=a_{ij}$ pour tout $g\in G$.

Les orbites $\mathcal C_1,\ldots,\mathcal C_K$ partitionnent les indices. Pour $i\in\mathcal C_\alpha$, posons

$$
b_{\alpha\beta}=\sum_{j\in\mathcal C_\beta}a_{ij}.
$$

Cette quantité est indépendante du représentant $i$. Si $P_{i\alpha}=1$ pour $i\in\mathcal C_\alpha$ et $0$ autrement, alors

$$
AP=PB.
$$

Le réseau quotient représente exactement l'action de $A$ sur les états scalaires invariants sous $G$.

## 2. Démonstration

Si $i'=g(i)$, la permutation $g$ bijecte $\mathcal C_\beta$ sur elle-même. Par invariance,

$$
\sum_{j\in\mathcal C_\beta}a_{i'j}
=\sum_{j\in\mathcal C_\beta}a_{g(i),g(j)}
=\sum_{j\in\mathcal C_\beta}a_{ij}.
$$

D'autre part, $(AP)_{i\beta}=\sum_{j\in\mathcal C_\beta}a_{ij}$, et $(PB)_{i\beta}=b_{\alpha\beta}$, ce qui donne l'identité annoncée.

Pour $X_{n+1}=AX_n$ et $X_0=PY_0$, une récurrence donne

$$
X_n=PB^nY_0.
$$

Cette réduction s'étend à une suite d'opérateurs préservant les mêmes classes, avec les produits ordonnés correspondants. Pour une évolution non linéaire équivariante, le sous-espace invariant est également préservé (VIII), mais sa règle réduite n'est pas nécessairement matricielle.

## 3. Multiplicités et conservation

Posons $m_\alpha=|\mathcal C_\alpha|$ et $M=P^{\mathsf T}P=\operatorname{diag}(m_\alpha)$. Lorsque $A=A^{\mathsf T}$,

$$
m_\alpha b_{\alpha\beta}=m_\beta b_{\beta\alpha},
\qquad MB=B^{\mathsf T}M.
$$

**Preuve.** Chaque membre de la première égalité somme les mêmes coefficients entre deux classes, dans des sens opposés. La seconde égalité en est la formulation matricielle.

Pour un stock scalaire $X=PY$, le total est $\sum_\alpha m_\alpha y_\alpha$. Si l'évolution complète conserve ce total (par exemple $\mathbf 1^{\mathsf T}A=\mathbf 1^{\mathsf T}$), l'évolution réduite le conserve aussi, par $AP=PB$. La réciprocité seule ne garantit pas la conservation.

## 4. Exemple : noyau et six éléments

![Noyau hexagonal et réduction en deux classes](../illustrations/codex-xv-orbita.svg)

Six sommets d'un hexagone sont reliés chacun à leurs deux voisins et au noyau. Pour les échanges diffusifs simultanés $E_i'=E_i+\lambda\sum_{j\sim i}(E_j-E_i)$ avec $\lambda=1/8$, la symétrie permet de conserver seulement deux inconnues :

$$
c'=c+6\lambda(p-c),\qquad
p'=p+\lambda(c-p).
$$

Avec $c_0=6$, $p_0=0$, on obtient $c_1=1.5$, $p_1=0.75$. La différence décroît selon $c_n-p_n=6(1-7\lambda)^n=6/8^n$. Les formules exactes sont

$$
c_n=\frac67+\frac{36}{7}8^{-n},\qquad
p_n=\frac67(1-8^{-n}).
$$

Ainsi $c_n+6p_n=6$, les stocks restent positifs ou nuls et convergent vers $6/7$ par élément. Il s'agit d'un modèle diffusif illustratif, non du moteur ELECTRA.

Les 7 inconnues deviennent 2 ; la réduction idéale du nombre d'inconnues est de $5/7$, soit environ 71,43 %. Une perturbation d'un sommet peut préserver une réflexion, laissant cinq classes plutôt que sept.

## 5. Dimension et portée

L'espace des états scalaires invariants est exactement l'image de $P$, de dimension $K$ puisque les colonnes de $P$ ont des supports non vides et disjoints. Une représentation linéaire fidèle de tous ces états nécessite au moins $K$ coordonnées. Cette minimalité ne concerne ni toutes les trajectoires particulières ni toutes les représentations possibles.

Une partition équitable peut d'ailleurs exister sans être la partition en orbites d'un groupe : l'identité $AP=PB$ suffit pour la dynamique linéaire.

Sur une grille périodique cubique de côté $n$ invariant par translations selon deux axes, un champ scalaire invariant possède $n$ inconnues au lieu de $n^3$, si l'opérateur et les données respectent les translations. Le facteur idéal est $n^2$, non un gain CPU garanti.

## 6. Limites

L'équivalence doit inclure les sources, conditions aux limites et interactions pertinentes. Le quotient ne remplace pas un solveur global par un solveur local arbitraire. La détection des classes et la reconstruction ont un coût. Les champs orientés nécessitent une action sur leurs composantes, traitée dans [XV.1 — ORBITA VECTORIALIS](XV.1-ORBITA-VECTORIALIS.md).

**Statut :** démontré sous hypothèses en arithmétique exacte. Cadre fondé sur les notions établies de graphes quotients et de partitions équitables ; gains HYDROS non mesurés.

[Registre](README.md)

## Qualification reproductible — clôture du Livre III

[Script Node.js](../tests/codex-xv-orbita.cjs) : 12 symétries du groupe diédral, 425 états de trajectoires du quotient du graphe à sept éléments, avec contrôle de réciprocité, conservation et positivité. Exécuté en JavaScript avec BigInt, sans échec d'assertion. Il s'agit d'une qualification d'exemples, non d'un moteur natif.

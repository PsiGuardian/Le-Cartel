# CODEX XV.1 — ORBITA VECTORIALIS

## Réduction exacte des champs vectoriels orientés

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [XV — ORBITA](XV-ORBITA.md).

## 1. Hypothèses et énoncé

Soit $I$ un ensemble fini de $N$ éléments. Un groupe $G$ agit par permutations sur $I$ et par une représentation orthogonale $\rho:G\to O(d)$ sur les vecteurs de $\mathbb R^d$. Le champ $v\in(\mathbb R^d)^I$ est invariant lorsque $v_{g(i)}=\rho(g)v_i$ pour tout $g,i$.

Pour chaque orbite $\mathcal C_\alpha$, choisir un représentant $r_\alpha$, son stabilisateur $H_\alpha=\{h:h(r_\alpha)=r_\alpha\}$ et, pour chaque $i$ de l'orbite, une transformation $g_i$ telle que $g_i(r_\alpha)=i$ ; prendre $g_{r_\alpha}=e$.

Posons

$$
W_\alpha=\{y\in\mathbb R^d:\rho(h)y=y\text{ pour tout }h\in H_\alpha\},
\qquad W=\bigoplus_\alpha W_\alpha.
$$

Alors l'application linéaire de reconstruction $P:W\to(\mathbb R^d)^I$ définie par

$$
(Py)_i=\rho(g_i)y_\alpha,\qquad i\in\mathcal C_\alpha
$$

est un isomorphisme de $W$ sur l'espace des champs invariants. En particulier, le nombre exact de degrés de liberté linéaires de cet espace vaut

$$
q=\sum_\alpha\dim W_\alpha\le dK\le dN.
$$

![Reconstruction des vecteurs par rotation](../illustrations/codex-xv.1-vectorialis.svg)

## 2. Démonstration : indépendance et reconstruction

Si $g_i'$ est un autre choix, alors $g_i^{-1}g_i'\in H_\alpha$ ; par la condition de point fixe, $\rho(g_i')y_\alpha=\rho(g_i)y_\alpha$. La reconstruction est donc indépendante du choix.

Pour $g\in G$, $g_{g(i)}^{-1}gg_i$ appartient également à $H_\alpha$. Il vient $(Py)_{g(i)}=\rho(g)(Py)_i$.

Réciproquement, tout champ invariant satisfait $v_{r_\alpha}\in W_\alpha$ et $v_i=\rho(g_i)v_{r_\alpha}$. L'extraction $Jv=(v_{r_\alpha})_\alpha$ est l'inverse de $P$ sur les champs invariants. Cela prouve l'isomorphisme et la formule de dimension. Toute représentation linéaire fidèle de tous ces champs nécessite au moins $q$ coordonnées ; aucune minimalité globale de calcul n'est affirmée.

## 3. Évolution réduite

Soit $A$ un opérateur linéaire par blocs $A_{ij}\in\mathbb R^{d\times d}$ vérifiant

$$
A_{g(i),g(j)}=\rho(g)A_{ij}\rho(g)^{-1}.
$$

Cette condition implique que $A$ commute avec l'action sur les champs $(T_gv)_i=\rho(g)v_{g^{-1}(i)}$. Il préserve donc l'espace invariant.

Définissons, sur $W$,

$$
B_{\alpha\beta}=\left.\sum_{j\in\mathcal C_\beta} A_{r_\alpha,j}\rho(g_j)\right|_{W_\beta}.
$$

Chaque bloc envoie $W_\beta$ dans $W_\alpha$ : un champ invariant reconstruit à partir de la seule classe $\beta$ reste invariant après application de $A$. En évaluant $A(Py)$ au représentant, on obtient $B=JAP$ et

$$
AP=PB.
$$

Pour $v_{n+1}=Av_n$ et $v_0=Py_0$, récurrence :

$$
v_n=PB^ny_0.
$$

Pour une règle non linéaire déterministe équivariante $F$, la réduction exacte devient $f=JFP$ et $F(Py)=Pf(y)$. Le même raisonnement s'applique à des règles variables dans le temps tant que la symétrie est commune. Les sources, matériaux, contacts et conditions aux limites doivent aussi respecter l'action.

## 4. Normes, énergie et opérateurs symétriques

Soit $m_\alpha=|\mathcal C_\alpha|$. Puisque $\rho$ est orthogonale,

$$
\|Py\|_2^2=\sum_\alpha m_\alpha\|y_\alpha\|_2^2=\langle y,My\rangle,
$$

où $M$ agit comme $m_\alpha$ fois l'identité sur $W_\alpha$. En bases orthonormées des $W_\alpha$, $P^{\mathsf T}P=M$.

Si $A$ est symétrique, $P^{\mathsf T}AP=MB=B^{\mathsf T}M$ ; si $A$ est aussi définie positive, $B$ est définie positive pour ce produit scalaire pondéré. L'opérateur $M^{1/2}BM^{-1/2}$ est alors symétrique défini positif dans la norme euclidienne, et peut être résolu par gradient conjugué.

Si chaque élément de la classe $\alpha$ possède la même masse $\mu_\alpha$, l'énergie cinétique exacte vaut

$$
E_c=\frac12\sum_\alpha m_\alpha\mu_\alpha\|y_\alpha\|^2.
$$

Cette identité préserve la mesure énergétique dans la reconstruction ; la conservation temporelle exige que l'évolution complète la conserve.

La quantité de mouvement totale, en revanche, doit être reconstruite vectoriellement :

$$
\mathbf p=\sum_\alpha\mu_\alpha\sum_{i\in\mathcal C_\alpha}\rho(g_i)y_\alpha.
$$

Multiplier le vecteur représentatif par la taille de l'orbite serait généralement incorrect.

## 5. Exemple exact : hexagone et noyau

En 2D, considérons six sommets d'un hexagone régulier et son centre. Le groupe cyclique $C_6$ agit par rotations de multiples de $60^\circ$. Le centre est fixé par tout le groupe : un vecteur polaire invariant en ce point est nécessairement nul, car une rotation de $60^\circ$ n'a aucun vecteur fixe non nul dans le plan.

L'orbite périphérique est libre, donc son représentant possède deux composantes indépendantes : radiale et tangentielle. Les six vecteurs sont reconstruits par rotation. Le système complet comporte 14 composantes scalaires ; l'espace invariant sous $C_6$ en comporte 2.

Si les réflexions du groupe diédral $D_6$ sont également des symétries, la réflexion passant par un sommet fixe ce sommet mais inverse sa composante tangentielle. Il ne reste qu'une composante radiale, soit 1 degré de liberté sur 14.

Pour des masses périphériques égales $\mu$ et des vecteurs radiaux de norme $a$, l'énergie cinétique vaut $3\mu a^2$, mais la quantité de mouvement totale est nulle : les directions se compensent. La réduction conserve les deux grandeurs avec leurs règles de reconstruction respectives.

## 6. Application aux fluides et autres champs orientés

Pour un champ de vitesse invariant par rotations autour d'un axe en 3D, un représentant hors axe peut porter les composantes radiale, azimutale et axiale. Sur l'axe, seules les composantes fixées par toutes les rotations sont admissibles : la composante axiale. La réduction doit conserver les effets des dérivées et facteurs géométriques du repère, et respecter la discrétisation réelle. Une grille cartésienne finie ne possède pas automatiquement toutes les symétries d'un milieu continu.

Pour une divergence $D$ et une action scalaire $T_g^s$, si $DT_g=T_g^sD$, alors la divergence d'un champ vectoriel invariant est scalaire invariante. Avec les adjoints appropriés et des produits scalaires invariants, la projection de pression préserve elle aussi la symétrie. La condition doit être vérifiée pour les opérateurs, interfaces et conditions aux limites effectivement utilisés.

Le cadre s'étend aux tenseurs par $\rho(g)T=R_gTR_g^{\mathsf T}$ et aux pseudovecteurs (par exemple la vorticité en 3D) par $\rho(g)v=\det(R_g)R_gv$. Les réflexions ne doivent pas être traitées de la même façon pour les vecteurs polaires et axiaux.

## 7. Limites et statut

- Réduction exacte pour les états et règles respectant la symétrie ; en arithmétique flottante, contrôler les erreurs d'arrondi.
- La perte de symétrie exige une nouvelle partition et, éventuellement, davantage de composantes indépendantes (XVI — STABILITAS).
- La norme pondérée ne garantit pas la conservation temporelle d'une énergie si le modèle d'évolution ne la garantit pas.
- La réduction du nombre d'inconnues ne garantit pas un gain CPU : les transformations, interactions et reconstructions ont un coût.

**Statut :** démontré sous les hypothèses énoncées, à partir de la théorie établie des représentations et des espaces invariants. Qualification logicielle HYDROS/MORPHOS non réalisée.

[ORBITA scalaire](XV-ORBITA.md) · [Registre](README.md)

## Qualification reproductible — clôture du Livre III

[Script Node.js](../tests/codex-xv.1-vectorialis.cjs) : 25 champs dans une base hexagonale à 60° (norme physique carrée a²+ab+b²), 150 contrôles de rotation, 150 contrôles de réflexion et 225 états de trajectoires du quotient vectoriel. Norme, quantité de mouvement et stabilisateurs vérifiés exactement. Exécuté en JavaScript avec BigInt, sans échec d'assertion. Il s'agit d'une qualification d'exemples, non d'un moteur natif.

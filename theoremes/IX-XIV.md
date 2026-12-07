# CODEX GEOMETRIA — Livre II

**Angle · Énergie · Symétrie · Perte · Temps**

Théorèmes IX à XIV, dérivés du cadre [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md). Résultats démontrés sous les hypothèses indiquées ; aucune revendication de nouveauté mathématique. Les applications logicielles restent à qualifier.

## IX — INVARIANTIA

Angle · Symétrie. Soit $Ax=b$ un système à solution unique. Si $AS=SA$ et $Sb=b$, alors $Sx=x$.

**Preuve.** $A(Sx)=S(Ax)=Sb=b$ ; l'unicité donne le résultat. La solution appartient donc au sous-espace invariant.

Application : pression scalaire sur une grille périodique $32^3$, si l'opérateur et les données sont invariants par translation selon un axe et la jauge rend la solution unique : $32^2=1024$ inconnues au lieu de 32768, soit 96,875 % d'inconnues en moins. Ce n'est pas une accélération CPU garantie.

## X — QUIES

Symétrie · Temps. Si $F(x,c)=x$ pour les entrées pertinentes $c$, et si $F$ et $c$ restent inchangés, alors $F_c^n(x)=x$.

**Preuve.** Chaque application retrouve le même état fixe ; récurrence.

La suspension est exacte si les échéances, dépendances, sources et éventuels effets observables de la mise à jour sont inclus dans l'état ou surveillés. Immobilité apparente et stationnarité ne sont pas synonymes.

## XI — PROPAGATIO

Angle · Perte · Temps. Soit $D_n$ l'ensemble des indices différents entre deux évolutions déterministes soumises aux mêmes entrées extérieures. Soit $\Gamma_n(D_n)$ l'ensemble des indices dépendant directement de $D_n$ à cette étape. Alors

$$
D_{n+1}\subseteq D_n\cup\Gamma_n(D_n).
$$

**Preuve.** En dehors de cet ensemble, toutes les entrées pertinentes sont identiques ; les sorties le sont donc également.

La zone est potentiellement affectée. Une résolution elliptique globale n'est pas supposée locale.

![Propagation locale](../illustrations/codex-viii-propagation.svg)

## XII — TRANSMISSIO

Énergie · Perte · Symétrie. Dans un système à échanges conservatifs, notons $q_{ij}$ la quantité transmise de $i$ vers $j$ durant un intervalle. Pour un groupe fixe $G$, $E_G=\sum_{i\in G}E_i$,

$$
\Delta E_G=\sum_{i\in G,j\notin G}(q_{ji}-q_{ij}).
$$

**Preuve.** Les termes internes s'annulent par paires dans la somme des bilans individuels.

Valable aussi pour la masse et la quantité de mouvement dans un repère commun. Les sources extérieures doivent être ajoutées au bilan. Les interactions internes peuvent rester nécessaires à la prédiction des échanges futurs.

## XIII — PRESSURA

Angle · Énergie · Symétrie · Perte. Pour une projection orthogonale euclidienne, $D$ est l'opérateur discret de divergence, $A=DD^{\mathsf T}$ et $Ap=Du^*$. La vitesse corrigée exacte est $u=u^*-D^{\mathsf T}p$. Pour une approximation $\widehat p$, posons $\widehat u=u^*-D^{\mathsf T}\widehat p$ et $r=Du^*-A\widehat p$.

$$
D\widehat u=r,\qquad
\|u-\widehat u\|_2\leq\frac{\|r\|_2}{\sqrt{\lambda_+}}.
$$

**Preuve.** La première identité découle de la substitution. Pour la seconde, $r=A(p-\widehat p)$ et

$$
\|D^{\mathsf T}(p-\widehat p)\|_2^2
=(p-\widehat p)^{\mathsf T}A(p-\widehat p).
$$

La décomposition spectrale de $A$ donne, pour chaque valeur propre positive $\lambda$, $\lambda\leq\lambda^2/\lambda_+$ ; les composantes du noyau s'annulent. Ici $\lambda_+$ désigne la plus petite valeur propre strictement positive, si elle existe. Le système est compatible ; dans le cas $D=0$, la correction est nulle.

Pour un solveur pondéré, utiliser les produits scalaires et adjoints appropriés. La divergence résiduelle contrôle l'incompressibilité discrète, pas à elle seule toute l'erreur de simulation.

## XIV — TEMPUS

Symétrie · Temps. Si $e_{n+1}\leq Le_n+r$ avec des majorants constants $L,r\geq0$, alors

$$
e_n\leq
\begin{cases}
L^ne_0+r\sum_{k=0}^{n-1}L^k,& L\ne 1,\\
e_0+nr,& L=1.
\end{cases}
$$

Pour $L\ne 1$, la somme vaut $(L^n-1)/(L-1)$.

**Preuve.** Itération de l'inégalité du théorème VIII.

La première étape où la borne dépasse la tolérance fixe une échéance de réévaluation avant cette étape ; un nouveau calcul n'annule pas automatiquement l'erreur héritée. Les bornes doivent rester valides sur tout l'intervalle.

[Registre des théorèmes](README.md)

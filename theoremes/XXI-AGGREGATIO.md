# CODEX XXI — AGGREGATIO

## Conservation des bilans à travers les échelles

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [XII — TRANSMISSIO](IX-XIV.md), [XV — ORBITA](XV-ORBITA.md), [XVII — COMPOSITIO](XVII-COMPOSITIO.md), [XX — RECONSTRUCTIO](XX-RECONSTRUCTIO.md).

## 1. Hypothèses et bilan élémentaire

Soit un ensemble fini $I$ d'éléments portant des quantités extensives $x_i$ dans un espace vectoriel commun. Pour un intervalle donné, notons $q_{ij}$ la quantité transmise de $i$ vers $j$, et $s_i$ la contribution extérieure. On suppose que chaque transmission interne est débitée à son origine et créditée à sa destination dans le même bilan, sans double comptage.

$$
x_i'=x_i+s_i+\sum_j(q_{ji}-q_{ij}).
$$

Une quantité extensive est additive sur des ensembles disjoints. Dans le cas énergétique, les différentes formes d'énergie, le stockage aux interfaces et le travail extérieur doivent être comptabilisés selon le modèle physique. Pour des vecteurs, les quantités doivent être exprimées dans un repère commun.

## 2. Théorème — Agrégation conservative

Soit $\mathcal P$ une partition de $I$ en groupes non vides et disjoints $C_\alpha$. Définissons

$$
X_\alpha=\sum_{i\in C_\alpha}x_i,\quad
S_\alpha=\sum_{i\in C_\alpha}s_i,\quad
Q_{\alpha\beta}=\sum_{i\in C_\alpha,j\in C_\beta}q_{ij}
\quad(\alpha\ne\beta).
$$

Alors

$$
\boxed{X_\alpha'=X_\alpha+S_\alpha+
\sum_{\beta\ne\alpha}(Q_{\beta\alpha}-Q_{\alpha\beta}).}
$$

**Preuve.** Sommer les bilans élémentaires sur $C_\alpha$. Pour chaque échange interne au groupe, le débit et le crédit apparaissent avec des signes opposés. Les seuls termes restants sont les sources et les échanges traversant sa frontière, regroupés par destination ou origine.

En sommant sur tous les groupes, les flux intergroupes s'annulent à leur tour :

$$
\sum_\alpha X_\alpha'-\sum_\alpha X_\alpha=\sum_i s_i.
$$

La conservation globale est donc indépendante de la partition, sans hypothèse de symétrie des éléments.

## 3. Théorème — Associativité des regroupements

Soit une seconde partition des groupes $C_\alpha$ en ensembles d'indices $B_\gamma$. Le groupe grossier est $D_\gamma=\bigcup_{\alpha\in B_\gamma}C_\alpha$.

Alors

$$
Y_\gamma=\sum_{\alpha\in B_\gamma}X_\alpha
=\sum_{i\in D_\gamma}x_i
$$

et, pour $\gamma\ne\eta$,

$$
\mathcal Q_{\gamma\eta}
=\sum_{\alpha\in B_\gamma,\beta\in B_\eta}Q_{\alpha\beta}
=\sum_{i\in D_\gamma,j\in D_\eta}q_{ij}.
$$

Les sources s'agrègent de la même façon.

**Preuve.** Les groupes fins forment une partition disjointe des groupes grossiers. L'associativité et la commutativité de l'addition permettent de réordonner les sommes sans perte ni duplication. Les flux devenus internes s'annulent du bilan du groupe grossier.

Par récurrence, tout nombre fini de niveaux emboîtés produit le même bilan que l'agrégation directe au niveau final, pour les mêmes flux élémentaires. Ce résultat porte sur les bilans et non sur la manière de prédire ces flux.

![Agrégation des bilans à trois échelles](../illustrations/codex-xxi-aggregatio.svg)

## 4. Formulation par incidence

Orientons chaque arête de transmission d'un graphe une fois pour toutes. Soit $B$ sa matrice d'incidence, avec -1 à l'origine et +1 à la destination. Le flux net signé $f_e$ est positif dans le sens choisi et négatif dans le sens opposé.

$$
x'=x+Bf+s.
$$

La matrice d'agrégation $C$ possède un coefficient 1 lorsque l'indice appartient au groupe correspondant, et 0 sinon. Alors

$$
X=Cx,\qquad X'=X+CBf+Cs.
$$

Une colonne de $CB$ est nulle si les deux extrémités de l'arête appartiennent au même groupe ; sinon elle comporte un -1 et un +1 aux groupes concernés. En orientant les arêtes du quotient, soit $B_c$ leur incidence et $T$ l'opérateur sommant les flux fins avec le signe correspondant à l'orientation choisie (les arêtes internes contribuent zéro). On obtient

$$
\boxed{CB=B_cT.}
$$

La preuve s'effectue colonne par colonne. Cette identité explique la conservation des interfaces et permet de tenir un registre net des échanges au niveau pertinent. Pour les flux vectoriels, appliquer les mêmes opérations à chaque composante.

Un flux net nul ne signifie pas absence de transmissions : des échanges opposés peuvent se compenser. Pour les observables dépendant des flux bruts, de leur historique ou de la dissipation, conserver les informations nécessaires en plus du bilan net.

## 5. Condition nécessaire et suffisante de fermeture dynamique

Soit une évolution déterministe $x'=F(x)$ sur un domaine admissible $\mathcal D$. L'agrégation est dynamiquement exacte pour tous les états admissibles s'il existe une règle réduite $\bar F$ telle que

$$
CF(x)=\bar F(Cx),\qquad x\in\mathcal D.
$$

**Théorème.** Une telle règle existe sur $C(\mathcal D)$ si et seulement si

$$
\boxed{Cx=Cy\ \Longrightarrow\ CF(x)=CF(y)}
$$

pour tous $x,y\in\mathcal D$.

**Preuve.** La nécessité résulte de l'application de $\bar F$ aux deux états agrégés identiques. Pour la suffisance, définir $\bar F(z)=CF(x)$ pour un antécédent admissible $Cx=z$ ; l'implication garantit l'indépendance du choix. Si $F$ préserve $\mathcal D$, une récurrence donne l'évolution réduite exacte à chaque pas.

Dans le cas linéaire $F(x)=Ax$ sur l'espace complet, cette condition équivaut à

$$
A(\ker C)\subseteq\ker C.
$$

En effet, $Cx=Cy$ équivaut à $x-y\in\ker C$, et $CF(x)-CF(y)=CA(x-y)$. Le quotient vérifie $CA=\bar A C$. Une source connue peut être agrégée par $Cs$.

Ce critère concerne l'invariance du noyau de l'agrégation. ORBITA traite au contraire l'invariance d'un espace de reconstruction $AP=PB$ ; les deux propriétés sont distinctes en général.

### Contre-exemple

Trois éléments en chaîne $0-1-2$ échangent selon la diffusion simultanée $x_i'=x_i+\frac12\sum_{j\sim i}(x_j-x_i)$. Regroupons les éléments 0 et 1, et laissons 2 séparé.

Les états $(2,0,0)$ et $(0,2,0)$ ont le même bilan agrégé $(2,0)$. Après un pas, ils deviennent respectivement $(1,1,0)$ et $(1,0,1)$, donc leurs bilans agrégés sont $(2,0)$ et $(1,1)$.

Le bilan reste conservatif dans les deux cas, mais aucune règle dépendant seulement du bilan initial $(2,0)$ ne peut prédire exactement les deux évolutions. La distribution interne détermine le flux à la frontière. Il faut conserver une information supplémentaire, une loi de fermeture qualifiée, ou raffiner la région.

## 6. Changement de partition et temps

Pour une partition fixe $C$, le bilan sur plusieurs pas se télescope :

$$
C(x_m-x_0)=\sum_{n=0}^{m-1}(CB_nf_n+Cs_n).
$$

Cette identité est exacte même si les flux changent de valeur, et si le graphe change avec une incidence $B_n$ définie sur les mêmes indices. Elle ne permet pas de prédire les flux futurs à partir de leur seule somme.

Si la partition évolue sur un ensemble d'indices fixe, notons $C_n$ la partition avant un pas et $C_{n+1}$ celle après le pas, avec des lignes comparables (identifiants de groupes communs, éventuellement complétés par des lignes nulles). Posons $X_n=C_nx_n$. Alors

$$
\boxed{X_{n+1}-X_n=C_n(B_nf_n+s_n)+(C_{n+1}-C_n)x_{n+1}.}
$$

**Preuve.** Ajouter puis retrancher $C_nx_{n+1}$ dans le membre de gauche. Le dernier terme est la réaffectation du stock final, non un flux physique supplémentaire. Sa somme sur les groupes est nulle puisque chaque colonne de chaque partition somme à 1.

La convention choisie est une réaffectation après le pas physique. Une autre convention d'ordonnancement exige un bilan compatible. Si des éléments naissent ou disparaissent, les changements de support et leurs sources doivent aussi être représentés.

## 7. Application énergétique — composantes non résolues

Le regroupement de masses et de quantités de mouvement ne conserve pas automatiquement l'énergie cinétique si les vitesses internes sont remplacées par leur moyenne massique. Pour un groupe de masses positives $m_i$, définissons $M=\sum_i m_i$ et $U=\sum_i m_i u_i/M$. Alors

$$
\boxed{
\frac12\sum_i m_i\|u_i\|^2
=\frac12M\|U\|^2+\frac12\sum_i m_i\|u_i-U\|^2.
}
$$

Développer $u_i=U+(u_i-U)$ ; le terme croisé s'annule car $\sum_i m_i(u_i-U)=0$. Le second terme mesure l'énergie cinétique de mouvement relatif à la moyenne, sans être automatiquement de la chaleur. Pour un modèle conservatif, conserver ou transférer cette contribution conformément aux mécanismes physiques qualifiés. Un simple regroupement ne justifie pas sa disparition.

Pour des champs continus intégrables, l'additivité des intégrales sur des cellules disjointes fournit la même structure de bilan ; la validité des flux aux interfaces dépend des équations, des traces et de la discrétisation employées.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxi-aggregatio.cjs) utilise exclusivement des entiers arbitraires (BigInt). Sur un réseau de huit éléments, douze arêtes, quatre groupes fins et deux groupes grossiers, il vérifie :

- 256 jeux déterministes de stocks, flux signés et sources : associativité des stocks et flux, bilans des groupes, annulation interne et bilan global, puis réaffectation d'un élément après le pas ;
- 64 états pour un opérateur linéaire à fermeture exacte, dont la règle complète a pour matrice, divisée par 6, les lignes $(2,2,1,1)$ deux fois et $(1,1,2,2)$ deux fois ; les deux groupes de deux éléments ont une évolution agrégée de matrice $\frac16\left(\begin{smallmatrix}4&2\\2&4\end{smallmatrix}\right)$ ;
- le contre-exemple de non-fermeture ci-dessus, calculé avec un dénominateur commun 2.

Toutes les vérifications ont réussi lors de l'exécution de qualification. Ces exemples ne se substituent pas aux preuves et ne mesurent aucun gain de performance.

## 9. Applications et limites

- HYDROS : bilans de masse, quantité de mouvement et énergie à plusieurs échelles, flux aux interfaces, raffinement conservatif. Préserver les composantes non résolues et les lois de fermeture nécessaires.
- MORPHOS : partitions spatiales et incidences ; conserver la provenance et la géométrie des frontières pertinentes.
- COUPLING : ordonnancement des transactions, réaffectations et échanges conservatifs ; ne pas reproduire les règles physiques.
- ZETA : regroupements de quantités additives seulement si leur sémantique et leurs dépendances le permettent.

Ne pas confondre réduction du nombre de bilans et suppression des solveurs microscopiques. La fermeture, l'erreur numérique, les contraintes globales (notamment la pression), les coûts de maintenance et la performance doivent être qualifiés séparément. En arithmétique flottante, l'ordre des sommes peut modifier les arrondis.

## 10. Formulation et statut

> La quantité totale ne dépend pas de l'échelle à laquelle son bilan est établi. Les transmissions internes s'annulent dans le bilan collectif ; seules les transmissions franchissant ses frontières et les sources modifient ce total. La réduction de l'évolution exige en outre une fermeture démontrée ou une approximation contrôlée.

**Statut :** démontré sous hypothèses. Résultats fondés sur l'additivité des bilans conservatifs, les matrices d'incidence, les quotients dynamiques et la décomposition de la variance massique, notions établies. Exemples vérifiés exactement ; aucune revendication de nouveauté mathématique et aucune qualification logicielle dans les frameworks.

[Registre](README.md) · Prochain développement : XXII — MULTIPLICATIO.

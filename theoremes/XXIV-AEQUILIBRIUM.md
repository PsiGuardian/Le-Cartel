# CODEX XXIV — AEQUILIBRIUM

## Convergence des transmissions vers un équilibre

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [XII — TRANSMISSIO](IX-XIV.md), [XVIII — PROJECTIO](XVIII-PROJECTIO.md), [XIX — DISSYMMETRIA](XIX-DISSYMMETRIA.md), [XXI — AGGREGATIO](XXI-AGGREGATIO.md), [XXIII — POSITIVITAS](XXIII-POSITIVITAS.md).

## 1. Hypothèses et loi d'échange

Soit un graphe fini fixe non orienté, sans boucles, de $N$ éléments. Les conductances vérifient $k_{ij}=k_{ji}\ge0$ et $k_{ii}=0$. Une arête existe lorsque $k_{ij}>0$. Chaque élément possède une capacité constante $c_i>0$, une variable intensive $u_i$ et un stock extensif $E_i=c_i u_i$. Pour des stocks non négatifs, $u_i\ge0$. Les capacités peuvent représenter, par exemple, des capacités thermiques constantes dans un modèle sans changement de phase. Pour des stocks directement comparables, prendre $c_i=1$.

On considère un système fermé sans sources extérieures. Le flux net signé de $i$ vers $j$ pendant un pas $h\ge0$ est $h k_{ij}(u_i-u_j)$, évalué sur l'état initial commun. La mise à jour est

$$
c_i u_i'=c_i u_i+h\sum_j k_{ij}(u_j-u_i).
$$

Posons $C=\operatorname{diag}(c_i)$, $d_i=\sum_j k_{ij}$ et $L=\operatorname{diag}(d_i)-K$ (laplacien pondéré du graphe). Ainsi

$$
u'=(I-h C^{-1}L)u.
$$

Cette loi est une hypothèse de diffusion linéaire et non une loi universelle de transfert d'énergie. L'équilibre thermodynamique réel peut nécessiter d'autres variables, lois constitutives, contraintes et bilans.

![Diffusion conservative sur six éléments](../illustrations/codex-xxiv-aequilibrium.svg)

## 2. Conservation et admissibilité

**Théorème.** Le total $S=\sum_i c_i u_i$ est conservé pour tout $h$. Le total de chaque composante connexe est également conservé. Si

$$
0\le h d_i\le c_i\quad\text{pour tout }i,
$$

la mise à jour préserve la non-négativité et les bornes initiales des variables intensives dans chaque composante.

**Preuve.** Les termes $h k_{ij}(u_j-u_i)$ et $h k_{ji}(u_i-u_j)$ s'annulent par paires. Pour la seconde propriété,

$$
u_i'=(1-hd_i/c_i)u_i+\sum_j(h k_{ij}/c_i)u_j.
$$

Les coefficients sont non négatifs et somment à un ; c'est une combinaison convexe des valeurs locales. Si $u_i\ge0$, le débit brut sortant, en orientant chaque flux net du potentiel supérieur vers l'inférieur, vérifie

$$
O_i=h\sum_j k_{ij}\max(u_i-u_j,0)\le h d_i u_i\le c_i u_i.
$$

POSITIVITAS garantit donc aussi la disponibilité causale des transmissions fixées.

La condition $hd_i\le c_i$ est nécessaire et suffisante à la préservation de la non-négativité pour *tous* les états initialement non négatifs, lorsque $h\ge0$ : si un coefficient diagonal devient négatif, prendre un état positif uniquement à ce sommet. Elle n'est pas nécessaire pour une trajectoire particulière.

## 3. Équilibre et dispersion

Dans chaque composante connexe $A$, définissons

$$
\bar u_A=\frac{\sum_{i\in A}c_i u_i}{\sum_{i\in A}c_i}.
$$

Cette moyenne est constante. Pour $h>0$, les états stationnaires satisfont $Lu=0$. Or

$$
u^{\mathsf T}Lu=\sum_{i<j}k_{ij}(u_i-u_j)^2.
$$

Cette quantité est non négative et nulle si et seulement si les variables sont égales le long de toutes les arêtes. Les états stationnaires sont donc exactement les états constants sur chaque composante connexe. Les totaux conservés sélectionnent un unique équilibre $u_i^*=\bar u_A$ dans chaque composante.

La dispersion pondérée est

$$
V(u)=\frac12\sum_A\sum_{i\in A}c_i(u_i-\bar u_A)^2.
$$

Le stock physique $S$ et la dispersion $V$ ne sont pas la même grandeur. La diminution de $V$ ne signifie pas une destruction du stock énergétique. Si $u$ est une température, $V$ est une mesure quadratique de différence de températures pondérée par les capacités, pas l'énergie thermodynamique.

## 4. Identité exacte de diminution

Posons $z=u-u^*$ et $\|z\|_C^2=z^{\mathsf T}Cz$. Puisque $Lu^*=0$ et que les moyennes sont conservées,

$$
\boxed{V(u')-V(u)=-h u^{\mathsf T}Lu+
\frac{h^2}{2}(Lu)^{\mathsf T}C^{-1}(Lu).}
$$

**Preuve.** Développer $\frac12\|z-hC^{-1}Lz\|_C^2-\frac12\|z\|_C^2$, puis utiliser $Lz=Lu$ et $z^{\mathsf T}Lz=u^{\mathsf T}Lu$.

Le premier terme est la réduction de dispersion associée à la diffusion. Le second est la correction quadratique du pas explicite. Il peut neutraliser ou dépasser le premier lorsque le pas est trop grand.

## 5. Théorème spectral de convergence

Le laplacien symétrisé $H=C^{-1/2}LC^{-1/2}$ est symétrique positif semi-défini. Soient $\lambda_+$ sa plus petite valeur propre strictement positive et $\lambda_{\max}$ sa plus grande valeur propre. On suppose qu'il existe au moins une arête, sinon tout état est stationnaire.

Posons $w=C^{1/2}(u-u^*)$. Il est orthogonal au noyau de $H$ car la somme pondérée de $u-u^*$ est nulle dans chaque composante. L'évolution devient $w'=(I-hH)w$.

Si

$$
\boxed{0<h<\frac{2}{\lambda_{\max}},}
$$

alors

$$
\|u_n-u^*\|_C\le r^n\|u_0-u^*\|_C,\qquad
V_n\le r^{2n}V_0,
$$

où

$$
r=\max_{\lambda>0,\lambda\in\operatorname{spec}(H)}|1-h\lambda|
=\max(|1-h\lambda_+|,|1-h\lambda_{\max}|)<1.
$$

**Preuve.** Décomposer $w$ dans une base orthonormée de vecteurs propres de $H$. Chaque coefficient d'un mode non constant est multiplié par $1-h\lambda$ à chaque pas ; les modes du noyau sont absents. Sommer les carrés donne les bornes. La dernière égalité découle de la convexité de la valeur absolue sur l'intervalle spectral.

Le critère est nécessaire et suffisant pour la convergence de *tous* les états réels vers leur équilibre, à pas constant $h>0$ : à $h=2/\lambda_{\max}$ le mode maximal change de signe sans décroître ; au-delà, il peut croître en amplitude. Un mode particulier absent de l'état initial ne contribue pas à sa trajectoire.

La condition de non-négativité et la condition spectrale sont distinctes. En posant $D=\max_i d_i/c_i>0$, on a $\lambda_{\max}\le 2D$ : utiliser $(u_i-u_j)^2\le2(u_i^2+u_j^2)$ dans la forme quadratique du laplacien et diviser par $\|u\|_C^2$. Il en résulte le critère local suffisant

$$
\boxed{0<h<1/D}
$$

qui garantit simultanément disponibilité, non-négativité et convergence. À la borne $h=1/D$, la non-négativité reste garantie, mais la convergence doit être contrôlée séparément.

## 6. Durée garantie et choix du pas

Pour une tolérance $\varepsilon>0$ sur la norme pondérée de l'écart, si $e_0=\|u_0-u^*\|_C>\varepsilon$ et $0<r<1$, un nombre de pas suffisant est

$$
n\ge \left\lceil\frac{\log(\varepsilon/e_0)}{\log r}\right\rceil.
$$

Si $e_0\le\varepsilon$, aucun pas supplémentaire n'est requis pour ce certificat ; si $r=0$, un pas suffit. Pour une tolérance sur la dispersion, utiliser la borne $r^{2n}V_0$.

Sans contrainte de non-négativité supplémentaire, le pas constant qui minimise le facteur spectral maximal est $h_*=2/(\lambda_++\lambda_{\max})$, avec $r_*=(\lambda_{\max}-\lambda_+)/(\lambda_{\max}+\lambda_+)$. En effet, sur l'intervalle spectral, le maximum des deux valeurs absolues est minimisé quand leurs extrêmes sont opposés et de même amplitude. Ce pas peut violer la condition locale de disponibilité ; un solveur de stocks doit respecter cette dernière ou un certificat plus précis applicable à son état.

Pour une suite de pas $h_n$ sur le même graphe et les mêmes capacités, remplacer $r^n$ par $\prod_{j=0}^{n-1}r_j$. La convergence est garantie si ce produit tend vers zéro ; le simple fait que chaque facteur soit inférieur à un ne suffit pas en général.

## 7. Limite continue

Pour la loi continue $C\dot u=-Lu$ avec le même graphe et les mêmes capacités, la dérivée de la dispersion est

$$
\frac{dV}{dt}=-u^{\mathsf T}Lu\le0.
$$

La décomposition spectrale donne $\|u(t)-u^*\|_C\le e^{-\lambda_+t}\|u(0)-u^*\|_C$. Le terme correctif en $h^2$ appartient à la discrétisation explicite, non à la loi continue. Une oscillation numérique peut ainsi provenir du pas plutôt que d'un mécanisme physique. Le temps physique des échanges ne se confond pas avec le nombre d'itérations du solveur.

## 8. Exemples

### Deux réserves

Deux éléments de capacité 1, conductance 1 et stocks initiaux $(8,0)$. Le total reste 8, l'équilibre est $(4,4)$ et la différence signée vérifie exactement

$$
u_{1,n}-u_{2,n}=8(1-2h)^n.
$$

| Pas $h$ | Facteur signé | Régime |
|---:|---:|---|
| 1/4 | 1/2 | convergence sans inversion |
| 1/2 | 0 | équilibre en un pas |
| 3/4 | -1/2 | oscillation amortie |
| 1 | -1 | oscillation permanente, stocks non négatifs |
| 5/4 | -3/2 | divergence, stocks négatifs possibles |

Le dernier régime est un contre-exemple mathématique, non une transmission physique admissible.

### Capacités différentes

Deux corps de capacités thermiques constantes 1 et 3 J/K, températures absolues initiales 400 K et 200 K, sans autre forme d'échange énergétique dans ce modèle. La température finale commune est $(400+3\cdot200)/4=250$ K, et les stocks thermiques référencés à 0 K dans ce modèle sont 250 J et 750 J. L'équilibre n'égalise pas les stocks extensifs lorsqu'ils ont des capacités différentes ; il égalise ici la température. Cette loi linéaire illustrative n'est pas une description réaliste des capacités jusqu'au zéro absolu.

## 9. Qualification reproductible

Le [script Node.js](../tests/codex-xxiv-aequilibrium.cjs) vérifie en arithmétique entière exacte (BigInt), avec dénominateurs communs, quatre graphes : chaîne, cycle, cycle pondéré à capacités différentes, et graphe déconnecté à capacités différentes.

Pour chaque graphe, les 256 états initiaux à quatre composantes prenant les valeurs entières de 0 à 3 évoluent pendant 16 pas de durée 1/8. Soit 1 024 trajectoires et **16 384 pas** vérifiés : disponibilité des sorties, non-négativité, conservation des totaux par composante, décroissance stricte hors équilibre, stationnarité à l'équilibre et identité exacte de variation de la dispersion.

Les cinq régimes du cas à deux éléments sont également vérifiés sur huit pas chacun (40 contrôles de pas) : conservation, facteur signé exact et non-négativité pour les quatre pas admissibles.

Toutes les assertions ont réussi lors de la qualification de l'algorithme de test. Ces exemples ne se substituent pas aux preuves. Aucun solveur natif HYDROS ou ELECTRA n'est exécuté par ce test.

## 10. Application et limites

- HYDROS : pas admissibles des diffusions explicites, bilans thermiques et échanges de matière sous lois constitutives adaptées. Vérifier les capacités, conductances, unités et conditions aux limites réelles.
- MORPHOS : fournir les incidences et les propriétés géométriques nécessaires aux conductances, sans reproduire les lois physiques.
- COUPLING : coordonner les échanges simultanés et les échéances, invalider les certificats si le graphe ou les coefficients changent.
- ORIGO : comparer les mécanismes de maintien et de redistribution avec ce modèle de référence, sans présumer que la loi d'ELECTRA est une diffusion linéaire.

La contraction démontrée dépend du graphe fixe, des coefficients symétriques non négatifs et de la loi linéaire retenue. Les changements de topologie, sources, capacités variables, advection et couplages non linéaires exigent une qualification propre. Il ne s'agit ni d'une preuve de convergence générale de Navier–Stokes ni d'une loi universelle de l'équilibre. L'égalité des variables intensives n'implique pas l'absence de tous les processus internes.

## 11. Formulation et statut

> La conservation des transmissions ne suffit pas à produire un équilibre. La convergence est garantie lorsque les échanges réduisent les différences selon une loi admissible et que leur résolution temporelle préserve cette réduction. Dans le modèle diffusif linéaire, l'équilibre égalise les variables intensives au sein de chaque composante, tout en conservant ses stocks totaux.

**Statut :** démontré sous hypothèses. Application de la théorie établie des laplaciens de graphes, de la diffusion, de la stabilité spectrale et des estimations de Lyapunov. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances dans les frameworks non qualifiées.

[Registre](README.md) · Prochain développement : XXV — LIMITATIO.

# CODEX XXV — LIMITATIO

## Conservation des domaines admissibles et limitation conservative

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [XXI — AGGREGATIO](XXI-AGGREGATIO.md), [XXII — MULTIPLICATIO](XXII-MULTIPLICATIO.md), [XXIII — POSITIVITAS](XXIII-POSITIVITAS.md), [XXIV — AEQUILIBRIUM](XXIV-AEQUILIBRIUM.md).

## 1. Théorème — Enveloppe convexe

Soient des états $x_i$ dans un espace vectoriel réel de dimension finie. Soit $K$ un domaine convexe admissible. Une évolution simultanée est définie par

$$
x_i'=\sum_j a_{ij}x_j,\qquad a_{ij}\ge0,\quad\sum_j a_{ij}=1.
$$

Les coefficients peuvent dépendre de l'état, du temps et des interactions, pourvu que ces conditions soient vérifiées à chaque pas.

**Théorème.** Si tous les états utilisés appartiennent à $K$, tous les états mis à jour appartiennent à $K$. Plus précisément, $x_i'$ appartient à l'enveloppe convexe des états dont le coefficient $a_{ij}$ est positif.

**Preuve.** C'est la définition d'une combinaison convexe. Par récurrence, un domaine convexe commun est invariant sous toute succession de mises à jour de ce type. L'enveloppe convexe globale des états ne peut que se réduire ou rester identique, à ensemble d'éléments fixe et sans nouvelles entrées extérieures.

![Conservation d'un domaine convexe et limitation d'un flux](../illustrations/codex-xxv-limitatio.svg)

## 2. Principe du maximum discret

Pour des états scalaires,

$$
\boxed{\min_{j:a_{ij}>0}x_j\le x_i'\le\max_{j:a_{ij}>0}x_j.}
$$

Multiplier les bornes par chaque coefficient non négatif et sommer. En particulier, le minimum global est non décroissant et le maximum global non croissant. La non-négativité est un cas particulier.

Pour une matrice linéaire fixe, la condition de coefficients non négatifs et de sommes de lignes unitaires est nécessaire et suffisante pour préserver l'intervalle $[0,1]$ pour tout état de cet intervalle et préserver exactement les champs constants. En effet, le champ constant 1 impose la somme unitaire ; les vecteurs de base imposent la non-négativité de chaque coefficient.

Cette nécessité ne s'étend pas sans modification aux règles non linéaires ou aux domaines admissibles restreints.

Dans AEQUILIBRIUM, la condition $h\sum_j k_{ij}\le c_i$ fournit précisément une telle mise à jour. La conservation des bornes ne suffit cependant pas à garantir la convergence : l'échange intégral périodique de deux stocks peut préserver les bornes et le total sans atteindre l'équilibre.

## 3. Conservation et convexité sont distinctes

Si les états sont intensifs et les capacités $c_i>0$ fixes, la grandeur extensive est $S=\sum_i c_i x_i$. Pour une matrice $A=(a_{ij})$ donnée, le bilan est conservé pour tout état si et seulement si

$$
c^{\mathsf T}A=c^{\mathsf T}.
$$

**Preuve.** $S'=c^{\mathsf T}Ax$ ; l'égalité avec $c^{\mathsf T}x$ pour tous les vecteurs $x$ équivaut à l'identité matricielle. Pour une règle dépendant de l'état, imposer cette identité à chaque pas suffit ; elle n'est pas nécessaire pour chaque état particulier.

Une matrice à lignes stochastiques conserve les champs constants, mais ne conserve pas nécessairement leur somme pondérée. Avec des capacités égales, il faut en plus des sommes de colonnes unitaires pour une conservation sur tous les états.

Exemple : $(0,1)$ transformé en $(1,1)$ reste dans ses bornes mais son total augmente. Inversement, $(1,1)$ transformé en $(3,-1)$ conserve le total mais viole les bornes initiales. Les deux garanties doivent être vérifiées séparément.

## 4. Domaines couplés et grandeurs convexes

Pour des états vectoriels, une contrainte convexe $\phi(x)\le b$ est préservée :

$$
\phi(x_i')\le\sum_j a_{ij}\phi(x_j)\le b.
$$

C'est l'inégalité de Jensen. Les contraintes affines d'égalité, par exemple la somme des fractions d'un mélange égale à 1, restent satisfaites si toutes les entrées les satisfont. Les intersections de domaines convexes restent convexes.

Pour un état de fluide compressible sous forme conservative $(\rho,p,E)$, où $\rho>0$ est la masse volumique, $p$ la densité de quantité de mouvement et $E$ la densité d'énergie totale, le domaine

$$
\rho>0,\qquad E-\frac{\|p\|^2}{2\rho}\ge0
$$

est convexe. En effet, pour des poids convexes $a_j$ et des densités positives, Cauchy-Schwarz donne

$$
\frac{\|\sum_j a_j p_j\|^2}{\sum_j a_j\rho_j}
\le\sum_j a_j\frac{\|p_j\|^2}{\rho_j}.
$$

La combinaison convexe conserve donc la positivité de la densité et la non-négativité de l'énergie interne. Cela ne démontre ni l'admissibilité de toutes les équations d'état ni la conservation globale d'un schéma de fluide quelconque. Les critères de pression, d'entropie et autres contraintes doivent être établis pour le modèle concerné.

Une contrainte non convexe n'est pas automatiquement conservée : deux vecteurs unitaires opposés ont pour moyenne le vecteur nul. De même, limiter séparément chaque composante ne préserve pas nécessairement une contrainte couplée. Par exemple, $(1,1)$ respecte les bornes individuelles $[0,1]$ mais pas la somme unitaire de deux fractions.

## 5. Théorème — Limitation bilatérale des transmissions

Soient des stocks extensifs $x_i$ avec des limites fixes $\ell_i\le x_i\le u_i$. Les demandes dirigées $d_e\ge0$ sont évaluées sur un état commun ; les arêtes parallèles sont comptées séparément. Chaque transfert débite et crédite exactement la même quantité. On n'utilise ni crédits non encore acquis ni places libérées par des débits futurs.

Notons $O_i=\sum_{e:o(e)=i}d_e$ et $I_i=\sum_{e:t(e)=i}d_e$. Définissons les facteurs

$$
\alpha_i=\begin{cases}1&O_i=0,\\ \min(1,(x_i-\ell_i)/O_i)&O_i>0,\end{cases}
$$

$$
\beta_i=\begin{cases}1&I_i=0,\\ \min(1,(u_i-x_i)/I_i)&I_i>0.\end{cases}
$$

Pour toute interaction $e$ d'origine $i$ et de destination $j$,

$$
\boxed{q_e=d_e\min(\alpha_i,\beta_j).}
$$

**Théorème.** Les demandes admises respectent les deux budgets et conservent le total :

$$
0\le q_e\le d_e,\qquad
\sum_{o(e)=i}q_e\le x_i-\ell_i,\qquad
\sum_{t(e)=i}q_e\le u_i-x_i.
$$

**Preuve.** Pour chaque sortie, $q_e\le\alpha_i d_e$ ; sommer donne le premier budget. Pour les entrées, $q_e\le\beta_i d_e$ ; sommer donne le second. Le bilan $x_i'=x_i-\sum_{o(e)=i}q_e+\sum_{t(e)=i}q_e$ satisfait donc $\ell_i\le x_i'\le u_i$. La conservation du total découle des débits et crédits appariés.

Ces budgets garantissent même les bornes à chaque préfixe de n'importe quel ordre d'exécution des transferts fixés, car les sorties et les entrées de ce préfixe ne dépassent jamais leurs budgets respectifs. Le résultat final est indépendant de cet ordre en arithmétique exacte.

La règle est équivariante sous les permutations préservant les incidences, les stocks, les limites et les demandes. Elle conserve donc leurs symétries. Pour utiliser MULTIPLICATIO, sommer les demandes avec leurs multiplicités par élément avant le calcul des facteurs.

Ce limiteur est une construction suffisante et conservative, pas un optimum général de débit. Des contraintes partagées peuvent laisser des ressources inutilisées. Une allocation optimale sous ces contraintes indépendantes de débit et de réception peut être formulée comme un problème de flot maximal sur deux copies des sommets (émetteurs et récepteurs), avec arcs de capacité $d_e$. Une telle optimisation ne garantit pas à elle seule une loi physique valide ou la préservation des symétries par le choix du flot optimal.

Exemple : $x_A=8$, $\ell_A=0$ ; $x_B=1$, $u_B=4$ ; $x_C=2$, $u_C=10$. Les demandes $A\to B$ et $A\to C$ sont de 6 chacune. $\alpha_A=2/3$, $\beta_B=1/2$, $\beta_C=1$. Les flux admis sont 3 et 4 ; le nouvel état est $(1,4,6)$, de total 11. Le reliquat de 1 chez A reste disponible. Sous les seules contraintes de budget, un autre choix $(3,5)$ transmettrait davantage ; le limiteur ne revendique donc pas la maximalité.

## 6. Correction conservative d'un état candidat

Soit $X^0$ un état complet admissible dans un domaine convexe fermé $K$, et $X^*$ un état candidat. Supposons que les deux possèdent les mêmes bilans linéaires requis, éventuellement après des sources explicitement comptabilisées : $LX^0=LX^*=b$.

Définissons $\Delta=X^*-X^0$ et

$$
X(\theta)=X^0+\theta\Delta,\qquad 0\le\theta\le1.
$$

Pour une boîte de contraintes $\ell_i\le X_i\le u_i$, le plus grand coefficient admissible est

$$
\theta_*=\min\left(1,
\min_{i:\Delta_i>0}\frac{u_i-X_i^0}{\Delta_i},
\min_{i:\Delta_i<0}\frac{X_i^0-\ell_i}{-\Delta_i}\right).
$$

Les minima sur des ensembles vides sont ignorés. Chaque ratio découle directement de la contrainte correspondante ; l'intersection des intervalles autorisés fournit $[0,\theta_*]$.

Le nouvel état $X(\theta_*)$ satisfait les bornes et

$$
LX(\theta_*)=(1-\theta_*)b+\theta_*b=b.
$$

Pour un domaine convexe fermé quelconque, l'ensemble des coefficients admissibles est un intervalle fermé contenant 0. Le coefficient maximal existe, mais son calcul peut nécessiter un solveur propre à la contrainte.

Il faut un coefficient commun pour conserver automatiquement les bilans linéaires de l'état complet. Des coefficients indépendants par composante peuvent les rompre. Exemple : la correction d'un candidat $(3,-1,1)$ par écrêtage dans $[0,3]$ donne $(3,0,1)$ ; le total passe de 3 à 4.

Le limiteur global peut être trop diffusif ; une correction par flux appariés (section 5) peut être plus locale. Si l'état de référence et le candidat ne possèdent pas les mêmes bilans requis, le segment ne conserve pas automatiquement les sources prévues. Le choix du candidat de référence est donc essentiel. La correction doit être comptabilisée comme une modification de la dynamique numérique, avec analyse de précision et de convergence ; elle n'est pas une loi physique supplémentaire.

## 7. Sources et frontières

Une nouvelle entrée extérieure peut légitimement élargir l'enveloppe des états. Par exemple, si

$$
x_i'=(1-\gamma_i)\sum_j a_{ij}x_j+\gamma_i z_i,\qquad 0\le\gamma_i\le1,
$$

avec $z_i\in K$, la combinaison reste dans $K$. Les bilans de cette entrée doivent néanmoins être comptabilisés séparément.

Pour un ajout arbitraire $s_i$ après une combinaison scalaire $v_i$, la condition finale exacte est $\ell_i-v_i\le s_i\le u_i-v_i$. Elle ne permet pas de supprimer une source physique prescrite pour rendre artificiellement le résultat admissible ; il faut résoudre la contrainte physique, changer de modèle ou rejeter le pas.

La préservation des bornes aux instants discrets ne garantit pas une trajectoire continue admissible entre ces instants, sauf hypothèse ou preuve supplémentaire. En arithmétique finie, qualifier les arrondis et conserver les mêmes quantités pour débits et crédits, conformément à POSITIVITAS.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxv-limitatio.cjs) utilise exclusivement des entiers arbitraires (BigInt), avec dénominateurs communs lorsque nécessaire. L'exécution de qualification a vérifié :

- 3 240 combinaisons convexes de trois états choisis parmi six points d'un simplexe, avec poids multiples de 1/4 : non-négativité, somme fixe et bornes par composante ;
- 46 656 configurations exhaustives sur trois sommets : quatre stocks admissibles par sommet, trois demandes possibles par arête dirigée, six arêtes. Respect des limites basses et hautes à chaque préfixe de deux ordres opposés, plafonds de demande, conservation exacte et ordre indépendant ;
- 5 184 vérifications d'équivariance par permutation des sommets, limites et demandes ;
- 3 136 corrections de segment conservatif : bornes, conservation du total et maximalité du coefficient de segment ;
- contre-exemples de l'écrêtage indépendant et des coefficients négatifs.

Toutes les assertions ont réussi lors de la qualification de l'algorithme de test. Les exemples n'exécutent pas les solveurs HYDROS ou ELECTRA. Le cas du fluide compressible est démontré algébriquement, mais n'est pas couvert par ces tests.

## 9. Applications et limites

- HYDROS : domaines invariants, limites de concentration et de capacité, admissibilité de certains états conservatifs, limitation des flux et correction de pas ; respecter les sources et lois constitutives.
- MORPHOS : domaines géométriques admissibles lorsqu'ils sont convexes ; les contraintes de collision et de topologie sont souvent non convexes et exigent un traitement propre.
- COUPLING : validation des budgets bilatéraux et transactions appariées, invalidation locale des limites.
- ZETA : contraintes de ressources ou de proportions si les états possèdent réellement cette structure.
- ORIGO : étude de budgets de transmission admissibles, sans présumer que les limites numériques définissent les lois d'ELECTRA.

La limitation ne garantit ni la convergence, ni la précision, ni la validité thermodynamique de toute évolution. Elle ne doit pas masquer un défaut de solveur ou interdire un extrême physiquement légitime. Les invariants et les domaines pertinents doivent être établis avant de choisir une correction. Aucune mesure de performance n'a été effectuée dans les frameworks.

## 10. Formulation et statut

> Une transformation convexe conserve le domaine admissible de ses entrées. Lorsque des transmissions sont limitées, leurs budgets d'émission et de réception doivent être respectés conjointement, sans dissocier le débit de son crédit. Une correction numérique doit préserver les bilans requis et ne jamais remplacer arbitrairement une loi physique.

**Statut :** démontré sous hypothèses. Application des principes établis de convexité, du maximum discret, des domaines invariants et des limitations conservatives. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration dans les frameworks à qualifier.

[Registre](README.md) · Prochain développement : XXVI — REDISTRIBUTIO.

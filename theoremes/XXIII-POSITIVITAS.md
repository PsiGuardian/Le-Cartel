# CODEX XXIII — POSITIVITAS

## Conservation de la disponibilité énergétique

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [XII — TRANSMISSIO](IX-XIV.md), [XVI — STABILITAS](XVI-STABILITAS.md), [XXI — AGGREGATIO](XXI-AGGREGATIO.md), [XXII — MULTIPLICATIO](XXII-MULTIPLICATIO.md).

## 1. Hypothèses et théorème

Soit un graphe fini d'éléments portant des stocks scalaires extensifs non négatifs $E_i$. Pour un intervalle, une transmission dirigée $q_{ij}\ge0$ est débitée intégralement chez son origine et créditée intégralement chez sa destination. Les arêtes parallèles sont comptées séparément. On suppose d'abord un système fermé, sans sources ni puits externes.

Notons $O_i=\sum_j q_{ij}$ et $I_i=\sum_j q_{ji}$. L'évolution conservative simultanée est

$$
E_i'=E_i-O_i+I_i.
$$

**Théorème.** Si, pour chaque élément, $O_i\le E_i$, alors tous les stocks finaux sont non négatifs et le total est conservé :

$$
\boxed{E_i'\ge0,\qquad \sum_iE_i'=\sum_iE_i.}
$$

**Preuve.** $E_i-O_i\ge0$ et $I_i\ge0$, donc $E_i'\ge0$. Chaque débit interne est exactement compensé par un crédit ; la somme des bilans annule ces contributions (XII, XXI). Par récurrence, une suite quelconque de pas satisfaisant ces hypothèses conserve la non-négativité et le total.

La positivité au sens de ce document signifie non-négativité, et non stricte positivité.

![Une réserve et six demandes simultanées](../illustrations/codex-xxiii-positivitas.svg)

## 2. Bilan final et disponibilité causale

Pour des transferts atomiques fixés, la condition nécessaire et suffisante de non-négativité finale est

$$
O_i\le E_i+I_i\quad\text{pour tout }i.
$$

Elle découle directement du bilan. Elle est moins restrictive que la condition $O_i\le E_i$, mais peut compter des crédits qui ne sont pas encore disponibles.

Exemple : trois réserves vides transmettent chacune une unité à la suivante dans un cycle. Le bilan final est nul partout, mais aucune première transmission positive n'est réalisable si elle doit être financée par le stock détenu avant l'opération. Un bilan atomique autorisant la compensation n'est donc pas nécessairement réalisable comme succession de transmissions physiques financées.

La règle $O_i\le E_i$ garantit la disponibilité même si toutes les sorties précèdent les entrées. Pour n'importe quel préfixe d'un ordre d'exécution des transmissions fixées, le débit cumulé est au plus $O_i$ ; les crédits cumulés sont non négatifs. Le stock reste donc non négatif à chaque préfixe. L'état final ne dépend pas de cet ordre en arithmétique exacte, car les incréments fixés s'additionnent. Cette affirmation ne concerne pas des flux recalculés après chaque opération.

Des crédits déjà validés peuvent augmenter le budget du prochain pas. Si la physique autorise des transmissions au cours d'un même intervalle à partir de crédits intermédiaires, il faut établir leur causalité réelle, ou une sémantique de compensation atomique explicitement admissible. Dans un modèle continu, le bilan non négatif doit être respecté à chaque instant, non seulement aux extrémités de l'intervalle.

## 3. Allocation proportionnelle simultanée

Soient des demandes $d_{ij}\ge0$ calculées sur un état commun, et $D_i=\sum_jd_{ij}$ la demande totale sortante. Supposons que les seules contraintes soient les plafonds de demande et le stock initial disponible, sans plafond de réception ni autre contrainte couplée.

Définissons

$$
\lambda_i=
\begin{cases}
1,&D_i=0,\\
\min(1,E_i/D_i),&D_i>0,
\end{cases}
\qquad q_{ij}=\lambda_i d_{ij}.
$$

Alors

$$
\boxed{0\le q_{ij}\le d_{ij},\qquad
\sum_jq_{ij}=\min(E_i,D_i).}
$$

**Preuve.** Le facteur est compris entre 0 et 1. Pour $D_i>0$, la somme vaut $\lambda_iD_i=\min(D_i,E_i)$ ; pour $D_i=0$, toutes les demandes et transmissions sont nulles.

Cette allocation maximise la quantité totale admise pour chaque origine, puisque tout choix admissible vérifie à la fois $\sum_jq_{ij}\le D_i$ et $\sum_jq_{ij}\le E_i$. Elle est l'unique allocation ayant ce maximum et un facteur de satisfaction commun aux demandes strictement positives d'une origine. D'autres allocations maximales existent si la proportionnalité n'est pas exigée.

Elle prolonge le cas des demandes égales de MULTIPLICATIO. Ce n'est pas une loi physique universelle ni une règle de priorité imposée : des contraintes de réception, de puissance, de thermodynamique ou des interactions mécaniques peuvent exiger un autre problème d'allocation.

## 4. Symétrie et multiplicité

Soit un groupe de permutations préservant les stocks, les arêtes dirigées et les demandes. Pour tout $g$, $D_{g(i)}=D_i$, puisque les arêtes sortantes sont bijectées et leurs demandes conservées. Ainsi $\lambda_{g(i)}=\lambda_i$ et $q_{g(i),g(j)}=q_{ij}$. La règle proportionnelle est équivariante et préserve donc les symétries des données.

Pour une classe de sommets $\mathcal C_\alpha$ de taille $m_\alpha$ et des orbites dirigées d'interactions $\mathcal O$ issues de cette classe, de multiplicité $M_\mathcal O$, le budget individuel réduit est

$$
D_\alpha=\sum_{\mathcal O:\,o(\mathcal O)\in\mathcal C_\alpha}
\frac{M_\mathcal O}{m_\alpha}d_\mathcal O.
$$

Appliquer le facteur $\lambda_\alpha$ à chaque demande représentative. La formule d'incidence de XXII garantit que la reconstruction respecte le budget de chaque élément et que les débits correspondent aux crédits.

Le facteur est déterminé par toutes les demandes concurrentes : il ne faut pas attribuer séparément le stock entier à chaque orbite. Une préférence individuelle ou une priorité non symétrique peut rompre l'équivalence et nécessite une nouvelle partition (XVI).

## 5. Sources, puits et transactions

Soit $c_i\ge0$ un crédit extérieur effectivement disponible avant les transmissions, et $s_i\ge0$ un prélèvement extérieur réservé, tel que $s_i\le E_i+c_i$. Le budget devient $B_i=E_i+c_i-s_i\ge0$. En imposant $O_i\le B_i$, le nouveau stock est

$$
E_i'=B_i-O_i+I_i,\qquad
\sum_iE_i'-\sum_iE_i=\sum_i(c_i-s_i).
$$

Une récurrence conserve la non-négativité pour des sources et puits variables respectant ces conditions. Un puits physique ne doit pas être supprimé sans en respecter la loi : s'il est incompatible avec le stock, le solveur doit traiter l'événement d'épuisement ou déclarer la transaction inadmissible.

Pour une implémentation concurrente, les réservations partageant une même origine doivent être validées sur un budget commun, avec débit et crédit appariés. Une transaction ne doit pas débiter deux fois un même identifiant ni recréditer un transfert déjà validé. Ces exigences opérationnelles sont distinctes de la preuve algébrique ; elles devront être testées dans les moteurs concernés.

## 6. Arithmétique finie

Dans un registre de stocks quantifiés en multiples d'une unité positive $\eta$, une allocation proportionnelle réelle peut être non représentable. Arrondir chaque transfert admissible vers le bas à un multiple de $\eta$, puis utiliser exactement ce même montant pour son débit et son crédit, garantit

$$
0\le \widetilde q_{ij}\le q_{ij},\qquad
\sum_j\widetilde q_{ij}\le B_i.
$$

La réserve non distribuée reste dans le stock d'origine. Pour $k_i$ sorties, la différence de débit total est strictement inférieure à $k_i\eta$ si $k_i>0$. Cette quantification peut réduire le débit par rapport à l'optimum réel ; redistribuer le reliquat exige une règle admissible, éventuellement sous contrainte de symétrie.

En virgule flottante, l'identité algébrique ne garantit pas une somme bit à bit constante. Il faut qualifier les erreurs d'arrondi, les écritures concurrentes, la représentation des stocks et les tolérances. Un écrêtage indépendant des stocks négatifs à zéro ne constitue pas un bilan conservatif.

## 7. Exemple

Une réserve de 12 unités sollicite trois destinataires, avec demandes 3, 6 et 9. La demande totale est 18 et le facteur vaut $2/3$. Les transmissions admises sont 2, 4 et 6. La réserve finale vaut zéro ; le total crédité est exactement 12.

Avec six demandes égales de 3, les six transmissions valent 2. Un arbitrage séquentiel qui satisfait entièrement les premières demandes jusqu'à épuisement donnerait quatre crédits de 3 et deux crédits nuls : il conserve le total mais rompt la symétrie des demandes. Le choix proportionnel ne prétend pas résoudre des problèmes d'allocation comportant d'autres contraintes.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxiii-positivitas.cjs) utilise des entiers arbitraires (BigInt). L'exécution de qualification a vérifié :

- 1 728 configurations exhaustives sur trois sommets : stocks de 0 à 2, six demandes dirigées binaires ; non-négativité, plafonds, débit maximal, conservation et disponibilité à chaque préfixe de deux ordres opposés ;
- 1 728 contrôles d'équivariance par permutation cyclique des sommets et demandes ;
- 32 pas successifs avec sources et puits admissibles, allocation proportionnelle puis quantification conservative par défaut dans un registre d'unité 1/60 ;
- le contre-exemple du cycle vide avec bilan atomique valide mais aucune première transmission financée.

Toutes les assertions ont réussi. L'échec initial de l'appel de qualification/publication a été suivi d'une vérification de l'absence du fichier, puis d'une nouvelle exécution réussie. Ces tests portent sur un modèle de stocks abstraits et non sur ELECTRA ou HYDROS.

## 9. Applications et limites

- HYDROS : contrôler les stocks non négatifs de masse, de matière ou d'énergie disponible et leurs échanges simultanés ; conserver les formes d'énergie et les contraintes physiques appropriées.
- MORPHOS : fournir les incidences et multiplicités des interfaces, sans décider des lois de transmission.
- COUPLING : garantir la causalité, l'appariement des débits et crédits et la validation atomique des réservations.
- ORIGO : étudier la concurrence des transmissions entre angles et la conservation des équivalences sous réserve de la loi effective d'ELECTRA.

La non-négativité est une propriété des stocks auxquels le théorème s'applique, non une exigence pour toutes les grandeurs physiques signées (quantité de mouvement, énergie potentielle relative, etc.). La perte au sens du CODEX peut représenter un transfert ou une transformation ; elle n'est pas assimilée à une destruction de l'énergie. La positivité et la conservation ne garantissent pas à elles seules la stabilité, la monotonie, la validité thermodynamique ou la convergence vers l'équilibre.

## 10. Formulation et statut

> Toute transmission doit être financée par une disponibilité admissible au moment où elle est effectuée. Les transmissions simultanées partagent leur budget ; chaque débit doit correspondre à un crédit ou à une transformation explicitement comptabilisée. Une allocation compatible avec les symétries ne doit pas introduire de préférence arbitraire.

**Statut :** démontré sous hypothèses. Application de bilans conservatifs, contraintes de capacité, allocations proportionnelles et actions de groupes établis. Exemples vérifiés exactement ; aucune revendication de nouveauté mathématique, aucune modification ou qualification des moteurs.

[Registre](README.md) · Prochain développement : XXIV — AEQUILIBRIUM.

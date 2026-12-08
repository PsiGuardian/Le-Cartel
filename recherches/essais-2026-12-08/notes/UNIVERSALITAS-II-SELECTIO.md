# Livre IV — UNIVERSALITAS II · SELECTIO

**Angle · Énergie · Symétrie · Perte · Temps**

Statut : modèle mathématique candidat, non identification physique. Suite du patch local `UNIVERSALITAS-I-EMERGENTIA-patch.zip`. Aucun remplacement des lois de division d'ORIGO V.5.2, de RELATIO/CAMPUS ou du Livre III. Les fichiers de ce lot sont des additions indépendantes ; conserver EMERGENTIA et ses tests.

## SEL-01/02 — Un critère de transformation commun

Considérer un ensemble actif de n amplitudes mutuellement orthogonales, à stocks e_i=||v_i||² entiers strictement positifs, et un total E=Σe_i constant. Origine : une amplitude de stock E, rang actif 1. Le registre de perte est nul dans ce modèle fermé. Postuler le potentiel organisationnel

$$\Phi_\lambda=\sum_i e_i^2+\lambda n,\qquad \lambda\ge0.$$

Le premier terme pénalise la concentration des stocks ; le second pénalise la multiplicité des relations actives. Les deux termes ont les dimensions du carré du stock si λ est mesuré dans ces mêmes unités. Ce potentiel n'est pas le stock conservé, une énergie de champ, une action relativiste ou une entropie. Il n'est pas dérivé d'EMERGENTIA ; c'est une nouvelle hypothèse à confronter à d'autres lois. N'autoriser une transformation que si ΔΦ<0. Les égalités sont neutres et laissées inchangées.

Pour une division e=a+b en deux entiers positifs, ΔΦ=λ−2ab. À e fixé, maximiser ab revient à choisir a=floor(e/2), b=ceil(e/2). Dans le modèle réel continu, a=b=e/2, et la division est favorable exactement quand e²>2λ. En unités entières, utiliser 2 floor(e/2) ceil(e/2)>λ. Le seuil résulte donc du potentiel, pas d'un seuil de propagation indépendant. L'unité minimale reste un postulat du modèle. La proportion est p=a/e et les angles d'EMERGENTIA sont arccos√p et arccos√(1−p). Pour e impair, deux minima ordonnés symétriques existent ; l'ordre de la chaîne départage l'étiquetage dans le laboratoire, sans prétendre expliquer une rupture spontanée de symétrie physique.

## SEL-03/04 — Construction relationnelle

Conserver la construction d'EMERGENTIA sans perte. Pour un parent v de stock e, poser u orthogonal à tout l'espace historique W, avec ||u||²=ab/e. Définir v_a=(a/e)v+u et v_b=(b/e)v−u. On obtient v_a+v_b=v, normes carrées a,b et produit scalaire nul. Les autres amplitudes actives restent orthogonales aux deux enfants. L'innovation orthogonale est choisie, non déduite du potentiel ; une direction absolue n'est jamais sélectionnée. L'historique est un DAG de sommes et de divisions ; une nouvelle coordonnée formelle est référencée par chaque événement de division et sa métrique rationnelle est reconstructible à partir de a,b,e. Aucun repère cartésien ni plafond de dimension n'est injecté.

L'invariant d'orthogonalité active implique rank(G_actif)=n. Il ne faut pas confondre ce rang avec le rang de toutes les relations jamais créées, lequel augmente de 1 à chaque division (y compris les divisions de rééquilibrage) et ne décroît pas à la fusion. Le rang historique est conservé comme compteur dérivé de cette construction, non comme mesure d'une dimension physique cachée.

## SEL-06/07/09/10 — Recomposition et rééquilibrage

Pour deux amplitudes actives distinctes v_a,v_b, leur orthogonalité implique ||v_a+v_b||²=a+b. Leur fusion remplace donc les deux par v_a+v_b, conserve la somme vectorielle et le stock, préserve l'orthogonalité avec les autres et donne ΔΦ=2ab−λ. La fusion est l'inverse énergétique d'une division, mais la redivision ajoute une nouvelle innovation historique : elle n'est pas un inverse exact de l'état complet.

Le rééquilibrage d'une paire remplace (a,b) par (floor((a+b)/2),ceil((a+b)/2)) via somme puis division, sans changer n. ΔΦ est la différence des sommes de carrés, négative si |a−b|≥2. L'égalité des deux phases d'une transaction n'est pas exigée : seule la variation de l'opération composite est évaluée, l'intermédiaire n'étant pas un état actif observable. Toutes les transformations sont définies à partir du même potentiel, et un constituant recomposé peut être divisé à son tour. Aucun flux dissipatif n'est calculé ; aucun modèle des rencontres physiques, du confinement ou de la gravitation n'est revendiqué.

Le graphe de voisinage est une convention : chaîne ordonnée, ou ensemble complet des paires. La chaîne insère les enfants à la place du parent, la fusion et le rééquilibrage remplacent les parents au premier emplacement. La version complète utilise également cet ordre de stockage pour résoudre les égalités ; aucune invariance de trajectoire par permutation arbitraire n'est revendiquée. Le moteur sélectionne le ΔΦ le plus négatif et départage les égalités par indices puis par type. Cette politique est explicite et peut sélectionner un représentant d'une famille d'évolutions équivalentes. Les candidats n'ont pas d'autorité physique ; les rencontres dans l'espace restent à définir.

## SEL-05/08 — Théorème de sélection conditionnelle

Dans le relâchement continu, à E et n fixés, Cauchy-Schwarz donne Σe_i²≥E²/n, avec égalité si tous les stocks valent E/n. Le coût optimal pour n est donc F(n)=E²/n+λn. Pour λ>0, F(n+1)−F(n)=λ−E²/[n(n+1)], croissant en n. Le minimum entier de rang n≥2 est atteint si E²/[n(n+1)]≤λ≤E²/[n(n−1)], avec deux rangs ex aequo aux frontières. Pour n=1, λ≥E²/2. En particulier, le rang 3 est strictement optimal pour E²/12<λ<E²/6. Rien ne sélectionne universellement ce rapport ; λ doit être expliqué avant toute revendication physique. Si λ=0, le problème continu a un infimum non atteint lorsque n tend vers l'infini ; le modèle entier a un minimum à n=E.

Dans le modèle entier, si a≥b+2, remplacer (a,b) par (a−1,b+1) diminue la somme des carrés de 2(a−b−1)>0. Pour n fixé, écrire E=nq+r, 0≤r<n. Tout minimum a n−r stocks q et r stocks q+1, et son coût vaut (n−r)q²+r(q+1)²+λn. Examiner n=1,...,E donne le minimum global exact. Cette borne ne tient pas compte des contraintes de voisinage ni de la politique des événements. Elle n'est pas une garantie d'accessibilité dynamique.

Pour des E, λ entiers fixés, chaque événement accepté diminue Φ d'au moins une unité. Φ est non négatif ; toute séquence de tels événements est finie. Un état terminal est un état sans candidat strictement favorable, relatif au voisinage et au répertoire de transformations. Il peut rester à un coût supérieur au minimum global. La variation de λ est une intervention externe ; elle modifie Φ et peut réactiver les transformations. Une suite d'interventions n'est pas nécessairement convergente. Le temps d'observation n'est pas le nombre de transactions, et aucune durée physique n'est dérivée.

## SEL-11 — Échelles et contre-exemples

Sous e_i→k e_i, E→kE et λ→k²λ, le coût d'une configuration donnée et de chaque transition homologue admissible est multiplié par k². Dans le problème continu, le rapport λ/E² détermine les rangs optimaux indépendamment de l'échelle. Dans le modèle entier, changer E avec unité minimale fixe peut introduire des partitions supplémentaires, donc ne garantit pas des trajectoires identiques. La covariance ne concerne pas la métrique spatiale, les constantes de la nature ou une limite continue physique.

Expériences, chaîne, départ d'un constituant :

| E | λ | Stocks terminaux | Rang actif | Coût local | Minimum global | Transitions |
|---:|---:|---|---:|---:|---:|---:|
|121|1830|41,40,40|3|10371|10371|6|
|120|1800|60,60|2|10800|10200 (rang 3)|1|
|120|1500|39,40,41|3|9302|9300 (rang 3)|7|
|120|3000|60,60|2|13200|13200|1|
|120|8000|120|1|22400|22400|0|

Le cas E=120, λ=1800 est un contre-exemple fort : deux stocks 60 ne peuvent se diviser strictement avantageusement, et leur fusion augmente le coût ; une réorganisation collective à trois stocks 40 serait pourtant favorable. Ne pas appeler ce minimum local un équilibre physique ou un optimum global. L'enrichissement des mouvements collectifs est une piste de recherche, non une correction silencieuse du modèle.

## SEL-12 — Laboratoire, contrats et qualification

- `recherches/selectio.js` : initial(E,lambda,topology), changeCost, step, candidates, optimum, score et trois deltas. État possédé et muté par l'appelant, pas de boucle cachée. Domaine E=1..10000, λ=0..100000000 entiers ; coût maximal <= 10^12+10^8, dans l'intervalle exact des entiers JS. Les entrées initiales et λ sont validés ; pas de contrat d'import d'états arbitraires. Stockage des événements et du DAG non borné sous changements répétés de λ ; limite pratique mémoire.
- `recherches/selectio.html` : interface navigateur, stock, coût, voisinage, temps d'observation, pause, pas, configurations de contrôle, export JSON, indicateurs, diagramme des stocks. E<=1000 dans le laboratoire. Le diagramme n'est pas une reconstruction 3D. Aucune reprise d'export implémentée. L'HTML autonome livré contient le même moteur en ligne.
- Le calcul de ΔΦ est local et le coût global est maintenu par addition. Aucun parcours du DAG historique lors de la sélection ; en revanche tous les candidats actifs sont examinés et triés à chaque transition : O(n) candidats en chaîne, O(n²) en graphe complet, plus tri et splice. L'optimum global est calculé uniquement quand les paramètres changent. Le rendu du diagramme reste O(n). Aucun benchmark CPU/mémoire ne justifie encore un gain chiffré.
- Après un pas sans candidat, le navigateur ne relance plus le solveur jusqu'à un changement de coût ou une réinitialisation. Seule l'horloge d'observation est actualisée tant que Démarrer reste actif. Aucun arrêt temporel arbitraire ; les navigateurs peuvent suspendre les onglets.
- Node 22.16.0 : 10 nouveaux tests, 6 EMERGENTIA inchangés (16/16). L'oracle de test reconstruit indépendamment le DAG avec des coefficients et une métrique rationnels BigInt, vérifie les Gram actifs diagonaux, la somme vectorielle des transitions et les bilans. 72 configurations testées, optimum confronté à l'énumération des compositions pour 225 couples E,λ ; cas d'échelles, terminal local, fusion/redivision, rang 3 et temps. Le premier test du cas λ=1800 attendait quatre constituants à tort ; corrigé à deux, en accord avec le critère strict de descente. Aucun changement de loi pour faire réussir le test.
- Chromium/Playwright : navigation file:// bloquée par la politique de l'environnement ; chargement du contenu exact de l'HTML autonome avec set_content. Rang 3 et optimum exact, horloge terminale, fusion jusqu'au rang 1, piège local (écart 600), absence d'erreur JS contrôlés. Pas de test réel du fichier local utilisateur, de mobile, d'import, de longue durée ou d'intégration ORIGO.

Reproduction à la racine du dépôt (après application des deux patchs) :

```sh
node --test tests/codex-emergentia.cjs tests/codex-selectio.cjs
```

## Registre

| ID | État |
|---|---|
| SEL-01 | Critère variationnel candidat, démontré sous hypothèses ; origine physique ouverte |
| SEL-02 | Partage minimisant Φ, symétrique ou quasi symétrique entier ; couplage environnemental ouvert |
| SEL-03 | Dégénérescence des minima et ordre arbitraire distingués ; rupture spontanée ouverte |
| SEL-04 | Innovation orthogonale formelle, postulat conservé |
| SEL-05 | Sélection conditionnelle du rang actif et contre-exemples qualifiés ; dimension physique ouverte |
| SEL-06 | Voisinage abstrait ; rencontres géométriques ouvertes |
| SEL-07 | Maintien local relatif aux opérations, qualifié ; maintien physique ouvert |
| SEL-08 | Optimum global exact et contre-exemple d'accessibilité qualifiés |
| SEL-09 | Fusion, division et rééquilibrage conservatifs ; dissipation ouverte |
| SEL-10 | Recomposition récursive testée |
| SEL-11 | Covariance des coûts homologues ; passage d'échelle physique ouvert |
| SEL-12 | Laboratoire autonome ; raccordement ORIGO V.5.2 ouvert |

Suite proposée : UNIVERSALITAS III · CONSTITUTIO. Rechercher la provenance de λ et du potentiel, enrichir les transactions collectives et les conditions de voisinage, relier la composition au maintien des relations de RELATIO et aux champs de CAMPUS. Distinguer à chaque étape un résultat sur le rang des amplitudes d'un résultat sur la dimension de l'espace. Aucun dépôt GitHub modifié.

# CODEX XLIV — ECONOMIA

## Rentabilité certifiée des réductions de calcul

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [XXVII — CAUSALITAS](XXVII-CAUSALITAS.md), [XXIX — MEMORIA](XXIX-MEMORIA.md), [XXX — CUSTODIA](XXX-CUSTODIA.md), [XXXI — INFLUENTIA](XXXI-INFLUENTIA.md), [XXXVIII — CERTIFICATIO](XXXVIII-CERTIFICATIO.md), [XLII — REFINATIO](XLII-REFINATIO.md), [XLIII — DISPERSIO](XLIII-DISPERSIO.md).

## 1. Contrat de comparaison

Fixer un scénario, des entrées, un horizon, des résultats observables, une référence numérique, des tolérances, des invariants et des échéances identiques. Une méthode candidate n'entre dans la comparaison que si elle satisfait ces exigences, exactement ou sous certificat valide. Il ne suffit pas d'omettre des calculs pour devenir admissible.

Considérons d'abord une ressource additive exprimée dans une unité commune (par exemple travail CPU total, énergie électrique mesurée, octets transférés). Les coûts sont non négatifs et comptés sans chevauchement ni double comptage. Le temps simulé n'est pas le temps de calcul. L'énergie physique simulée n'est pas la consommation électrique du matériel. Pour la latence murale d'opérations concurrentes, utiliser la durée effective du chemin d'exécution ou des mesures end-to-end, pas la somme des durées des tâches parallèles.

Soit b_k le coût de référence de l'événement k, r_k le coût de sa résolution réduite, h_k les coûts supplémentaires de détection, contrôle, reconstruction, maintenance, invalidation, communications et corrections associés. Les catégories doivent être disjointes dans le bilan. F est le coût initial de préparation, X_n le coût de sortie à l'horizon n (restitution, synchronisation ou libération si exigées). Inclure les échecs de qualification et leurs recalculs effectivement payés dans les coûts de la stratégie. Un coût déjà présent dans b_k ne doit pas être ajouté artificiellement à la seule stratégie réduite.

![Amortissement](../illustrations/codex-xliv-economia.svg)

## 2. Théorème — Bilan net de rentabilité

$$
C_0(n)=\sum_{k=1}^n b_k,\qquad
C_1(n)=F+X_n+\sum_{k=1}^n(r_k+h_k).
$$

En posant d_k=b_k-r_k-h_k,

$$
\boxed{G(n)=C_0(n)-C_1(n)=\sum_{k=1}^n d_k-F-X_n.}
$$

La stratégie admissible est strictement économique pour cette ressource et cet horizon si et seulement si G(n)>0 ; à l'équilibre si G(n)=0 ; déficitaire si G(n)<0. Preuve : soustraire les deux bilans. Cette identité comptable est nécessaire et suffisante dans le modèle de coût déclaré, non une prédiction universelle du matériel.

Si les coûts unitaires et le coût de sortie X sont constants, poser d=b-r-h et K=F+X. Pour d>0, le premier entier n≥0 assurant une économie non négative vaut ceil(K/d), et le premier assurant un gain strict vaut

$$
\boxed{n_{\rm strict}=\lfloor K/d\rfloor+1.}
$$

Si d≤0, aucun horizon ne produit un gain strict, puisque K≥0. Pour d=0 et K=0, tous les horizons sont à l'équilibre ; pour d<0 et K=0, seul n=0 est à l'équilibre. Si une stratégie impose au moins un événement, limiter les seuils à n≥1. Le coût de préparation déjà engagé est un coût passé : une décision de maintien ou d'abandon doit comparer les coûts futurs évitables, non chercher à récupérer à tout prix les dépenses irréversibles.

Exemple : b=10 ms, r=2 ms, h=3 ms, F=120 ms, X=30 ms. d=5 ms, K=150 ms. L'équilibre intervient au 30e événement, le premier gain strict au 31e. Après 100 événements, la référence coûte 1 000 ms, la stratégie 650 ms, le gain 350 ms (35 %), et le rapport de temps 1 000/650≈1,538. Ce sont des valeurs hypothétiques, non des mesures.

## 3. Horizon variable, invalidations et bornes certifiées

Avec d_k variable et X_n variable, un premier amortissement ne garantit pas tous les horizons ultérieurs : une invalidation peut effacer les économies. Pour garantir une économie à tout horizon admissible n∈H, exiger inf_{n∈H} G(n)>0 si l'on souhaite une marge uniforme strictement positive (ou G(n)>0 pour chaque n si aucune marge uniforme n'est exigée). Dans une succession d'épisodes d'activation, additionner les gains nets de chaque épisode avec ses propres coûts d'entrée, de maintenance et de sortie. Ne pas amortir une seule fois une préparation effectivement répétée.

Si d_k≥d_min>0, F≤F_max et X_n≤X_max pour tous les horizons concernés, n d_min>F_max+X_max suffit à garantir une économie stricte. Si la durée restante est inconnue, une garantie conditionnelle sur cette durée ne prouve pas qu'elle sera atteinte. Par exemple si F+X>d_1 et que le scénario peut s'arrêter au premier événement, l'activation n'est pas garantie rentable à tous les horizons. Une politique de choix anticipé requiert des hypothèses sur les durées, une réserve de risque ou une borne sur le regret ; aucune garantie universelle de rentabilité en ligne n'est affirmée.

Pour des coûts encadrés par des intervalles valides, noter soulignement le minorant et surlignement le majorant. Alors

$$
\boxed{\underline G=\sum_k(\underline b_k-\overline r_k-\overline h_k)-\overline F-\overline X_n
\le G(n)\le
\sum_k(\overline b_k-\underline r_k-\underline h_k)-\underline F-\underline X_n=\overline G.}
$$

Preuve : monotonie de l'addition et inversion des bornes par soustraction. Si le minorant est strictement positif, l'économie est certifiée. Si le majorant est strictement négatif, le déficit est certifié. Sinon le signe strict n'est pas certifié en général. Des bornes statistiques doivent conserver leur niveau de confiance et leurs hypothèses ; elles ne sont pas des bornes déterministes. Une comparaison appariée peut exploiter des dépendances de coût et fournir des intervalles plus serrés.

## 4. Cas particulier — Cache MEMORIA

Sur n requêtes admissibles, h succès de cache et n−h échecs, supposons un coût de calcul direct b, un coût de restitution r lors d'un succès, un coût de recherche l par requête et un coût d'insertion i par échec (le calcul direct est alors effectué). Soit K la somme des coûts fixes et des coûts de maintenance non déjà comptés pour ce lot.

$$
\boxed{G=h(b-r+i)-n(l+i)-K.}
$$

Preuve : soustraire K+n l+h r+(n−h)(b+i) du coût n b. Pour b−r+i>0, un gain strict exige h> [n(l+i)+K]/(b−r+i). Le nombre entier minimal est le plancher du quotient plus un ; s'il dépasse n, ce lot ne peut pas amortir le cache. Pour b−r+i≤0, aucun gain strict n'est possible sous ces coûts. Le taux de succès seul ne mesure donc pas la rentabilité. L'exactitude du cache relève de MEMORIA, les invalidations de CAUSALITAS, les erreurs approximatives de CUSTODIA ; ces conditions restent obligatoires.

## 5. Coûts globaux et ressources multiples

Pour un coût de référence T>0, si une fraction f∈[0,1] de ce coût est accélérée d'un facteur s≥1, le reste étant inchangé et un coût additionnel H≥0 étant payé, le coût total devient T[(1−f)+f/s]+H. Le facteur d'accélération vaut

$$
\boxed{\mathcal A=\frac1{(1-f)+f/s+H/T}.}
$$

Cette version comptable de la loi d'Amdahl montre qu'une réduction très importante d'une partie du calcul ne suffit pas si le reste domine ou si H absorbe son gain. Elle suppose une décomposition additive valide du coût, sans interactions modifiant les autres parties ; la latence concurrente exige une autre modélisation.

Les ressources ne sont pas toutes additives. Le travail CPU et GPU, le trafic réseau et l'énergie consommée peuvent être intégrés sur l'horizon. La mémoire de pointe est un maximum sur une chronologie d'allocations ; la latence de pointe ou les échéances exigent des contraintes spécifiques. Ne jamais additionner des millisecondes et des octets sans convention. Comparer un vecteur de mesures déclarées, par exemple (temps CPU, temps GPU, latence, mémoire de pointe, énergie, trafic). Une stratégie domine au sens de Pareto une autre si elle n'est pire sur aucune ressource considérée et est strictement meilleure sur au moins une. En cas de compromis, il faut une priorité explicite ou une fonction de coût justifiée (par exemple somme de grandeurs normalisées avec coefficients positifs fixés). La dominance est préservée par une telle somme, mais l'inverse est faux. Une limite dure de mémoire, de latence ou d'erreur ne doit pas être compensée par un avantage ailleurs.

## 6. Théorème — Sélection admissible et composition

Pour un ensemble fini de stratégies incluant la référence admissible, définir l'ensemble A des stratégies satisfaisant toutes les tolérances, invariants et contraintes de ressources. La minimisation du coût déclaré sur A donne un coût au plus égal à celui de la référence, par inclusion de cette dernière. Cette garantie concerne un minimum réellement évalué ou certifié, non une heuristique de recherche. Si l'évaluation de stratégies candidates consomme elle-même des ressources, inclure ce coût dans la politique évaluée.

Pour des optimisations indépendantes sur des sous-problèmes disjoints et un coût véritablement additif, le gain global est la somme des gains locaux. Si plusieurs optimisations évitent les mêmes opérations, s'invalident mutuellement ou partagent des ressources, cette addition n'est plus garantie. Il faut mesurer la composition effective ou établir un bilan sans double comptage. La meilleure optimisation isolée n'est pas nécessairement la meilleure combinaison. Les dépendances de raffinement et budgets indivisibles empêchent en général de garantir l'optimalité d'une sélection gloutonne par rapport gain/coût.

## 7. Contrat d'application PARSIMONIA

Séparer les autorités. MORPHOS certifie la géométrie, les correspondances et les supports ; HYDROS certifie les équations physiques, les réductions, les bilans et la précision ; ZETA possède ses règles cognitives et leurs équivalences ; COUPLING coordonne les dépendances, échéances et transactions. Le client ARKHÉ Origins fixe ses exigences applicatives, mesure ses performances et consomme les capacités génériques. Aucune duplication de solveur ou d'autorité d'état.

Cycle : identifier la capacité native existante ; définir référence et tolérances ; vérifier admissibilité ; estimer ou mesurer le coût complet ; choisir une stratégie ; publier sous certificat ; surveiller et invalider localement ; comparer les coûts futurs d'un maintien, d'une correction ou d'un changement de représentation. Une perte de certificat déclenche un diagnostic ou une résolution compatible, même si l'optimisation est rentable. Une absence de rentabilité ne remet pas en cause la preuve de validité mathématique.

Protocole de qualification : épingler versions, commits, matériel, paramètres, scénarios, conditions initiales, graines et conventions numériques ; comparer à mêmes horizons simulés et exigences observables ; couvrir démarrage froid, régime chaud, événements localisés, rupture de symétrie, charges distribuées, invalidations, reconstruction et coût de sortie ; réaliser des répétitions appariées, publier distributions, médianes et quantiles pertinents, pics mémoire, erreurs et échecs ; mesurer séparément l'instrumentation et son effet ; inclure les coûts du CPU, GPU, mémoire et réseau selon le scénario. Les résultats statistiques ne constituent pas une garantie de temps réel dur. Ne publier un gain logiciel que pour le périmètre effectivement qualifié.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xliv-economia.cjs) utilise BigInt pour des coûts entiers abstraits. Son algorithme a été exécuté dans un environnement JavaScript.

- 91 728 bilans à coûts constants ; 1 872 contrôles de couples de seuils faible et strict pour une économie unitaire positive.
- 46 875 bilans à coûts variables et horizons de sortie.
- 15 360 vérifications d'intervalles de coûts et de décisions certifiées.
- 72 900 configurations de cache, y compris les échecs de rentabilité.
- 2 250 contrôles d'amortissement avec réactivations.
- 1 800 vérifications de dominance de Pareto sous pondérations strictement positives.
- Contre-exemples : coût de contrôle excessif, gain annulé par invalidation, compromis temps/mémoire et stratégie moins chère mais non admissible.

Les assertions ont réussi. Ces coûts ne sont pas des mesures matérielles. Les tests ne qualifient ni instrumentation native, ni politique adaptative en ligne, ni moteur de simulation.

## 9. Formulation et statut

> Une réduction n'est économiquement justifiée que si elle respecte les exigences de précision et les invariants applicables, et si le bilan des ressources économisées excède celui des ressources engagées. L'amortissement dépend de l'horizon et des invalidations ; une réduction dimensionnelle n'est pas une accélération mesurée.

**Statut :** démontré sous hypothèses. Application des principes établis de comptabilité des coûts, analyse amortie, loi d'Amdahl et dominance de Pareto. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

Ce théorème clôture les trente développements XV–XLIV du Livre III, avec l'extension XV.1. La clôture documentaire ne transforme ni les références historiques I–VII ni les propositions d'intégration logicielle en résultats qualifiés.

[Registre](README.md) · [Clôture du Livre III](LIVRE-III-CLOTURE.md).

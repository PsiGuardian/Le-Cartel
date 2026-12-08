# CODEX GEOMETRIA — Registre des théorèmes

**Angle · Énergie · Symétrie · Perte · Temps**

Ce registre distingue les résultats démontrés sous hypothèses des propositions de recherche à formaliser. Une référence attribuée n'est pas une preuve de validité ni de nouveauté scientifique.

## Fondements

- I–VII : références historiques du CODEX ; formalisation individuelle et publication à consolider.
- [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md) : réduction symétrique et intensification différentielle ; démonstrations publiées.
- [IX–XIV — Livre II](IX-XIV.md) : INVARIANTIA, QUIES, PROPAGATIO, TRANSMISSIO, PRESSURA, TEMPUS ; démonstrations publiées sous hypothèses explicites.

## Livre III — Trente développements (XV–XLIV)

**Avancement : 30/30 démontrés sous hypothèses (XV–XLIV), avec l'extension XV.1 ; Livre III clôturé.**

[Clôture et qualification consolidée](LIVRE-III-CLOTURE.md) · [Manifeste des 93 fichiers](LIVRE-III-MANIFESTE.json) · [Lanceur des 31 scripts](../tests/run-codex-livre-iii.cjs).

Chaque dossier doit contenir hypothèses, énoncé, preuve, limites, dépendances et, si pertinent, exemple calculé.

La publication sur `main` intervient directement après rédaction et vérification de la démonstration ; le registre est actualisé à chaque publication. Une preuve mathématique n'est pas une qualification logicielle.

### Symétrie et équivalence

| Réf. | Nom | Énoncé-cible | Catégories | Dépendances |
|---|---|---|---|---|
| XV | [ORBITA](XV-ORBITA.md) — démontré | Réseau quotient exact pour les états scalaires invariants ; multiplicités des interactions conservées ; exemples vérifiés exactement. | Angle, Symétrie | VIII, IX |
| XV.1 | [ORBITA VECTORIALIS](XV.1-ORBITA-VECTORIALIS.md) — démontré | Reconstruction des champs orientés par représentation orthogonale ; dimension déterminée par les stabilisateurs ; exemples vérifiés exactement. | Angle, Symétrie, Énergie | VIII, XV |
| XVI | [STABILITAS](XVI-STABILITAS.md) — démontré | Intersection des symétries des données et des règles ; conservation des symétries résiduelles et raffinement des orbites. Exemple vérifié en arithmétique exacte. | Symétrie, Temps | VIII, IX, XV, XV.1 |
| XVII | [COMPOSITIO](XVII-COMPOSITIO.md) — démontré | Produit des actions indépendantes ; réduction des systèmes couplés selon les groupes projetés et conservation des interactions. Exemple vérifié en arithmétique exacte. | Angle, Symétrie, Énergie, Perte, Temps | VIII, XV, XV.1, XVI |
| XVIII | [PROJECTIO](XVIII-PROJECTIO.md) — démontré | Projection orthogonale par moyenne de groupe, séparation des différences, commutation linéaire et contrôle des limites non linéaires. Exemples scalaires et vectoriels vérifiés exactement. | Angle, Symétrie, Énergie, Temps | VIII, IX, XV, XV.1, XVI |
| XIX | [DISSYMMETRIA](XIX-DISSYMMETRIA.md) — démontré | Bornes de production et amplification des différences, échéance de raffinement et influence quadratique sur la partie symétrique sous hypothèses. Exemples vérifiés exactement. | Symétrie, Angle, Temps | VIII, XIV, XVI, XVIII |
| XX | [RECONSTRUCTIO](XX-RECONSTRUCTIO.md) — démontré | Isométrie pondérée, compression orthogonale et évaluation directe des observables scalaires, vectorielles et quadratiques ; exemples vérifiés exactement. | Angle, Énergie, Symétrie | VIII, XV, XV.1, XVIII, XIX |

### Énergie et transmission

| Réf. | Nom | Énoncé-cible | Catégories | Dépendances |
|---|---|---|---|---|
| XXI | [AGGREGATIO](XXI-AGGREGATIO.md) — démontré | Associativité conservative, flux d'interface, fermeture dynamique et réaffectation des stocks ; exemples vérifiés exactement. | Énergie, Perte, Angle, Temps | XII, XV, XVII, XX |
| XXII | [MULTIPLICATIO](XXII-MULTIPLICATIO.md) — démontré | Orbites d'interactions, multiplicité exacte, orientations, bilans et contraintes communes de disponibilité ; exemples vérifiés exactement. | Énergie, Symétrie, Perte, Angle, Temps | XII, XV, XV.1, XX, XXI |
| XXIII | [POSITIVITAS](XXIII-POSITIVITAS.md) — démontré | Non-négativité des stocks, budgets simultanés, allocation proportionnelle, causalité et quantification conservative ; exemples vérifiés exactement. | Énergie, Perte, Symétrie, Temps | XII, XVI, XXI, XXII |
| XXIV | [AEQUILIBRIUM](XXIV-AEQUILIBRIUM.md) — démontré | Diffusion conservative à capacités pondérées, décroissance de dispersion, conditions spectrales de convergence et pas admissibles ; exemples vérifiés exactement. | Énergie, Symétrie, Perte, Temps | XII, XVIII, XIX, XXI, XXIII |
| XXV | [LIMITATIO](XXV-LIMITATIO.md) — démontré | Domaines convexes invariants, principe du maximum, budgets bilatéraux et correction conservative ; exemples vérifiés exactement. | Angle, Énergie, Symétrie, Perte, Temps | XXI, XXII, XXIII, XXIV |
| XXVI | [REDISTRIBUTIO](XXVI-REDISTRIBUTIO.md) — démontré | Redistribution conservative, recouvrements géométriques, admissibilité mécanique, mouvements relatifs et moments cinétiques ; exemples vérifiés exactement. | Angle, Énergie, Symétrie, Perte, Temps | XX, XXI, XXIII, XXV |

### Temps et causalité

| Réf. | Nom | Énoncé-cible | Catégories | Dépendances |
|---|---|---|---|---|
| XXVII | [CAUSALITAS](XXVII-CAUSALITAS.md) — démontré | Cônes temporels, réutilisation exacte à temps égal, ancêtres des cibles et limites des dépendances globales ; exemples vérifiés exactement. | Angle, Perte, Temps | VIII, X, XI, XIII, XIV, XIX |
| XXVIII | [CONCURRENTIA](XXVIII-CONCURRENTIA.md) — démontré | Commutation des opérations indépendantes, équivalence des ordres topologiques, assemblage parallèle et transactions communes ; exemples vérifiés exactement. | Symétrie, Temps, Énergie, Perte | XI, XVII, XXI, XXIII, XXV, XXVII |
| XXIX | [MEMORIA](XXIX-MEMORIA.md) — démontré | Factorisation par clés suffisantes, traces conditionnelles, réutilisation équivariante et certificat approché ; exemples vérifiés exactement. | Symétrie, Temps, Angle | VIII, X, XV, XV.1, XXVII, XXVIII |
| XXX | [CUSTODIA](XXX-CUSTODIA.md) — démontré | Enveloppes d'erreur invariantes, certificats communs, construction minimale et marges différentielles ; exemples vérifiés exactement. | Symétrie, Temps | VIII, XIV, XIX, XXVII, XXIX |
| XXXI | [INFLUENTIA](XXXI-INFLUENTIA.md) — démontré | Propagation inverse des poids, contributions spatio-temporelles, budgets ciblés et observations cumulées ; exemples vérifiés exactement. | Angle, Symétrie, Temps | VIII, XIV, XXVII, XXIX, XXX |
| XXXII | [PRAEVISIO](XXXII-PRAEVISIO.md) — démontré | Extrapolation bornée, échéances de position et vitesse, prédiction quadratique, séparation géométrique et interruptions causales ; exemples vérifiés exactement. | Angle, Temps | VIII, X, XIV, XXVII, XXX, XXXI |

### Pression et résolution numérique

| Réf. | Nom | Énoncé-cible | Catégories | Dépendances |
|---|---|---|---|---|
| XXXIII | [ORTHOGONALITAS](XXXIII-ORTHOGONALITAS.md) — démontré | Projection de divergence pondérée, jauge, modification minimale, identité énergétique, résidu et contraintes affines ; exemples vérifiés exactement. | Angle, Énergie, Symétrie | IX, XIII, XVIII, XX |
| XXXIV | [CORRECTIO](XXXIV-CORRECTIO.md) — démontré | Correction résiduelle, erreurs héritées, projection différentielle, sous-espaces invariants et modifications de rang un ; exemples vérifiés exactement. | Symétrie, Temps, Énergie, Angle | IX, XIII, XXVII, XXIX, XXX, XXXIII |
| XXXV | [SPECTRUM](XXXV-SPECTRUM.md) — démontré | Spectre périodique cartésien, extrêmes spectraux, conditionnement, bornes de résidu et résolution de Fourier ; exemples vérifiés exactement et numériquement. | Angle, Symétrie, Énergie, Temps | IX, XIII, XV, XXXIII, XXXIV |
| XXXVI | [SEPARATIO](XXXVI-SEPARATIO.md) — démontré | Fourier partiel, blocs circulants, modes absents, certificats d'omission et limites non linéaires ; exemples vérifiés exactement. | Angle, Symétrie, Énergie, Temps | IX, XIII, XV, XVIII, XXXIII, XXXIV, XXXV |
| XXXVII | [CONVERGENTIA](XXXVII-CONVERGENTIA.md) — démontré | Optimalité de Krylov, bornes de Tchebychev, préconditionnement, spectre actif et critères d'arrêt physiques ; exemples vérifiés exactement. | Symétrie, Temps, Énergie | IX, XIII, XXX, XXXIII, XXXIV, XXXV, XXXVI |
| XXXVIII | [CERTIFICATIO](XXXVIII-CERTIFICATIO.md) — démontré | Identité résiduelle exacte, bornes spectrales et variationnelles, écart primal-dual et contrôle progressif ; exemples vérifiés exactement. | Énergie, Symétrie | XIII, XXX, XXXIII, XXXIV, XXXV, XXXVI, XXXVII |

### Géométrie, échelles et coût

| Réf. | Nom | Énoncé-cible | Catégories | Dépendances |
|---|---|---|---|---|
| XXXIX | [VARIATIO](XXXIX-VARIATIO.md) — démontré | Variation lipschitzienne, diamètre admissible, représentants minimax et conservatifs, variance et couverture certifiée ; exemples vérifiés exactement. | Angle, Symétrie, Énergie | VIII, XVIII, XXI, XXVI, XXX |
| XL | [INTERPOLATIO](XL-INTERPOLATIO.md) — démontré | Interpolation affine exacte, borne quadratique de courbure, données incertaines, reconstruction conservative et limiteurs convexes ; exemples vérifiés exactement. | Angle, Symétrie, Énergie | VIII, XXV, XXVI, XXX, XXXIX |
| XLI | [COVARIANTIA](XLI-COVARIANTIA.md) — démontré | Invariance orthogonale, covariance tensorielle, transport des résolutions et certificats géométriques, limites de l'équivalence physique ; exemples vérifiés exactement. | Angle, Symétrie, Énergie | VIII, IX, XV.1, XX, XXXIV, XXXIX, XL |
| XLII | [REFINATIO](XLII-REFINATIO.md) — démontré | Projections emboîtées, gains orthogonaux, partitions conservatives, enrichissement et admission certifiée du raffinement ; exemples vérifiés exactement. | Angle, Symétrie, Énergie | XVIII, XXI, XXVI, XXX, XXXIX, XL, XLI |
| XLIII | [DISPERSIO](XLIII-DISPERSIO.md) — démontré | Décomposition intra/intergroupes, coût de fusion, moments directionnels, certificats et contribution cinétique non résolue ; exemples vérifiés exactement. | Angle, Énergie, Symétrie, Perte | XXI, XXVI, XXXI, XXXIX, XL, XLI, XLII |
| XLIV | [ECONOMIA](XLIV-ECONOMIA.md) — démontré | Bilan net, amortissement, invalidations, cache, coûts globaux, dominance et choix admissible ; exemples vérifiés exactement. | Symétrie, Temps | VIII, XXVII, XXIX, XXX, XXXI, XXXVIII, XLII, XLIII |

## Recherche hors Livre III

- [ORIGO — ANGULUS PRIMORDIALIS](../recherches/ANGULUS-PRIMORDIALIS.md) : modèle relationnel à deux ouvertures, rang de Gram et durées indépendantes des ères. Résultats conditionnels ; hypothèse d'émergence physique non démontrée. Aucun nouveau numéro de théorème attribué.

## Priorité ARKHÉ Origins

1. XXXIII–XXXVIII : pression, stabilité et contrôle des résidus (HYDROS).
2. XV, XVIII, XX, XXXIX, XLII, XLIII : réduction géométrique et regroupements contrôlés (HYDROS, MORPHOS).
3. XXVII–XXXII : ordonnancement, réutilisation et échéances (COUPLING ; application dans ZETA).
4. XXI–XXVI : échanges, bilans et subdivision conservative (HYDROS).
5. XVI, XVII, XIX, XL, XLI, XLIV : consolidation des mécanismes communs et mesure du bénéfice.

Ce classement est un ordre de travail, non une hiérarchie des principes fondamentaux. Il n'autorise aucune nouvelle loi physique non démontrée ni aucune duplication des mécanismes existants. Avant intégration, comparer avec les modules natifs et qualifier les gains et les invariants.

[Retour au dépôt](../README.md) · [Codex des régimes de forme](../CODEX-REGIMES.md)

# ORIGO V.5.2 · MINIMUM — qualification locale

Base : archive ORIGO V.5.1 · PARSIMONIA. Les fichiers `reference-v51/` sont des copies exactes des deux modules V.5.1 utilisés comme oracle, jamais chargées par le simulateur. `reference/` contient les oracles V.5 hérités. Aucun changement de la loi de division, du pas de temps, des seuils, des angles effectifs, des pertes ni de l'ordre des contributions énergétiques. Aucun dépôt distant modifié. Fondements : CODEX VIII — PARSIMONIA GEOMETRICA, LOCALITAS et PERSISTENTIA, décrits dans `PARSIMONIA.md`.

## Réduction exacte du travail local

Les opérations d'addition de coordonnées et de fabrication des clés sont factorisées sans changer l'arrondi historique à 1e-8. Dans le régime orthogonal, une position entière effectivement réalisée et une direction unitaire axiale identifient la géométrie du déplacement, indépendamment du repère de transmission et de l'énergie. Une position admissible (coordonnées entières sûres, valeur absolue inférieure à 1e6) possède au plus cinq déplacements : ±X, ±Z, −Y. Le cache conserve le point d'arrivée, sa clé, et la clé d'arête non orientée. Le repère du descendant et sa contribution restent ceux de la règle de V.5.1. La clé de position ne peut pas faire coïncider deux positions entières distinctes dans ce domaine. Les entrées non axiales ou non entières suivent la voie générale, sans nouvelle approximation. Le cache est borné à 8192 positions, sans éviction ; les nouvelles positions hors budget suivent la voie générale. Les compteurs `transitionHits` et `transitionMisses` comptent les déplacements réutilisés et préparés dans ce cache, pas l'intégralité des divisions. Le cache est privé et reconstruit après import. Les modifications d'angle, d'énergie, de symétrie ou de plan ne peuvent pas rendre erronée une géométrie de déplacement axial déjà déterminée ; les repères angulaires restent invalidés par la signature de V.5.1. Les caches peuvent se remplir pendant une génération finalement refusée, mais aucun état scientifique ni agrégat historique n'est partiellement engagé.

L'audit `orbits(s)` recherche les classes présentes de positions, directions, repères et énergies Float64 effectivement égaux après transformation X/Z. Le signe de zéro est assimilé comme dans les exports JSON. Les points fixes peuvent satisfaire plusieurs transformations. Il s'agit de classes descriptives d'un instantané, **pas** d'une preuve d'équivariance de la loi complète. Le produit vectoriel est un pseudovecteur sous réflexion et les sommes Float64 et décisions de seuil dépendent de l'ordre. Une réduction complète par orbites spatiales modifierait potentiellement la dynamique ; elle n'est pas activée. Aucune approximation différentielle nouvelle n'est autorisée. Les classes locales de déplacement ci-dessus, elles, sont effectivement exploitées.

## Mesures et format compact

`profile(s)` intègre uniquement les nouvelles arêtes depuis le dernier appel, à partir de l'index d'insertion de PARSIMONIA. Chaque arête entière est attribuée à une bande de largeur unitaire selon la partie entière de la moyenne des Y de ses extrémités. Les bornes X/Z comprennent les extrémités de ces arêtes : ce n'est ni une section géométrique exacte ni une surface. Le résultat présente hauteur/maximum des dimensions latérales et profondeur/largeur. Le tableau des bandes est rematérialisé lors d'une révision ; les arêtes historiques ne sont pas parcourues. L'audit miroir et la mesure d'enveloppe sont demandés explicitement pour ne pas augmenter le coût de chaque génération. L'exploration cartographie au maximum 24 configurations à partir de l'origine, à durée commune, budget borné par configuration et paramètres égaux hors angle et symétrie. Les différences entre voisins comparables sont des indicateurs morphologiques, non des preuves de bifurcations physiques. Une configuration dont le front est épuisé est stable au sens de l'absence de propagation dans ce modèle, non un équilibre mécanique.

`packCompact` encode les triplets réalisés dans un dictionnaire et les arêtes/fronts en tableaux d'indices et de valeurs. Aucun arrondi supplémentaire. `unpackCompact` reconstruit les clés historiques, les objets, et l'ordre des Map ; les indices, doublons et valeurs finies sont contrôlés. L'export classique `origo-v5` reste disponible ; le format optionnel `origo-v5-compact-1` nécessite V.5.2. La compression concerne le fichier, pas l'état vivant. Le profil, les orbites et caches ne sont pas sérialisés.

## Registre

| ID | État |
|---|---|
| MIN-01 | Audit des classes miroir réalisé ; aucune certification globale de leur dynamique |
| MIN-02 | Mutualisation exacte des déplacements axiaux par classe locale ; quotient spatial complet ouvert |
| MIN-03 | Individualisation conservée pour chaque état, voie générale hors domaine ; rupture d'un quotient spatial non implémentée |
| MIN-04 | Invalidation locale héritée, mises à jour de profil différentielles ; intensification approximative certifiée ouverte |
| MIN-05 | Moins d'allocations répétées de coordonnées/clés ; cache borné ; heap augmenté en régime axial |
| MIN-06 | Stockage compact des coordonnées à l'export ; représentation vivante inchangée |
| MIN-07 | Reconstruction exacte des déplacements réutilisés et des triplets compressés ; reconstruction spatiale par orbites ouverte |
| MIN-08 | Compression JSON réversible qualifiée |
| MIN-09 | 67 contrôles hérités du protocole simulé ; WebGL2 non disponible dans Chromium, qualification GPU réelle ouverte |
| MIN-10 | 48 générations sans perte, 154151 arêtes + 103317 états actifs, comparaison exacte à V.5.1 ; 1150 générations avec stabilisation héritées ; pas d'essai de plusieurs heures |
| MIN-11 | Profil incrémental qualifié |
| MIN-12 | Variations entre voisins comparables ; détection de bifurcations et seuils critiques ouverte |
| MIN-13 | Grille angle × symétrie, export CSV et contrôle Chromium |
| MIN-14 | Recherche du front épuisé ; stabilité mécanique non modélisée |

## Qualification

Node 22.16.0 : `node test-engine.cjs`, `node test-angulus.cjs`, `node test-parsimonia.cjs`, `node test-render.cjs`, `node test-minimum.cjs`. 679 contrôles hérités + 520 nouveaux (1199 au total), incluant identités des états JSON par rapport à V.5.1, changements de paramètres, import compact, invalidité d'indices, refus de budget, profil comparé à reconstruction globale, classes miroir et reprise. Le test massif séparé `node experiments.cjs` ajoute une comparaison d'état complet (g48) et produit le CSV d'expérience. Au régime de référence, 32150 arêtes à la stabilisation, temps poursuivi jusqu'à g1150 (pas 1150 générations de croissance). Chromium headless : 12 générations, caméra, profil, audit miroir, téléchargement compact et reprise, analyse/coupe, grille 3×3, comparateur et exploration, sans exception JS. WebGL2 demandé avec SwiftShader mais non disponible ; Canvas par défaut. Aucun test GPU matériel ou Android.

### Benchmarks

`node --expose-gc benchmark-minimum.cjs` : trois exécutions alternées par scénario, médiane de propagation + observation + dimensions, hors rendu/analyses facultatives. Échauffement g10, paramètres identiques, comparaison des états JSON avant de retenir les mesures. Les variations de heap sont les différences locales de `heapUsed` après GC demandé, pas RSS ni pic mémoire. Voir `benchmark-minimum.jsonl`.

| g/angle/biais | V.5.1 ms | V.5.2 ms | gain | heap V.5.1 / V.5.2 (Mo décimaux) |
|---|---:|---:|---:|---:|
|35/90°/50%|346.34|272.25|1.27×|4.12 / 5.53|
|60/90°/50%|867.70|623.97|1.39×|6.53 / 9.10|
|60/120°/50.6%|1602.66|1493.58|1.07×|8.85 / 8.70|
|38/27.5°/44.4%|812.24|744.98|1.09×|25.90 / 25.92|

Les faibles gains sur angles obliques sont indicatifs (trois répétitions). À g60/90°, 699342 déplacements repris, 20532 préparés, cumulés. Le prototype initial de cache par état était plus rapide à 90° mais atteignait 17.94 Mo de heap net à g60 ; il a été remplacé par le cache par position, plus économe. Le fichier d'état g60 classique représente 2395097 octets ASCII JSON contre 1078710 pour le format compact (~55 % de réduction), hors enveloppe de sauvegarde. Aucun gain de FPS revendiqué. La qualification g48 sans perte (une seule comparaison, propagation seule) vérifie un bilan à 1.33e-15, avec 257468 arêtes + états actifs, budget 500000. Ne pas extrapoler à des milliards d'éléments. Le temps par pas dépend toujours du front actif et des interactions éventuelles futures ; mémoire et coût de l'affichage ne sont pas constants.

# ORIGO V.5.1 · PARSIMONIA

Base : ORIGO V.5 · ANGULUS, archive locale. Aucun changement de la loi de division, des fractions, des pertes, des seuils, du pas de temps, de l'ordre des sommes ou du format de sauvegarde (schema origo-v5). Aucun dépôt distant modifié. Les fichiers `reference/` sont exclusivement des oracles V.5 pour les tests et benchmarks, jamais chargés par le navigateur.

## Fondements du dépôt Le-Cartel consultés
- [CODEX VIII — PARSIMONIA GEOMETRICA](https://github.com/PsiGuardian/Le-Cartel/blob/main/CODEX-VIII-PARSIMONIA-GEOMETRICA.md), §4–7, 10 : équivalence, propagation locale des différences et contrôle d'erreur.
- [ANGULUS PRIMORDIALIS VI.5 — LOCALITAS](https://github.com/PsiGuardian/Le-Cartel/blob/main/recherches/ANGULUS-PRIMORDIALIS-VI-5-LOCALITAS.md) : contributions différentielles, index et invalidation locale.
- [ANGULUS PRIMORDIALIS VI.7 — PERSISTENTIA](https://github.com/PsiGuardian/Le-Cartel/blob/main/recherches/ANGULUS-PRIMORDIALIS-VI-7-PERSISTENTIA.md) : partage de résultats inchangés, deltas versionnés.

Application des principes, pas transplantation du solveur de polyèdres : les segments sont un autre domaine. Aucun calcul réduit par orbites de réflexion globales n'est revendiqué : une asymétrie ou un changement de paramètres peut invalider l'équivalence. Le cache des repères repose sur les directions effectivement réalisées, pas sur leur ressemblance visuelle. La quantification historique à 1e-8 reste identique ; aucune approximation supplémentaire n'est introduite dans la propagation. Les arrondis Float64 et la quantification de V.5 ne sont pas une preuve d'exactitude physique.

## Registre
| ID | Capacité | Statut |
|---|---|---|
| PAR-01 | Mutualisation des repères angulaires identiques, cache borné à 256 entrées et invalidation par angles effectifs / régime de dépliement | qualifié |
| PAR-02 | Clés de position et de repères réutilisées, calcul d'énergie dans le même ordre | qualifié |
| PAR-03 | Boîte englobante, longueur, rang et asymétries géométriques incrémentaux ; attentes miroir comptées par clé réfléchie | qualifié |
| PAR-04 | Observation énergétique du seul front, cache par génération et réutilisation à état stable | qualifié |
| PAR-05 | Index de rencontres construit à la demande puis prolongé ; reprise exacte d'un préfixe de paires, budget préservé | qualifié |
| PAR-06 | Voxelisation réutilisée sur géométrie et résolution inchangées ; reconstruction si le repère voxel évolue | qualifié |
| PAR-07 | Rendu Canvas : dimensions et maximum d'énergie mémorisés, styles réutilisés ; DOM différentiel, aucune animation permanente | qualifié Chromium |
| PAR-08 | WebGL2 optionnel, buffer historique et deltas d'arêtes, caméra uniforme, front séparé, capacité amortie | protocole simulé qualifié, rendu réel non qualifié |
| PAR-09 | Comparateur : ajout de panneaux, redessin commun seulement si l'échelle change | qualifié Chromium |
| PAR-10 | Régression et benchmark contre V.5 | qualifié localement |

## Contrats de cache
L'état scientifique reste l'unique autorité. Les Map/objets retournés par les états et les vues `records`, `delta`, et les grilles de `voxels` sont à traiter en lecture seule par les consommateurs. Les caches WeakMap ne sont ni exportés ni importés ; ils se reconstruisent à la première utilisation après reprise. `advance` prépare les contributions puis valide le budget avant de modifier la géométrie ou ses agrégats. Les clés d'arêtes et de front sont contrôlées à l'import. Un changement de réglage ne transforme pas les arêtes historiques ; il agit sur les futures divisions. Le plafond de ressources porte encore sur arêtes+front, pas sur les octets réels : les index persistants, styles et buffers ajoutent de la mémoire, leur coût maximal n'est pas mesuré. Les rencontres ne modifient toujours pas la simulation.

Une arête existante peut changer de poids historique (maximum de transmission), sans changer de géométrie. Les symétries géométriques sont donc invalidées uniquement par les insertions. Les entrées miroir en attente traitent même les cas où l'arrondi ne commute pas parfaitement avec la réflexion. L'analyse des rencontres reste exacte relativement aux prédicats et tolérances V.5 ; le plafond de paires demeure. Une demande de plafond inférieur au préfixe déjà calculé redémarre l'analyse. La voxelisation reste une approximation dépendante du repère et de la résolution : pas de mise à jour locale du flood-fill lorsque la géométrie ou la grille change. Le rendu Canvas conserve la projection Float64 et les modes V.5. Le GPU optionnel utilise Float32 pour la visualisation uniquement, avec une légère différence possible de rasterisation ; toute défaillance de contexte déclenche le retour Canvas. Une rotation n'entraîne aucun transfert de géométrie historique si la révision visuelle est identique. Un buffer qui croît ou une révision manquée impose une reconstruction de transfert. La géométrie reste intégralement dessinée lorsque la vue change ; aucun gain de débit GPU ou FPS mesuré.

## Reproduction
Ouvrir `index.html` avec les scripts voisins ou le HTML autonome. Node 22.16.0 :
```
node test-engine.cjs
node test-angulus.cjs
node test-parsimonia.cjs
node test-render.cjs
node benchmark.cjs
```
58 assertions historiques, 554 contrôles différentiels, 67 contrôles de transfert sur contexte WebGL simulé. Les cas incluent paramètres modifiés pendant la propagation, plans, angles non orthogonaux, reprises, refus atomique, états stables, exactitude des exports JSON vis-à-vis de V.5, symétries, dimensions, intersections et voxels. Les contrôles de transfert comparent les buffers incrémentaux à une reconstruction complète et vérifient l'absence de transfert lors d'une rotation sans changement de révision. Ils ne compilent pas les shaders.

Chromium headless : Canvas, 12 générations, caméra, front actif, analyse, coupe, comparaison, exploration, remise à zéro, démarrage/pause, aucune exception JS. WebGL2 non disponible dans ce Chromium ; le mode GPU reste expérimental et Canvas est sélectionné par défaut. Pas de test Android ni de mesure CPU/GPU/mémoire intégrée sur le matériel du joueur.

## Benchmark
Node 22.16.0, même moteur de référence V.5, mêmes paramètres (50/50, 1/3, perte 1,3 %, seuil 1e-5), mêmes résultats. Échauffement 10 générations, médiane de 3 exécutions alternées par configuration. Temps cumulés en ms, hors rendu, hors contacts et voxels sauf dernière ligne.

| Cas | V.5 | V.5.1 | Facteur |
|---|---:|---:|---:|
| 35 générations, 90°, propagation + observation + dimensions | 870.64 | 342.71 | 2.54 |
| 60 générations, 90°, propagation + observation + dimensions | 2584.92 | 867.74 | 2.98 |
| 16 générations, 60°, propagation + observation + dimensions | 168.02 | 78.50 | 2.14 |
| 35 générations, 90°, propagation seule | 480.17 | 280.63 | 1.71 |
| Analyse répétée de la même structure g12 (9 mesures, cache chaud) | 108.79 | 0.0323 | résultat mémorisé |

Le benchmark initial à 84 générations et cinq répétitions n'a pas terminé dans le délai de l'outil ; campagne raccourcie à 60 générations et trois répétitions, sans extrapolation. À g60 : 20 534 arêtes, 282 nouvelles, 2 097 poids historiques augmentés, 6 288 états parents traités, 6 288 repères réutilisés, zéro nouveau calcul de repère et zéro réaudit des arêtes historiques. Les chiffres sont des temps locaux et non une garantie de performance matérielle.

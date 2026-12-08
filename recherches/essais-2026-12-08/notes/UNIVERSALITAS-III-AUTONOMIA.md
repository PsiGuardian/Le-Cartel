# UNIVERSALITAS III · INTERIORA III — AUTONOMIA

Statut : incrément expérimental partiel, sur base GENERATIO locale. Ne modifie pas les lois de propagation et de circulation sous confinement. Aucun transfert vers les frameworks ni publication GitHub.

## AUT-01/02 — Réduction exacte du travail de rencontre

Les trajectoires identiques (coordonnées Float64 de départ, direction et durée identiques, sans arrondi supplémentaire) sont indexées par clé et résolues une seule fois par paire de classes. Les fronts issus d'un même point ne peuvent pas se rencontrer à t>0 selon le prédicat de mouvement rectiligne simultané de GENERATIO. Leurs classes sont exclues de la présélection. Les événements sont ensuite développés en paires originales et triés dans le même ordre avant redistribution. Les stocks, filiations et états individuels sont préservés. Ce n'est pas une réduction générale par orbites spatiales. Les comparaisons entre classes distinctes et la matérialisation des événements restent nécessaires.

## AUT-03/04/05 — Observateur géométrique autonome

Le module autonomia-organisations.js lit le graphe existant, sans ajouter de matière ou de stock. Il extrait les composantes, les cycles simples isolés en dimension 2 (aire algébrique absolue, sans certificat de simplicité géométrique), et les triangles non dégénérés dont les trois arêtes existent. Il forme des ensembles connexes de triangles et admet les candidats fermés si chaque arête a deux incidences, si les orientations sont compatibles, si les liens des sommets forment chacun un cycle connexe et si le volume orienté calculé est non nul. Il s'agit d'une fermeture combinatoire, pas d'une preuve d'absence d'auto-intersections, d'étanchéité physique ou de frontière matérielle. Les faces polygonales sans diagonales ne sont pas reconnues en 3D. Une clique n'est pas une face physique. Les calculs flottants utilisent les tolérances du modèle.

L'observation est explicite et bornée en travail ; aucun résultat partiel n'est certifié en cas de dépassement. La topologie est mémorisée par identité du graphe append-only et nombres de nœuds/liens ; les stocks sont relus à chaque observation. Ce cache n'est pas admissible pour un graphe modifié sur place hors du contrat append-only. Le coût d'une nouvelle analyse topologique reste global ; aucune analyse n'est exécutée par la boucle de propagation. L'affichage des triangles est limité à 10 000, celui des organisations à 40. Une analyse antérieure est signalée et masquée dans le rendu dès qu'une nouvelle génération est validée.

## AUT-06/07/08 — Diagnostics, pas nouveau solveur

L'observateur expose le stock des nœuds, les liens internes et externes, la présence d'un sommet source et le flux net sortant candidat selon la loi de diffusion existante. Les identifiants sont locaux au graphe et stables si l'ensemble des faces ou sommets considéré est inchangé ; la filiation après division/fusion n'est pas définie. Les ensembles peuvent se recouvrir ; leurs stocks ne sont pas additifs. L'indicateur isolated concerne le graphe et les sommets sources seulement, pas les fronts actifs, la matière, ni l'autonomie dynamique. Le maintien dynamique reste celui de GENERATIO ; aucun mécanisme de frontières actives ou de dissolution n'est ajouté.

## AUT-11 — Domaine libre

Le confinement peut être désactivé sans redémarrage : les futurs fronts ne sont plus tronqués par les limites du domaine initial. Le cadre initial reste un repère visuel. Les stocks déjà immobilisés ne sont pas réinjectés, et réactiver le confinement après une sortie n'est pas une opération de rapatriement ; recommencer pour comparer rigoureusement les régimes. Le budget de propagation est maintenu. La durée n'est pas limitée ; le rendu reste Canvas CPU, non qualifié GPU. Le laboratoire exporte un état d'observation, sans import.

## AUT-12 — Qualification

Node 22.16.0 : `node --test tests/codex-*.cjs` (sur ensemble des quatre fichiers ciblés) : 50/50, dont 41 hérités, 9 nouveaux. Comparaison exacte des événements ordonnés et des états scientifiques à chaque génération, sur angle, carré et cube jusqu'à g10, hors métadonnées de performance et clé de réglage. Tetraèdre combinatoire et cycle 2D synthétiques ; contrôle des flux, budget, cache et domaine libre. Chromium headless : 10 générations cube, analyse, répétition avec cache, activation du rendu candidat, retrait du confinement et invalidation ; aucune erreur JS. HTML chargé en mémoire.

Benchmark `node tests/benchmark-autonomia.cjs` : cube 8, paramètres par défaut, g10, un échauffement puis médiane de trois mesures, par moteur, non alternées, hors rendu et observateur. GENERATIO 1722,76 ms ; AUTONOMIA 1458,00 ms (1,18×). Tests au dernier pas 1 335 673 → 802 647 (-39,91 %). 2904 fronts, 2300 trajectoires distinctes. Même bilan -2,33e-15, 19107 traces, 11144 nœuds, 13320 liens, 2177 cycles et une composante. L'observateur effectue 66667 opérations topologiques, 0 triangle et 0 enveloppe dans cette expérience. Ces temps ne constituent pas une garantie de performance générale.

| ID | État |
|---|---|
| AUT-01/02 | Mutualisation exacte des trajectoires et présélection qualifiées ; orbites spatiales générales ouvertes |
| AUT-03 | Composantes et cycles qualifiés |
| AUT-04 | Triangles candidats et cycles 2D ; reconstruction polygonale ouverte |
| AUT-05 | Fermeture combinatoire candidate sur fixture ; aucune enveloppe dans cube g10 |
| AUT-06 | Diffusion héritée ; autonomie dynamique non démontrée |
| AUT-07 | Diagnostic de flux sur interfaces du graphe |
| AUT-08 | Identifiants géométriques locaux ; filiation dynamique ouverte |
| AUT-09 | Non implémenté |
| AUT-10 | Stride hérité ; couplage multiscalaire non implémenté |
| AUT-11 | Confinement désactivable pour les futures propagations |
| AUT-12 | Tests ciblés ; autonomie réelle ouverte |

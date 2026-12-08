# ANGULUS PRIMORDIALIS VI.7 — PERSISTENTIA

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [CONSOLIDATIO](ANGULUS-PRIMORDIALIS-VI-6-CONSOLIDATIO.md).
Extension du noyau INTERSECTIO : réutilisation des primitives
rationnelles, des fragments exposés, des incidences et de la
consolidation planaire existante. Aucune nouvelle autorité physique.

## PRI-46 — Filiation paramétrique

Distinguer sourceId (domaine et face locale), fragmentKey
(contour brut mondial orienté) et lineageId (identité temporelle
dans une lignée d'observations). Pour chaque provenance d'un
fragment, inverser exactement la base affine réalisée de son
domaine source puis conserver les deux paramètres tangentiels
de la face. Les normales duales sont obtenues par les produits
vectoriels et le déterminant des trois bases indépendantes.
L'inversion est rationnelle sur les coordonnées binaires
réalisées. Le contour convexe obtenu est orienté positivement
dans le plan paramétrique.

Relier deux fragments de révisions consécutives si au moins une
provenance source commune possède un recouvrement d'aire
paramétrique strictement positive. Le découpage réutilise
clipClosed et les prédicats homogènes d'INTERSECTIO ; un simple
contact ponctuel ou linéique ne suffit pas. Les candidats sont
indexés par source, non par distance mondiale.

Une relation réciproquement unique conserve lineageId.
Sans parent, un identifiant nouveau est créé (birth).
Un parent avec plusieurs descendants produit de nouveaux
identifiants (split). Plusieurs parents produisent une nouvelle
identité (merge), ou recombine si l'un des parents possède
également d'autres descendants. Les événements donnent les
identifiants des parents ; retired recense les anciennes identités
non prolongées. Les compteurs f0,f1,... ne sont pas réutilisés
dans une même lignée. Une modification de propriétaire due à
une coplanarité ne supprime pas automatiquement la filiation :
les provenances communes sont examinées.

Il s'agit d'une convention de suivi des partitions de faces
paramétriques, pas d'une preuve d'identité matérielle, d'un
transport de masse ou d'une correspondance cinématique continue.
Un changement de partition peut produire une division purement
représentationnelle. Une portion invisible puis réexposée sans
parent visible à la révision précédente reçoit une nouvelle
identité. Les événements doivent être archivés par le consommateur
si un historique complet est requis ; le cache ne conserve pas
toutes les révisions passées. Les identifiants sont locaux à une
lignée ; les branches divergentes nécessitent une identité de
lignée externe. Les identifiants de domaines et leurs paramètres
sources ne doivent pas être réattribués au cours de celle-ci.

## PRI-53 — Consolidation incrémentale

persistentBoundary(cache,previous=null,{rebuildPlanes=false}={})
consomme un cache exterior/updateExterior valide, dense ou non.
previous désigne l'état PERSISTENTIA de la révision immédiatement
précédente de la même lignée et du même ensemble ordonné de
domaines. Le code contrôle la révision et les identifiants ;
il ne peut authentifier la filiation des snapshots fournis.
Les caches et leurs résultats sont traités en lecture seule.

Les enregistrements et cartes paramétriques des propriétaires dont
les fragments et contours sont partagés restent partagés.
Les correspondances sont calculées entre les anciens et nouveaux
enregistrements des propriétaires invalidés par LOCALITAS.
Une partition de source conservée ne possède pas de recouvrement
d'intérieur avec les autres fragments exposés de cette source
dans l'une ou l'autre observation ; les fragments inchangés
peuvent donc être prolongés sans refaire leur découpage.

Le regroupement des régions utilise le même planarPatches que
CONSOLIDATIO, avec des groupes préparés lorsque disponibles.
Un groupe de plan est réutilisé si ses membres gardent leurs
références, leur ordre et les mêmes statuts manifold des arêtes.
Sinon, seules les régions de ce groupe sont reconstruites.
rebuildPlanes=true force la reconstruction des groupes pour
la comparaison expérimentale. Une actualisation sans modification
partage les index de régions et les enregistrements de la
précédente observation. La création des groupes et la recherche
des membres inchangés parcourent encore l'ensemble des fragments ;
les Map supérieures sont copiées. Le recalcul d'un groupe
peut concerner une grande région coplanaire. Aucune garantie
de complexité totale locale.

## PRI-53 — Triangles et provenance

triangulateRegion(region) réutilise les membres convexes
raccordés d'une région. Un membre triangulaire est conservé ;
un autre membre est triangulé en éventail autour d'un point
rationnel strictement intérieur, combinaison convexe positive
de ses sommets. Ainsi les sommets colinéaires du contour restent
présents sans produire de triangles nuls. Les triangles ont
l'orientation de leur membre et portent vertexKeys, sourceId,
fragmentKey, lineageId (ou null pour une région historique),
provenance. Les coordonnées restent des clés homogènes exactes.

Les intérieurs des membres sont disjoints et pavent la région.
Trianguler chaque membre couvre exactement cette partition
sans remplir les trous des contours. Les arêtes communes restent
conformes ; les arêtes internes de l'éventail s'annulent par
incidence opposée. Le volume orienté de la frontière triangulée
est celui du maillage polygonal. Cette méthode préserve les
partitions de provenance et les contours, mais ne minimise
pas le nombre de triangles ; elle ajoute un sommet intérieur
aux membres non triangulaires. Ce n'est pas une triangulation
générale des seuls contours d'un polygone arbitraire avec trous.
Elle suppose les membres convexes issus de la frontière auditée.

## PRI-50 — Deltas des régions

Le delta JSON contient baseRevision, revision, removed
(clés de plans supprimés), replacements (plan et ensemble
complet de régions de remplacement), events et retired.
À baseRevision=null, le consommateur efface l'état courant ;
sinon il vérifie la continuité de la révision et de la lignée,
supprime les plans indiqués puis remplace les groupes concernés.
Les coordonnées sont des chaînes décimales homogènes, sans
conversion flottante au transport. Les régions sont indexées
par plan orienté : une région qui change de plan est supprimée
et réémise. Les membres conservent leurs identités temporelles ;
une identité propre des régions à travers leurs divisions et
fusions n'est pas encore implémentée. Ce contrat ne fournit
ni transport, ni authentification, ni historique persistant.

## PRI-55 — Qualification

PRI-EXP-20, Node v22.16.0 :
node --test tests/codex-dimensio.cjs tests/codex-metrica.cjs tests/codex-compositio-local.cjs tests/codex-confluentia.cjs tests/codex-cohaerentia.cjs tests/codex-rotatio.cjs tests/codex-intersectio.cjs tests/codex-exteriora.cjs tests/codex-localitas.cjs tests/codex-consolidatio.cjs tests/codex-persistentia.cjs

68/68 tests réussis, six nouveaux :
- continuation des identités d'une face sous translation et
  déformation, partage des propriétaires non concernés et
  absence de travail régional sur une actualisation sans effet ;
- division et fusion d'une face partiellement recouverte,
  liens de parenté et retrait des identités ambiguës ;
- conservation de la filiation commune après séparation de deux
  domaines initialement coïncidents ;
- triangulation d'un anneau, trou conservé, aire haute 8,
  volume rationnel 8 et bilan orienté nul des arêtes ;
- grille compacte 4x4x4, volume initial exact 64, six plans,
  rejeu JSON des groupes après déplacement d'un coin et
  vérification du volume orienté des triangles ;
- douze compositions obliques triples, bilan exact des triangles
  comparé à l'inclusion-exclusion, conservation des provenances.

Les 62 tests précédents restent inchangés. Le noyau local de
départ a été vérifié contre l'empreinte Git de CONSOLIDATIO.
Pas de campagne historique intégrale du CODEX, test WebGL,
test de mémoire maximale ou intégration native des frameworks.

## PRI-EXP-21 — Benchmark de consolidation planaire

node tests/benchmark-persistentia.cjs

Grilles compactes de 3, 4, 5 cubes par axe, coin supérieur
déplacé de 0,25 selon x. Les caches de frontière avant/après
sont préparés avant chronométrage. Les deux méthodes calculent
la même filiation ; seule la reconstruction des groupes est
locale ou forcée complète. Comparaison exacte des régions,
événements et retraits avant mesure. Trois échauffements et
médiane de neuf mesures alternées, temps en ms.

| Domaines | Local ms | Complet ms | Propriétaires examinés | Comparaisons de filiation | Plans local/complet | Delta local (octets) | Delta complet (octets) |
|---:|---:|---:|---:|---:|---:|---:|---:|
|27|2.866211|3.131774|27|58|13/13|19508|19508|
|64|2.236319|2.719083|27|31|10/13|16621|27817|
|125|1.698142|2.525827|27|31|10/13|22879|40148|

Nombre de triangles dans ces états finaux : 258, 426, 642.
Ces valeurs ne sont pas des nombres de triangles minimaux.
Les octets comparent les messages JSON de régions avec les
mêmes filiations et une reconstruction forcée de tous les
groupes, pas un format réseau compressé. Le chronométrage
exclut la reconstruction de frontière, ROTATIO, triangulation,
rendu et transport. Les résultats montrent un gain local
variable ; pour 27 domaines aucun plan n'est évité.
Pas de mesure CPU intégrée de bout en bout, d'énergie ni
de mémoire maximale. Les budgets et la limite de 128
domaines pleins d'EXTERIORA restent applicables.

## PRI-55 — Contrat candidat pour MORPHOS

Audit ciblé du dépôt d'origine PsiGuardian/MORPHOS, commit
00afd7843044e88c183777bbc80056aa48d7e789 : plugin.js,
src/geometry/compiler.js, src/form/convex-cells.js,
src/anatomy/vestis-triangles.js et
adapters/hydros/geometry-port.js. compileShape fournit les
pièces, matrices, références matérielles et volumes analytiques
éventuels, mais son volume occupé global est explicitement
indéterminé lorsque recouvrements et composition ne sont pas
évalués. convex-cells.js fournit déjà analyse, découpage,
soustraction, remappage d'attaches et triangulation de cellules
convexes en Float64. VESTIS dispose de diagnostics SAT de
triangles, distincts des solveurs physiques. Ne pas dupliquer
ces capacités lors d'un transfert.

Contrat candidat v1 (spécification, non intégration publiée) :
- Admission : identifiant stable de composition, révision,
  unités métriques, domaines affines pleins à trois bases
  indépendantes, origines, identifiants de source stables.
  Reconnaître uniquement les parallélépipèdes vérifiés ;
  ne pas assimiler un maillage quelconque à sa boîte englobante.
- État géométrique : frontière rationnelle, bilans et incidences
  d'EXTERIORA/LOCALITAS ; régions et filiation dérivées par
  PERSISTENTIA. Les valeurs exactes représentent les coordonnées
  réalisées, pas les angles idéaux. Aucune matière inventée.
- Projection : triangles orientés, clés de sommets exactes,
  provenances de faces et identifiants temporels. La conversion
  en positions Float64/Float32 et indices de rendu doit être
  explicite, contrôler la finitude, les triangles devenus
  dégénérés et documenter la perte numérique.
- Transaction : état complet puis deltas versionnés par
  composition/lignée, validation de la révision, remplacement
  atomique des groupes. Refuser les révisions incompatibles ;
  aucune boucle de simulation ou mutation physique cachée.
- Matières : conserver les références du compilateur par source ;
  en cas de provenances multiples ne pas choisir arbitrairement
  une matière unique ni inférer masse, frottement ou rigidité.
- Autorités : développer et qualifier le noyau générique dans
  MORPHOS avant une distribution sélective. HYDROS reste
  responsable des contacts physiques, forces et bilans
  matériels. COUPLING gère la synchronisation interframework ;
  ARKHÉ Origins exploite des projections et commandes, pas un
  second solveur. Aucune dépendance du noyau à Three.js ou DOM.

Critères préalables au transfert : examen des primitives
convexes existantes, décision de factorisation entre les deux
approches numériques, tests sur pièces MORPHOS réelles et
interfaces non-manifold, vérification des pertes de projection,
budgets de ressources et benchmarks de bout en bout. Exposer
une capacité générique identifiée dans plugin.js seulement
après qualification upstream, puis épingler le commit retenu
dans le vendor sélectif. Aucun dépôt de framework n'a été
modifié lors de ce développement.

## Registre

| ID | État |
|---|---|
| PRI-46 | Filiation des fragments, continuation unique, divisions et fusions qualifiées sur cas ciblés ; histoire des invisibilités et identité propre des régions ouvertes |
| PRI-53 | Consolidation incrémentale par plan, triangulation des membres avec préservation des trous/provenances ; simplification des triangles ouverte |
| PRI-50 | Deltas de groupes, partage des groupes inchangés ; copies et parcours globaux résiduels |
| PRI-55 | 68 tests, grilles compactes jusqu'à 125 domaines, microbenchmark et contrat candidat MORPHOS ; intégration et qualification générale ouvertes |

Suite publiée : [COHAERENTIA VIII — TRANSMISSIO](ANGULUS-PRIMORDIALIS-VI-8-TRANSMISSIO.md). Qualifier
l'identité des régions et la mémoire des réapparitions, réduire
les parcours et copies par des index persistants de plans,
exposer un récepteur transactionnel versionné et tester la
projection métrique sur des pièces MORPHOS réellement admises.
Ne pas sacrifier l'exactitude de la frontière ni la provenance
au profit d'une simplification prématurée.

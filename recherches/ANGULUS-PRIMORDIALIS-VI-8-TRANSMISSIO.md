# ANGULUS PRIMORDIALIS VI.8 — TRANSMISSIO

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [PERSISTENTIA](ANGULUS-PRIMORDIALIS-VI-7-PERSISTENTIA.md).
Extension du noyau INTERSECTIO, sans nouveau solveur ni autorité
physique. Qualification expérimentale de la transmission
géométrique, de ses identités et de sa projection métrique.

## PRI-46 — Filiation des régions et mémoire des fragments

transmissio(cache,previous=null,{stream,memoryRevisions=8})
consomme les observations exterior/updateExterior d'une même
lignée. stream est un identifiant externe de composition/lignée
non vide, limité à 128 caractères. Il doit rester stable.
previous est l'état TRANSMISSIO précédent, non un snapshot
arbitraire. Les révisions doivent être consécutives et les
identifiants de domaines stables, selon PERSISTENTIA.

Chaque région possède regionId (r0,r1,...). Une région précédente
est parente d'une région nouvelle si au moins un membre nouveau
porte l'identité d'un membre ancien, ou si un événement de
filiation relie leurs fragments. La relation est évaluée sur
toutes les régions précédentes et nouvelles. Une correspondance
réciproquement unique conserve regionId, y compris si le plan
change. Les divisions, fusions, recombinaisons et naissances
produisent de nouvelles identités et des listes de parents.
retiredRegions recense les identités régionales non prolongées.
Une région identique en plan, références de membres et contours
est partagée par référence, sans événement supplémentaire.
Une transaction sans changement de fragments ne refait pas
le calcul régional. Les régions disparues ne disposent pas
encore de leur propre mémoire dormante.

persistentBoundary accepte désormais memoryRevisions (0..128,
0 par défaut pour préserver son comportement historique).
TRANSMISSIO active par défaut une fenêtre de huit révisions.
Un fragment visible devenu sans descendant est stocké avec
ses cartes paramétriques et sa révision de disparition.
La mémoire est limitée à 4096 fragments ; les plus anciens
sont écartés au-delà de cette limite. Une entrée expire si
la différence des révisions dépasse la fenêtre, y compris
après une actualisation sans modification géométrique.
Les candidats mémorisés sont indexés par provenance source.
Un nouveau fragment ne reprend une identité dormante que s'il
n'a aucun parent visible et si le recouvrement paramétrique
strictement positif établit une relation unique dans les deux
sens avec une entrée dormante. Il émet alors resume avec son
propre identifiant précédent dans parents. Toute entrée dormante
rencontrant un successeur visible est retirée, même si la
correspondance est ambiguë. Un fragment divisé ou fusionné
avec des descendants n'est pas conservé comme dormant.

Cette règle conserve une mémoire de représentation, pas une
identité matérielle ni une trajectoire entre les observations.
retired désigne le retrait de l'ensemble visible ; une identité
dormante peut ensuite redevenir visible. Les événements resume
relient des observations distinctes du même identifiant et ne
doivent pas être interprétés comme une boucle causale.
Aucun historique intégral ni stockage permanent n'est fourni.

## PRI-50 — Index des plans et copies résiduelles

Les groupes de PERSISTENTIA sont maintenus à partir des anciens
et nouveaux enregistrements des propriétaires invalidés.
Seuls les groupes dont les membres changent sont reconstruits
pour leur indexation ; les autres listes restent partagées.
L'ordre déterministe historique est préservé en triant les
groupes selon leur premier membre et les membres selon l'ordre
des propriétaires et de leurs enregistrements.
La vérification des statuts manifold des arêtes demeure
nécessaire même pour des groupes de membres inchangés.

Le code conserve des parcours globaux pour détecter les
changements, contrôler les groupes, établir la filiation
régionale et valider l'unicité des identifiants côté récepteur.
Les Map supérieures sont encore copiées superficiellement.
Les régions coplanaires très étendues peuvent nécessiter
une reconstruction large. Aucune affirmation de complexité
totale strictement locale.

## PRI-50 — Récepteur transactionnel versionné

Le message TRANSMISSIO est un objet JSON schema=1, contenant
stream, baseRevision, revision, removed, replacements, events,
retired, regionEvents et retiredRegions. Les groupes sont
identifiés par le plan orienté canonique ; les remplacements
portent leurs régions et leurs membres avec provenance et
identités. Les régions demeurent identifiables indépendamment
de leur clé de plan. baseRevision=null initialise un état.

receiveRegions(previous,json,{reset=false}) est une fonction
pure de réception, sans transport réseau. Elle lit un texte
JSON, vérifie le schéma, la lignée, les révisions consécutives,
les suppressions et remplacements sans conflit. Une remise à
zéro d'un récepteur déjà initialisé nécessite reset=true.
Le code prépare une nouvelle Map sans modifier l'ancienne.
Les échecs de validation ne publient aucun nouvel état.

Les clés homogènes doivent être canoniques, avec dénominateur
positif pour les sommets et normale non nulle pour les plans.
Les membres convexes doivent être coplanaires, non dégénérés
et correctement orientés. Le bilan signé des arêtes de leurs
contours doit coïncider avec celui des contours régionaux.
Les identités actives des régions et fragments sont uniques ;
les références de provenance incluent la face source.
Les événements sont contrôlés quant à leurs types, identifiants
et appartenance active, non authentifiés ni comparés à une
histoire matérielle externe. Les aires approchées doivent être
finies et positives ; elles ne sont pas recalculées. La
validation ne certifie pas l'absence de recouvrements entre
membres ou régions arbitrairement forgés, ni la véracité de
leurs provenances, ni la fermeture globale du volume.
Les caches sont à traiter en lecture seule.

Budgets explicites : 8 millions de caractères JSON, 8192
groupes modifiés, 65536 régions et fragments actifs, clés
de quatre entiers d'au plus 4096 caractères chacun, 100000
occurrences de sommets par région, 1024 sommets par membre
convexe. Les contours régionaux sont limités à 16384 sommets
par boucle. Les budgets ne sont pas une garantie de temps
maximal ni une protection complète contre les entrées hostiles.
Ils peuvent refuser un producteur géométriquement valide.
Transport, authentification, stockage, reprise après perte,
gestion de concurrence et échange de snapshots complets restent
des responsabilités d'intégration. Aucun service réseau.

## PRI-53 — Simplification contrôlée

triangulateRegion(region,{simplify:true}) essaie pour chaque
membre convexe un éventail ancré sur son premier sommet.
Si tous ses triangles sont non dégénérés, un polygone à n
sommets est couvert par n-2 triangles, sans sommet intérieur
ajouté. Sinon, l'éventail rationnel intérieur de PERSISTENTIA
est conservé. Un membre déjà triangulaire reste inchangé.
Le mode historique demeure disponible et par défaut.
La vérification de non-dégénérescence est exacte.

Aucune arête de contour n'est supprimée ; les membres
conservent leurs provenances et leurs identités. La
triangulation respecte leurs partitions et les cavités.
La conservation de la chaîne de frontière conserve le
volume orienté rationnel. Ce n'est pas une triangulation
minimale de la région entière, ni une réduction de la
topologie matérielle. Les cas non convexes arbitraires
ne relèvent pas de ce contrat.

## PRI-54 — Projection rationnelle vers Float32

projectTriangles(triangles,{origin=[0,0,0],maxError})
prend des triangles rationnels canoniques issus du noyau
ou du récepteur validé. maxError est obligatoire, fini,
non négatif, dans l'unité de coordonnées. origin est une
translation de référence Float64 finie. La soustraction
de l'origine est effectuée exactement sur les rationnels.

Chaque coordonnée est convertie directement vers binary32 :
pour q=n/d, déterminer e=floor(log2(abs(q))) par tailles
binaires et comparaison entière. L'espacement est
2^max(-149,e-23). Arrondir le quotient sur cet espacement
au plus proche, avec égalité vers l'entier pair ; rejeter
les débordements. L'entier résultant et son espacement sont
exactement représentables dans Float64 avant Math.fround.
Ainsi il n'y a pas de double arrondi par une approximation
Float64 préalable du rationnel. Les sous-normaux sont admis.

Le résidu absolu de chaque coordonnée est comparé exactement
au budget dyadique. Des sommets rationnels distincts ne
peuvent devenir le même triplet Float32 dans la projection.
Pour chaque triangle, le produit scalaire entre normale
orientée rationnelle avant et après conversion doit être
strictement positif. Les triangles dégénérés, inversés ou
orthogonalisés sont refusés. Un budget de 100000 triangles
borne la requête. Le résultat contient Float32Array positions,
Uint32Array indices, origin, vertexKeys, triangleProvenance
et maxCoordinateError sous forme rationnelle exacte.

La borne est une erreur par coordonnée dans le repère local,
pas une garantie sur la distance de Hausdorff globale,
la topologie après conversion, les intersections entre
triangles, le volume projeté ou l'addition de l'origine
par un GPU. Les clés d'origine et provenances demeurent
disponibles. L'appelant doit choisir une origine cohérente
pour toute la composition ; aucun rendu WebGL ou physique
n'est effectué ici.

## PRI-EXP-22 — Qualification des recherches

Node v22.16.0, douze fichiers de recherche de DIMENSIO
à TRANSMISSIO (hors tests historiques du CODEX) :
node --test tests/codex-dimensio.cjs tests/codex-metrica.cjs tests/codex-compositio-local.cjs tests/codex-confluentia.cjs tests/codex-cohaerentia.cjs tests/codex-rotatio.cjs tests/codex-intersectio.cjs tests/codex-exteriora.cjs tests/codex-localitas.cjs tests/codex-consolidatio.cjs tests/codex-persistentia.cjs tests/codex-transmissio.cjs

74/74 tests réussis, dont six nouveaux :
- régions déplacées, divisées et fusionnées ; absence d'événements
  régionaux redondants pour les régions inchangées ;
- réapparition unique, expiration de la mémoire, refus de
  restauration ambiguë lors d'une division ;
- rejeu transactionnel, refus des révisions et lignées
  incorrectes, des remises à zéro non demandées, des altérations
  de contours, de provenances et d'identités ;
- anneau triangulé avec conservation des cavités, provenances,
  bilan orienté nul et volume rationnel 8 ;
- arrondi Float32 aux égalités, budget nul, sous-normal 2^-149,
  débordement, collision de sommets et triangle dégénéré ;
  translation de référence à 2^60 préservant un triangle unitaire ;
- grille compacte de 64 domaines, réception des groupes
  et volume orienté exact de la triangulation simplifiée.

Les 68 tests antérieurs sont inchangés et leurs fichiers
locaux ont été contrôlés par empreinte Git. Le premier test
de filiation régionale révélait quatre événements superflus
sur des régions disjointes dans des plans reconstruits :
correction de la réutilisation de leurs références.
Le premier transfert Git du noyau a altéré une expression
régulière par expansion de chaîne de remplacement ; le blob
non conforme a été rejeté avant publication et remplacé
par un blob dont l'empreinte est celle du code exécuté.

## PRI-EXP-23 — Expérience native MORPHOS

Source épinglée : PsiGuardian/MORPHOS
00afd7843044e88c183777bbc80056aa48d7e789.
L'accès réseau brut depuis le conteneur n'était pas disponible ;
les cinq modules réellement nécessaires ont été récupérés
via GitHub et leurs SHA Git vérifiés avant exécution :
src/core/math.js, src/core/validation.js,
src/geometry/primitives.js, src/geometry/compiler.js,
src/materials/registry.js.

Reproduction avec le dépôt MORPHOS épinglé :
MORPHOS_ROOT=/chemin/vers/MORPHOS node --test tests/morphos-transmissio-native.cjs
Le test vérifie lui-même les cinq empreintes. Il est ignoré
si MORPHOS_ROOT n'est pas fourni.

1/1 test natif réussi. Le compilateur compile réellement
deux boîtes 2x2x2 (24 triangles sources) sous un groupe,
avec deux références matérielles distinctes et une rotation
de 180° de la seconde pièce. Les coins des domaines affines
sont confrontés aux positions réalisées du compilateur.
Le compilateur déclare occupiedM3=null ; la somme de volumes
des pièces vaut 16 m3. INTERSECTIO calcule un volume d'union
exact de 12 m3 pour un décalage d'un mètre, puis 16 m3
pour un contact de face à deux mètres. Le premier état
produit 28 triangles exposés simplifiés, avec une erreur
de projection par coordonnée exactement nulle dans ce cas.
Les références stone@1 et fiber@1 restent distinctes.
Le delta reçu concorde avec le nouvel état régional.
Une ellipsoïde compilée est refusée par l'admission de test.

L'adaptateur d'admission est volontairement une expérience
dans le test, non un importateur générique ou une capacité
publiée de MORPHOS. Il couvre des boîtes à coordonnées
dyadiques exactes et ne certifie pas toutes les matrices
arbitraires ni les maillages importés. Les cinq fichiers
MORPHOS ne sont pas copiés dans Le-Cartel. Aucun changement
dans le dépôt upstream, plugin.js ou les vendors.

## PRI-EXP-24 — Benchmark intégré

node --expose-gc tests/benchmark-transmissio.cjs

Grilles compactes de 3,4,5 cubes unitaires par axe.
Déplacement d'un coin de 0,25 selon x ; précision dyadique
pré-admise au moyen d'un état préparatoire décalé de 0,75.
Caches initiaux et récepteur préparés avant chronométrage.
Comparer actualisation de frontière et reconstruction
complète de la frontière, chacune suivie de la filiation,
du delta JSON, de sa réception, de la triangulation
simplifiée complète et de la projection Float32 avec un
budget par coordonnée de 1e-6. Les deux méthodes utilisent
la même lignée initiale et la même révision nouvelle.
Régions, maillage projeté et volume rationnel sont comparés
exactement avant mesure. Deux échauffements et médiane de
sept mesures alternées ; temps en ms.

| Domaines | Local ms | Complet ms | Groupes local/complet | Delta local (octets) | Message complet des groupes (octets) | Triangles historiques/simplifiés |
|---:|---:|---:|---:|---:|---:|---:|
|27|11.157728|16.304414|13/13|20356|20356|258/130|
|64|10.118882|24.508448|10/13|17280|32026|426/214|
|125|10.542128|36.941638|10/13|23538|47065|642/322|

| Domaines | Heap supplémentaire retenu local (octets) | Heap supplémentaire retenu complet (octets) |
|---:|---:|---:|
|27|424372|471960|
|64|333108|795179|
|125|408837|1250735|

La mémoire est une estimation par état supplémentaire :
huit résultats indépendants conservés simultanément par
référence globale, GC explicite avant et après, médiane
de trois mesures. Elle comprend la part JavaScript retenue
du producteur et du récepteur, hors état initial partagé ;
elle ne mesure pas les pics, le stockage externe des
TypedArrays, le RSS, la mémoire native ou GPU.
Les octets sont ceux des messages JSON non compressés.
Les messages de référence sont les remplacements de tous
les groupes issus du recalcul complet, avec leurs événements,
pas un autre protocole de snapshot.
Sur 125 domaines, gain observé d'environ 3,50 en durée
et réduction de 49,99% des octets transmis. Les deux
méthodes projettent tous les triangles, non seulement
les groupes modifiés. Le benchmark exclut ROTATIO,
transport réel, rendu, énergie et simulation physique.
Les compositions restent limitées à 128 domaines pleins,
avec les budgets d'EXTERIORA. Pas de généralisation à
toutes les géométries denses.

## PRI-55 — Préparation du transfert

Le contrat candidat MORPHOS de PERSISTENTIA reste la base.
Le test natif précise désormais une première admission
réelle des boîtes du compilateur. Avant transfert, extraire
les primitives rationnelles génériques dans MORPHOS, rechercher
et factoriser les capacités communes avec convex-cells.js,
définir l'admission des transformations avec garanties
d'erreur et contrôler les maillages réels. Ne pas dupliquer
les opérations Float64 existantes lorsqu'elles suffisent.
Définir un contrat de projection par régions et de ressources
et qualifier les cas d'échec. Le noyau géométrique ne doit
dépendre ni de Three.js ni du DOM ; les contacts physiques
restent sous l'autorité HYDROS, la synchronisation sous
COUPLING. Publication upstream et intégration sélective
seulement après qualification native.

## Registre

| ID | État |
|---|---|
| PRI-46 | Filiation des régions et mémoire bornée des fragments implémentées sur cas ciblés ; histoire intégrale ouverte |
| PRI-50 | Indexation des groupes actualisés et récepteur versionné qualifiés ; parcours/copies et projection globale subsistent |
| PRI-53 | Simplification des éventails avec provenance et trous qualifiée ; triangulation minimale régionale ouverte |
| PRI-54 | Conversion directe binary32 et contrôle exact d'erreur qualifiés sur cas ciblés ; certification globale ouverte |
| PRI-55 | 74 tests de recherche, un test natif MORPHOS et benchmark intégré de 125 domaines ; transfert non effectué |

Le synopsis, ELECTRA et les quatre frameworks restent inchangés.
Aucune campagne historique intégrale du CODEX ni qualification
WebGL réelle n'a été exécutée.

Suite proposée : COHAERENTIA IX — ADMISSIO. Qualifier l'admission
générique des formes affines de MORPHOS, leurs matrices et
leurs pertes numériques ; examiner les capacités convexes
existantes, extraire le noyau rationnel commun et construire
une capacité upstream candidate. Établir la projection
différentielle par régions et son budget mémoire, avant
publication et distribution sélective vers ARKHÉ Origins.

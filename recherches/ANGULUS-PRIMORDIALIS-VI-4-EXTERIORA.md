# ANGULUS PRIMORDIALIS VI.4 — EXTERIORA

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [INTERSECTIO](ANGULUS-PRIMORDIALIS-VI-3-INTERSECTIO.md).
Recherche géométrique autonome, sans loi physique. Extension du noyau
intersectio.js et factorisation du BVH de cohaerentia.js ; pas de
second solveur d'intersection. Le synopsis et ELECTRA restent séparés.

## PRI-53 — Fragments exposés et coplanarités

Pour un ensemble fini de parallélépipèdes pleins, chaque face de chaque
solide est découpée par les plans de ses voisins dont les AABB se
rencontrent. Toutes les primitives rationnelles, les plans orientés,
le décodage dyadique et les enveloppes planes sont ceux d'INTERSECTIO.
Un polygone convexe est scindé seulement si ses sommets ont des signes
strictement opposés par rapport au plan de coupe. Les deux parties
conservent leurs orientations. Pour un point homogène (N,D), D>0,
le signe d'un plan (n,h) est celui de s=n·N-hD. Pour deux extrémités
A et B de signes strictement opposés, le point de coupe est donné
par (s_A N_B-s_B N_A, s_A D_B-s_B D_A), réduit et de signe normalisé.
Aucune tolérance ni arrondi de classification n'est utilisé.

Après toutes les coupes, chaque fragment de dimension 2 possède un
intérieur relatif sur lequel les signes des plans sont constants.
Le point de contrôle est une combinaison convexe strictement positive
des sommets, de poids proportionnels à leurs dénominateurs homogènes :
q=(sum N)/(sum D). Si un solide voisin contient strictement q, le
fragment n'est pas exposé. Si q est sur sa frontière, les plans actifs
sur ce fragment sont coplanaires avec lui (la partition préalable
l'assure). Une normale opposée correspond à une interface interne
entre deux solides situés de part et d'autre ; le fragment est retiré.
Une normale concordante donne une surface extérieure en double :
conserver le propriétaire de plus petit identifiant lexicographique,
sauf si un autre solide la rend interne. Les faces hors de tous
les voisins sont conservées.

Justification en arithmétique réelle : la frontière de l'union des
solides fermés pleins est contenue dans la réunion de leurs frontières.
Dans l'intérieur relatif d'une cellule plane de l'arrangement, le
voisinage infinitésimal de part et d'autre du plan détermine
l'exposition. Un seul côté occupé correspond à une face de frontière ;
deux côtés occupés correspondent à une face interne. Les cellules
de dimension inférieure sont obtenues par fermeture des fragments.
Le choix de propriétaire n'altère pas la géométrie. Ce raisonnement
concerne des parallélépipèdes convexes non dégénérés, pas des surfaces
isolées ou des solides arbitraires.

exterior(snapshot, ids) admet 1..32 domaines non repliés à base
indépendante. Sans ids, tous les domaines du snapshot sont utilisés.
Les sommets sont des rationnels canoniques dans le repère mondial,
indépendants de l'exposant dyadique choisi pour chaque calcul.
Les fragments contiennent owner (identifiant du domaine),
face (indice local du plan) et sommets homogènes. Un fragment
coplanaire partagé a un seul propriétaire de sortie : pas de liste
exhaustive de tous les constituants qui le couvrent. Les identités
et états des domaines d'origine restent intacts.

## PRI-54 — Raccordement et audit de frontière

Les sommets égaux exactement sont identifiés dans le maillage
géométrique dérivé (pas dans la topologie matérielle d'origine).
Toutes les arêtes polygonales sont subdivisées aux sommets
colinéaires situés strictement entre leurs extrémités, par prédicats
rationnels. Cela traite les jonctions en T créées par le découpage.
Le résultat contient vertices (triplets rationnels mondiaux) et
faces ({owner,face,indices}), polygones orientés, pas un GLB ni un
maillage triangulé optimisé. Les indices du maillage dérivé ne
constituent pas des identifiants persistants entre deux observations.

Chaque arête non orientée doit avoir un bilan nul d'incidences
orientées ; le code refuse un bilan non nul. Il dénombre séparément
les arêtes dont le nombre d'incidences n'est pas deux (nonManifold)
et les sommets dont le lien combinatoire n'est pas un cycle
connexe (nonManifoldVertices). Une union fermée peut avoir une
jonction non-manifold : par exemple deux cubes touchant une arête
ou seulement un sommet. Ces configurations ne sont pas réparées
ni présentées comme des variétés. Le nombre d'Euler V-E+F est
fourni à titre descriptif, sans inférence automatique sur le genre.
Ces audits ne sont pas une certification générale de toutes les
propriétés d'un maillage importé.

Le volume d'union est la somme orientée des tétraèdres construits
à partir des faces exposées ; il est rationnel exact relativement
aux coordonnées binaires réalisées. Les surfaces sont calculées
par normes de produits vectoriels et restent des approximations
Float64. La frontière est celle du solide occupé, incluant les
parois de cavités fermées, pas seulement la surface accessible
depuis l'air extérieur. La conservation des volumes d'union
n'est pas une conservation de masse, de travail ou d'énergie.

## PRI-52 — Contacts de surfaces repliées

foldedContact(snapshot,a,b) admet un premier domaine déclaré
replié dont la réalisation est exactement de rang 2 (les deux
premières bases doivent être indépendantes). L'enveloppe convexe
plane des huit coins réalisés est découpée par les six demi-espaces
d'un solide plein, ou par les demi-espaces d'un autre polygone
replié de rang 2 : deux contraintes de son plan et une par arête.
Les intersections vides, ponctuelles, linéiques et surfaciques
sont distinguées exactement par les prédicats rationnels.
Les sommets sont rapportés au repère translaté indiqué par origin,
comme pour INTERSECTIO.intersection ; l'aire est approchée.
Une base déclarée repliée mais numériquement de rang 3 est
signalée uncertain-folded-basis, sans inventer une épaisseur ou
projeter arbitrairement la géométrie. Les rangs inférieurs à 2
ne sont pas admis. Une union volumique avec surfaces isolées
n'est pas encore implémentée dans exterior.

## PRI-51 — BVH conservateur exact

COHAERENTIA expose désormais buildBoundsIndex(bounds) et
queryBounds(index,box). Une même construction médiane et un
même parcours gèrent des AABB Number ou BigInt, sans mélange
de types dans un arbre. Les anciens buildIndex et query utilisent
cette infrastructure pour les AABB Float64 ; refit existant conservé.
Les nouveaux appels ne certifient pas les anciennes bornes
Float64. INTERSECTIO utilise les sommes exactes des composantes
des bases et des origines dans un repère entier dyadique commun.
Pour chaque axe, min/max s'obtiennent en ajoutant respectivement
les composantes négatives/positives. Les comparaisons inclusives
conservent aussi les contacts de frontière. Ainsi les voisins
nécessaires au découpage ne sont pas exclus par une perte de
précision des additions Float64. Le BVH est reconstruit à chaque
observation ; son refit exact persistant reste ouvert.
Un arbre exact utilise des boîtes dans un même repère entier
et une même échelle ; le type BigInt seul ne garantit pas
cette cohérence si un appelant mélange des repères.

## PRI-50 — Cache des fragments par propriétaire

updateExterior(cache,next) utilise CONFLUENTIA.changed pour
détecter les descripteurs et origines modifiés, à ensemble
d'identifiants fixe. Les fragments sont invalidés pour les
domaines modifiés et leurs anciens et nouveaux voisins AABB,
afin de traiter les surfaces nouvellement exposées et masquées.
Les autres listes de fragments sont réutilisées par référence.
Les états, Map et résultats sont traités en lecture seule.
La présélection, le raccordement des arêtes et les audits globaux
sont encore reconstruits ; il ne s'agit pas d'une actualisation
locale du maillage complet. Un rejet ne modifie pas le cache initial.
Limites explicites : 4096 fragments par face et budget de
5 000 000 pour (nombre d'arêtes avant raccordement)*(nombre de
sommets). Ces budgets peuvent refuser un cas valide complexe.
La complexité du découpage dépend du nombre de plans et de
fragments, celle du raccordement est au pire O(EV) tests exacts,
hors coût de BigInt et tris. Pas de garantie temps réel.

## PRI-EXP-14 — Qualification

Node v22.16.0 :
node --test tests/codex-dimensio.cjs tests/codex-metrica.cjs tests/codex-compositio-local.cjs tests/codex-confluentia.cjs tests/codex-cohaerentia.cjs tests/codex-rotatio.cjs tests/codex-intersectio.cjs tests/codex-exteriora.cjs

47/47 tests réussis, dont neuf nouveaux :
- coïncidence, inclusion, recouvrements, contacts et séparation ;
- raccordement partiel de faces, arête non-manifold ;
- domaines obliques, réfléchis et tournés à 45°, comparaison avec
  l'aire de pair et le volume exact d'INTERSECTIO ;
- 27 unions triples orthogonales et union quadruple ;
- recouvrement de 2^-52 et translation de 2^40 ;
- mise à jour des fragments vs reconstruction complète,
  anciens et nouveaux voisins, conservation de l'ancien cache ;
- contacts de polygones repliés, y compris non coplanaires,
  rang réalisé discordant signalé ;
- BVH entier exact, contact ponctuel non-manifold, deux cubes
  unitaires coïncidents à x=2^60 ;
- 36 unions triples cisaillées, et six domaines formant une
  cavité unitaire dans un cube 3x3x3 : volume=26, aire=60,
  Euler=4, aucune arête ni sommet non-manifold.
Les 63 cas triples sont comparés exactement à l'inclusion-exclusion
existante. Les deux méthodes partagent des primitives rationnelles,
mais reconstruisent les mesures par des méthodes distinctes.
Pas de campagne intégrale du CODEX historique ni de test visuel,
de transfert aux frameworks ou d'intégration GLB.

## PRI-EXP-15 — Benchmark de frontière

node tests/benchmark-exteriora.cjs

Chaînes unitaires de 8,16,32 domaines, dernière ouverture
90 -> -45 degrés. Snapshots ROTATIO et cache initial préparés
avant chronométrage. Deux échauffements, médiane de sept mesures
alternées. Maillages complets comparés par deepEqual avant mesure.

| Domaines | Local ms | Complet ms | Propriétaires recalculés | Candidats AABB |
|---:|---:|---:|---:|---:|
|8|4.643437|5.915738|2/8|7|
|16|4.356933|6.044418|2/16|15|
|32|9.990194|15.297922|2/32|31|

Pour 32 domaines : 138 sommets, 274 arêtes, 138 faces, Euler=2,
aucun défaut d'incidence ni lien non-manifold. 93.75% des
reconstructions de fragments propriétaires évitées, mais
accélération totale d'environ 1.53 seulement, car le BVH et le
raccordement global restent à effectuer. Cas local favorable,
temps variables selon le nombre de fragments et la topologie.
Aucun gain énergétique mesuré. Aucune extrapolation à un monde
complexe ni comparaison à un moteur industriel de CSG.

## Registre

| ID | État |
|---|---|
| PRI-53 | Découpage, exposition, coplanarités et maillage polygonal d'union implémentés pour les solides pleins bornés |
| PRI-52 | Contacts de surfaces exactement de rang 2 qualifiés sur cas ciblés ; rang discordant et autres dégénérescences ouverts |
| PRI-51 | BVH exact intégré à la présélection ; refit exact ouvert |
| PRI-50 | Cache de fragments local qualifié ; raccordement et audits globaux |
| PRI-54 | Volume rationnel, aire approchée et audits topologiques qualifiés sur cas ciblés |
| PRI-55 | 47 tests cumulés et microbenchmark ; qualification générale ouverte |

Suite publiée : [COHAERENTIA V — LOCALITAS](ANGULUS-PRIMORDIALIS-VI-5-LOCALITAS.md). Construire un index
des incidences et des arêtes persistantes, limiter le raccordement
et les audits aux régions invalidées, refitter les bornes exactes
avec une échelle commune stable, conserver la provenance multiple
et les identités de frontière. Traiter les surfaces isolées en
contrat distinct et qualifier les grandes compositions sans
sacrifier l'exactitude des prédicats.

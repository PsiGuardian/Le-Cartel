# UNIVERSALITAS III · CONSTITUTIO — CONFLUENTIA

ANGLE · ÉNERGIE · SYMÉTRIE · PERTE · TEMPS

Candidat expérimental du Livre IV de Le-Cartel, indépendant du jeu ARKHÉ Origins. Ce lot traite prioritairement les rencontres entre émergences issues de plusieurs angles, et non l'ensemble du programme CONSTITUTIO. Aucun dépôt distant n'est modifié.

## Fondements et compatibilité

- ELECTRA VIII.3 / ORIGEN : `PsiGuardian/Le-Cartel/index.html`, code `Origen.refreshContacts`, `receiver`, `amount`, `beginCycle`, `resolveTier`, `diagnostics` consulté. ORIGEN reste strictement 2D : le maintien historique `<>` apparie deux ouvertures opposées partageant deux extrémités, avec stocks appariés par bras. Le présent modèle est une transposition expérimentale plus simple, pas une réimplémentation complète. Le codex `CODEX-REGIMES.md` rapporte les régimes flocon, soleil, trame et cube, sans démonstration de volumes physiques.
- V.5.2 MINIMUM, `origo-engine.js` (SHA-256 `3c428beb87619fa1d7afbe1063e703c3c8cb7ef2b3638b0c59e8229707097424`) : dépliement local orthogonal, repère hérité, propagation sur le front. Le test différentiel compare directement le moteur réel pendant dix générations, sans paroi ni couplage, avec ouverture initiale 100 %. Le segment horizontal de V.5.2 n'est pas ajouté à l'expérience multisource.
- SELECTIO, `selectio.js` (SHA-256 `27d83f0d354e73201b74f7813497d70eaff0395157fe35b81fe262e580583363`) : potentiel organisationnel, non appliqué à ce stade. Une fusion vectorielle de deux amplitudes opposées ne conserverait généralement pas leur norme quadratique ; elle ne doit pas être confondue avec un appariement de stocks.
- PARSIMONIA, LOCALITAS et PERSISTENTIA : cache des repères, index des positions/arêtes, historique append-only, union incrémentale des composantes, calcul uniquement sur les contributions du front actif.

## CST-05/06/07/09/13 — Témoin géométrique

Domaine [0,L]^d avec d=2 ou 3, L entier de 2 à 40. Une, deux origines opposées ou tous les sommets. Les origines partagent un stock total normalisé, éventuellement inégal. Le premier segment de chaque origine suit son axe Y local entrant ; les repères sont réfléchis d'un sommet à l'autre. Cette orientation privilégiée est imposée, non émergée. Ensuite, trois directions sont construites comme dans V.4/V.5.2 à 90° : deux latérales opposées et une direction descendante locale. Le témoin 2D ne déplie pas hors du plan. Aucune destination ni attraction vers le centre.

Chaque parent transmet (1−perte) de son stock. Le reste est crédité à une réserve. Les trois poids sont (1−down)*bias, (1−down)*(1−bias), down. Deux conventions de frontière : immobiliser la part sortante ou renormaliser les poids des directions admises (immobiliser si aucune n'est admissible). Les frontières restent prescrites ; elles ne sont pas une enveloppe matérielle émergée. Le seuil énergétique est évalué sur les arrivées à une position après appariements. Les stocks sous seuil sont immobilisés, pas détruits.

## CST-06/07 — Rencontre et couplage

Les segments sont unitaires, à directions axiales, et leurs extrémités sont entières. Deux arêtes distinctes de cette grille ne peuvent se croiser à l'intérieur ; une rencontre est un sommet partagé, ou une arête commune. Les traversées simultanées d'une même arête en sens opposés sont traitées avant les arrivées aux sommets, au milieu exact de l'arête. La trace historique représente l'émission admise entière ; ce n'est pas une trajectoire interrompue par une collision mécanique. Les rencontres historiques sans énergie simultanément disponible ne provoquent pas de maintien.

Pour deux stocks admissibles a,b, venant de sources distinctes et en directions opposées, q=min(a,b). Les deux flux sont débités de q, le stock apparié croît de 2q, les excédents poursuivent leur propagation. Ce critère expérimental est symétrique, et ne crée pas d'énergie. L'option transversale autorise aussi des directions perpendiculaires. Aucun appariement entre flux parallèles de même sens ni entre flux de même origine. Le témoin sans couplage enregistre la géométrie seule.

Pour une rencontre multiple, les groupes sont indexés par source et direction. Soit S_i la somme des stocks des voisins admissibles de i. Pour chaque paire admissible i,j, le débit commun est q_ij=min(e_i*e_j/S_i, e_j*e_i/S_j). Calcul simultané à partir des stocks initiaux de la rencontre ; aucun ordre de priorité. La somme des q_ij incidentes est inférieure ou égale à e_i, par majoration terme à terme. La somme de tous les débits égale deux fois la somme des q_ij ; le stock global est conservé en arithmétique réelle. La règle ne garantit pas un appariement maximal. En Float64, les débits sont plafonnés aux stocks disponibles et les erreurs sont observées. Les jonctions n'ont pas encore de rétroaction dynamique, de réactivation, de transit tardif ni de loi mécanique.

## CST-05/08/10 — Topologie et identité

Deux graphes distincts : géométrie historique (sommets et arêtes uniques) ; graphe des origines reliées par un appariement effectivement exécuté. Les deux unions sont incrémentales. Le nombre de cycles indépendants de la géométrie vaut E−V+C. Il ne prouve ni cavité, ni circulation énergétique. Les jonctions sont indexées de manière persistante par position ou milieu d'arête et cumulent le stock apparié. Un groupe d'origines connecté ne constitue pas encore une entité autonome dynamique. Les frontières et identités matérielles, les champs internes et la dissolution ne sont pas établis.

Bilan : énergie initiale = active + appariée + immobilisée aux frontières + dormante + réserve de perte. Les compteurs de stock restent indépendants des poids des traces historiques. Aucun stock n'est déduit de la densité de traits visibles.

## Coût et durée

Les émissions et appariements sont limités au front actif et aux contributions proposées, sans parcours historique global de simulation. Le regroupement est local aux arêtes ou positions ; le coût par rencontre multiple est quadratique en nombre de groupes locaux. Les cartes et la géométrie historique restent en mémoire ; le budget arêtes + états actifs (150 000 par défaut) ne constitue pas une borne totale d'octets. Rejet transactionnel en cas de dépassement. Canvas redessine les arêtes visibles lors des changements d'état ou de caméra ; pas de qualification GPU. Aucune limite du nombre de générations ; arrêt du travail au front vide. L'intervalle de lecture est mural, pas une unité temporelle physique. Export d'observation sans reprise. Les paramètres initiaux requièrent un reset.

## CST-EXP-01 — Expérience de référence

Cube L=8, huit origines égales, bias=0,5, down=1/3, perte=1,3 %, seuil=1e-6, dix générations. Premier maintien g4 au point (0,4,0). Le côté impair L=7 produit un premier maintien au milieu d'arête (0,3.5,0), g4. Les positions citées sont les premières enregistrées, pas nécessairement les seules simultanées.

| Frontière | Couplage | Arêtes | Rencontres | Jonctions | Composantes géométriques | Groupes de sources | Stock apparié |
|---|---|---:|---:|---:|---:|---:|---:|
| Immobilisation | Non | 1456 | 504 | 0 | 1 | 8 | 0 % |
| Immobilisation | Opposé | 1064 | 112 | 112 | 1 | 1 | 18,9132 % |
| Redistribution | Non | 1456 | 504 | 0 | 1 | 8 | 0 % |
| Redistribution | Opposé | 1064 | 112 | 112 | 1 | 1 | 75,4524 % |

Le fort effet de la règle aux frontières impose de ne pas présenter ce résultat comme universel. Écarts du bilan <= 4,45e-16 pour ces quatre cas. Avec immobilisation, le graphe couplé contient 561 cycles indépendants, 504 sommets et 1064 arêtes. Les 112 jonctions sont des lieux d'appariement uniques, non des liaisons mécaniques.

## Qualification

`node --test tests/codex-constitutio.cjs` : 13/13 tests.

`ORIGO_REFERENCE=/chemin/origo-v5.2/origo-engine.js node --test tests/codex-constitutio-reference.cjs` : 1/1 test différentiel (10 générations, chaque clé de front, stock et arête hors segment initial). Ce test est sauté si la référence n'est pas fournie. Node 22.16.0. Contrôles sur plusieurs domaines, symétrie géométrique selon trois plans, appariements à deux et multiples, conservation, rejet de budget, 200 intervalles sans perte ni seuil, topologie contre parcours indépendant. Chromium headless : ouverture du HTML autonome en mémoire, rendu, rotation, vues, paramètres, export, démarrage/pause, domaine 2D, largeur mobile. Pas de validation matérielle GPU, ni validation physique, ni test de plusieurs heures en temps réel.

## Registre CONSTITUTIO

| ID | État |
|---|---|
| CST-01/02 | Potentiel et lambda intrinsèques : ouverts |
| CST-03 | Appariements collectifs locaux : prototype qualifié, transformations globales ouvertes |
| CST-04 | Dépassement des minima SELECTIO : ouvert |
| CST-05 | Cycles du graphe géométrique : qualifiés |
| CST-06 | Jonctions de sources : qualifiées pour le témoin orthogonal ; champs internes ouverts |
| CST-07 | Stock apparié conservatif : qualifié sous hypothèses ; maintien physique ouvert |
| CST-08 | Connexité des sources : qualifiée ; stabilité et maintien global physiques ouverts |
| CST-09 | Frontières prescrites : deux conventions testées ; frontière émergée ouverte |
| CST-10 | Identifiants de jonction persistants : prototype ; identité d'entité ouverte |
| CST-11 | Composition hiérarchique récursive : ouverte |
| CST-12 | RELATIO/CAMPUS : couplage ouvert |
| CST-13 | Laboratoire autonome livré ; V.5.2 non remplacé |

Priorité suivante : étendre les angles non orthogonaux avec un index spatial conservatif et un prédicat d'intersection 3D qualifié, conserver les expériences de référence, puis rendre les jonctions actives (transmission, réactivation et dissolution). Introduire ensuite les cycles portant un champ dans RELATIO/CAMPUS. Ne pas déduire une loi physique de la seule connexité des traces.

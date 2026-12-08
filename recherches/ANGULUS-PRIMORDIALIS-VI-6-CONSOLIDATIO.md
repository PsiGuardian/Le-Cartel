# ANGULUS PRIMORDIALIS VI.6 — CONSOLIDATIO

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [LOCALITAS](ANGULUS-PRIMORDIALIS-VI-5-LOCALITAS.md).
Extension du noyau INTERSECTIO ; aucun second solveur ni nouvelle
autorité géométrique. Recherche mathématique autonome, sans loi
physique. Le synopsis, ELECTRA et les quatre frameworks restent
inchangés.

## PRI-53 — Provenances multiples

Le découpage exact d'EXTERIORA conserve les cellules planes sur
lesquelles les signes des plans voisins sont constants. Le test
d'exposition recueille désormais toutes les faces sources
coplanaires et de même orientation couvrant l'intérieur relatif
du fragment. La présence d'un solide de l'autre côté du plan ou
d'un solide contenant strictement le fragment retire celui-ci
de la frontière. Le propriétaire lexicographique minimal reste
le seul représentant géométrique de la surface exposée.
Chaque fragment brut conserve provenance, liste triée des couples
[identifiant de domaine, indice du plan source].

Cette provenance concerne les faces coïncidentes exposées,
pas les surfaces enfouies, les contacts de dimension inférieure
ou les constituants qui ne possèdent pas de face sur ce plan.
Les états de tous les domaines restent dans le snapshot. Aucune
fusion de propriétés matérielles, aucune attribution de masse
ou de contraintes physiques n'est déduite des provenances.

## PRI-46 — Identités de source et de fragment

sourceId est l'encodage JSON du couple (propriétaire, indice du
plan local). Pour des identifiants de domaines non réutilisés
et une topologie de face inchangée, il suit la face source
même lorsqu'elle change de position. Une face masquée ne produit
aucun fragment exposé mais reste définie dans le domaine.
fragmentKey associe sourceId et le cycle canonique orienté des
clés rationnelles des sommets bruts, à permutation cyclique près.
Le raccordement des arêtes à des sommets intermédiaires ne change
pas cette clé tant que le fragment brut est inchangé.
Elle change si le propriétaire ou la représentation du contour
brut change ; ce n'est pas une identité matérielle persistante
à travers une division/fusion ou une modification de la partition.
Les tableaux vertexKeys conservent les clés géométriques de
LOCALITAS. Chaque clé encode quatre entiers décimaux
N_x,N_y,N_z,D (D>0), coordonnées mondiales (N_x/D,N_y/D,N_z/D).
Les identités de source et de fragment sont fournies par les
deltas et les régions planes, pas ajoutées au format dense historique.

## PRI-53 — Régions coplanaires

planarPatches(cache) construit une vue de régions planes orientées.
La clé de plan est le quadruplet entier réduit (n_x,n_y,n_z,h)
de l'équation n·x=h. L'orientation est conservée (pas
d'identification d'un plan avec sa normale opposée).
Les fragments raccordés sont regroupés par plan, puis en
composantes adjacentes via des arêtes opposées exactement
identiques. Une arête non-manifold de la frontière auditée
n'est pas utilisée pour fusionner deux fragments.
Les paires d'arêtes internes de la composante sont annulées ;
les arêtes restantes produisent les cycles orientés de contour.
Une ambiguïté combinatoire (plusieurs sorties ou entrées,
cycle non fermé, contour trop court) entraîne le retour aux
fragments individuels de la composante.

Un contour intérieur est orienté en sens opposé au contour
extérieur dans le plan ; il représente un trou, pas une surface
à remplir. Le regroupement ne supprime pas les parois des
cavités, dont les plans orientés restent distincts.
La conservation de la chaîne de bord résulte de l'annulation
des incidences opposées ; le volume orienté, intégrale linéaire
de cette chaîne triangulée par un point de référence, est
inchangé en arithmétique exacte pour les régions admises.
L'aire de chaque région est la somme Float64 des aires de ses
fragments (leurs intérieurs sont disjoints), non une somme
d'aires absolues des contours, qui remplirait les trous.

Chaque région contient plane, loops, members et area. Les
members conservent les enregistrements de faces et leurs
provenances ; le maillage audité et ses fragments restent
l'autorité topologique. Cette vue n'est ni une triangulation
avec trous, ni un maillage manifold garanti, ni une suppression
des données de provenance en mémoire. Les sommets colinéaires
du contour sont conservés. Une jonction ponctuelle ou un contact
avec une autre région peut nécessiter l'exploitation des membres
plutôt que des seuls contours. La génération des régions
planes est globale et à la demande ; elle n'est pas incluse
dans le chronométrage des mises à jour différentielles.

## PRI-52 — Surfaces isolées

surfaceLayer(snapshot,id,solidIds=[]) admet un domaine déclaré
replié dont la base réalisée est exactement de rang 2, avec
premières bases indépendantes, et une liste de domaines pleins.
L'enveloppe convexe plane des huit coins est découpée par les
plans des solides dont les AABB entières la rencontrent.
Chaque fragment garde son propriétaire, les identifiants des
solides fermés couvrant son intérieur relatif (coveredBy),
son contour rationnel mondial et son aire approchée.
area mesure la surface complète ; exposedArea ne compte que
les fragments sans couverture. Les frontières des fragments
sont fermées ; un contact uniquement linéique ou ponctuel
n'affecte pas l'aire. Une portion sur la frontière d'un solide
plein est considérée comme couverte par ce solide.
Le rang discordant est signalé uncertain-folded-basis.
Aucun volume ni épaisseur fictive n'est attribué à cette couche.
Elle reste distincte de exterior, qui représente l'union
volumique de solides pleins. La fusion entre plusieurs couches
isolées, le maillage mixte et les autres rangs restent ouverts.
Les contacts foldedContact antérieurs sont inchangés.

## PRI-50 — Transmission différentielle

exterior(snapshot,ids,{materialize:false}) retourne un cache
sans tableau dense de maillage (mesh=null), avec summary et
delta initial. updateExterior(cache,next) conserve par défaut
le mode précédent. Le maillage dense historique reste le
mode par défaut de exterior ; materializeExterior(cache) permet
de le reconstruire à la demande sans modifier le cache.

Le contrat de delta est JSON-compatible :
- baseRevision : null pour un état complet, sinon révision
  précédente attendue dans la même lignée de mises à jour ;
- revision : entier incrémenté à chaque transaction acceptée ;
- owners : enregistrements {id,faces}, remplaçant entièrement
  les faces du propriétaire, avec sourceId, fragmentKey,
  provenance et vertexKeys orientés ; une liste de faces vide
  supprime les anciennes faces de ce propriétaire ;
- exactVolume : numérateur et dénominateur décimaux sous forme
  de chaînes, pour ne pas arrondir un BigInt.

Le récepteur doit vider sa représentation sur baseRevision=null
et vérifier la continuité des révisions pour les autres messages.
Il ne s'agit pas d'un protocole réseau implémenté : transport,
authentification, retransmission, lignée concurrente et
synchronisation distribuée restent à la charge de l'appelant.
Les révisions ne sont pas globalement uniques entre branches.
Le retour du mode dense au mode différentiel émet un nouvel état
complet. Dans le mode différentiel continu, les propriétaires
raccordés sont transmis, même si leur géométrie effective reste
identique ; une transaction sans changement a owners vide.
Le contrat repose sur un ensemble d'identifiants fixe. Les
copies superficielles des Map, la préparation des boîtes/plans,
les compteurs et la somme des aires restent globaux.
Le volume rationnel différentiel et les audits locaux
de LOCALITAS restent les autorités des bilans. Le maillage
dense n'est plus matérialisé systématiquement en mode optionnel.
Les valeurs de cache et les enregistrements sont en lecture seule
pour les appelants.

## PRI-51 — Rééquilibrage adaptatif optionnel

updateExterior(cache,next,{rebalance:true}) permet une
reconstruction adaptative à repère dyadique constant.
Après refit, si les visites des requêtes des boîtes modifiées
dépassent k*(2*ceil(log2(N))+1), où k est le nombre de boîtes
modifiées et N le nombre de domaines, construire un BVH médian
candidat avec les primitives existantes. Rejouer les mêmes
requêtes ; adopter le candidat uniquement si le nombre total
de visites diminue. Les voisinages exacts restent inchangés.
rebalanced indique attempted, accepted et, lors d'un essai,
refitVisits et rebuildVisits. visited inclut les deux séries
de requêtes quand un essai est effectué. Pas de nouvel essai
sans modification de boîte. Le seuil est heuristique,
le choix ne garantit ni le gain de temps immédiat ni une qualité
optimale pour les requêtes futures. L'essai de reconstruction
coûte lui-même du temps et des allocations. Désactivé par défaut.

Sur 32 cubes séparés dont les positions sont permutées par
i -> 7*i mod 32, les requêtes de contrôle passent de 1150
visites dans l'arbre refitté à 330 dans le candidat médian.
Le candidat est adopté et les voisinages et maillages
restent identiques. Ce cas ne prouve pas une accélération CPU.

## PRI-55 — Qualification et limites

L'admission de exterior et updateExterior passe de 32 à 128
domaines pleins ; les budgets de 4096 fragments par face et de
5 000 000 produits arêtes × sommets par appel de raccordement
restent applicables. Il ne s'agit pas d'une qualification de
toutes les compositions denses de 128 domaines. pairCache et
l'inclusion-exclusion conservent leurs limites de 32 et 4.
surfaceLayer admet au plus 128 domaines au total, avec son
propre budget de 4096 fragments de couche.

PRI-EXP-18 (Angle, Symétrie, Perte, Temps) :
Node v22.16.0, dix fichiers de recherche, sans tests historiques
du CODEX hors de ce périmètre :

node --test tests/codex-dimensio.cjs tests/codex-metrica.cjs tests/codex-compositio-local.cjs tests/codex-confluentia.cjs tests/codex-cohaerentia.cjs tests/codex-rotatio.cjs tests/codex-intersectio.cjs tests/codex-exteriora.cjs tests/codex-localitas.cjs tests/codex-consolidatio.cjs

62/62 tests, dont neuf nouveaux :
- trois cubes coïncidents, provenance multiple par face,
  recouvrement partiel et reconstruction dense ;
- identités source pendant les déplacements et rejeu JSON
  des deltas par un récepteur de test ;
- deux cubes adjacents : 10 fragments exposés, 6 régions planes ;
- anneau de volume 8, contours signés +9 et -1 ; cube creux,
  12 régions, aire 60 et Euler 4 ;
- couche repliée d'aire 2, aire exposée 0,875, couverture multiple ;
- chaîne de 128 cubes, volume exact 128, aire initiale 514,
  6 régions planes initiales, mise à jour de 3 propriétaires ;
- rééquilibrage optionnel, correspondance des voisinages et
  des maillages, absence d'essai lors d'une opération sans effet ;
- 12 unions triples obliques, comparaison du volume exact
  des contours consolidés au bilan d'EXTERIORA ;
- retour dense-vers-delta et suppression explicite des faces
  d'un propriétaire entièrement masqué.

Les 53 tests de recherche antérieurs passent sans modification.
Pas de transfert aux frameworks, export GLB, triangulation
avec trous, qualification WebGL ou campagne historique intégrale.

## PRI-EXP-19 — Benchmark CPU, mémoire retenue et transmission

node --expose-gc tests/benchmark-consolidatio.cjs

Chaînes de 32,64,128 cubes unitaires, dernière feuille déplacée
de 0,25 selon y. Échelle 2^-2 préparée par un état antérieur.
Le maillage dense obtenu par actualisation, par reconstruction
complète et par matérialisation différée est comparé exactement
avant chronométrage. Trois échauffements et médiane de neuf
mesures, ordre alterné cyclique. Temps en ms de mise à jour
ou reconstruction (hors résolution ROTATIO, rendu, génération
des régions planes, transport et rééquilibrage optionnel).

| Domaines | Local dense ms | Local delta ms | Complet dense ms | Fragments finaux | Régions planes |
|---:|---:|---:|---:|---:|---:|
|32|1.799062|1.176030|6.527337|137|10|
|64|1.874644|1.346712|8.797155|265|10|
|128|3.686583|1.849145|18.330226|521|10|

| Domaines | Mémoire retenue locale dense (octets) | Mémoire retenue locale delta (octets) | Message complet (octets) | Delta (octets) |
|---:|---:|---:|---:|---:|
|32|182099|109481.5|27825|4229|
|64|282612|153419|54129|4229|
|128|500080.5|238138|108038|4389|

La mémoire est une estimation du supplément de heapUsed de Node
par état retenu : 16 mises à jour indépendantes depuis un cache
initial partagé, GC explicite avant et après allocation,
médiane de trois mesures, rétention par référence globale
jusqu'après la mesure. Elle exclut la taille du cache initial
partagé, ne mesure ni le pic d'allocation ni la mémoire native,
GPU ou totale. Le premier protocole avec rétention locale
donnait des estimations incohérentes, dont une négative ;
il a été rejeté et remplacé par la rétention explicite ci-dessus.
Les octets JSON sont déterministes pour ces messages non compressés
et ne comprennent pas le transport. Le message complet est
l'état initial du même format différentiel pour le snapshot
final, pas la sérialisation d'un maillage dense sans provenance.
Dans chaque cas le delta remplace trois propriétaires.
Le regroupement de 521 fragments en 10 régions ne supprime
pas les membres : aucune réduction équivalente du nombre de
triangles de rendu ou du stockage total n'est démontrée.
Les gains observés correspondent à une chaîne et un déplacement
local favorables. Aucune mesure énergétique ou généralisation
à des scènes arbitraires.

## Registre

| ID | État |
|---|---|
| PRI-53 | Provenances exposées multiples, régions coplanaires et contours avec trous qualifiés sur cas ciblés ; triangulation et simplification physique ouvertes |
| PRI-46 | Identités temporelles des faces sources ; lignées des fragments lors des divisions/fusions ouvertes |
| PRI-52 | Couche isolée de rang 2 avec couverture par solides ; union multicouche et maillage mixte ouverts |
| PRI-50 | Deltas JSON et matérialisation dense optionnelle qualifiés ; copies et préparation globales restantes |
| PRI-51 | Rééquilibrage optionnel par comparaison de visites qualifié sur cas ciblé ; politique de coût ouverte |
| PRI-54 | Volume orienté et audits antérieurs conservés, comparaison aux contours consolidés |
| PRI-55 | 62 tests ciblés, chaîne de 128 domaines et benchmarks CPU/mémoire/transmission ; compositions générales ouvertes |

Suite publiée : [COHAERENTIA VII — PERSISTENTIA](ANGULUS-PRIMORDIALIS-VI-7-PERSISTENTIA.md). Construire la
lignée des fragments et des régions à travers les événements de
division/fusion ; maintenir les régions planes et leurs deltas
localement ; trianguler les contours troués sans perdre les
provenances. Définir un contrat de consommation géométrique
autonome et qualifier la mémoire maximale et les configurations
denses avant un éventuel transfert sélectif à MORPHOS.

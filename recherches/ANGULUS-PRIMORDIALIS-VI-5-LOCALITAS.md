# ANGULUS PRIMORDIALIS VI.5 — LOCALITAS

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [EXTERIORA](ANGULUS-PRIMORDIALIS-VI-4-EXTERIORA.md).
Recherche géométrique autonome, sans loi physique. LOCALITAS étend
INTERSECTIO et factorise le refit du BVH de COHAERENTIA. Aucun second
solveur d'intersection ni nouvelle autorité géométrique.

## PRI-50 — Dépendances locales du raccordement

À topologie et ensemble d'identifiants fixes, les propriétaires dont
les fragments doivent être recalculés sont les domaines modifiés
et leurs anciens et nouveaux voisins AABB inclusifs (ensemble M).
Les contours à raccorder comprennent M et ses anciens et nouveaux
voisins (ensemble R). Une modification de A peut donc redécouper B,
puis changer les subdivisions des arêtes de C sans modifier ses
fragments bruts. Ne pas s'arrêter au seul premier voisinage.

Justification : tout sommet susceptible de subdiviser une arête d'un
propriétaire appartient simultanément aux deux AABB fermées des
propriétaires. L'examen des seuls fragments du propriétaire et de
ses voisins est donc exhaustif pour ce raccordement. Les points
insérés proviennent des sommets bruts, jamais d'une nouvelle coupe
induite par un point inséré. Une troisième propagation n'est pas
nécessaire pour cette opération, sous les hypothèses indiquées.
Les contours extérieurs à R restent partagés par référence.
Les budgets de fragments par face restent ceux d'EXTERIORA.
Le budget de raccordement de 5 000 000 produits arêtes × sommets
est désormais appliqué à chaque appel de splitParts, non à
l'ensemble global : il ne borne pas le coût total d'une transaction.

exterior(snapshot,ids,{reference:true}) reconstruit les fragments
et raccorde chaque propriétaire avec les sommets de tous les
propriétaires ; c'est un oracle du filtrage local, utilisant le même
prédicat rationnel de colinéarité. Il ne constitue pas un second
solveur géométrique indépendant. L'option par défaut limite les
candidats aux voisins. updateExterior réutilise les fragments et
contours compatibles d'une observation précédente.

## PRI-46/50/54 — Index d'incidences et audit différentiel

vertexKeys est une liste alignée sur vertices. Chaque clé encode
le quadruplet homogène entier canonique du sommet mondial
(numérateurs et dénominateur commun positif, réduits par PGCD).
edgeKeys contient les paires non orientées de clés de sommets,
triées lexicalement. Les clés sont stables pour une géométrie
inchangée, pas pour un objet matériel qui se déplace. Les indices
numériques du tableau de maillage peuvent toujours changer.

Pour chaque propriétaire, ownerIncidences mémorise les contributions
aux arêtes (nombre et bilan orienté), les liens des sommets et une
aire approchée. Les index globaux associent chaque clé à ses
contributions par propriétaire. Une transaction clone superficiellement
les Map puis remplace seulement les contributions des propriétaires
raccordés. Pour chaque clé touchée, soustraire l'ancien indicateur
d'audit et recalculer l'indicateur à partir des nouvelles incidences.
Une arête doit avoir un bilan orienté nul. Une arête manifold a
exactement deux incidences ; le lien d'un sommet manifold doit être
un cycle connexe. Les contacts singuliers ne sont pas réparés
artificiellement. L'absence de défaut d'incidence ne constitue
pas une certification générale de géométrie importée.

Les changements sont préparés sans mutation de l'ancien cache,
y compris en cas de rejet. Les consommateurs doivent traiter les
Map, fragments et résultats comme immuables. audit.work indique
le nombre de clés d'arêtes et de sommets réauditées, y compris les
clés supprimées. Les statistiques topologiques sont différentielles.
Le maillage dense de compatibilité est encore matérialisé globalement ;
les copies des Map, l'assemblage des tableaux, le tri des clés
d'arêtes et la somme des aires par propriétaire restent globaux.
Les surfaces restent Float64 approchées. Il n'y a pas de garantie
de complexité totale locale, ni de mesure mémoire.

## PRI-54 — Volume différentiel exact

Pour chaque propriétaire, conserver la somme signée S_i des produits
mixtes des triangles de ses fragments bruts. Insérer un sommet
colinéaire dans une arête ne change pas cette somme en arithmétique
exacte. La contribution d'un propriétaire n'est pas nécessairement
positive, et ne constitue pas le volume matériel de son domaine.
Le volume global est V=(sum S_i)/6. Au changement des propriétaires
de M, remplacer leurs contributions par soustraction et addition :

$$
V'=V+\frac16\sum_{i\in M}(S'_i-S_i).
$$

Le cache expose volumeDelta sous forme rationnelle exacte ; null
lors de la construction initiale. La somme peut être calculée dans
le repère mondial sans annulation flottante puisque les rationnels
sont exacts. L'exactitude concerne les coordonnées Float64 réalisées,
non les angles idéaux avant arrondi. Ce bilan n'est pas une loi
de conservation de masse, de travail ou d'énergie.

## PRI-51 — Refit du BVH exact

COHAERENTIA.refitBounds(index,bounds) réutilise la même topologie et
les mêmes chemins que le refit Float64 historique. Il valide le type
scalaire des nouvelles boîtes et reconstruit uniquement leurs chemins
jusqu'à la racine. Les branches non touchées sont partagées. Les
boîtes BigInt doivent appartenir au même repère entier et à la même
échelle. Aucun rééquilibrage n'est effectué.

Pour la frontière, l'exposant dyadique du cache est conservé si
les nouvelles données restent représentables à cette précision ;
une donnée plus fine impose une reconstruction de l'index. Une
modification de l'origine de référence impose aussi une reconstruction.
L'exposant ne remonte pas spontanément vers une précision plus grossière.
À repère constant, seules les boîtes effectivement modifiées sont
refittées et interrogées. Les anciennes relations de voisinage
entre boîtes inchangées sont conservées ; les relations incidentes
aux boîtes modifiées sont retirées puis établies par requêtes exactes.
Les contacts aux frontières restent inclus.
Les demi-espaces et boîtes de tous les domaines sont encore préparés
à chaque transaction pour déterminer le repère et les changements.
refitted signale le chemin de refit ; index.rebuilt donne le nombre
de nœuds reconstruits sur ce chemin. Aucun gain général garanti
pour des graphes denses ou des déplacements étendus.

## PRI-EXP-16 — Qualification

Node v22.16.0.
Reproduction : node --test tests/codex-*.cjs pour le jeu ciblé
de neuf fichiers de recherche, de DIMENSIO à LOCALITAS.
53/53 tests réussis, dont six nouveaux :
- invalidation à deux niveaux, partage de références, volume
  différentiel exact, comparaison avec inclusion-exclusion ;
- refit exact, partage de branches, reconstruction lors d'un
  changement d'échelle ou d'origine, conservation d'échelle ;
- clés stables sur géométrie inchangée, transaction sans effet
  et rejet d'un domaine replié ;
- 24 modifications obliques successives comparées au calcul
  complet, au raccordement de référence et à l'inclusion-exclusion ;
- refit BigInt à 2^100, rejet du mélange de types, sous-ensemble
  sélectionné ignorant une modification étrangère ;
- apparition puis disparition des contacts non-manifold,
  audit local, conservation de l'ancien cache.

Les 47 tests antérieurs sont conservés sans changement. Les
sources antérieures ont été contrôlées par SHA Git. Un premier
test d'identité supposait à tort que déplacer un cube d'une unité
ne laissait aucun sommet commun ; déplacement corrigé à deux
unités dans le scénario de contrôle. Le calcul de production
n'a pas été modifié pour contourner ce résultat. Pas de campagne
intégrale du CODEX historique ni de qualification WebGL.

## PRI-EXP-17 — Benchmark intégré de frontière

node tests/benchmark-localitas.cjs

Chaînes de 8,16,32 cubes unitaires, dernière feuille déplacée de
0,25 unité selon y. Le cache initial est pré-admis à l'échelle
dyadique 2^-2 (état préparatoire décalé de 0,75), pour comparer
un véritable refit à une reconstruction. Le premier essai de
benchmark préparait seulement une échelle 2^-1 et échouait donc
au contrôle refitted ; le scénario a été corrigé.
Les trois méthodes produisent le même maillage complet, vérifié
par deepEqual avant chronométrage. Trois échauffements puis
médiane de neuf mesures en ordre alterné cyclique. Temps en ms.

| Domaines | Local | Complet optimisé | Complet raccordement global | Fragments recalculés | Contours recalculés |
|---:|---:|---:|---:|---:|---:|
|8|1.407254|2.948848|3.256745|2|3|
|16|1.478370|3.606402|6.002853|2|3|
|32|1.517498|5.326701|10.309142|2|3|

| Domaines | Clés arêtes local/complet | Clés sommets local/complet | Nœuds BVH local/complet | Nœuds visités local/complet |
|---:|---:|---:|---:|---:|
|8|52/83|26/44|4/15|7/72|
|16|52/147|26/76|5/31|9/188|
|32|52/275|26/140|6/63|11/456|

Sur 32 domaines, gain d'environ 3,51 par rapport à la reconstruction
complète optimisée, et 6,79 par rapport à la reconstruction complète
avec raccordement global de référence. Ces comparaisons utilisent
le même noyau actuel et les mêmes entrées ; elles ne mesurent pas
directement un gain par rapport au benchmark EXTERIORA précédent,
qui utilisait une autre transformation. Le cas local est favorable.
Les clés touchées peuvent comprendre des éléments supprimés :
les compteurs locaux et complets ne désignent pas nécessairement
les mêmes ensembles. Pas de benchmark de scènes massives, de
consommation électrique, de rendu ni d'allocation mémoire.

## Registre

| ID | État |
|---|---|
| PRI-50 | Index d'incidences, raccordement et audits locaux implémentés ; copies et matérialisation globales restantes |
| PRI-46 | Identités géométriques stables à positions inchangées ; identité temporelle de faces et d'objets mobiles ouverte |
| PRI-51 | Refit exact qualifié à repère constant ; reconstruction lors d'un changement d'échelle/origine |
| PRI-54 | Volume différentiel rationnel et audits topologiques locaux qualifiés sur cas ciblés |
| PRI-53 | Fusion coplanaire et provenance multiple non implémentées |
| PRI-52 | Surfaces isolées dans l'union non implémentées ; foldedContact existant inchangé |
| PRI-55 | 53 tests cumulés et microbenchmark jusqu'à 32 domaines ; grandes compositions ouvertes |

Limites : 32 solides pleins, budgets explicites de découpage et
raccordement, mêmes identifiants de domaines. Aucun changement de
SYNOPSIS.md, ELECTRA, Livre III ou des quatre frameworks.

Suite publiée : [COHAERENTIA VI — CONSOLIDATIO](ANGULUS-PRIMORDIALIS-VI-6-CONSOLIDATIO.md). Définir les
provenances multiples et l'identité des faces, fusionner les fragments
coplanaires sans perdre les cavités ni les jonctions, établir un
contrat distinct pour les surfaces isolées. Puis exposer un flux
de deltas de maillage évitant sa matérialisation globale, qualifier
les budgets et l'échelle avant toute intégration aux frameworks.

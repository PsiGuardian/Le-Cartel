# ORIGO V.3 — EXPLICATIO

**ANGLE — ÉNERGIE — SYMÉTRIE — PERTE — TEMPS**

[Expérience principale](origo-v3.html) · [CAMPUS indépendant](origo-campus.html).

Base : cbb39f4beee76254790d755d007e4a591943b058.
Conserver le dépliement angulaire tridimensionnel de PERSPECTIVA
et l'associer à la triple ramification demandée par l'auteur.

## Construction

Le segment horizontal initial représente le plafond. Sa première
transformation conserve sa trace horizontale entière et crée
une branche descendante à son milieu, à 90 degrés. Le stock
initial est réparti en deux moitiés. À l'extrémité de la branche
verticale, la deuxième génération produit trois descendants :
deux latéraux opposés et un descendant vers le bas.

Pour les générations suivantes, le mode angulaire 3D réutilise
le produit vectoriel de PERSPECTIVA : pour la direction unitaire
u du segment et sa référence héritée v, d=u x v. Les trois
directions sont +d, -d et DOWN=(0,-1,0). La référence des
descendants latéraux est DOWN ; celle du descendant vertical
est d. Les directions latérales sont orthogonales au parent
et à DOWN. En génération 2, d=X ; le témoin plan conserve
d=X pour toutes les générations. Le rang des directions
est calculé exactement, indépendamment de la caméra.

Rangs observés : 1 à l'origine, 2 aux générations 1 et 2,
3 à partir de la génération 3 en mode angulaire ; le témoin
plan reste de rang 2. La structure ne reçoit aucun décalage
visuel artificiel. L'espace ambiant 3D et la rotation locale
sont des hypothèses de construction déjà présentes dans
PERSPECTIVA, pas une dérivation physique de l'espace.

L'équidistance initiale est représentée par le milieu du
plafond. La direction basse reste commune à tous les segments.
Aucune attraction métrique vers des parois réelles, aucun
solveur de forces ou de rencontres n'est introduit.
Les trois descendants reçoivent provisoirement chacun 1/3 du
stock transmis, sans modifier la longueur des branches
par division énergétique. La tige conserve sa trace sans
stock ; le segment initial horizontal maintient sa moitié.
Ce choix de répartition énergétique n'est pas déduit des
attractions. Les coordonnées et stocks sont entiers BigInt,
unité 2*3^7 ; plafond de huit générations, 2187 branches
actives et 3281 segments à la dernière génération.
Les superpositions ne sont pas soudées. La conservation
du stock ne constitue pas un bilan physique en joules.

## Interface et qualification

Conserver la caméra orbitale, les vues, le zoom, le pan,
la sélection des branches, l'export (schema=3) et le témoin
plan. Réutiliser le même générateur origo-division.js.
21/21 tests ciblés réussis, dont les trois tests actualisés
de la construction ; 18 autres tests inchangés.
Contrôle Chromium local par scripts intégrés : rang 1 initial,
rang 2 et trois branches à la deuxième génération, rang 3
à la troisième, perspective, progression à la cinquième
génération, témoin plan et bilan conservé, aucune erreur JS.
Pas de contrôle du déploiement GitHub Pages ou matériel tactile.
ELECTRA, DIMENSIO, RELATIO, CAMPUS et les frameworks inchangés.

## Historique — PERSPECTIVA (remplacé par EXPLICATIO)

# ORIGO V.3 — PERSPECTIVA

**ANGLE — ÉNERGIE — SYMÉTRIE — PERTE — TEMPS**

[Expérience principale](origo-v3.html) · [CAMPUS indépendant](origo-campus.html).

Règle en T confirmée par l'auteur. Remplace la construction
en spirale de DIVISIO. Base : 0d7aa7a362224d24e97e432a1519e5b67d6876a0.
Le segment initial est seul. La première ouverture produit
deux segments perpendiculaires de demi-longueur et demi-stock.
La deuxième division produit deux branches horizontales
opposées au sommet du segment vertical, chacune recevant
la moitié du stock de celui-ci. Le segment vertical reste
une trace géométrique. Les branches suivantes sont traitées
simultanément par génération, sans réutiliser les stocks
nouvellement transmis au sein de la même génération.

## Conventions de recherche

Pour un segment actif de direction unitaire u, une référence
locale v orthogonale est héritée de la direction du parent
(après la première ouverture). En mode plan, les directions
des deux descendants sont +v et -v. En mode rotation locale,
à partir de la troisième génération, elles sont +(u × v)
et -(u × v). Les descendants partent de l'extrémité du parent,
ont chacun sa référence u, et reçoivent chacun e/2.
Le stock du parent devient nul ; sa trace est conservée.
La première moitié horizontale garde son stock initial.
La longueur des descendants est fixée à la demi-longueur
du segment initial, sans réduction à chaque division.
Ce choix dissocie longueur et énergie mais ne démontre
aucune loi énergétique ou mécanique de maintien.
Les traces sans stock ne sont pas des corps physiques.

Les positions et stocks sont représentés en entiers BigInt
avec unité 2^11. Le rang de l'ensemble des directions est
calculé exactement par produits vectoriels et scalaires :
un segment non nul donne rang 1, une direction indépendante
donne rang 2, une direction hors de leur plan donne rang 3.
Le graphe connecté conserve ainsi le rang affine de ses
sommets. En mode plan, z=0 et le rang reste 2. En mode
rotation locale, le rang 3 est obtenu à la génération 3.
L'espace ambiant 3D est disponible pour l'expérience ;
la règle de rotation est une hypothèse prescrite, non une
démonstration d'émergence spontanée de dimension.
Le plafond de 11 générations est instrumental.
Les intersections, superpositions, fermetures de surfaces,
maintien relatif, maintien absolu, champ et dynamique
physique ne sont pas encore résolus. Le stock global est
conservé exactement par les règles de transmission ; il ne
s'agit pas d'une énergie physique calibrée en joules.

## Interface

Le point d'entrée historique V.3 est actualisé.
Le noyau origo-division.js reste le seul générateur de ce
témoin. La caméra Canvas 2D projette les coordonnées 3D
en orthographique ou perspective ; aucun changement
de caméra ne déclenche de transformation du modèle.
Orbiter par glissement, déplacer par clic droit ou Maj,
zoomer par molette, boutons et gestes à deux pointeurs.
Vues face, dessus, perspective, recentrage et cadre
adaptatif ; filtrage des branches actives et couleurs par
axe ou génération. Pas automatique ou manuel et export
JSON schema=2 avec stocks exacts sérialisés en chaînes.
Le mode de bifurcation réinitialise l'expérience.
Les recouvrements géométriques peuvent apparaître :
les branches restent distinctes par identité et filiation.

## Qualification ciblée

node --test tests/codex-interactio.cjs tests/codex-campus.cjs tests/codex-origo-v3.cjs tests/codex-origo-division.cjs

21/21 réussis. Les deux tests de la règle obsolète en
spirale sont remplacés par trois tests : premières
générations exactes, contrôle comparatif des rangs jusqu'à
11 générations, conservation locale et globale, opposition
et orthogonalité des enfants, filiation et rejet des
entrées hors contrat. Les 18 autres tests restent inchangés.

Chromium local avec scripts intégrés en ligne : état initial,
T, rang 3, contrôle plan, rotation par glissement, vues,
zoom, lecture/pause, export et absence de débordement
horizontal à 390 px ; aucune erreur JavaScript observée.
Captures du T, de la sixième génération en perspective
et de la version mobile vérifiées. Gestes multitouch
et pan non qualifiés sur matériel réel. Pas de qualification
du déploiement GitHub Pages dans cet essai.
Les blobs publiés correspondent aux fichiers exécutés.
ELECTRA, CAMPUS, RELATIO, le Livre III et les frameworks
demeurent inchangés. Le couplage des lois du générateur
historique aux nouvelles branches reste à développer ;
il n'est pas prétendu réalisé par cette interface.

## Historique — versions remplacées

Le texte qui suit documente les expériences antérieures,
et non le comportement actuel de PERSPECTIVA.

---

# ORIGO V.3 — DIVISIO : correction du générateur

**ANGLE — ÉNERGIE — SYMÉTRIE — PERTE — TEMPS**

[Expérience principale](origo-v3.html) · [Témoin indépendant CAMPUS](origo-campus.html).

Correction demandée par l'auteur : partir d'un seul segment
horizontal, le diviser 50/50 et ouvrir une moitié à 90 degrés ;
diviser ensuite seulement le segment vertical à 90 degrés,
puis réitérer sur le segment nouvellement orienté.
Aucune grille ni surface préconstruite ; aucune troisième
dimension préexistante. Le champ CAMPUS reste un témoin
indépendant, non le générateur. L'ancienne interface est
conservée sous origo-campus.html sans changer ses octets.

## Convention initiale à confirmer

Le segment est coupé en son milieu. La moitié proximale
conserve son orientation ; la moitié distale tourne autour
du milieu. La longueur et le stock énergétique normalisé
sont chacun partagés en deux parts égales. Le sens +90°
est le défaut ; -90° est également sélectionnable.
Ce sont des conventions de construction, pas des lois
physiques déduites. La perte désigne la rupture de
l'alignement et le transfert de la moitié du stock,
pas une destruction d'énergie. L'association à
l'interaction faible reste une hypothèse de recherche.

Soit le segment actif de A à B, avec v=B-A, stock e.
M=(A+B)/2, C=M+R(±90°)v/2. Remplacer le segment par
A->M et M->C, chacun de stock e/2 ; seul M->C est actif.
Après n divisions, n+1 segments existent. Le stock actif
vaut 2^-n, la somme des stocks et des longueurs vaut 1.
Le temps est compté en divisions, non en secondes physiques.
Les coordonnées et stocks sont des entiers BigInt en
unités de 2^-32 ; plafond instrumental de 32 divisions.
Le code ne résout pas les rencontres, la cohésion, le
maintien global, la gravité ou l'électromagnétisme.
Les couleurs et le zoom ne modifient pas le calcul.

## Qualification

node --test tests/codex-interactio.cjs tests/codex-campus.cjs tests/codex-origo-v3.cjs tests/codex-origo-division.cjs

20/20 tests réussis, dont deux nouveaux : état initial,
deux premières divisions, coordonnées exactes, angles
droits, conservation et partage égal sur 32 divisions,
immutabilité des segments non actifs et rejet du plafond.
Contrôle Chromium avec scripts chargés en ligne :
initialisation, pas manuel, lecture/pause, remise à zéro,
zoom, sens inverse, absence de débordement à 390 px.
Le chargement file:// est bloqué dans l'environnement ;
pas de qualification directe du déploiement GitHub Pages.
L'index historique ELECTRA, les noyaux RELATIO/CAMPUS,
les tests antérieurs et les frameworks restent inchangés.

---

## Historique — première adaptation V.3 (remplacée comme point d'entrée)

# ORIGO V.3 — EXPLORATIO / INTERACTIO

**ANGLE — ÉNERGIE — SYMÉTRIE — PERTE — TEMPS**

[Ouvrir le témoin CAMPUS](origo-campus.html) · [RELATIO](INTERACTIO-PRIMORDIALIS.md) · [CAMPUS](INTERACTIO-PRIMORDIALIS-II-CAMPUS.md).

Adaptation expérimentale de l'esprit d'EXPLORATIO V.3 à la
méthodologie INTERACTIO, sur la base de CAMPUS (f431d92).
Ce n'est pas une restauration bit à bit de l'ancien moteur V.3.
Le générateur historique ELECTRA VIII.3 (index.html) est conservé
intact et strictement 2D ; aucun espace tridimensionnel n'est
fourni au calcul. L'ouverture de METRICUM reste différée.

## Deux expériences distinctes

- CAMPUS : dynamique rationnelle non compacte d'un champ de
  relations angulaires sur un réseau carré explicite. Ce réseau
  est un témoin expérimental fourni à l'avance, pas un résultat
  de la croissance libre.
- ELECTRA : intégration du générateur historique par iframe,
  chargée uniquement à la demande. Le bouton d'observation lit
  les mesures du dernier état validé via window.__origo.getModel()
  et stats(), sans mutation ni nouvelle loi de croissance.
  L'iframe est détruite quand on quitte ce mode : son état
  n'est pas sauvegardé. Les deux expériences n'échangent pas
  d'énergie et ne partagent pas d'horloge.

Le témoin RELATIO de trois relations de phase est indépendant
du champ CAMPUS. Les deux maintiens sont des diagnostics :
accord local et compatibilité globale. Ce ne sont pas des
forces fortes ou gravitationnelles implémentées.

## Contrat et responsabilités

origo-v3.js construit un complexe carré orienté 4, 8 ou
12 faces de côté, avec bords libres ou périodiques. Les positions
ont deux coordonnées. Le tore est un quotient périodique
abstrait, pas une surface plongée dans un espace 3D.

Les quatre conditions initiales sont :
- pulse : une arête centrale reçoit une amplitude entière 0..24 ;
- gradient : A=D chi, courbure et énergie initiales nulles ;
- flat : couture périodique d'amplitude donnée, courbure locale
  nulle et circulation non contractile potentiellement non nulle ;
- zero : champ nul.

Le modèle réutilise compile, state, step, observe et gauge
de campus.js, ainsi que analyze de interactio.js. Ces deux
modules ont seulement été enveloppés pour une exposition
CommonJS ou navigateur ; les lois et les tests antérieurs
ne sont pas modifiés. Aucune copie des solveurs.

Le pas est h=1/8 ; la cadence de lecture (1, 4 ou 12 pas/s)
ne modifie pas ce pas. L'utilisateur contrôle démarrage,
pause, pas unique, réinitialisation, jauge et amortissement.
Le pas automatique est arrêté lorsque la page devient cachée
ou lors du changement de mode. Un plafond de 128 pas par
expérience borne la croissance des rationnels, pas l'évolution
mathématique possible. Les paramètres structurels réinitialisent
l'expérience ; la dissipation peut être activée en cours de route.
Le bilan et la contrainte de Gauss sont évalués à chaque pas.
L'affichage des couleurs est normalisé par le maximum courant
de la valeur absolue de B ; une couleur identique à deux temps
ne garantit donc pas une amplitude identique. Les mesures
décimales sont des approximations des fractions exactes.

Les valeurs du champ et le bilan sont calculés en BigInt.
Le fichier JSON exporté (schema=1) contient graphe, faces,
configuration, état rationnel, bilan initial et observation.
Les BigInt sont sérialisés en chaînes décimales ; l'export
ne constitue pas un import/rejeu complet des interventions.

## Hypothèses et limites

Maintien relatif / interaction forte ; maintien absolu /
gravitation ; perte / interaction faible ; champ angulaire /
électromagnétisme : correspondances proposées à confronter,
non identités physiques établies. La perte est une transmission
vers une réserve comptable, pas une disparition de l'énergie.
Le champ est celui du modèle quadratique normalisé de CAMPUS,
pas un champ électromagnétique en unités SI.
La grille ne constitue pas un mécanisme d'émergence de la
géométrie. Aucun couplage dynamique entre phases compactes,
croissance libre et connexion non compacte n'est établi.

## Qualification ciblée

Base : f431d92be5920b597ffdaceaad72fbe70bad14c4.
Node v22.16.0 :
node --test tests/codex-interactio.cjs tests/codex-campus.cjs tests/codex-origo-v3.cjs

18/18 tests réussis : 15 antérieurs inchangés et trois nouveaux.
Les trois tailles de réseau, deux topologies et douze pas
par configuration (six conservatifs, six dissipatifs) vérifient
le bilan et Gauss. Témoins gradient pur, couture plate,
invariance de jauge, fermeture RELATIO et plafond de 128 pas.

Contrôle Chromium local : chargement des scripts exacts en
ligne dans le document de test, pas manuel, lecture/pause,
dissipation, jauge, couture périodique, fermeture du cycle,
inspection d'une face, export JSON, cycle de création/destruction
de l'iframe et absence de débordement horizontal à 390 px.
Captures desktop 1280 px et mobile 390 px vérifiées.
Le serveur HTTP local a été bloqué par le navigateur et la
récupération du fichier historique complet par réseau brut
n'était pas disponible dans le conteneur. Le chargement du
contenu réel de l'iframe ELECTRA et le déploiement GitHub Pages
n'ont donc pas été qualifiés localement. Le contrat __origo et
les métriques ont été examinés dans le fichier source upstream.
Les fichiers publiés sont contrôlés par empreintes Git.

Pas de benchmark intégré, de campagne historique intégrale,
de test GPU ou de validation physique. Le Livre III, le
synopsis, l'index historique, les frameworks et leurs vendors
restent inchangés.

## Suite

Reprendre METRICUM uniquement après validation de cette
interface, puis qualifier les longueurs, aires, volumes,
sources et opérateurs métriques. Ne pas introduire de 3D
préexistante dans le générateur libre.

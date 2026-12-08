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

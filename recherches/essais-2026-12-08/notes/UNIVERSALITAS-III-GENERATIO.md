# UNIVERSALITAS III · INTERIORA II — GENERATIO

Candidat expérimental indépendant. Base : livraison locale UNIVERSALITAS-III-INTERIORA-patch.zip (voir BASE-GENERATIO.sha256). Le noyau existant de propagation, de cônes et de rencontre est étendu dans generatio.js. INTERIORA et CONSTITUTIO demeurent des témoins, pas des dépendances chargées en production. Pas de modification des dépôts ni des frameworks.

## GEN-01/02/03 — Génératrices évolutives

Un angle de stock e, de bras unitaires u_i et de poids w_i normalisés est débité une seule fois. Avec perte l, part des bras a et fraction intérieure f, E=(1-l)e, les bras reçoivent aE*w_i, le rayon intérieur (1-a)fE, et les sous-cônes (1-a)(1-f)E. Le stock non transmissible rejoint les réserves existantes. La direction du rayon intérieur est normalize(sum w_i*u_i), comme INTERIORA. Chaque bras transporte son stock indépendamment. Les sous-cônes héritent de poids normalisés à partir du stock des bras restants et du rayon intérieur, lorsque a>0. Les paramètres de symétrie s'appliquent aux génératrices sans poids hérités. Un bras ayant avancé peut donner une part b de son stock à un angle au point atteint, constitué de sa direction et d'une direction intérieure héritée (cette dernière est un guide, pas nécessairement une arête déjà matérialisée à cet endroit). Le nouveau générateur applique la même règle au pas suivant. Les fractions a,b,f sont des choix de modèle, pas des constantes physiques. Une direction dégénérée n'est pas subdivisée. À a=0, flux et réémission cyclique nuls et longueur de pas 1, le témoin INTERIORA est préservé sur les scénarios comparés.

## GEN-04/05/06 — Rencontres et circulation

Les fronts de toutes profondeurs partagent l'index de présélection et le prédicat de rencontre simultanée d'INTERIORA. Les appariements restent proportionnels, avec crédits différés. Les traces nouvelles peuvent être subdivisées aux points de rencontre appariée (pas de réarrangement des anciennes traces). Le stock des maintiens colinéaires est enregistré aux nœuds, non dupliqué. Le réseau persistant représente les extrémités rapprochées à 1e-8, les liens uniques non orientés et les stocks aux nœuds. Les traces antérieures ne sont pas des champs matériels ; leur utilisation comme routes est une hypothèse. Il ne s'agit pas d'une subdivision exhaustive des recouvrements géométriques ou croisements asynchrones. Le choix du premier nœud compatible est déterministe pour un ordre d'insertion donné ; la tolérance ne définit pas une équivalence transitive exacte.

Pour un lien i,j de degrés d_i,d_j, le transfert signé q_ij = f_c*(e_i-e_j)/max(d_i,d_j), 0<=f_c<=1, est calculé sur les stocks pré-transport puis appliqué en transaction synchrone. Les débits sortants sont bornés par e_i puisque chaque débit sortant est au plus f_c*e_i/d_i. Les contributions opposées s'annulent dans le bilan global. Le taux effectif est plafonné à 1−8 eps machine pour limiter les annulations d'arrondi. Les transferts de valeur absolue <=1e-14 du stock initial sont laissés en place, pas dissipés. Un réseau à stocks inchangés peut dormir ; les nœuds affectés, leurs liens et les changements de paramètres réactivent le calcul. La diffusion redistribue le stock des jonctions, elle ne démontre ni courant électromagnétique ni oscillation entretenue.

## GEN-07/08 — Fermeture et nouvelle génération

Union-find incrémental : la création d'un lien non redondant qui joint deux nœuds déjà reliés augmente le nombre de cycles indépendants, beta_1=E−V+C. Le graphe possède une forêt couvrante. Aux extrémités d'un lien de fermeture, un chemin dans cette forêt permet de sélectionner deux directions incidentes appartenant à un cycle fondamental. Si elles sont non colinéaires et admissibles dans le domaine, un nœud ayant un stock suffisant peut en céder une fraction c pour créer un angle. Une nouvelle génératrice est créée avec un identifiant et un cycleAnchor ; sa profondeur est la profondeur maximale incidente +1. Les chemins de cycle ne sont recherchés qu'en présence de stock admissible ; la recherche se poursuit par tranches de 20 000 visites de nœuds au maximum par pas, avec état de parcours conservé entre pas. Le choix d'une forêt, d'un ancrage et de deux bras constitue une convention algorithmique ; ni exhaustivité de tous les cycles, ni invariance par permutation de l'ordre des insertions démontrée. Un cycle de graphe ne certifie pas une cavité, une surface étanche, une enveloppe matérielle ou une autonomie physique.

## GEN-09/10 — Échelles, temps et observation

La longueur de pas est réglable entre 0,125 et 2, à vitesse de modèle unitaire et durée égale à cette longueur pour les fronts mobiles. Les allocations et la perte sont par génération, non calibrées par durée SI. Deux expériences carrées de côté 4 et 8 et de pas 1 et 2 reproduisent les mêmes états, stocks et géométries à facteur 2 après huit générations (cas de test). Ce n'est pas une loi générale d'échelle ou un modèle d'échelles simultanées. Les stocks conservés sont normalisés : actif + jonctions + frontière + dormant + réserve de perte = énergie initiale. Pas de plafond de générations. Les pas de propagation refusés au budget ne mutent ni le graphe ni l'état scientifique. Si une réémission cyclique est différée par budget après validation de la propagation, le stock reste au nœud et le laboratoire se met en pause ; le pas de propagation déjà validé n'est pas annulé. Le budget n'est pas une mesure d'octets. L'export est un rapport avec sérialisation des Map et Set ; pas d'import.

## PARSIMONIA

Les traces historiques sont conservées sans réanalyse de la géométrie à chaque génération ; le réseau est alimenté par les seules nouvelles traces et jonctions. Les fronts sont indexés localement à chaque pas ; le graphe et l'index de nœuds restent persistants. Les calculs de diffusion concernent les liens incidents aux nœuds invalidés ; une perturbation étendue peut toucher tout le réseau. Les recherches différées de cycles peuvent parcourir une composante étendue et consommer de la mémoire. L'index de fronts peut rester quadratique pour un amas dense. Le Canvas redessine les traces et les stocks visibles à chaque image. Aucune réduction intégrale par orbites, compression du graphe, qualification GPU ou optimisation totale de complexité n'est revendiquée.

## Expérience de référence

Cube côté 8, huit angles égaux, poids 1/3 par bras, perte 1,3 %, seuil 1e-5, longueur de pas 1. Part bras 20 %, génération aux pointes 25 %, part intérieure 65 % du solde, circulation 18 %, réémission cyclique 15 %. Node 22.16.0, g10 :

| Indicateur | INTERIORA (extensions à zéro) | GENERATIO |
|---|---:|---:|
| Naissances intérieures | 2132 | 4085 |
| Émissions admises des bras | 0 | 2432 |
| Générateurs aux pointes | 0 | 2120 |
| Générateurs de rencontre | 588 | 2890 |
| Générateurs de cycle créés | 0 | 41 |
| Traces (non uniques) | 6824 | 19107 |
| Nœuds du graphe | 6305 | 11144 |
| Liens uniques du graphe | 6782 | 13320 |
| Cycles indépendants | 478 | 2177 |
| Stock actif | 72,1401 % | 57,8143 % |
| Stock de jonction | 8,4730 % | 18,2696 % |
| Écart du bilan | -4,44e-16 | -2,33e-15 |

Le témoin INTERIORA trace les arêtes sans les subdiviser aux rencontres partielles ; sa topologie est donc un diagnostic d'extrémités différent de celle de GENERATIO. Ne pas attribuer toute différence de cycles au seul processus de réémission. Sans réémission cyclique (autres réglages identiques), 3932 naissances intérieures et 2146 cycles à g10. Le cumul de flux 0,113372 est une somme de transferts, pas un stock supplémentaire. Première jonction à g4 sur une arête du cube. Mesures exploratoires uniques de bout en bout noyau hors rendu : 245 ms témoin enrichi du diagnostic de graphe, 2336 ms GENERATIO, 2061 ms sans réémission cyclique ; travaux différents, pas un benchmark d'accélération. Au dernier pas de GENERATIO : 2904 fronts, 1335673 tests de présélection, 10240 liens de circulation examinés, 20000 visites de recherche cyclique. Le coût des amas denses est la prochaine priorité.

## Qualification et utilisation

Patch additif par rapport à INTERIORA et CONSTITUTIO locaux. Les fichiers de référence historiques ne sont pas remplacés. Vérifier leurs empreintes avec BASE-GENERATIO.sha256 ; copier les nouveaux fichiers à la racine du même dépôt local. `node --test tests/codex-generatio.cjs tests/codex-interiora.cjs tests/codex-constitutio.cjs` : 41/41 tests, dont 13 nouveaux. Les comparaisons du témoin reprennent l'état entier de chaque génération sur les trois géométries jusqu'à g10, hors nouveaux champs de diagnostic. Test prolongé de 200 appels sur deux fronts opposés, avec maintien puis diffusion ; pas 200 générations de croissance. Chromium : chargement du HTML autonome en mémoire, sélection du cube, g10 identique à Node, angle, changement de mode, export et largeur mobile 390 px, aucune erreur JS. Pas de validation physique, de test sur matériel utilisateur ou de qualification GPU. Le laboratoire autonome ne nécessite aucun fichier supplémentaire pour fonctionner.

## Registre

GEN-01/02/03 : implémentés, qualifiés sur cas ciblés ; poids et allocations postulés.
GEN-04 : rencontres entre profondeurs qualifiées.
GEN-05/06 : réactivation et diffusion conservative des stocks de jonction qualifiées ; pas de dynamique de champ.
GEN-07/08 : cycles topologiques et réémission depuis les ancrages qualifiés ; enveloppes fermées autonomes ouvertes.
GEN-09 : similitude sur un cas, échelles simultanées et raffinement physique ouverts.
GEN-10 : expérience prolongée de diffusion et observation, pas de mesure de plusieurs heures ni grande échelle GPU.

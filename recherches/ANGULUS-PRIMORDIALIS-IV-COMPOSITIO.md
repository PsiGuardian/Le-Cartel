# ANGULUS PRIMORDIALIS IV — COMPOSITIO

**Angle · Énergie · Symétrie · Perte · Temps**

Suite de [METRICA](ANGULUS-PRIMORDIALIS-III-METRICA.md). Recherche
géométrique autonome, indépendante du synopsis. Réutilisation des
noyaux DIMENSIO et METRICA ; rapprochement avec les conditions de
composition du [CODEX XVII](../theoremes/XVII-COMPOSITIO.md) et les
distinctions entre partition et recouvrement du
[CODEX XXVI](../theoremes/XXVI-REDISTRIBUTIO.md).
Aucune loi énergétique, force, collision ou propagation physique
n'est introduite.

## PRI-26/27/28/30/31 — Domaines et raccordements

Premier périmètre : chaîne de 1 à 128 domaines affines, faces
horizontales de largeur W et longueur H communes, mêmes subdivisions
nx,ny sur ces faces, profondeur L_i et subdivision nz_i propres à
chaque domaine. Dimensions strictement positives <= 1e6 ; subdivisions
entières 1..1000. Chaque domaine utilise la métrique DIMENSIO avec
rho=1, beta=0 et ouverture alpha_i indépendante. Les deux directions
de face sont H et V dans la notation de DIMENSIO ; pour éviter la
confusion de la lettre H avec une longueur, noter ci-après e_x,e_y
les directions fixes et e_z la direction auxiliaire dérivée.

En coordonnées de réalisation (pas en état primordial), posons
u_i=L_i*(cos(alpha_i)*e_x+sin(alpha_i)*e_z), O_0=0,
O_(i+1)=O_i+u_i. Le domaine est l'image de [0,1]^3 par

$$
P_i(s,t,r)=O_i+W s e_x+H t e_y+r u_i.
$$

Ainsi P_i(s,t,1)=P_(i+1)(s,t,0) pour tout s,t.
La compatibilité de face résulte de la construction, indépendamment
des ouvertures. Cette égalité ne garantit pas la non-intersection
des intérieurs.

Chaque état local est créé et avancé par DIMENSIO. L'ère et la durée
sont locales ; changer alpha_i conserve les paramètres, historiques
et subdivisions des autres domaines. Les origines suivantes sont
reconstruites par somme préfixe. Cette propagation de translation est
une relation géométrique de raccordement, non une vitesse de
transmission physique ; aucun temps mondial ni ordre causal physique
n'est déduit des horloges locales. L'observation reconstruit toute
la chaîne en O(D) pour D domaines. Un cache différentiel ou une
structure de préfixes dynamique reste à étudier.

## PRI-29 — Identités d'interface

Soit K=sum_i nz_i et k_global=sum_(j<i) nz_j+k_local. Pour les
indices 0<=a<=nx, 0<=b<=ny, 0<=k_global<=K, l'identifiant unique
dans cette chaîne est

$$
I(a,b,k)=(a(n_y+1)+b)(K+1)+k.
$$

Les deux faces raccordées ont le même k_global, donc les mêmes
identifiants pour tous les sommets correspondants. Le code réutilise
le même préfixe pour leurs positions ; le test vérifie l'égalité
exacte des tableaux Float64 aux interfaces échantillonnées.
Les points de couches distinctes qui coïncident au repliement
restent distincts. Les identifiants sont stables pour une chaîne
de topologie fixe, pas lors d'une insertion ou modification
arbitraire des subdivisions.

Les cellules topologiques et sommets uniques sont respectivement
nx*ny*K et (nx+1)*(ny+1)*(K+1). Les interfaces identifiées évitent
(D-1)*(nx+1)*(ny+1) occurrences de sommets en double. Les cellules
ne sont pas matérialisées.

## PRI-32 — Recouvrements

Dans cette famille, le domaine non dégénéré a une section à z fixe
qui est un rectangle de largeur W en x et de longueur H en y.
Écrivons x_i(z)=O_ix+u_ix*(z-O_iz)/u_iz pour z dans l'intervalle
de hauteur du domaine. Tous les intervalles en y coïncident.
Pour deux domaines de hauteur non nulle, un recouvrement de volume
strictement positif existe en arithmétique réelle si et seulement si
leurs intervalles en z se recouvrent sur une longueur positive
et min |x_i(z)-x_j(z)| < W sur cet intervalle commun.
La différence étant affine, le minimum absolu est zéro s'il y a
changement de signe, sinon le minimum des valeurs absolues aux deux
extrémités. Par continuité, une inégalité stricte à une extrémité
vaut également sur un voisinage intérieur de longueur positive.

Le noyau expose un diagnostic Float64 par paire : overlap,
disjoint-interiors, zero-volume ou uncertain. Une tolérance absolue
par défaut 1e-10 signale les cas proches de certains seuils.
Ce n'est pas un prédicat certifié par arithmétique d'intervalles ;
il ne garantit pas tous les cas extrêmes ou quasi dégénérés.
Un domaine replié à hauteur nulle ne contribue pas au volume
tridimensionnel, mais peut coïncider avec d'autres surfaces.
overlaps examine O(D²) paires, sans énumérer les cellules.
Aucun solveur de collision ou volume exact d'intersection général
n'est ajouté.

## PRI-33 — Mesures et absence de double comptage

Pour la mesure paramétrique de la frontière, supprimer exactement
les deux occurrences de chaque face interne :

$$
A_{\rm topo}=\sum_i A_i-2(D-1)WH.
$$

De même pour les quadrilatères, retrancher 2(D-1)*nx*ny.
Cela compte la frontière topologique avec sa multiplicité, pas
nécessairement l'aire extérieure de l'union géométrique.

Si toutes les hauteurs signées u_iz ont le même signe faible
(toutes >=0 ou toutes <=0), les intervalles de hauteur successifs
ont des intérieurs disjoints. Les domaines de hauteur nulle ont
volume nul. Le volume de l'union vaut donc sum_i V_i, où
V_i=WH*|u_iz|. Si toutes les hauteurs ont en outre un signe strict,
les interfaces sont seules communes aux domaines adjacents et
les autres domaines ne se rencontrent pas. Alors A_topo est
également l'aire extérieure. Le code ne retourne une aire
extérieure que dans ce dernier cas ; un volume d'union n'est
retourné que dans le cas monotone. Même si un cas non monotone
s'avère disjoint, le calcul d'union reste volontairement non établi.
Les preuves sont en arithmétique réelle sous les hypothèses indiquées ;
les valeurs logicielles restent numériques.

## PRI-34 — Hiérarchie

hierarchy construit un arbre binaire équilibré de groupes contigus.
Chaque nœud contient les mesures et identités agrégées de son
intervalle ; une interface commune aux deux enfants est soustraite
une fois lors de la comparaison des agrégats. Les groupes ne
sont pas de nouvelles matières superposées aux feuilles.
L'implémentation actuelle recalcule les résumés à chaque niveau,
O(D log D) pour l'arbre complet ; elle ne constitue pas encore
une génération récursive de géométries arbitraires ni un arbre
spatial accélérant les collisions.

## PRI-35 — Laboratoire

[COMPOSITIO](compositio.html) est un laboratoire HTML/SVG utilisant
dimensio.js, metrica.js et compositio.js, sans dépendance externe.
Trois domaines de dimensions de face 2 x 3, profondeurs 1, 2, 3 et
subdivisions 4 x 5 x (2,3,4). Vue de coupe X-Z, sélection d'un domaine,
durée et incrément locaux, repliement, réinitialisation, mesures et
diagnostic des recouvrements.

À alpha=(90,90,90), 180 cellules, 360 occurrences locales de
sommets, 300 identités uniques, 60 occurrences redondantes évitées,
202 quadrilatères de frontière, volume d'union 36, aire extérieure 72.
À alpha=(90,-90,90), des recouvrements de volume positif sont
détectés et les mesures d'union/aire extérieure sont non établies.

## Qualification PRI-EXP-06

Base DIMENSIO et METRICA vérifiée par SHA Git. Node v22.16.0 :
node --test tests/codex-dimensio.cjs tests/codex-metrica.cjs tests/codex-compositio-local.cjs
15/15 tests, dont six nouveaux. Contrôles :
- interfaces, égalité des identifiants et positions, états immuables,
  durées locales différentes et propagation des origines ;
- agrégats exacts de la boîte de référence et composition des groupes ;
- points distincts coïncidant au repliement, réouverture ;
- recouvrements, séparation et diagnostic incertain ;
- 125 configurations de trois angles, identités énumérées et
  comparaison des mesures à une formule indépendante sur les
  positions des extrémités. Premier essai : 14/15, formule de contrôle
  d'aire inclinée incorrecte ; corrigée à 2WH+2W*|dz|+2H*|u|.
  Aucun changement des assertions de raccordement ;
- descripteur de deux milliards de cellules sans matérialisation,
  admissions invalides.

Chromium/Playwright : ouverture des trois domaines avec durées
2,5,7, contrôle de 36/72, retournement de B, recouvrement, rejet
d'une durée nulle, réinitialisation et viewport mobile sans
débordement horizontal. Aucune erreur JavaScript observée.
La navigation HTTP locale a été bloquée par l'administrateur du
navigateur de test ; les corps exacts des trois scripts ont été
intégrés au document HTML pour le test. Le déploiement GitHub Pages
n'a pas été vérifié. Pas de campagne CODEX historique complète ni
de benchmark multidomaine, ni intégration dans les frameworks.

## Registre

| ID | État |
|---|---|
| PRI-26/27 | Chaînes affines et origines dérivées implémentées |
| PRI-28/29 | Faces conformes, identités communes qualifiées |
| PRI-30/31 | Ères indépendantes et propagation géométrique qualifiées |
| PRI-32 | Diagnostic de recouvrement ciblé ; prédicats généraux ouverts |
| PRI-33 | Mesures topologiques et union monotone qualifiées sous hypothèses |
| PRI-34 | Hiérarchie de groupes contigus ; génération spatiale générale ouverte |
| PRI-35 | Laboratoire ciblé qualifié dans Chromium |

Suite publiée : [ANGULUS PRIMORDIALIS V — CONFLUENTIA](ANGULUS-PRIMORDIALIS-V-CONFLUENTIA.md).
Étendre les raccordements à des faces orientées, aux graphes
avec cycles et aux subdivisions non conformes ; tester la
compatibilité des chemins et des transformations ; rechercher
des mesures d'union certifiées, avec invalidation locale.

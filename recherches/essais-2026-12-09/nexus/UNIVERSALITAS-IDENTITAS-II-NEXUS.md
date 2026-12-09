# UNIVERSALITAS — IDENTITAS II · NEXUS

**ANGLE · ÉNERGIE · SYMÉTRIE · TRANSMISSION · TEMPS**

## Objet et statut

Réorienter IDENTITAS après la correction de l'hypothèse : une relation oscillatoire peut traverser une région dépourvue de segments matériels. NEXUS sépare explicitement les marqueurs d'excitation et les segments matériels annotés du maillage numérique du champ unique. Ce maillage préexiste ; il n'est pas une matière, ni un deuxième champ, ni une géométrie physique émergente. Aucune liaison directe non locale entre les marqueurs n'est ajoutée. Pas d'interaction mécanique entre corps mobiles, de création de matière, de métrique dynamique, de validation électromagnétique ou gravitationnelle.

Base : IDENTITAS, patch UNIVERSALITAS-UNITAS-IV-IDENTITAS-patch.zip, et commit Le-Cartel 2b508011ea5de9f764c70d5e083b490dde1f68b9 complété par les candidats locaux UNITAS, CAMPUS RESONANS, POLARITAS, IDENTITAS. Les sources identitas.js et resonantia.js sont reproduites à l'identique pour autonomie. NEXUS ne modifie pas les noyaux précédents.

## 1. Modèle et conservation

Grille cubique ouverte, pas spatial unité. q_i et p_i forment le seul couple canonique oscillatoire. Les sommets de la grille sont des échantillons, les arêtes du stencil sont des relations numériques, les marqueurs sont des conditions initiales. L'annotation facultative de segments matériels ne modifie aucune équation. Géométrie fixe, inerties unitaires, omega0>0, kappa>=0 et beta>=0. Hamiltonien :

H = Σ_i (p_i²/2 + omega0² q_i²/2 + beta q_i⁴/4) + Σ_(i,j) kappa(q_i−q_j)²/2.

q_dot=p ; p_dot=−omega0²q−beta q³−L_k q. Dérivée de H nulle par les équations canoniques. Définir l'énergie locale e_i par l'énergie propre et la moitié de chaque énergie de lien incidente. Chaque lien est donc compté une seule fois dans H. Pour une relation i,j, J_i→j=kappa(q_i−q_j)(p_i+p_j)/2. Directement, e_dot_i=−Σ_j J_i→j, et J_i→j=−J_j→i. Pour toute région R, d(Σ_R e_i)/dt=Σ_(i hors R,j dans R) J_i→j. C'est une identité exacte en temps continu ; la qualification numérique utilise la dérivée par différence finie et le raffinement du pas. Le courant d'une sonde est calculé par les incidences locales, sans parcours global des arêtes. Le moteur pas-à-pas reste IDENTITAS, Störmer–Verlet, dont la conservation de H est approchée en temps discret. L'inversion globale (q,p)→(−q,−p) préserve H et les courants.

Sur grille uniforme infinie, dans le régime linéaire : omega(k)^2=omega0²+4 kappa Σ_a sin²(k_a/2). C'est la relation de dispersion du modèle semi-discret ; les modes de grand nombre d'onde sont dispersifs, le schéma temporel ajoute sa propre dispersion. Pas de vitesse de propagation physique universelle déduite.

## 2. Transmission, distances et reconstruction

Pour q initial non nul en un seul échantillon, p initial nul, kappa>0, arithmétique exacte, l'expansion du support de q par Störmer–Verlet est limitée à une arête par pas. Le premier terme à une distance de graphe d apparaît au pas d : par induction sur la récurrence des positions, les contributions des chemins les plus courts sont de même signe (coefficient kappa dt² positif à chaque traversée), les termes locaux n'ont pas pu atteindre un sommet plus tôt. En Float64 cela reste soumis aux arrondis et au sous-dépassement. Attention : les impulsions p peuvent dépendre d'un voisinage plus large à la fin d'un pas ; le résultat porte sur q, dans le protocole précisé. Le temps d dt n'est pas un temps de vol physique, car il tend vers zéro si dt tend vers zéro à grille fixe. Le premier signal détectable est une autre mesure, dépendant de l'amplitude, du seuil, de la fréquence et de la dispersion.

Dans le cube numérique, la distance de graphe est d_1(A,B)=Σ_a |A_a−B_a|. Choisissons six repères axiaux ±a e_x, ±a e_y, ±a e_z. Pour un point X intérieur à [−a,a]^3, d_1(X,−a e_x)−d_1(X,+a e_x)=2X_x ; idem y,z. Les coordonnées sont donc reconstruites par les différences des six distances de support. Exemple a=3, distances [7,3,5,7,7,5] : X=(2,−1,1). Cette reconstruction exploite des repères calibrés et une métrique de graphe déjà donnée ; elle ne prouve pas l'émergence de la dimension, de la métrique ou d'un référentiel absolu. Les angles peuvent être calculés à partir des coordonnées reconstruites, pas à partir d'une phase monochromatique isolée.

Expérience de transmission : grille 15³, excitation de déplacement unité d'énergie au centre ; seuil |q|≥0,001, t jusqu'à 8, dt=0,02 et 0,01, omega0=0,25, kappa=1, beta=0. Voir experience-transmission.csv. À distance axiale 4, première amplitude non nulle au pas 4 pour les deux pas temporels ; premier dépassement de seuil t=2,06 dans les deux cas. À (2,2,0), distance euclidienne sqrt(8), même distance de graphe 4, seuil 1,51 à dt=0,01. Le temps seuil n'est pas une fonction universelle de la distance ; anisotropie, dispersion et seuil doivent être contrôlés avant une métrologie physique. Frontière ouverte réfléchissante, pas de condition radiative absorbante.

## 3. Interférences intérieures

Grille 13³=2197 échantillons, rayon des marqueurs a=3, H0=12, omega0=0,25, kappa=1, beta=0 ; deux configurations par géométrie et deux pas temporels (0,02 et 0,01), t=0..8, observation chaque 0,1. Les excitations cohérentes et opposées ont q=0 et des impulsions de même valeur absolue sur les marqueurs, avec signes égaux ou alternés. La configuration progressive plus générale est accessible dans le laboratoire ; ses angles initiaux paramètrent (q,p), non des phases propres exactes d'un mode. Aucun segment matériel ni paroi dans ces essais. Résultats à dt=0,01 :

| Géométrie | Organisation | max amplitude centrale | max e_centre/H0 | max e_voisinage/H0 |
|---|---|---:|---:|---:|
| paire | cohérente | 0,103833 | 0,145759 % | 1,165797 % |
| paire | opposée | 2,36e−17 | 0,065007 % | 1,181736 % |
| octaèdre | cohérente | 0,179845 | 0,437112 % | 1,697022 % |
| octaèdre | opposée | 1,11e−16 | 0,065007 % | 1,181736 % |
| cube | cohérente | 0,322119 | 1,366458 % | 3,043873 % |
| cube | opposée | 1,89e−17 | 0,208234 % | 2,763822 % |

Le voisinage est la région centre + six voisins. Chaque maximum est échantillonné séparément ; les maxima ne sont pas nécessairement simultanés. L'erreur relative maximale échantillonnée du bilan est ~1,4152e−4 au pas 0,01 contre ~5,6633e−4 au pas 0,02. Le maximum du cube cohérent est atteint à la borne t=8 pour le voisinage : aucune affirmation sur son maximum global. Le résultat prouve le transfert d'énergie vers une région initialement vide d'excitation et la sensibilité de la sonde à l'organisation initiale. Il ne prouve pas une concentration permanente, un piège mécanique ou une nouvelle structure matérielle. Dans le témoin opposé, le nœud de q et p peut coexister avec l'énergie attribuée aux demi-liens incidents, donc e_i>0. Pour la paire symétrique, l'antisymétrie par réflexion se conserve et impose q=p=0 sur le plan médian ; pour l'octaèdre opposé, l'inversion centrale joue ce rôle au centre. Les deux géométries opposées ne définissent pas une attraction universelle. La somme des amplitudes ne constitue pas un bilan énergétique.

## 4. Contrats et reproduction

Nexus.domain({side,radius,kind,material,omega,kappa,beta}), kind ∈ {single,pair,octa,cube}; index(x,y,z), initial({stock,pattern,phase}), observe(s), current(s,subset), annotate(enabled). Le champ réutilise Identitas.model et son contrat step ; annotate ne touche qu'aux annotations ; markers et grille en lecture seule par convention. Nexus.arrivals(domain,{source,targets,dt,steps,threshold,stock}) exécute un protocole indépendant de l'état interactif. Nexus.reconstruct(distances) calcule les différences de six distances de graphe sous les hypothèses ci-dessus. Unités normalisées. Pas de boucle autonome dans le noyau ; le client pilote les pas. Pas de limite de temps logicielle imposée, historique graphique borné à 600 observations, aucune garantie de stabilité illimitée. Le solveur est O(n+m) par pas (hérité). Le courant d'une région est O(nombre d'incidences de la région). L'interface propose la rotation, zoom, coupe, énergie, amplitude signée, contrôle du temps, mesures et export JSON ; l'export représente l'état de la simulation, non un modèle électromagnétique réel.

Exécution Node 22 : `node --test tests/codex-nexus.cjs` ; `node tests/experiment-nexus.cjs > experience-nexus.csv` ; `node tests/experiment-arrivals.cjs > experience-transmission.csv`. Les 13 tests ciblés vérifient la séparation des annotations, l'absence de relation directe entre marqueurs, le transfert sans segment, le support, la reconstruction, la distinction entre distance et seuil, le nœud, les stocks, l'inversion, le courant, la convergence, la transmission nulle et les entrées invalides. Campagne historique sur le corpus UNIVERSALITAS (hors FONTIS abandonné), avec ORIGO_REFERENCE pointant sur origo-v5.2/origo-engine.js : 161 anciens + 13 nouveaux, 174/174. Les tests ciblés ont été rejoués après optimisation locale des annotations et du courant. Navigateur Chromium : chargement, contrôle temporel, coupe, mesures, reconstruction, annotations, rotation et zoom, export JSON, viewport 390 px, aucune exception JS observée. Pas de validation sur téléphone physique.

## 5. Registre

| ID | État |
|---|---|
| NEX-01 | Séparation matériau/maillage qualifiée, annotations passives |
| NEX-02 | Propagation locale sans segment matériel qualifiée dans le modèle |
| NEX-03 | Transmission entre marqueurs disjoints qualifiée ; réaction mécanique non développée |
| NEX-04 | Réglage des angles initiaux et interférences ; relation angulaire physique ouverte |
| NEX-05 | Reconstruction sur métrique de graphe calibrée ; métrique émergente ouverte |
| NEX-06 | Interférences mesurées |
| NEX-07 | Nœud central démontré par symétrie |
| NEX-08 | Transfert et concentration transitoire mesurés |
| NEX-09 | Pas de nouvelles structures matérielles |
| NEX-10 | Maintien stable non démontré |
| NEX-11 | Champ unique avec excitation locale, couplage multiscalaire physique ouvert |
| NEX-12 | Modèle qualifié dans son périmètre, pas de validation gravitation/interaction forte |

Suite : NEXUS II · NODUS — distinguer focalisation transitoire et modes stationnaires, rechercher une localisation intérieure durable alimentée exclusivement par le champ initial, mesurer le spectre et les courants, définir des critères de persistance et de stabilité, puis dériver une réaction mécanique à partir de l'énergie complète sous déformation. Ne pas imposer des liaisons matérielles, un piège ou une force attractive afin d'obtenir artificiellement la cohésion. Aucun dépôt GitHub modifié pour ce lot.

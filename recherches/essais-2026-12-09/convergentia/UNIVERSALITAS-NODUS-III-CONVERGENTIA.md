# UNIVERSALITAS — NODUS III · CONVERGENTIA

ANGLE · ÉNERGIE · SYMÉTRIE · TRANSMISSION · TEMPS

## Contrat et hypothèses
Extension de NODUS sans modification du Hamiltonien, de la topologie ni du pas Störmer–Verlet. Les échantillons de la grille sont des degrés de liberté d'un seul champ scalaire réel, pas des segments matériels. La grille cubique est fixe, ouverte et réfléchissante. Pas de champ auxiliaire, piège, force gravitationnelle, source dynamique, dissipation ou apport après t=0. L'expérience cherche à concentrer l'énergie dans une zone initialement vide. Elle utilise une préparation ciblée, et non une auto-organisation à partir de phases arbitraires. La cible n'intervient dans aucune équation du mouvement. Les résultats restent adimensionnels, non assimilables à l'électromagnétisme ou à QCD.

## Préparation par retournement temporel
Soit H=Σ(p_i²+ω₀²q_i²)/2 + βΣq_i⁴/4 + κΣ_(i,j)(q_i−q_j)²/2. Le témoin β=0 est propagé depuis une impulsion cinétique de stock 1 en une cible X, pendant T_d, avec pulsation propre de préparation ω_d (pas 0,02 ou plus petit pour finir exactement à T_d). R(q,p)=(q,−p) renverse le temps : RΦ_tR=Φ_{−t}, par invariance de H et unicité des solutions. Verlet vérifie la même relation en arithmétique exacte pour les pas admissibles, car l'ordre demi-impulsion/dérive/demi-impulsion est symétrique. Sans troncature, à paramètres identiques, la solution linéaire retournée reviendrait exactement à l'impulsion d'origine à T_d (aux erreurs d'arrondi près pour le même schéma).

Pour le candidat : on retourne p, on annule q et p dans la boule de distance de Manhattan ≤2 autour de X, puis on multiplie le reste par un facteur a>0 afin d'obtenir H=E0 dans le modèle réellement utilisé. Ainsi toute énergie locale du centre et de ses six voisins vaut zéro à t=0, demi-énergies des liaisons incluses. L'égalité A a²+B a⁴=E0, avec A>0,B≥0, admet un unique a>0 ; dichotomie. La préparation ne garantit plus le retour exact : troncature, changement de loi ou de pulsation. Le contrôle sortant garde p au lieu de l'inverser. Le témoin désordonné effectue une rotation pseudo-aléatoire indépendante de (q,p/ω_d) sur chaque site hors zone masquée, puis renormalise. Une seule graine 1 est utilisée dans la campagne ; ce n'est pas une distribution statistique.

## Échelle et invariants
À ω₀,κ et grille fixes, si (q,p) satisfait le modèle de coefficient β, alors (a q,a p) satisfait celui de coefficient β/a² ; l'énergie est multipliée par a². En effet, (β/a²)(a q)³=a βq³, tandis que les termes linéaires sont multipliés par a. Le même résultat vaut pour Verlet à pas identique (sauf arrondi). Avec préparation normalisée de même forme, les trajectoires énergétiques relatives dépendent donc du produit βE0, et non indépendamment de ces deux paramètres. Le scan préliminaire 24 cas reproduit notamment les égalités β=.5,E0=96 et β=2,E0=24. Ceci n'est pas une preuve d'un seuil de localisation ; il réduit la dimension des balayages futurs.

## Observateur autonome
Convergentia.lab réutilise Nodus.lab, expose prepare et observer. Les indices candidats sont les sites hors frontière dont l'énergie initiale ≤1e−12 H0 (tolérance numérique explicite). Tous les candidats sont suivis sur la fenêtre entière, sans privilégège de la cible. Région : rayon euclidien 1,01, soit centre et six voisins internes. Le maximum global est choisi au premier index en cas d'égalité, diagnostic déterministe seulement. Pour chaque candidat : fraction locale moyenne, minimum, maximum, proportion d'observations où il est maximum global. Critère inchangé en substance de NODUS : minimum ≥20 % et dominance ≥80 %. Pas de modification dynamique. Détection indépendante de la cible ne signifie pas que la préparation est indépendante de la cible. L'observateur ne reconnaît pas encore des concentrations multiples simultanées ; les pics non dominants peuvent être manqués. Coût par observation O(n+7m) sur rayon par défaut, m candidats admissibles. Mémoire O(n+m) hors stockage du graphe ; cache de préparation borné à quatre entrées. L'interface conserve au plus 601 observations et deux accumulations par site, par fenêtres de 10 t ; pas de limite de durée de simulation. Le diagnostic spectral mesure les passages à zéro croissants, pas un spectre complet.

## Expériences
15 expériences principales, 0≤t≤30, échantillonnage 0,1, fenêtre tardive [20,30]. ω₀=κ=1, E0=24 et β=.5 sauf témoins/variantes déclarés ; rayon masqué 2, T_d=4, ω_d=1 ; grille 13³ ou 17³ ; dt=.01 sauf raffinement .005. Toutes les cibles et leurs six voisins sont initialement vides. Préparation et propagation sont deux calculs distincts ; après t=0 la dynamique est autonome. CSV : experience-convergentia.csv. Le scan préliminaire de 24 configurations sur 9³, T=15, est conservé séparément (scan.txt), avec colonnes β,E0,T_d,pic,moyenne tardive sur [10,15],minimum tardif.

| Cas | Pic cible+voisins | t du pic | Moyenne tardive | Minimum tardif |
|---|---:|---:|---:|---:|
| Linéaire 13³ | 93,56415 % | 3,6 | 0,47048 % | 0,01074 % |
| Linéaire 17³ | 93,56415 % | 3,6 | 0,14139 % | 0,08781 % |
| Entrant β=.5 13³ | 93,42973 % | 3,6 | 0,44175 % | 0,07701 % |
| Entrant β=.5 17³ | 93,42973 % | 3,6 | 0,13391 % | 0,04931 % |
| Entrant raffiné .005 | 93,42956 % | 3,6 | 0,44171 % | 0,07721 % |
| Sortant | 4,79330 % | 5,4 | 2,12226 % | 0,94839 % |
| Désordonné ±180° | 5,33815 % | 4,0 | 0,10485 % | 0,02551 % |
| Bruit ±15° | 84,74673 % | 3,6 | 0,41621 % | 0,06876 % |
| Bruit ±45° | 46,09297 % | 3,6 | 0,26815 % | 0,03896 % |
| ω_d=.5 | 86,48859 % | 4,6 | 0,36562 % | 0,07334 % |
| ω_d=2 | 75,16433 % | 3,2 | 0,38840 % | 0,06812 % |
| T_d=2 | 49,94906 % | 3,1 | 0,61655 % | 0,21368 % |
| β=8,E0=96,13³ | 57,56012 % | 3,7 | 10,19511 % | 8,60920 % |
| Cible (1,0,0) | 93,42973 % | 3,6 | 0,23972 % | 0,09019 % |
| β=8,E0=96,17³ | 57,56012 % | 3,7 | 9,75153 % | 8,61819 % |

Le pic initial est très peu sensible au passage de 13³ à 17³ dans les candidats appariés ; les moyennes tardives des cas faibles varient, donc pas d'indépendance démontrée vis-à-vis des frontières à long terme. La perturbation de phase appliquée à t=0 n'est pas une perturbation d'une concentration déjà formée. La cible décentrée est préparée à (1,0,0) ; aucune détection tardive admissible dans cette expérience. Le candidat fort conserve le maximum global au centre pendant 100 % des 101 observations tardives des deux tailles. Pulsations cibles 3,90413 et 3,92257 > sqrt(13)≈3,60555 (borne linéaire). Ceci indique une localisation partielle hors bande sur une durée finie, non une solution périodique ni une preuve de stabilité. Aucun des 15 candidats ne satisfait le critère de 20 %/80 %. Aucun seuil énergétique critique n'est déterminé. La fréquence propre du milieu reste fixée à 1 ; ω_d est celle du témoin de préparation, pas un changement du milieu en cours d'expérience.

Erreur relative énergétique maximale échantillonnée ≈1,73854e−4 (0,0173854 %). Pour le candidat faible 13³, 9,12815e−5 à dt=.01 contre 2,28171e−5 à dt=.005, facteur ≈4 ; pic stable au raffinement. Aucune convergence spatiale ni limite continue établie.

## Reproduction et qualification
Node 22 : `node --test tests/codex-convergentia.cjs` ; `node tests/experiment-convergentia.cjs > experience-convergentia.csv` (15 essais, peut prendre plusieurs minutes selon CPU) ; ajouter un label en argument pour ne lancer qu'un cas. Le premier lancement a dépassé le délai d'exécution après 14 cas ; le quinzième a été exécuté séparément, puis ajouté au CSV. Optimisation de la construction des régions de l'observateur entre les deux exécutions, sans changement des équations ni des régions (ordre d'addition éventuellement différent aux arrondis près). `node tests/scan.cjs` pour le balayage préliminaire. Ouvrir le HTML autonome ou recherches/convergentia.html avec scripts voisins.
13 nouveaux tests, tous réussis ; 187 historiques relancés avec ORIGO_REFERENCE pointant sur le moteur de référence V5.2, en excluant le candidat FONTIS scalaire abandonné. 200/200, aucun ignoré, voir qualification-complete.log. Modules hérités identiques octet pour octet à NODUS. Chromium : chargement, diagnostic de fenêtre, candidat fort, cible décentrée, zoom/rotation, export JSON, viewport 390 px, aucune exception observée. Pas de test sur téléphone physique ni benchmark de performance 21³.

## Registre
CNV-01 : préparation des délais par temps de propagation témoin, qualifiée ; pas de synchronisation autonome.
CNV-02 : convergence des phases préparées, comparée aux témoins sortant et désordonné ; auto-organisation non démontrée.
CNV-03 : deux variantes de pulsation de préparation, influence mesurée ; spectre d'entrée complet ouvert.
CNV-04 : réduction βE0 démontrée ; seuil inconnu.
CNV-05 : focalisation en zone vide et localisation partielle observées ; constitution autonome stable non démontrée.
CNV-06 : observateur de maximum global indépendant de cible qualifié ; multi-centres simultanés ouverts.
CNV-07 : persistance du pic fort sur [20,30] ; critère énergétique non satisfait.
CNV-08 : comparaison deux tailles et raffinement temporel ; indépendance des frontières à long terme non établie.
CNV-09 : perturbation de préparation qualifiée sur une graine, perturbation après formation ouverte.
CNV-10 : transmission entre centres émergés non testée.
CNV-11 : coexistence de l'excitation localisée et du champ étendu observée dans le candidat fort ; pas d'identification aux maintiens physiques ni preuve de mode global stable couplé.
CNV-12 : qualification numérique et contre-exemples documentés ; 200 tests. Pas de publication GitHub.

## Suite — CONVERGENTIA II · CAPTURA
Chercher la capture énergétique plutôt que la simple focalisation. Explorer βE0, profils et durée de paquets entrants, mécanismes de redistribution spectrale dans le Hamiltonien unique. Vérifier transfert et fuite par bilan local, suivre les candidats sur fenêtres plus longues, domaines plus grands et plusieurs graines, perturber à temps fixé en documentant le travail de l'intervention, distinguer stabilité orbitale et persistence finite. Détecter plusieurs centres indépendamment d'une cible, confronter leurs interactions et l'organisation globale. Aucun piège, amortissement ou nouvelle force imposés.

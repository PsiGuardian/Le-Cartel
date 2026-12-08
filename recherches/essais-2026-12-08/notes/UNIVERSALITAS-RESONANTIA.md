# UNIVERSALITAS — OSCILLATIO II · RESONANTIA

## Objet et statut
Laboratoire expérimental indépendant d'ORIGO : modes propres sur graphe géométrique fixe. ANGLE–ÉNERGIE–SYMÉTRIE–TRANSMISSION–TEMPS. Transmission conservative, dissipation non imposée. Pas de validation d'une théorie de la gravitation.

## Base et contrat
Base : AUTONOMIA distribué avec GRADIENTIA ; témoin analytique OSCILLATIO et observateur DETECTIO repris à l'identique depuis le chantier local DETECTIO. Les SHA-256 sont fournis. Le graphe d'ORIGO est lu sans mutation ; les stocks de propagation, les pertes et les réserves sont exclus du Hamiltonien expérimental. Une excitation normalisée indépendante de stock 1 est fournie à t=0. Pas de conversion physique démontrée entre les deux stocks. Les jonctions, non les segments eux-mêmes, portent une coordonnée scalaire q et une inertie unitaire. Les arêtes constituent les liens du couplage.

`Resonantia.graph(points,edges,meta)`, `preset(kind,n)`, `fromOrigo(state,{limit,start})`, `model(graph,{base,contrast,coupling,frequencies})`, `model.excite({kind,index,stock,displacement,velocity})`. L'excitation fournit `sample(t)`, `spectrum(i)`, `meanSquare()`. Toutes les fréquences sont en cycles par unité de temps du modèle. Géométrie : 1–64 sommets. Import BFS depuis une jonction, avec arêtes induites et nombre des liens coupés ; frontière libre aux coupures. L'analyse ne couvre pas le réseau entier. Les modes du fragment peuvent différer de ceux de la composition totale. Pas de mise à jour du graphe pendant une expérience.

## Modèle mathématique
Pour un graphe non orienté, k_ij=k>=0, omega_i=2*pi*f_i>0 :

H = (1/2) sum_i (p_i²+omega_i² q_i²) + (1/2) sum_{i<j} k_ij(q_i-q_j)².

q'=p ; p'=-Kq ; K=diag(omega_i²)+L_k. En dérivant H, les termes s'annulent exactement. La matrice est symétrique définie positive, donc admet une base orthonormale de modes et des valeurs propres positives. Pour chaque mode, Q_j(t)=Q_j(0)cos(sqrt(lambda_j)t)+P_j(0)sin(sqrt(lambda_j)t)/sqrt(lambda_j). L'énergie modale est constante. Les échanges d'énergie locale sont des interférences de modes, sans transfert non linéaire entre modes propres. Chaque énergie d'arête est répartie à moitié entre ses extrémités, donc la somme locale est exactement H (à l'arrondi près).

Borne : min_i f_i <= f_mode <= sqrt(max_i(omega_i²+2 sum_j k_ij))/(2*pi), par positivité du Laplacien et disques de Gershgorin. Ce sont des bornes du modèle, pas des limites universelles de fréquence. La fréquence propre locale est posée, non dérivée : f_i=f_base*(1+contrast*(L_ref-L_i)/(L_ref+L_i)), L_i longueur moyenne incidente, L_ref médiane des longueurs d'arête. Pour deux jonctions, rapport réglable indépendamment. Cette loi expérimentale est bornée pour 0<=contrast<1. Pas d'identification aux fréquences électromagnétiques physiques.

Jacobi cyclique sur matrice dense, résidus et orthogonalité contrôlés. Le spectre est recalculé seulement lors de la reconstruction ; les observations temporelles utilisent la solution analytique modale. Coût dense, O(n^3) par balayage et O(n²) par échantillon complet ; la sonde utilise O(n). Les groupes de fréquences numériquement dégénérées sont traités ensemble pour la moyenne temporelle de q² (tolérance relative 1e-11). Les modes individuels d'un sous-espace dégénéré dépendent du choix de base. Aucune rigidité ou attraction n'est induite par les nœuds RMS : ils ne représentent pas des pièges matériels.

## Sonification
Synthèse originale du signal scalaire à une sonde, somme des composantes cos/sin avec phases au temps de lecture. Un seul facteur de transposition pour toutes les fréquences : min(220/f_min,3000/f_max) ; volume borné à 0,18 en amplitude numérique, fondu d'entrée/sortie. Audio indépendant de l'état scientifique, déclenché par l'utilisateur. Web Audio, 4 s. WAV livré séparément : g4, 64 jonctions BFS, contraste 0,6, k=4, sonde 1, impulsion locale, durée 6 s, mono PCM16 44100 Hz. Ce signal n'est pas un son physique de la matière.

## Résultats reproduits
Deux jonctions, k=4, excitation de la première, stock total 1, 10001 échantillons entre t=0 et t=100 à pas 0,01. Maximum de la part de H attribuée à la seconde (demi-énergie d'arête comprise) :

| f1 | f2 | maximum | temps |
|---|---|---|---|
|1|1|0.9978788927357354|67.25|
|1|1.1|0.5297842504204843|71.38|
|1|1.5|0.08377284913047185|62.17|
|1|2|0.056299087325967334|93.53|

Fragment ORIGO g4 : 1660 jonctions totales, 64 retenues, 63 liens internes, 77 coupures, f=1 à 2.3365733602164918 pour contraste 0,6, borne haute 3.116668380376881. Résidu relatif max 1.89444e-14 ; erreur d'énergie absolue max 1.13243e-14 sur 1000 instants (pas 10,13). Chaîne 5, mode 2 : nœud central, moyenne q²=2.35e-33 (arrondi numérique).

## Qualification
`node --test tests/*.cjs` : 12 tests DETECTIO/OSCILLATIO repris + 13 RESONANTIA. Comparaison oracle analytique à deux oscillateurs, spectres chaîne/anneau/cube, conservation 10000 instants, découplage, désaccord, nœud stationnaire, dégénérescence, synthèse, import sans mutation, similitude, validation. Chromium : chargement HTML autonome, pause, import, mode, affichage RMS, largeur mobile 390px, export JSON, chemin audio (tampon 176400 échantillons à 44100 Hz, amplitude max ~0.18), arrêt, aucune erreur JS observée. Le son réel sur haut-parleurs n'a pas été écouté par l'assistant.

## Registre
- RES-01 : fréquences locales posées aux jonctions, pas encore déduites des segments.
- RES-02 : couplage linéaire par arêtes, qualifié.
- RES-03/04 : phases et interférences, qualifiées ; synchronisation auto-organisée non démontrée.
- RES-05 : modes stationnaires, qualifiés.
- RES-06 : nœuds de vibration identifiés ; stabilité mécanique non démontrée.
- RES-07 : maintien de l'énergie oscillatoire ; pas de maintien de géométrie émergent.
- RES-08 : échanges locaux par superposition ; conversion de fréquences non linéaire non implémentée.
- RES-09/11 : fragment et modes collectifs/locaux ; couplage multiscalaire dynamique à développer.
- RES-10 : modèle fermé sans source après initialisation, qualifié.
- RES-12 : aucune gravitation reproduite ; reste ouvert.

Prochaine étape : éprouver une géométrie mobile avec énergie de déformation et couplage dépendant de l'angle, issus d'un Hamiltonien unique. Vérifier la réaction moyenne et ses dérivées, les équilibres stables, la conservation de l'énergie totale et les expériences négatives. Ne pas ajouter une attraction indépendante pour obtenir artificiellement le résultat. Puis généraliser au graphe croissant et tester des prédictions comparables à la gravitation.

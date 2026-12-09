# UNIVERSALITAS — CONVERGENTIA II · CAPTURA

ANGLE · ÉNERGIE · SYMÉTRIE · TRANSMISSION · TEMPS

## Objet et contrat
Extension d'observation de CONVERGENTIA, sans modification des cinq modules hérités ni de l'Hamiltonien. Le champ est l'oscillation elle-même ; aucun champ auxiliaire, liaison matérielle, piège, amortissement ou force ajoutés. Domaine cubique fixe et réfléchissant, unités adimensionnelles, propagation locale. Le maintien recherché est une localisation durable d'énergie, pas une cohésion mécanique. La préparation initiale est ciblée par retournement temporel, non une synchronisation spontanée.

## Invariant et bilan de capture
H = Σ_i (p_i²/2 + ω₀²q_i²/2 + βq_i⁴/4) + κ Σ_(i,j)(q_i−q_j)²/2, sur grille unitaire. Pour a>0, (q,p,β,E) → (aq,ap,β/a²,a²E) conserve les fractions énergétiques et la trajectoire normalisée à paramètres et forme initiale normalisée identiques. βE est le paramètre de balayage, non un seuil universel. Le même invariant vaut pour l'intégrateur Verlet à pas identique (hors arrondis).

Avec partage égal de l'énergie de chaque relation entre ses extrémités, le courant orienté J_ij = κ(q_i−q_j)(p_i+p_j)/2 est antisymétrique. Pour une région R fixe, soient J_in = somme des parties positives des courants entrants et J_out = somme des valeurs absolues des courants sortants. En sommant les bilans locaux, les arêtes internes s'annulent : dE_R/dt = J_in−J_out. D'où E_R(T)−E_R(0) = ∫J_in dt−∫J_out dt. Les courants bruts peuvent dépasser H par recirculation. Ils ne constituent pas une énergie nouvelle ; seul le bilan net est un transfert. L'intégrale expérimentale est évaluée par trapèzes sur échantillons espacés de 0,1. La perturbation à t=30 scinde explicitement l'intégrale au saut.

## Observateurs et interventions
- `Captura.lab(options)` réutilise Convergentia.lab. `prepare({targets,stock,...opts})` conserve strictement la préparation simple. Pour plusieurs cibles (1 à 4), somme les états préparés, annule q et p dans l'union des boules topologiques de rayon cut (≥2), puis normalise l'énergie totale. Pas de source entretenue. Cibles multiples distinctes ; excitation directe multiple refusée. Chaque voisinage cible (centre + voisins) commence vide, demi-énergies des arêtes incluses. Une interférence peut modifier la répartition des stocks ; aucune addition naïve des énergies individuelles.
- `detector(s0,{threshold=.2,dominance=.8,minPeak=.002,maxCenters=8})` teste les maxima locaux parmi les sites internes dont le voisinage était initialement vide à 1e−12 H0 près. Rang par énergie locale, départage déterministe des égalités par indice, suppression des chevauchements de voisinages, plafonnement du nombre de centres affichés. Chaque candidat fixe est suivi sur toute la fenêtre, minimum/moyenne/maximum du voisinage et proportion de présence parmi les maxima admissibles retenus. Critère : minimum ≥20 % de H et présence ≥80 %. Ce critère est plus permissif en dominance que le maximum global unique de CONVERGENTIA ; les résultats ne sont pas strictement comparables. Pas de suivi d'identité de centre mobile, pas de détection exhaustive si plafonnement atteint. Critère descriptif, non condition physique universelle. O(n + m log m) par observation sur grille de degré borné, m maxima candidats au plus ; mémoire linéaire.
- `flux(s,indices)` mesure les flux bruts et net ; `reverseLocal(s,indices)` inverse p dans la région, sans modifier q, x ou H instantanément. Intervention ponctuelle externe, non évolution autonome. Puis reprise du même moteur. Ne prouve pas une stabilité orbitale ; test de sensibilité à une perturbation finie d'énergie constante.
- `Captura.spectrum(samples,dt)` retire la moyenne du signal q, applique Hann et calcule une DFT positive avec correction du doublement sauf Nyquist. Résolution 2π/(N dt), coût O(N²), utilisé sur une fenêtre bornée ; rapporte la fraction de puissance du signal au-delà de la bande linéaire, NON la fraction d'énergie hamiltonienne de modes non linéaires. Fuite spectrale, échantillonnage et harmoniques influencent le résultat. Énergie modale exacte non définie par cette DFT.

## Expériences reproductibles
11 essais, ω₀=κ=1, fenêtre tardive [40,50], préparation de durée 4 sauf variantes 3/5. E0=96, β=8, dt=.01, côté 13 sauf variantes déclarées. Deux foyers (−2,0,0)/(2,0,0) : E0=192, métriques de flux et signal de la première cible, détection de maxima simultanés sur le domaine entier. `experience-captura.csv` fournit les 11 lignes, intégrales des flux, erreur énergétique échantillonnée et intervention. Toutes les régions cibles commencent à énergie nulle. Aucune excitation durant les essais libres.

| Cas | Pic | Moyenne [40,50] | Minimum [40,50] | Présence cible |
|---|---:|---:|---:|---:|
| βE=0 | 93,5642% | 0,9280% | 0,1246% | 46,53% |
| βE=192 | 77,9576% | 0,3760% | 0,0209% | 31,68% |
| βE=384 | 70,0876% | 0,7274% | 0,1243% | 52,48% |
| βE=768 | 57,5601% | 1,9281% | 0,5569% | 78,22% |
| βE=1536 | 41,0509% | 2,1496% | 0,3202% | 94,06% |
| préparation 3 | 54,2746% | 1,0287% | 0,6081% | 68,32% |
| préparation 5 | 52,8133% | 2,6788% | 1,2941% | 100% |
| 17³ βE=768 | 57,5601% | 9,6281% | 8,8812% | 100% |
| inversion locale t=30 | 57,5601% | 2,2665% | 0,0759% | 64,36% |
| deux cibles | 30,3802% | 1,2680% | 0,7224% | 33,66% |
| dt=.005 | 57,5663% | 1,9396% | 0,5592% | 77,23% |

Aucun candidat ne satisfait le seuil descriptif de maintien sur cette fenêtre. L'accroissement de βE ne donne pas une transition monotone vers la capture ; l'énergie disponible pour la focalisation baisse. Le candidat 17³ conserve environ 9,63% en moyenne jusqu'à 50 et 8,88% au minimum ; dépendance forte à la taille du domaine en régime tardif. Le candidat 13³ laisse repartir 81,3134 unités sur 82,2658 entrées brutes ; bilan net 0,9524, variation locale 0,9554. 17³ : 79,1031 entrées, 69,3748 sorties, net 9,7283, variation 9,7300. Erreur intégrale absolue maximale sur les onze cas ≈0,01139 (cas à deux cibles, H0=192). L'erreur relative d'énergie maximale échantillonnée sur les onze cas est 1,867e−4 (0,01867%). Raffinement du cas 13³ βE=768 : erreur maximale 1,7385e−4 contre 4,3275e−5 ; pic et moyenne proches. Pas de raffinement spatial.

Spectre de la première cible sur [40,50] : 17³ βE=768, pic DFT 3,73259 et puissance hors bande 93,73%, contre pic 2,48839 et 17,45% sur 13³. Résolution ≈0,6221 ; ne pas assimiler aux pulsations exactes ni à l'énergie des modes. Le cas βE=1536 a 43,45% de puissance hors bande sans capture qualifiée. Le cas deux cibles détecte jusqu'à deux maxima locaux disjoints admissibles dans la fenêtre tardive, non deux structures stables. Un maximum détecté peut être décentré, et la seule présence de deux maxima ne prouve ni interaction entre structures ni existence autonome. L'intervention conserve H exactement à la précision calculée (travail mesuré nul) mais modifie le minimum et le taux de présence ; aucun test de stabilité asymptotique.

## Qualification
Node 22.16 : `node --test tests/codex-captura.cjs` (10/10). `node tests/experiment-captura.cjs > experience-captura.csv` ; un label en argument permet une exécution isolée. Les 11 cas ont été exécutés séparément puis réunis dans l'ordre du script. Campagne historique sur les distributions précédentes avec ORIGO_REFERENCE pointant sur origo-v5.2/origo-engine.js, hors FONTIS abandonné : 200 historiques + 10 nouveaux, 210/210, zéro ignoré. Les cinq modules hérités sont identiques à CONVERGENTIA (cmp). Chromium : chargement autonome, pas manuel, inversion, préparation double, retour candidat, export JSON, viewport 390px sans débordement, aucune exception observée. Pas de test mobile physique. Pas de preuve de convergence spatiale ni de stabilité illimitée.

## Registre
CAP-01 invariant réutilisé ; CAP-02 seuil de capture non trouvé ; CAP-03 durées 3/4/5 comparées ; CAP-04 diagnostic spectral, pas de bilan modal non linéaire ; CAP-05 focalisation puis fuite observées ; CAP-06 bilan analytique et mesures ; CAP-07 observateur multimaxima qualifié (contrôle synthétique et essai double) ; CAP-08 prolongement t=50, aucune capture qualifiée ; CAP-09 inversion locale à t=30, sensibilité mesurée ; CAP-10 interaction entre structures non démontrée ; CAP-11 localisation partielle et signal hors bande observés, identification gravité/QCD ouverte ; CAP-12 210 tests et limites documentées.

## Suite — CAPTURA II · APERTURA
Éliminer les retours de frontière par domaine élargi et observer les flux sortants dans un bilan global conservatif (pas de dissipation masquée). Distinguer capture locale, énergie transportée et réflexions ; mesurer la convergence à taille croissante et sur fenêtres prolongées. Tester les préparations qui étalent les arrivées avec énergie initiale identique, la réponse des concentrations à de faibles signaux incidents, et rechercher un mode localisé périodique stable avec analyse de perturbations. La gravitation et l'interaction forte ne sont pas démontrées par ce modèle.

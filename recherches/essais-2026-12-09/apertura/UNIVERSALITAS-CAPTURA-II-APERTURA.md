# UNIVERSALITAS — CAPTURA II · APERTURA

ANGLE · ÉNERGIE · SYMÉTRIE · TRANSMISSION · TEMPS

## Objet et autorité
Suite de CAPTURA, base Git `edb8a4c359681ac01b66cb7684623ad67a0252cc`. Le champ est l’oscillation elle-même ; pas de champ auxiliaire ni de segment matériel. L’Hamiltonien d’IDENTITAS/NEXUS est inchangé :

H = Σ_i (p_i²/2 + ω₀²q_i²/2 + βq_i⁴/4) + κ Σ_(i,j)(q_i−q_j)²/2.

Grille cubique unitaire, temps et énergie normalisés, géométrie fixe. Identitas.step reste le seul intégrateur temporel. Identitas.grid/model admettent maintenant les côtés impairs jusqu’à 41 (68 921 sites) et le chemin statique de evaluate réutilise les coefficients d’arête et le degré maximal compilés. Aucun changement de force, pas ou ordre des additions sur le chemin statique antérieur ; test différentiel bit à bit sur 100 pas. Captura.flux est extrait en fonction pure et son API locale conservée, afin de réutiliser le bilan. Les quatre autres modules hérités (resonantia, nexus, nodus, convergentia) sont inchangés octet pour octet. Le nouveau module Apertura gère l’extension et les observations ; Periodica est un calculateur d’états initiaux périodiques approchés, pas un intégrateur concurrent.

## APE-01/02/03 — Extension et conservation
L’état initial commun provient de la préparation CAPTURA sur 13³, avec q et p annulés sur la couche la plus externe avant normalisation énergétique. Dans toutes les tailles comparées, le même état est plongé par coordonnées entières dans une grille plus large, les nouveaux sites recevant q=p=0. Les fractions sont rapportées à H₀, et non à H(t). La préparation est ciblée, non spontanée ; la troncature externe change légèrement les conditions initiales par rapport à CAPTURA.

Pour une extension d’une grille G vers G′ conservant toutes ses anciennes arêtes et leurs coefficients, les nouveaux sites n’ont initialement ni énergie cinétique ni énergie propre. Seules les nouvelles arêtes traversant l’ancienne frontière peuvent modifier H :

ΔH = W_ext = (κ/2) Σ_(i,j)∈∂G q_i², i ancien, j nouveau.

Le calcul compte chaque arête, y compris les deux ou trois incidences des sites sur les arêtes et sommets du cube. Si q=0 sur l’ancienne frontière, W_ext=0 exactement dans le modèle ; sinon l’extension ajoute un travail positif, explicitement enregistré. Aucune soustraction compensatoire artificielle. En mode adaptatif, observation toutes les 0,2 unités de temps, extension de 8 sites par côté dès que l’énergie des deux dernières couches dépasse 10⁻⁵ H₀ (budget 41³). Ce seuil ne garantit pas une frontière transparente. Des réflexions restent possibles, en particulier après saturation du budget. Le domaine étendu préserve la dynamique locale, mais n’est pas une construction d’espace infini.

Contrôle indépendant : une couche absorbante numérique externe de largeur 5 sur 25³, appliquée après Verlet : p′_i=e^(−γ_i Δt) p_i avec γ_i=1,5[max(0,(||x_i||∞−(h−5))/5)]², h demi-côté. On crédite au réservoir R exactement Σ_i(p_i²−p′_i²)/2 ; aucune modification de q à ce sous-pas. La perte est une transmission vers un registre extérieur, pas une disparition du bilan. Ce registre ne rétroagit pas et ne représente pas un champ physique. Cette couche n’est ni une condition parfaitement absorbante, ni la loi fondamentale du champ. Pour une impulsion extérieure ponctuelle p→p+δ, le travail est W_inc=((p+δ)²−p²)/2. Le bilan étendu vérifié est H+R−W_ext−W_inc≈H₀ (erreur Verlet et arrondi ; les sous-pas de transfert ont leur bilan exact algébrique).

## APE-04/05/06 — Expériences de convergence
Paramètres communs : ω₀=κ=1, β=8, H₀=96, préparation de durée 4, fenêtre tardive [30,40], Δt=0,01 sauf témoins directs et raffinement. Fractions dans le voisinage topologique de rayon 1 (7 sites). Les courants bruts de CAPTURA sont intégrés par trapèzes au pas d’observation 0,2 ; erreur absolue de bilan local au plus 0,0481 dans ces essais (hors variations d’arrondi). Les fractions sont calculées sur H₀, une pointe légèrement supérieure à 100 % dans le témoin direct reflète l’erreur numérique, pas une création d’énergie. Tous les candidats de convergence ciblée, sauf témoins directs, commencent à énergie centrale nulle.

| Candidat | Pic | Moyenne [30,40] | Minimum [30,40] | Dominance cible |
|---|---:|---:|---:|---:|
| 13³ | 57,1048 % | 5,1292 % | 2,5459 % | 82,35 % |
| 17³ | 57,1047 % | 8,6020 % | 8,0908 % | 100 % |
| 25³ | 57,1047 % | 8,6812 % | 8,3527 % | 100 % |
| 33³ | 57,1047 % | 8,6807 % | 8,3642 % | 100 % |
| adaptatif 13→41³ | 57,1047 % | 8,6806 % | 8,3643 % | 100 % |
| absorbant 25³ | — | 8,6810 % | 8,3610 % | — |
| linéaire 33³ | 93,5643 % | 0,0443 % | 0,0209 % | 0 % |
| deux préparations 3/5 (25³) | 58,2254 % | 0,0308 % | 0,0045 % | 0 % |
| deux cibles ±2 (25³), H₀=192, mesure première | 30,1539 % | 0,2267 % | 0,0540 % | 0 % |
| raffinement 17³, Δt=.005 | 57,1093 % | 8,6008 % | 8,0875 % | 100 % |

Sur 33³ à t=40, 88,8126 % de H₀ sont hors du cube central 9³ ; la couche extérieure contient encore 23,9051 %. L’extension adaptative effectue quatre agrandissements, travail total 2,8647632e−5 unités sur 96 ; couche externe finale 15,9473 %. Le contrôle absorbant exporte 80,2814 % et ne laisse que 0,1234 % dans les deux couches externes finales. Les moyennes 25³/33³/adaptatif/absorbant concordent à ~0,0007 point de pourcentage sur la fenêtre testée. Cela fournit un contrôle de sensibilité aux frontières, pas une preuve d’indépendance dans tout régime ni de stabilité illimitée. La fraction minimale reste inférieure au seuil descriptif 20 % de CAPTURA. Le raffinement 17³ réduit l’erreur énergétique max de 1,4528e−4 à 3,6485e−5, ~facteur 4 ; variation moyenne de la rétention ~0,0012 point. Aucune étude de raffinement spatial (espacement unitaire).

Le témoin direct sur 25³ avec Δt=.005 garde 99,3564 % en moyenne tardive. Une impulsion de p=0,1 ajoutée au site (3,0,0) à t=20 ajoute un travail 0,0045935 ; moyenne tardive 99,3564 %. C’est une excitation préparée, non la naissance d’un centre autonome.

## APE-07/08/09 — Recherche d’un mode périodique approché
La condition de maintien n’implique pas seulement un ralentissement de la dispersion. Nous recherchons une trajectoire périodique non nulle de la même équation, avec fréquence ω=6 supérieure à la borne linéaire √13. Sur le cube 7³, nous imposons la symétrie cubique (permutations et réflexions des coordonnées, 20 orbites) et la symétrie temporelle paire et demi-période opposée. C’est une construction contrôlée d’état initial, pas une preuve de morphogenèse ou de sélection spontanée.

q_i(t) ≈ Σ_(h=0..L−1) a_(i,h) cos[(2h+1)ωt].

En projetant (q̈_i+ω₀²q_i+βq_i³+κΣ_(j∼i)(q_i−q_j)) sur les harmoniques retenues, on obtient un système algébrique. La quadrature uniforme de 4(2L−1)+4 points évite l’aliasing de la projection du polynôme cubique dans la base retenue. Newton avec pivot partiel et recherche linéaire résout le système, par continuation de κ=0 à 1 en 8 incréments. Le défaut de l’équation complète, y compris les composantes omises, est mesuré indépendamment aux points de quadrature par Identitas.evaluate. Le défaut maximal échantillonné n’est pas une borne certifiée sur le temps continu. Le champ initial est plongé dans 17³, travail d’extension ~2,6e−8, puis intégré avec 512 pas par période. Le retour relatif est la norme euclidienne de (q,p)−(q₀,p₀) divisée par celle de (q₀,p₀) ; elle mesure un retour à phase fixée, pas la distance à l’orbite modulo déphasage.

| Harmoniques | Défaut complet échantillonné | Retour à 1 période | Retour final | Minimum énergie locale / H₀ |
|---|---:|---:|---:|---:|
| 3, 20 périodes | 0,159157 | 0,001466 | 0,029320 | 99,92768 % |
| 7, 40 périodes | 1,0460e−6 | 0,000219 | 0,008740 | 99,92770 % |
| 7, 40 périodes, incident à 20 | 1,0460e−6 | 0,000219 | 0,035158 | 99,92684 % |

Énergie du témoin à sept harmoniques ~67,896263 unités, période 1,04719755, résidu projeté ~2,34e−12 ; erreur énergétique relative max ~3,344e−5. L’impulsion incidente au site (4,0,0) ajoute 0,00499997 unité, comptée dans le bilan. Un état approché périodique très localisé est donc accessible dans ce modèle, et résiste à cette petite perturbation sur les 40 périodes observées. La stabilité spectrale (multiplicateurs de Floquet), orbitale, non linéaire et dans un domaine infini n’a pas été démontrée. Le choix de fréquence et de symétrie appartient au protocole de recherche ; aucune force de confinement supplémentaire n’est introduite. Les résultats négatifs de convergence et positifs de construction périodique ne sont pas contradictoires : une solution localisée approchée peut exister sans être atteinte par ces préparations.

## Reproduction et qualification
`node --test tests/codex-*.cjs` : 79 tests dans cette distribution (64 hérités d’IDENTITAS à CAPTURA plus 15 APERTURA ; voir journal exact). Campagne totale : 210 historiques (dont 64 réexécutés sur les modules actuels), 15 nouveaux, 225/225, zéro ignoré. ORIGO_REFERENCE pointe vers l’origo-engine.js de V5.2 dans le corpus historique. `node tests/experiment-apertura.cjs` ; étiquette facultative pour exécution isolée. `node tests/experiment-ouverture.cjs sponge` ; `node tests/experiment-periodica.cjs [three|seven|incident]`. CSV principaux : experience-apertura.csv, sponge.csv, experience-periodica.csv. Le témoin périodique est un calcul à part, non un résultat de capture. Chromium : chargement autonome, extension automatique et manuelle, impulsion incidente, candidat périodique, coupe centrale, projection 3D, zoom, export JSON, viewport 390px, aucune exception observée. Pas de test mobile physique ni de test prolongé sur matériel contraint. Le premier essai UI attendait à tort un agrandissement manuel à 21³ après un agrandissement automatique ; assertion rectifiée et vérifiée. Le premier raffinement 25³ n'a pas donné de ligne de mesure exploitable et a été remplacé par le contrôle à 17³ au même horizon. Le corpus contient uniquement les mesures terminées.

## Registre
APE-01 extension qualifiée ; APE-02 sensibilité aux frontières réduite sur fenêtre finie, transparence parfaite ouverte ; APE-03 bilan étendu démontré et mesuré ; APE-04 dispersion/capture distinguées ; APE-05 préparations 3/5 comparées ; APE-06 capture partielle, pas de capture qualifiée au seuil 20 % ; APE-07 témoin périodique approché ; APE-08 persistance et retour observés, stabilité ouverte ; APE-09 petite impulsion testée ; APE-10 deux foyers préparés non autonomes, interaction entre structures autonomes ouverte ; APE-11 organisation locale dans un champ unique, identification gravité/QCD non démontrée ; APE-12 qualification et publication avec versions identifiables.

## Suite proposée — APERTURA III · STABILITAS
Rechercher la stabilité orbitale et les mécanismes de transition vers la branche périodique : continuation en fréquence et énergie, correction temporelle (shooting), perturbations non symétriques, spectre de Floquet, sensibilité au domaine, capture par paquets entrants et transfert entre deux modes localisés. Distinguer une solution préparée d’une organisation qui émerge sans ciblage. Aucune déduction d’attraction universelle ou de confinement QCD à ce stade.

# INTERACTIO PRIMORDIALIS II — CAMPUS

**ANGLE — ÉNERGIE — SYMÉTRIE — PERTE — TEMPS**

Suite de [RELATIO](INTERACTIO-PRIMORDIALIS.md), recherche
candidate du Livre IV — UNIVERSALITAS. Le Livre III et
ELECTRA restent inchangés. Réutilisation de la validation
du graphe et de l'analyse des cycles de RELATIO.
Les quatre correspondances proposées par l'auteur restent
des hypothèses physiques, non des identités démontrées.

## INT-05/06 — Surfaces et champ de relations

Compiler un graphe orienté fini et des faces identifiées,
chacune donnée par un cycle simple fermé d'arêtes signées.
Noter D l'incidence sommet-vers-arête (gradient),
C l'incidence arête-vers-face (circulation).
Chaque ligne de C est la chaîne de bord orientée d'une face.
L'annulation télescopique établit CD=0.
Avec les produits scalaires euclidiens des cochaînes,
C^T est l'adjoint et D^T C^T=0.

Deux représentations distinctes sont conservées :
- holonomy : angles compacts Z/MZ de RELATIO, circulation
  C a modulo M et compatibilité de tous les cycles ;
- dynamique quadratique : potentiels A rationnels relevés,
  sans identification modulo M, champ B=C A et variable E
  sur les arêtes. Les unités sont choisies par l'appelant.

L'invariance sous A'=A+D chi résulte de CD=0. Dans le
modèle compact, les holonomies de face et de cycle sont
invariantes sous la jauge de RELATIO.
Une connexion faite seulement de différences de phases
ne peut engendrer de circulation locale non nulle.
La courbure locale nulle n'implique pas que toute holonomie
globale soit nulle : exemple du tore carré périodique 4x4,
relations 15 unités sur la couture horizontale, zéro ailleurs.
Toutes les faces ont une circulation nulle mais un cycle
horizontal non contractile a une circulation de 15 unités.
Cette configuration a aussi une énergie quadratique nulle
dans le modèle relevé si E=0.

Le passage compact -> relevé n'est pas canonique : ajouter
M à une seule relation laisse sa valeur compacte identique
mais peut changer B et l'énergie. CAMPUS ne déduit donc pas
l'énergie d'un angle défini seulement modulo M.
Ce n'est pas un modèle compact de Wilson.

## INT-07/08 — Dynamique et bilan exact

Choix explicite d'une énergie semi-discrète normalisée :
H=(||E||²+||B||²)/2. Le modèle continu en temps est
A_dot=E, E_dot=-C^T B, B_dot=C E.
E est ici l'opposé du champ électrique dans la convention
usuelle de potentiel vecteur en jauge temporelle ; ce sont
des cochaînes normalisées, pas des valeurs SI calibrées.
La dérivée de H est -<E,C^T B>+<B,C E>=0.
D^T E est invariant puisque D^T C^T=0.

Pour h=1/q, q entier strictement positif (8 par défaut),
choisir un pas décalé impulsion puis dérive :
E'=E-h C^T B,
A'=A+h E', B'=B+h C E'.
E est au demi-pas précédent, A et B au pas entier.
Le bilan exactement préservé par cette méthode est
H_h=(||E||²+||B||²-h<E,C^T B>)/2,
et non la somme naïve H évaluée à ces instants décalés.
Preuve : substitution de E' et B' dans H_h et utilisation
de <E',C^T B>=<C E',B> annulent les termes du changement.
Le schéma est réversible algébriquement en inversant d'abord
la dérive, puis l'impulsion, hors amortissement.
Gauss D^T E reste inchangé à chaque pas.
La jauge statique A'=A+D chi commute avec le pas.

Admettre seulement h² r c <4, où r est le maximum de
longueur de bord et c le maximum de faces incidentes à une
arête. ||C||_2² <= ||C||_1 ||C||_inf <= r c.
Par Cauchy-Schwarz, H_h >=
(1-h||C||_2/2)(||E||²+||B||²)/2.
L'énergie est donc positive définie en E,B sous cette
condition suffisante (non nécessaire). Elle reste
semi-définie en A, avec les modes plats.
Il ne s'agit pas d'une borne CFL universelle en mètres
et secondes pour des maillages arbitraires.

## INT-04 — Perte et transmission

Option damp=true, appliquée après le pas conservatif et
seulement si D^T E=0. À B fixé, compléter le carré :
H_h=||E-h C^T B/2||²/2 + ||B||²/2 - h²||C^T B||²/8.
Définir Z=E-h C^T B/2 puis Z'=Z/2.
L'énergie diminue de 3||Z||²/8, exactement créditée à la
réserve R ; H_h+R est donc invariant. La contrainte Gauss
nulle est conservée. Ce canal irréversible de modèle ne
constitue ni une démonstration de l'interaction faible
ni une loi thermodynamique ou une identification à la chaleur.
La réserve ne rétroagit pas sur les champs.

## INT-01/02/03 — Maintien local et global

La dynamique échange de l'énergie entre variables d'arêtes
et de faces. Les forces de rappel du modèle sont les
composantes de -C^T C A. Un équilibre stationnaire vérifie
E=0 et C^T B=0. Puisque B=C A, <A,C^T B>=||B||²,
donc B=0. Les configurations plates peuvent rester
globalement non exactes sur un domaine non simplement
connexe. Le maintien relatif de RELATIO (accord des phases)
n'est pas encore une variable dynamique couplée à CAMPUS.
La compatibilité des cycles n'est pas une loi de gravité
ni un résultat de confinement nucléaire.
Les interactions forte et faible ainsi qu'Einstein restent
à confronter.

## INT-08/09/10 — Propagation, échelles et Maxwell

Sur les faces, le pas conservatif implique exactement
B_{n+1}-2B_n+B_{n-1}=-h² C C^T B_n.
Les incidences ne relient que les faces partageant une
arête. Sur les bandes testées, une excitation initiale
avec E=0 ne peut atteindre plus d'une face supplémentaire
par pas. Cette borne est celle du stencil conservatif ;
le sous-pas d'amortissement ajoute ses dépendances.
Le mode périodique de période quatre, valeurs (0,1,0,-1)
répétées selon x et constantes selon y sur un tore 4x4,
a une valeur propre exacte 2 pour C C^T.
Sa récurrence est contrôlée sur 20 pas.
Pour une valeur propre lambda, l'ansatz harmonique donne
sin²(omega h/2)=h² lambda/4.
Il s'agit d'une relation de dispersion discrète ; elle
n'implique pas une vitesse universelle indépendante du réseau.

Sur réseau carré périodique régulier, le symbole spatial
de C C^T sur les faces est
4 sin²(k_x/2)+4 sin²(k_y/2) pour des nombres d'onde
adimensionnels. Dans le régime de grandes longueurs
d'onde, il approche k_x²+k_y². Le système est une analogie
structurelle des équations de Maxwell libres en temps
semi-discret, avec gradient, rotationnel et adjoint.
Le calcul extérieur discret et les schémas de type Yee
sont des méthodes connues, voir :
- https://jyu.finna.fi/Record/jyx.123456789_44630
- https://www.sciencedirect.com/science/article/pii/S0021999118301773
- https://journals.aps.org/prd/abstract/10.1103/PhysRevD.110.094511
Aucune priorité de découverte n'est revendiquée.
Pas de maillage tridimensionnel métrique qualifié, Hodge
physique, sources, courant conservatif, charges dynamiques
ou limite continue démontrée. Pas de reproduction
quantitative d'un champ électromagnétique réel.

units fournit une calibration externe (L,T,K), entiers
positifs, durée T/q et unité de vitesse L/T.
La trajectoire adimensionnelle est inchangée lorsque ces
unités sont modifiées sans changer C, q et les données
adimensionnelles. L'=lambda L, T'=tau T, K'=kappa K
multiplient la longueur, durée et énergie interprétées
par les facteurs correspondants. A vitesse calibrée
constante, choisir lambda=tau. Le test vérifie ce cas
pour 1, 10, 10^20, 10^100. Il s'agit d'une covariance
de calibration, pas d'un raffinement de maillage,
d'une conservation des constantes physiques sous toute
similitude ou d'une preuve à toutes les échelles.

## Contrat et limites numériques

campus.js : compile, gradient, curl, adjoint, divergence,
holonomy, state, observe, step, gauge, units. Le graphe
source est validé par RELATIO. compile vérifie les faces
et la borne suffisante de stabilité. holonomy emploie
compile avec q=8 par défaut et peut donc refuser un
complexe de forte incidence pour cette raison.
Les états A,E sont des numérateurs BigInt avec dénominateur
commun positif den ; tick est un entier non négatif.
observe retourne B en numérateurs dans le même dénominateur
den, gauss et bilans en fractions réduites {n,d}.
La jauge relevée implémentée accepte des offsets entiers.
Les états et topologies sont en lecture seule par convention ;
les opérations ne mutent pas les états précédents.
Le pas explicite est déclenché par l'appelant, sans boucle
cachée. Le coût d'incidence est linéaire en nombre de termes
hors coût des BigInt et validations ; la croissance des
numérateurs/dénominateurs n'est pas bornée par cette analyse.
Aucune qualification de temps réel ni de mémoire.
Les réserves rationnelles de CAMPUS ne sont pas directement
interchangeables avec le registre entier de RELATIO.

## INT-EXP-02 — Qualification

Node v22.16.0 :
node --test tests/codex-interactio.cjs tests/codex-campus.cjs

15/15 tests, six antérieurs inchangés et neuf nouveaux :
- circulation orientée et jauge compacte, cycle non rempli,
  rejet d'un bord ouvert ;
- identités CD=0, D^T C^T=0 et adjoint sur 64 bandes ;
- 80 pas exacts conservatifs, Gauss, inverse algébrique ;
- covariance de jauge relevée, ambiguïté des relèvements ;
- 40 pas dissipatifs, énergie monotone, réserve conservative,
  contrainte Gauss et refus d'amortissement hors contrainte ;
- propagation sur 14 faces, 10 observations ;
- quatre calibrations d'échelle et refus de pas instable ;
- tore 4x4 plat mais globalement non exact ;
- mode transverse périodique, 20 pas et récurrence exacte.

Les deux fichiers RELATIO ont été vérifiés contre les SHA
Git du commit précédent. Les blobs CAMPUS correspondent aux
empreintes des fichiers exécutés. Pas de benchmark,
campagne historique intégrale ou validation physique.

## Registre

| ID | État |
|---|---|
| INT-01/02/03 | Rappel quadratique et équilibres étudiés ; couplage aux phases et maintien physique ouverts |
| INT-04 | Canal dissipatif conservant le bilan étendu démontré |
| INT-05/06 | Complexe orienté, courbure locale et holonomie globale distinguées |
| INT-07 | Énergie semi-discrète et invariant temporel démontrés |
| INT-08 | Propagation discrète et mode périodique qualifiés |
| INT-09 | Covariance de calibration ; similitude et raffinement physiques ouverts |
| INT-10 | Correspondance structurelle Maxwell libre ; métrique, sources et convergence ouvertes |
| INT-11/12 | Einstein et interactions forte/faible à confronter |
| INT-13 | Contre-exemples topologiques, compacité et instabilité |
| INT-14 | Théorème universel ouvert |

Suite : INTERACTIO III — METRICUM. Introduire les longueurs,
aires et volumes orientés d'un complexe métrique 3D, l'incidence
face-vers-cellule et les opérateurs de Hodge, puis les sources
et la continuité de charge. Qualifier la dispersion, convergence
et les pertes sous raffinement, avant d'étudier un couplage
aux phases locales et une comparaison quantitative à Maxwell.
Ne pas confondre analogie de structure et identification physique.

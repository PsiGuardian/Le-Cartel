# UNIVERSALITAS — SEMEN II · SPECTRUM

**ANGLE · ÉNERGIE · SYMÉTRIE · TRANSMISSION · TEMPS**

Branche scientifique de [SEMEN](../README.md), issue d’[INTRINSECA](../../README.md). Ce chantier ne remplace ni STABILITAS ni INTRINSECA. Il ne faut pas le confondre avec CODEX XXXV — SPECTRUM (Laplacien discret et pression). Base Git : `0f5a9e01da352bb865cdf79abf2a3423c3922ca2`. Les témoins ci-dessous sont des systèmes oscillatoires normalisés, pas des univers physiques. L'identification de l'oscillation à un électromagnétisme primordial et l'existence de plusieurs univers ne sont pas démontrées.

## SPE-01 à 06 : bandes et garde

Pour deux intervalles spectraux finis de centres f_A, f_B et de largeurs B_A, B_B ≥ 0, la garde signée est G=|f_B−f_A|−(B_A+B_B)/2. G>0 implique des supports disjoints ; G=0 signifie contact des bornes ; G<0 signifie intersection non vide (la valeur −G n'est pas nécessairement la largeur d'intersection si une bande contient l'autre). Il s'agit de supports prescrits, pas d'une preuve que les solutions restent dans ces supports. Les fréquences hypothétiques 849464884 et 849464885 sont prises dans la même unité de fréquence, sans choisir arbitrairement Hz, MHz ou mGHz. L'écart relatif vaut 1/849464884 ≈ 1,1772e−9. Avec deux bandes égales, une garde strictement positive exige B<1 dans cette unité.

Un exemple de garde produite par une organisation locale : chaîne infinie d'inerties alternées m,M, ressorts identiques k>0, même pulsation propre w0 sur chaque site. Pour le nombre d'onde adimensionnel theta dans [−pi,pi], la matrice dynamique massiquement normalisée (au décalage w0² près) a diagonales 2k/m et 2k/M, et terme hors diagonale −k(1+exp(−i theta))/sqrt(m M). Son polynôme caractéristique est (2k/m−lambda)(2k/M−lambda)−4k² cos²(theta/2)/(m M). D'où

    omega_±² = w0² + k(1/m+1/M) ± k sqrt((1/m−1/M)²+4 cos²(theta/2)/(m M)).

Les maxima/minima de chaque branche se lisent à theta=0 et pi ; pour M≥m, l'intervalle ouvert (sqrt(w0²+2k/M),sqrt(w0²+2k/m)) ne contient aucun mode de Bloch propagatif de la chaîne linéaire. Pour m=1, M=4, k=w0=1 : bandes [1,1.2247448714] et [1.7320508076,1.8708286934], garde en pulsation 0.5073059362. Elle s'annule à m=M. La structure alternée est une hypothèse prescrite ; la garde est déduite, pas réservée par un allocateur. Les ondes évanescentes, les défauts, les interfaces et la non-linéarité ne sont pas exclus par ce résultat. Aucun spectre cosmologique n'est déduit.

## SPE-07/10 : invisibilité instrumentale

Pour un signal analytique exp(i 2pi f_B t), la projection sur exp(i 2pi f_A t) pendant T>0, normalisée par T, vaut exp(i pi Delta f T) sinc(pi Delta f T), avec sinc(x)=sin(x)/x. Son module est au plus min(1,1/(pi |Delta f| T)) pour Delta f non nul. Il est nul lorsque Delta f T est un entier non nul, mais pas pour toutes les durées. Exemple à Delta f=1 : T=.5 donne amplitude 2/pi et puissance normalisée 4/pi² ; T=1 donne zéro dans ce modèle exact. Un filtre spectral idéal de durée infinie peut éliminer une bande disjointe ; cela ne signifie pas que le champ est absent. Le calcul réutilise `Oscillatio.windowResponse` de RESONANTIA, sans changement. Un détecteur réel peut avoir d'autres canaux, non-linéarités, bruit et durée finie.

## SPE-08 : obstruction linéaire et seuil quantitatif

Dans un repère tournant à la pulsation moyenne, posons i dz/dt = Kz avec K=[[-delta/2,g],[g,delta/2]], delta=2pi(f_B−f_A), g réel. C'est un Hamiltonien modal hermitien (coordonnées complexes canoniques), distinct du modèle à oscillateurs réels du moteur RESONANTIA ; ce n'est pas une nouvelle loi de propagation spatiale. N=|a|²+|b|² et H=z* K z sont conservés. Une porteuse commune omega_c ajoute seulement omega_c N à H et une phase globale à z. Si K²=(delta²/4+g²)Id, l'exponentielle se calcule exactement. Pour z(0)=(1,0) et Omega=sqrt(delta²+4g²)>0 :

    |b(t)|² = (4g²/Omega²) sin²(Omega t/2).

Le maximum de transfert d'action est L=4g²/(delta²+4g²). Ce n'est pas une fraction universelle de masse ou d'énergie gravitationnelle. Il ne devient exactement nul (pour tous les t) que si g=0. Pour un seuil 0<epsilon<1 et g non nul, L≤epsilon ssi |delta|≥2|g|sqrt((1−epsilon)/epsilon), soit |Delta f|≥|g|/pi sqrt((1−epsilon)/epsilon). La garde B_A,B_B n'impose aucune borne sur g ; il faut mesurer ou déduire le couplage. À Delta f=1, g=0.05, 0.5, 1, pi, les transferts maximaux d'action sont 0.0253239 %, 2.4704523 %, 9.1999668 %, 50 %. Un changement global de cadence ne modifie pas cette fraction si delta et g sont multipliés par le même facteur et le temps divisé par ce facteur.

## SPE-09 : intermodulation résonante malgré trois gardes

Prenons trois modes a,b,c de pulsations omega_a,omega_b,omega_c et 2omega_b=omega_a+omega_c, par exemple les trois fréquences 849464883/884/885 dans la même unité. Leur Hamiltonien est

    H = omega_a |a|² + omega_b |b|² + omega_c |c|²
        + g (b² conj(a) conj(c) + conj(b)² a c).

Les variables vérifient i dz/dt=partial H/partial conj(z). N=I_a+I_b+I_c et I_a−I_c sont conservés par symétrie des phases ; H est constant. En repères tournants individuels, le terme d'interaction est indépendant du temps à résonance exacte. Le sous-espace a=c=exp(−i pi/4) A, b=B, A,B réels positifs, est invariant : A'=g B² A, B'=−2g A² B. Posons S=2A² et N=B²+S. Alors S'=2g S(N−S). Pour 0<S0<N,

    S/N = 1/(1+((N−S0)/S0)exp(−2g N t)).

L'interaction est nulle sur ce sous-espace, et l'énergie nue est constante par résonance et égalité I_a=I_c. Avec g>0 et une graine latérale non nulle, S tend vers N ; le témoin exactement vide S0=0 reste vide classiquement. L'exemple est une trajectoire particulière phase-accordée, non un résultat pour toute phase. Avec N=1, g=.2, S0=.01 : S à t=10 vaut .3554609871, à t=20 .9678567044 et à t=30 .9993920928. Trois porteuses ponctuelles disjointes peuvent donc échanger presque toute l'action du mode médian par une résonance d'ordre quatre, même si leurs largeurs initiales sont arbitrairement faibles. Les modes couplés ne constituent pas trois solutions indépendantes à spectres fixes : modulation et bandes latérales apparaissent. Le cas résonant exact suffit à réfuter l'implication générale « bandes initialement disjointes => indépendance dynamique ». Aucun couplage entre univers réels n'est déduit.

## Découplage exact et symétrie

Pour un Hamiltonien canonique sur un espace produit (z_A,z_B), la condition H=H_A(z_A)+H_B(z_B)+constante assure une indépendance dynamique complète. Réciproquement, si les deux champs de vecteurs sont indépendants sur un domaine produit connexe, avec structure symplectique produit non dégénérée, les dérivées mixtes de H sont nulles et H est séparable (à constante près). Pour des blocs linéaires hermitiens, les termes hors diagonale doivent être nuls. Une symétrie U(1) indépendante de chaque mode impose la conservation de chaque action, mais ne suffit pas à l'indépendance : H=omega_A I_A+omega_B I_B+chi I_A I_B produit les pulsations omega_A+chi I_B et omega_B+chi I_A sans transfert d'action. Ainsi absence de transfert, absence de détection et absence d'influence ne sont pas équivalentes. Les règles de sélection doivent éliminer aussi les interactions de phase, pas seulement le mélange. Les symétries et lois qui garantiraient cela pour des univers restent à découvrir.

## Reproduction

`node --test test-spectrum.cjs` : 11 tests ciblés, déterminant de dispersion, conservation, seuil, trajectoire résonante, validation, réutilisation de la fenêtre historique. `node experience.cjs` reproduit `experience.csv`. `SPECTRUM.html` autonome (formules analytiques, sans intégrateur ni boucle cachée). `spectrum.js` expose gap, receiver, pair, triplet, phaseRates, diatomic, bands. Fréquences f en cycles/unité de temps, pulsations omega et g en unités angulaires adaptées à la normalisation canonique ; t en unité de temps. La graine latérale est une condition initiale d'action, jamais une graine pseudo-aléatoire. Aucun test historique global relancé dans ce lot ; aucun moteur antérieur modifié. Contrôle Chromium : chargement autonome, changement du couplage jusqu’à zéro et affichage à 390 px sans débordement horizontal ni exception. `ui.html` contient le gabarit ; remplacer le commentaire `/*ENGINE*/` par le contenu de `oscillatio.js` suivi de `spectrum.js` pour reproduire le HTML autonome. La copie d’oscillatio.js est la dépendance figée pour la reproduction hors ligne, pas une version de développement parallèle.

Références de comparaison (résultats classiques, pas de revendication de priorité) :
- TU Delft, Open Solid State Notes, dispersion et ouverture de la bande interdite : https://solidstate.quantumtinkerer.tudelft.nl/8_many_atoms_solutions/
- Interactions non linéaires et relations de Manley–Rowe : https://link.springer.com/article/10.1007/s00340-025-08484-1 (exemple physique de mélange de fréquences, non preuve cosmologique).

## Registre

| ID | État |
|---|---|
| SPE-01/02 | Porteuses et spectres posés ; dérivation depuis l'angle primordial ouverte |
| SPE-03 | Largeur et garde formalisées |
| SPE-04/05/06 | Bandes admissibles et interdites déduites dans une chaîne témoin, pas cosmologique |
| SPE-07 | Projection sélective démontrée |
| SPE-08 | Seuil de fuite linéaire et condition de découplage exact démontrés |
| SPE-09 | Contre-exemple de mélange résonant démontré |
| SPE-10 | Observation relative finie et idéale distinguées |
| SPE-11 | Laboratoire analytique à plusieurs modes ; pas de simulation d'univers complets |
| SPE-12 | Tests ciblés ; publication Git identifiée séparément |

## Suite — SPECTRUM III · SELECTIVITAS (proposition)

SEL-01 règles de sélection angulaires ; SEL-02 symétries des transmissions ; SEL-03 résonances d'ordre supérieur ; SEL-04 bornes de couplage effectif ; SEL-05 déphasages croisés ; SEL-06 invariance des sous-espaces ; SEL-07 protection par organisation intrinsèque ; SEL-08 stabilité des bandes sous perturbation ; SEL-09 comparaison multiscalaire ; SEL-10 critères falsifiables et publication. L'objectif est de déduire une protection dynamique plutôt que de supprimer arbitrairement les interactions interbandes.

## Branche fille publiée — SELECTIVITAS

[SELECTIVITAS](selectivitas/README.md) formalise les règles de sélection angulaires, leur fermeture non linéaire et leurs limites sous perturbation. Les 10 tâches SEL ont un premier bilan qualifié (26 tests ciblés). Les hypothèses et contre-exemples de SPECTRUM restent inchangés.

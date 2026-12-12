# UNIDIMENSIONALIS VII · PROPAGATIO II — RECURSIVITAS

Andrew Caron & ChatGPT — 2026-12-12

Statut : modèle mathématique candidat, qualification numérique. Aucune identification avec les interactions physiques ni preuve d'émergence spatiale. En continuité avec [EMERGENTIA](../../essais-2026-12-08/notes/UNIVERSALITAS-I-EMERGENTIA.md).

## Définition

Chaque oscillateur a huit cellules cycliques, une capacité C par cellule, un stock interne h_j≥0 et un stock de naissance V. Avec I=1, x=ωq/√2, y=p/√2, E=x²+y². La rotation libre d'angle ω Δ conserve E. Les couplages par paires parent–enfant sont unitaires dans z=x+iy : (z_a',z_b')=(c z_a+i s z_b,c z_b+i s z_a), c²+s²=1. Ce n'est pas une identification avec un ressort mécanique ni une preuve de conservation de moment. Les fréquences propres sont fixées à la naissance ω=√(2E)/A ; l'amplitude réelle change ensuite avec l'énergie. Les paires sont traitées dans l'ordre des identifiants.

Dissipation : y'=exp(-γ Δ)y. La différence y²−y'² est distribuée aux huit cellules avec w_j=2 cos²(2πj/8)/8 (ou 1/8 en contrôle). Somme w=1. Diffusion cyclique explicite h_j'=(1−2d)h_j+d(h_{j−1}+h_{j+1}), d=D Δ∈[0,1/2]. Somme et positivité conservées. Le profil de dissipation est postulé, pas issu d'une rupture spontanée de l'homogénéité.

## Naissance locale et récursive

T=h_j/C, seuil de naissance 1, Tc=1/2, α=1. Si T≥1, A=√ln(T/Tc), V_birth=C Tc ln(T/Tc), E_child=C Tc (T/Tc−1−ln(T/Tc))>0. Après événement h_j=C Tc, V augmente de V_birth ; création d'un enfant avec E_child, C_child=s C, huit stocks thermiques initialement nuls et angle oscillatoire initial A. Identité : C T=C Tc+V_birth+E_child. Le stock V est un registre fixe de naissance, distinct de q oscillant. Ni la loi entropique de la naissance, ni une relation complète entre angle instantané et température ne sont résolues. Chaque cellule peut redériver. Un enfant peut dériver dès le pas suivant. Pas de plafond de génération codé ; arrêt de sécurité au-delà de 100000 nœuds et limites de flottants. La capacité décroissante s=.025 est un choix critique non dérivé ; s=1 est testé en contrôle. L'angle borné à ±360° est vérifié sur les essais et non garanti pour tous les paramètres.

Le bilan H=Σ(E+Σh+V) est conservé par chaque sous-opération en arithmétique réelle. La dissipation peut conduire à extinction asymptotique ; aucune perpétuité démontrée. Pour un graphe fixé avec pulsation commune, une autre loi de dissipation relative −γ Lz possède un mode uniforme non dissipé, car L1=0 ; ce résultat conditionnel ne qualifie pas le modèle de naissance ci-dessus.

## Rang et formes

Pour une direction parente unitaire v, la fille u=cos(A)v+sin(A)w, w unitaire orthogonal à v, est compatible avec l'angle A. Si w est dans l'espace historique dès que possible, le rang reste 2 après la première naissance. Si w est orthogonal à tout l'espace historique, chaque naissance augmente le rang d'une unité. Pour la campagne de base : rang 2 contre rang 39, mêmes angles de naissance et mêmes stocks. Ceci ne sélectionne ni 3 ni un espace physique. Les vecteurs sont des étiquettes directionnelles, pas les amplitudes conservatives d'EMERGENTIA ; on n'impose pas a+b=v. Les formes HTML sont des projections conventionnelles, non des géométries déduites.

## Reproductibilité

- `node laboratoire.cjs` : exécute la campagne et imprime le résultat JSON.
- `laboratoire.html` : autonome, ouvrir localement dans un navigateur. Recalcul paramétrable, relecture des événements et forme planaire. Le code du simulateur est partagé par construction ; le rendu navigateur n'a pas été testé.
- `resultats.json` : résultats de la campagne exécutée, 74 assertions réussies.

| Cas | Oscillations | Profondeur | Pic T avant naissance | E mouvement finale |
|---|---:|---:|---:|---:|
| base | 39 | 2 | 1.042766 | 0.122745836 |
| noBirth | 1 | 0 | 2.011854 | 0.007007409 |
| uniform | 9 | 1 | 1.008233 | 0.019039943 |
| noDamping | 1 | 0 | 0.200000 | 8.000000000 |
| sameCapacity | 11 | 1 | 1.042766 | 0.021238842 |
| halfStep | 31 | 2 | 1.008489 | 0.092667244 |
| quarterStep | 35 | 2 | 1.011379 | 0.105978316 |
| noCoupling | 39 | 2 | 1.042766 | 0.120380460 |
| long | 39 | 2 | 1.042766 | 0.005290344 |
| smallCapacity | 515 | 3 | 1.123720 | 0.408783200 |

Le nombre de naissances n'est pas convergé en pas : 39, 31 et 35 oscillations pour Δ=.04,.02,.01. Les trois essais atteignent la profondeur 2. Le seuil est détecté au pas discret ; il faudra une localisation continue des événements et une étude du passage à la limite. Aucun test expérimental physique ni certification Lean. Ne pas extrapoler les trajectoires.

## Registre PRO

PRO-01 partiel (profil imposé) ; PRO-02 opérationnel ; PRO-03 qualifié sur cas finis ; PRO-04 oscillation de q qualifiée, coût de naissance fixe ; PRO-05 conservation algébrique et contrôles numériques ; PRO-06 dynamique propre, persistance non établie ; PRO-07 couplage unitaire conservatif, maintien matériel non établi ; PRO-08 ouvert ; PRO-09 critères de rang conditionnels ; PRO-10 pas de plafond de génération, ressources finies ; PRO-11 vue planaire conventionnelle ; PRO-12 assertions numériques et publication, certification formelle/physique ouvertes.

# INTERACTIO PRIMORDIALIS I — RELATIO

**ANGLE — ÉNERGIE — SYMÉTRIE — PERTE — TEMPS**

Recherche candidate du Livre IV — UNIVERSALITAS. Ne modifie pas
le Livre III qualifié ni ELECTRA. Fondements :
[DIMENSIO](ANGULUS-PRIMORDIALIS-II-DIMENSIO.md),
[COVARIANTIA](../theoremes/XLI-COVARIANTIA.md),
[REDISTRIBUTIO](../theoremes/XXVI-REDISTRIBUTIO.md).

Conserver les définitions du README : angle/construction,
énergie/maintien, symétrie/équilibre, perte/transmission,
temps/évolution. Les hypothèses directrices de l'auteur sont :

| Interaction physique à confronter | Fonction proposée |
|---|---|
| Faible | Perte |
| Forte | Maintien relatif (local) |
| Gravitation | Maintien absolu (global) |
| Électromagnétisme | Champ produit par l'angle |

Ces rapprochements ne sont pas des identités physiques établies.
Le maintien dit absolu désigne ici une propriété de la composition
entière, non un référentiel absolu. La perte ne signifie pas
destruction d'énergie. Ne pas confondre phase interne, angle
euclidien de DIMENSIO et connexion angulaire.

## INT-01/02/03 — Relations locales et compatibilité globale

Soit un graphe fini orienté, avec M>1 entier, angles dans
Z/MZ (une unité correspond à 2*pi/M rad). Chaque sommet i porte
une phase theta_i ; chaque arête i->j porte une relation a_ij.
Le parcours inverse utilise -a_ij. Le défaut de maintien relatif
est r_ij=theta_j-theta_i-a_ij modulo M. La configuration est
localement satisfaite si tous ses défauts sont nuls.
Ce terme est un diagnostic d'accord, pas une force de cohésion.

Définir le maintien global géométrique candidat comme l'existence
d'une affectation de phases p_i telle que a_ij=p_j-p_i.
Il s'agit d'une compatibilité, non d'une preuve de stabilité,
d'attraction ou de gravitation. Une composante déconnectée
possède une liberté de phase indépendante.

**Théorème de compatibilité des cycles.** Une telle affectation
existe si et seulement si la somme orientée des relations est
nulle modulo M sur chaque cycle fermé.

Preuve : si a_ij=p_j-p_i, toute somme cyclique télescope.
Réciproquement, choisir une racine dans chaque composante et
p_r=0. Intégrer les relations le long d'un arbre couvrant.
Pour chaque arête restante, l'arête et le chemin de l'arbre
forment un cycle ; la nullité de sa somme impose a_ij=p_j-p_i.
Les arbres sont donc toujours compatibles. Il suffit de vérifier
les E-V+C cycles fondamentaux (C composantes). La satisfaction
locale par une affectation donnée implique la compatibilité
globale ; la réciproque ne garantit que l'existence d'une
affectation, pas que la configuration actuelle la réalise.

Le module analyze construit une forêt couvrante puis expose
les résidus locaux et les défauts de fermeture associés à cette
forêt. O(V+E) opérations de graphe, hors coût des BigInt.
Les défauts individuels de fermeture dépendent du choix de
forêt ; leur nullité collective n'en dépend pas.

## INT-05/06 — Champ angulaire discret

Sous le changement de jauge theta_i'=theta_i+chi_i,
a_ij'=a_ij+chi_j-chi_i, les résidus r_ij et les sommes
sur cycles sont inchangés par annulation télescopique.
Le champ de relations est donc distinct de la phase de
chaque sommet. Exemple : a_AB=30°, a_BC=40°, a_AC=70°
donne une fermeture nulle ; a_AC=80° donne un défaut de
10° en parcourant A->C->B->A (et -10° en sens inverse).
Une connexion obtenue uniquement par différence de phases
ne peut présenter de circulation non nulle sur un cycle.

Ces résultats sont ceux de la théorie élémentaire des graphes
et des connexions abéliennes discrètes ; aucune priorité de
découverte n'est revendiquée. Le modèle ne possède pas encore
de métrique spatiale, de faces élémentaires distinguées,
de champ magnétique ou électrique en unités physiques.
Un défaut de cycle peut être une holonomie globale sans
courbure locale. La limite continue, une action, des sources
et des équations d'évolution restent à établir avant toute
confrontation quantitative à Maxwell.

## INT-04/07/08 — Perte, transmission, bilan et temps

Stocks e_i entiers non négatifs et réserve R>=0 dans une
unité énergétique choisie. Une transmission orientée de i vers
j débite q>=0, crédite q-l avec 0<=l<=q, et crédite la
réserve de l. Les débits bruts simultanés d'un sommet ne
peuvent dépasser son stock initial. Aucune réutilisation
dans la même transaction d'un crédit qui vient d'arriver.

**Théorème de bilan.** Pour une transaction admissible,
sum_i e_i'+R'=sum_i e_i+R, et tous les stocks restent
non négatifs. Preuve : chaque transfert contribue
-q+(q-l)+l=0 ; les débits admissibles garantissent la
non-négativité avant les crédits. La réserve croît de
sum l. Une perte pour un sous-système est un transfert
dans un canal comptabilisé. Cette réserve est une abstraction
de comptabilité, ni entropie ni chaleur démontrées.
Le temps entier avance d'une durée strictement positive.
Le module ne choisit pas les flux, n'impose pas de propagation
locale ni de loi liant les angles à l'énergie. Les registres
angulaire et énergétique sont encore indépendants.

## INT-09 — Covariance de la transaction

Pour k,tau entiers strictement positifs, multiplier les
stocks, réserve et tous les montants de transfert par k,
le temps et la durée par tau. Les inégalités d'admission
sont préservées. Les opérations du bilan sont linéaires ;
ainsi T_{k moves,tau dt}(S_{k,tau}(X)) =
S_{k,tau}(T_{moves,dt}(X)). C'est une identité exacte
de changement d'échelle du registre, non une loi de
similitude spatiale ou une dérivation de la dynamique
physique. Le groupe angulaire fini reste identique.
Aucune longueur ni vitesse n'est définie.

## INT-13 — Contre-exemples obligatoires

- Un graphe compatible peut avoir des phases actuelles
  incompatibles. Un graphe sans cycle est compatible mais
  ne garantit aucune cohésion dynamique.
- Une circulation non nulle ne suffit pas à identifier un
  champ électromagnétique.
- Une géométrie identique autorise plusieurs transferts
  différents, y compris aucun transfert. Elle ne détermine
  donc pas une énergie ou une loi d'évolution à elle seule.
- La conservation du stock étendu n'implique ni conservation
  de l'énergie mécanique seule ni production d'entropie.
- La disparition d'une propriété, la dissipation mécanique
  et la perte d'information sont des notions distinctes.

## Qualification INT-EXP-01

node --test tests/codex-interactio.cjs

6/6 tests ciblés : distinction local/global, 216 configurations
de jauge avec oracle indépendant de somme cyclique, forêt et
composantes, bilan et atomicité des débits, 25 facteurs combinés
d'énergie et temps (jusqu'à 10^100), contre-exemples et rejets.
Calcul BigInt sans arrondi dans le périmètre entier. Pas de
benchmark, de validation physique ni de campagne historique
intégrale. Aucun transfert vers HYDROS, MORPHOS, ZETA ou
COUPLING. Les API analyze/gauge et transfer/scaleLedger/total
sont des outils expérimentaux CommonJS ; aucun solveur caché.

## Registre stable

| ID | Recherche | État |
|---|---|---|
| INT-01 | Maintien relatif | Définition d'accord local, candidate |
| INT-02 | Maintien absolu | Compatibilité globale, candidate |
| INT-03 | Relations local/global | Théorème des cycles démontré |
| INT-04 | Formes de perte | Bilan de transmission ; autres pertes ouvertes |
| INT-05 | Champ de relations angulaires | Connexion abélienne discrète |
| INT-06 | Émergence de courbure | Holonomie discrète ; courbure locale/continue ouverte |
| INT-07 | Bilans énergétiques | Conservation de stock démontrée ; couplage physique ouvert |
| INT-08 | Propagation temporelle | Horloge et transaction ; propagation ouverte |
| INT-09 | Reproductibilité aux échelles | Covariance entière du bilan ; similitude spatiale ouverte |
| INT-10 | Maxwell | À confronter |
| INT-11 | Einstein | À confronter |
| INT-12 | Interactions forte et faible | À confronter |
| INT-13 | Contre-exemples | Premiers contrôles |
| INT-14 | Théorème universel | Ouvert |

Suite publiée : [INTERACTIO II — CAMPUS](INTERACTIO-PRIMORDIALIS-II-CAMPUS.md). Introduire des faces orientées
et une métrique, distinguer courbure locale et holonomie,
définir une énergie de champ candidate invariante de jauge
et une évolution explicite avec bilan. Rechercher la limite
continue et ses contre-exemples avant de parler d'identification
physique. Ne pas réintroduire un second solveur dans les frameworks.

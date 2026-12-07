# CODEX XXXIX — VARIATIO

## Variation spatiale et dimension des régions équivalentes

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [XVIII — PROJECTIO](XVIII-PROJECTIO.md), [XXI — AGGREGATIO](XXI-AGGREGATIO.md), [XXVI — REDISTRIBUTIO](XXVI-REDISTRIBUTIO.md), [XXX — CUSTODIA](XXX-CUSTODIA.md).

## 1. Hypothèses et variation spatiale

Soit une région non vide R d'un espace métrique (X,d), de diamètre fini H=sup_{x,y∈R} d(x,y). Soit f:R→Y un champ dans un espace vectoriel normé, dont les valeurs sont exprimées dans un repère commun et les unités d'une norme fixée. Supposons f L-lipschitzien sur R, avec L≥0 :

$$
\|f(x)-f(y)\|\le Ld(x,y).
$$

**Théorème.** La variation maximale (oscillation) vérifie

$$
\boxed{\operatorname{osc}_R f:=\sup_{x,y\in R}\|f(x)-f(y)\|\le LH.}
$$

Preuve : prendre le supremum de l'inégalité de Lipschitz sur les couples de points. La borne est optimale uniformément : sur un intervalle [0,H], le champ scalaire f(x)=Lx l'atteint.

Pour un champ différentiable sur un domaine euclidien convexe contenant R, une borne L de la norme d'opérateur de sa dérivée entraîne la propriété par intégration sur le segment entre x et y. Sur un domaine non convexe, une borne de dérivée locale ne suffit pas en général à établir la même inégalité pour la distance euclidienne : utiliser des chemins admissibles et leur distance intrinsèque, ou une extension certifiée. Les discontinuités, interfaces et changements de matériau doivent être traités explicitement.

![Variation et représentants](../illustrations/codex-xxxix-variatio.svg)

## 2. Représentation constante et diamètre admissible

Pour un point de référence c∈R, soit f_hat(x)=f(c), et R_c=sup_{x∈R}d(x,c). Alors

$$
\boxed{\sup_R\|f-f(c)\|\le LR_c\le LH.}
$$

Ainsi, pour une tolérance uniforme epsilon≥0 et L>0, H≤epsilon/L est une condition suffisante pour n'importe quel représentant échantillonné dans la région. Si un centre certifié est disponible, R_c≤epsilon/L suffit. Pour une cellule cubique euclidienne de côté h en dimension d, son centre a R_c=sqrt(d)h/2 ; donc h≤2 epsilon/(L sqrt(d)) suffit si le champ est défini au centre et si la borne de Lipschitz s'applique. Pour une boîte de côtés h_j, remplacer sqrt(d)h par sqrt(sum_j h_j²). Si le centre n'appartient pas à R, il faut une extension du champ et une borne valides entre ce centre et R.

Si L=0, le champ est constant sur R, sans restriction supplémentaire de diamètre due à cette erreur. Si epsilon=0 et L>0, la condition suffisante par diamètre impose H=0 mais un champ effectivement constant peut autoriser un plus grand regroupement. Ces conditions sont des certificats suffisants, pas des conditions nécessaires pour chaque champ particulier. La variation de la géométrie, des paramètres ou des interactions n'est pas automatiquement contrôlée par la variation de f.

## 3. Représentant scalaire minimax

Pour un champ réel borné, notons m=inf_R f et M=sup_R f. Pour toute constante a,

$$
\sup_R|f-a|=\max(|m-a|,|M-a|).
$$

La somme |m-a|+|M-a| est au moins M−m ; leur maximum est donc au moins (M−m)/2. Cette borne est atteinte par

$$
\boxed{a_*=(m+M)/2,\qquad
\min_a\sup_R|f-a|=(M-m)/2\le LH/2.}
$$

Le représentant optimal est unique, y compris si m=M. La condition exacte d'existence d'un représentant scalaire libre avec erreur uniforme au plus epsilon est M−m≤2 epsilon. La condition H≤2 epsilon/L est donc suffisante pour ce choix, si L>0. Les extrema peuvent être des infimum et supremum non atteints ; leur milieu reste défini. Des contraintes supplémentaires sur le représentant (valeurs autorisées, bilan conservatif) peuvent empêcher ce choix.

Pour un champ vectoriel, tout représentant constant possède une erreur maximale d'au moins osc_R f/2, par l'inégalité triangulaire. Mais cette borne ne s'atteint pas toujours : trois vecteurs aux sommets d'un triangle équilatéral de côté 1 dans R² ont un rayon minimal de couverture 1/sqrt(3)>1/2. En effet, la moyenne des distances carrées aux trois sommets vaut 1/3 plus le carré de la distance au centre du triangle. Le centre atteint 1/3 pour chacune. Ne pas généraliser le milieu des extrêmes scalaires aux champs vectoriels.

## 4. Moyenne conservative et erreur uniforme

Considérons des points x_i∈R, des valeurs f_i=f(x_i) et des poids positifs w_i (masses, volumes ou capacités appropriées). Soit W=sum_i w_i et

$$
\bar f=\frac{1}{W}\sum_i w_i f_i.
$$

Le remplacement de toutes les valeurs par la moyenne conserve exactement la quantité extensive associée à ces poids fixes :

$$
\boxed{\sum_i w_i\bar f=\sum_i w_i f_i.}
$$

Par linéarité et inégalité triangulaire,

$$
\boxed{\|f(x)-\bar f\|
\le\frac L W\sum_i w_i d(x,x_i)\le LH.}
$$

Cela vaut pour tout x∈R, pas uniquement les échantillons, si la borne de Lipschitz est établie sur R. Pour une moyenne continue, les mêmes preuves valent en remplaçant les poids par une mesure positive finie de masse non nulle et les sommes par des intégrales, sous les conditions d'intégrabilité correspondantes. Une moyenne discrète ne conserve pas automatiquement une intégrale continue si les poids de quadrature sont approximatifs.

La conservation porte sur une quantité de forme w_i f_i avec poids maintenus. Par exemple une moyenne massique de vitesse conserve la quantité de mouvement dans un repère commun ; une moyenne de température pondérée par des capacités thermiques constantes conserve le stock thermique du modèle linéaire correspondant. Elle ne conserve pas automatiquement l'énergie cinétique, un bilan non linéaire, le moment cinétique ou une contrainte différentielle. Les bilans supplémentaires doivent être traités par les autorités physiques, conformément à AGGREGATIO et REDISTRIBUTIO. Une moyenne n'est pas nécessairement un état admissible si l'ensemble des états est non convexe.

Le milieu des extrêmes et la moyenne conservative ne coïncident pas en général. Pour les valeurs (0,0,6) de poids égaux, le milieu 3 minimise l'erreur maximale (3) mais change le total de 6 à 9 ; la moyenne 2 conserve le total de 6 mais possède une erreur maximale 4. Il faut donc vérifier la tolérance avec le représentant effectivement autorisé.

## 5. Théorème — Erreur quadratique et géométrie

Supposons désormais Y hilbertien, et notons a un représentant quelconque. Développer le carré et utiliser sum_i w_i(f_i−f_bar)=0 donne

$$
\boxed{\frac1W\sum_i w_i\|f_i-a\|^2
=\frac1W\sum_i w_i\|f_i-\bar f\|^2+\|\bar f-a\|^2.}
$$

La moyenne est l'unique représentant constant minimisant l'erreur quadratique pondérée. Le même développement donne l'identité de variance par paires

$$
V_f=\frac1W\sum_i w_i\|f_i-\bar f\|^2
=\frac1{2W^2}\sum_{i,j}w_iw_j\|f_i-f_j\|^2.
$$

En appliquant Lipschitz à chaque paire,

$$
\boxed{V_f\le\frac{L^2}{2W^2}\sum_{i,j}w_iw_j d(x_i,x_j)^2
\le\frac{L^2H^2}{2}.}
$$

Si la géométrie est euclidienne et x_bar la moyenne spatiale pondérée, l'identité par paires appliquée aux positions donne la borne plus informative

$$
\boxed{V_f\le L^2 V_x,\qquad
V_x=\frac1W\sum_i w_i\|x_i-\bar x\|^2.}
$$

Ainsi L sqrt(V_x)≤epsilon_2 suffit pour une tolérance quadratique moyenne (RMS) epsilon_2. Une tolérance RMS ne garantit pas une tolérance uniforme : une erreur importante de poids faible peut être masquée par la moyenne. Pour un champ scalaire, V_f≤(M−m)²/4, car la variance minimale ne dépasse pas l'erreur quadratique au milieu des extrêmes. Pour une vitesse massique, la différence de l'énergie cinétique des mouvements individuels et du mouvement commun vaut W V_f/2. Ce stock non résolu ne doit pas être arbitrairement interprété comme de la chaleur ou supprimé du bilan physique.

## 6. Certificats à partir d'échantillons

Soient des points s_i∈R couvrant la région avec rayon de couverture certifié delta=sup_{x∈R} min_i d(x,s_i). Les mesures y_i satisfont ||y_i−f(s_i)||≤eta_i. Pour un représentant a, définir

$$
L_a=\max(0,\max_i(\|y_i-a\|-\eta_i)),
\qquad U_a=\max_i(\|y_i-a\|+\eta_i)+L\delta.
$$

Alors

$$
\boxed{L_a\le\sup_R\|f-a\|\le U_a.}
$$

Le minorant provient de l'inégalité triangulaire inverse aux points mesurés. Pour le majorant, choisir un échantillon le plus proche de x (ensemble fini), puis appliquer Lipschitz et l'inégalité triangulaire. Une distance de couverture connue plus grande que delta reste valide. La borne L doit être indépendante de la simple observation de différences entre échantillons : des mesures égales ne prouvent pas que le champ est constant entre elles.

Par ailleurs, tout couple d'échantillons fournit un minorant de l'oscillation max(0,||y_i−y_j||−eta_i−eta_j). On peut obtenir un majorant d'oscillation par les écarts mesurés, les erreurs des deux échantillons et 2 L delta. Les mêmes exigences de couverture et de régularité s'appliquent.

## 7. Partition adaptative et validité temporelle

Pour une partition de R en régions, une représentation constante par région est certifiée uniformément si chaque région satisfait sa tolérance avec le représentant choisi. Pour une erreur quadratique globale, les variances locales sont additionnées avec leurs poids et normalisées par le poids total. Une subdivision en sous-régions ne peut augmenter l'erreur quadratique totale minimale si les valeurs de référence, les poids et la norme restent identiques : les anciens représentants restent des choix possibles. REFINATIO généralisera cette propriété.

En dimension d, pour une boîte cubique de côté S, un découpage régulier en n cellules par axe et des représentants centraux donne une borne L sqrt(d) S/(2n). Pour L>0 et epsilon>0, n≥max(1,ceil(L sqrt(d) S/(2epsilon))) suffit ; cela donne n^d cellules. Ce calcul concerne seulement une approximation constante à cet instant. Des majorants locaux peuvent autoriser des cellules de tailles différentes. Il ne prouve ni optimalité de la partition ni gain de temps CPU.

Exemple : en 3D, avec L=0,2 K/m, epsilon=0,1 K et une cellule cubique, le côté maximal certifié par le centre vaut 1/sqrt(3) m, soit environ 0,57735 m. Le diamètre est 1 m et le rayon 0,5 m. Si le majorant L double, le côté admissible est divisé par deux ; une grille uniforme de taille physique fixe peut alors nécessiter environ huit fois plus de cellules, indépendamment des autres contraintes.

La validité à l'instant courant ne donne pas une fermeture dynamique exacte. Une évolution commune exige les hypothèses d'AGGREGATIO ou un budget d'erreur propagé par CUSTODIA, INFLUENTIA et PRAEVISIO. Une frontière active, une collision ou un changement de loi peut invalider le regroupement même si le champ observé varie peu. Si plusieurs champs sont représentés, satisfaire tous les certificats pertinents ; ne pas fusionner des quantités de dimensions physiques différentes dans une norme sans échelles explicites.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxxix-variatio.cjs) utilise exclusivement BigInt et des dénominateurs communs pour les moyennes et les milieux. L'algorithme de test a été exécuté dans un environnement JavaScript.

- 1 215 sous-intervalles de 81 champs scalaires à incréments entiers −1,0,1 : oscillation, milieu minimax, comparaisons à des représentants entiers ; 689 égalités de la borne d'oscillation, régions ponctuelles comprises.
- 32 562 évaluations de la borne locale de moyenne pondérée, avec vérification de la conservation du total pour les configurations de poids.
- 6 480 comparaisons vectorielles de paires de points pour des applications linéaires de R² vers R² ; la constante de Lipschitz est majorée par la norme de Frobenius.
- 6 480 configurations vectorielles pondérées : identités de variance, majoration géométrique et optimalité quadratique.
- 1 215 certificats de couverture pour des champs scalaires affines par morceaux et des échantillons perturbés ; les extrema de ces champs affines par morceaux sont aux nœuds.
- 256 partitions adaptatives d'ensembles discrets de neuf points : couverture sans duplication et tolérance uniforme par milieu des extrêmes.

Toutes les assertions ont réussi. Les tests de partitions concernent des ensembles discrets et non une continuité entre cellules. Le cas hilbertien général, les mesures continues et la formule cubique sont démontrés mais ne sont pas l'objet de tests spécifiques. Aucun solveur natif, benchmark, ou estimateur de régularité sur maillage réel n'est qualifié.

## 9. Intégration et responsabilités

MORPHOS fournit les régions, distances, enveloppes, diamètres et couvertures géométriques. HYDROS fournit les champs physiques, leurs bornes certifiées de variation, les admissibilités et les bilans conservatifs. ZETA peut exploiter des métriques de variation de ses propres champs lorsqu'elles sont justifiées. COUPLING coordonne les versions, invalidations et échéances. ARKHÉ Origins exploite les capacités génériques qualifiées. Rechercher les primitives existantes avant toute implémentation.

Une grille visuellement homogène ou un échantillonnage pauvre ne constituent pas une preuve de régularité. Le coût de construction et de maintien des majorants, de la partition et de la reconstruction doit être intégré au bilan ECONOMIA. Aucun gain matériel n'est déduit de la seule réduction du nombre de représentants.

## 10. Formulation et statut

> La dimension d'une région représentée par un état commun doit être compatible avec les variations spatiales certifiées de ses propriétés. Le représentant optimal dépend de la norme d'erreur et des invariants à préserver. Toute mutualisation approximative doit conserver ses garanties au cours de l'évolution.

**Statut :** démontré sous hypothèses. Application des principes établis de régularité lipschitzienne, approximation constante, moyenne pondérée, variance et couverture métrique. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XL — INTERPOLATIO.

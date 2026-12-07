# CODEX XL — INTERPOLATIO

## Reconstruction spatiale et approximation quadratique certifiée

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [XXV — LIMITATIO](XXV-LIMITATIO.md), [XXVI — REDISTRIBUTIO](XXVI-REDISTRIBUTIO.md), [XXX — CUSTODIA](XXX-CUSTODIA.md), [XXXIX — VARIATIO](XXXIX-VARIATIO.md).

## 1. Hypothèses et théorème

Soit une cellule convexe K de diamètre H, dans R^d euclidien, et un champ f à valeurs dans un espace vectoriel normé de dimension finie, de classe C² sur un voisinage de K. Supposons sa dérivée seconde bornée en norme bilinéaire :

$$
\|D^2f(x)[u,v]\|\le M\|u\|\|v\|,\qquad M\ge0.
$$

Soient des nœuds x_i∈K et des coefficients de reconstruction dépendant du point x, satisfaisant

$$
\lambda_i(x)\ge0,\quad\sum_i\lambda_i(x)=1,\quad
\sum_i\lambda_i(x)x_i=x.
$$

La dernière identité exprime la reproduction des coordonnées, et avec la partition de l'unité, celle de tous les champs affines. Ces hypothèses requièrent que x appartienne à l'enveloppe convexe des nœuds. Sur un simplexe non dégénéré, les coordonnées barycentriques sont affines et uniques. Sur une boîte, les poids tensoriels usuels donnent une interpolation multiaffine, pas nécessairement affine sur la cellule entière.

Définissons I f(x)=sum_i lambda_i(x) f(x_i).

**Théorème.** 

$$
\boxed{\|f(x)-If(x)\|\le\frac M2\sum_i\lambda_i(x)\|x_i-x\|^2.}
$$

**Preuve.** Taylor avec reste intégral sur chaque segment [x,x_i] donne

$$
f(x_i)=f(x)+Df(x)(x_i-x)+R_i,\qquad
\|R_i\|\le\frac M2\|x_i-x\|^2.
$$

Multiplier par les poids puis sommer. La partition de l'unité conserve f(x) et l'identité barycentrique annule exactement le terme du premier ordre. Appliquer l'inégalité triangulaire avec les poids non négatifs.

En particulier si M=0, le champ affine est reconstruit exactement, même si sa variation ou son gradient est grand. La borne locale est atteignable pour f(y)=M||y||²/2, dont le reste quadratique est positif dans le cas scalaire. Le résultat vaut aussi lorsque la dérivée première est lipschitzienne de constante M sur la cellule, par intégration du reste.

![Reconstruction affine et courbure](../illustrations/codex-xl-interpolatio.svg)

## 2. Borne géométrique et taille admissible

L'identité de variance euclidienne (VARIATIO) appliquée aux nœuds pondérés donne

$$
\sum_i\lambda_i\|x_i-x\|^2
=\frac12\sum_{i,j}\lambda_i\lambda_j\|x_i-x_j\|^2.
$$

Comme les distances sont bornées par H,

$$
\boxed{\|f-If\|\le\frac{MH^2}{4}(1-\sum_i\lambda_i^2)
\le\frac{MH^2}{4}.}
$$

Pour un simplexe de dimension d et d+1 nœuds, Cauchy–Schwarz donne sum_i lambda_i²≥1/(d+1). Donc

$$
\boxed{\|f-If\|_{\infty}\le\frac{d}{4(d+1)}MH^2.}
$$

Cette constante uniforme est optimale sur la classe des simplexes : prendre un simplexe régulier, son barycentre et le champ quadratique scalaire précédent. Pour M>0 et une tolérance epsilon≥0, H≤sqrt(4(d+1)epsilon/(d M)) est suffisant sur un simplexe. Ce n'est pas une nécessité pour chaque champ réel. Si M=0, aucune restriction de taille ne découle de ce certificat.

Sur un intervalle [a,b] de longueur h, avec t=(x−a)/h, on obtient

$$
\|f(x)-If(x)\|\le\frac M2 h^2 t(1-t)\le\frac{Mh^2}{8}.
$$

L'égalité est atteinte au milieu pour f(x)=Mx²/2. Pour une boîte de côtés h_j et les poids tensoriels, la dispersion pondérée vaut sum_j h_j² t_j(1−t_j) (chaque coordonnée prend indépendamment ses deux extrémités avec les probabilités 1−t_j,t_j). D'où

$$
\boxed{\|f-If\|_\infty\le\frac M8\sum_j h_j^2.}
$$

Pour un cube de côté h, h≤sqrt(8 epsilon/(d M)) suffit. Les formules de boîte ne garantissent pas une reconstruction affine globale, mais une reconstruction affine séparément selon chaque axe.

## 3. Comparaison avec VARIATIO

Une reconstruction constante par la valeur centrale d'un intervalle de longueur h, sous borne de Lipschitz L, a une erreur uniforme au plus Lh/2. L'interpolation linéaire aux extrémités, sous borne de dérivée seconde M, a une erreur au plus Mh²/8. Sur un domaine de longueur S, avec une tolérance positive epsilon, les deux certificats donnent respectivement

$$
n_0=\max(1,\lceil LS/(2\varepsilon)\rceil),\qquad
n_1=\max(1,\lceil S\sqrt{M/(8\varepsilon)}\rceil)
$$

cellules uniformes. Les formules s'appliquent lorsque les bornes correspondantes sont connues, y compris si L ou M est nul. En dimension d sur un cube, remplacer LS par L sqrt(d) S et M par d M dans les expressions respectives. Pour des bornes positives fixes et epsilon tendant vers zéro, les nombres de cellules croissent comme O(epsilon^{-d}) et O(epsilon^{-d/2}). Il s'agit de dimensionnement théorique ; les inconnues, valeurs aux nœuds, coefficients, reconstruction, calcul des bornes et interactions ont leur propre coût. Une grille conforme de n intervalles utilise n+1 nœuds distincts en 1D ; en d dimensions une grille tensorielle utilise (n+1)^d nœuds, sauf identifications périodiques ou contraintes supplémentaires.

Exemple : f(x)=x² sur [0,1], L=2 et M=2. Pour epsilon=0,01, le certificat constant exige 100 intervalles et celui linéaire 5 intervalles (6 nœuds distincts). Avec cinq intervalles, l'erreur linéaire maximale est exactement 0,01. Le certificat constant global est suffisant et peut être pessimiste ; ce rapport de nombres de cellules n'est ni un rapport mesuré de temps CPU, ni une comparaison optimale de toutes les méthodes.

## 4. Données nodales incertaines, admissibilité et interfaces

Si les données y_i vérifient ||y_i−f(x_i)||≤eta_i, l'erreur de reconstruction est bornée par

$$
\boxed{\|f(x)-Iy(x)\|\le\frac M2\sum_i\lambda_i\|x_i-x\|^2+\sum_i\lambda_i\eta_i.}
$$

Preuve : ajouter et soustraire If, puis appliquer l'inégalité triangulaire. La reconstruction est non expansive dans la norme maximale des perturbations nodales. Si tous les eta_i≤eta, le terme d'incertitude est au plus eta ; la tolérance géométrique restante est epsilon−eta. Un budget négatif ne certifie pas même les données.

Les poids convexes préservent les domaines admissibles convexes des valeurs nodales, notamment les intervalles scalaires et la positivité (LIMITATIO). Ils ne garantissent pas des contraintes différentielles (divergence, compatibilité de déformation), des domaines non convexes, ou la conservation des intégrales. Les coefficients négatifs d'une extrapolation hors enveloppe convexe ne disposent pas de ces garanties. Une interpolation nodale affine sur un maillage simplicial conforme, partageant les mêmes valeurs aux nœuds de face, est continue à travers ces faces : les deux traces affines coïncident aux sommets et donc sur la face. Cela ne garantit ni continuité des gradients ni continuité sur des maillages non conformes ou des reconstructions conservatives indépendantes. Les discontinuités physiques et interfaces doivent être représentées séparément.

## 5. Reconstruction conservative

Sur une cellule K de mesure finie positive |K|, soit la moyenne exacte du champ (ou le stock de référence à conserver divisé par |K|)

$$
\bar f=|K|^{-1}\int_K f(x)\,dx.
$$

L'interpolant g=If ne conserve pas nécessairement cette moyenne. Posons

$$
\boxed{g_c(x)=g(x)+\bar f-\bar g,\qquad
\bar g=|K|^{-1}\int_Kg(x)\,dx.}
$$

Alors l'intégrale de g_c est exactement |K| f_bar. Si g est affine, g_c l'est aussi. Si ||g−f||_infty≤E et la moyenne de référence est exacte,

$$
\|\bar f-\bar g\|\le E,\qquad
\boxed{\|g_c-f\|_\infty\le2E.}
$$

Si la moyenne de référence est approchée avec erreur eta_bar, ajouter eta_bar à cette borne. La conservation est celle du stock effectivement fourni. La correction constante peut modifier les valeurs nodales et violer la positivité ou les bornes ; elle ne préserve pas automatiquement la continuité entre cellules.

Pour une reconstruction affine g_c, la moyenne de cellule est sa valeur au barycentre géométrique x_bar (mesure uniforme), d'où g_c(x)=f_bar+G(x−x_bar), avec G la pente conservée. Dans le cas d'une densité extensive, le transfert vers de nouvelles cellules B_j s'effectue par intégration des reconstructions sur leurs intersections avec les cellules sources A_i :

$$
X'_j=\sum_i\int_{A_i\cap B_j}g_{c,i}(x)\,dx.
$$

Si les partitions couvrent le même domaine et les intégrales sont exactes, sum_j X'_j=sum_i X_i (REDISTRIBUTIO). Pour une erreur uniforme E_i sur chaque source, l'erreur de stock d'une destination est au plus sum_i |A_i∩B_j| E_i. Cette garantie ne couvre pas les erreurs de géométrie des intersections ou de quadrature ; les borner séparément. Pour les reconstructions affines, les volumes et moments géométriques du premier ordre suffisent à l'intégration. Les transferts de variables couplées doivent respecter les admissibilités physiques.

## 6. Limiteur conservatif

Soit g_c de moyenne f_bar appartenant à un ensemble admissible convexe C. Pour 0≤theta≤1,

$$
\boxed{g_\theta(x)=\bar f+\theta(g_c(x)-\bar f)}
$$

conserve la moyenne. Si g_c est affine sur un polytope convexe, contrôler ses sommets suffit à garantir g_theta(x)∈C partout, par convexité. Pour des bornes scalaires a≤f_bar≤b et des valeurs nodales v_i, choisir le plus grand theta admissible :

$$
\theta=\min\left(1,\min_{v_i>\bar f}\frac{b-\bar f}{v_i-\bar f},
\min_{v_i<\bar f}\frac{\bar f-a}{\bar f-v_i}\right).
$$

Ignorer les minima sur des ensembles vides. Les inégalités aux sommets équivalent à ces limites sur theta. Pour un domaine convexe fermé général, l'ensemble des theta admissibles est un intervalle fermé contenant 0 ; un plus grand theta existe pour un nombre fini de sommets. Une moyenne hors domaine ne peut être rendue admissible partout tout en conservant cette moyenne dans un domaine convexe fermé.

La modification induite est exactement (1−theta)||g_c−f_bar||_infty, et une borne d'erreur totale s'obtient en l'ajoutant à celle de g_c. L'ordre quadratique ne doit pas être promis si le limiteur devient fortement actif. Quand theta=1, il ne change rien. Le modèle f(x)=x² sur [0,1] donne g=x, f_bar=1/3, g_c=x−1/6 ; pour l'intervalle admissible [0,1], theta=2/3 rend g_theta=2x/3, de moyenne 1/3. L'original nodal est positif mais la correction de moyenne ne l'est pas, ce qui justifie le contrôle séparé.

## 7. Limite — Qualité du gradient et des cellules

La borne de la section 1 concerne les valeurs, pas leurs dérivées. Sur le triangle (0,0),(1,0),(2,delta) pour delta>0 et f(x,y)=x², l'interpolant affine est g=x+2y/delta (vérifier les trois sommets). Son gradient vaut (1,2/delta), alors que celui de f vaut (2x,0). Lorsque delta tend vers zéro, le diamètre reste borné et la dérivée seconde de f reste égale à 2 en norme ; néanmoins l'erreur de gradient devient arbitrairement grande.

Une estimation du gradient exige donc d'autres hypothèses, notamment sur la forme ou le conditionnement géométrique des cellules, et sur les données. Une reconstruction certifiée en valeur ne suffit pas pour garantir des forces, flux, contraintes mécaniques ou une divergence qui dépendent de dérivées. La dynamique, la régularité des champs et l'évolution des certificats restent à contrôler par les théorèmes précédents.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xl-interpolatio.cjs) utilise BigInt et des dénominateurs communs. Son algorithme a été exécuté dans un environnement JavaScript :

- 9 simplexes droits en dimensions 1, 2 et 3, à trois échelles, et coordonnées barycentriques rationnelles de dénominateur 6. 8 925 contrôles de reproduction affine et 8 925 contrôles de champs quadratiques, avec 1 500 saturations non triviales de la borne locale ; 8 925 contrôles supplémentaires de perturbations nodales.
- 3 675 évaluations sur des carrés à poids tensoriels : exactitude du terme mixte xy et borne de courbure.
- 343 reconstructions affines conservatives à partir de champs quadratiques sur [0,1], avec contrôle de la moyenne et de la borne uniforme à des points rationnels ; 343 transferts intégrés vers quatre sous-intervalles.
- 273 limiteurs scalaires conservatifs sur une grille de coefficients theta en douzièmes ; contrôle de l'admissibilité aux extrémités, de la moyenne et de la maximalité sur cette grille.
- 20 triangles de plus en plus aplatis : reproduction nodale et croissance exacte de l'erreur quadratique du gradient au point (1,0). Ce dernier contrôle a été renforcé dans une révision du script et réexécuté séparément.

Toutes les assertions ont réussi lors des exécutions. La borne analytique s'applique à toute la cellule, alors que les contrôles numériques portent sur des configurations finies. Les champs vectoriels généraux, les intégrations géométriques multidimensionnelles et les limiteurs continus généraux sont couverts par les démonstrations, mais ne sont pas testés spécifiquement ici. Aucun moteur natif, benchmark ou maillage réel n'est qualifié.

## 9. Intégration et statut

MORPHOS possède la géométrie des cellules, les coordonnées barycentriques, les volumes et moments géométriques ainsi que la qualification de leur forme. HYDROS possède les reconstructions physiques, la régularité certifiée de ses champs, les intégrations et transferts conservatifs, les limiteurs et les bilans. COUPLING coordonne versions, validité et invalidations, sans reproduire ces capacités. ZETA peut exploiter les reconstructions de ses champs propres lorsque leurs hypothèses sont justifiées. ARKHÉ Origins exploite les capacités génériques qualifiées. Rechercher les primitives existantes avant d'implémenter.

> Une reconstruction qui reproduit exactement les champs affines peut borner son erreur par la courbure et le carré de la taille spatiale. Les valeurs, les dérivées, les bilans et l'admissibilité constituent des exigences distinctes. La réduction des degrés de liberté doit préserver les certificats applicables.

**Statut :** démontré sous hypothèses. Application des principes établis du reste de Taylor, de l'interpolation barycentrique, des reconstructions conservatives et des limiteurs convexes. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XLI — COVARIANTIA.

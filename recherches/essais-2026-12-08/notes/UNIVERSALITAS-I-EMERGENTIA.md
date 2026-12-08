# Livre IV — UNIVERSALITAS I · EMERGENTIA

**Angle · Énergie · Symétrie · Perte · Temps**

Statut : résultat mathématique conditionnel, modèle candidat. Aucun numéro du CODEX attribué. Aucun changement de RELATIO, CAMPUS, DIMENSIO, ELECTRA ni ORIGO V.5.2.

Dépendances conceptuelles : `ANGULUS-PRIMORDIALIS.md`, `ANGULUS-PRIMORDIALIS-II-DIMENSIO.md`, `INTERACTIO-PRIMORDIALIS.md`, CODEX VIII. Leurs postulats ne sont pas supprimés rétroactivement. Cette recherche teste une loi différente de division, sans prétendre reproduire les branches latérales et descendantes d'ORIGO V.5.2.

## UNI-01/02 — État relationnel

Un état comporte une matrice de Gram G réelle symétrique positive semi-définie, les identités actives I, une réserve R ≥ 0 et une suite de transitions causales. Les lignes sont des amplitudes vectorielles formelles, de norme au carré égale au stock énergétique du modèle. La dimension d est rank(G), dimension minimale de réalisation des amplitudes, non dimension démontrée de l'espace physique. Le stock total vaut Σ_{i∈I} G_ii + R. Les traces historiques ne portent pas un second stock. L'origine retenue est G=[E0], I={0}, R=0, E0>0. Il s'agit d'une relation non nulle, pas du néant.

## UNI-03/04/05 — Théorème de différenciation orthogonale conservative

Soit v une amplitude active non nulle de stock E=||v||², p dans (0,1), r dans (0,1]. Postuler une transmission d'amplitude a+b=r v et un partage des stocks ||a||²=r²pE, ||b||²=r²(1-p)E. Le stock perdu par le front est ℓE=(1-r²)E, crédité à R.

Alors a·b=0 : développer ||a+b||²=r²E, puis soustraire la somme des deux normes carrées. De plus v·a=r p E et v·b=r(1-p)E, par produit scalaire de a+b=r v avec a et b. Les angles avec v sont α=arccos(sqrt(p)), β=arccos(sqrt(1-p)), donc α+β=π/2. Le partage p=1/2 donne 45°/45°. La loi implique une orthogonalité des enfants, pas une ouverture absolue de 90° d'un enfant par rapport au parent.

Réciproquement, poser a=r(pv+u), b=r((1-p)v-u), avec u·v=0 et ||u||²=p(1-p)E. Ces expressions réalisent exactement les postulats ; tout couple qui satisfait ceux-ci possède cette représentation. Les angles ne sont plus indépendants de p. En revanche le choix de p, r et de la direction relationnelle de u reste indéterminé.

Soit W l'espace engendré par toutes les anciennes amplitudes. L'espace après extension est W+span(u) puisque r>0 et a/r-pv=u. Sa dimension vaut d+1 si u n'appartient pas à W, d sinon. Une innovation non nulle dans W orthogonale à v est impossible si d=1 ; elle devient possible si d≥2. La division initiale non dégénérée exige donc une réalisation de rang 2. La seconde division ne force pas le rang 3.

### Hypothèse expérimentale d'innovation maximale

Imposer u orthogonal à tout W permet une mise à jour sans repère cartésien. Pour chaque ancien vecteur x_j, G_{j,a}=rp G_{j,v} et G_{j,b}=r(1-p)G_{j,v}. Le bloc des deux enfants est diag(r²pE,r²(1-p)E). Conserver le bloc historique. La construction vectorielle démontre la positivité semi-définie et l'augmentation exacte du rang de 1. Ce choix n'est pas déduit de DIMENSIO ; il n'est pas la parcimonie dimensionnelle. Il ne privilégie pas le rang 3 et peut conduire à des rangs arbitraires. À rang 2 ou supérieur, une innovation dans l'espace ancien fournit un contre-exemple à l'augmentation obligatoire. Le choix de l'innovation est un postulat, non une découverte physique.

## UNI-07 — Bilan, état terminal et temps

Chaque division remplace un parent actif par deux enfants. Le stock total est conservé : -E+r²pE+r²(1-p)E+(1-r²)E=0. L'énergie de dissipation est un registre, pas une mesure de chaleur ou d'entropie. Les règles ne représentent pas une loi de conservation de quantité de mouvement physique : les vecteurs ont les dimensions de racine d'énergie.

Admettre une division seulement si E≥ε>0. Supposer que tous les facteurs de transmission individuels r²p et r²(1-p) sont ≤q<1, uniformément. Un descendant de profondeur k a E_k≤q^kE0. Choisir N tel que q^N E0<ε. Aucun descendant de profondeur N ne peut se diviser ; au plus 2^N−1 divisions sont possibles dans l'arbre binaire. Si chaque branche admissible finit par être traitée, l'évolution de division atteint un état terminal. Il peut être prolongé sans modification par absence de transitions admissibles. Ce résultat n'est pas une stabilité dynamique sous une autre loi, ni une garantie de durée finie en secondes sans hypothèse sur l'ordonnancement. Si ε=0, la borne ne s'applique pas. Des pertes uniformes peuvent rendre les stocks arbitrairement petits sans imposer leur extinction exacte en un nombre fini de pas.

## UNI-19 — Expériences exactes

Convention d'innovation orthogonale à W, E0=1.

- Sans perte, seuil ε=1/2 : premier partage p=3/4, stocks 3/4 et 1/4, rang 2. Diviser seulement la branche 3/4 à p=1/2, stocks finaux 1/4, 3/8, 3/8, rang 3 ; aucun stock admissible ; réserve 0. Le rang 3 dépend du choix de seuil et du partage.
- Avec r=4/5, seuil ε=2/5 : premier partage p=3/4, stocks 12/25 et 4/25, réserve 9/25. Diviser la branche 12/25 à p=1/2, stocks finaux 4/25, 96/625, 96/625, réserve 333/625. Bilan 1 exact ; rang 3 terminal.
- Avec une innovation à chaque division et sans seuil, 12 divisions successives produisent un rang 13 ; cela réfute une sélection intrinsèque de 3 par ces postulats.
- À rang 2, pour v et w orthonormés, p=1/2 et r=1, choisir u=w/2 conserve le rang 2, tandis qu'une innovation orthogonale à W produit le rang 3. Mêmes stocks et angles de division, géométrie relationnelle globale différente.

Qualification : `node --test tests/codex-emergentia.cjs`, Node v22.16.0, 6/6 tests, arithmétique rationnelle BigInt. Contrôle du rang, bilan, somme vectorielle en norme quadratique, permutation des enfants, contre-exemples et borne de terminaison. Le code est un oracle de recherche, non une capacité de production ; la matrice dense croît et l'élimination exacte n'est pas une optimisation pour les grandes simulations. Pas de modification de l'interface ORIGO, pas de test physique, pas de publication GitHub.

## UNI-16 — Obstacles à l'universalité

Sans règle de différenciation, l'identité est aussi une évolution conservative et équivariante. Une configuration invariant sous toutes les rotations autour d'un axe ne peut sélectionner par une dynamique déterministe équivariante une direction transversale unique. Une paire relationnelle non orientée peut être définie par son Gram, mais son orientation absolue ne l'est pas. Pour une symétrie des enfants, p=1/2 ne sélectionne aucun enfant privilégié ; p≠1/2 est une donnée asymétrique. La parcimonie dimensionnelle choisit de rester dans W dès que possible ; l'innovation maximale choisit le contraire. Le bilan ne départage pas ces deux choix. Aucune dérivation de la dimension physique 3, des quatre interactions, d'une métrique temporelle ou de constantes physiques.

## Registre

| ID | État |
|---|---|
| UNI-01 | État relationnel et comptabilité définis sous hypothèses |
| UNI-02 | Origine de rang 1 candidate |
| UNI-03 | Différenciation conditionnelle ; déclenchement intrinsèque ouvert |
| UNI-04 | Critère exact d'augmentation de rang ; sélection de dimension ouverte |
| UNI-05 | Loi angle–partage déduite des deux postulats ; origine des postulats ouverte |
| UNI-07 | Terminaison de division sous seuil et contraction uniforme ; stabilité physique ouverte |
| UNI-16 | Contre-exemples intégrés |
| UNI-19 | Six tests exacts ciblés ; intégration ORIGO non réalisée |
| UNI-06/08–15/17–18/20 | Ouverts, inchangés |

Suite proposée : UNIVERSALITAS II · SELECTIO. Chercher une loi locale sélectionnant les corrélations entre innovations, leur couplage aux angles et stocks préexistants, et leur déclenchement, sans imposer un rang 3 ni un seuil comme vérité physique. Comparer les modèles à données et observables identiques ; conserver les contre-exemples. Aucun changement de dépôt publié.

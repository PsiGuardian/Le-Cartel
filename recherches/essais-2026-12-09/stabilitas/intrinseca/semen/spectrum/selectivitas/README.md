# UNIVERSALITAS — SPECTRUM III · SELECTIVITAS

**ANGLE · ÉNERGIE · SYMÉTRIE · TRANSMISSION · TEMPS**

Branche fille de [SPECTRUM](../README.md), dans SEMEN / INTRINSECA / STABILITAS. Base : `e0798f8912c2e300c6451ece7cf3b6f908a4bf70`. Les hypothèses et résultats négatifs antérieurs sont conservés. Ne pas confondre avec CODEX XXXV — SPECTRUM. Ici, un anneau numérique complexe canonique sert de témoin, pas de modèle cosmologique ni de nouvelle loi électromagnétique. L'angle primordial, la fréquence absolue cosmologique et l'émergence de la symétrie ne sont pas déduits.

## SEL-01/02 — Sélection angulaire exacte

Sur n orientations theta_j=2πj/n, la moyenne C_s=n⁻¹ Σ exp(i s theta_j), pour s entier, vaut 1 si s=0 modulo n, 0 sinon (somme géométrique). Les caractères exp(i m theta_j) sont orthogonaux pour m modulo n. Une rotation cyclique multiplie le monôme ∏ a_m^{p_m} conj(a_m)^{q_m} par exp(i 2π Σ m(p_m−q_m)/n). Dans un Hamiltonien polynomial invariant par cette rotation, l'indépendance des monômes impose que seuls les termes de charge angulaire Σ m(p_m−q_m)=0 mod n puissent avoir un coefficient non nul. La règle est nécessaire, pas suffisante : un coefficient autorisé peut être nul pour d'autres raisons. L'invariance par phase globale U(1) impose en plus Σ p_m=Σ q_m. Une symétrie prescrite produit une règle de sélection, sans table de permissions arbitraire.

## SEL-03 — Ordre minimal d'une conversion directe

Pour deux indices distincts a,b, le monôme (a_a conj(a_b))^r est admissible exactement lorsque r(a−b)=0 mod n. Le plus petit entier positif est r_min=n/gcd(n,|a−b|), de degré total 2r_min. Preuve : diviser la congruence par le pgcd ; les facteurs restants sont premiers entre eux. Pour n=12 et a=0, b=6,4,1 : r_min=2,3,12, degrés 4,6,24. Ceci ne concerne que la conversion directe par un monôme à deux modes et conservation de l'action totale. D'autres modes permettent des conversions indirectes dès le degré 4. La résonance temporelle (somme signée des pulsations nulle) est une autre condition ; elle n'est pas impliquée par la règle angulaire. Une conversion non résonante peut également avoir un effet fini. L'ordre admissible n'est ni une vitesse ni une preuve de découplage à tous ordres.

## SEL-04 — Rupture angulaire et borne

Pour theta'_j=theta_j+delta_j, si s était interdit, C'_s=n⁻¹ Σ e^{is theta_j}(e^{is delta_j}−1). Comme |e^{ix}−1|≤|x|, |C'_s|≤min(1, |s| n⁻¹ Σ|delta_j|). Cette borne concerne les moyennes uniformément pondérées (pas tout Hamiltonien arbitraire). Les décisions exactes sont en arithmétique entière modulo n ; le module complexe mesuré est Float64 et peut contenir des résidus d'arrondi. Une rotation globale uniforme conserve exactement les zéros ; certaines perturbations préservant un sous-groupe aussi. Dans le témoin linéaire à deux modes de SPECTRUM, si g_eff=g0 C'_s (hypothèse de factorisation), sa borne de module peut être insérée dans L_max=4|g_eff|²/(delta_omega²+4|g_eff|²). À résonance exacte un g_eff non nul même très petit peut produire un échange complet à temps suffisamment long. Le défaut de potentiel utilisé plus bas est indépendant de cette perturbation géométrique : aucune équivalence entre leurs amplitudes n'est postulée.

## SEL-05/06/07 — Hamiltonien local unique et fermeture

Utilisons les modes a_m et leur DFT inverse unitaire psi_j=n⁻¹/² Σ_m a_m exp(i m theta_j). Le modèle test est

    H = Σ_m omega_m |a_m|² + lambda/2 Σ_j |psi_j|⁴ + Σ_j V_j |psi_j|²,
    omega_m = omega_c + 4 kappa sin²(π m/n),
    V_j = epsilon cos(ell theta_j),
    i dot a_m = ∂H/∂conj(a_m).

Le symbole circulant reprend la structure discrète de CODEX XXXV-SPECTRUM ; le modèle de type Schrödinger discret est distinct des oscillateurs réels d'APERTURA. Toutes les valeurs sont normalisées ; lambda>=0, kappa>=0, epsilon réel. H et N=Σ_m |a_m|² sont conservés en temps continu (Hamiltonien autonome et phase globale). Le couplage linéaire est local en représentation sites (voisins périodiques), le défaut et la non-linéarité sont locaux. Il n'y a pas de champ auxiliaire ni d'effacement des interactions. Ce modèle ne garantit pas une vitesse finie de propagation physique. Les modes sont des organisations du même anneau, non des univers démontrés.

Sur un état ne contenant que deux modes distincts a,b, le terme quartique évalué sur cet état vaut

    lambda/(2n)(I_a² + I_b² + 4 I_a I_b + 2 Re(a_a² conj(a_b)²) * [2(a−b)=0 mod n]).

Il en résulte un couplage de phase croisée de coefficient 2 lambda/n, toujours autorisé par la symétrie. Même si la conversion directe quartique est interdite, les pulsations instantanées reçoivent les contributions croisées 2 lambda I_b/n et 2 lambda I_a/n. Cette restriction d'énergie à deux modes n'est pas nécessairement un sous-espace invariant ; elle ne prédit pas leur évolution complète. Un témoin exact à action individuelle constante mais fréquences mutuellement dépendantes est le Hamiltonien séparé en actions plus chi I_a I_b, déjà établi dans SPECTRUM. Une symétrie indépendante de chaque phase n'interdit pas ce terme. L'indépendance complète exige, dans le cadre canonique produit, l'absence de toute interaction mixte non constante, et non seulement l'interdiction des transferts d'action. Les symétries de rotation et de phase proposées ne suffisent donc pas à établir l'invisibilité dynamique universelle.

Pour epsilon=0, l'équation du mode m contient les triplets m=p+q−r mod n. Pour un support initial L, choisir a dans L et d=gcd(n,{l−a:l∈L}). La classe C={m:m=a mod d} est fermée par p+q−r. La partie linéaire est diagonale et le champ de vecteurs reste tangent au sous-espace des modes dans C, donc ce sous-espace est invariant par unicité. C est la plus petite classe affine fermée par cette opération contenant L : en translatant a à zéro, la fermeture sous somme et opposé engendre le sous-groupe des différences. Cela ne signifie pas que chaque mode autorisé sera effectivement peuplé. Un mode pur reste pur ; sa pulsation vaut omega_m+lambda N/n. La règle s'étend aux non-linéarités polynomiales locales U(1) invariantes (r indices positifs et r−1 négatifs dans le champ de vecteurs). Dans le cas du défaut harmonique ell, les indices se déplacent aussi de ±ell ; si d divise ell, C reste invariant. Sinon, le nouveau sous-groupe engendré a pour pas gcd(d,ell). Une petite rupture peut donc changer le sous-espace admissible sans garantir la quantité de fuite.

Pour n=12, L={0,4}, C={0,4,8}. Le degré minimal de conversion directe 0↔4 vaut 6 ; pourtant le terme cubique de l'équation alimente 8 par 4+4−0 ou 0+0−4, même lorsque ce mode est vide initialement. C'est le contre-exemple à une protection à deux modes basée uniquement sur le degré minimal. Il n'y a aucune suppression de mode dans le code : tous les modes sont calculés.

## SEL-08 — Stabilité de la bande interdite

Réutilisation de Spectrum.bands (chaîne à deux inerties). Dans une matrice dynamique hermitienne massiquement normalisée, si ||E||₂≤eta, le principe min-max donne |lambda'_i−lambda_i|≤eta pour les valeurs propres ordonnées. Une garde en valeurs propres (pulsations au carré) de largeur D=u−l reste donc strictement positive lorsque 2 eta<D. Si u−eta>l+eta, la garde en pulsations est au moins sqrt(u−eta)−sqrt(l+eta) pour les valeurs propres positives séparant les deux groupes. Pour m=1, M=4, k=omega0=1 : l=1.5, u=3, D=1.5, garde initiale sqrt(3)−sqrt(1.5)=.5073059362. Pour eta=.1, la borne en pulsation vaut sqrt(2.9)−sqrt(1.6)≈.438. Au-delà d'eta=.75, la borne ne garantit plus la séparation ; cela n'implique pas que la garde ferme. Cette preuve concerne le spectre linéaire perturbé d'une matrice hermitienne (ou les fibres Bloch avec borne uniforme). Ne pas l'appliquer à la stabilité non linéaire, à la naissance d'états de défaut ni à une nouvelle géométrie sans vérifier les hypothèses. Référence classique : https://epubs.siam.org/doi/10.1137/1.9780898719079 (Weyl, perturbation spectrale).

## SEL-09 — Comparaison et mesures

Intégrateur de Strang : demi-pas linéaire diagonal exact, DFT inverse, pas local exact psi_j→exp(−i dt(V_j+lambda|psi_j|²))psi_j, DFT directe, demi-pas linéaire. Les deux sous-flots sont unitaires, réversibles ; l'action est conservée à l'arrondi près. H n'est pas exactement conservé par le pas composé. Pas externe explicite ; aucun filtrage du sous-espace et aucune boucle de simulation cachée. O(n²) pour la DFT directe, choix explicite pour les anneaux de taille <=128 ; pas de FFT nécessaire pour ce petit témoin. Les coefficients sont précalculés. L'interface utilise le même moteur. Les expériences durent 20 unités, dt=.01 sauf raffinements .005 ; N=1, kappa=omega_c=1, action initiale également répartie, phase du second mode .31 rad. Les maxima sont échantillonnés à chaque pas, non des supremums certifiés continus.

| Cas | Max action hors modes initiaux | Max action hors classe C |
|---|---:|---:|
| 12 sites, mode pur | 8.39e−25 | 8.39e−25 |
| 12, 0/4, linéaire | 9.09e−25 | 8.90e−25 |
| 12, 0/4, lambda/n=1 | 6.35767 % | 5.03e−20 |
| même, dt=.005 | 6.35921 % | 2.39e−19 |
| 12, 0/1 | 31.07348 % | 0 (classe entière) |
| 12, 0/4, epsilon=.001, ell=1 | 16.15839 % | 15.65993 % |
| 12, 0/4, epsilon=.01, ell=1 | 70.85930 % | 68.72684 % |
| même, dt=.005 | 70.86040 % | 68.72833 % |
| 12, 0/4, epsilon=.1, ell=1 | 99.13275 % | 95.80148 % |
| 12, 0/4, epsilon=.01, ell=4 | 6.66636 % | 5.43e−20 |
| 24, 0/8, epsilon=.01, ell=1 | 11.48047 % | 10.13347 % |
| 24, 0/8, epsilon=.01, ell=2 | 70.85930 % | 68.72684 % |

Les valeurs scientifiques en notation e−... de la table sont des fractions d'action, les pourcentages sont explicitement marqués. Le cas 0/6 reste dans la classe {0,6} analytiquement ; le résidu maximal Float64 hors classe est 4.43e−14, cohérent avec une amplification numérique. Ne pas interpréter le résidu comme une transmission physique. Les résultats montrent une sensibilité au défaut dans ces essais finis, pas un taux universel de fuite ni une preuve de chaos. Sur le cas 0/4 epsilon=.01, le raffinement réduit l'écart maximal absolu de H de 6.5000e−5 à 1.62494e−5 (~4), tout en conservant la fuite mesurée à ~0.0015 point près. Sur les quinze essais, l'écart absolu max d'action est inférieur à 1.9e−12.

La comparaison des anneaux 12,24,48 (indices 0,n/3 et lambda/n=1) donne le même maximum de fuite vers le troisième mode (~6.35767 %) et les mêmes trajectoires modales aux arrondis près. Preuve : si n'=rn et a'_{rm}=a_m, alors psi'_j=psi_{j mod n}/sqrt(r), le symbole omega'_{rm}=omega_m, et lambda'=r lambda compense le facteur 1/r dans le sous-flot local ; avec ell'=r ell le défaut se répète lui aussi. L'identité s'étend au champ continu en temps. Elle exprime une répétition exacte et une classe de similitude, pas un raffinement spatial à taille physique constante ni une preuve multiscalaire cosmologique. Le défaut ell=1 sur 24 n'est pas le même défaut répété que sur 12 ; sa fuite différente est attendue. Le contrôle ell=2 retrouve la trajectoire.

## Qualification et reproductibilité

`node --test test*.cjs` : 26/26, 15 nouveaux et 11 SPECTRUM réexécutés. `node experience.cjs > experience.csv` : 15 expériences. `SELECTIVITAS.html` autonome ; le gabarit `ui.html` remplace /*ENGINE*/ par oscillatio.js, spectrum.js et selectivitas.js concaténés dans cet ordre. Les deux premiers et test-spectrum.cjs sont les copies figées de SPECTRUM, inchangées. Chromium : chargement, sélection, pas, démarrage/pause, défaut compatible, export JSON, viewport 390px sans débordement, aucune exception observée. Pas de test mobile physique, pas de campagne historique intégrale (225 tests antérieurs non relancés). Aucune revendication d'unification gravité/forte ni de preuve de plusieurs univers. Les nouvelles fréquences sont les pulsations du modèle ; elles ne sont pas dérivées des fréquences absolues hypothétiques 849464884/885. Le modèle présuppose une symétrie cyclique et une métrique de sites.

## Registre

| ID | Résultat |
|---|---|
| SEL-01 | Sélection angulaire démontrée pour C_n |
| SEL-02 | Règles des monômes invariants démontrées |
| SEL-03 | Ordre direct minimal ; contre-exemple par intermédiaires |
| SEL-04 | Borne angulaire et borne de fuite linéaire conditionnelle |
| SEL-05 | Déphasage croisé permis ; indépendance complète ouverte |
| SEL-06 | Classe affine invariante démontrée et testée |
| SEL-07 | Protection exacte conditionnelle ; défauts incompatibles réfutent robustesse générale |
| SEL-08 | Borne spectrale linéaire et mesures de fuite sous défaut |
| SEL-09 | Similitude par répétition démontrée, pas de raffinement physique |
| SEL-10 | 26 tests, publication vérifiée séparément |

## Suite proposée — SELECTIVITAS II · SEPARATIO

Établir les conditions d'indépendance entre classes, rechercher les interactions mixtes invariantes qui subsistent, distinguer invariance d'un sous-espace et indépendance de deux sous-systèmes présents simultanément, étudier la robustesse des symétries et les limites à la détection. Conserver les branches historiques. Ne pas postuler un filtre parfait, un espace produit séparable ou une interdiction de transmission pour obtenir l'indépendance souhaitée.

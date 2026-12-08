# UNIVERSALITAS — RELATIVITAS
## Couplage du maintien relatif et du maintien global

Statut : proposition de synthèse du Livre IV, sans numéro de théorème attribué. Aucun changement de RELATIO, CAMPUS, ORIGO ou des frameworks. Le résultat mathématique ci-dessous reformule le couplage standard des champs de jauge et de la gravitation ; aucune priorité de découverte n'est revendiquée.

### 1. Terminologie

- Maintien relatif : organisation interne d'un sous-système par ses interactions propres. L'interaction forte est le cas physique étudié, non la définition de toute cohésion locale.
- Maintien absolu : nom de recherche pour la géométrie commune de la composition entière ; ne désigne ni un référentiel privilégié, ni une énergie globale toujours définie, ni une garantie de stabilité.
- Angle : distinguer direction euclidienne, connexion de jauge interne et connexion de l'espace-temps.

L'analogie du chemin informatique est structurelle : un chemin relatif est interprété dans un contexte, mais l'espace-temps n'a pas de racine ni de coordonnées absolues privilégiées.

### 2. Théorème de compatibilité du couplage

Hypothèses : variété lorentzienne orientée de dimension quatre, munie des structures nécessaires aux champs fermioniques ; métrique dynamique g ; connexion de jauge SU(3) A ; champs de quarks psi. Action classique, minimalement couplée, invariante sous les difféomorphismes et les transformations de jauge ; variations à support compact. Unités naturelles c = hbar = 1. Une solution suffisamment régulière des équations d'Euler-Lagrange est supposée exister ; aucun théorème d'existence n'est revendiqué.

Action :

$$S[g,A,\psi]=\frac{1}{16\pi G_N}\int_M (R-2\Lambda)\sqrt{-g}\,d^4x + S_{\mathrm{fort}}[g,A,\psi]+S_{\mathrm{autres}}.$$

Courbure interne (convention matricielle absorbant les facteurs de couplage dans A) :

$$F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu+[A_\mu,A_\nu].$$

Tenseur énergie-impulsion du secteur fort :

$$T^{\mathrm{fort}}_{\mu\nu}=-\frac{2}{\sqrt{-g}}\frac{\delta S_{\mathrm{fort}}}{\delta g^{\mu\nu}}.$$

**Énoncé.** Sur toute solution des équations couplées, le secteur fort contribue à la source de courbure de la métrique commune par son tenseur énergie-impulsion. Réciproquement, la métrique intervient dans ses équations de champ. Le tenseur total satisfait la conservation covariante. Si le secteur fort n'échange pas d'énergie-impulsion avec les autres secteurs non gravitationnels, son tenseur satisfait séparément la conservation covariante sur ses équations de mouvement.

**Preuve.** La variation métrique de l'action donne

$$G_{\mu\nu}+\Lambda g_{\mu\nu}=8\pi G_N (T^{\mathrm{fort}}_{\mu\nu}+T^{\mathrm{autres}}_{\mu\nu}).$$

L'identité de Bianchi contractée et la compatibilité métrique donnent

$$\nabla^\mu G_{\mu\nu}=0,\qquad \nabla^\mu g_{\mu\nu}=0,$$

et donc

$$\nabla^\mu T^{\mathrm{total}}_{\mu\nu}=0.$$

L'invariance par difféomorphisme du secteur isolé, sur ses équations de mouvement, donne la conservation séparée : pour une variation infinitésimale engendrée par un champ vectoriel compactement supporté xi, delta g^{mu nu} = -2 nabla^{(mu} xi^{nu)}. La variation de l'action de matière, après intégration par parties, est proportionnelle à l'intégrale de xi^nu nabla^mu T_{mu nu}. Sa nullité pour tout xi impose la divergence nulle. En présence d'échanges avec d'autres secteurs, seule la somme des bilans est nécessairement nulle.

Enfin, l'action de jauge contient une contraction du type g^{mu rho} g^{nu sigma} Tr(F_{mu nu} F_{rho sigma}) et la densité de volume sqrt(-g). Les champs de quarks utilisent en outre une structure de spineurs et la connexion de spin. La métrique intervient donc dans la dynamique interne. CQFD.

### 3. Corollaire de composition

Dans un régime classique effectif, le tenseur d'une structure composée inclut les contributions de ses constituants et de leurs interactions. Dans le régime faible, statique et non relativiste, l'équation de Poisson se retrouve avec une densité de masse effective ; pour un corps isolé, son énergie au repos complète détermine sa masse inertielle. Il ne faut pas compter deux fois l'énergie des interactions. Dans un système relativiste, les contraintes et les flux interviennent également dans T.

La masse des hadrons inclut des contributions de la dynamique QCD, et ne se réduit pas aux masses des quarks. Ce fait ne signifie pas que leur cohésion est produite par la gravitation.

### 4. Limites et contre-exemples

- Une théorie de jauge SU(3) peut être formulée en espace-temps plat, sans gravitation dynamique. La relativité restreinte ne déduit pas la QCD ; la relativité générale ne détermine pas SU(3), les charges de couleur ou la constante de couplage forte.
- La courbure de jauge interne et la courbure riemannienne agissent sur des espaces différents. Leur langage géométrique commun ne prouve pas leur identité.
- La conservation covariante est locale. Une énergie globale conservée requiert des conditions supplémentaires, par exemple une symétrie temporelle de Killing et des conditions de flux appropriées.
- L'action classique Einstein–Yang–Mills avec quarks classiques n'est pas une quantification complète de la gravitation et ne démontre ni confinement quantique ni écart de masse.
- Le maintien relatif ou global n'implique pas l'existence ni la stabilité d'une composition. Aucune équation nouvelle ni prédiction physique originale n'est établie ici.

### 5. Conjecture à poursuivre

Peut-on déduire les connexions interne et métrique d'une même structure relationnelle plus fondamentale, sans les introduire indépendamment, puis retrouver SU(3), la dynamique QCD, les équations d'Einstein et leurs régimes expérimentaux ?

| ID | Recherche | État |
|---|---|---|
| RELV-01 | Définition local/global sans référentiel absolu | Formulée |
| RELV-02 | Couplage variationnel gravitation–secteur fort | Résultat standard démontré sous hypothèses |
| RELV-03 | Bilans covariants et composition | Démontrés sous hypothèses |
| RELV-04 | Comparaison des courbures interne et métrique | Distinction établie |
| RELV-05 | Raccordement à RELATIO/CAMPUS non abélien SU(3) | Ouvert |
| RELV-06 | Confinement, échelles et tenseur effectif | Ouvert |
| RELV-07 | Origine commune des deux connexions et prédiction falsifiable | Conjecture ouverte |

### Références de confrontation

- D. Tong, General Relativity, §4, The Einstein Equations : https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S4.html
- Einstein–Yang–Mills theory: gauge invariant charges and linearization instability, EPJC (2021) : https://doi.org/10.1140/epjc/s10052-021-09460-7
- X. Ji, Breakup of hadron masses and the energy-momentum tensor of QCD, Phys. Rev. D 52 (1995) : https://doi.org/10.1103/PhysRevD.52.271
- Trace Anomaly, Massless Scalars and the Gravitational Coupling of QCD : https://arxiv.org/abs/1005.4173

Fondements internes à confronter : recherches/INTERACTIO-PRIMORDIALIS.md (RELATIO), recherches/INTERACTIO-PRIMORDIALIS-II-CAMPUS.md (CAMPUS), théorème XLI COVARIANTIA. Document de recherche local, non publié, non formalisé dans Lean.

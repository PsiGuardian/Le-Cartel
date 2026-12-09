# UNIVERSALITAS — RELATIVITAS V · UNITAS

**Statut :** théorème conditionnel de réaction oscillatoire, laboratoire mécanique classique et réfutation d'un noyau candidat ; aucune unification physique démontrée. Base de compatibilité : PsiGuardian/Le-Cartel, main au commit `2b508011ea5de9f764c70d5e083b490dde1f68b9`, `recherches/essais-2026-12-08/sources/universalitas/`. RELATIVITAS I (couplage Einstein–Yang–Mills) et RESONANTIA restent distincts et inchangés scientifiquement. Constitution : ANGLE · ÉNERGIE · SYMÉTRIE · TRANSMISSION · TEMPS.

## 1. Théorème de réaction oscillatoire

Soient X les positions géométriques, P leurs impulsions, q des coordonnées oscillatoires, p leurs impulsions, M>0 et K(X) une matrice réelle symétrique différentiable, définie positive. En unités de modèle et avec inertie oscillatoire unitaire, posons

$$H=\frac{|P|^2}{2M}+\frac{|p|^2}{2}+\frac12 q^T K(X)q.$$

Les équations canoniques donnent X'=P/M, q'=p, p'=-Kq, et $P'_a=-\tfrac12 q^T(\partial_a K)q$. La dérivation de H annule exactement les quatre contributions : H'=0. Cette réaction ne constitue pas un terme de force indépendant. Elle résulte de la dépendance de l'énergie oscillatoire à la géométrie.

Pour un mode propre simple normalisé u, $Ku=\omega^2u$. En dérivant puis multipliant par u^T, on obtient $u^T(\partial_a K)u=2\omega\partial_a\omega$. Si q=A u cos(ωt+φ) avec géométrie figée, $E=\omega^2 A^2/2$ et $\langle qq^T\rangle=(J/\omega)uu^T$ où J=E/ω. Donc

$$\boxed{\langle F_a\rangle=-J\partial_a\omega.}$$

Pour plusieurs modes de fréquences distinctes, la moyenne temporelle infinie à géométrie figée donne la somme des contributions (les termes croisés s'annulent). Pour des modes dégénérés, la formule par actions séparées suppose une moyenne incohérente de phases ou une covariance diagonale dans la base choisie ; un état cohérent exige la covariance complète. À géométrie mobile, l'approximation adiabatique exige une variation lente, des écarts spectraux appropriés, et l'absence de passage par des résonances qui invalident le maintien des actions. Le moteur dynamique n'utilise pas cette approximation : il résout les équations canoniques instantanées.

## 2. Candidat expérimental : interaction de recouvrement

Sur un graphe non orienté fixe, on choisit une seule loi de recouvrement, gaussienne, **postulée** et non déduite d'ORIGO :

$$z_{ij}=k\exp[-|X_j-X_i|^2/(2\ell^2)],\qquad V=\tfrac12\omega_0^2\sum_i q_i^2-\sum_{(i,j)} z_{ij} q_iq_j.$$

Pas de potentiel newtonien, linéaire, collision, ressort géométrique ou stabilisation prescrite. K_ii=ω₀², K_ij=-z_ij sur les liens. Le domaine suffisant ω₀²>k d_max garantit par dominance diagonale stricte que K est positive pour toute géométrie. Le potentiel reste borné inférieurement par zéro. La force exacte sur i due à j est $z_{ij}q_iq_j(X_j-X_i)/\ell^2$. Les forces centrales opposées garantissent la conservation de l'impulsion et du moment cinétique total dans le système continu. La variation de longueur induite par un changement d'angle modifie K ; le triangle à deux bras unitaires sert de banc de mesure angulaire, pas de contrainte dans la simulation libre.

Pour une paire, ω_b=√(ω₀²-z), ω_h=√(ω₀²+z), vecteurs propres (1,1)/√2 et (1,-1)/√2. À actions fixées J_b,J_h :

$$F_r=-\frac{zr}{2\ell^2}\left(\frac{J_b}{\omega_b}-\frac{J_h}{\omega_h}\right).$$

Le mode bas est attractif, le haut répulsif pour k>0, r>0 et action non nulle. L'absence de transmission ou d'excitation donne une force nulle. Ce dernier contrôle et la dépendance au mode constituent des différences avec la gravitation universelle (aucune interprétation en masse physique n'est donnée).

## 3. Résultat négatif analytique : absence de maintien à distance finie pour la paire adiabatique

L'énergie effective à actions constantes est $U(z)=J_b\sqrt{\omega_0^2-z}+J_h\sqrt{\omega_0^2+z}$. Pour J_b+J_h>0, $U''(z)=-J_b/[4(\omega_0^2-z)^{3/2}]-J_h/[4(\omega_0^2+z)^{3/2}]<0$. Pour r>0 et k>0, z'(r)≠0. En un point stationnaire à distance strictement positive, U_z=0, donc U_rr=U_zz(z')²<0 : maximum strict, instable dans l'approximation adiabatique. L'équilibre à r=0 ne constitue pas un corps étendu ; le moteur autorise la coïncidence. Cette preuve ne traite pas la stabilisation dynamique non adiabatique ni les réseaux plus grands.

À grande distance, $F_r=O(r e^{-r^2/(2\ell^2)})$ et U tend vers ω₀(J_b+J_h). Le noyau ne possède donc ni queue newtonienne 1/r² ni confinement statique asymptotiquement linéaire. Aucun ajustement d'un k ou ℓ fini ne change cette conclusion pour cette paire. Ne pas généraliser cette réfutation à toutes les théories oscillatoires.

## 4. Expériences reproductibles

Paire, ω₀=6, k=4, ℓ=1, M=20. CSV : r de 0,1 à 8, 80 lignes, J=1 sur le mode bas ou haut. Référence newtonienne normalisée à r=1, hors dynamique.

| r | F bas | F haut | Référence |
|---:|---:|---:|---:|
|0.5|-0.15487166|0.14036210|-0.83741743|
|1|-0.20935436|0.19569038|-0.20935436|
|2|-0.09090963|0.08955272|-0.05233859|
|4|-0.00044729|0.00044728|-0.01308465|
|8|-3.37711e-14|3.37711e-14|-0.00327116|

Dynamique libre, H initial 1, distance initiale 1, impulsions initiales nulles, 1500 pas de 0,004 (t=6) : r=0,93495543 en mode bas, 1,05683883 en mode haut. Écart absolu maximum d'énergie respectivement 1,34290e-4 et 1,53695e-4. Impulsion et moment cinétique contrôlés sur cube. Excitation locale sur paire t=20 : erreurs maximales 5,78401e-4 (dt=.008), 1,44617e-4 (.004), 3,61548e-5 (.002). La convergence d'ordre deux est mesurée ; la conservation exacte est celle des équations, pas de leur intégration numérique.

Triangle : mode bas, bras unitaires, 30° donne ω=5,51358 et couple -0,11534 ; 90° donne ω=5,63517 et couple -0,07897. Le calcul du couple par projection du gradient cartésien est vérifié par différences finies.

Fragment ORIGO g3 : 16/560 jonctions, 15 liens conservés, 32 liens coupés ; ω₀=10 pour le graphe en étoile de degré maximal 15, afin de garder k jusqu'à 5 dans le domaine positif. Frontières libres aux coupures, topologie fixe, aucune mutation de l'état ORIGO. L'énergie de propagation ORIGO n'est pas réutilisée ni comptée dans H ; excitation expérimentale autonome distincte.

## 5. Confrontation physique et direction suivante

La gravitation exige notamment universalité du couplage, limite newtonienne, propagation causale, déviation lumineuse et dynamique tensorielle compatible avec les équations d'Einstein. Le modèle classique à coordonnées scalaires et graphe fixe ne satisfait pas ces exigences. Le secteur fort exige les symétries de jauge SU(3), les degrés de liberté quantiques de couleur, un régime de confinement entre sources statiques et la rupture de corde en présence de quarks dynamiques. Une force constante ne suffirait pas à établir QCD.

Piste UNITAS II · CAMPUS RESONANS : une loi locale de transmission par champ propagatif avec modes de grande longueur d'onde, plutôt qu'un noyau de recouvrement à portée caractéristique. Un flux conservé Q à travers une surface S de section A vérifie par Cauchy–Schwarz $\int_S |j|^2 dS\ge Q^2/A$ ; pour une densité uniforme normale, égalité. En sphère A=4πr², l'amplitude normale moyenne est Q/(4πr²). Dans un tube de section constante A, l'énergie quadratique minimale par unité de longueur est Q²/(2A), pour une densité énergétique conventionnelle |j|²/2. Ces deux géométries illustrent des comportements issus de la même loi locale, mais la formation du tube, les sources, le signe de la réaction mécanique, la causalité et l'universalité restent à dériver. Ne pas imposer le tube ou la loi de force recherchée. Ce calcul est une piste analytique, non un résultat du simulateur UNITAS.

Références : David Tong, Classical Dynamics §4, adiabatic invariants, https://davidtong.org/teaching/classical-dynamics/dynhtml/S4 ; Wells & Siklos, https://arxiv.org/abs/physics/0610084 ; QCD static potential and flux tube, https://doi.org/10.1103/PhysRevD.107.034511 ; relativité et équivalence, https://doi.org/10.1007/s41114-018-0017-4 ; polarisations tensorielles, https://pmc.ncbi.nlm.nih.gov/articles/PMC5255530/.

## 6. Implémentation, tests et limites

`recherches/unitas.js` : noyau générique expérimental (sans DOM) ; réutilise Resonantia.graph, preset, fromOrigo et diagonalize (seul changement de resonantia.js : export du solveur existant). `unitas-ui.js`, `unitas.html` : interface ; `tests/codex-unitas.cjs` : 16 tests. Intégrateur Verlet symplectique, pas prudent ≤0,1/√(ω₀²+k d_max). Coût d'évaluation O(n+e) ; spectre dense à la demande ; oracle analytique paire pour les écarts sous tolérance de Jacobi. Pas de recalcul spectral à chaque pas. Pour les modes dégénérés, le mélange spectral représente une moyenne incohérente, non toute excitation possible. Graphe jusqu'à 64 nœuds (16 pour le fragment de démonstration). Caméra 3D projetée sur Canvas 2D ; aucun GPU nécessaire. L'interface et les balayages sont indépendants du pas dynamique. Aucun champ de propagation retardée, contact, déformation de segments avec épaisseur, morphogenèse ou dissipation dans ce modèle.

Exécution : `node --test tests/codex-unitas.cjs`. Les 109 tests historiques du socle publié passent avec `ORIGO_REFERENCE=../origo-v5.2/origo-engine.js node --test tests/codex-*.cjs` dans `sources/universalitas` avant application du patch ; sans cette variable, un test est ignoré. Chromium : chargement, pause/pas, ORIGO g3, balayage angulaire, export, écran mobile 390px, aucune erreur JS. Pas de qualification longue durée ni sur matériel cible. Patch à appliquer dans `sources/universalitas/` ; il inclut les sources et tests nouveaux, resonantia.js avec export ajouté, documentation et CSV. Autonomia.js est une dépendance inchangée déjà présente dans la base. Le HTML autonome séparé embarque toutes les dépendances.

| ID | État |
|---|---|
| UNI-01 | Couplage angle-fréquence qualifié via longueurs du triangle |
| UNI-02 | Gradient mécanique exact, réaction moyenne conditionnelle démontrée |
| UNI-03 | Conservation analytique, convergence numérique qualifiée |
| UNI-04 | Attraction/répulsion selon les modes qualifiées |
| UNI-05 | Équilibre à distance non nulle instable pour la paire adiabatique ; autres configurations ouvertes |
| UNI-06 | Couplage sur graphe et fragment ORIGO qualifié, couplage entre organismes autonomes non démontré |
| UNI-07 | Noyau candidat réfuté pour queue newtonienne |
| UNI-08 | Noyau candidat réfuté pour confinement linéaire asymptotique |
| UNI-09 | Partiel : interactions locales/collectives, pas de maintien gravitationnel |
| UNI-10 | Signature distinctive du candidat : signe dépendant du mode et décroissance rapide |
| UNI-11 | Confrontation qualitative seulement ; équations d'Einstein non reproduites |
| UNI-12 | Confrontation qualitative seulement ; QCD non reproduite |
| UNI-13 | Unicité générale ouverte ; candidat gaussien direct insuffisant |

Aucun dépôt distant modifié pendant ce chantier. Les hypothèses ne constituent pas une nouvelle loi physique vérifiée.

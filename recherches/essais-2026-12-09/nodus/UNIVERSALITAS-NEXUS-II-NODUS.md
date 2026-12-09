# UNIVERSALITAS — NEXUS II · NODUS

ANGLE · ÉNERGIE · SYMÉTRIE · TRANSMISSION · TEMPS

## Objet et autorité
Extension de NEXUS, référence directe UNIVERSALITAS-IDENTITAS-II-NEXUS-patch.zip. Le noyau Identitas, Resonantia et Nexus est repris à l'identique. Nodus est un observateur, sans champ supplémentaire, force de cohésion, piège, amortissement ou excitation continue. La grille est numérique, fixe et préexistante. Les segments matériels facultatifs sont seulement annotés. Un seul champ scalaire réel discret est étudié, non le champ électromagnétique physique.

## Modèle
H = Σ_i (p_i²/2 + ω₀²q_i²/2 + βq_i⁴/4) + Σ_(i,j) κ(q_i−q_j)²/2. q'=p, p'=−ω₀²q−βq³−Lκq ; ω₀>0, β,κ≥0. Bilan continu exact, intégration Störmer–Verlet héritée, H numérique approché. Pour une région R, l'énergie e_R (énergie propre + demi-liens) vérifie e'_R=Σ_(i hors R,j dans R) κ(q_i−q_j)(p_i+p_j)/2. Pas de changement de loi constitutive.

### Deux conséquences analytiques
1. Un état statique satisfait p=0, ω₀²q+βq³+Lκq=0. Le produit scalaire par q donne ω₀²Σq²+βΣq⁴+κΣ_(i,j)(q_i−q_j)²=0 : tous les termes sont non négatifs et ω₀>0, donc q=0. Aucune concentration statique non nulle n'existe dans ce modèle fermé ; une organisation persistante doit être dynamique.
2. Si q_i=q_j=u et p_i=p_j=v partout, toutes les différences s'annulent ; l'évolution exacte reste uniforme, u''+ω₀²u+βu³=0. Pour β=0 la pulsation est ω₀. Ce mode collectif est indépendant de la frontière ouverte. Le champ unique admet donc un régime global exact et des excitations locales, mais leur identification aux interactions physiques n'est pas déduite.

La bande de petites oscillations sur grille cubique infinie est ω²=ω₀²+4κΣ sin²(k_a/2) ; sur réseau fini, borne ω≤sqrt(ω₀²+12κ). Une fréquence dominante estimée hors bande n'établit pas à elle seule une solution périodique ni sa stabilité. Voir Flach & Gorbach, Discrete breathers — Advances in theory and applications, Physics Reports 467 (2008), doi:10.1016/j.physrep.2008.05.002. 

## Observations
Centre élargi : centre + six voisins. Régions sources : points excités périphériques et voisins directs, en excluant le centre élargi. Leur disjonction est contrôlée. La participation P=H²/Σe_i² indique le nombre effectif d'échantillons porteurs d'énergie ; P=n pour distribution uniforme, P=1 pour localisation parfaite. Les barycentres locaux sont pondérés par e_i sur des régions fixes et ne sont ni corps ni trajectoires matérielles. Les fréquences sont estimées par passages à zéro croissants interpolés, au moins trois passages et amplitude supérieure à 10⁻¹⁰ fois le RMS spatial maximal dans la fenêtre ; pas de spectre complet. La sonde de moyenne globale peut être nulle alors que le champ est non nul. Les mesures de courant sont intégrées par trapèzes et comparées à la variation e_R.

Fenêtres fixes de 20 unités, échantillonnage 0,1. Critère descriptif, réglable via API : min(e_R/H)≥0,2 ET maximum global d'énergie situé à un même échantillon de R pendant ≥80 % des observations. En cas d'égalité, choix du premier index pour le diagnostic uniquement ; le test est conservateur en cas de pics multiples. Le seuil ne crée aucune dynamique et ne constitue pas un théorème de stabilité. Les fenêtres [0,20], [20,40], [40,60] partagent une observation aux extrémités. Pas de limite de temps imposée au moteur. L'interface garde 601 observations et deux accumulations d'énergie, pas l'intégralité des états successifs.

## Expériences
14 expériences, 42 fenêtres, toutes sans apport après t=0 ; rayon axial 2, ω₀=κ=1, H0=48 ; grille ouverte réfléchissante, dt=0,01 sauf raffinement 0,005. Conditions périphériques impulsionnelles cohérentes ou alternées ; deux contrôles à excitation centrale directe et un mode uniforme. CSV experience-nodus.csv. Moyenne e_R/H pendant [40,60] :

| Côté | Excitation cube | β | Moyenne | Minimum | Maximum |
|---|---|---:|---:|---:|---:|
|9|périphérie cohérente|0|5,9544 %|1,0001 %|11,5399 %|
|9|périphérie cohérente|8|6,1019 %|0,4608 %|11,2428 %|
|13|périphérie cohérente|0|1,1335 %|0,1323 %|2,3225 %|
|13|périphérie cohérente|8|7,5944 %|0,3335 %|14,3754 %|
|17|périphérie cohérente|0|0,6871 %|0,0578 %|1,7630 %|
|17|périphérie cohérente|8|0,7510 %|0,0899 %|1,5445 %|
|13|centre direct|0|0,2876 %|0,0674 %|0,9160 %|
|13|centre direct|8|98,5301 %|98,4365 %|98,6273 %|

Les 33 fenêtres périphériques ne satisfont pas le critère. Les 3 fenêtres du contrôle central non linéaire le satisfont, pas les autres témoins. Le pic central persiste 100 % de ces fenêtres. Sa pulsation estimée 5,52617 dépasse la borne linéaire sqrt(13)≈3,60555 ; 91,3515 % de H au centre seul en moyenne tardive. Cette localisation a été initialisée au centre : pas une émergence à partir des sources périphériques. La forte variation avec la taille de grille empêche d'attribuer la focalisation tardive à un régime indépendant des frontières. Raffinement de la configuration cubique cohérente non linéaire 13³ : moyenne tardive 7,59529 % contre 7,59435 % ; erreur maximale H/H0−1 6,90510e−5 contre 2,76329e−4 (échantillonnée). Max sur tous essais : 6,59684e−4 ; erreur intégrale de courant max 5,88462e−4 normalisée à H0. Pas de test limite continue spatiale.

Paire non linéaire 13³ : 94,5102 % (cohérent) et 94,5469 % (opposé) de H dans les deux régions sources en moyenne tardive ; barycentres séparés de 4,03683 et 4,03688 unités en moyenne. Pas de déplacement significatif démontré ni de force. Dans le témoin opposé, le plan médian est un nœud exact par antisymétrie ; sa fréquence d'amplitude n'est pas définie. Le mode uniforme 9³ conserve P≈729, fraction centrale 7/729, pulsation estimée 1,25033 pour β=8. Une organisation globale uniforme et une localisation non linéaire existent donc dans le même Hamiltonien sous des initialisations distinctes, pas encore sous forme d'une structure mécanique autonome.

## Reproduction
Node 22 : `node --test tests/codex-nodus.cjs` ; `node tests/experiment-nodus.cjs > experience-nodus.csv`. Le script scan.cjs est un balayage préliminaire optionnel (24 configurations, dt=0,01, t≤30, seuil non appliqué). Le module expose Nodus.lab(options), initial, snapshot, sample, summarize, classify. Sources historiques incluses uniquement comme dépendances autonomes ; elles ne sont pas modifiées. Lancer nodus.html avec ses scripts voisins, ou ouvrir le HTML autonome. Chromium vérifié : fenêtre de 20 t, témoin positif, vue moyenne, annotation, rotation/zoom, export JSON, lecture/pause, viewport 390 px, aucune exception observée. Pas de test sur téléphone physique. Qualification : 13 tests ciblés NODUS + 174 historiques, 187/187 réussis, aucun ignoré (voir qualification-complete.log).

## Registre
NOD-01/03/05 : estimateur de pulsations, nœuds par antisymétrie, borne de bande et mode uniforme ; spectre complet ouvert. NOD-02/04 : interférences et localisation étudiées ; persistance issue de la périphérie non obtenue. NOD-06 : maintien observé sur 60 t du contrôle non linéaire, pas une preuve illimitée. NOD-07/08 : deux régions localisées observées, barycentres diagnostiques ; pas de force ni de propagation autonome d'une concentration démontrée. NOD-09/10/11 : ouverts (grille fixe, pas de matière). NOD-12 : qualification numérique dans les limites documentées. Aucune identification à la gravitation ni à QCD. Pas de publication GitHub pendant cet incrément.

Suite proposée : NODUS III · CONVERGENTIA — étudier focalisation libre à partir de la périphérie (délais, phases, balayages de fréquences et énergie initiale), comparer taille du domaine et raffinement spatial, localiser les pics indépendamment du centre, mesurer fuites et persistance après arrivée des signaux, tester robustesse à perturbations et migration des excitations. Ne pas programmer un piège central. Ensuite seulement dériver la réaction mécanique d'une géométrie dynamique et vérifier le maintien absolu–relatif.

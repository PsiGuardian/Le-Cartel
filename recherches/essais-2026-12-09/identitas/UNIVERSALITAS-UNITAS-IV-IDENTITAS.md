# UNIVERSALITAS — UNITAS IV · FONTIS · IDENTITAS

**ANGLE · ÉNERGIE · SYMÉTRIE · TRANSMISSION · TEMPS**

## Objet et périmètre

Révision explicite de FONTIS : l'oscillation est le candidat au champ primordial, non une source d'un champ distinct. Le candidat scalaire auxiliaire de FONTIS est écarté ; il n'est pas livré ni utilisé. Le champ est représenté par un seul couple canonique (q_i,p_i) par jonction. La géométrie peut être fixe (témoin) ou mobile (X_i,P_i) : elle constitue un degré mécanique, pas un deuxième champ d'interaction. Pas de sources électriques prescrites, de réservoir externe, de mécanisme gravitationnel, de tube, de paroi ou de force de rappel géométrique indépendante. Un graphe initial et des conditions initiales sont nécessaires ; la topologie est fixe. Le champ ne crée pas encore sa géométrie ou ses constituants à partir d'ORIGO. Les stocks de propagation ORIGO ne sont pas assimilés à l'énergie de ce modèle.

Base : POLARITAS, UNITAS et RESONANTIA, intégrés sur les essais Le-Cartel du 8 décembre 2026, commit 2b508011ea5de9f764c70d5e083b490dde1f68b9. Le solveur spectral symétrique, les petits graphes et les conventions de RESONANTIA sont réutilisés ; resonantia.js est livré à l'identique pour une exécution autonome. POLARITAS est conservé comme expérience historique, pas comme deuxième état de champ dans IDENTITAS. Le réseau cubique à grande taille ne nécessite pas le solveur spectral dense.

## 1. Hamiltonien unique

Graphe simple non orienté, r_ij=|X_j-X_i|>0, inerties oscillatoires unitaires, masse géométrique M commune positive, omega0>0, kappa>=0 et beta>=0. Unités normalisées. La loi 1/r du coefficient de gradient est un choix de modèle, apparenté à l'intégration de l'énergie d'un gradient sur un segment interpolé linéairement, pas une discrétisation métrique 3D qualifiée. Le terme quartique positif est également postulé.

H=Σ_i [p_i²/2 + omega0² q_i²/2 + beta q_i⁴/4 + |P_i|²/(2M)] + Σ_edges kappa(q_i-q_j)²/(2r_ij).

Avec k_ij=kappa/r_ij, les équations sont q_dot=p, p_dot=−omega0²q−beta q³−L_k q ; X_dot=P/M, P_dot=−∂H/∂X si mobile. Les forces géométriques sur une arête sont exactement F_i=−kappa(q_i−q_j)² (X_j−X_i)/(2r_ij³), F_j=−F_i. La conservation de H résulte des équations canoniques (chaque paire de dérivées s'annule). Pour X fixe, seules les équations q,p sont intégrées, P=0. L'invariance par translation et rotation de la géométrie mobile implique la conservation du moment linéaire et angulaire ; les forces centrales opposées l'établissent directement. La dynamique commute avec l'inversion globale (q,p)->(−q,−p) ; une inversion locale n'est pas une symétrie générale. Deux amplitudes opposées sont indétectables par une sonde q1+q2 mais H>0. Pour la paire symétrique, cette opposition reste invariante. Aucun bilan ne compte deux fois une énergie d'arête ; chaque moitié est attribuée à chaque extrémité pour les mesures locales.

## 2. Régimes fréquentiels et localisation

À géométrie fixe, linéarisation autour de q=0 : K=omega0² I+L_k. K est symétrique définie positive, et chaque fréquence angulaire propre appartient à [omega0,sqrt(omega0²+2 max_i Σ_j k_ij)]. Gershgorin et positivité du Laplacien. Une grille ouverte 9³ de pas unité (729 jonctions, 1944 arêtes) avec omega0=kappa=1 admet la borne haute sqrt(13)≈3.60555. Cette borne porte sur le spectre linéaire, pas sur les fréquences arbitrairement grandes de l'oscillateur quartique ou ses harmoniques. Les modes non linéaires ne sont pas une superposition de modes propres constants. La bande universelle absolu–relatif n'est pas démontrée.

Pour le témoin linéaire, une énergie initialement locale peut se répartir sur tout le domaine. Pour beta>0, la fréquence dépend de l'amplitude. Le désaccord fréquentiel avec le réseau environnant peut favoriser une localisation d'énergie, analogue aux discrete breathers connus (Flach & Willis, Physics Reports 295, 1998, https://doi.org/10.1016/S0370-1573(97)00068-9 ; Flach & Gorbach, Physics Reports 467, 2008, https://doi.org/10.1016/j.physrep.2008.05.002). Il s'agit d'une expérience classique, pas d'une preuve d'existence/stabilité d'une solution exactement périodique ni d'une identification à un hadron.

Mesures : H initial=100, impulsion de déplacement sur le centre, toutes les autres amplitudes et impulsions nulles, géométrie fixe, temps 0..100. Chaque observation espacée de .5 ; moyenne dans (50,100]. Fréquence angulaire estimée par les passages positifs-vers-négatifs de q central, interpolés linéairement ; pour le témoin dispersé, ce n'est pas une fréquence propre unique. Part centrale = énergie locale / énergie du champ, voisinage = même mesure sur les jonctions à distance <=1.01 du centre ; participation = H_champ² / Σ_i H_i². CSV : 6 intégrations fixes (3 beta, 2 pas) et 3 intégrations mobiles. Aucun moyennage ou normalisation rétroactif de la dynamique.

| beta | pas | part centrale moyenne | voisinage moyen | pulsation observée | erreur relative H max échantillonnée |
|---:|---:|---:|---:|---:|---:|
|0|.005|.03409105|.07728982|2.777352|4.66938e-5|
|0|.0025|.03409186|.07729108|2.777329|1.16734e-5|
|1|.005|.76943441|.93512964|4.094061|1.25997e-4|
|1|.0025|.76944216|.93513373|4.094023|3.14991e-5|
|8|.005|.95046043|.99882182|6.563962|4.15170e-4|
|8|.0025|.95054008|.99882232|6.563814|1.03751e-4|

Les résultats à beta=8 sont robustes au raffinement temporel testé : part centrale moyenne ~95.05 %, minimum échantillonné de la seconde moitié ~89.88 %, voisinage ~99.88 %. La pulsation dominante observée est supérieure à la borne linéaire ; corrélation compatible avec une localisation non linéaire. Le temps fini, la taille et la frontière du réseau ne permettent pas d'affirmer une stabilité éternelle ni une convergence sous raffinement spatial. Un balayage plus large de paramètres n'a pas été achevé dans cette session et ne figure pas dans le protocole livré.

## 3. Obstruction mécanique exacte (candidat présent)

Pour une paire, la composante de la force dans le sens d'augmentation de r vaut +kappa(q_i−q_j)²/(2r²). Elle est non négative à tout instant. Il ne faut pas attribuer l'exposant 2 à une émergence : la dépendance 1/r du coefficient d'énergie a été choisie explicitement. L'inversion globale des polarités conserve la force mais deux compositions de même énergie et phases différentes ne produisent pas nécessairement la même réaction. Si toutes les amplitudes et impulsions sont identiques, le champ uniforme peut osciller avec énergie positive sans aucune force géométrique.

Notons T_X l'énergie cinétique géométrique, V_L l'énergie des liens et I=Σ_i M |X_i−X_cm|². L'action-réaction fixe la vitesse du centre de masse. Dans son référentiel, I''=4 T_X,cm+2 Σ_i (X_i−X_cm)·F_i=4 T_X,cm+2 V_L. La dernière égalité résulte de l'homogénéité de degré −1 de V_L en positions à q fixé. Donc I''>=0 ; si I'(0)=0 et V_L est strictement positif sur un intervalle, I' devient strictement positif puis non décroissant. Une solution globale régulière ne peut rester bornée en géométrie. Un équilibre stationnaire des positions exige V_L=0 et l'absence de vitesses relatives. Le maintien relatif observé en géométrie fixe ne constitue donc pas une auto-cohésion mécanique du graphe mobile. Ce théorème réfute ce choix de couplage pour le maintien mécanique attractif recherché, pas toute théorie oscillatoire.

Paire mobile M=20, beta=8, H=5, r_initial=1, omega0=kappa=1, dt=.002, t=10. Excitation uniforme : r_final=1, T_X=0. Opposition : r_final=3.284715745, T_X=.547535905. Excitation locale : r_final=2.372351963, T_X=.220535345. Erreurs maximales relatives H échantillonnées ~1.0e-5 à 1.5e-5. Aucune force attractive ne peut émerger de ce terme.

## 4. Confinement : distinction nécessaire

La localisation d'une excitation dans le champ est distincte du confinement entre deux constituants. Sur un graphe fixe de degré borné, deux excitations à support fini suffisamment éloignées, sans arête commune ni arête reliant leurs supports, ont une énergie exactement additive (Hamiltonien local). On peut donc construire des états séparés sans coût supplémentaire croissant avec la distance, à condition de conserver les mêmes voisinages locaux. Cela ne démontre pas une trajectoire séparatrice adiabatique accessible sous contraintes supplémentaires ; cela exclut une identification automatique de la localisation au confinement QCD. Ni symétrie SU(3), ni quarks, ni tenseur énergie-impulsion relativiste, ni métrique dynamique au sens d'Einstein ne sont représentés.

## 5. Contrats, qualité et limites

identitas.js : grid(side impair 3–21), preset (réutilisé), model(graph,{omega,kappa,beta,mass,mobile}), initial({stock,kind,index,phase}), evaluate(x,q,detail), energy, step, spectrum, observe. États par tableaux Float64 ; step retourne un état sans modifier les tableaux d'entrée (les positions fixes sont partagées en lecture seule). L'intégrateur Störmer–Verlet est symétrique, conserve l'énergie continue à la limite du pas nul mais pas exactement H en discret. Pas refusé si dt * borne de Hessienne du champ > .12 ; garde-fou heuristique, pas une preuve de stabilité non linéaire ou mécanique. Arête dégénérée refusée, pas de correction cachée. Un pas du stencil q ne relie qu'un voisin, p peut dépendre de deux arêtes après deux demi-kicks ; aucune vitesse physique relativiste n'est déduite. Pour un graphe fixe, les coefficients d'arête sont mis en cache. Coût pas O(n+m), observations O(n+m) ; diagonalisation de petits graphes limitée à 64 jonctions. Pas de boucle cachée dans le moteur, le client pilote les pas. Le client a un historique graphique borné (600 mesures), pas de durée maximale imposée, aucune garantie de stabilité illimitée. La géométrie fixe suppose un support externe implicite : ne pas confondre avec un univers autoportant.

## 6. Reproduction et registre

Node 22.16.0 : `node --test tests/codex-identitas.cjs` (15/15). `node tests/experiment-identitas.cjs > experience-identitas.csv` (long, 6 simulations fixes + 3 mobiles ; `--mobile-only` ne produit que les trois lignes mobiles sans en-tête). Campagne historique sur le corpus UNIVERSALITAS jusqu'à POLARITAS (exclure le candidat fontis.js écarté) : ORIGO_REFERENCE pointant sur origo-v5.2/origo-engine.js, `node --test` sur tests/codex-*.cjs hormis codex-fontis.cjs. 146/146 + 15/15, aucun ignoré. Chromium : chargement autonome, pause, pas, témoins, paire, changement de vue, rotation/zoom exercés, export JSON, viewport 390px sans débordement ; aucune erreur JS observée. Pas de test sur téléphone réel. Le dépôt GitHub n'a pas été modifié.

| ID | État |
|---|---|
|FON-01|Conservation H et symétrie d'inversion globale démontrées sous hypothèses|
|FON-02|Sonde compensée avec énergie positive, qualifiée|
|FON-03|Champ unique par construction, pas d'identité physique démontrée|
|FON-04|Spectre linéaire et pulsation locale observée, qualifiés|
|FON-05|Bande linéaire bornée, continuité multiscalaire universelle ouverte|
|FON-06|Transmission locale conservative, qualification sur réseau fini|
|FON-07|Forces réciproques dérivées, viriel positif|
|FON-08|Localisation à géométrie fixe observée, stabilité mécanique réfutée pour excitation non uniforme|
|FON-09|Invariance globale obtenue ; maintien universel réfuté par mode uniforme|
|FON-10|Réaction répulsive inverse carrée sur lien, pas d'attraction universelle|
|FON-11|Localisation != confinement, additivité de supports disjoints|
|FON-12|Candidat qualifié numériquement et réfuté comme loi commune de maintien|

Suite proposée : IDENTITAS II · TENSIO. Chercher une géométrie issue du champ lui-même, ou une dépendance métrique complète de l'énergie cinétique et du gradient, plutôt que d'ajouter un potentiel attractif indépendant. Déduire le signe du tenseur de contrainte, éprouver l'énergie sous déformation, distinguer la localisation à réseau fixe d'une composition autoportante, tester la transmission de réactions à distance sans lien direct arbitraire. Ne pas présupposer l'existence d'une attraction gravitationnelle.

# CODEX XXXII — PRAEVISIO

## Anticipation temporelle et échéances de résolution certifiées

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [X — QUIES et XIV — TEMPUS](IX-XIV.md), [XXVII — CAUSALITAS](XXVII-CAUSALITAS.md), [XXX — CUSTODIA](XXX-CUSTODIA.md), [XXXI — INFLUENTIA](XXXI-INFLUENTIA.md).

## 1. Hypothèses et théorème

Soit une trajectoire $x:[t_0,t_0+T]\to\mathbb R^d$, dans une norme fixée. Supposons sa vitesse absolument continue et son accélération bornée presque partout par $M\ge0$. Une trajectoire de classe C² avec cette borne satisfait notamment les hypothèses. Les estimations initiales $\widehat x_0,\widehat v_0$ vérifient

$$
\|x(t_0)-\widehat x_0\|\le e_x,\qquad
\|\dot x(t_0)-\widehat v_0\|\le e_v.
$$

Pour $0\le h\le T$, définissons $\widehat x(t_0+h)=\widehat x_0+h\widehat v_0$.

**Théorème.** Les erreurs de position et de vitesse vérifient

$$
\boxed{\|x(t_0+h)-\widehat x(t_0+h)\|\le e_x+h e_v+\tfrac12 M h^2,}
$$

$$
\boxed{\|\dot x(t_0+h)-\widehat v_0\|\le e_v+Mh.}
$$

**Preuve.** Le théorème fondamental du calcul intégral donne

$$
x(t_0+h)=x(t_0)+h\dot x(t_0)+\int_0^h(h-s)\ddot x(t_0+s)\,ds.
$$

Soustraire la prédiction, appliquer l'inégalité triangulaire et intégrer $M(h-s)$. Pour la vitesse, intégrer directement l'accélération. Les bornes sont simultanément atteignables avec des erreurs initiales et une accélération constante alignées dans la même direction ; elles ne peuvent donc pas être améliorées uniformément avec ces seules informations.

Si l'accélération possède un majorant variable intégrable $M(s)\ge0$, remplacer $Mh^2/2$ par $\int_0^h(h-s)M(s)\,ds$ et $Mh$ par $\int_0^h M(s)\,ds$. Ces majorants restent non décroissants sur l'intervalle.

![Trajectoire anticipée, enveloppe et échéance](../illustrations/codex-xxxii-praevisio.svg)

## 2. Échéance maximale certifiée

Soit $\varepsilon_x\ge0$ une tolérance de position et $B=\varepsilon_x-e_x$ le budget restant. Si $B<0$, le certificat initial ne suffit pas. Si $B\ge0$, le plus grand horizon autorisé par le majorant quadratique (avant limitation par T) est

$$
H_x=\begin{cases}
\dfrac{2B}{e_v+\sqrt{e_v^2+2MB}},&M>0,\ B>0,\\
0,&M>0,\ B=0,\\
B/e_v,&M=0,\ e_v>0,\\
+\infty,&M=0,\ e_v=0.
\end{cases}
$$

La première expression est la racine positive de $Mh^2/2+e_vh=B$, rationalisée pour éviter une soustraction potentiellement mal conditionnée. La fonction est non décroissante ; résoudre l'inégalité certifie ainsi tout l'intervalle, et pas seulement sa fin. L'horizon est maximal pour cette borne, non nécessairement pour la trajectoire effective.

Pour une tolérance de vitesse $\varepsilon_v\ge e_v$, on obtient $H_v=(\varepsilon_v-e_v)/M$ si M>0, et l'infini sinon. Si $\varepsilon_v<e_v$, le certificat initial est insuffisant.

En ajoutant l'horizon de validité $T$, les échéances d'événements déjà connues, les contraintes couplées et les autres observables, prendre leur minimum. Une borne infinie ne signifie jamais validité infinie d'hypothèses dont l'horizon est fini. Pour une horloge discrète de résolution $\Delta t$, choisir un instant de réévaluation au plus tard au dernier multiple de $\Delta t$ admissible. Si aucun pas positif ne convient, réévaluer immédiatement ou changer de méthode. Qualifier les arrondis numériques ; au besoin calculer des échéances arrondies vers le bas ou vérifier l'inégalité par arithmétique certifiée.

## 3. Extension — Prédiction quadratique

Si l'accélération est absolument continue et sa dérivée (jerk) bornée en norme par $K$, prendre

$$
\widehat x(t_0+h)=\widehat x_0+h\widehat v_0+\tfrac12h^2\widehat a_0,
$$

où $\|\ddot x(t_0)-\widehat a_0\|\le e_a$.

Une intégration supplémentaire donne

$$
\boxed{\|x-\widehat x\|\le e_x+he_v+\tfrac12h^2e_a+\tfrac16Kh^3.}
$$

Pour la vitesse prédite $\widehat v_0+h\widehat a_0$, la borne est $e_v+he_a+Kh^2/2$. La preuve est la section 1 appliquée à l'écart de vitesse, puis intégrée, ou le reste intégral de Taylor. Si les données initiales sont exactes et K>0, l'horizon de position fourni est $(6\varepsilon_x/K)^{1/3}$ ; si K=0, la prédiction est exacte tant que les hypothèses tiennent. Une accélération constante est donc représentable exactement par un polynôme quadratique.

Un ordre de prédiction supérieur n'est avantageux que si les dérivées supplémentaires sont disponibles à coût raisonnable et certifiées sur l'intervalle. Une dérivée estimée à partir de quelques échantillons ne constitue pas seule un majorant.

## 4. Séparation géométrique et événements

Considérons deux positions $x_A,x_B$ et leurs prédictions, avec rayons d'erreur $R_A(h),R_B(h)$ obtenus par le théorème. L'inégalité triangulaire inverse implique

$$
\|x_A-x_B\|\ge\|\widehat x_A-\widehat x_B\|-R_A-R_B.
$$

Pour deux sphères de rayons fixes $r_A,r_B$, un contact est exclu si le membre droit est strictement supérieur à $r_A+r_B$. Cette condition doit tenir à tout instant de l'intervalle ; une vérification des seules extrémités n'est pas suffisante.

Une échéance conservative simple utilise la distance initiale prédite moins les rayons et les incertitudes initiales :

$$
d=\|\widehat x_{A,0}-\widehat x_{B,0}\|-r_A-r_B-e_{x,A}-e_{x,B},
$$

$$
S=\|\widehat v_{A,0}-\widehat v_{B,0}\|+e_{v,A}+e_{v,B},
\qquad M=M_A+M_B.
$$

La séparation réelle des surfaces est alors au moins $d-Sh-Mh^2/2$. Pour d>0, sa positivité est garantie jusqu'à (mais pas nécessairement à) la racine de $Sh+Mh^2/2=d$, ou sans limite supplémentaire si S=M=0. Si d≤0, cette borne ne certifie pas une séparation initiale. La racine n'est pas une prédiction exacte de contact : c'est une échéance de vérification. Pour des volumes généraux, orientations, déformations ou obstacles mobiles, utiliser des enveloppes de volumes balayés et des bornes adaptées à la géométrie réelle. Une approximation de sphères englobantes peut être conservative sans être précise.

Les accélérations bornées excluent les sauts de vitesse non comptabilisés. À une impulsion, un contact ou un changement de loi hors du domaine certifié, interrompre ou réviser le certificat avant d'utiliser une prédiction devenue non valide. Pour un nombre fini de sauts de vitesse $\Delta v_k$ aux instants relatifs $\tau_k$, avec position continue et accélération régulière bornée entre les sauts, le reste de position contient en plus $\sum_{\tau_k\le h}(h-\tau_k)\Delta v_k$. Ajouter les majorants correspondants si ces sauts sont effectivement couverts par le contrat. Une impulsion inconnue ne peut pas être omise.

## 5. Échéances individuelles et couplage

Chaque élément peut disposer d'une échéance différente, issue de ses propres erreurs, bornes de dérivées et tolérances. Un ordonnanceur événementiel peut sélectionner la prochaine échéance pertinente (par exemple avec une file de priorité) et invalider localement les certificats concernés par les événements.

Cette organisation est conditionnelle à la validité des bornes jusqu'à l'échéance, à la détection à temps des événements et à la compatibilité des dépendances temporelles. Une prédiction utilisée par un voisin devient une entrée approchée dont le défaut doit être propagé. CAUSALITAS identifie les dépendances, CUSTODIA contrôle les erreurs héritées et INFLUENTIA distribue les budgets par cible. Les contributions aux bilans physiques, échanges et contraintes globales doivent être intégrées ou validées par leurs autorités ; une prédiction de position n'est pas une transaction physique complète.

Une réévaluation numérique n'efface pas automatiquement les erreurs précédentes. Il faut établir le nouveau certificat initial avec les erreurs héritées ou une référence plus précise. Une garantie relative à une trajectoire discrète ne constitue pas automatiquement une garantie d'erreur sur la solution continue. Le report de calcul ne signifie ni immobilisation du temps physique, ni suppression des événements, ni permission de traverser un obstacle.

## 6. Exemples

Avec position initiale exacte, erreur de vitesse nulle, accélération majorée par 2 m/s² et tolérance de position de 1 cm, l'échéance est $\sqrt{2(0,01)/2}=0,1$ s. Le déplacement anticipé peut être important : la tolérance porte sur l'écart de prédiction, non sur la distance parcourue.

Avec e_x=0,002 m et e_v=0,01 m/s, les autres valeurs inchangées, l'équation est $h^2+0,01h=0,008$ ; son unique racine positive est environ 0,08458 s. L'erreur héritée réduit donc l'intervalle autorisé.

Dans le cas de deux sphères séparées par une distance certifiée entre surfaces d=1 m, avec S=2 m/s et M=2 m/s², la borne de séparation est $1-2h-h^2$. Elle est strictement positive pour $h<\sqrt 2-1\approx0,41421$ s. Une vérification au plus tard à cette échéance est requise ; l'instant de contact effectif peut être ultérieur ou inexistant.

## 7. Qualification reproductible

Le [script Node.js](../tests/codex-xxxii-praevisio.cjs) utilise des entiers arbitraires (BigInt), avec positions ou temps représentés par des numérateurs entiers lorsque nécessaire. Son algorithme a été exécuté dans un environnement JavaScript :

- 2 025 trajectoires bidimensionnelles à accélération constante avec erreurs initiales de position et de vitesse ; 18 225 évaluations de position et de vitesse dans la norme L1, dont 6 257 égalités de la borne de position.
- 49 configurations d'accélération constante par morceaux : identité d'intégration et majorant pondéré.
- 448 configurations d'échéance de position : vérification exacte du dernier pas admissible sur une grille de quarts d'unité temporelle, du suivant et des cas de budget initial invalide ou horizon constant. Cela ne constitue pas un test de robustesse flottante de la formule de racine.
- 325 configurations de séparation à borne strictement positive, avec vérification de tous les instants de grille antérieurs.
- 1 575 évaluations de prédiction quadratique avec jerk constant : égalité exacte du reste cubique en valeur absolue.
- Contre-exemple explicite d'un saut de vitesse : trajectoire immobile jusqu'à t=1, vitesse 2 ensuite, position réelle 2 à t=2 au lieu de la position prédite 0.

Toutes les assertions ont réussi lors des exécutions de qualification. Le contre-exemple d'impulsion a été rendu explicite dans une révision du script et vérifié séparément. Les preuves couvrent le temps continu sous leurs hypothèses ; les campagnes numériques sont discrètes. Aucun solveur natif, détecteur de collision réel, ordonnanceur concurrent ou benchmark matériel n'est exécuté.

## 8. Applications et responsabilités

- HYDROS : établir les bornes physiques, certificats de trajectoire, lois de contact, échanges et conditions de validité. Pour un corps libre, une borne de force divisée par sa masse constante peut fournir M ; les contraintes et impulsions doivent être traitées explicitement.
- MORPHOS : fournir volumes, géométrie et bornes de transformation utiles à la séparation et aux intersections, sans reproduire les lois physiques.
- COUPLING : gérer les horloges, échéances individuelles et invalidations causales, avec les contrats de validité des moteurs.
- ZETA : exploiter les échéances propres aux évolutions pour lesquelles des majorants pertinents sont démontrés ; ne pas supposer que toute évolution cognitive est différentiable.
- ARKHÉ Origins : exploiter les capacités génériques certifiées ; distinguer interpolation graphique et précision physique.

Les gains dépendent du coût des prédicteurs, des majorants, de la détection d'événements et de la maintenance des échéances. Les interactions denses, contraintes globales ou impacts fréquents peuvent imposer une fréquence élevée. Aucune accélération CPU n'est déduite des seules formules.

## 9. Formulation et statut

> Une évolution peut être anticipée tant que ses variations demeurent dans une enveloppe démontrée. La prochaine résolution doit intervenir au plus tard à la première échéance où une garantie de précision, de validité ou de compatibilité physique cesse d'être établie.

**Statut :** démontré sous hypothèses. Application du reste intégral de Taylor, des bornes de dérivées et des estimations de séparation. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XXXIII — ORTHOGONALITAS.

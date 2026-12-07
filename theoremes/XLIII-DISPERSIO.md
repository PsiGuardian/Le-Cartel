# CODEX XLIII — DISPERSIO

## Dispersion interne et coût exact des regroupements

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [XXI — AGGREGATIO](XXI-AGGREGATIO.md), [XXVI — REDISTRIBUTIO](XXVI-REDISTRIBUTIO.md), [XXXI — INFLUENTIA](XXXI-INFLUENTIA.md), [XXXIX — VARIATIO](XXXIX-VARIATIO.md), [XL — INTERPOLATIO](XL-INTERPOLATIO.md), [XLI — COVARIANTIA](XLI-COVARIANTIA.md), [XLII — REFINATIO](XLII-REFINATIO.md).

## 1. Hypothèses et notation

Soient des éléments portant des valeurs x_i dans un espace hilbertien réel, exprimées dans un repère commun, et des poids fixes w_i>0. Pour chaque bloc non vide B, définir

$$
W_B=\sum_{i\in B}w_i,\qquad P_B=\sum_{i\in B}w_i x_i,\qquad m_B=P_B/W_B,
$$

$$
S_B=\sum_{i\in B}w_i\|x_i-m_B\|^2.
$$

S_B est la dispersion quadratique extensive (somme pondérée des écarts carrés), et S_B/W_B la variance pondérée normalisée. Elle n'est ni une mesure générale d'entropie ni nécessairement une énergie physique. Les blocs considérés sont disjoints et le changement de représentation est effectué à référence, poids et métrique fixes, sans évolution physique concomitante.

![Dispersion et fusion conservative](../illustrations/codex-xliii-dispersio.svg)

## 2. Théorème — Décomposition exacte de la dispersion

Soit B la réunion disjointe de blocs B_j. Alors

$$
\boxed{S_B=\sum_j S_{B_j}+\sum_j W_{B_j}\|m_{B_j}-m_B\|^2.}
$$

Preuve. Dans chaque bloc, écrire x_i−m_B=(x_i−m_{B_j})+(m_{B_j}−m_B). En développant le carré et en sommant avec les poids, le terme croisé disparaît, car sum_{i∈B_j} w_i(x_i−m_{B_j})=0. La somme des identités locales donne la formule. C'est l'identité de variance intra/intergroupes, ou l'identité de Pythagore de REFINATIO lue dans le sens inverse.

La dispersion ajoutée par fusion, notée G, est

$$
G=S_B-\sum_j S_{B_j}\ge0.
$$

Elle est nulle si et seulement si toutes les moyennes des blocs coïncident. Cela ne garantit pas que leurs dispersions internes soient nulles. La moyenne fusionnée conserve exactement P_B, mais pas les valeurs originales.

Appliquer l'identité de variance par paires de VARIATIO aux moyennes pondérées des blocs donne

$$
\boxed{G=\frac1{W_B}\sum_{j<k}W_{B_j}W_{B_k}\|m_{B_j}-m_{B_k}\|^2.}
$$

Pour deux blocs A et B de poids a et b, elle devient

$$
\boxed{G(A,B)=\frac{ab}{a+b}\|m_A-m_B\|^2.}
$$

Cette expression est le coût de fusion de Ward dans la métrique quadratique pondérée. Elle permet de connaître exactement l'accroissement de l'erreur par rapport à la référence fine si les moyennes et les poids sont exacts. L'augmentation de la norme d'erreur elle-même n'est pas G : elle vaut sqrt(S_old+G)−sqrt(S_old).

## 3. Théorème — Résumé composable

Le triplet (W,m,S), ou de manière équivalente (W,P,S), se fusionne par

$$
W=a+b,\quad m=\frac{a m_A+b m_B}{a+b},\quad
S=S_A+S_B+G(A,B).
$$

Ces opérations sont commutatives et associatives en arithmétique exacte pour les résumés de blocs disjoints. En effet, chaque fusion produit le résumé direct de l'union par les identités précédentes ; tous les arbres de fusion produisent donc le même résumé final. Pour toute hiérarchie de regroupements, la somme des gains G le long des fusions est égale à la dispersion finale moins la somme des dispersions des blocs initiaux.

La mise à jour ne nécessite pas de relire les éléments déjà résumés : dans un espace euclidien de dimension d, la moyenne et la dispersion scalaire nécessitent O(d) opérations par fusion (hors accès, contrôle et mémoire). La formule centrée évite de soustraire systématiquement deux grands moments bruts voisins, mais une implémentation flottante exige encore des garanties d'arrondi ; l'associativité exacte ne garantit pas une égalité bit à bit.

Ne pas additionner des résumés de blocs qui se recouvrent. Une fusion n'est pas une résolution dynamique, et un résumé ne peut être actualisé après une évolution interne inconnue par la seule connaissance de W,m,S.

## 4. Certificat de fusion

Pour une partition de poids total W_tot, l'erreur quadratique E de la projection par moyennes est la somme des dispersions des blocs. La fusion de deux blocs ajoute exactement G à E.

Pour une tolérance RMS epsilon (norme pondérée divisée par sqrt(W_tot)), la fusion est admissible vis-à-vis de cette seule exigence si et seulement si

$$
\boxed{E+G\le W_{\rm tot}\varepsilon^2.}
$$

Pour un budget additionnel delta≥0 en erreur quadratique extensive, la condition G≤delta équivaut à

$$
\|m_A-m_B\|\le\sqrt{\delta(a+b)/(ab)}.
$$

Si seules des bornes d'erreur sont disponibles, utiliser U_E+U_G≤W_tot epsilon² comme condition suffisante. Avec des moyennes approchées et des erreurs certifiées eta_A,eta_B dans la norme commune, G est encadré par le facteur ab/(a+b) multiplié par les carrés de max(0,||m_hat_A−m_hat_B||−eta_A−eta_B) et ||m_hat_A−m_hat_B||+eta_A+eta_B.

Les gains s'additionnent au cours d'une suite de fusions à référence fixe. Pour des fusions indépendantes disjointes, de coût et bénéfice de ressources identiques, choisir le plus petit G minimise la hausse immédiate de l'erreur pour une fusion ; choisir les q plus petits minimise cette hausse parmi q candidats indépendants. Si les fusions se chevauchent ou modifient les candidats, recalculer les coûts concernés. Une stratégie gloutonne de Ward ne garantit pas une partition globale optimale pour un nombre final de blocs imposé. Les contraintes géométriques, les interactions et la rentabilité sont des exigences distinctes.

## 5. Théorème — Dispersion directionnelle

Dans R^d euclidien, définir la matrice de dispersion non normalisée

$$
C_B=\sum_{i\in B}w_i(x_i-m_B)(x_i-m_B)^T.
$$

C_B est symétrique positive semi-définie, car z^T C_B z=sum_i w_i[z^T(x_i−m_B)]²≥0. Sa trace vaut S_B ; C_B/W_B est la matrice de covariance pondérée. Le même développement centré que dans la section 2, appliqué aux produits extérieurs, donne

$$
\boxed{C_{A\cup B}=C_A+C_B+\frac{ab}{a+b}(m_A-m_B)(m_A-m_B)^T.}
$$

La contribution ajoutée est positive semi-définie et de rang au plus un. La version multibloc est C_union=sum_j C_j+sum_j W_j(m_j−m)(m_j−m)^T. Ce résumé matriciel est également composable indépendamment de l'arbre de fusion. Il conserve exactement les moments quadratiques : sum_i w_i x_i x_i^T=C_B+W_B m_B m_B^T. Il coûte O(d²) opérations et stockage par matrice dense ; n'utiliser ce supplément que lorsque les observables le justifient.

Pour toute direction unitaire z, la dispersion directionnelle est z^T C_B z, bornée par les valeurs propres extrêmes de C_B, et au plus S_B. Sous une rotation orthogonale Q et une translation commune des valeurs, C'_B=Q C_B Q^T, S'_B=S_B (COVARIANTIA). Une seule trace ne distingue pas des dispersions d'orientations différentes. Une covariance ne décrit pas non plus les corrélations spatiales entre éléments, sauf si elles sont explicitement incluses dans les variables modélisées.

## 6. Théorème — Effet sur les observables

Pour une observable quadratique scalaire q(x)=x^T H x+l^T x+c avec H symétrique,

$$
\boxed{\sum_{i\in B}w_i q(x_i)-W_Bq(m_B)=\operatorname{tr}(H C_B).}
$$

Preuve : développer autour de la moyenne ; les termes linéaires s'annulent, et le terme quadratique se contracte avec C_B. La matrice de dispersion suffit donc à corriger exactement toute observable quadratique de ce type, tant que les coefficients H,l,c sont communs au bloc et les moments valides. Une observable affine ne subit aucun défaut. Pour une observable générale F de classe C² sur un domaine convexe contenant les valeurs et leur moyenne, à valeurs dans un espace normé, si la norme bilinéaire de D²F est bornée par M, Taylor autour de m_B donne

$$
\boxed{\|\sum_i w_i F(x_i)-W_B F(m_B)\|\le \frac M2 S_B.}
$$

L'annulation de la contribution du premier ordre est exacte. Si seule une constante de Lipschitz L est connue, Cauchy–Schwarz donne le majorant L sqrt(W_B S_B). Les bornes concernent une somme d'observables à état fixé, pas les erreurs après une évolution dynamique. Appliquées aux moyennes des blocs, elles permettent aussi de contrôler l'effet additionnel d'une fusion en remplaçant S_B par G et x_i par les moyennes pondérées. Il faut une même observable sur les blocs ; des coefficients variant dans l'espace ou des interactions non locales exigent une autre analyse.

## 7. Théorème — Du certificat quadratique à un contrôle individuel

Pour un élément i∈B de poids w_i, on a immédiatement w_i||x_i−m_B||²≤S_B. Une borne plus fine provient de la contrainte de moyenne. Si W_B>w_i, écrire w_i(x_i−m_B)=−sum_{j≠i} w_j(x_j−m_B). Cauchy–Schwarz pondéré donne

$$
w_i^2\|x_i-m_B\|^2\le(W_B-w_i)(S_B-w_i\|x_i-m_B\|^2).
$$

En réarrangeant,

$$
\boxed{\|x_i-m_B\|^2\le\frac{W_B-w_i}{W_Bw_i}S_B.}
$$

Pour un singleton l'écart et S_B sont nuls, la même formule vaut. Si tous les poids sont au moins w_min>0, une condition suffisante de tolérance uniforme epsilon_inf est ((W_B−w_min)/(W_B w_min)) S_B≤epsilon_inf². Sans minorant positif des poids, la variance ne garantit pas une petite erreur maximale ; pour une mesure continue, un certificat de régularité ou une autre norme est nécessaire (VARIATIO). La borne peut être saturée lorsque tous les autres écarts sont égaux, avec une compensation pondérée.

## 8. Bilan mécanique et information perdue

Pour des vitesses v_i et des masses w_i, l'énergie cinétique de translation vérifie

$$
\boxed{K_B=\tfrac12 W_B\|m_B\|^2+\tfrac12 S_B.}
$$

En fusionnant deux blocs, leur quantité de mouvement totale et leur masse sont conservées ; la diminution de l'énergie cinétique explicitement résolue est G/2, et la contribution non résolue augmente de la même quantité. Il ne s'agit pas d'une dissipation thermique : c'est un changement de représentation à état physique fixé. Dans un modèle d'énergie totale, conserver cette contribution sans double comptage avec les autres stocks. Un modèle de fermeture doit décrire son évolution et ses échanges ; le seul stockage d'un scalaire ne qualifie ni turbulence ni collisions ni restitution des vitesses individuelles. Le moment cinétique orbital peut changer dans une représentation fusionnée ; les informations de position et les moments internes doivent être préservés séparément si le contrat physique les exige (REDISTRIBUTIO).

Deux organisations peuvent partager W,m,C tout en possédant des distributions différentes. Par exemple, avec six poids unitaires, les valeurs (−3,0,0,0,0,3) et (−2,−2,−1,1,2,2) ont la même moyenne 0 et la même dispersion 18, mais leurs sommes de puissances quatrièmes sont respectivement 162 et 66. Les résumés ne sont donc pas injectifs. Ils ne permettent pas de restituer un état précis, même si les bilans quadratiques sont exacts. Pour une reconstruction fidèle, il faut conserver les détails requis, notamment sous forme hiérarchique (REFINATIO), ou reconnaître explicitement l'incertitude. La dispersion mesure l'erreur quadratique d'un regroupement, non un nombre de bits perdus.

## 9. Exemple calculé

Quatre masses de 1 kg, vitesses colinéaires de 0,2,6,8 m/s. Deux blocs A=(0,2), B=(6,8) ont chacun une masse 2 kg et des moyennes 1 et 7 m/s. Leurs dispersions sont 2 et 2 kg m²/s². La fusion a une masse 4 kg, une moyenne 4 m/s, une quantité de mouvement de 16 kg m/s.

$$
G=\frac{2\cdot2}{4}(7-1)^2=36,\qquad S=2+2+36=40.
$$

L'énergie cinétique totale du champ fin vaut 52 J. Avant fusion, les mouvements communs des deux blocs représentent 50 J et leurs dispersions internes 2 J. Après fusion, le mouvement commun représente 32 J et le stock non résolu 20 J. Le bilan reste 52 J ; 18 J passent de la représentation résolue à la contribution non résolue. L'erreur RMS par rapport aux vitesses fines passe de 1 à sqrt(10) m/s. Une tolérance RMS de 2 m/s refuserait cette fusion, même si la masse, la quantité de mouvement et l'énergie totale sont correctement comptabilisées.

## 10. Qualification reproductible

Le [script Node.js](../tests/codex-xliii-dispersio.cjs) utilise exclusivement BigInt et des dénominateurs communs pour les moyennes. L'algorithme de test a été exécuté dans un environnement JavaScript.

- 2 916 configurations de champs à deux composantes sur six éléments : 729 champs et quatre distributions de poids ; trois blocs initiaux.
- 17 496 fusions binaires vérifiées contre le résumé calculé directement, et autant de contrôles du transfert cinétique ; 560 fusions de coût nul.
- 8 748 arbres de fusion : vérification de l'associativité, des moments et de la matrice de dispersion.
- 58 320 contrôles de dispersion directionnelle, et 58 320 contrôles d'observables quadratiques et de leur majoration.
- 34 992 contrôles de bornes individuelles pondérées.
- 2 916 identités de dispersion multibloc et par paires, et contre-exemples de distributions distinctes partageant les mêmes moments ou la même trace.

Toutes les assertions ont réussi. Les tests portent sur des configurations finies ; les bornes de Taylor pour les observables générales et les extensions hilbertiennes sont démontrées mais non testées spécifiquement. Aucun estimateur de dispersion dynamique, solveur natif, modèle de fermeture ou benchmark n'est qualifié.

## 11. Intégration et statut

HYDROS possède les bilans physiques, moments, résumés et contrats de fermeture. MORPHOS possède la géométrie des blocs et leurs relations spatiales. ZETA peut exploiter des résumés de ses propres champs sous une métrique justifiée. COUPLING coordonne transactions, versionnement et invalidations ; ARKHÉ Origins exploite les capacités génériques qualifiées. Rechercher et réutiliser les mécanismes de regroupement existants avant toute implémentation. Une fusion n'est admissible que si tous les invariants, contraintes et tolérances concernés sont respectés. Son coût de détection, de stockage, de mise à jour et de reconstruction reste à mesurer (ECONOMIA).

> La dispersion d'une organisation fusionnée est la somme des dispersions internes de ses parties et de la dispersion de leurs moyennes. La fusion transfère une quantité mesurable de variation vers la représentation non résolue. Les bilans peuvent être conservés sans permettre la reconstruction de l'information initiale ; chaque omission doit respecter les certificats applicables.

**Statut :** démontré sous hypothèses. Application des principes établis de variance intra/intergroupes, moments centrés, critère de Ward et estimations de Taylor. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XLIV — ECONOMIA.

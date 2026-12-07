# CODEX XXVI — REDISTRIBUTIO

## Subdivision, fusion et redistribution conservative

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [XX — RECONSTRUCTIO](XX-RECONSTRUCTIO.md), [XXI — AGGREGATIO](XXI-AGGREGATIO.md), [XXIII — POSITIVITAS](XXIII-POSITIVITAS.md), [XXV — LIMITATIO](XXV-LIMITATIO.md).

## 1. Théorème — Redistribution des quantités extensives

Soient $N$ éléments sources et $M$ éléments destinataires, portant des quantités extensives $X_i$ exprimées dans un espace vectoriel commun. On considère un changement de représentation d'un système fermé, sans évolution physique supplémentaire pendant l'opération. Soit $W=(w_{ji})$ une matrice de redistribution satisfaisant

$$
w_{ji}\ge0,\qquad \sum_{j=1}^M w_{ji}=1\quad(\forall i).
$$

On définit

$$
\boxed{Y_j=\sum_i w_{ji}X_i.}
$$

**Théorème.** Le total est conservé : $\sum_jY_j=\sum_i X_i$. Si les stocks scalaires initiaux sont non négatifs, les stocks redistribués le sont aussi.

**Preuve.** Intervertir les sommes : $\sum_jY_j=\sum_i(\sum_jw_{ji})X_i=\sum_iX_i$. Pour la non-négativité, chaque terme est non négatif.

Pour une redistribution linéaire fixe de stocks scalaires, les deux conditions sur $W$ sont également nécessaires si ces deux garanties doivent valoir pour tous les états non négatifs : appliquer l'opérateur à chacun des vecteurs de base.

Une subdivision est le cas d'une colonne répartie entre plusieurs destinations ; une fusion est le cas où plusieurs colonnes sont affectées à la même destination. Les quantités vectorielles signées sont conservées composante par composante dans un repère commun, mais ne sont pas soumises à une exigence de positivité.

![Subdivision conservative et fusion mécanique](../illustrations/codex-xxvi-redistributio.svg)

## 2. Composition et réversibilité

Si $W_1$ et $W_2$ satisfont ces conditions, leur produit $W_2W_1$ les satisfait également, puisque ses coefficients sont non négatifs et $\mathbf 1^{\mathsf T}W_2W_1=\mathbf 1^{\mathsf T}W_1=\mathbf 1^{\mathsf T}$. La conservation vaut donc après toute suite de redistributions admissibles.

Pour un stock $X$ subdivisé avec des fractions $\alpha_j$ de somme 1, la fusion des descendants redonne exactement $X$. L'inverse n'est pas vrai en général : la fusion de $(3,1)$ et celle de $(2,2)$ donnent toutes deux 4. Aucune subdivision déterministe à partir du seul total ne peut retrouver ces deux états initiaux. Une reconstruction fidèle exige de conserver les informations perdues, ou de reconnaître explicitement l'approximation.

Ce résultat étend AGGREGATIO aux changements de support. Il ne garantit pas la fermeture dynamique (XXI) ni la réduction de l'erreur par répétition.

## 3. Redistribution géométrique par volumes

Soient deux partitions de même domaine spatial, en cellules sources $A_i$ et cellules destinations $B_j$ de volumes strictement positifs, disjointes à des ensembles de volume nul près. Notons $V_i=|A_i|$, $V'_j=|B_j|$, et $V_{ji}=|A_i\cap B_j|$.

Pour une densité constante $U_i$ dans chaque cellule source, poser

$$
w_{ji}=\frac{V_{ji}}{V_i},\qquad X_i=V_i U_i.
$$

Les recouvrements partitionnent chaque cellule source, donc les colonnes somment à 1. Les nouveaux stocks et moyennes sont

$$
Y_j=\sum_i V_{ji}U_i,\qquad
U'_j=\frac{Y_j}{V'_j}=\sum_i\frac{V_{ji}}{V'_j}U_i.
$$

Les coefficients de la dernière somme forment une combinaison convexe, puisque les recouvrements couvrent aussi chaque cellule destination. Ainsi LIMITATIO assure la préservation des domaines convexes des densités. Un champ constant est reconstruit exactement.

Le recouvrement conserve exactement l'intégrale du champ constant par cellule représenté, pas nécessairement celle de la distribution réelle non résolue sur chaque intersection. Pour une reconstruction d'ordre supérieur, intégrer la reconstruction sur les intersections et qualifier séparément conservation, précision et admissibilité. Un changement de domaine, une cellule hors support ou un déplacement physique de frontière exige des bilans supplémentaires.

## 4. Masse, quantité de mouvement et énergie

Chaque élément matériel de masse $m_i>0$ possède une quantité de mouvement $p_i=m_iv_i$, et une énergie totale modélisée

$$
E_i=\frac{\|p_i\|^2}{2m_i}+e_i,\qquad e_i\ge0.
$$

Ici $e_i$ désigne une réserve énergétique non translationnelle comptabilisée ; les autres formes d'énergie et interactions doivent être incluses selon le modèle physique. Appliquons la même matrice $W$ aux trois quantités extensives :

$$
M_j=\sum_i w_{ji}m_i,\quad P_j=\sum_i w_{ji}p_i,\quad
\mathcal E_j=\sum_i w_{ji}E_i.
$$

**Théorème.** Pour toute destination de masse $M_j>0$, l'état est admissible au sens de LIMITATIO :

$$
\boxed{\mathcal E_j-\frac{\|P_j\|^2}{2M_j}\ge0.}
$$

**Preuve.** Poser $a_{ji}=w_{ji}m_i$ et $U_j=P_j/M_j$. La somme pondérée des écarts de vitesse vaut zéro. En développant les carrés comme dans XXI,

$$
\boxed{\mathcal E_j-\frac{\|P_j\|^2}{2M_j}
=\sum_iw_{ji}e_i+\frac12\sum_i a_{ji}\|v_i-U_j\|^2.}
$$

Les deux termes sont non négatifs. Les lignes de masse nulle ne reçoivent aucun stock dans ce modèle à masses sources strictement positives ; elles peuvent être omises. Pour des modèles comportant des réserves sans masse, établir une sémantique distincte.

La masse, la quantité de mouvement et l'énergie totale sont conservées globalement par la section 1. La diminution de l'énergie cinétique résolue est exactement la somme des énergies des mouvements relatifs des contributions mélangées. Ce terme n'est pas automatiquement de la chaleur : un changement de résolution ne constitue pas une dissipation physique. Il peut être nécessaire de distinguer énergie interne thermodynamique, énergie de fluctuation non résolue, énergie de rotation, etc. Les contraintes d'équation d'état et de phase doivent être vérifiées séparément.

Si les masses, impulsions et énergies sont redistribuées avec des poids différents, la conservation de chaque total ne garantit plus l'admissibilité de chaque destination. Exemple : deux enfants de masse 1 chacun et d'énergie 1 chacun, avec impulsions 2 et -2. Le total $(m,p,E)=(2,0,2)$ est admissible mais chaque enfant aurait une énergie interne négative de -1.

## 5. Subdivision avec mouvements internes

Soit un parent de masse $M>0$, vitesse $U$, et énergie totale $E=\frac12M\|U\|^2+e$ avec $e\ge0$. Fixons des masses enfants $m_j>0$ de somme $M$ et des écarts de vitesse $\xi_j$. Pour préserver la quantité de mouvement, il faut et il suffit que

$$
\sum_j m_j\xi_j=0,\qquad v_j=U+\xi_j.
$$

L'identité de XXI donne alors

$$
\sum_j\frac12m_j\|v_j\|^2=\frac12M\|U\|^2+
K_{\rm rel},\qquad K_{\rm rel}=\frac12\sum_jm_j\|\xi_j\|^2.
$$

Il existe des réserves enfants non négatives $e_j$ de somme $e-K_{\rm rel}$ préservant l'énergie totale si et seulement si $K_{\rm rel}\le e$. La nécessité résulte du bilan, et la suffisance de la répartition du reliquat avec des fractions non négatives de somme 1. Ce critère algébrique ne suffit pas à autoriser la conversion de n'importe quelle forme d'énergie en mouvement : la réserve utilisable, les contraintes constitutives, les limites de vitesse et les conditions mécaniques peuvent être plus restrictives.

Pour deux masses $m_1,m_2$, une vitesse relative $w=v_1-v_2$ s'obtient par $\xi_1=(m_2/M)w$ et $\xi_2=-(m_1/M)w$. On trouve

$$
K_{\rm rel}=\frac12\frac{m_1m_2}{M}\|w\|^2.
$$

La subdivision homogène ($w=0$) préserve la vitesse parentale. Une subdivision non homogène consomme une réserve de mouvement relative admissible ; elle ne doit pas créer des fluctuations arbitraires pour reconstituer une histoire inconnue.

## 6. Centre de masse et moment cinétique

La conservation des trois quantités précédentes ne garantit pas la conservation de toutes les grandeurs mécaniques. Pour des masses ponctuelles aux positions $r_i$, définissons

$$
M=\sum_i m_i,\quad R=\frac{\sum_i m_i r_i}{M},\quad
P=\sum_i m_iv_i,\quad U=P/M.
$$

Le moment cinétique autour d'une origine $o$ se décompose exactement :

$$
\boxed{L_o=(R-o)\times P+\sum_i m_i(r_i-R)\times(v_i-U).}
$$

**Preuve.** Développer $(r_i-o)\times v_i$ en utilisant $r_i-o=(R-o)+(r_i-R)$ et $v_i=U+(v_i-U)$. Les deux termes croisés s'annulent par les définitions de $R$ et $U$. En dimension deux, utiliser le déterminant scalaire.

Un élément fusionné situé au barycentre conserve le premier moment de masse. S'il ne possède qu'une vitesse de translation, il ne conserve pas automatiquement le moment cinétique interne. Il faut représenter ce dernier ou empêcher la fusion si l'information est nécessaire. Pour des corps étendus, ajouter aussi leurs moments cinétiques propres. Le bilan d'énergie doit éviter le double comptage entre rotation résolue et réserve non résolue.

Pour un axe unitaire $a$, Cauchy-Schwarz fournit la condition nécessaire

$$
|a\cdot L_{\rm int}|^2\le
2K_{\rm rel}\sum_i m_i\|a\times(r_i-R)\|^2.
$$

En effet, $a\cdot L_{\rm int}=\sum_i m_i[a\times(r_i-R)]\cdot(v_i-U)$. Une géométrie incapable de porter un moment demandé ne peut donc pas être rendue admissible par simple redistribution de l'énergie. Cette borne directionnelle n'est pas une garantie suffisante de faisabilité mécanique générale.

## 7. Exemples

Deux masses de 1 kg possèdent des vitesses opposées de 2 m/s sur un axe. Leur masse totale est 2 kg, leur quantité de mouvement nulle, et leur énergie cinétique totale 4 J. Une fusion au centre de masse donne une vitesse collective nulle. Conserver 4 J comme énergie de mouvement non résolu préserve le bilan énergétique sans prétendre que le mouvement a été physiquement dissipé.

Deux masses de 1 kg aux positions $(1,0)$ et $(-1,0)$ m, avec vitesses $(0,1)$ et $(0,-1)$ m/s, ont un moment cinétique de $+2$ kg·m²/s autour du centre. Inverser les deux vitesses donne $-2$ kg·m²/s, avec la même masse, la même énergie cinétique de 1 J, la même quantité de mouvement nulle et le même barycentre. Les trois bilans ne distinguent donc pas les deux rotations.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxvi-redistributio.cjs) utilise exclusivement BigInt et des dénominateurs communs. L'exécution a vérifié :

- 8 100 redistributions de deux états mécaniques vers deux destinations, avec masses 1 ou 2, composantes de vitesse de -1 à 1, réserves internes 1 et 2, et fractions de redistribution multiples de 1/4. Conservation exacte des trois bilans, admissibilité de 15 552 lignes de masse positive, lignes vides et identité de variance pour les mélanges ;
- 784 subdivisions homogènes de trois enfants suivies de la sommation, avec masses 1 à 4, vitesses -3 à 3 et fractions multiples de 1/6 : conservation et admissibilité ;
- 5 625 configurations mécaniques de deux masses, avec écarts de position et de vitesse compensés : conservation du barycentre et de l'impulsion, identité cinétique et décomposition du moment cinétique ;
- deux configurations de rotations opposées avec moments cinétiques distincts.

Toutes les assertions ont réussi lors de la qualification de l'algorithme de test. L'appel initial de qualification avait échoué à l'analyse syntaxique en raison d'une accolade manquante ; il a été corrigé avant exécution et publication du script. Les tests ne couvrent pas les calculs d'intersection de maillages, les contraintes générales de faisabilité du moment cinétique ni les solveurs natifs HYDROS ou MORPHOS. Ces résultats illustrent les démonstrations, sans s'y substituer.

## 9. Applications et limites

- HYDROS : porter les bilans conservatifs, les réservoirs énergétiques, les contraintes de mouvement et les lois de redistribution physiques ; qualifier les flux aux interfaces et le traitement des mouvements non résolus.
- MORPHOS : fournir subdivisions, intersections géométriques, volumes et positions, sans reproduire les lois physiques.
- COUPLING : ordonnancer le changement de support et valider la transaction interframework, avec provenance, identités, bilan avant/après et invalidation des dépendances.
- ARKHÉ Origins : exploiter les capacités génériques qualifiées pour adapter les niveaux de résolution ; distinguer la géométrie de rendu de la résolution physique.

Une redistribution conservative n'est pas nécessairement réversible, précise ou dynamiquement fermée. Les champs non conservatifs, les pressions, les contraintes de divergence, les interfaces matérielles, les énergies potentielles ou d'interaction et les moments exigent des contrats supplémentaires. En arithmétique finie, qualifier les arrondis et les bilans, sans écrêtage indépendant. Aucune accélération CPU ou mémoire n'est mesurée ici.

## 10. Formulation et statut

> La subdivision, la fusion et la redistribution conservent les quantités extensives lorsque chaque contribution est répartie intégralement, sans duplication. Les contraintes mécaniques imposent en outre de préserver les mouvements relatifs, les orientations et les moments nécessaires à la représentation. Une perte de résolution ne constitue pas une perte physique d'énergie.

**Statut :** démontré sous hypothèses. Application des principes établis de remappage conservatif, convexité, décomposition de la variance massique et des moments mécaniques. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances des frameworks à qualifier.

[Registre](README.md) · Prochain développement : XXVII — CAUSALITAS.

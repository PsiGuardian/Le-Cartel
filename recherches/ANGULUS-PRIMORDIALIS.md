# ORIGO — ANGULUS PRIMORDIALIS

**Angle · Énergie · Symétrie · Perte · Temps**

Statut : proposition de recherche géométrique autonome, avec résultats
conditionnels démontrés ci-dessous. Le nom Le-Cartel est conservé.
Le [synopsis narratif](../SYNOPSIS.md) associé au projet relève de la fiction ; ce document
ne formule aucune accusation réelle et ne prétend établir aucune loi physique
ou technologie dissimulée.

Références : [régimes ORIGO](../CODEX-REGIMES.md),
[XV.1 — ORBITA VECTORIALIS](../theoremes/XV.1-ORBITA-VECTORIALIS.md),
[XLI — COVARIANTIA](../theoremes/XLI-COVARIANTIA.md).
ELECTRA VIII.3 reste strictement 2D et n'est pas modifié.
Le Livre III (XV–XLIV) et son manifeste restent inchangés.

## 1. Postulats de construction

- PRI-01/02/03 (Angle, Symétrie) : une origine commune, deux angles
  créateurs H et V. Chaque angle possède une branche fixe et une branche
  mobile initialement superposées. H et V sont orthogonaux.
- PRI-04 (Angle, Symétrie) : les deux plans de dépliement sont décalés
  de 90 degrés. Convention retenue : les branches dépliées évoluent
  vers une même direction auxiliaire, avec une orientation signée choisie.
  Cette relation est un postulat du modèle, non un résultat déduit du
  seul état initial bidimensionnel.
- PRI-05 (Temps) : l'ère n est une configuration discrète, indépendante
  de sa durée d_n, finie et strictement positive dans le premier modèle.
  Le passage à l'ère suivante est explicite. Tant qu'aucune transition
  n'est déclenchée, la configuration reste constante, même si le temps
  s'écoule. Une ère peut être prolongée sans échéance imposée.
- PRI-06 (Angle) : les ouvertures alpha_n et beta_n sont des paramètres
  évolutifs. Pour reproduire la démonstration de l'ère 6, choisir
  alpha_n=beta_n=n*pi/12 (15 degrés par transition), sans en faire une
  loi universelle ni une vitesse angulaire en rad/s.
- PRI-07 (Énergie, Perte) : aucune énergie du dépliement, dissipation,
  force ou dynamique physique n'est présupposée.

## 2. Relations angulaires et rang

Notons H,V les branches fixes et U,W les branches dépliées horizontale
et verticale, toutes unitaires. Les relations sont encodées directement
par les produits scalaires, sans coordonnées cartésiennes dans l'état
primordial. Écrivons c=cos(alpha), s=sin(alpha), d=cos(beta), t=sin(beta).

$$
G=\begin{pmatrix}
1&0&c&0\\
0&1&0&d\\
c&0&1&st\\
0&d&st&1
\end{pmatrix}.
$$

En blocs, G=[[I,B],[B^T,C]], où B=diag(c,d) et C=[[1,st],[st,1]].
Le complément de Schur de I vaut :

$$
C-B^TB=\begin{pmatrix}s^2&st\\st&t^2\end{pmatrix}
=\begin{pmatrix}s\\t\end{pmatrix}\begin{pmatrix}s&t\end{pmatrix}.
$$

Par congruence, G est positive semi-définie, et son rang vaut 2 plus
le rang du complément. Ainsi rank(G)=2 si s=t=0, et 3 sinon.
C'est la dimension linéaire minimale d'une réalisation euclidienne des
quatre directions. Une réalisation a posteriori est H=(1,0,0),
V=(0,1,0), U=(c,0,s), W=(0,d,t). Cette réalisation confirme la
cohérence de la prescription relationnelle ; elle n'est pas une preuve
d'émergence de l'espace physique à partir du néant.

À l'ère 6, alpha=beta=pi/2 : U et W coïncident, puisque leur produit
scalaire vaut 1. H, V et U sont alors mutuellement orthogonaux.
Le mineur de Gram (H,V,U) a pour déterminant sin²(alpha).
La profondeur relative à H,V est |sin(alpha)| pour U, |sin(beta)|
pour W. Son signe absolu exige une convention d'orientation : les
produits scalaires sont invariants par réflexion globale.

| Ère | Ouverture | Rang | Profondeur relative |
|---:|---:|---:|---:|
|0|0°|2|0|
|1|15°|3|0.258819|
|2|30°|3|0.5|
|3|45°|3|0.707107|
|4|60°|3|0.866025|
|5|75°|3|0.965926|
|6|90°|3|1|
|12|180°|2|0|
|18|270°|3|1 (signe opposé selon convention)|
|24|360°|2|0|

## 3. Distance, volume, information et temps

Pour deux combinaisons formelles de branches x et y, leur distance
induite vérifie ||x-y||²=(x-y)^T G (x-y). Au rang 2 ou 3, le noyau
identifie certaines combinaisons : une représentation fidèle des points
est l'espace quotient par ker(G). La métrique change avec l'ouverture.
Un parallélépipède construit à partir de H,V,U de longueurs R_H,R_V,R_U
a volume R_H R_V R_U |sin(alpha)|. Les longueurs et les coefficients de
position constituent des données supplémentaires ; le dépliement à lui
seul ne produit pas un volume rempli ni tous les états spatiaux possibles.
La chute de rang peut rendre des configurations indiscernables dans
la métrique sans effacer leurs labels ou leur historique. Ne pas confondre
cette dégénérescence (Perte) avec une dissipation énergétique.

Le temps d'entrée dans l'ère n est T_n=sum_{k<n} d_k.
Deux calendriers différents peuvent donc produire la même suite de
matrices G_n. Le temps physique, la vitesse et l'énergie ne sont pas
déduits de la seule numérotation des ères.

## 4. Expérience PRI-EXP-01 — qualification numérique

Objectif : vérifier la cohérence du rang et l'indépendance des durées.
Maîtres mots : Angle, Symétrie, Temps, Perte (tolérance numérique).
État initial : deux branches fixes orthogonales, deux branches mobiles
repliées. Action : 25 états synchrones de 0 à 360 degrés, puis toutes
les 625 paires d'ouvertures sur la même grille, plus deux calendriers.
Prédiction : rang 2 seulement lorsque les deux sinus sont nuls, sinon 3.
Observation : 650 cas concordants, réalisation cartésienne de contrôle,
mineur, coïncidence à l'ère 6 et invariance des états sous les deux
calendriers vérifiés. Écart : contrôles Float64 à 1e-12, rang numérique
à seuil 1e-10 ; pas de certification exacte aux angles quasi dégénérés.
Décision : conserver le modèle relationnel comme recherche distincte.

Reproduction : node tests/codex-angulus-primordialis.cjs

## 5. Questions ouvertes

Voir la [suite DIMENSIO](ANGULUS-PRIMORDIALIS-II-DIMENSIO.md) pour l'état actualisé des tâches PRI-08 à PRI-15 et le [laboratoire](dimensio.html).

| ID | Recherche | Fondements |
|---|---|---|
| PRI-08 | Déduire ou justifier le postulat de décalage plutôt que l'imposer | Angle, Symétrie |
| PRI-09 | Caractériser les distances et surfaces accessibles | Angle, Symétrie |
| PRI-10 | Repliement, orientation, identités et mémoire | Angle, Symétrie, Perte, Temps |
| PRI-11 | Définir une dynamique et des bilans, si justifiés | Énergie, Perte, Temps |
| PRI-12 | Étudier le passage entre rangs et le conditionnement | Angle, Symétrie, Perte |
| PRI-13 | Comparer au calcul cartésien à résultat équivalent | Angle, Perte, Temps |
| PRI-14 | Qualifier les coûts réels et les limites | Énergie, Perte, Temps |
| PRI-15 | Construire un laboratoire ORIGO autonome et interactif | Les cinq |

Aucun transfert aux frameworks ni changement des solveurs existants.
Toute utilisation future dans MORPHOS, HYDROS ou COUPLING nécessitera
un contrat autonome, des invariants et une qualification adaptés.

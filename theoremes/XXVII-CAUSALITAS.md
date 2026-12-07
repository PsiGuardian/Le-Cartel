# CODEX XXVII — CAUSALITAS

## Propagation temporelle et délimitation de l'influence causale

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [X — QUIES, XI — PROPAGATIO, XIII — PRESSURA et XIV — TEMPUS](IX-XIV.md), [XIX — DISSYMMETRIA](XIX-DISSYMMETRIA.md).

## 1. Hypothèses et graphe temporel

Considérons deux évolutions déterministes d'un même système, sur un horizon discret fini. Chaque état à l'instant $n$ est composé de variables $x_i^n$. Les entrées extérieures, événements, règles, sélecteurs de branches, versions, horloges et états auxiliaires pertinents sont représentés par des variables supplémentaires lorsque nécessaire.

Un sommet du graphe temporel représente une variable à une étape précise. Une arête $(j,n)\to(i,n+1)$ signifie que la valeur suivante de $i$ peut dépendre de la valeur actuelle de $j$. Plus généralement, des sous-étapes ordonnées peuvent représenter les calculs internes et les événements asynchrones. Le graphe déroulé doit être acyclique : chaque dépendance suit l'ordre d'évaluation causal retenu. Un bloc implicite ou simultanément couplé peut être représenté par une seule opération déterministe avec l'ensemble de ses entrées nécessaires.

Les dépendances déclarées doivent être complètes pour les deux évolutions comparées. Une dépendance inutilisée dans une branche observée peut devenir nécessaire après un changement de sélecteur. Une lecture conditionnelle, un changement de topologie ou de règle doit donc être représenté avec ses conditions d'activation, ou couvert par un sur-ensemble sûr des dépendances possibles.

Pour une mise à jour par couches, chaque variable satisfait

$$
x_i^{n+1}=F_{i,n}((x_j^n)_{j\in P_{i,n}},c_{i,n}),
$$

où $P_{i,n}$ est l'ensemble des parents déclarés et $c_{i,n}$ contient les entrées pertinentes supplémentaires, qui peuvent elles aussi être représentées comme parents.

![Propagation suivant l'ordre temporel des dépendances](../illustrations/codex-xxvii-causalitas.svg)

## 2. Théorème — Cône d'influence causal

Soit $S$ l'ensemble des sommets où les données ou événements exogènes diffèrent entre les deux évolutions. Les règles aux autres sommets sont identiques, avec les mêmes dépendances déclarées et la même sémantique déterministe. Notons $\operatorname{Reach}^+(S)$ l'ensemble contenant $S$ et tous les sommets accessibles depuis $S$ par une chaîne dirigée du graphe temporel.

**Théorème.** L'ensemble $D$ des sommets dont la valeur diffère entre les deux évolutions satisfait

$$
\boxed{D\subseteq\operatorname{Reach}^+(S).}
$$

**Preuve.** Parcourir les sommets suivant un ordre topologique. Un sommet hors de $\operatorname{Reach}^+(S)$ n'appartient pas à $S$, et aucun de ses parents n'appartient à $\operatorname{Reach}^+(S)$ : sinon une arête prolongerait un chemin depuis $S$. Par induction, tous ses parents ont des valeurs identiques dans les deux évolutions. La règle déterministe identique produit donc le même résultat. Cela établit l'inclusion.

La réciproque est fausse en général : une dépendance possible ne signifie pas une différence effective. Des compensations, des seuils ou des branches inactives peuvent empêcher une influence de modifier la sortie. Le cône est un ensemble potentiellement affecté, pas une preuve de modification de chacun de ses sommets.

## 3. Propagation différentielle et graphe variable

Avec une perturbation initiale $C_0$ et des injections exogènes $S_{n+1}$ aux étapes suivantes, une enveloppe sûre est

$$
C_{n+1}=S_{n+1}\cup\{i:P_{i,n}\cap C_n\ne\varnothing\}.
$$

Alors $D_n\subseteq C_n$ par récurrence, sous les hypothèses précédentes. Lorsque chaque état dépend également de sa propre valeur passée, les arêtes d'identité garantissent $C_n\subseteq C_{n+1}$ pour des identifiants fixes. Sans ces arêtes, une différence peut disparaître de l'enveloppe.

Un chemin dans l'union statique des graphes de plusieurs instants ne suffit pas. Si $B\to C$ est disponible uniquement à la première étape et $A\to B$ uniquement à la seconde, une perturbation initiale de $A$ peut atteindre $B$ à la seconde étape, mais ne peut pas emprunter rétroactivement la première liaison pour atteindre $C$. Les arêtes doivent être suivies dans leur ordre temporel réel.

Pour un graphe fixe, des interactions entre voisins et au plus une arête spatiale franchie par pas, une perturbation ne peut atteindre un indice à distance de graphe supérieure au nombre de pas écoulés. Cette propriété est la spécialisation de PROPAGATIO (XI). Elle ne définit pas une vitesse physique universelle : sa conversion en vitesse spatiale exige les longueurs, durées et lois physiques correspondantes.

## 4. Corollaire — Réutilisation exacte des résultats

Supposons disponible une trajectoire de référence calculée avec les mêmes règles et toutes les entrées inchangées hors de $S$. Pour tout sommet hors du cône, sa valeur de référence au même instant est exactement réutilisable. Pour les sommets dans le cône, recalculer la règle à partir des entrées nouvelles ou réutilisées certifiées.

La preuve de la section 2 et une induction topologique garantissent que ce recalcul différentiel produit la même trajectoire que le recalcul intégral.

**Attention :** réutiliser une valeur au même instant ne signifie pas conserver la valeur de l'instant précédent. Un état non affecté par un événement peut continuer à évoluer. Suspendre cette évolution exige une preuve de stationnarité ou un autre certificat temporel, conformément à QUIES et TEMPUS.

Une implémentation peut affiner le cône après avoir constaté l'égalité exacte des valeurs recalculées, si les dépendances, les effets observables et les règles de comparaison sont complets. Une égalité approchée ne permet pas une invalidation exacte ; utiliser des bornes d'erreur adaptées.

## 5. Théorème — Influence sur une observation cible

Soit $T$ un ensemble de sommets cibles, par exemple les états nécessaires à une observable à un instant donné. Notons $\operatorname{Anc}(T)$ l'ensemble contenant $T$ et tous ses ancêtres dans le graphe temporel.

Les perturbations de $S$ ne peuvent modifier aucune cible de $T$ si

$$
\boxed{S\cap\operatorname{Anc}(T)=\varnothing.}
$$

En effet, l'existence d'un chemin de $S$ vers $T$ équivaut à l'existence d'un ancêtre de $T$ dans $S$. Appliquer la section 2.

Si les résultats de référence sont disponibles, le recalcul nécessaire pour obtenir uniquement les cibles peut être limité au sous-graphe

$$
\boxed{R=\operatorname{Reach}^+(S)\cap\operatorname{Anc}(T).}
$$

Tout parent d'un sommet de $R$ appartient à $\operatorname{Anc}(T)$. S'il est aussi dans le cône, il appartient à $R$ ; sinon il est réutilisable depuis la référence. L'induction topologique suffit donc à reconstruire les cibles. Cette restriction ne constitue pas un calcul complet de tous les autres états et effets observables : ils doivent être ajoutés aux cibles si leur mise à jour est requise.

## 6. Limites de localité — Contraintes globales

Un système linéaire implicite $Ax=b$ à solution unique n'a pas en général les mêmes dépendances que les coefficients non nuls de $A$. La relation de solution est $x=A^{-1}b$, et l'inverse peut être dense même lorsque $A$ est creuse.

Exemple : le système à trois inconnues de matrice tridiagonale

$$
A=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}
$$

et une variation du second membre $\delta b=(1,0,0)^{\mathsf T}$ donnent

$$
\delta x=(3/4,1/2,1/4)^{\mathsf T}.
$$

Les trois composantes sont modifiées malgré la localisation de la perturbation. Les dépendances d'une résolution elliptique globale doivent couvrir la portée réelle de l'opérateur résolu. En particulier, la propagation locale des stencils ne justifie pas de tronquer arbitrairement la projection de pression incompressible (XIII). Le solveur peut exploiter des symétries, corrections résiduelles et bornes d'erreur qualifiées, mais ne doit pas assimiler l'éloignement spatial à l'absence de dépendance mathématique.

Une itération interne d'un solveur et un instant physique ne sont pas synonymes. Une dépendance algorithmique ne démontre ni une vitesse physique finie ni une propagation matérielle instantanée.

## 7. Qualification reproductible

Le [script Node.js](../tests/codex-xxvii-causalitas.cjs) utilise des entiers arbitraires. Il énumère deux étapes de dépendances sur trois éléments, chacune avec six arêtes dirigées facultatives et trois arêtes d'identité, et huit sous-ensembles de perturbations initiales. L'évolution de référence additionne les valeurs des parents ; les perturbations sont non négatives, ce qui exclut les compensations dans cet exemple.

- 32 768 configurations temporelles (64 graphes possibles à chaque étape, 8 ensembles de perturbations).
- 65 536 étapes de comparaison exacte entre la trajectoire intégrale et la réutilisation différentielle.
- 98 304 requêtes d'ancêtres pour trois cibles finales par configuration : concordance de l'atteignabilité directe et inverse.
- 45 312 sorties réutilisables sur 196 608 sorties candidates (environ 23,05 %), depuis une référence disponible. Ce nombre ne mesure pas un gain CPU.
- Contre-exemples : ordre temporel inversé, compensation, changement de branche et distinction entre absence d'influence et stationnarité.

Toutes les assertions ont réussi lors de l'exécution de qualification. Le cône est exactement égal à l'ensemble des différences dans le cas additif non négatif testé : toute chaîne transporte une contribution strictement positive issue d'une perturbation. Cette égalité n'est pas revendiquée pour des évolutions générales. Les tests ne couvrent pas les ordonnanceurs natifs, les solveurs implicites ou le jeu réel.

## 8. Applications et responsabilités

- HYDROS : déclarer les dépendances effectives de ses solveurs, les contacts, contraintes globales, sources et événements physiques ; fournir les certificats applicables.
- MORPHOS : déclarer les changements de géométrie, de topologie et d'incidence, avec leurs dépendances.
- ZETA : exposer les entrées perceptives, mémoires, échéances et effets de décision qui rendent une mise à jour nécessaire.
- COUPLING : organiser le graphe de dépendances interframework, les invalidations et l'ordre des événements selon les contrats des moteurs ; ne pas reproduire leurs solveurs.
- ARKHÉ Origins : exploiter les capacités génériques certifiées, notamment pour l'affichage différentiel et les interactions du joueur.

Le coût de maintien du graphe, du calcul des cônes, du stockage de références et de l'évaluation différentielle doit être mesuré. Les effets externes, les générateurs pseudo-aléatoires, les écritures partagées et les événements d'horloge doivent être représentés si leur omission modifie le résultat observable. Pour des entrées futures inconnues, recalculer les certificats à chaque changement pertinent. Une absence de chemin dans un graphe incomplet n'est pas une preuve d'indépendance.

## 9. Formulation et statut

> Un événement ne peut affecter un état qu'à travers une chaîne de dépendances respectant leur ordre temporel. Les calculs hors de son influence peuvent être réutilisés si leur référence et leurs dépendances sont valides ; leur évolution ordinaire ne doit pas être supprimée sans certificat.

**Statut :** démontré sous hypothèses. Application des principes établis des graphes temporels acycliques, de l'atteignabilité et de l'évaluation incrémentale déterministe. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration dans les frameworks et gains de performance non qualifiés.

[Registre](README.md) · Prochain développement : XXVIII — CONCURRENTIA.

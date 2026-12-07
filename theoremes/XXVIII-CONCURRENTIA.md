# CODEX XXVIII — CONCURRENTIA

## Indépendance des évolutions et parallélisation causale

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [XI — PROPAGATIO](IX-XIV.md), [XVII — COMPOSITIO](XVII-COMPOSITIO.md), [XXI — AGGREGATIO](XXI-AGGREGATIO.md), [XXIII — POSITIVITAS](XXIII-POSITIVITAS.md), [XXVII — CAUSALITAS](XXVII-CAUSALITAS.md).

## 1. Hypothèses et théorème de commutation

Soit un état complet $x\in X=\prod_{i\in I}X_i$. Pour une opération déterministe $F$, notons $R_F$ un ensemble couvrant toutes ses lectures pertinentes et $W_F$ un ensemble couvrant toutes ses écritures. On suppose que l'opération laisse les composantes hors de $W_F$ inchangées, et que ses nouvelles valeurs dans $W_F$ sont uniquement fonctions des composantes de $R_F$. Les opérations sont définies pour tous les états considérés, et leurs compositions le sont également. Les ensembles peuvent être des sur-ensembles sûrs des accès effectifs.

Les entrées, règles, sélecteurs, horloges, identifiants, état des générateurs aléatoires, erreurs et effets observables doivent être inclus dans ces contrats ou faire l'objet d'un traitement déterministe séparé. Il ne suffit pas de constater des accès disjoints à des objets visibles si des alias ou des états cachés sont partagés.

**Théorème.** Pour deux opérations $F,G$ satisfaisant

$$
W_F\cap W_G=\varnothing,\qquad
W_F\cap R_G=\varnothing,\qquad
W_G\cap R_F=\varnothing,
$$

on a

$$
\boxed{G\circ F=F\circ G.}
$$

**Preuve.** Sur $W_F$, $G$ ne modifie aucune sortie de $F$ et ne modifie aucune entrée de $F$. La valeur produite est donc identique dans les deux ordres. Le même raisonnement vaut sur $W_G$. Hors de leur union, les deux opérations laissent l'état inchangé. L'égalité est établie composante par composante.

Ces conditions sont suffisantes, non nécessaires. Des opérations qui écrivent dans un même emplacement peuvent aussi commuter (par exemple des additions exactes de constantes), mais leur fusion exige alors un autre contrat.

![Ordonnancement causal des opérations](../illustrations/codex-xxviii-concurrentia.svg)

## 2. Évaluation parallèle sur un instantané commun

Sous les conditions du théorème, calculer les sorties de $F$ et de $G$ à partir du même état initial $x$. Construire ensuite $H(x)$ en prenant les sorties de $F$ sur $W_F$, celles de $G$ sur $W_G$, et les valeurs initiales ailleurs.

$$
\boxed{H(x)=G(F(x))=F(G(x)).}
$$

La preuve précédente montre que les entrées de chacune des opérations sont inchangées par l'autre, et que les écritures sont disjointes. La fusion des sorties ne présente donc aucune ambiguïté. Par induction, toute famille finie d'opérations deux à deux indépendantes admet la même construction.

La simultanéité ici désigne la sémantique d'évaluation et non l'exécution matérielle garantie. Il faut préserver l'instantané, isoler les sorties et publier les résultats conformément au contrat. Deux écritures dans des champs différents d'un même mot machine peuvent encore présenter un conflit matériel. Aucune atomicité matérielle n'est démontrée par la seule commutation algébrique.

## 3. Théorème d'ordonnancement causal

Fixons une séquence de référence de $m$ opérations déterministes, et un graphe acyclique orienté de leurs contraintes d'ordre. Pour toute paire non certifiée indépendante, imposer un chemin qui préserve son ordre dans la séquence de référence. Ajouter les contraintes physiques, temporelles et observables nécessaires, en supposant qu'elles sont compatibles avec la référence.

**Théorème.** Tout ordre topologique de ce graphe produit le même état final que la séquence de référence.

**Preuve.** Deux extensions linéaires d'un même ordre partiel fini peuvent être reliées par une suite d'échanges d'éléments adjacents incomparables. Pour le voir, prendre le premier élément de l'ordre cible et le déplacer vers le début de l'ordre courant : chaque élément qu'il dépasse est incomparable avec lui, sinon l'un des deux ordres violerait une contrainte. Répéter sur le suffixe restant. Toute paire incomparable est certifiée indépendante par hypothèse ; chaque échange préserve donc la composition des opérations, par la section 1. Le résultat suit.

Les opérations prêtes, sans prédécesseur restant, sont deux à deux incomparables. Elles peuvent constituer une vague d'évaluation parallèle sous le contrat de la section 2. Une barrière globale n'est pas nécessaire entre vagues : un successeur peut démarrer lorsque ses propres prédécesseurs sont terminés et leurs résultats disponibles.

Pour un graphe fixe de tâches de durées positives $t_i$, sans surcharge ni limitation de ressources autre que $p$ unités identiques, toute exécution a pour durée au moins

$$
T_p\ge\max\left(\frac{\sum_i t_i}{p},\,\max_{\pi}\sum_{i\in\pi}t_i\right),
$$

où $\pi$ parcourt les chemins dirigés. La première borne provient de la capacité totale de calcul, la seconde des contraintes séquentielles. Avec un nombre illimité d'unités et sans surcharge, un démarrage au plus tôt atteint la longueur du chemin critique. Ce modèle idéal ne garantit pas les performances sur un matériel réel.

## 4. Écritures communes : accumulation et transaction

Sur un espace vectoriel, des incréments $\Delta_i$ calculés sur un même instantané peuvent être additionnés dans n'importe quel ordre en arithmétique exacte :

$$
x'=x+\sum_i\Delta_i.
$$

Cette propriété ne signifie pas que les opérateurs $x\mapsto x+\Delta_i(x)$ commutent quand les incréments sont recalculés après chaque modification.

Pour des transferts fixés sur un graphe, avec incidence $B$ et flux $q$, la réduction additive donne $E'=E+Bq$. Les débits et crédits s'annulent globalement (XXI). Pour que les stocks restent admissibles, il faut en outre valider les budgets collectifs (XXIII, XXV).

Exemple : deux demandes de 4 unités sur un stock de 6. Chacune est admissible isolément ; leur somme de 8 ne l'est pas. Une transaction commune peut, sous une règle proportionnelle de POSITIVITAS, admettre 3 unités chacune. Le calcul parallèle des demandes n'autorise pas une validation indépendante. Pour des contraintes mécaniques couplées (contacts, friction, pression), il faut conserver le solveur compétent et ses contraintes communes.

Un contrat de réduction doit préciser l'identité de chaque contribution, sa sémantique, son opération d'assemblage et le point de validation. Deux tâches calculant chacune $x+1$ depuis $x=0$ ne doivent pas publier deux remplacements de la valeur par 1 : le résultat séquentiel des deux incréments est 2. En virgule flottante, l'addition n'est pas associative ; un ordre de réduction fixé ou une arithmétique appropriée est nécessaire si l'identité bit à bit est exigée.

## 5. Contre-exemples et limites

**Écritures disjointes, lectures dépendantes.** $F(x,y)=(x+1,y)$ et $G(x,y)=(x,x)$. Depuis $(0,0)$, appliquer $F$ puis $G$ donne $(1,1)$, tandis que l'ordre inverse donne $(1,0)$. Les écritures sont disjointes, mais $G$ lit $x$ que $F$ modifie.

**Transmissions recalculées.** Trois stocks $(1,0,0)$ ; une opération transmet tout le stock de A à B, une autre tout le stock de B à C. Dans l'ordre A vers B puis B vers C, le résultat est $(0,0,1)$ ; dans l'ordre inverse, $(0,1,0)$. Les deux bilans sont conservatifs, mais la dynamique diffère. L'ordre physique choisi doit être respecté.

**Effets observables.** Deux écritures indépendantes dans l'état physique peuvent produire des journaux, événements ou identifiants dans un ordre observable différent. Le théorème ne garantit leur équivalence que si ces effets sont inclus dans le contrat ou assemblés selon une sémantique déterministe adéquate.

Les conflits déclarés constituent une relation conservative : leur présence ne prouve pas une non-commutation. Des preuves spécifiques peuvent permettre davantage de parallélisme. Pour des ensembles d'accès dynamiques, garantir les dépendances avant l'exécution, ou valider les lectures et écritures d'une exécution spéculative avant publication, avec réévaluation si un conflit invalide les hypothèses. Le simple fait que deux horloges soient différentes ne suffit pas à autoriser l'indépendance.

## 6. Exemple d'organisation causale

Cinq opérations A, B, C, D, E ; A et B produisent les entrées de C ; C et D produisent celles de E. Les contraintes sont A vers C, B vers C, C vers E et D vers E. A, B et D peuvent démarrer ensemble. C attend A et B ; E attend C et D. Il existe huit ordres topologiques.

Avec des durées unitaires, cinq opérations représentent cinq unités de travail et trois unités de chemin critique. Sur au moins trois unités de calcul idéales, trois unités de durée suffisent, soit un facteur idéal $5/3$. Aucun benchmark matériel n'est déduit.

## 7. Qualification reproductible

Le [script Node.js](../tests/codex-xxviii-concurrentia.cjs) vérifie en BigInt :

- 144 paires de contrats indépendants parmi les masques de lecture et d'écriture sur trois composantes, chacune sur 27 états : 3 888 comparaisons des compositions et de l'assemblage parallèle ;
- huit ordres topologiques de cinq tâches sur 243 états initiaux : 1 944 comparaisons avec l'ordre de référence ;
- 343 configurations de transferts fixés partageant un stock, avec budget admissible : commutation des incréments, non-négativité et conservation ;
- contre-exemples de conflit lecture-écriture, de transmissions recalculées et de remplacement concurrent incorrect ; exemple de budget collectif dépassé et non-associativité en virgule flottante.

Toutes les assertions ont réussi lors de l'exécution de qualification. Les tests exécutent les ordres et assemblages mathématiques de manière séquentielle ; ils ne constituent pas un test de concurrence matérielle, d'atomicité ou d'ordonnancement natif. Aucun gain CPU n'est mesuré.

## 8. Applications et responsabilités

- HYDROS : exposer les dépendances physiques et les ensembles de contraintes communes ; qualifier les réductions d'efforts, impulsions et flux. Les lois et solveurs restent sous son autorité.
- MORPHOS : déclarer les lectures et écritures de géométrie, de topologie et d'incidence.
- ZETA : exposer les dépendances de perception, mémoire, décision, apprentissage et événements.
- COUPLING : ordonner les tâches selon les contrats et horloges ; organiser les instantanés, barrières locales, transactions et publications déterministes. Réutiliser les mécanismes existants avant d'en créer de nouveaux.
- ARKHÉ Origins : exploiter les capacités génériques certifiées, sans boucle de simulation cachée dans le client ou les plugins.

La qualification d'une intégration future doit examiner les alias, conflits de lecture-écriture, changements de topologie, invariants, déterminisme, coûts de synchronisation, contention et performances sur matériel réel. Une accélération ne justifie pas une rupture des contraintes causales.

## 9. Formulation et statut

> Les évolutions indépendantes peuvent être résolues dans un ordre quelconque ou simultanément sans modifier leur résultat. Les dépendances causales imposent un ordre partiel, non nécessairement un ordre séquentiel global. Les interactions partageant une contrainte doivent être résolues ou validées conjointement.

**Statut :** démontré sous hypothèses. Application des conditions classiques d'indépendance de lecture-écriture, de la commutation, des ordres partiels et des réductions additives. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances dans les frameworks non qualifiées.

[Registre](README.md) · Prochain développement : XXIX — MEMORIA.

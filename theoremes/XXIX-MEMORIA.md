# CODEX XXIX — MEMORIA

## Conservation et réutilisation des résolutions équivalentes

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [VIII — PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md), [X — QUIES](IX-XIV.md), [XV — ORBITA](XV-ORBITA.md), [XV.1 — ORBITA VECTORIALIS](XV.1-ORBITA-VECTORIALIS.md), [XXVII — CAUSALITAS](XXVII-CAUSALITAS.md), [XXVIII — CONCURRENTIA](XXVIII-CONCURRENTIA.md).

## 1. Théorème — Clé suffisante

Soient un domaine admissible D, une fonction déterministe F:D→Y et une clé k:D→K. Le contexte de résolution (règles, paramètres, version, entrées et convention numérique) fait partie de D lorsque son changement peut modifier le résultat.

Une fonction de réutilisation M:k(D)→Y telle que

$$
F(x)=M(k(x))
$$

existe si et seulement si

$$
\boxed{k(x)=k(y)\Longrightarrow F(x)=F(y).}
$$

**Preuve.** La nécessité résulte de l'application de M aux clés égales. Pour la suffisance, définir M(z)=F(x) pour un antécédent admissible k(x)=z. L'implication rend cette définition indépendante du choix de l'antécédent. L'unicité sur k(D) en découle.

Un registre initialement vide peut donc enregistrer F(x) à la première rencontre d'une clé, puis réutiliser cette valeur pour toutes ses rencontres ultérieures, pourvu que les entrées, la sémantique du résultat et le registre satisfassent le contrat. Par induction sur toute suite finie de requêtes, les réponses concordent avec les évaluations directes. Il n'existe aucune échéance intrinsèque de validité dans ce modèle ; une entrée peut être évincée pour des raisons de mémoire sans devenir mathématiquement fausse.

La clé n'a pas besoin de distinguer tous les états : elle doit distinguer ceux dont les résultats diffèrent. Cela rejoint la condition de factorisation de XXI, ici appliquée à la réutilisation des calculs plutôt qu'à la fermeture d'une dynamique agrégée. La construction de clés efficaces et leur validation ont elles-mêmes un coût.

![Réapparition de configurations équivalentes](../illustrations/codex-xxix-memoria.svg)

## 2. Dépendances et invalidation

Un choix suffisant est k(x)=(identité de la règle, version sémantique, valeurs exactes de toutes les entrées pertinentes, contexte numérique pertinent). Les entrées peuvent être réduites à des invariants si leur suffisance a été démontrée.

Un numéro de version n'est sûr que si sa sémantique distingue effectivement tous les changements de résultat pertinents. Une empreinte de hachage finie peut présenter des collisions : comparer les clés complètes, ou utiliser un identifiant dont l'injectivité sur le domaine concerné est garantie. Les entrées et résultats doivent être immuables, copiés ou protégés par un contrat de versionnement.

Le temps absolu peut être omis seulement si la fonction n'en dépend pas ou si une clé réduite en couvre la dépendance (par exemple une phase périodique certifiée). Même position ne signifie pas même vitesse, même contrainte, même historique ou même résultat.

Pour des calculs composés sur un graphe acyclique, la validité est transitive. Si chaque résultat enfant est validé pour le contexte courant, et que la clé du parent couvre les résultats enfants pertinents et sa propre règle, le résultat parent est valide par induction topologique. Un identifiant de cellule inchangé ne certifie pas la valeur d'un calcul enfant. CAUSALITAS permet une invalidation conservative des dépendants ; une comparaison exacte des résultats intermédiaires peut éviter de propager certaines invalidations.

## 3. Théorème — Dépendances conditionnelles

Considérons une procédure déterministe terminante, dont toutes les observations de son environnement immuable passent par une opération de lecture identifiée. Son état local initial, sa règle et sa convention d'exécution sont identiques. Lors d'une résolution de référence, enregistrons la trace ordonnée des lectures, avec leurs identifiants et valeurs. Si le nouvel environnement rend les mêmes valeurs pour chaque lecture de cette trace, l'exécution suit la même trace et produit le même résultat.

**Preuve.** Par induction sur les étapes internes : depuis le même état local, la procédure effectue la même instruction ; une instruction de lecture choisit le même identifiant et obtient la même valeur. Les états locaux restent donc égaux jusqu'à la terminaison, y compris les décisions conditionnelles et la sortie.

Les sélecteurs, la présence ou absence d'une donnée, les erreurs, les résultats des appels et les horloges observées doivent être inclus lorsqu'ils déterminent l'exécution. La validation doit porter sur un instantané cohérent, ou être protégée par une transaction vérifiant les versions au moment de publier le résultat. Cette preuve ne justifie pas une trace incomplète ni la réutilisation d'une procédure à effets externes non modélisés.

Exemple : F(s,a,b)=a si s=1, b sinon. Une trace valide contient s et la valeur de la branche choisie. Une modification de l'autre branche n'invalide pas cette résolution. Un changement de s impose une validation différente, même si les deux valeurs se trouvent égales dans un cas particulier.

## 4. Réutilisation par symétrie

Soit G un groupe agissant sur les entrées par T_g et sur les sorties par U_g, avec

$$
F(T_gx)=U_gF(x).
$$

Supposons disponible une canonicalisation qui associe à chaque x un représentant r(x) de son orbite et une transformation g_x telle que x=T_{g_x}r(x). Les représentants sont identiques pour les entrées d'une même orbite.

Alors

$$
\boxed{F(x)=U_{g_x}F(r(x)).}
$$

Une seule résolution par orbite suffit, sous réserve de préserver la transformation de reconstruction. Si deux transformations conduisent du représentant au même état, l'équivariance impose que leurs actions sur le résultat représentatif concordent (contrainte de stabilisateur, XV.1). Pour des résultats scalaires invariants, la reconstruction est l'identité. Pour des vecteurs orientés, mémoriser uniquement la norme ou la clé canonique sans orientation peut être faux.

Cette économie est distincte de la symétrie simultanée d'un état global : des demandes équivalentes peuvent survenir à des instants ou des endroits différents. Les contextes physiques doivent cependant être équivalents eux aussi.

## 5. Réutilisation approchée et certificat

Soit F Lipschitzienne de constante L sur le domaine pertinent dans les normes choisies. Un résultat mémorisé z pour une entrée a satisfait une borne certifiée ||z-F(a)||≤e. Pour une nouvelle entrée x,

$$
\boxed{\|z-F(x)\|\le e+L\|x-a\|.}
$$

La preuve est l'inégalité triangulaire suivie de la borne Lipschitz. La réutilisation avec tolérance ε est donc admissible si le membre droit est au plus ε. Si aucun majorant valide n'est disponible, la proximité d'une clé quantifiée ne constitue pas un certificat.

Dans une simulation itérative, la borne d'un appel n'est pas une borne de trajectoire complète. Propager les erreurs par VIII et XIV ; ne pas remettre artificiellement le compteur d'erreur à zéro lors d'une réutilisation. La conservation des invariants et l'admissibilité des états doivent être garanties séparément.

## 6. Calcul et application des effets

La mémorisation d'une fonction pure n'autorise pas l'omission ou la répétition de ses effets. Une proposition de transmission calculée depuis un instantané peut être réutilisée si les dépendances de cette proposition sont valides. Son admission dépend toutefois des budgets, identifiants de transaction et contraintes présents à la publication.

Exemple : un stock de 6 unités, une proposition de transfert de 4. Après un premier transfert validé, il ne reste que 2 unités ; le même résultat de calcul ne constitue pas une nouvelle autorisation. Un même identifiant déjà validé ne doit pas produire un second débit. POSITIVITAS, LIMITATIO et CONCURRENTIA gouvernent cette validation.

Un générateur pseudo-aléatoire déterministe n'est réutilisable comme calcul qu'en incluant son état ou ses clés de tirage et en préservant l'avancement requis de son état. Une valeur en cache ne doit jamais masquer un changement causal, une obligation de publication ou une exception observable.

## 7. Qualification reproductible

Le [script Node.js](../tests/codex-xxix-memoria.cjs) vérifie en BigInt les résultats suivants :

- 512 sollicitations de F(s,a,b,v,t)=v(s?a:b)+(t mod 2), avec a,b dans 0..3, sélecteur binaire, version 1 ou 2, t dans 0..3 et une donnée binaire sans influence. La clé (version, sélecteur, valeur sélectionnée, phase) produit 32 résolutions distinctes et 480 réutilisations exactes, soit 93,75 % de sollicitations servies par le registre après remplissage progressif.
- 262 144 comparaisons exhaustives de traces et clés sur ces états, dont 8 192 validations positives. Chaque trace acceptée produit le même résultat ; les changements de version, sélecteur et phase sont détectés.
- 81 vecteurs entiers du carré [-4,4]², pour F(x,y)=(n x-y,n y+x), n=x²+y², équivariante sous les quatre rotations de multiples de 90 degrés. Les 21 orbites donnent 21 évaluations représentatives et 60 réutilisations, avec reconstruction exacte. L'équivariance est vérifiée pour les quatre rotations de chaque vecteur.
- Cas de collision volontaire d'une clé de hachage, changement de dépendance transitive et validation d'une proposition avec stock courant et identifiant de transaction.

Toutes les assertions ont réussi lors de l'exécution de qualification. Les évaluations directes supplémentaires servant d'oracle dans le test ne sont pas incluses dans le nombre de résolutions représentatives annoncé. Les taux décrivent le modèle de test, non un gain CPU. La borne approchée est démontrée mais ne fait pas l'objet d'une campagne spécifique dans ce script.

## 8. Applications et responsabilités

- HYDROS : réutiliser les coefficients, résultats de sous-problèmes et solutions dont le contexte physique et numérique est certifié. Une géométrie inchangée n'implique pas que le second membre d'un solveur soit inchangé ; distinguer factorisation d'opérateur et solution.
- MORPHOS : mémoriser les constructions géométriques déterministes avec paramètres, topologie, version et orientation.
- ZETA : réutiliser des calculs perceptifs ou décisionnels déterministes uniquement si mémoire, contexte et tirages pertinents restent équivalents.
- COUPLING : garantir la cohérence des instantanés, versions, invalidations et transactions interframework, sans dupliquer les caches physiques ou géométriques.
- ARKHÉ Origins : exploiter les capacités génériques déjà disponibles ou qualifiées ; distinguer caches de rendu et états de simulation.

La mémoire d'un registre est finie. Une politique d'éviction affecte la performance, pas la validité mathématique des entrées conservées. Les coûts de clé, recherche, validation, reconstruction, stockage et invalidation doivent être mesurés. Une clé aussi chère que la résolution peut annuler le bénéfice. ECONOMIA traitera le bilan de ces coûts. Aucune modification ni qualification native des frameworks n'est effectuée ici.

## 9. Formulation et statut

> Une résolution demeure réutilisable tant que les propriétés qui déterminent son résultat restent équivalentes. Le temps écoulé n'impose pas de recalcul ; le changement causal des dépendances peut l'imposer. La mémoire conserve un résultat, non une autorisation de répéter ses effets.

**Statut :** démontré sous hypothèses. Application des principes établis de factorisation, mémoïsation déterministe, dépendances de calcul, équivariance et estimations lipschitziennes. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; performances et intégration à qualifier.

[Registre](README.md) · Prochain développement : XXX — CUSTODIA.

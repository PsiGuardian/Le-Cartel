# DENSITAS II — GRADIENTIA

Extension d'observation du laboratoire DENSITAS (UNIVERSALITAS III). Aucune modification du noyau AUTONOMIA, de DENSITAS ni des tests historiques. Patch additif. BASE-GRADIENTIA.sha256 décrit les sources de départ ; les dépendances historiques nécessaires à l'exécution sont incluses. Le HTML autonome intègre les modules. Aucun dépôt distant modifié.

## Gradients et interfaces

Sur la grille fixe du domaine initial, de pas h=side/n, mesure de cellule v=h^d, les champs sont le stock localisé E_i et la longueur historique cumulée L_i. Pour chaque paire de cellules adjacentes dans la direction positive k, le gradient sur la face est (E_j-E_i)/(v*h), et de même pour L. Le signe est orienté selon l'axe croissant. Le rendu par cellule utilise la racine de la somme des carrés des différences de ses faces incidentes : indicateur de contraste local, pas norme d'un gradient continu reconstruit. Pas d'hypothèse sur les valeurs à l'extérieur de la grille, donc pas de dérivée aux faces externes. Unités normalisées. Les réserves non localisées ne sont pas déposées dans la grille ; le bilan spatial est repris de DENSITAS.

Les noyaux sont les composantes connexes par faces des cellules dont le stock est >= niveau * maximum global (maximum strictement positif). Niveau relatif réglable, 25% par défaut. Cela ne constitue pas un détecteur de maxima locaux ni une identification d'entités autonomes. La mesure d'interface additionne h^(d-1) sur chaque face interne séparant les deux classes. Les faces sont des candidats de grille, non des membranes. Le générateur boundaryFaces fournit les enregistrements (inside,outside,axis,sign) orientés du stock fort vers le stock faible, sans doublons. Index linéaire x+n*y+n²*z. L'export JSON est une observation versionnée pour MEMBRANA, pas une rétroaction. Les cellules de bord ne sont pas complétées par des faces externes inventées.

## Temps, cavités, stabilité

Les vides enclavés proviennent du même flood-fill de DENSITAS. Une cellule vide et enclavée est suivie sur des observations de générations consécutives, même état/lignée, résolution, seuil et signature de paramètres. Un saut, une nouvelle origine ou un changement de configuration réinitialise la persistance ; une seconde mesure de la même génération ne l'incrémente pas. Une cellule persistante n'est pas l'identité d'une cavité entière. Le voisinage des vides est l'union des cellules traversées adjacentes aux vides ; leur stock est additionné une seule fois. L'historique conserve les 512 dernières observations de la séquence, exportables. Le diagnostic de plateau compare les variations L1 absolues de stock par cellule et longueur cumulée par cellule, et l'égalité des nombres de faces d'interface et de cellules enclavées, sur cinq mesures consécutives (tolérance 1e-4). Ce critère descriptif, volontairement strict, ne démontre ni équilibre physique ni invariance de toutes les cartes. Les variations historiques ne doivent pas être confondues avec une transition de phase.

## Parcimonie

Les anciennes traces restent traitées par le cache DENSITAS. GRADIENTIA compare les valeurs de cellule à l'observation précédente et ne recalcule une différence sur une face que si au moins une des deux cellules a changé. Les balayages de valeurs, la norme des contrastes, la segmentation des noyaux et le comptage des interfaces restent globaux à la grille. Le stock est encore déposé depuis les états vivants. Les tampons des faces sont réutilisés en interne ; les cartes retournées sont nouvelles. Pas de garantie de complexité strictement locale de l'observateur. L'observation est désactivée par défaut, pas de boucle scientifique supplémentaire dans le module. La comparaison de confinement est un banc séparé piloté par l'interface, avec annulation entre pas. Le budget du moteur reste applicable. Aucune limite de temps ajoutée à la simulation principale.

## Expériences

node tests/benchmark-gradientia.cjs experience-gradients.csv

8 simulations (transmission aux bras 10,30,60,90%, confinées et libres), cube côté 8, huit origines égales, défauts AUTONOMIA sauf confinement et transmission, résolution 24³. 80 observations g1–g10. Comparaison sur la même grille initiale, même en mode libre ; le stock hors domaine est compté séparément. 39744 faces internes de grille en 3D à cette résolution. À g10, 30% : occupation centrale 98,148% dans les deux modes, 52 cellules enclavées, aucune persistante cinq générations. À 60% : 1462/1464 cellules enclavées (confiné/libre), 4 persistantes, âge maximal 6. Le stock voisin des vides est respectivement 8,774% et 7,608% du stock initial. À 90%, la suppression du confinement réduit le stock central de 9,913% à 5,524% du stock initial. Aucun plateau final observé. Plus grand saut d'occupation centrale à 30% : g6→g7, +26,62 points ; ce n'est pas un seuil critique universel. Le CSV contient les mesures brutes. Pas de comparaison à une autre résolution dans cette campagne, pas de preuve d'étanchéité, ni de loi physique nouvelle.

## Qualification

node --test tests/codex-*.cjs : 60 tests historiques + 7 nouveaux. Champs constants et linéaires, absence de rebouclage des indices, recalcul local comparé à reconstruction, regroupement des noyaux, persistance et stock des voisins sans doublon, plateau et invalidations, observation non mutante en mode confiné et libre, contrat de faces orientées. Chromium headless : HTML autonome chargé en mémoire, g8, observation répétée (zéro face recalculée), coupe et mode, comparaison g3 des deux confinements ; aucune erreur JS. Pas de qualification GPU, accès file:// réel ni expérience de plusieurs heures.

| ID | État |
|---|---|
| GRD-01/02 | Gradients discrets qualifiés |
| GRD-03/04 | Noyaux et interfaces par seuil relatif, qualifiés sur grille |
| GRD-05 | Historique temporel et export |
| GRD-06 | Variations descriptives, seuils critiques ouverts |
| GRD-07 | Comparaison contrôlée confiné/libre |
| GRD-08/09 | Persistance cellulaire et stock voisin qualifiés |
| GRD-10 | Interface candidate seulement ; dynamique de frontière ouverte |
| GRD-11 | Critère descriptif ; aucun plateau final établi |
| GRD-12 | Contrat d'export des faces candidates ; intégration MEMBRANA ouverte |

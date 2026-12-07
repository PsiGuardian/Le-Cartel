# CODEX XXII — MULTIPLICATIO

## Mutualisation exacte des transmissions équivalentes

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [XII — TRANSMISSIO](IX-XIV.md), [XV — ORBITA](XV-ORBITA.md), [XV.1 — VECTORIALIS](XV.1-ORBITA-VECTORIALIS.md), [XX — RECONSTRUCTIO](XX-RECONSTRUCTIO.md), [XXI — AGGREGATIO](XXI-AGGREGATIO.md).

## 1. Hypothèses et théorème

Soit un graphe fini d'éléments $I$ et d'interactions $E$. Dans un premier temps, les arêtes sont dirigées, éventuellement parallèles, avec origine $o(e)$ et destination $t(e)$. Un groupe fini $G$ agit sur les éléments et les arêtes en préservant les incidences : $o(ge)=g o(e)$ et $t(ge)=g t(e)$.

Soit $X$ l'état complet, $T_g$ l'action sur cet état, et $f_e(X)$ la quantité transmise pendant un intervalle par l'interaction $e$. Les données pertinentes (géométrie, matériaux, contacts, paramètres, durée, sources et conditions aux limites) sont comprises dans $X$ ou sont compatibles avec l'action. Supposons que la loi d'interaction soit déterministe et équivariante :

$$
f_{ge}(T_gX)=\rho(g)f_e(X),
$$

où $\rho$ est une représentation linéaire sur l'espace des flux exprimés dans un repère commun. Pour un flux scalaire invariant, $\rho(g)=1$.

**Théorème.** Si $T_gX=X$ pour tout $g\in G$, une seule valeur représentative par orbite d'interactions suffit à reconstruire toutes les transmissions :

$$
\boxed{f_e(X)=\rho(g_e)q_{\mathcal O},\qquad
q_{\mathcal O}=f_{e_{\mathcal O}}(X),\quad e=g_e e_{\mathcal O}.}
$$

**Preuve.** Appliquer l'équivariance à l'état invariant. Si $h$ fixe $e_{\mathcal O}$, la même égalité impose $\rho(h)q_{\mathcal O}=q_{\mathcal O}$. Deux transformations conduisant à la même arête diffèrent par un élément de ce stabilisateur, donc la reconstruction est indépendante du choix de $g_e$.

La formule réduit les évaluations de la loi par arête lorsque les entrées représentatives sont directement accessibles. Elle ne dispense pas de résoudre les contraintes communes qui déterminent les valeurs des flux. Elle étend ORBITA VECTORIALIS aux interactions, et non seulement aux éléments.

![Une transmission représentative pour six interactions](../illustrations/codex-xxii-multiplicatio.svg)

## 2. Multiplicité exacte et incidence

Soit $M_{\mathcal O}=|\mathcal O|$. Par le théorème orbite-stabilisateur,

$$
M_{\mathcal O}=\frac{|G|}{|\operatorname{Stab}_G(e_{\mathcal O})|}.
$$

En effet, deux éléments du groupe donnent la même arête si et seulement s'ils appartiennent à la même classe à gauche du stabilisateur. Il faut compter les interactions effectivement distinctes, non toutes les transformations du groupe.

Pour une orbite dirigée reliant les classes de sommets $\mathcal C_\alpha$ et $\mathcal C_\beta$, notons leurs tailles $m_\alpha,m_\beta$. Chaque sommet de la classe d'origine possède exactement $M_{\mathcal O}/m_\alpha$ arêtes sortantes de cette orbite ; chaque sommet de destination en possède exactement $M_{\mathcal O}/m_\beta$ entrantes.

**Preuve.** La transitivité sur chaque classe et la préservation des incidences bijectent les ensembles d'arêtes incidentes correspondants. Le nombre d'incidences est donc constant ; leur somme sur la classe est $M_{\mathcal O}$.

Pour un flux scalaire signé $q_{\mathcal O}$, la contribution à un élément de la classe d'origine est $-M_{\mathcal O}q_{\mathcal O}/m_\alpha$, et à un élément de destination $+M_{\mathcal O}q_{\mathcal O}/m_\beta$. Si les classes coïncident, additionner les deux contributions. Pour les stocks totaux de classes distinctes, la contribution est respectivement $-M_{\mathcal O}q_{\mathcal O}$ et $+M_{\mathcal O}q_{\mathcal O}$. La somme des deux est exactement nulle.

Pour une contribution scalaire additive, invariante sous le groupe (par exemple une dissipation par interaction correctement définie),

$$
\boxed{D_{\rm total}=\sum_{\mathcal O}M_{\mathcal O}D_{e_{\mathcal O}}.}
$$

La multiplicité d'une interaction n'est pas nécessairement celle de ses sommets ni le produit de leurs tailles.

## 3. Reconstruction des efforts orientés

Pour une quantité vectorielle, le bilan correct est

$$
\sum_{e\in\mathcal O} f_e=C_{\mathcal O}q_{\mathcal O},
\qquad C_{\mathcal O}=\sum_{e\in\mathcal O}\rho(g_e).
$$

Le coefficient agit sur l'espace fixé par le stabilisateur de l'arête représentative. Il peut être préagrégé tant que les transformations restent valides. Une somme d'orientations opposées peut être nulle alors que chaque transmission est non nulle.

Plus généralement, soit $B$ l'incidence (par blocs pour des vecteurs), $R_E$ la reconstruction des flux représentatifs et $J_V$ l'extraction des états invariants des sommets. La contribution élémentaire est $BR_Eq$ et la contribution réduite est

$$
\boxed{\Delta y=J_VBR_Eq.}
$$

Pour les quantités extensives, chaque colonne d'incidence débite et crédite la même quantité ; ainsi le bilan global demeure conservatif. Lorsque les actions sur les flux et les sommets sont compatibles avec l'incidence, $BR_Eq$ est invariant. La reconstruction des incréments réduits redonne exactement les incréments complets. Pour des bilans de groupes plutôt que des états représentatifs, appliquer l'agrégation de XXI à $BR_Eq$.

Il faut distinguer force, impulsion, quantité de mouvement et énergie : une force n'est pas une transmission énergétique sans travail associé. Les efforts réciproques conservant la quantité de mouvement ne garantissent pas seuls le bilan énergétique ou le moment cinétique.

## 4. Orientation des arêtes non dirigées

Si une interaction est une paire non orientée, choisir une orientation de stockage pour chaque paire. Une transformation peut inverser cette orientation. Pour un flux net antisymétrique, noter $\sigma(g,e)=+1$ si l'orientation est préservée et $-1$ sinon. La loi devient

$$
f_{ge}(T_gX)=\sigma(g,e)\rho(g)f_e(X).
$$

Les signes se composent suivant $\sigma(gh,e)=\sigma(g,he)\sigma(h,e)$. Pour un stabilisateur de paire qui échange ses extrémités, le représentant doit satisfaire $q=\sigma(h,e)\rho(h)q$. En particulier, un flux scalaire net invariant sous un échange des extrémités doit être nul : $q=-q$.

Cela ne signifie pas que les échanges bruts dans les deux sens sont nuls. Ils peuvent être positifs et égaux. Une autre représentation consiste à conserver deux arêtes dirigées distinctes ; le bilan doit alors éviter le double comptage. Le choix dépend de la sémantique de la loi.

Pour une impulsion vectorielle, le changement de signe dû à l'inversion de la paire se combine avec la transformation spatiale ; il ne faut pas traiter un vecteur axial comme un vecteur polaire sous réflexion.

## 5. Énergie, travail et moments

Si $\rho(g)$ est orthogonale, deux vecteurs orientés conjointement vérifient

$$
\langle \rho(g)F,\rho(g)v\rangle=\langle F,v\rangle.
$$

Ainsi le travail élémentaire $\int F(t)\cdot v(t)\,dt$ est invariant sous une isométrie spatiale fixe lorsque les trajectoires et les efforts sont transformés conjointement, et les durées sont identiques. Le travail total sur une orbite est alors sa multiplicité fois le travail représentatif.

Pour deux masses recevant les impulsions opposées $-J$ et $J$ lors d'une interaction isolée, sans variation de masse, l'incrément exact d'énergie cinétique est

$$
\Delta E_c=J\cdot(\bar v_B-\bar v_A),
\qquad \bar v_i=(v_i^-+v_i^+)/2.
$$

Cela découle de $\Delta(\frac12m_i\|v_i\|^2)=m_i(v_i^+-v_i^-)\cdot\bar v_i$. En présence d'impulsions simultanées, le bilan cinétique global s'obtient avec les vitesses moyennes avant/après l'ensemble des impulsions et les contributions de toutes celles-ci. Des travaux évalués avec des vitesses initiales figées ne satisfont pas automatiquement cette identité. Les énergies stockées, dissipées ou échangées doivent être traitées selon le modèle physique.

Le moment d'une impulsion $J$ à la position $r$ relativement à une origine $o$ est $(r-o)\times J$ en 3D, ou son déterminant en 2D. Les moments doivent être sommés avec les positions et transformations de chaque interaction (XX). Une paire d'impulsions égales et opposées peut former un couple ; la conservation de la quantité de mouvement ne suffit pas à garantir celle du moment cinétique.

## 6. Contraintes communes et disponibilité

La mutualisation d'une loi locale ne garantit pas la faisabilité simultanée de ses contributions. Exemple : un stock $E\ge0$ alimente $m$ destinataires équivalents, avec une demande non négative $q$ par destinataire pendant le même intervalle et sans autre débit ni crédit disponible.

Si les transmissions doivent être égales, la quantité maximale admissible par destinataire sous ces seules contraintes est

$$
\boxed{q_*=\min(q,E/m),\qquad m\ge1.}
$$

La nécessité provient de $mq_*\le E$ et $q_*\le q$. Le minimum satisfait les deux contraintes et conserve l'égalité entre destinataires. Le stock final est $E-mq_*\ge0$ ; la somme des crédits est exactement le débit.

Exemple : $E=12$, $m=6$, $q=3$. Six calculs indépendants acceptant 3 unités chacun videraient 18 unités d'un stock de 12. Le budget simultané limite chaque transmission à 2. Il ne faut pas considérer cette règle comme un modèle universel d'allocation : plusieurs familles de demandes, priorités ou contraintes physiques nécessitent une résolution commune qualifiée. Si un arbitrage séquentiel distingue des interactions auparavant équivalentes, il peut briser leur symétrie (XVI).

## 7. Exemple : deux anneaux et quatre contacts orientés

Deux anneaux de quatre sommets, avec rotations de 90 degrés. Chaque sommet du premier anneau envoie vers le sommet de même indice du second et vers son voisin suivant. Ces huit arêtes dirigées forment deux orbites de quatre. Avec des stocks uniformes $8a$ et $8b$, prenons des flux nets signés $q_0=a-b$ et $q_1=2(a-b)$.

Les états individuels après échange sont

$$
8a'=8a-q_0-q_1,\qquad
8b'=8b+q_0+q_1,
$$

où $a',b'$ désignent les nouvelles valeurs normalisées par 8. La transmission nette totale d'un anneau à l'autre est $4(q_0+q_1)$ ; le stock total vaut $32(a+b)$. Deux évaluations de flux suffisent au lieu de huit : réduction idéale du nombre d'évaluations de 75 %, pas un gain CPU mesuré.

Dans un deuxième exemple, quatre contacts relient deux anneaux de rayons 1 et 2 aux points de même angle. Une impulsion représentative $J=(j_r,j_t)$ est appliquée au point extérieur, son opposée au point intérieur. Les quatre impulsions reconstruites sont les rotations de $J$ de 0, 90, 180 et 270 degrés. Leur somme sur chaque anneau est nulle ; le moment total des paires relativement au centre est $4j_t$ (unités cohérentes).

Pour des vitesses représentatives $v_A,v_B$ transformées de la même façon, la contraction totale vaut $4J\cdot(v_B-v_A)$. Elle correspond à l'incrément cinétique lorsque ces vitesses sont les vitesses moyennes appropriées. Le modèle illustratif ne suppose pas que ces impulsions soient celles d'un système isolé sans couple extérieur ou stockage angulaire supplémentaire.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxii-multiplicatio.cjs) utilise des entiers arbitraires (BigInt). L'exécution de qualification a vérifié :

- 256 configurations scalaires des deux anneaux : égalité des contributions complètes et réduites, conservation et non-négativité des stocks, multiplicité exacte ;
- 625 configurations de quatre composantes entières : annulation vectorielle, réciprocité, invariance de la contraction impulsion-vitesse et somme des moments ;
- quatre inversions d'orientation par réflexion et la contrainte scalaire du stabilisateur ;
- 325 budgets partagés de six transmissions, en rationnels de dénominateur commun 6 : non-négativité et conservation.

Toutes les assertions ont réussi. Les tests illustrent les preuves et ne constituent pas une qualification du moteur HYDROS ou du modèle ELECTRA.

## 9. Applications et limites

- HYDROS : mutualiser les lois de contact, flux thermiques ou échanges de matière sous équivalence certifiée ; conserver les impulsions, travaux, moments et contraintes simultanées.
- MORPHOS : identifier les orbites d'interactions à partir des incidences et transformations géométriques, sans reproduire les lois physiques.
- COUPLING : ordonnancer les transactions conservatrices et invalider les coefficients lors d'un changement d'interface ou d'état.
- ZETA : partager une résolution d'interaction seulement lorsque toutes les entrées et dépendances pertinentes sont équivalentes.

Le calcul des orbites, les reconstructions, les contraintes globales et l'écriture des résultats ont un coût. Les interactions ne sont mutualisables que si leur loi, leur contexte et leurs conditions sont réellement équivalents ; une égalité momentanée des stocks ou des distances ne suffit pas. Les flux non résolus peuvent nécessiter des informations supplémentaires (XXI). Une approximation des interactions doit recevoir un certificat d'erreur (VIII, XIX).

## 10. Formulation et statut

> La multiplicité des interactions n'impose pas la multiplicité de leurs résolutions. Les transmissions équivalentes peuvent être calculées par représentants, à condition de conserver leurs incidences, leurs multiplicités, leurs orientations et les contraintes communes qui les rendent admissibles.

**Statut :** démontré sous hypothèses. Application des résultats établis sur les actions de groupes, les orbites, les opérateurs équivariants, l'incidence et les bilans conservatifs. Exemples vérifiés exactement ; aucune revendication de nouveauté mathématique, aucune mesure de performance ni intégration qualifiée dans les frameworks.

[Registre](README.md) · Prochain développement : XXIII — POSITIVITAS.

# CODEX GEOMETRIA — Clôture du Livre III

**Angle · Énergie · Symétrie · Perte · Temps**

**Périmètre :** XXX développements XV–XLIV et extension XV.1, clôture documentaire du 7 décembre 2026.

Le Livre III transforme le principe de [PARSIMONIA GEOMETRICA](../CODEX-VIII-PARSIMONIA-GEOMETRICA.md) en un ensemble de contrats mathématiques complémentaires. Il ne propose pas de nouvelle loi physique universelle. Les cinq maîtres mots constituent une classification des mécanismes étudiés.

## 1. Bilan

| Grandeur | Résultat |
|---|---:|
| Théorèmes du Livre III démontrés sous hypothèses | 30/30 |
| Extension vectorielle XV.1 | 1 |
| Dossiers de démonstration | 31 |
| Scripts d'exemples rejoués depuis le dépôt | 31/31 |
| Assertions exécutées et réussies | 3 564 292 |
| Illustrations SVG présentes | 31 |
| Fichiers référencés par empreintes Git | 93 |
| Propositions restantes dans le Livre III | 0 |

Les assertions ne sont pas 3 564 292 théorèmes indépendants : elles testent des configurations finies, souvent avec plusieurs contrôles par configuration. La campagne utilise l'arithmétique exacte BigInt pour l'essentiel et des essais flottants pour SPECTRUM. Les scripts publiés ont été rejoués dans un environnement JavaScript avec un adaptateur local des opérations d'assertion utilisées. La commande Node.js native ci-dessous est fournie pour reproduction ; son exécution intégrale sur un clone local n'est pas attestée ici. Le contrôle documentaire porte sur la présence des dossiers et des éléments de preuve et d'hypothèses, non sur une revue indépendante ligne à ligne ni une preuve assistée. Les SVG ont été contrôlés pour leur présence et leurs balises, non pour leur rendu visuel exhaustif.

## 2. Les cinq familles

| Famille | Références | Garantie recherchée |
|---|---|---|
| Symétrie et équivalence | XV–XX | Réduire exactement les représentations par orbites, stabilisateurs et transformations ; reconstruire les observables. |
| Énergie et transmission | XXI–XXVI | Préserver les bilans, la disponibilité des stocks, l'admissibilité et les redistributions. |
| Temps et causalité | XXVII–XXXII | Limiter les recalculs aux dépendances pertinentes, réutiliser les résultats et borner les erreurs temporelles. |
| Pression et résolution numérique | XXXIII–XXXVIII | Projeter, corriger, séparer, résoudre et certifier les opérateurs compatibles. |
| Géométrie, échelles et coût | XXXIX–XLIV | Approcher, transporter, raffiner, fusionner et mesurer la rentabilité. |

### Registre de qualification

| Référence | Démonstration | Test | Assertions exécutées |
|---|---|---|---:|
| XV | [ORBITA](XV-ORBITA.md) | [script](../tests/codex-xv-orbita.cjs) | 865 |
| XV.1 | [ORBITA VECTORIALIS](XV.1-ORBITA-VECTORIALIS.md) | [script](../tests/codex-xv.1-vectorialis.cjs) | 600 |
| XVI | [STABILITAS](XVI-STABILITAS.md) | [script](../tests/codex-xvi-stabilitas.cjs) | 167 |
| XVII | [COMPOSITIO](XVII-COMPOSITIO.md) | [script](../tests/codex-xvii-compositio.cjs) | 401 |
| XVIII | [PROJECTIO](XVIII-PROJECTIO.md) | [script](../tests/codex-xviii-projectio.cjs) | 417 |
| XIX | [DISSYMMETRIA](XIX-DISSYMMETRIA.md) | [script](../tests/codex-xix-dissymmetria.cjs) | 1568 |
| XX | [RECONSTRUCTIO](XX-RECONSTRUCTIO.md) | [script](../tests/codex-xx-reconstructio.cjs) | 3157 |
| XXI | [AGGREGATIO](XXI-AGGREGATIO.md) | [script](../tests/codex-xxi-aggregatio.cjs) | 2626 |
| XXII | [MULTIPLICATIO](XXII-MULTIPLICATIO.md) | [script](../tests/codex-xxii-multiplicatio.cjs) | 4179 |
| XXIII | [POSITIVITAS](XXIII-POSITIVITAS.md) | [script](../tests/codex-xxiii-positivitas.cjs) | 46914 |
| XXIV | [AEQUILIBRIUM](XXIV-AEQUILIBRIUM.md) | [script](../tests/codex-xxiv-aequilibrium.cjs) | 114804 |
| XXV | [LIMITATIO](XXV-LIMITATIO.md) | [script](../tests/codex-xxv-limitatio.cjs) | 958799 |
| XXVI | [REDISTRIBUTIO](XXVI-REDISTRIBUTIO.md) | [script](../tests/codex-xxvi-redistributio.cjs) | 107694 |
| XXVII | [CAUSALITAS](XXVII-CAUSALITAS.md) | [script](../tests/codex-xxvii-causalitas.cjs) | 163844 |
| XXVIII | [CONCURRENTIA](XXVIII-CONCURRENTIA.md) | [script](../tests/codex-xxviii-concurrentia.cjs) | 10411 |
| XXIX | [MEMORIA](XXIX-MEMORIA.md) | [script](../tests/codex-xxix-memoria.cjs) | 271265 |
| XXX | [CUSTODIA](XXX-CUSTODIA.md) | [script](../tests/codex-xxx-custodia.cjs) | 18213 |
| XXXI | [INFLUENTIA](XXXI-INFLUENTIA.md) | [script](../tests/codex-xxxi-influentia.cjs) | 11481 |
| XXXII | [PRAEVISIO](XXXII-PRAEVISIO.md) | [script](../tests/codex-xxxii-praevisio.cjs) | 41351 |
| XXXIII | [ORTHOGONALITAS](XXXIII-ORTHOGONALITAS.md) | [script](../tests/codex-xxxiii-orthogonalitas.cjs) | 64128 |
| XXXIV | [CORRECTIO](XXXIV-CORRECTIO.md) | [script](../tests/codex-xxxiv-correctio.cjs) | 25518 |
| XXXV | [SPECTRUM](XXXV-SPECTRUM.md) | [script](../tests/codex-xxxv-spectrum.cjs) | 97251 |
| XXXVI | [SEPARATIO](XXXVI-SEPARATIO.md) | [script](../tests/codex-xxxvi-separatio.cjs) | 6055 |
| XXXVII | [CONVERGENTIA](XXXVII-CONVERGENTIA.md) | [script](../tests/codex-xxxvii-convergentia.cjs) | 14977 |
| XXXVIII | [CERTIFICATIO](XXXVIII-CERTIFICATIO.md) | [script](../tests/codex-xxxviii-certificatio.cjs) | 11459 |
| XXXIX | [VARIATIO](XXXIX-VARIATIO.md) | [script](../tests/codex-xxxix-variatio.cjs) | 87691 |
| XL | [INTERPOLATIO](XL-INTERPOLATIO.md) | [script](../tests/codex-xl-interpolatio.cjs) | 47794 |
| XLI | [COVARIANTIA](XLI-COVARIANTIA.md) | [script](../tests/codex-xli-covariantia.cjs) | 189123 |
| XLII | [REFINATIO](XLII-REFINATIO.md) | [script](../tests/codex-xlii-refinatio.cjs) | 384715 |
| XLIII | [DISPERSIO](XLIII-DISPERSIO.md) | [script](../tests/codex-xliii-dispersio.cjs) | 352838 |
| XLIV | [ECONOMIA](XLIV-ECONOMIA.md) | [script](../tests/codex-xliv-economia.cjs) | 523987 |

Les deux premiers dossiers, ORBITA et ORBITA VECTORIALIS, ont reçu leurs scripts reproductibles pendant la clôture. Les 31 fichiers de démonstration, 31 scripts et 31 illustrations sont identifiés dans le [manifeste](LIVRE-III-MANIFESTE.json) par leurs empreintes de blobs Git SHA-1 ; ce manifeste fixe la version de référence de la campagne, et non une garantie cryptographique d'authenticité.

## 3. Contrat de synthèse — PARSIMONIA

Pour chaque organisation, fixer une référence numérique, les grandeurs observables, les tolérances, les invariants et le contexte d'interaction. Choisir une représentation et une règle d'évolution seulement si leurs conditions sont établies.

1. Reconnaître les équivalences exactes (ORBITA à RECONSTRUCTIO) et vérifier que les lois et les entrées les préservent.
2. Préserver les stocks, les échanges d'interface et les contraintes couplées (AGGREGATIO à REDISTRIBUTIO).
3. Déterminer les dépendances causales, les réutilisations et les échéances (CAUSALITAS à PRAEVISIO).
4. Pour la pression, appliquer les réductions seulement sous les hypothèses du véritable opérateur ; mesurer son résidu et certifier l'erreur (ORTHOGONALITAS à CERTIFICATIO).
5. Adapter la représentation spatiale et ses détails (VARIATIO à DISPERSIO), avec un budget d'erreur contrôlé dans le temps.
6. Comparer les coûts complets à précision et service équivalents (ECONOMIA). Une optimisation valide mais déficitaire n'est pas une optimisation matérielle qualifiée.

En notant e_n le vecteur d'erreurs local, une condition suffisante de CUSTODIA est e_0≤b_0 et A_n b_n+rho_n≤b_{n+1}≤epsilon_{n+1}, avec A_n≥0 et des défauts certifiés. Les autres invariants ne découlent pas automatiquement de cette enveloppe. Si les contrats sont satisfaits à chaque étape, une récurrence garantit leur validité sur l'horizon considéré, à condition d'inclure explicitement les changements de représentation dans les défauts et les bilans.

Par ECONOMIA, une stratégie admissible ne produit un gain net que lorsque C_0−C_1>0, dans la ressource déclarée. Cette règle de décision est une synthèse conditionnelle des résultats précédents, non un 31e théorème numéroté ni la démonstration qu'un algorithme universel optimal existe.

L'ordre des vérifications est impératif : admissibilité, précision, coût. Un gain informatique ne peut compenser une violation physique. Un certificat devenu invalide impose une nouvelle qualification ou une résolution compatible, sans attendre l'amortissement.

## 4. Responsabilités et intégration future

| Autorité | Responsabilité | Première qualification attendue |
|---|---|---|
| HYDROS | Physique, opérateurs, bilans, solveurs, reconstructions et certificats d'erreur | Pression sur domaines périodiques et non périodiques, résidus vrais, conservation et stabilité. |
| MORPHOS | Géométrie, topologie, repères, partitions, correspondances et qualité des cellules | Invariance des supports, intersections et mesures géométriques. |
| ZETA | États et règles cognitives, réutilisations et approximations propres à ses modèles | Équivalence des entrées, observables et événements, sans écriture directe des états physiques. |
| COUPLING | Contrats, dépendances, horloges, transactions, invalidations | Déterminisme causal, cohérence des versions et absence de boucle cachée. |
| ARKHÉ Origins | Client, gameplay, rendu, interaction et mesure applicative | Intégration sélective épinglée, qualification sur scénarios du jeu et matériel cible. |

Priorité proposée : (1) audit des capacités natives existantes ; (2) pression et résidus, avec référence dense ; (3) réduction géométrique et regroupements conservatifs ; (4) ordonnancement et réutilisation différentielle ; (5) composition et mesure end-to-end. Les chantiers doivent être rattachés aux identifiants déjà présents dans les registres de développement, sans créer de doublons. Les développements génériques se font dans les dépôts compétents, pas dans les vendors.

### Conditions de passage à la production

- Définir les cas de référence et tolérances dans des unités explicites.
- Vérifier les hypothèses sur les opérateurs et données réellement utilisés.
- Qualifier les cas exacts, approchés, ruptures d'équivalence, conservation, admissibilité et arrondis.
- Mesurer à même horizon simulé le coût complet, incluant la détection, les certificats, les reconstructions, les invalidations et la restitution.
- Publier versions, commits, données de test, configurations, métriques et résultats ; séparer tests mathématiques, tests natifs, intégration et benchmarks.
- N'intégrer que les capacités qualifiées ; retirer les mécanismes remplacés après non-régression.

## 5. Limites et statut

Le Livre III est clôturé dans son périmètre documentaire : les trente propositions du registre ont reçu des démonstrations sous hypothèses, des illustrations et des exemples reproductibles, plus l'extension XV.1. Les résultats s'appuient sur des mathématiques établies. La campagne finie ne remplace ni les preuves ni une validation scientifique indépendante.

Les références I–VII du CODEX restent historiques et leur formalisation individuelle doit être consolidée. VIII et IX–XIV existent séparément. Le statut 30/30 ne doit pas être interprété comme une certification complète de I–XLIV.

Aucune modification de HYDROS, MORPHOS, ZETA, COUPLING ou ARKHÉ Origins n'est effectuée par cette clôture. Aucun gain CPU, GPU, mémoire ou réseau réel n'est attesté. La robustesse numérique, les solveurs natifs, les modèles de fermeture, les benchmarks sur les modèles du jeu et l'intégration restent des travaux distincts.

## 6. Reproduction

Depuis la racine du dépôt, sur un checkout correspondant au manifeste, avec Node.js :

```bash
node tests/run-codex-livre-iii.cjs
```

Le [lanceur](../tests/run-codex-livre-iii.cjs) vérifie les 93 empreintes avant d'exécuter chaque script dans un processus Node.js séparé. Il signale les divergences et échoue si un script échoue. Le compteur historique d'assertions figure dans le manifeste ; le lanceur rapporte le nombre de scripts réussis et ne recompte pas les assertions internes. Toute modification d'un fichier référencé nécessite une nouvelle qualification et une nouvelle version du manifeste.

## 7. Conclusion

> Réduire ce qui est équivalent. Approcher ce qui est borné. Préserver ce qui est conservé. Réévaluer ce dont la validité cesse. Ne retenir l'économie que lorsqu'elle est démontrée à précision admissible identique.

**Livre III : clôturé sous hypothèses — 30/30, extension XV.1 comprise comme dossier supplémentaire.**

[Registre](README.md) · [ECONOMIA](XLIV-ECONOMIA.md) · [Manifeste](LIVRE-III-MANIFESTE.json) · [Retour au dépôt](../README.md)

# ORIGO V.5.2 · MINIMUM

Laboratoire morphogénétique expérimental, prolongement d'ANGULUS et de PARSIMONIA. Ouvrir `index.html` avec les scripts voisins ou utiliser le HTML autonome fourni séparément. Aucun serveur ni dépendance externe requis. L'état peut être exporté en JSON classique ou compact (V.5.2). Aucun plafond fixe de générations ; un budget de ressources peut interrompre la propagation sans perte d'état. La physique des rencontres reste non implémentée.

- `origo-engine.js` : noyau et représentations scientifiques ; cache exact borné, profil, audit, codecs.
- `origo-observe.js` : analyses géométriques, rencontres et voxels hérités.
- `origo-render.js` : projection WebGL2 expérimentale héritée.
- `origo-lab.js` : observation, comparaison, cartographie et mesures.
- `index.html` : interface, caméra Canvas et ordonnancement explicite.
- `MINIMUM.md` : contrats, registre, qualification, limites et résultats de benchmark.
- `PARSIMONIA.md` : documentation historique de la base V.5.1.
- `reference/`, `reference-v51/` : oracles de test uniquement.

Tests (Node 22.16.0) :
```
node test-engine.cjs
node test-angulus.cjs
node test-parsimonia.cjs
node test-render.cjs
node test-minimum.cjs
node --expose-gc benchmark-minimum.cjs
node experiments.cjs
```

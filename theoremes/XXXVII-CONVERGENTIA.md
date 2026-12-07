# CODEX XXXVII — CONVERGENTIA

## Convergence certifiée et conditionnement des résolutions numériques

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [IX — INVARIANTIA et XIII — PRESSURA](IX-XIV.md), [XXX — CUSTODIA](XXX-CUSTODIA.md), [XXXIII — ORTHOGONALITAS](XXXIII-ORTHOGONALITAS.md), [XXXIV — CORRECTIO](XXXIV-CORRECTIO.md), [XXXV — SPECTRUM](XXXV-SPECTRUM.md), [XXXVI — SEPARATIO](XXXVI-SEPARATIO.md).

## 1. Hypothèses et algorithme

Soit A une matrice réelle symétrique définie positive de dimension N, et Ap=b. On note p_* la solution exacte, e_k=p_*-p_k l'erreur, r_k=b-Ap_k le résidu et ||e||_A²=e^T A e. Le gradient conjugué (CG) en arithmétique exacte utilise :

$$
d_0=r_0,\quad
\alpha_k=\frac{r_k^Tr_k}{d_k^TAd_k},\quad
p_{k+1}=p_k+\alpha_k d_k,\quad
r_{k+1}=r_k-\alpha_k Ad_k,
$$
$$
\beta_k=\frac{r_{k+1}^Tr_{k+1}}{r_k^Tr_k},\qquad
d_{k+1}=r_{k+1}+\beta_k d_k.
$$

Arrêter lorsque le résidu est nul. Les divisions sont bien définies avant la convergence : la positivité de A donne une courbure strictement positive pour toute direction non nulle.

![Convergence et conditionnement](../illustrations/codex-xxxvii-convergentia.svg)

## 2. Théorème — Optimalité de Krylov

Définissons K_k=span(r_0,Ar_0,...,A^{k-1}r_0), K_0={0}. Le gradient conjugué vérifie

$$
\boxed{p_k=\arg\min_{p\in p_0+K_k}\|p_*-p\|_A.}
$$

Preuve. Par induction avant terminaison, les directions d_0,...,d_{k-1} sont non nulles, A-conjuguées et forment une base de K_k ; r_k est orthogonal à K_k. Initialement la propriété est triviale. Supposons-la vraie à l'étape k. Le résidu r_k appartient à K_{k+1}, et s'il est non nul il est indépendant de K_k. Pour i<k−1, Ad_i appartient à K_k, donc r_k^T Ad_i=0. Pour i=k−1, la mise à jour précédente donne Ad_{k-1}=(r_{k-1}−r_k)/alpha_{k-1}. Les résidus r_{k-1} et r_k sont orthogonaux puisque r_{k-1}∈K_k ; ainsi r_k^T Ad_{k-1}=−||r_k||²/alpha_{k-1}. L'ajout de beta_{k-1} d_{k-1} annule exactement ce produit en vertu de la formule d'alpha. La nouvelle direction est donc A-conjuguée à toutes les précédentes, et complète leur base de K_{k+1}. Pour k=0, prendre directement d_0=r_0. Comme r_k^T d_k=||r_k||², la formule d'alpha rend r_{k+1} orthogonal à d_k, sans modifier son orthogonalité aux anciennes directions. Cela clôt l'induction. Enfin pour tout v∈K_k, <e_k,v>_A=r_k^Tv=0 ; Pythagore donne ||e_k−v||_A²=||e_k||_A²+||v||_A². L'optimalité et l'unicité suivent.

Les espaces étant emboîtés, la norme A de l'erreur est non croissante. La norme euclidienne du résidu ne l'est pas nécessairement. Si le résidu initial est nul, aucune itération n'est requise. Sinon la méthode termine en au plus N étapes exactes par indépendance des directions.

## 3. Théorème — Borne spectrale de convergence

Soient 0<a≤lambda_min(A) et b_s≥lambda_max(A) des bornes spectrales, avec kappa=b_s/a. Pour éviter la confusion, b_s est un scalaire spectral et b reste le second membre.

Tout élément de p_0+K_k peut être écrit p_0+s_{k-1}(A)r_0, où s est un polynôme de degré au plus k−1. Comme r_0=Ae_0, les erreurs correspondantes sont q(A)e_0 avec deg q≤k et q(0)=1. L'optimalité précédente et le théorème spectral donnent

$$
\|e_k\|_A\le
\min_{\deg q\le k,\ q(0)=1}\max_{\lambda\in[a,b_s]}|q(\lambda)|\,\|e_0\|_A.
$$

Si b_s>a, choisir le polynôme de Tchebychev

$$
q_k(t)=\frac{T_k((b_s+a-2t)/(b_s-a))}
{T_k((b_s+a)/(b_s-a))}.
$$

Les polynômes T_k vérifient T_0=1, T_1=x, T_{k+1}=2xT_k−T_{k-1}, et |T_k(x)|≤1 sur [−1,1] par T_k(cos theta)=cos(k theta). Pour x>1, T_k(x)=((x+sqrt(x²−1))^k+(x−sqrt(x²−1))^k)/2, identité obtenue par la même récurrence. En posant

$$
\eta=\frac{\sqrt\kappa-1}{\sqrt\kappa+1},
$$

on obtient le certificat classique :

$$
\boxed{\|e_k\|_A\le\frac{2\eta^k}{1+\eta^{2k}}\|e_0\|_A
\le 2\eta^k\|e_0\|_A.}
$$

Si kappa=1, A est proportionnel à l'identité sur l'espace considéré ; une étape suffit pour toute erreur initiale non nulle. Il ne faut pas substituer eta=0 dans une formule logarithmique.

## 4. Échéance d'itérations

Pour 0<epsilon<1 et kappa>1, une réduction relative de la norme A d'un facteur epsilon est garantie par

$$
\boxed{k\ge\left\lceil\frac{\log(2/\varepsilon)}
{\log((\sqrt\kappa+1)/(\sqrt\kappa-1))}\right\rceil.}
$$

C'est une borne suffisante, non le nombre exact nécessaire. On peut aussi utiliser la borne plus fine de Tchebychev ou la terminaison en N étapes en arithmétique exacte. Le nombre suffisant croît asymptotiquement comme O(sqrt(kappa) log(1/epsilon)). Pour une tolérance absolue delta, remplacer epsilon par delta/E_0 lorsque E_0 est un majorant strictement positif de ||e_0||_A. Si le certificat initial satisfait déjà delta, zéro étape suffit.

La distribution des valeurs propres et de l'erreur initiale peut rendre la convergence beaucoup plus rapide. Si e_0 est porté par s valeurs propres distinctes positives, q(t)=∏_{j=1}^s(1−t/lambda_j) annule e_0 ; l'optimalité donne la terminaison en au plus s étapes. La multiplicité des valeurs propres ne compte pas dans s. Cette propriété ne transforme pas un regroupement approximatif de valeurs propres en égalité exacte.

## 5. Préconditionnement

Soit M symétrique définie positive, fixe pendant la résolution. Avec y=M^{1/2}p, le système équivalent est

$$
\boxed{H y=M^{-1/2}b,\qquad H=M^{-1/2}AM^{-1/2}.}
$$

H est symétrique définie positive. Le gradient conjugué appliqué à H est équivalent au gradient conjugué préconditionné (PCG) : remplacer r_k par z_k=M^{-1}r_k dans les directions, et les produits r_k^T r_k dans alpha et beta par r_k^T z_k. En effet, le résidu transformé est M^{-1/2}r_k et la direction transformée M^{1/2}d_k ; les récurrences se correspondent terme à terme. La norme H de l'erreur transformée est exactement la norme A de l'erreur originale.

Si cM≼A≼CM, avec 0<c≤C, la conjugaison par M^{-1/2} donne cI≼H≼CI. Le conditionnement est donc au plus C/c et la borne précédente s'applique. Le préconditionneur idéal M=A donne H=I, mais appliquer M^{-1} revient alors à résoudre le problème original : une étape ne signifie pas un faible coût. Un préconditionneur quelconque ne garantit pas une amélioration. Un préconditionneur variable, non symétrique ou indéfini sort du contrat de cette preuve et nécessite une méthode adaptée.

## 6. Projection de pression singulière et certificat physique

Pour A=DD^* positif semi-défini, travailler dans le complément orthogonal de ker A et avec un second membre compatible. Sur cet espace A est défini positif (s'il est non trivial), le CG ordinaire conserve le sous-espace si l'initialisation y appartient. Une composante de jauge initiale n'affecte pas la correction de vitesse. Pour PCG, restreindre le préconditionneur à cet espace avec un contrat défini positif et une application qui le préserve, ou justifier explicitement une autre formulation. Si la métrique de pression W est non euclidienne, passer aux coordonnées orthonormales via W^{1/2} ; ne pas supposer que DD^* est symétrique euclidien dans ses coordonnées originales. Si A=0 et le second membre compatible, aucune correction n'est requise.

Pour la projection de PRESSURA, dans les métriques cohérentes,

$$
\|u-\widehat u_k\|_M^2=\langle e_k,Ae_k\rangle_W,\qquad
\|\widehat u_k-u\|_M\le \|r_k\|_W/\sqrt{\lambda_+}.
$$

Dans cette section M désigne la métrique de masse des vitesses, distincte du préconditionneur de la section 5. La première identité résulte de l'adjonction, la seconde de SPECTRUM ou PRESSURA. Le critère d'arrêt suffisant ||r_k||_W≤delta_u sqrt(lambda_+) s'applique au vrai résidu du problème courant. Il ne faut pas confondre le conditionnement préconditionné avec lambda_+ de l'opérateur physique. Le premier gouverne la borne d'itérations ; le second intervient dans ce certificat physique. Un certificat plus fin est l'objet de CERTIFICATIO (XXXVIII).

CORRECTIO permet de choisir une solution antérieure comme initialisation : son résidu courant peut réduire E_0 et donc le budget d'itérations absolu. Une petite erreur initiale ne modifie pas en elle-même le conditionnement. SEPARATIO permet de traiter des blocs invariants, chacun avec ses propres bornes ; les budgets d'erreur quadratique des blocs orthogonaux s'additionnent, et non leurs tolérances indépendantes sans contrôle collectif.

## 7. Exemple spectral et coût

Pour une grille cubique périodique uniforme à n cellules par axe (n pair), SPECTRUM donne kappa=3/sin²(pi/n) sur l'espace de moyenne nulle. Pour n=32, kappa≈312,26 ; pour n=128, kappa≈4981,14. Avec epsilon=10^{-3} dans la norme A, la borne logarithmique suffit respectivement en 68 et 269 étapes. Ces valeurs sont des majorants analytiques arrondis au nombre entier supérieur, pas des itérations mesurées. Avec un conditionnement certifié de 4, la même formule donne 7 étapes.

Pour un stencil de coût O(N), une itération de CG non préconditionné coûte O(N) opérations et O(N) mémoire de travail, hors représentation de l'opérateur. À domaine cubique fixe, la borne spectrale brute croît comme O(n log(1/epsilon)) étapes, soit un travail O(N n log(1/epsilon)) sous ce modèle. PCG ajoute le coût de préparation et d'application du préconditionneur. Les réductions globales, la bande passante mémoire et les communications peuvent dominer. Un préconditionneur doit être jugé à tolérance physique et référence identiques, en incluant ces coûts. Une FFT directe compatible peut être préférable sur certains domaines périodiques ; aucune hiérarchie universelle n'est démontrée.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxxvii-convergentia.cjs) implémente les rationnels exacts avec BigInt et réduction par PGCD. L'algorithme de test a été exécuté dans un environnement JavaScript.

- 648 résolutions de systèmes SPD de dimension trois : 324 CG et 324 PCG, quatre matrices (deux diagonales, deux tridiagonales), 27 solutions de référence et trois initialisations. Parmi les PCG, 81 configurations utilisent un préconditionneur idéal et terminent en au plus une étape.
- 81 résolutions d'un Laplacien de cycle singulier compatible, avec une seule valeur propre positive distincte ; terminaison en au plus une étape, modulo le noyau.
- 27 résolutions avec deux valeurs propres distinctes malgré trois inconnues ; terminaison en au plus deux étapes.
- Sur ces 756 résolutions, 1 528 étapes effectivement exécutées, 1 112 contrôles de conjugaison des directions et 1 378 contrôles exacts de la borne quadratique de Tchebychev. Les résidus vrais, l'orthogonalité, la monotonie de la norme A et la terminaison sont également contrôlés.

Les intervalles spectraux des matrices diagonales sont immédiats ; pour les tridiagonales et leurs transformations diagonales préconditionnées, les intervalles utilisés découlent de la dominance diagonale et des quotients de Rayleigh (par exemple les termes croisés se bornent par 2|uv|≤u²+v²). Tous les tests ont réussi. Les tests rationnels ne qualifient ni les effets des arrondis, ni la performance d'un solveur natif, ni un préconditionneur industriel. Ils ne constituent pas une mesure de temps CPU.

## 9. Intégration et limites numériques

En virgule flottante, les directions peuvent perdre leur conjugaison et le résidu récurrent peut diverger du résidu vrai. La terminaison en N étapes et la borne exacte ne doivent pas être promises sans analyse supplémentaire. Recalculer le résidu b−Ap lorsque nécessaire et avant acceptation finale, contrôler les courbures, la compatibilité, les valeurs non finies et les stagnations. Un plafond d'itérations est une limite de ressources, pas un certificat de réussite. En cas d'échec, signaler la non-qualification et choisir une stratégie justifiée plutôt que publier silencieusement une solution insuffisante. Une certification stricte en arithmétique finie exige des majorants d'arrondi et des minorants spectraux fiables.

HYDROS possède les solveurs, les préconditionneurs, les métriques et critères d'arrêt physiques ; rechercher les capacités existantes avant toute implémentation. MORPHOS fournit les caractéristiques géométriques pertinentes. COUPLING gère les contrats temporels et invalidations, sans reproduire le solveur. ARKHÉ Origins exploite les capacités génériques qualifiées. Aucune intégration native n'est effectuée ici.

## 10. Formulation et statut

> La durée d'une résolution itérative peut être bornée par les propriétés spectrales de son opérateur et par la précision recherchée. Le préconditionnement transforme la difficulté algébrique sans modifier la solution. Le nombre d'itérations n'est pas le coût total, et l'arrêt doit rester soumis à un certificat de précision.

**Statut :** démontré sous hypothèses. Application des résultats classiques du gradient conjugué, des sous-espaces de Krylov, des polynômes de Tchebychev et du préconditionnement symétrique. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XXXVIII — CERTIFICATIO.

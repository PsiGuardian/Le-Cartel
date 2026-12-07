# CODEX XXXVIII — CERTIFICATIO

## Certification résiduelle de l'erreur énergétique

**Angle · Énergie · Symétrie · Perte · Temps**

Dépendances : [XIII — PRESSURA](IX-XIV.md), [XXX — CUSTODIA](XXX-CUSTODIA.md), [XXXIII — ORTHOGONALITAS](XXXIII-ORTHOGONALITAS.md), [XXXIV — CORRECTIO](XXXIV-CORRECTIO.md), [XXXV — SPECTRUM](XXXV-SPECTRUM.md), [XXXVI — SEPARATIO](XXXVI-SEPARATIO.md), [XXXVII — CONVERGENTIA](XXXVII-CONVERGENTIA.md).

## 1. Hypothèses

Reprenons les espaces finis des vitesses V et des contraintes Q, avec métriques symétriques définies positives M et W. Soient D:V→Q la divergence discrète et D*=M^{-1}D^T W son adjoint. A=DD* est autoadjoint positif semi-défini dans Q muni de W. Notons A^{dagger_W} son inverse sur S=(ker A)^{perp_W}, prolongé par zéro sur ker A. Pour W=I, il s'agit du pseudo-inverse de Moore–Penrose A^+.

Pour un champ provisoire v et une contrainte homogène Du=0, b=Dv, Ap=b, u=v−D*p. Pour toute estimation p_hat, u_hat=v−D*p_hat et r=b−Ap_hat=D u_hat. Dans le cas affine compatible Du=g, remplacer b par Dv−g et r par D u_hat−g. Les opérateurs, métriques, champ provisoire et contrainte sont les mêmes pour la projection exacte et son approximation.

Le second membre b doit appartenir à im A=im D. Le résidu r appartient alors à S. Une incompatibilité doit être diagnostiquée avant certification : le pseudo-inverse annule la composante du noyau et ne mesure pas l'impossibilité de satisfaire une contrainte incompatible.

## 2. Théorème — Identité résiduelle exacte

$$
\boxed{E:=\|\widehat u-u\|_M^2
=\langle r,A^{\dagger_W}r\rangle_W.}
$$

En métrique euclidienne, E=r^T A^+ r.

**Preuve.** Soit e=p−p_hat. Alors Ae=r et u_hat−u=D*e. Par adjonction,

$$
\|D^*e\|_M^2=\langle e,Ae\rangle_W=\langle e,r\rangle_W.
$$

La compatibilité donne e=A^{dagger_W}r+k avec k∈ker A. Comme r∈S, <k,r>_W=0. L'identité suit. Elle est indépendante de la jauge et vaut également pour une contrainte affine compatible.

Pour la projection homogène et M représentant les masses physiques, ORTHOGONALITAS donne K(u_hat)−K(u)=E/2. Pour une contrainte affine, ce dernier écart contient en général un terme croisé ; E reste le carré de la distance entre vitesses, pas nécessairement leur différence d'énergie cinétique. Même en cas homogène, ce surplus numérique ne constitue pas un bilan thermique.

L'identité ne nécessite pas de connaître p, mais l'évaluation exacte de A^{dagger_W}r peut coûter une résolution du même opérateur. Il ne faut pas former un inverse dense pour cette seule certification. Les sections suivantes fournissent des encadrements.

![Certificats résiduels et amplification spectrale](../illustrations/codex-xxxviii-certificatio.svg)

## 3. Encadrement spectral

Soient 0<a≤lambda_+ et B≥lambda_max les bornes certifiées du spectre positif de A sur S, supposé non trivial. Par développement orthonormal spectral,

$$
E=\sum_{\lambda_j>0}\frac{|r_j|^2}{\lambda_j},
\qquad
\boxed{\frac{\|r\|_W^2}{B}\le E\le\frac{\|r\|_W^2}{a}.}
$$

Chaque terme du développement est compris entre les deux facteurs extrêmes multipliés par |r_j|². Les bornes utilisant les extrêmes exacts sont optimales uniformément, atteintes sur leurs espaces propres. Si S={0}, tout résidu compatible est nul et E=0.

Avec une tolérance de vitesse delta, une borne supérieure U≤delta² autorise l'arrêt de la projection ; une borne inférieure L>delta² démontre que cette projection ne satisfait pas la tolérance. Entre les deux, le certificat est indécis. Pour une tolérance de surplus cinétique epsilon_K en projection homogène massique, utiliser E≤2 epsilon_K.

Dans un domaine périodique de SPECTRUM, E est la somme des carrés des coefficients de Fourier du résidu divisés par les valeurs propres positives (transformée orthonormale et métrique compatible). Pour SEPARATIO, E est la somme des formes quadratiques résiduelles des blocs orthogonaux. Des intervalles spectraux par bloc donnent des bornes plus fines que les extrêmes globaux. Le mode constant incompatible ne doit jamais être supprimé sans diagnostic.

## 4. Théorème — Certificat variationnel et reste

Soit z une estimation quelconque de la solution de correction A z=r. Posons s=r−Az et

$$
J(z)=2\langle r,z\rangle_W-\langle z,Az\rangle_W.
$$

Alors

$$
\boxed{E=J(z)+\langle s,A^{\dagger_W}s\rangle_W.}
$$

**Preuve.** Poser w=A^{dagger_W}r. Le reste vaut ||w−z||_A², où ||x||_A²=<x,Ax>_W, éventuellement une semi-norme. Développer cette expression et utiliser Aw=r. Elle vaut E−J(z). Comme A(w−z)=s, le théorème 2 appliqué à cette équation donne la forme résiduelle annoncée.

En particulier E=max_z J(z), le maximum étant atteint par toute solution de Az=r. Pour tout z :

$$
\boxed{
J(z)+\frac{\|s\|_W^2}{B}
\le E\le
J(z)+\frac{\|s\|_W^2}{a}.}
$$

On peut intersecter cet intervalle avec [0,+infini) et avec les autres certificats valides. Sa largeur avant intersection est (1/a−1/B)||s||_W². Si s=0, le certificat est exact. Si a=B, le certificat spectral initial est déjà exact. Une approximation arbitraire z peut donner J(z)<0 ; cela ne remet pas en cause l'identité. Le calcul demande notamment une application de A et des produits scalaires, mais pas la solution exacte. La valeur de J(z) est invariante sous ajout d'une composante du noyau.

Cette formulation permet de raffiner un certificat sans modifier la pression approchée initiale. Il faut distinguer cette opération d'une correction effective de p_hat : si l'on publie p_hat+z, l'erreur restante est E−J(z), et le résidu devient s.

## 5. Théorème — Correction admissible et écart primal-dual

Soit f∈V une correction candidate satisfaisant exactement Df=r. La correction minimale f_*=D*A^{dagger_W}r est admissible, et tout autre f diffère de f_* par un élément de ker D. L'orthogonalité de XXXIII entraîne

$$
\|f\|_M^2=E+\|f-f_*\|_M^2.
$$

Ainsi

$$
\boxed{E=\min_{Df=r}\|f\|_M^2.}
$$

En combinant cette majoration avec le minorant variationnel :

$$
\boxed{J(z)\le E\le\|f\|_M^2,\qquad
\|f\|_M^2-J(z)=\|f-D^*z\|_M^2.}
$$

La dernière identité résulte du développement du carré et de <f,D*z>_M=<Df,z>_W=<r,z>_W. Le certificat peut donc être construit sans inverse et sans minorant spectral global, si une correction exactement admissible est disponible à coût acceptable. Il ne suffit pas que f soit approximativement admissible : le défaut Df−r doit alors être certifié séparément. La construction de f dépend de la géométrie, des contraintes et des opérateurs. Aucune construction locale universelle n'est affirmée.

## 6. Préconditionnement et contrôle progressif

Sur S, soit P un opérateur autoadjoint défini positif dans W, avec cP≼A≼CP, où 0<c≤C et les inégalités portent sur les formes quadratiques. Alors

$$
\boxed{\frac{\langle r,P^{-1}r\rangle_W}{C}\le E
\le\frac{\langle r,P^{-1}r\rangle_W}{c}.}
$$

Conjuguer par P^{-1/2} dans une base orthonormale de S : les valeurs propres de l'opérateur transformé sont dans [c,C] et le résidu transformé est P^{-1/2}r. Appliquer le théorème spectral. La même méthode encadre le reste s de la section 4. Une application approchée de P^{-1} nécessite sa propre garantie. Un préconditionneur arbitraire sans constantes d'équivalence certifiées ne suffit pas.

Pour CG exact appliqué à Az=r avec z_0=0 sur S, CONVERGENTIA montre que J(z_k) est non décroissant, car E−J(z_k) est le carré de l'erreur en norme A. En outre, par orthogonalité de Galerkin, <z_k,r−Az_k>_W=0, donc J(z_k)=<r,z_k>_W. Avec les coefficients CG dans la métrique W, J(z_{k+1})−J(z_k)=alpha_k ||s_k||_W² : le développement de J le long de la direction conjuguée et la formule du pas optimal donnent cette égalité. Pour PCG fixe compatible, remplacer le carré de norme par <s_k,P^{-1}s_k>_W. Ces identités concernent l'arithmétique exacte.

La borne supérieure spectrale actualisée n'est pas nécessairement monotone. Conserver le maximum des minorants et le minimum des majorants calculés pour le même problème donne des intervalles emboîtés. Ne pas réutiliser ces intervalles après un changement de résidu, métrique ou opérateur sans revalidation. Dans un solveur, certifier le vrai résidu courant et arrêter dès que la borne supérieure respecte la tolérance, ou signaler l'échec si le budget de calcul est épuisé.

## 7. Exemple calculé

Prenons D=diag(1,4), M=W=I, A=diag(1,16), et r=(1,1)^T. Ce modèle algébrique à deux modes ne représente pas un maillage physique complet.

$$
E=1+\frac1{16}=\frac{17}{16}=1,0625.
$$

Les bornes spectrales initiales sont [1/8,2]. Avec z=(3/4,1/16)^T, on obtient J(z)=1 et s=(1/4,0)^T. Le certificat variationnel donne [1+1/256,1+1/16]=[1,00390625,1,0625]. Il certifie une tolérance de vitesse de 1,04, car 1,0625≤1,04², sans exiger une correction exacte z.

Deux résidus (1,0)^T et (0,1)^T ont la même norme 1 mais des erreurs quadratiques 1 et 1/16. La norme du résidu seule ne caractérise pas l'erreur sans information spectrale.

## 8. Qualification reproductible

Le [script Node.js](../tests/codex-xxxviii-certificatio.cjs) utilise BigInt et des dénominateurs communs. Son algorithme a été exécuté dans un environnement JavaScript.

- 27 erreurs de pression sur un opérateur tridiagonal obtenu par D D^T, où D est l'incidence d'une chaîne de quatre degrés de liberté de vitesse. Son spectre est 2−sqrt(2), 2, 2+sqrt(2), inclus dans [1/2,4]. Identités résiduelles et bornes spectrales exactes.
- 729 couples (erreur, estimation de correction) : identité variationnelle et intervalle certifié.
- 2 187 corrections admissibles construites en ajoutant une composante du noyau de D : minimalité et identité de l'écart primal-dual.
- 729 couples sur un cycle singulier pondéré par M=diag(1,2,3) et W=diag(6,12,18) : compatibilité dans W, identité résiduelle, identité variationnelle, écart primal-dual. 729 contrôles supplémentaires de jauge.
- 135 états de raffinement z=t e/4 pour t=0,...,4 : minorants croissants et conservation d'un majorant emboîté.
- 289 résidus sur A=diag(1,16) : construction indépendante de la correction de vitesse et comparaison à la somme modale exacte ; 33 cas sur les axes, zéro inclus, vérifient les égalités extrêmes.
- Contre-exemple de résidu incompatible dans le noyau d'un Laplacien de cycle.

Toutes les assertions ont réussi lors des exécutions. La construction modale a été renforcée dans une révision du script et ses 289 cas ont été revérifiés. Le raffinement testé utilise des estimations analytiques, non un nouvel essai du CG ; la qualification rationnelle du CG est celle de XXXVII. Les bornes de préconditionnement et le cas de matrices générales non diagonales sont démontrés mais non testés spécifiquement ici.

## 9. Intégration et limites

HYDROS possède les opérateurs, métriques, résidus, projections, solveurs et certificats de précision physique. MORPHOS fournit les caractéristiques géométriques nécessaires ; COUPLING coordonne la validité, le versionnement et les invalidations des certificats ; ARKHÉ Origins exploite les capacités génériques qualifiées. Rechercher les mécanismes de contrôle déjà disponibles avant d'en créer de nouveaux.

En arithmétique finie, une certification rigoureuse requiert des bornes sûres sur les produits scalaires, les résidus vrais et le spectre, ainsi qu'une vérification de compatibilité. Si la vitesse publiée ne vaut pas exactement v−D*p_hat (par exemple à cause d'arrondis ou d'une modification externe), borner séparément cet écart ; le résidu de pression seul ne détecte pas une erreur additionnelle dans ker D. Les bornes concernent la projection d'un champ provisoire fixé, non toute la trajectoire, ni l'erreur de discrétisation des équations continues. Une tolérance globale ne remplace pas automatiquement les exigences locales ni les bilans physiques.

Les méthodes de certification ont un coût : une FFT, une correction supplémentaire ou une construction de flux admissible peut ne pas être rentable. Mesurer ce coût à précision identique. Aucun solveur natif, benchmark matériel ni preuve de régularité des équations continues n'est produit ici.

## 10. Formulation et statut

> L'erreur quadratique d'une projection compatible est exactement caractérisée par le résidu pondéré par l'inverse de l'opérateur sur son espace admissible. Des bornes spectrales, variationnelles ou des corrections admissibles permettent de certifier la précision sans connaître la solution exacte. Un calcul ne doit être déclaré suffisamment précis qu'au regard de la garantie recherchée.

**Statut :** démontré sous hypothèses. Application des principes établis d'adjonction, pseudo-inverse, dualité quadratique et estimations a posteriori. Aucune revendication de nouveauté mathématique. Exemples vérifiés exactement ; intégration et performances non qualifiées.

[Registre](README.md) · Prochain développement : XXXIX — VARIATIO.

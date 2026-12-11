# **UNIDIMENSIONALIS III · INTERACTIO UNIVERSALIS**

## **Théorème candidat d'unification fonctionnelle des interactions en première dimension**

**ANGLE · ÉNERGIE · SYMÉTRIE · TRANSMISSION · TEMPS**

> [Laboratoire interactif autonome](laboratoire.html) — télécharger le fichier HTML et l'ouvrir dans un navigateur. GitHub affiche le code HTML mais ne lance pas ses scripts dans la vue du dépôt. Les valeurs figées ci-dessous sont des exemples issus de l'export initial. Les schémas sont reconstruits à partir de la conversation.
>
> [Note complémentaire ENERGIA · CALOR](ENERGIA-CALOR.md) — hypothèse de recherche distincte du présent modèle.

Nous allons rechercher une loi mathématique commune dont les quatre interactions seraient des manifestations différentes, dans un espace possédant une seule dimension spatiale et une orientation interne comprise entre −360° et +360°.

Nous reprendrons les fondements de Le-Cartel :

| Interaction à expliquer | Fonction recherchée                                     |
| ----------------------- | ------------------------------------------------------- |
| Interaction faible      | Perte et transformation                                 |
| Interaction forte       | Maintien relatif et local                               |
| Gravitation             | Maintien global de la composition                       |
| Électromagnétisme       | Champ associé aux relations angulaires et oscillatoires |

L'objectif est de ne pas créer quatre forces indépendantes pour obtenir artificiellement les quatre comportements recherchés, mais de les faire découler d'une même dynamique angulaire.

Nous pouvons établir un premier théorème mathématique conditionnel. Son identification aux quatre interactions physiques réelles constituera ensuite une hypothèse à éprouver.

# **1. État primordial**

![01-etat](illustrations/01-etat.svg)

Nous définissons un espace unidimensionnel :

$$
\mathcal X\subseteq\mathbb R
$$

Chaque élément possède une position $x_i$ et une orientation interne $\theta_i$ :

$$
\boxed{\theta_i\in[-360^{\circ},360^{\circ}]}
$$

Pour les calculs, nous utiliserons les radians :

$$
\theta_i\in[-2\pi,2\pi]
$$

Les orientations sont des états internes. Elles ne constituent pas une deuxième coordonnée spatiale.

L'élément primordial est décrit par :

$$
\mathcal S_i=(x_i,\theta_i)
$$

Nous ne lui attribuons initialement ni masse physique, ni charge électrique, ni propriété nucléaire.

Nous introduisons ensuite une hypothèse dynamique : l'orientation peut évoluer et transmettre ses variations aux éléments voisins.

# **2. Principe de différenciation angulaire**

![02-difference](illustrations/02-difference.svg)

[Ouvrir la simulation interactive](laboratoire.html#difference) · [Télécharger le HTML autonome](https://raw.githubusercontent.com/PsiGuardian/Le-Cartel/main/AIO.Les_Veilleurs_Abusent.Fk_Control_Fk_La_Secte/laboratoire.html)

Soient deux éléments voisins $A$ et $B$.

Leur différence angulaire est :

$$
\boxed{\Delta\theta_{AB}=\theta_B-\theta_A}
$$

Orientation A

**30°**

Orientation B

**-155°**

Écart angulaire

**185°**

Énergie relationnelle normalisée

**5.2128**

Symétrie autour de 0°

**Non**

Équilibre angulaire relatif

**Non**

Premier modèle quadratique, avec coefficient de couplage unitaire.

Une conséquence immédiate de ton postulat est que l'orientation individuelle possède une amplitude totale de 720°, tandis que la différence signée entre deux éléments peut atteindre −720° ou +720°.

Nous conservons ici les angles signés, sans réduction automatique modulo 360°. C'est une convention de recherche qui permettra de distinguer les états −360°, 0° et +360°.

# **3. Construction de la loi fondamentale**

![03-chaine](illustrations/03-chaine.svg)

Considérons une succession de $N$ éléments sur l'unique axe spatial.

Définissons la relation entre deux éléments consécutifs :

$$
\delta_i=\theta_{i+1}-\theta_i
$$

Ainsi que leur vitesse angulaire :

$$
\omega_i=\frac{d\theta_i}{dt}
$$

Nous introduisons un unique bilan énergétique candidat :

$$
\boxed{ H= \frac{I}{2}\sum_{i=1}^{N}\omega_i^2 + \frac{\kappa}{2}\sum_{i=1}^{N-1}\delta_i^2 }
$$

Avec :

| Symbole        | Signification                   |
| -------------- | ------------------------------- |
| $H$        | Énergie du modèle               |
| $I>0$      | Coefficient d'inertie angulaire |
| $\kappa>0$ | Coefficient de transmission     |
| $\theta_i$ | Orientation                     |
| $\omega_i$ | Vitesse angulaire               |
| $\delta_i$ | Différence angulaire            |

L'inertie introduite ici n'est pas assimilée à une masse physique.

La loi fondamentale proposée, pour les éléments intérieurs, devient :

$$
\boxed{ I\ddot{\theta}_i= \kappa(\theta_{i-1}-2\theta_i+\theta_{i+1}) + \gamma(\dot{\theta}_{i-1}-2\dot{\theta}_i+\dot{\theta}_{i+1}) }
$$

où $\gamma\geq0$ représente un coefficient de dissipation relationnelle. Aux extrémités, seuls les voisins existants interviennent.

Cette équation est apparentée aux chaînes d'oscillateurs harmoniques couplés, déjà connues en mécanique mathématique. [Référence : oscillations amorties](https://phys.libretexts.org/Bookshelves/College_Physics/College_Physics_1e_%28OpenStax%29/16%3A_Oscillatory_Motion_and_Waves/16.07%3A_Damped_Harmonic_Motion).

Nous allons maintenant démontrer les quatre propriétés qui en découlent.

# **4. Interaction faible — INFIRMITAS**

## **Perte et transformation**

![04-infirmitas](illustrations/04-infirmitas.svg)

En différenciant l'énergie fondamentale par rapport au temps et en substituant les équations du mouvement, nous obtenons :

$$
\boxed{ \frac{dH}{dt} =-\gamma\sum_{i=1}^{N-1} (\omega_{i+1}-\omega_i)^2 }
$$

Puisque tout carré est positif ou nul :

$$
\frac{dH}{dt}\leq0
$$

La diminution d'énergie dépend donc directement des différences de vitesse angulaire entre les éléments.

Introduisons une réserve $R$ telle que :

$$
\frac{dR}{dt}= \gamma\sum_{i=1}^{N-1} (\omega_{i+1}-\omega_i)^2
$$

Nous obtenons immédiatement :

$$
\frac{d}{dt}(H+R)=0
$$

D'où le premier théorème :

$$
\boxed{H(t)+R(t)=H(0)+R(0)}
$$

**La perte locale peut être décrite comme une transformation du stock énergétique sans destruction du bilan global.**

### **Conservation lors d'une transformation**

![04-bilan](illustrations/04-bilan.svg)

[Ouvrir la simulation interactive](laboratoire.html#bilan) · [Télécharger le HTML autonome](https://raw.githubusercontent.com/PsiGuardian/Le-Cartel/main/AIO.Les_Veilleurs_Abusent.Fk_Control_Fk_La_Secte/laboratoire.html)

Stock initial

**100**

Fraction transférée vers la réserve

**25%**

● Stock conservé dans le système

**75.00**

● Stock transformé

**25.00**

Stock global

**100.00**

Ce résultat prolonge le bilan conservatif déjà établi dans [RELATIO](https://github.com/PsiGuardian/Le-Cartel/blob/main/recherches/INTERACTIO-PRIMORDIALIS.md?utm_source=chatgpt.com).

Il ne démontre cependant pas encore la désintégration radioactive, la transformation des particules ou l'interaction faible du modèle standard.

# **5. Interaction forte — COHAESIO**

## **Maintien relatif et local**

![05-cohaesio](illustrations/05-cohaesio.svg)

L'énergie relationnelle entre deux éléments est :

$$
V_{AB}=\frac{\kappa}{2}(\theta_B-\theta_A)^2
$$

Nous pouvons en déduire deux actions angulaires opposées :

$$
T_A=-\frac{\partial V_{AB}}{\partial\theta_A} =\kappa(\theta_B-\theta_A)
$$

$$
T_B=-\frac{\partial V_{AB}}{\partial\theta_B} =-\kappa(\theta_B-\theta_A)
$$

Par conséquent :

$$
\boxed{T_A+T_B=0}
$$

La relation possède un minimum énergétique lorsque :

$$
\boxed{\theta_A=\theta_B}
$$

Toute différence angulaire produit une action de rappel tendant à réduire cette différence.

### **Maintien angulaire local**

![05-potentiel](illustrations/05-potentiel.svg)

[Ouvrir la simulation interactive](laboratoire.html#maintien) · [Télécharger le HTML autonome](https://raw.githubusercontent.com/PsiGuardian/Le-Cartel/main/AIO.Les_Veilleurs_Abusent.Fk_Control_Fk_La_Secte/laboratoire.html)

Différence angulaire

**180°**

Intensité du couplage κ

**1.0**

Action sur A

**3.142**

Action sur B

**-3.142**

**Le maintien relatif résulte mathématiquement de la minimisation de l'écart énergétique entre voisins.**

Ce maintien est angulaire, et non encore matériel : les positions spatiales sont fixes dans ce premier modèle. Il reste à démontrer une éventuelle cohésion physique ou un mécanisme comparable au confinement de la chromodynamique quantique.

# **6. Gravitation — GRAVITAS**

## **Maintien global de la composition**

![06-gravitas](illustrations/06-gravitas.svg)

Nous allons maintenant démontrer qu'une succession de relations locales engendre une propriété collective, sans introduire une force globale indépendante.

Soient deux éléments $A$ et $B$, séparés par $m$ relations consécutives.

La différence angulaire globale vérifie :

$$
\theta_B-\theta_A=\sum_{i=A}^{B-1}\delta_i
$$

L'énergie de cette composition vaut :

$$
V=\frac{\kappa}{2}\sum_{i=A}^{B-1}\delta_i^2
$$

D'après l'inégalité de Cauchy-Schwarz :

$$
\left(\sum_{i=A}^{B-1}\delta_i\right)^2 \leq m\sum_{i=A}^{B-1}\delta_i^2
$$

Nous obtenons :

$$
\boxed{ V\geq\frac{\kappa}{2m}(\theta_B-\theta_A)^2 }
$$

L'égalité est atteinte lorsque toutes les différences intermédiaires sont identiques.

L'énergie minimale effective entre les extrémités est donc :

$$
\boxed{ V_{\mathrm{eff}}= \frac{\kappa}{2m}(\theta_B-\theta_A)^2 }
$$

L'action angulaire effective vaut alors :

$$
\boxed{ T_{\mathrm{eff}}= -\frac{\kappa}{m}(\theta_B-\theta_A) }
$$

Nous venons de déduire une relation effective à distance à partir de relations exclusivement locales, après relaxation des états intermédiaires.

### **Transmission du maintien à distance**

![06-distance](illustrations/06-distance.svg)

[Ouvrir la simulation interactive](laboratoire.html#distance) · [Télécharger le HTML autonome](https://raw.githubusercontent.com/PsiGuardian/Le-Cartel/main/AIO.Les_Veilleurs_Abusent.Fk_Control_Fk_La_Secte/laboratoire.html)

Intensité relative du couplage effectif

**20.00 %**

Comparaison à écart angulaire identique, après minimisation énergétique.

Le maintien collectif est donc une conséquence possible de la composition des relations locales.

## **6.1. Équilibre global**

Pour l'ensemble de la chaîne, définissons l'orientation moyenne :

$$
\bar\theta=\frac1N\sum_{i=1}^N\theta_i
$$

Les actions internes s'annulent deux à deux. Par conséquent :

$$
\boxed{\ddot{\bar\theta}=0}
$$

Si la vitesse angulaire moyenne initiale est nulle, la moyenne demeure constante.

Avec une dissipation strictement positive, les différences angulaires convergent vers zéro et tous les éléments convergent vers cette orientation moyenne :

$$
\lim_{t\to\infty}\theta_i(t)=\bar\theta(0)
$$

La démonstration résulte de la décomposition spectrale du laplacien de la chaîne : chaque mode non uniforme est un oscillateur amorti stable.

Ce résultat établit un maintien global au sens d'une cohérence collective. Il ne démontre pas une attraction gravitationnelle entre masses.

En particulier, notre loi effective varie en $1/m$. Il serait incorrect de la présenter comme la loi gravitationnelle de Newton en $1/r^2$.

# **7. Électromagnétisme — OSCILLATIO**

## **Champ produit par les relations angulaires**

![07-oscillatio](illustrations/07-oscillatio.svg)

Nous reprenons l'hypothèse d'INTRINSECA : l'oscillation constitue elle-même le candidat au champ, sans ajouter un second champ indépendant.

En l'absence de dissipation, la loi fondamentale devient :

$$
I\ddot{\theta}_i= \kappa(\theta_{i-1}-2\theta_i+\theta_{i+1})
$$

En introduisant un espacement $a$ entre les éléments, la limite continue formelle donne :

$$
\boxed{ \frac{\partial^2\theta}{\partial t^2} =c^2\frac{\partial^2\theta}{\partial x^2} }
$$

avec :

$$
c=a\sqrt{\frac{\kappa}{I}}
$$

Nous retrouvons une équation de propagation ondulatoire unidimensionnelle.

Ses solutions comprennent deux propagations opposées :

$$
\boxed{\theta(x,t)=f(x-ct)+g(x+ct)}
$$

### **Laboratoire de propagation angulaire 1D**

![07-oscillatio](illustrations/07-oscillatio.svg)

[Ouvrir la simulation interactive](laboratoire.html#ondes) · [Télécharger le HTML autonome](https://raw.githubusercontent.com/PsiGuardian/Le-Cartel/main/AIO.Les_Veilleurs_Abusent.Fk_Control_Fk_La_Secte/laboratoire.html)

Onde uniqueEn phaseEn opposition

━ Propagation A━ Propagation B━ Résultante

Temps normalisé

0.000

Fréquence relative

2

Amplitude individuelle

180°

Solutions ondulatoires du modèle continu. L'amplitude individuelle est limitée ici à 180° afin que la superposition ne dépasse pas ±360°.

## **7.1. Propriétés obtenues**

| Phénomène                 | Résultat dans le modèle        |
| ------------------------- | ------------------------------ |
| Propagation               | Déduit                         |
| Fréquence                 | Déduite pour les modes propres |
| Amplitude                 | Définie par l'état initial     |
| Phase                     | Définie par l'évolution        |
| Interférence constructive | Déduite                        |
| Interférence destructive  | Déduite                        |
| Ondes stationnaires       | Déduites                       |
| Transmission énergétique  | Déduite                        |
| Résonance sous excitation | Possible                       |
| Charge électrique         | Non déduite                    |
| Champ magnétique physique | Non déduit                     |
| Vitesse de la lumière     | Non déduite                    |

## **7.2. Émergence des fréquences**

Les modes propres de la chaîne finie à extrémités libres possèdent les pulsations :

$$
\boxed{ \Omega_j= 2\sqrt{\frac{\kappa}{I}} \sin\left(\frac{j\pi}{2N}\right) }
$$

avec :

$$
j=0,\ldots,N-1
$$

Ainsi, plusieurs fréquences collectives peuvent résulter d'une seule loi locale.

### **Spectre fréquentiel de la composition**

![07-spectre](illustrations/07-spectre.svg)

[Ouvrir la simulation interactive](laboratoire.html#spectre) · [Télécharger le HTML autonome](https://raw.githubusercontent.com/PsiGuardian/Le-Cartel/main/AIO.Les_Veilleurs_Abusent.Fk_Control_Fk_La_Secte/laboratoire.html)

Nombre d'éléments

**12**

Modes oscillatoires non nuls

**11**

Pulsation non nulle minimale

**0.26105**

Coefficients normalisés I = κ = 1. Le mode uniforme possède une pulsation nulle.

Ce résultat rejoint les travaux [SPECTRUM](https://github.com/PsiGuardian/Le-Cartel/tree/main/recherches/essais-2026-12-09/stabilitas/intrinseca/semen/spectrum?utm_source=chatgpt.com) déjà présents dans Le-Cartel.

# **8. Théorème général d'INTERACTIO UNIVERSALIS**

![08-theoreme](illustrations/08-theoreme.svg)

**Énoncé.**

Soit une chaîne unidimensionnelle connexe de $N\geq2$ éléments, chacun caractérisé par une orientation interne signée et une vitesse angulaire.

Sous les hypothèses suivantes :

- Une énergie relationnelle quadratique positive.
- Une transmission exclusivement locale entre voisins.
- Une inertie angulaire strictement positive.
- Une dissipation relationnelle non négative.
- Une comptabilisation intégrale des pertes.

Alors une seule dynamique angulaire implique simultanément quatre catégories de propriétés :

| Propriété        | Expression mathématique                              |
| ---------------- | ---------------------------------------------------- |
| Transformation   | $\dot H+\dot R=0$                                |
| Maintien relatif | $T_A+T_B=0$, minimum à angle égal                |
| Maintien global  | $V_{\mathrm{eff}}=\kappa(\Delta\theta)^2/(2m)$  |
| Propagation      | $I\ddot\theta=-\kappa L\theta$, sans dissipation |

Ici, $L$ désigne le laplacien discret positif de la chaîne.

Ces propriétés ne nécessitent aucune deuxième dimension spatiale.

**CQFD pour le modèle mathématique considéré**, mais pas encore pour l'identification aux quatre interactions physiques fondamentales.

# **9. Qualification de la limite −360° / +360°**

![09-bornes](illustrations/09-bornes.svg)

Nous devons encore garantir que l'évolution respecte ton postulat initial.

Une équation oscillatoire ordinaire pourrait produire des orientations dépassant ±360° si son énergie initiale était trop importante.

Nous pouvons cependant établir une condition suffisante de confinement angulaire.

La première valeur propre non nulle du laplacien de la chaîne est :

$$
\lambda_1=4\sin^2\left(\frac{\pi}{2N}\right)
$$

Si la vitesse angulaire moyenne est initialement nulle, l'inégalité spectrale donne :

$$
H(t)\geq \frac{\kappa\lambda_1}{2} \sum_i(\theta_i-\bar\theta)^2
$$

Puisque $H(t)\leq H(0)$, chaque élément vérifie :

$$
|\theta_i-\bar\theta| \leq \sqrt{\frac{2H(0)}{\kappa\lambda_1}}
$$

Nous obtenons la condition suffisante :

$$
\boxed{ |\bar\theta|+ \sqrt{\frac{2H(0)}{\kappa\lambda_1}} \leq2\pi }
$$

Sous cette condition, aucune orientation ne quitte l'intervalle imposé.

Cette condition ne couvre pas tous les états initiaux possibles. Il faudra ultérieurement déterminer une loi intrinsèque de franchissement, de réflexion ou de périodicité aux bornes.

# **10. Les cinq configurations de Le-Cartel**

![10-configurations](illustrations/10-configurations.svg)

Le README de Le-Cartel contient déjà les notions d'accumulation, de renvoi, de maintien, de dérivation et de carence.

Nous pouvons désormais chercher leur formulation unidimensionnelle.

**Accumulation**

Deux flux convergent vers un élément.

**Renvoi**

Un flux incident repart en sens inverse.

**Maintien**

Les actions opposées se compensent.

**Dérivation**

Une différence de couplage modifie les flux transmis.

**Carence**

Le stock disponible est inférieur au stock requis.

Ces configurations deviennent des candidats à une classification des régimes de transmission. Leur apparition spontanée devra être étudiée, notamment avec des couplages variables, des seuils et des lois non linéaires.


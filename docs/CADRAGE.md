# Cadrage — Mathal مَثَل (apprendre l'arabe par les proverbes)

*Version 0.1 — 19 décembre 2026*

---

## 1. Ce que j'ai compris du besoin

| Élément | Compréhension |
|---|---|
| **Public** | Francophone qui **sait déjà lire** l'arabe (alphabet + voyelles), débutant en grammaire. Usage personnel d'abord. |
| **Promesse** | Chaque jour, **un proverbe arabe** sert de support à un **mini-cours de 5 à 10 minutes**. |
| **Les 3 piliers** | **Vocabulaire**, **grammaire**, **conjugaison**. Pas de phonétique, pas de prononciation. |
| **Progression** | Du plus simple au plus complexe. Peu de règles nouvelles par mois (ex. mois 1 : 5 règles de grammaire + 1 temps), le reste du temps on **consolide**. |
| **Révision** | Une fois par semaine : un **bilan** (QCM de vocabulaire + exercices de grammaire/conjugaison). |
| **Plateforme** | Application **de bureau** d'abord, **mobile** ensuite. |
| **Suite** | Si le produit est bon : relecture, diffusion, agent marketing. |

---

## 2. L'avis de l'expert en langue arabe (regard critique)

L'idée est **pédagogiquement excellente** : un proverbe est court, mémorable, porteur de sens et de culture. On retient une règle bien mieux quand elle est accrochée à une phrase qu'on a envie de retenir. Mais il y a des pièges à anticiper :

1. **Arabe littéral ou dialecte ?** Une grande partie des proverbes « populaires » circulent en **dialecte** (égyptien, levantin, maghrébin…), avec une grammaire différente de l'arabe standard. Pour apprendre grammaire et conjugaison, on travaillera **exclusivement en arabe littéral (fuṣḥā)**. Quand un proverbe existe surtout en dialecte, on utilisera sa forme littérale reconnue, ou on l'écartera.

2. **Les proverbes sont une langue « figée ».** Les proverbes classiques (ex. ceux du recueil *Majmaʿ al-Amthāl* d'al-Maydānī) emploient parfois un vocabulaire rare et des tournures archaïques. Exemple : « الصَّيْفَ ضَيَّعْتِ اللَّبَنَ » s'adresse **toujours au féminin**, même à un homme, parce que le proverbe ne se modifie jamais. → Ces proverbes-là arriveront **tard** dans le parcours, et on signalera ce qui est figé.

3. **Il n'existe pas 365 proverbes « faciles » qui suivent une progression parfaite.** Solution : on élargit le corpus à la **sagesse arabe au sens large** — *amthāl* (proverbes), *ḥikam* (maximes), *aqwāl maʾthūra* (dits célèbres), vers de poésie devenus proverbiaux (al-Mutanabbī…). La source est toujours indiquée.

4. **C'est la grammaire qui dicte l'ordre, pas les proverbes.** On construit d'abord le programme de grammaire et de conjugaison, puis on choisit pour chaque jour le proverbe qui illustre le mieux la règle. Sinon la progression devient chaotique.

5. **Vocalisation complète (tashkīl) obligatoire.** Tous les textes sont entièrement vocalisés, y compris les **terminaisons casuelles** (ـُ ـَ ـِ ـٌ ـٍ ـً) : c'est là que se voit la grammaire. Une option permettra de **masquer les voyelles** pour s'entraîner à lire « comme un natif » au fil des mois.

6. **La racine (جَذْر) est la clé du vocabulaire arabe.** Chaque mot sera présenté avec sa racine et quelques mots de la même famille (ع ل م → عِلْم savoir, عالِم savant, تَعَلَّمَ apprendre…). C'est ce qui permet de multiplier le vocabulaire sans effort.

7. **Choix du premier temps : le passé (الماضي).** Le présent est plus utile en conversation, mais le passé est la **forme de base** (celle du dictionnaire) et il est morphologiquement plus simple. On commence par lui au mois 1, le présent arrive au mois 2.

8. **Fiabilité du contenu.** Je produis le contenu avec la rigueur d'un enseignant et je le vérifie, mais une IA peut se tromper sur une voyelle ou une analyse grammaticale (*iʿrāb*). Pour un **usage personnel**, c'est acceptable. **Avant toute diffusion publique**, je recommande une relecture par un professeur d'arabe humain.

---

## 3. L'avis du chef de projet

**Faisabilité : très bonne.** Techniquement, l'application est simple. **Le vrai chantier, c'est le contenu** : 365 leçons de qualité, cohérentes et progressives. C'est là que se jouent la valeur du produit… et les délais.

**Mon approche :**
- **Valider le format avant de produire en masse.** Je livre d'abord **une semaine complète** (6 leçons + 1 bilan). Tu la testes, on ajuste le format, *puis* je produis le reste par lots d'un mois.
- **Structure en modules de 4 semaines** : 13 modules × 28 jours = **364 jours**. Chaque semaine = 6 leçons + 1 bilan. Chaque module se termine par un bilan général.
- **Contenu séparé du code** (fichiers de données) : on peut corriger une leçon sans toucher à l'application.

**Risques identifiés :**
| Risque | Parade |
|---|---|
| Erreur dans une voyelle ou une analyse | Script de contrôle automatique + relecture humaine avant diffusion |
| Lassitude (abandon après 2 semaines) | Leçons courtes, série de jours (*streak*) sans culpabilisation, bilans ludiques |
| Progression trop rapide ou trop lente | Retour client après chaque lot ; ajustement du programme |
| Droits d'auteur | Les proverbes sont du domaine public ; textes explicatifs originaux |

---

## 4. L'avis du développeur

| Choix | Justification |
|---|---|
| **React + TypeScript + Vite** | Interface moderne, typage strict des leçons (une leçon mal formée ne compile pas). |
| **Electron** (bureau) | Fonctionne sur Windows/macOS/Linux, ne nécessite que Node.js (déjà installé). |
| **Capacitor** (mobile, plus tard) | Réutilise **100 % du code** de l'interface pour Android/iOS. |
| **Stockage local** (pas de serveur) | Hors-ligne, gratuit, données privées. Synchronisation multi-appareils = plus tard si besoin. |
| **Contenu en fichiers TypeScript** | Versionnable, vérifiable automatiquement, facile à corriger. |
| **Polices Amiri / Noto Naskh Arabic** | Embarquées dans l'app : rendu des voyelles impeccable, sans dépendre d'internet. |

---

## 5. L'avis de l'UX designer

**Le déroulé d'une leçon (5–10 min), en 6 écrans courts :**
1. **Le proverbe** — grand, beau, vocalisé, **sans traduction** : l'apprenant cherche d'abord (et peut noter sa proposition), puis révèle la traduction littérale, puis le sens et l'équivalent français. *(Décision client du 19/12/2026.)*
2. **Mot à mot** — chaque mot cliquable : traduction + rôle grammatical.
3. **Vocabulaire** — 2 à 5 mots, avec racine, genre, pluriel, famille de mots.
4. **La règle du jour** — une seule notion, expliquée simplement avec des exemples. Les jours sans nouveauté : un **rappel** ciblé.
5. **Exercices** — 3 à 5 questions avec correction expliquée.
6. **Bilan** — ce que tu as appris aujourd'hui, en une phrase.

**Principes :**
- **Une seule notion par jour.** Pas de surcharge.
- **L'arabe est la star** : grande taille, belle police, lecture de droite à gauche respectée.
- **Feedback immédiat et bienveillant** dans les exercices : on explique *pourquoi*.
- **Le carnet** : tous les mots et toutes les règles vus, consultables à tout moment.
- **Réglages** : voyelles affichées/masquées, taille du texte arabe, mode de déblocage des leçons.

---

## 6. Planning et échéances

| Phase | Contenu | Échéance |
|---|---|---|
| **0. Cadrage + prototype** | Ce document, programme, application de bureau, **semaine 1** (6 leçons + bilan) | **19–23 déc. 2026** ✅ en cours |
| **1. MVP — Module 1** | 4 semaines de contenu (24 leçons + 4 bilans), installeur Windows, ajustements après tes retours | **17 janv. 2027** |
| **2. Trimestre 1** | Modules 2–3, répétition espacée du vocabulaire, nouveaux types d'exercices (remettre dans l'ordre, saisie au clavier arabe) | **28 févr. 2027** |
| **3. Année complète** | Modules 4–13 (livrés par lots, ~1 module toutes les 2 semaines) | **juin 2027** |
| **4. Mobile** | Version Android/iOS (Capacitor), notifications quotidiennes | **juillet–août 2027** |
| **5. Diffusion** | Relecture par un professeur, site vitrine, agent marketing | à décider selon la qualité |

> Les échéances dépendent surtout de la **vitesse des retours client** sur chaque lot de contenu.

## 7. Décisions client du 19/12/2026
| Sujet | Décision |
|---|---|
| Traduction | Cachée au départ : l'utilisateur cherche d'abord, puis révèle. |
| Format | Vraie application de bureau Windows (Electron), installateur dédié. |
| Design | Sobre et monochrome, références : barre de navigation Grok, onglets « easy round tabs », boutons interactifs. |
| Textes religieux | Acceptés si la chaîne de transmission est fiable (hadiths ṣaḥīḥ / ḥasan), recueil cité. |
| Rythme | Une séance par jour, sur le modèle d'un calendrier : un jour manqué peut être rattrapé ensuite. |
| Terminologie | Notions données en français et en arabe, expliquées dans un encadré la première fois qu'elles apparaissent. |
| Exercices à taper | Oui, avec clavier arabe à l'écran. |
| Rappel | À l'allumage de l'ordinateur. |
| Suite | Un mois d'utilisation (module 1), puis retour du client (voir `PLAN-MOIS-1.md`). |

Précision de l'expert : le mubtadaʾ n'est pas « celui qui fait l'action » (c'est le fāʿil, dans une phrase verbale). Le mubtadaʾ est ce dont on parle, ce que l'on va définir ; le khabar est ce qu'on en dit.

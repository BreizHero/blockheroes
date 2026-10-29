# Univers BlockHeroes à partir des personnages TecHeroes

Source : `~/projects/TecHeroes/techeroes.fr.md` (10 héros, 11 méchants, Tiny Dragon). Chaque méchant incarne un risque numérique : il devient l'obstacle du jeu, et la notion de code est la façon de le battre.

Principe : un univers = un héros + (si besoin) un méchant + une mécanique propre + 2 ou 3 notions. Les notions déjà couvertes (séquence, boucle, condition, débogage, variable, fonction) sont réutilisées ; les nouvelles notions sont marquées **nouveau**.

## Vue d'ensemble

| Univers | Héros | Méchant | Statut | Notions principales |
|---|---|---|---|---|
| Le petit dragon | Tiny Dragon | aucun (l'œuf est disputé, pas de vrai méchant) | existe | séquence, boucle, condition |
| Mission Cosmos | John-Bot (robot astronaute) | Void (déchets spatiaux) | existe, inchangé | collecte, conditions « cristal »/« mine » |
| Football | Ronney et Farah | Dex (« encore une partie ! ») et LaZYY | existe, inchangé | passes, boucles, compteur |
| Studio musique | Maya | Divi (fausses voix, copies) | existe, inchangé | rythme, répétition, sons |
| Crabe Codeur | aucun (univers d'initiation) | Void côté océan, option | existe | premiers pas |
| Le convoi | T-Fox | Lord Me First | **fait** | boucles, listes, partage |
| L'atelier de Mira | Mira | Atalanta | **fait** | tortue/dessin, fonctions, planification |
| Le coffre aux chiffres | Matheo | 404-Evil Hacker et Dara | **fait** | maths, listes, chiffrement |
| Le détecteur | Anna | Mr. Brain Thief (et Vira) | **fait** | logique ET/OU/NON, listes |
| L'atelier de Jim | Jim | Buggster | **fait** | débogage, fonctions |
| La cuisine de Goki | Goki | aucun (option : Vira) | **fait** | variables, recettes = fonctions |

Les héros sans méchant sont voulus : le défi est alors une contrainte (budget, équilibre), pas un adversaire.

## Existants : conservés tels quels

Décision : les jeux actuels (dragon, cosmos, football, musique, crabe, labo) ne changent pas, ni leurs textes ni leur habillage. Le tableau ci-dessus indique seulement à quel personnage ils pourraient être rattachés plus tard ; rien n'est à faire.

## Nouveaux univers

### 1. Le convoi : T-Fox contre Lord Me First
« Leave No One Behind ! » Plusieurs amis avancent en même temps ; un seul programme les guide tous et personne ne doit rester derrière. Lord Me First prend les cases ou les ressources pour lui seul.
- Mécanique : grille avec 2 à 4 personnages qui exécutent le même programme ; objectif = tous à l'arrivée.
- Notions : boucles, **listes** (le groupe), **partage équitable** (division, reste).
- Niveaux types : escorter deux personnages ; l'un est bloqué, il faut un bloc « si bloqué, aider » ; répartir N ressources entre k amis.
- Moteur : généralise le modèle « un agent » vers « liste d'agents » (changement le plus lourd de la liste).

### 2. L'atelier de Mira : Mira contre Atalanta
« Écris ta propre aventure en code ! » On dessine avec une tortue : formes, étoiles, spirales. Atalanta fonce sans réfléchir : limite de blocs serrée et obligation de réfléchir avant d'exécuter.
- Mécanique : le tracé s'affiche, on le compare à un modèle (ou on invente librement).
- Notions : boucles imbriquées, **paramètres de fonction** (une fonction `polygone(n)`), variables.
- Niveaux types : carré, polygone avec n côtés, fleur = polygone répété avec rotation, défi « en 6 blocs maximum ».
- Moteur : nouveau rendu (canvas), blocs `avancer`, `tourner`, `lever/poser le crayon`, `couleur`.

### 3. Le coffre aux chiffres : Matheo contre 404-Evil Hacker et Dara
« Les maths gouvernent le monde ! » Le coffre est protégé par un code ; Dara a volé des données, 404 force les portes.
- Mécanique : un pavé numérique et un message ; le programme calcule, compare ou transforme.
- Notions : blocs `maths`, `comparer`, `tant que`, listes, **chiffrement simple** (décalage de César).
- Niveaux types : somme des chiffres, suite à compléter, trouver le code par dichotomie (« plus grand / plus petit »), chiffrer et déchiffrer un mot.
- Moteur : sorties textuelles et numériques plutôt qu'une grille ; blocs `texte` et `lists_*` déjà prêts.

### 4. Le détecteur : Anna contre Mr. Brain Thief (et Vira)
« Sois plus malin que ton écran ! » Un fil de messages défile ; Mr. Brain Thief y glisse des fausses nouvelles, Vira les fait suivre.
- Mécanique : chaque message a des attributs (source, date, preuve, nombre de partages) ; le programme décide « garder », « signaler » ou « ignorer ».
- Notions : **logique ET/OU/NON** (blocs `logic_operation`, `logic_negate`), listes, `pour chaque`.
- Niveaux types : une règle simple, puis deux règles combinées, puis trouver pourquoi la règle laisse passer une fausse info (débogage).
- Atout : se joue sans grille, très lisible pour les grands élèves.

### 5. L'atelier de Jim : Jim contre Buggster
« Il y a toujours une solution ! » Les machines tombent en panne parce que Buggster brouille les programmes. Univers entièrement dédié au débogage (valorise `depart` des niveaux).
- Mécanique : une machine (convoyeur, ascenseur, tri de pièces) avec son programme bogué ; on observe, on trouve, on répare, on retest (la méthode de Byte dans l'Academy).
- Notions : débogage, fonctions, tests (faire passer plusieurs cas d'entrée).
- Niveaux types : une ligne fausse, un ordre inversé, une condition à l'envers, une fonction à corriger une seule fois pour tout réparer.

### 6. La cuisine de Goki : Goki (option : contre Vira)
« Ta vie parfaite commence ici ! » Une recette est un algorithme ; un repas équilibré est un équilibre de variables.
- Mécanique : assembler un plateau avec un budget d'énergie et de nutriments ; les recettes deviennent des fonctions réutilisables.
- Notions : variables (compteurs), fonctions (recettes), boucles (portions).
- Option Vira : de faux conseils « santé » d'influenceurs, à vérifier par un test.

## Ordre conseillé de réalisation

1. L'atelier de Jim (réutilise la grille et les niveaux `depart`) : le moins cher.
2. Le détecteur et le coffre aux chiffres (sans grille, blocs officiels déjà branchés).
3. L'atelier de Mira (nouveau rendu).
4. Le convoi (plusieurs agents) et la cuisine de Goki.

Images : l'utilisation des images des personnages (`Heroes Images/`, `Villains Images/`) est autorisée pour les nouveaux univers ; elles seront copiées dans le projet (optimisées) au moment de les utiliser. Les parcours restent des mélanges de niveaux d'univers différents (par exemple « Le méchant du jour »).

---

# Blocs de son (fait : voir `src/platform/audio.js`, le robot chanteur et le README)

État : retour sonore automatique, blocs `jouer_note` et `bruitage` communs, bouton muet, niveaux de mélodie (jeu « chanteur »). Les jeux existants n'ont pas de blocs de son (décision : conservés tels quels). Restent possibles : sonar de proximité, débogage sonore, option « sous-titrage visuel » plus complète.

## Objectif
Faire du son une sortie du programme, comme le mouvement : on l'entend en direct, il est testable, et il aide l'accessibilité (indice sonore).

## État actuel
Le studio musique a déjà son moteur (`musique/engine.js`) et un synthé Web Audio sans fichier son (`musique/audio.js`). Les autres jeux n'ont aucun son.

## Proposition : un module commun `src/platform/audio.js`
Extraire le synthé de `musique/audio.js` en module de plateforme (hors ligne, aucune ressource externe), avec :
- un bouton muet global (et le son coupé par défaut tant que l'utilisateur n'a pas interagi, règle des navigateurs) ;
- un volume global.

Blocs maison (un jeu les propose via le champ `blocs` du niveau, comme les blocs officiels) :

| Bloc | Rôle | Utile pour |
|---|---|---|
| `jouer_note` (hauteur, durée) | une note | tous les jeux, musique |
| `jouer_bruitage` (bip, succès, erreur, pas, explosion, pièce, sifflet) | effet nommé, synthétisé | football (sifflet, but), cosmos (explosion), crabe (pas) |
| `attendre` (durée) | silence | rythmes |
| `regler_volume` | volume | nuances |
| `choisir_instrument` | timbre | musique (existe sous forme de jeton `@instrument`) |
| `condition « son »` | capteur : « est-ce proche ? » | niveaux de sonar |

Vocabulaire par jeu : même principe que pour les blocs de mouvement, le libellé suit l'univers (« rugir » pour le dragon, « siffler » pour le football, « ping » pour le cosmos), dans `blocs.<jeu>`.

## Exécution
- Le moteur pas à pas émet un événement `son` dans la trace, avec le type, la hauteur et la durée ; l'animateur le joue au bon moment (comme `think` pour les blocs sans mouvement).
- Les tests vérifient la trace, pas l'audio : les solutions peuvent donc contrôler la mélodie ou le rythme sans navigateur.
- Limite de durée par programme, comme MAX_TICKS, pour éviter des sons sans fin.

## Idées de niveaux
- **Rythme** : répéter un motif de 4 temps avec une boucle ; deux boucles imbriquées pour un refrain.
- **Reproduire une mélodie** : écouter un modèle, le refaire (valide la trace des notes).
- **Sonar (cosmos, crabe)** : un bip plus rapide près du but ; trouver la case de sortie à l'oreille, avec option « sans image » pour l'accessibilité.
- **Alarme (détecteur, coffre)** : bruitage d'erreur quand une règle laisse passer une fausse info ou qu'un code est faux.
- **Débogage sonore (Jim, Maya)** : trouver la fausse note ou le bruitage qui retentit au mauvais moment.
- **Football** : coup de sifflet à chaque but, nombre de bips = score (donne un sens au score manquant).

## Décisions à prendre
1. Les bruitages sont-ils des blocs à part entière ou un simple retour sonore automatique (pas, victoire) ? Les deux sont possibles ; je recommande de commencer par le retour automatique (gratuit) puis d'ajouter les blocs.
2. Blocs de son dans les jeux existants dès la première étape, ou seulement dans les nouveaux ? Je recommande : musique d'abord (déjà prêt), puis football et cosmos.
3. Prévoir une option « son coupé / sous-titrage visuel » (une icône qui s'allume à chaque son) pour les écoles sans haut-parleurs.

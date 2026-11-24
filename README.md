# BlockHeroes

Plateforme libre de jeux pour apprendre à coder avec des blocs, en six langues (français, anglais, allemand, hindi, russe, arabe). L'éditeur de blocs est
[Blockly](https://developers.google.com/blockly) (Google, licence Apache 2.0), utilisé tel quel :
seul son thème est personnalisé, par l'API officielle.

Jeux inclus :

| Jeu | Héros | Notions |
|---|---|---|
| Crabe Codeur / Coder Crab (9 niveaux) | un crabe qui ramasse des coquillages | séquences, boucles, conditions |
| Mission Cosmos / Cosmic Mission (10 niveaux) | un vaisseau qui guide un robot entre astéroïdes et mines, en ramassant des cristaux | séquences, boucles, conditions, débogage |
| Le petit dragon / The Little Dragon (6 niveaux) | un dragon qui allume des lanternes en soufflant du feu | séquences, boucles, conditions, agir devant soi |
| Football (6 niveaux) | un joueur qui dribble, fait des passes à ses coéquipiers et tire au but | séquences, boucles imbriquées, conditions, agir à distance |
| Studio musique / Music Studio (7 niveaux) | on compose : notes, batterie, instruments, pistes jouées ensemble | séquences, boucles, parallélisme |
| Labo des blocs / Block Lab (15 niveaux) | banc d'essai des blocs officiels de Blockly, un par niveau | boucles, logique, variables, procédures |
| L'atelier de Jim (8 niveaux) | Jim visse les vis desserrées et répare les programmes bogués de Buggster | séquences, débogage, fonctions |
| Le convoi (8 niveaux) | T-Fox aide les amis restés en arrière, malgré les barricades de Lord Me First | boucles, conditions, variables |
| L'atelier de Mira (7 niveaux) | Mira peint un modèle case par case (Atalanta : peu de blocs) | boucles, fonctions, planification |
| Le coffre aux chiffres (7 niveaux) | Matheo note des chiffres : le total doit être exactement le code (404-Evil Hacker) | calcul, conditions, logique |
| Le détecteur (7 niveaux) | Anna signale les faux messages (Mr. Brain Thief) | logique (et, ou, non), conditions, boucles |
| La cuisine de Goki (7 niveaux) | Goki remplit son plateau d'aliments sains et laisse la malbouffe | variables, fonctions, conditions |

Les six univers suivants viennent des personnages de TecHeroes (images dans `src/games/<jeu>/hero.png` et `villain.png`).

Neuf autres jeux changent de mécanique (le héros ne fait plus seulement un trajet fixe) :

| Jeu | Idée | Notions |
|---|---|---|
| Le robot aveugle (6 niveaux) | le même programme doit sortir de plusieurs labyrinthes (variantes de niveau, labyrinthes générés, défi du jour) | algorithmes, conditions, boucles |
| Le tapis de tri (6) | le programme s'exécute pour chaque pièce qui défile (jeu par tours) | conditions, logique, variables |
| La défense de Farah (6) | le programme est exécuté à chaque tour : règle de réaction, priorités, munitions | évènements, conditions |
| Le métier à tisser de Maya (6) | automate cellulaire : la règle est exécutée pour chaque fil, reproduire un modèle (règles 90 et 30) | motifs, logique |
| La course contre Atalanta (5) | le temps passe à chaque pas, attendre, détecter le danger devant | timing, conditions |
| La semaine de Goki (5) | la journée type s'exécute chaque jour, les variables sont la mémoire d'un jour à l'autre | variables, conditions |
| Circuit (5) | électronique : le programme est la boucle loop() d'une carte (LED, buzzer, bouton, capteur de lumière), exécutée à chaque cycle ; la LED garde son état | conditions, boucle, état |
| Labo des circuits (7) | simulateur façon EveryCircuit : on place des composants (pile, résistance, LED, ampoule, interrupteur, buzzer, condensateur), on tire des fils, la simulation tourne en direct (loi d'Ohm, tension en couleur, courant en points, pannes) | électronique, loi d'Ohm |
| Les jumeaux (4) | deux héros, le même programme à tour de rôle, plaques et portes | coopération, conditions |
| Le robot chanteur (6) | blocs de son : jouer une mélodie en traversant la scène | son, boucles, conditions |
| Le donjon de Tilo (7) | aventure en donjon (univers original, Tilo le renard) : coffres qui cachent une clé, portes, monstres de mousse à chasser avec l'épée, levier qui lève les grilles | séquences, boucles, conditions, fonctions, débogage |
| Crée ton niveau (page `#creer`) | dessiner un labyrinthe, le résoudre, partager un lien `#partage/<code>` | création, tests |

Quatre univers « sciences » font découvrir le monde en programmant (personnages et dessins originaux, `hero.svg` de chaque jeu) ; ils sont réunis dans le parcours « Les sciences en blocs » :

| Jeu | Idée | Notions |
|---|---|---|
| La boutique de Lina (7) | payer le prix exact avec des pièces ; montants en centièmes, monnaie au choix sur la page (euro par défaut, dollar, livre, roupie, rouble, dirham, bitcoin en satoshis) : seul l'affichage change (`src/games/monnaie/devise.js`) | monnaie et subdivisions, calcul, conditions |
| Le robot aimanté (7) | Ferro attire le fer et l'acier (pas l'aluminium, le bois, le plastique) ; pôles nord et sud : même pôle repousse, pôles opposés collent | aimants, conditions, logique |
| Le muséum des squelettes (6) | jeu sans grille : poser les os dans l'ordre (humain, poisson, singe, tortue, crabe à exosquelette, chimpanzé sans queue) | le corps, séquences, boucles |
| La tribu d'Oka (7) | âge de pierre : silex, bois, feu, peintures de grotte, cueillette (champignons toxiques), bois à compter pour l'hiver | préhistoire, séquences, variables |

Le son est fabriqué par le navigateur (`src/platform/audio.js`, aucun fichier son) : retour sonore automatique (pas, action, échec, victoire), blocs « jouer la note » et « bruitage » communs à tous les jeux, bouton muet en haut de page.
Ils partagent le dessin `src/platform/grid-renderer.js` : chaque jeu ne fournit que son « thème » (images, couleur, cases spéciales).
Deux réglages de niveau utiles : `"cibles": "sv*"` (les caractères de la carte qui sont des objectifs dans ce niveau) et
`"parametres": { "code": 7 }` (valeurs lues par les règles du jeu, par exemple le code d'un coffre).

Les liens vers des activités extérieures (cartes affichées après les jeux sur l'accueil) se règlent dans `LIENS` (`src/games/index.js`) ; il est vide pour l'instant.

### Crédits et contenus tiers

Tout contenu créé par d'autres (bibliothèque, police, son, image) est listé dans `src/platform/credits.js` avec son auteur
et sa licence ; la page `#credits` (lien en bas de chaque page) l'affiche dans les 6 langues. Pour un son de la VCSL,
`ECHANTILLONS` donne le fichier d'origine ; `tests/credits.test.js` vérifie que chaque échantillon est documenté.
Les licences qui demandent de citer l'auteur sont acceptées (usage commercial permis) ; pas de licence NC ni floue.

### Le studio libre

`src/games/studio/` : le Studio musique sans objectif. Le joueur compose ce qu'il veut avec tous les blocs utiles à la
musique : notes, silences, batterie, instruments, répétitions, plusieurs pistes (plusieurs drapeaux verts) et quatre blocs
propres au studio libre : **vitesse** (lente à très rapide), **décaler les notes** de n demi-tons (12 = une octave, donc
dièses, bémols et octaves), **volume** (doux, normal, fort) et **jouer en même temps** (accords). Il y a plus de durées
(¼ à 8 temps), la guitare, le triangle et la cloche à vache, des **bruitages** d'animaux et de la nature (16 sons : chat, chien, coq, mouton, cheval, cochon, oiseau, grenouilles, loup, pluie, vent, mer, orage, feu, ruisseau et un pet ; ils suivent le décalage des notes, donc un chat peut devenir une souris), des **fonctions** (blocs officiels « créer le motif » et son appel : on définit un refrain une fois et on le rejoue) et une limite de notes plus large. Pas de victoire, d'étoiles ni de progression : après la lecture, un
message invite à changer le morceau et à le rejouer. Le jeu réutilise le moteur, l'écran et les textes de blocs de
`musique` (`heriteDe: "musique"`, voir `textesDu` dans `src/platform/i18n.js`) ; son niveau est
`src/games/studio/levels/01-studio.json` (`"bac": true`).

### Le studio musique

Le piano, le xylophone et la batterie sont de vrais échantillons (31 petits MP3 dans `src/games/musique/samples/`, 360 Ko
en tout : instruments extraits de la VCSL et d'Emilyguitar de Karoryfer, licence CC0 ; bruitages de Wikimedia Commons, CC0, domaine
public ou CC BY, avec l'auteur cité sur la page Crédits) ; le synthé et la basse sont fabriqués par le navigateur (Web Audio,
`src/games/musique/audio.js`). Tant qu'un échantillon n'est pas chargé, l'instrument est joué par le synthé, donc le
studio marche toujours, hors ligne comme en ligne. Les échantillons sont des fichiers `<instrument>-<note><octave>.mp3`
(joués à la bonne hauteur par changement de vitesse de lecture) ou `<son>.mp3` (batterie). Chaque bloc « quand le drapeau vert est cliqué » est une piste ;
toutes les pistes démarrent ensemble. Un niveau donne la musique attendue, piste par piste :

```json
"objectif": { "pistes": [
  { "notes": ["do:1", "re:1", "mi:2", "-:1"] },
  { "instrument": "basse", "notes": ["do:4"] },
  { "notes": ["boum:1", "tchak:1"] }
] }
```

`note:durée` en temps ; notes `sol_grave la_grave si_grave do re mi fa sol la si do_aigu`, batterie `boum tchak tss clap`,
`-` pour un silence. `"objectif": { "libre": true, "dureeMin": 8 }` donne un niveau de composition libre.
L'élève peut écouter le modèle, et une erreur est expliquée (« la 2e note devrait être ré, ta musique joue mi »).

## Installation

Il faut [Node.js](https://nodejs.org) 18 ou plus récent.

```bash
npm install        # installe Blockly, Vite et les polices
npm run dev        # version de développement : http://localhost:5173
npm test           # vérifie que chaque niveau a une solution et que le moteur est juste
```

## Les trois façons de diffuser

| Commande | Résultat | Usage |
|---|---|---|
| `npm run build` | dossier `dist/` | à copier sur un site web ou un hébergement |
| `npm run build:offline` | un seul fichier `dist-offline/index.html` | s'ouvre d'un double-clic, sans internet (clé USB, poste sans réseau) |
| `npm run build && npm run serve` | serveur sur le port 8080 | réseau local : un ordinateur de classe, un Raspberry Pi ou un PC portable sert tous les élèves |

Le serveur affiche ses adresses au démarrage (par exemple `http://192.168.1.20:8080`).
Options : `PORT=3000 npm run serve`, `DOSSIER=dist-offline npm run serve`.

Le fichier `jouer-hors-ligne.html` à la racine est la version hors ligne déjà construite.

La progression de chaque élève est enregistrée dans son navigateur (`localStorage`),
sous la clé `blockheroes-<jeu>`.

## Organisation du code

```
src/
  main.js                 accueil + navigation (#crabe, #dragon, #parcours/…)
  platform/               tout ce qui est commun à tous les jeux
    engine.js             moteur de grille : exécute un programme, sans navigateur
    blocks.js             crée les blocs Blockly à partir du vocabulaire d'un jeu
    program.js            blocs Blockly -> programme (arbre simple)
    javascript.js         programme -> code JavaScript affiché à l'élève
    animator.js           rejoue pas à pas le résultat du moteur
    mount-game.js         monte un jeu complet dans un élément HTML
    home.js               page d'accueil avec la liste des jeux
    theme.js, styles/     apparence (thème Blockly, CSS)
    storage.js            sauvegarde de la progression
    i18n.js               langues : choix, mémorisation, repli sur l'anglais
  games/
    index.js              liste des jeux de la plateforme
    crabe/                un dossier par jeu
      index.js            fiche du jeu (niveaux, règles, rendu) ; ses textes sont dans src/langues/
      rules.js            règles propres au jeu (actions, conditions)
      renderer.js         dessin du jeu (canvas)
      levels/*.json       un fichier par niveau
    dragon/, football/    même organisation
    musique/              studio musique (son propre moteur et montage)
  parcours/*.json         parcours qui mélangent les univers
  langues/                une langue par fichier (en, de, hi, ru, ar), voir « Langues »
tests/
  engine.test.js          teste le moteur et tous les niveaux de tous les jeux
  langues.test.js         vérifie que chaque langue est complète
  solutions/<jeu>.js      une solution de référence par niveau
server/serve.js           serveur local sans dépendance
```

## Tests

- `npm test` : tests Node (moteur, niveaux, langues, blocs officiels…), rapides.
- `npm run test:navigateur` : tests dans un vrai Chromium headless (Node 20+). Chaque niveau de chaque jeu est monté, sa solution est posée en vrais blocs, puis on clique sur Exécuter pour quelques niveaux ; les parcours et les 6 langues sont parcourus.

## Ajouter un niveau

Créer un fichier JSON dans `src/games/<jeu>/levels/`. L'ordre des niveaux suit l'ordre alphabétique
des noms de fichiers (d'où les préfixes `01-`, `02-`…).

```json
{
  "carte": [
    "#######",
    "###L###",
    "#D...N#",
    "#######"
  ],
  "direction": "est",
  "blocs": ["avancer", "tourner_gauche", "tourner_droite", "souffler"],
  "meilleur": 7,
  "max": 9
}
```

- `carte` : `#` obstacle, `.` case libre, puis les lettres du jeu (dragon : `D` départ, `N` nid,
  `L` lanterne ; crabe : `C` départ, `G` arrivée, `*` coquillage ; football : `J` joueur, `B` but,
  `T` coéquipier, `D` défenseur ; espace : `V` départ, `R` robot, `*` cristal, `x` mine).
- Pas de `titre` ni de `consigne` dans le JSON : ils s'écrivent dans chaque `src/langues/<code>.js` (partie `niveaux.<jeu>.<niveau>`), et `npm test` signale ceux qui manquent.
- `direction` : `nord`, `est`, `sud` ou `ouest`.
- `blocs` : les blocs proposés dans ce niveau : un type (`"avancer"`) ou un objet `{ "type", "fields", "extraState" }` pour préremplir un bloc (ex. `{"type":"controls_whileUntil","fields":{"MODE":"UNTIL"}}`).
- `meilleur` : nombre de blocs de la solution la plus courte (3 étoiles).
- `max` (facultatif) : limite de blocs.
- `depart` (facultatif) : programme bogué posé en blocs au départ (niveau de débogage), au format des solutions de `tests/solutions` ; le bouton « Programme de départ » le remet. `npm test` vérifie qu'il ne gagne pas.

Ajouter ensuite la solution dans `tests/solutions/<jeu>.js` et lancer `npm test` :
le test vérifie qu'elle gagne, qu'elle utilise `meilleur` blocs et seulement les blocs proposés.

## Les blocs

Tous les jeux partagent les mêmes types de blocs ; chaque jeu leur donne ses propres libellés
dans `index.js` (par exemple `avancer` s'affiche « voler » pour le dragon).

| Type | Rôle |
|---|---|
| `avancer`, `tourner_gauche`, `tourner_droite` | déplacements |
| `repeter` | répéter N fois |
| `jusqua` | répéter jusqu'à l'arrivée |
| `si`, `si_sinon` | conditions : chemin devant, à gauche, à droite, plus celles du jeu |
| actions du jeu | par exemple `ramasser` (crabe) ou `souffler` (dragon) |
| `condition_jeu` | valeur vraie/fausse : les conditions du jeu, plus `arrivee` (à brancher dans les blocs officiels) |

**Blocs officiels de Blockly** (`blockly/blocks`, non modifiés), proposés niveau par niveau dans `blocs` :
`controls_repeat_ext`, `controls_whileUntil`, `controls_if` (mutateur sinon / sinon si via `extraState`), `logic_compare`,
`logic_operation`, `logic_negate`, `logic_boolean`, `math_number`, `math_arithmetic`, `variables_get` / `variables_set` /
`math_change`, `procedures_defnoreturn` / `procedures_callnoreturn`, `lists_create_with`, `lists_getIndex`, `lists_length`.
`variables_get` et `procedures_callnoreturn` donnent un bloc par variable / procédure existante, et un bouton crée les variables.
`src/platform/program.js` les convertit en programme (valeurs : nombre ou booléen direct pour un bloc ombre, sinon `{ type, … }`),
`engine.js` les exécute (une variable jamais posée vaut 0 ; récursion et boucles infinies donnent l'issue « boucle »).
Le vocabulaire d'un jeu s'applique aussi aux blocs officiels : `blocs.<jeu>.officiels` de chaque langue associe des clés `Blockly.Msg` à un texte (aujourd'hui `PROCEDURES_DEFNORETURN_TITLE` : « apprendre au dragon »). mount-game.js les applique après la langue.
Le jeu « Labo des blocs » (`src/games/labo/`, 15 niveaux) sert de banc d'essai : un niveau par bloc.

## Ajouter un nouveau jeu

1. Copier le dossier `src/games/dragon/` sous un nouveau nom, par exemple `src/games/robot/`.
2. `rules.js` : choisir les lettres de la carte, ce qui bloque, et écrire les actions et conditions.
   Une action reçoit l'état `s` et des outils `api` : `api.here()` (case actuelle), `api.ahead()`
   (case devant), `api.push(...)` (étape d'animation), `api.fail(node)` (échec).
3. `renderer.js` : dessiner le décor et le héros. Il reçoit l'état animé (`x`, `y`, `ang`, `targets`,
   `effect`…) à chaque image.
4. `index.js` : `id`, `rules`, `levels` et `createRenderer`. Les textes (titre, libellés des blocs, noms des fonctions JavaScript, messages) vont dans les parties `jeux.<id>` (page, messages, code) et `blocs.<id>` (libellés des blocs) de chaque `src/langues/<code>.js`.
5. Écrire les niveaux dans `levels/` et leurs solutions dans `tests/solutions/robot.js`.
6. Ajouter le jeu dans `src/games/index.js` :
   ```js
   import robot from "./robot/index.js";
   export const GAMES = [crabe, dragon, robot];
   ```

Le jeu apparaît alors sur l'accueil, à l'adresse `#robot`, et `npm test` le vérifie.

Un jeu qui n'est pas sur une grille (comme le studio musique) fournit sa propre fonction `mount(root, game, options)`
et, pour l'accueil, `preview(canvas)` ; il réutilise le gabarit, le thème, les langues et la sauvegarde de la plateforme.
Voir `src/games/musique/`.

## Parcours

Les univers (crabe, dragon, musique) sont indépendants : chacun a ses propres niveaux. Un **parcours** pioche des
niveaux dans plusieurs univers et les enchaîne dans un ordre pédagogique. L'accueil affiche les parcours
au-dessus des univers ; « Étape suivante » passe directement d'un univers à l'autre.

Un parcours est un fichier JSON dans `src/parcours/` (ordre d'affichage = ordre des noms de fichiers) :

```json
{
  "etapes": [
    { "jeu": "crabe", "niveau": "01-premiers-pas", "notion": "sequence" },
    { "jeu": "musique", "niveau": "01-premieres-notes", "notion": "sequence" }
  ]
}
```

- Pas de titre ni de description dans le JSON : ils sont dans `src/langues/<code>.js` (partie `parcours`).
- `jeu` et `niveau` : le dossier du jeu et le nom du fichier de niveau (sans `.json`).
- `notion` : l'étiquette affichée sur l'étape ; les notions disponibles et leurs traductions sont dans
  `src/platform/ui/messages.js` (`notions`).
- Une étape réussie dans un parcours compte aussi dans l'univers, et inversement (même sauvegarde).
- `npm test` vérifie que chaque étape pointe vers un niveau qui existe.

Adresses : `#parcours/premiers-pas` (la liste des étapes), `#parcours/premiers-pas/3` (la 4e étape).

Parcours fournis : Premiers pas, Décider seul, Le grand voyage, La chasse aux bugs, Les super-pouvoirs du code, L'équipe TecHeroes (un niveau de chacun des six premiers nouveaux univers) et Nouvelles façons de coder (une étape de chaque nouvelle mécanique).

## Langues

BlockHeroes est en français, anglais, allemand, hindi, russe et arabe. Les boutons en haut de page (chaque langue
écrite dans sa propre langue) changent la langue sans perdre le niveau en cours ni le programme. Au premier lancement,
la langue du navigateur est utilisée ; on peut aussi la forcer par l'adresse : `index.html?lang=de#dragon`.
L'arabe s'écrit de droite à gauche : la page et l'éditeur de blocs passent en miroir, le code JavaScript reste à gauche.

L'anglais est la langue par défaut et de repli. **Chaque langue, le français compris,
tient dans un seul fichier**, `src/langues/<code>.js`, avec toujours la même structure :

| Partie | Ce qu'elle traduit |
|---|---|
| `ui` | boutons, messages communs, accueil |
| `blocs` | blocs communs (drapeau, tourner, répéter, si…) |
| `jeux.<jeu>` | titre, blocs, code affiché et messages d'un jeu |
| `niveaux.<jeu>.<niveau>` | titre et consigne de chaque niveau |
| `parcours.<parcours>` | titre et description de chaque parcours |
| `liens` | cartes de liens de l'accueil (aucune pour l'instant) |

Les menus de Blockly (clic droit…) viennent des traductions officielles de Blockly (`BLOCKLY_MSG` dans
`src/platform/mount-game.js` et `src/games/musique/mount.js`).

Pour ajouter l'espagnol par exemple :

1. copier `src/langues/en.js` (ou `fr.js`) en `src/langues/es.js`, changer `code`, `nom`, `direction` et traduire les textes
   (les noms à gauche des deux-points ne se traduisent pas) ;
2. l'ajouter dans `src/langues/index.js` ;
3. ajouter `import * as Es from "blockly/msg/es"` dans les deux `BLOCKLY_MSG`.

`npm test` vérifie que chaque langue a exactement la structure de l'anglais et que rien n'est oublié
(un nouveau niveau sans traduction est signalé). Un texte manquant s'affiche en anglais.

## Intégrer dans un site

**Le plus simple : une iframe** vers la version construite (`dist/` ou le fichier hors ligne).

```html
<iframe src="/blockheroes/index.html#dragon" style="width:100%;height:900px;border:0"></iframe>
```

**Dans une application JavaScript** (Vite, Webpack…), on peut monter un seul jeu, ou l'accueil,
dans n'importe quel élément :

```js
import { mountGame } from "./platform/mount-game.js";
import dragon from "./games/dragon/index.js";

const partie = mountGame(document.querySelector("#jeu"), dragon, {
  startLevel: 0,                 // facultatif : niveau de départ
  storageKey: "ecole-dragon",    // facultatif : clé de sauvegarde
  onHome: () => { /* bouton « Tous les jeux » */ },
});
// partie.loadLevel(2); partie.destroy();
```

`mountHome(element, GAMES, (id) => "#" + id, { liens, parcours })` affiche l'accueil (les deux derniers sont facultatifs).
Pour choisir la langue avant de monter : `setLang("en")` (ou `de`, `hi`, `ru`, `ar`) (depuis `./platform/i18n.js`).
Les styles sont limités aux classes `.blockheroes` et `.bh-home`, pour ne pas toucher au reste du site.

## Crédits

- Blockly © Google, licence Apache 2.0, non modifié.
- Polices Inter et JetBrains Mono (licence SIL Open Font).
- Dessins, niveaux et code des jeux : originaux, créés pour ce projet.

## Modes d'affichage (pour les plus petits)
Trois modes, au choix dans la barre du haut (par joueur) : **images** (pictogrammes seuls, consigne et résultats lus à voix haute quand le système a une voix), **images et mots** (pictogramme et mot) et **mots** (le jeu d'origine). Étape 1 : les jeux de déplacement (crabe, dragon, football, espace, labyrinthe). Les pictogrammes sont dans `src/platform/icones.js`.

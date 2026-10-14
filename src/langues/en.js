// Anglais. Chaque langue autre que le français est un fichier comme celui-ci (src/langues/<code>.js),
// avec exactement la même structure : copier ce fichier pour ajouter une langue, puis traduire les textes.
// Les clés (noms à gauche, identifiants de niveaux, valeurs comme "devant" dans les conditions) ne se traduisent pas.

const ordinalEn = (n) => `${n}${[, "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] ?? "th"}`;

export default {
  code: "en",
  nom: "English",
  direction: "ltr",
  // interface commune (accueil, boutons, messages)
  ui: {
    ready: "Put your blocks together, then click Run.",
    empty: "Attach blocks under “when the green flag is clicked”.",
    stopped: "Program stopped. Change your blocks and try again.",
    run: "Run",
    stop: "Stop",
    reset: "Start over",
    back: "← All games",
    program: "Your program",
    blocks: "blocks",
    levels: "Levels",
    stage: "The playing field",
    codeSummary: "See my code in JavaScript",
    codeHelp: "Each block matches one line of real code. Here it is, written the way a developer would write it.",
    pythonSummary: "See my code in Python",
    pythonHelp: "Same program, written in Python: the indentation (the spaces at the start of a line) shows which blocks are inside a loop or a condition.",
    winDialog: "Level complete",
    stay: "Stay here",
    next: "Next level",
    starsLabel: (n) => `${n} stars out of 3`,
    levelLabel: (i, title, done) => `Level ${i}: ${title}${done ? ", completed" : ""}`,
    boucle: "The program goes round in circles: it never reaches the end.",
    levelNum: (i, n) => `Level ${i} of ${n}`,
    winTitle: (last) => (last ? "You finished every level!" : "Well done!"),
    winText: (n, best, perfect) => perfect
      ? `Perfect program: ${n} block${n > 1 ? "s" : ""}, the shortest solution. Here is your code written in JavaScript:`
      : `Solved with ${n} blocks. It can be done in ${best} blocks: can you find how? Here is your code written in JavaScript:`,
    emptyCode: "// Your program is empty for now.\n",
    emptyPython: "# Your program is empty for now.\n",
    departBtn: "Starting program",
    departRestored: "The program with the bug is back. Run it and find what is wrong.",
    homeEyebrow: "Learn to code with blocks",
    homeIntro: "Pick your hero. In each game, you put blocks together to give it instructions: move, turn, repeat, decide.",
    play: "Play",
    continue: "Continue",
    progress: (d, n) => `${d} / ${n} levels completed`,
    cardLabel: (title, d, n) => `${title}: ${d} of ${n} levels completed`,
    language: "Language",
    parcoursSection: "Follow a path",
    parcoursIntro: "Levels picked from several worlds, in the right order.",
    universSection: "All the worlds",
    parcoursEyebrow: "Path",
    parcoursProgress: (d, n) => `${d} / ${n} steps completed`,
    parcoursLabel: (titre, i, n) => `${titre} path · step ${i} of ${n}`,
    backParcours: "← The path",
    nextStep: "Next step",
    winParcours: "Path complete, well done!",
    stepDone: "completed",
    start: "Start",
    notions: { sequence: "sequence", orientation: "turning", duree: "note lengths", boucle: "loop", motif: "repeating pattern", action: "acting", condition: "condition", imbrication: "nested conditions", parallele: "at the same time", etat: "instruments", creation: "free creation", debogage: "debugging", variable: "variable", fonction: "function" },
    credit: "BlockHeroes · Block editor: Blockly (Apache 2.0 license), unmodified. Original game artwork, levels and code.",
  },
  // libellés de tous les blocs : communs, puis vocabulaire de chaque jeu (blocs maison et blocs officiels de Blockly)
  blocs: {
    communs: {
      start: "when %1 clicked", flag: "green flag", startHelp: "The program starts here.",
      left: "turn left ↺", leftHelp: "Turns a quarter turn to the left.",
      right: "turn right ↻", rightHelp: "Turns a quarter turn to the right.",
      repeat: "repeat %1 times %2 %3", repeatHelp: "Runs the blocks inside this many times.",
      untilHelp: "Runs the blocks inside until the hero gets home.",
      if: "if %1 then %2 %3", ifHelp: "Runs the blocks inside only if the condition is true.",
      ifElse: "if %1 then %2 %3 else %4 %5", ifElseHelp: "Chooses between two sets of blocks depending on the condition.",
      atGoal: "at the goal", conditionHelp: "A true-or-false test about the hero and the map, to plug into an “if” or a loop.",
    },
    crabe: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach the crab" },
      avancer: "move forward",
      avancerAide: "The crab moves forward one square.",
      jusqua: "repeat until home",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["shell here", "coquillage"]],
      actions: { ramasser: { label: "pick up the shell", tooltip: "Picks up the shell on the crab’s square." } },
    },
    labo: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach the crab" },
      avancer: "move forward",
      avancerAide: "The crab moves forward one square.",
      jusqua: "repeat until home",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["shell here", "coquillage"]],
      actions: { ramasser: { label: "pick up the shell", tooltip: "Picks up the shell on the crab’s square." } },
    },
    dragon: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach the dragon" },
      avancer: "fly",
      avancerAide: "The dragon flies one square straight ahead.",
      jusqua: "repeat until the nest",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["lantern ahead", "lanterne"]],
      actions: { souffler: { label: "breathe fire", tooltip: "Lights the lantern right in front of the dragon." } },
    },
    football: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "new play" },
      avancer: "dribble",
      avancerAide: "The player moves forward one square with the ball.",
      jusqua: "repeat until goal",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["goal in sight", "but"], ["teammate in sight", "coequipier"]],
      actions: {
        passer: { label: "pass the ball", tooltip: "Passes the ball to the teammate straight ahead, who passes it back." },
        tirer: { label: "shoot at goal", tooltip: "Shoots straight ahead: it works if the goal is in a straight line, with nothing in the way." },
      },
    },
    espace: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach the ship" },
      avancer: "fly",
      avancerAide: "The ship flies forward one square.",
      jusqua: "repeat until docked",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["crystal here", "cristal"], ["mine ahead", "mine"]],
      actions: { ramasser: { label: "collect the crystal", tooltip: "Collects the crystal on the ship’s square." } },
    },
    musique: {
      note: "play note %1 for %2", noteAide: "Plays a note with the chosen instrument.",
      son: "play %1 for %2", sonAide: "Plays a drum sound.",
      silence: "rest for %1", silenceAide: "Plays nothing for this long.",
      instrument: "instrument %1", instrumentAide: "Chooses the instrument for the next notes of this track.",
      notes: { sol_grave: "low G", la_grave: "low A", si_grave: "low B", do: "C", re: "D", mi: "E", fa: "F", sol: "G", la: "A", si: "B", do_aigu: "high C" },
      sons: { boum: "boom (bass drum)", tchak: "tchak (snare)", tss: "tss (hi-hat)", clap: "clap" },
      instruments: { piano: "piano", synthe: "synth", xylophone: "xylophone", basse: "bass" },
      durees: { "0.5": "½ beat", 1: "1 beat", 2: "2 beats", 4: "4 beats" },
    },
  },
  // textes de chaque jeu (titre, libellés des blocs, noms des fonctions JavaScript, messages)
  jeux: {
    crabe: {
      titre: "Coder Crab",
      accroche: "Guide the crab across the reef to its sea anemone, picking up the shells on the way.",
      notions: ["sequences", "loops", "conditions"],
      page: {
        eyebrow: "Coder Crab · Coding mission",
        headline: "Program the crab",
        intro: "Put blocks under the green flag, then run your program: the crab follows your instructions one by one.",
        canvasLabel: "The reef: the crab, its path and its sea anemone",
      },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "pickUpShell();" },
        arrivee: "isHome()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", coquillage: "shellHere()" },
      },
      messages: {
        running: "The crab is following your program…",
        reset: "The crab is back at the start.",
        win: "Well done, the crab made it home!",
        crash: "Ouch! The crab bumped into the coral. Look where it was when it stopped.",
        actionfail: "There is no shell to pick up on this square.",
        short: "The crab stopped before reaching its anemone. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `The crab is home, but ${left} shell${left > 1 ? "s are" : " is"} still waiting to be picked up.`,
      },
    },
    labo: {
      titre: "Block Lab",
      accroche: "Try the official Blockly blocks one by one: loops, logic, numbers, variables, procedures and lists.",
      notions: ["loops", "logic", "variables", "procedures"],
      page: {
        eyebrow: "Block Lab · Test bench",
        headline: "Try the blocks",
        intro: "Each level introduces one official block. Drag it into your program, then run it.",
        canvasLabel: "The test reef: the crab, its path and its sea anemone",
      },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "pickUpShell();" },
        arrivee: "isHome()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", coquillage: "shellHere()" },
      },
      messages: {
        running: "The crab is following your program…",
        reset: "The crab is back at the start.",
        win: "Well done, the crab made it home!",
        crash: "Ouch! The crab bumped into the coral. Look where it was when it stopped.",
        actionfail: "There is no shell to pick up on this square.",
        short: "The crab stopped before reaching its anemone. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `The crab is home, but ${left} shell${left > 1 ? "s are" : " is"} still waiting to be picked up.`,
      },
    },
    dragon: {
      titre: "The Little Dragon",
      accroche: "Fly the little dragon back to its nest and light every lantern with its fiery breath.",
      notions: ["sequences", "loops", "conditions", "acting ahead"],
      page: {
        eyebrow: "The Little Dragon · Coding mission",
        headline: "Program the dragon",
        intro: "Put blocks under the green flag: the dragon flies, turns and breathes fire to light the lanterns before flying home to its nest.",
        canvasLabel: "The dragon’s sky: the mountains, the lanterns and its nest",
      },
      code: {
        appels: { avancer: "fly();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", souffler: "breatheFire();" },
        arrivee: "atNest()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", lanterne: "lanternAhead()" },
      },
      messages: {
        running: "The dragon is following your program…",
        reset: "The dragon is back at the start.",
        win: "Well done, the dragon is back in its nest!",
        crash: "Ouch! The dragon bumped into something. It can’t fly through mountains or lanterns.",
        actionfail: "The dragon breathed fire at nothing: there is no lantern right in front of it.",
        short: "The dragon stopped before reaching its nest. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `The dragon is home, but ${left} lantern${left > 1 ? "s are" : " is"} still unlit.`,
      },
    },
    football: {
      titre: "Football",
      accroche: "Dribble past the defenders, pass to your teammates and score by shooting at the goal.",
      notions: ["sequences", "nested loops", "conditions", "seeing far"],
      page: {
        eyebrow: "Football · Coding mission",
        headline: "Program the player",
        intro: "Put blocks under the green flag: the player dribbles, turns, passes and shoots when they can see the goal.",
        canvasLabel: "The pitch: the player, the defenders, the teammates and the goal",
      },
      code: {
        appels: { avancer: "dribble();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", passer: "passBall();", tirer: "shoot();" },
        arrivee: "goalScored()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", but: "goalInSight()", coequipier: "teammateInSight()" },
      },
      messages: {
        running: "The player is following your program…",
        reset: "The player is back at kick-off.",
        win: "GOOOAL! Well played!",
        crash: "Ouch! The player ran into a defender or went off the pitch.",
        actionfail: "Missed! The ball goes straight: the teammate or the goal must be in a straight line ahead, with nothing in the way.",
        short: "The match is over, but the player didn’t score. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `Goal! But ${left} teammate${left > 1 ? "s" : ""} didn’t get a pass.`,
      },
    },
    espace: {
      titre: "Cosmic Mission",
      accroche: "Guide the little ship between the asteroids to reach the robot, collecting crystals and avoiding mines.",
      notions: ["sequences", "loops", "conditions", "debugging"],
      page: {
        eyebrow: "Cosmic Mission · Coding mission",
        headline: "Program the ship",
        intro: "Put blocks under the green flag: the little ship flies, turns and collects crystals to reach the waiting robot, without touching an asteroid or a mine.",
        canvasLabel: "Space: the ship, the asteroids, the mines, the crystals and the robot",
      },
      code: {
        appels: { avancer: "flyForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "collectCrystal();" },
        arrivee: "isDocked()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", cristal: "crystalHere()", mine: "mineAhead()" },
      },
      messages: {
        running: "The ship is following your program…",
        reset: "The ship is back at the start.",
        win: "Well done, the robot is rescued!",
        crash: "Boom! The ship hit an asteroid or a mine. Look where it was when it stopped.",
        actionfail: "There is no crystal to collect on this square.",
        short: "The ship stopped before reaching the robot. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `The robot is safe, but ${left} crystal${left > 1 ? "s are" : " is"} still floating there.`,
      },
    },
    musique: {
      titre: "Music Studio",
      accroche: "Compose music with blocks: notes, drums, instruments, and several tracks playing together.",
      notions: ["sequences", "loops", "parallel tracks"],
      page: {
        eyebrow: "Music Studio · Coding mission",
        headline: "Compose your music",
        intro: "Each block plays a note or a sound, one after the other. Several “green flag” blocks play at the same time, like the musicians in a band.",
        canvasLabel: "The score: one row per track, one colour per note",
      },
      code: { quand: "whenFlagClicked", note: "playNote", son: "playSound", silence: "rest", instrument: "setInstrument" },
      messages: {
        model: "Hear the model",
        modelPlaying: "Listen carefully to the model…",
        running: "Your music is playing…",
        reset: "Music stopped.",
        win: "Well done, that’s exactly it!",
        winLibre: "Lovely composition!",
        vide: "Your music is empty: add blocks under the green flag.",
        tropDeBlocs: (max) => `You can use at most ${max} blocks. Look for what repeats!`,
        tropLong: "Your music is too long: use fewer repeats.",
        court: (manque) => `Your music must last at least 8 beats: ${manque} more to go.`,
        pistes: (attendues, jouees) => `You need ${attendues} tracks playing at the same time, your music has ${jouees}. Add a “when green flag clicked” block.`,
        note: (i, attendu, joue) => `The ${ordinalEn(i)} note should be ${attendu}, your music plays ${joue}.`,
        manque: (i, attendu) => `Something is missing: the ${ordinalEn(i)} note should be ${attendu}.`,
        enTrop: (i) => `There are extra notes from the ${ordinalEn(i)} one onwards.`,
        instrument: (nom) => `The notes are right, but this track must be played by: ${nom}.`,
        unePiste: "One of the tracks doesn’t match. ",
        silenceNom: "a rest",
        pendant: (nom, duree) => `${nom} (${duree})`,
        vide2: "Your music will appear here",
        piste: (i) => `${i}`,
        pasDeSon: "Sound isn’t available on this device, but the score is still shown.",
      },
    },
  },
  // titre et consigne de chaque niveau
  niveaux: {
    crabe: {
      "01-premiers-pas": {
        titre: "First steps",
        consigne: "The crab wants to go home to its sea anemone. Drag the “move forward” block under the yellow block as many times as needed, then click Run.",
      },
      "02-le-virage": {
        titre: "The bend",
        consigne: "The path turns! The crab turns on the spot. Careful: its left and right depend on which way it is facing.",
      },
      "03-zigzag": {
        titre: "Zigzag",
        consigne: "A staircase path. How many blocks do you need to reach the bottom?",
      },
      "04-repeter": {
        titre: "Repeat",
        consigne: "This path is very long and you only get 3 blocks. The orange “repeat” block runs what is inside it several times.",
      },
      "05-l-escalier": {
        titre: "The staircase",
        consigne: "Did you spot a pattern in the Zigzag level? Put it inside a “repeat”: 7 blocks are enough for this big staircase.",
      },
      "06-les-coquillages": {
        titre: "The shells",
        consigne: "Pick up every shell before going into the anemone. Look for what repeats!",
      },
      "07-le-tourbillon": {
        titre: "The whirlpool",
        consigne: "The crab has to decide on its own. “repeat until home” keeps going until it arrives, and “if … else” lets it choose: move forward if there is a path ahead, turn otherwise.",
      },
      "08-le-labyrinthe": {
        titre: "The maze",
        consigne: "This time the path turns both ways. The crab looks ahead, then to the left, before choosing. Tip: you can put an “if” inside another one.",
      },
      "09-la-chasse-aux-tresors": {
        titre: "Treasure hunt",
        consigne: "The whirlpool is back, with hidden shells. On every square, the crab must check whether there is one under its claws.",
      },
      "10-le-programme-deraille": {
        titre: "The program goes off the rails",
        consigne: "The crab’s program is already there, but it fails along the way: it tries to pick up a shell where there is none. Run it, find the missing step in the loop and fix it.",
      },
      "11-le-compteur": {
        titre: "The counter",
        consigne: "Both legs of the path are the same length. Create a variable n, set it once to that length, then use n in both repeat blocks.",
      },
      "12-le-sac-a-coquillages": {
        titre: "The shell bag",
        consigne: "Count the shells in a variable: start at 0, add 1 each time you pick one up, and keep walking while the bag holds fewer than 3 shells. The anemone is right after the last shell.",
      },
      "13-le-geste-oublie": {
        titre: "The forgotten move",
        consigne: "The program uses a function “pick_step” called three times, but the crab arrives without all its shells. Open the function, find what is missing and fix it.",
      },
    },
    labo: {
      "01-tant-que": {
        titre: "Repeat until",
        consigne: "Drag the “repeat until” block, plug the “at the goal” test into it and put “move forward” inside. The crab walks until it is home.",
      },
      "02-si-sinon": {
        titre: "If, else",
        consigne: "The path winds. Inside a “repeat until at the goal” loop, use “if path ahead, move forward, else turn right”.",
      },
      "03-repeter-n": {
        titre: "Repeat n times",
        consigne: "Use the official “repeat times” block: count the squares up to the sea anemone and type the number.",
      },
      "04-sinon-si": {
        titre: "Else if",
        consigne: "The path forks at every turn. Use “if … else if … else”: forward if the way is clear, else left if possible, else right.",
      },
      "05-non": {
        titre: "Not",
        consigne: "Repeat while the crab is NOT at the goal: plug “not” into the “repeat while” block, and the “at the goal” test into “not”.",
      },
      "06-et": {
        titre: "And",
        consigne: "Pick up the shells only at crossroads, where the left AND the right are open. Combine the two tests with “and”.",
      },
      "07-ou": {
        titre: "Or",
        consigne: "Shells hide where there is a side alcove, on the left OR on the right. Combine the two tests with “or”.",
      },
      "08-calcul": {
        titre: "A calculation",
        consigne: "The anemone is 6 squares away. Plug a calculation (for example 2 × 3) into “repeat times”.",
      },
      "09-variable": {
        titre: "A variable",
        consigne: "Create a variable n and set it to 6, then repeat “move forward” n times: take the “n” block to use its value.",
      },
      "10-changer": {
        titre: "Change a variable",
        consigne: "A new variable starts at 0. Use “change n by” to bring it to 6, then repeat “move forward” n times.",
      },
      "11-comparer": {
        titre: "Compare",
        consigne: "Start n at 0 and repeat while n < 5: move forward and add 1 to n each time.",
      },
      "12-procedure": {
        titre: "A procedure",
        consigne: "The path is a staircase made of the same four moves. Define a procedure with those moves, then call it three times.",
      },
      "13-parametre": {
        titre: "A parameter",
        consigne: "Define a procedure with a parameter n that moves forward n squares (use the ⚙ button to add n). Call it with 3, turn right, call it with 2.",
      },
      "14-liste": {
        titre: "A list",
        consigne: "Put the list [3, 2] in a variable. Move forward as many squares as its first item, turn right, then as many as its second item.",
      },
      "15-longueur": {
        titre: "List length",
        consigne: "Make a list of 3 items in a variable, then repeat “move forward” as many times as the length of the list.",
      },
    },
    dragon: {
      "01-premier-envol": {
        titre: "First flight",
        consigne: "The little dragon is flying home to its nest. Drag the “fly” block under the yellow block as many times as needed, then click Run.",
      },
      "02-premiere-lanterne": {
        titre: "First lantern",
        consigne: "A lantern is waiting to be lit. The dragon breathes fire straight ahead: turn it towards the lantern before breathing.",
      },
      "03-l-allee-des-lanternes": {
        titre: "Lantern lane",
        consigne: "Three lanterns, and always the same moves. Find the pattern and put it inside a “repeat”.",
      },
      "04-le-tour-de-la-montagne": {
        titre: "Around the mountain",
        consigne: "The dragon flies around the mountain without knowing how many squares to fly. “repeat until the nest” and “if … else” let it decide on its own.",
      },
      "05-lanternes-cachees": {
        titre: "Hidden lanterns",
        consigne: "Some lanterns are hiding to the left of the path, but not everywhere. On every square, the dragon looks left and only breathes fire if it sees a lantern.",
      },
      "06-la-grande-tournee": {
        titre: "The grand tour",
        consigne: "Around the mountain again, with a lantern at every corner. The dragon must light each lantern it finds in front of it before turning.",
      },
      "07-la-torche-capricieuse": {
        titre: "The temperamental torch",
        consigne: "The dragon breathes fire on every square, even where there is no lantern! Run the program, then fix it so the dragon only breathes fire when there is a lantern.",
      },
      "08-la-recette-du-dragon": {
        titre: "The dragon’s recipe",
        consigne: "Three lanterns hang above the path. Write a function with the four moves that light one lantern (fly, turn left, breathe fire, turn right), then call it three times.",
      },
    },
    football: {
      "01-coup-d-envoi": {
        titre: "Kick-off",
        consigne: "The player can’t walk into the goal: they must shoot when the goal is straight ahead. Dribble to the corner, turn towards the goal, then shoot!",
      },
      "02-le-contournement": {
        titre: "Turn and turn again",
        consigne: "The path bends twice: turn right, then left, before shooting at the goal. Careful: left and right depend on which way the player is facing.",
      },
      "03-la-course": {
        titre: "The sprint",
        consigne: "A long run along the touchline! Instead of stacking the same block over and over, use “repeat”, then turn and shoot.",
      },
      "04-le-une-deux": {
        titre: "The one-two",
        consigne: "A teammate is waiting for the ball. A pass goes in a straight line, as far as needed: pass to them, then go and score.",
      },
      "05-le-slalom": {
        titre: "The slalom",
        consigne: "Defenders everywhere! The path repeats: find the pattern and put it inside a “repeat”. 6 blocks at most.",
      },
      "06-l-echauffement": {
        titre: "The warm-up",
        consigne: "Three long stair steps. Even with one “repeat” it’s too long: put a “repeat” inside another “repeat”. 7 blocks at most.",
      },
      "07-voir-le-but": {
        titre: "Eyes on the goal",
        consigne: "The player doesn’t know the way. At each step they look: if they see the goal, they shoot; otherwise they move forward, or turn if the way is blocked.",
      },
      "08-la-passe-decisive": {
        titre: "The decisive pass",
        consigne: "Teammates wait above the pitch, but not everywhere! At each square, look up: only pass if a teammate is there. Then keep going and shoot.",
      },
      "09-la-grande-finale": {
        titre: "The grand final",
        consigne: "Two teammates and the goal, without knowing where they are. Before each step: pass if you see a teammate, shoot if you see the goal, otherwise move forward or turn.",
      },
      "10-le-tir-manque": {
        titre: "The missed shot",
        consigne: "The player dribbles in a slalom but shoots too early, and the ball flies straight at a defender. Run the program, find what is wrong in the loop and fix it.",
      },
      "11-le-compteur-de-passes": {
        titre: "The pass counter",
        consigne: "Three teammates surround the player. Count the passes in a variable: repeat while it is below 3 (pass, turn right, add 1), then shoot at the goal.",
      },
    },
    espace: {
      "01-decollage": {
        titre: "Lift-off",
        consigne: "The little ship wants to reach the robot waiting at its dock. Drag the “fly” block under the yellow block as many times as needed, then click Run.",
      },
      "02-virage-serre": {
        titre: "Tight bend",
        consigne: "The path turns between the asteroids! The ship turns on the spot. Careful: its left and right depend on which way it is facing.",
      },
      "03-demi-tour": {
        titre: "U-turn",
        consigne: "Two turns in a row send the ship back the other way. Plan the whole route before you build your program.",
      },
      "04-ligne-droite": {
        titre: "Straight line",
        consigne: "The robot is far away! Instead of stacking the same block over and over, use “repeat”.",
      },
      "05-escalier-d-asteroides": {
        titre: "Asteroid stairs",
        consigne: "The same little move comes back again and again, like a staircase. Find the pattern and put it in a loop.",
      },
      "06-premiers-cristaux": {
        titre: "First crystals",
        consigne: "Crystals float along the way. Stop on each one and use “collect the crystal” before flying on. Find the pattern!",
      },
      "07-le-tourbillon-spatial": {
        titre: "Space whirlwind",
        consigne: "No need to count the squares: repeat “if the path is ahead, fly, otherwise turn right” until the ship docks.",
      },
      "08-champ-de-mines": {
        titre: "Minefield",
        consigne: "Sometimes an asteroid blocks the bend, sometimes a mine, and you must not always turn the same way. Try “mine ahead”.",
      },
      "09-la-ceinture-de-cristaux": {
        titre: "The crystal belt",
        consigne: "Crystals, asteroids and mines all at once! Use everything you know: collect, fly, turn the right way.",
      },
      "10-navigation-en-panne": {
        titre: "Faulty navigation",
        consigne: "The ship’s computer has a bug: its program is already there, but the ship ends up crashing. Run it, see where it goes wrong, then fix the blocks. The “Starting program” button brings it back.",
      },
      "11-le-grand-slalom": {
        titre: "The long slalom",
        consigne: "The route has three straight legs of different lengths. Write a function with a parameter n that flies n squares, then call it with 4, 2 and 3 (turn right between the calls).",
      },
    },
    musique: {
      "01-premieres-notes": {
        titre: "First notes",
        consigne: "Drag the “play note” block under the green flag and pick the note from the list. Play C, D, E, then click Run to listen.",
      },
      "02-au-clair-de-la-lune": {
        titre: "Au clair de la lune",
        consigne: "A famous French song! Some notes last longer: change their length in the block. Click “Hear the model” to listen to it.",
      },
      "03-le-rythme": {
        titre: "The beat",
        consigne: "Time for drums: boom, tchak, boom, tchak… four times. You only get 3 blocks: use “repeat”.",
      },
      "04-frere-jacques": {
        titre: "Brother John",
        consigne: "In this song, each part is played twice. Find them and put each one inside a “repeat”. Don’t forget: G lasts 2 beats.",
      },
      "05-en-meme-temps": {
        titre: "At the same time",
        consigne: "Two tracks played together: the melody and the drums. Add a second “when green flag clicked” block: everything under it starts at the same time as the first one.",
      },
      "06-le-groupe": {
        titre: "The band",
        consigne: "Three musicians: the piano plays the melody, the bass plays C then low G (4 beats each) and the drums keep the beat. The “instrument” block chooses who plays the track.",
      },
      "07-studio-libre": {
        titre: "Free studio",
        consigne: "Your turn to compose! All the blocks are here. Make a piece of music at least 8 beats long, with as many tracks as you like.",
      },
    },
  },
  // parcours
  parcours: {
    "premiers-pas": {
      titre: "First steps",
      description: "To get started: give instructions in order, then repeat them. The crab, music, the dragon and football take turns.",
    },
    "decider-seul": {
      titre: "Making decisions",
      description: "The hero doesn’t know the way in advance: it looks around and chooses. Loops until arrival, and conditions.",
    },
    "le-grand-voyage": {
      titre: "The grand journey",
      description: "The full path, from the first instructions to tracks playing at the same time. Each idea once, in the right order.",
    },
    "les-super-pouvoirs": {
      titre: "The coding superpowers",
      description: "Two powerful ideas: remember a value in a variable, and pack moves into a function to reuse them. The crab, the dragon, football and space take turns, ending with one last bug to fix.",
    },
    "la-chasse-aux-bugs": {
      titre: "The bug hunt",
      description: "Each program is already written, but it has a bug. Run it, spot where it goes wrong and fix the blocks. The crab, the dragon, football and space take turns.",
    },
  },
  // liens extérieurs de l'accueil
  liens: {
    "music-lab": { titre: "Music Lab (Code.org)", accroche: "To go further with music: Code.org’s studio, with tracks by real artists. Opens on their website, internet connection needed.", bouton: "Open" },
  },
};

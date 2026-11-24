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
    empty: "Attach blocks under “when green flag clicked”.",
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
    starsLabel: (n) => `${n} star${n > 1 ? "s" : ""} out of 3`,
    levelLabel: (i, title, done) => `Level ${i}: ${title}${done ? ", completed" : ""}`,
    boucle: "The program goes round in circles: it never reaches the end.",
    levelNum: (i, n) => `Level ${i} of ${n}`,
    winTitle: (last) => (last ? "You finished every level!" : "Well done!"),
    winText: (n, best, perfect) => perfect
      ? `Perfect program: ${n} block${n > 1 ? "s" : ""}, the shortest solution.`
      : `Solved with ${n} blocks. It can be done in ${best} blocks: can you find how?`,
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
    notions: { sequence: "sequence", orientation: "turning", duree: "note lengths", boucle: "loop", motif: "repeating pattern", action: "acting", condition: "condition", imbrication: "nested conditions", parallele: "at the same time", etat: "instruments", creation: "free creation", debogage: "debugging", variable: "variable", fonction: "function", logique: "logic", calcul: "arithmetic", algorithme: "algorithm", evenement: "event", son: "sound" },
    creer: {
      carte: { titre: "Build a maze", accroche: "Draw your own maze, solve it with blocks, and share it with a friend.", bouton: "Create" },
      titre: "Build a maze",
      intro: "Draw a maze, then solve it yourself with blocks. If your program gets out, you get a link to share: a friend can play your maze!",
      grilleLabel: "Maze editor: click or drag to draw",
      outils: { mur: "Wall", chemin: "Path", depart: "Start", sortie: "Exit" },
      vider: "Clear all",
      taille: "Size", directionTitre: "Start direction", max: "Block limit (0 = none)", blocsTitre: "Blocks available",
      blocsNoms: { avancer: "Roll", gauche: "Turn left", droite: "Turn right", repeter: "Repeat", jusqua: "Repeat until the exit", si: "If", sinon: "If / else" },
      aleatoire: "Random maze", murs: "All walls",
      tester: "Test my maze",
      retour: "← Back to the editor",
      erreurs: { taille: "This maze is not valid.", departSortie: "Place exactly one start and one exit.", chemin: "The exit cannot be reached from the start: open a path!", outils: "Keep at least the “roll” block." },
      partage: { titre: (n) => `Your maze works with ${n} block${n > 1 ? "s" : ""}!`, texte: "Share this link: your friend will try to beat your number of blocks.", lien: "Link to your maze", copier: "Copy the link", copie: "Copied!" },
      invalide: "This link is not a valid maze.",
    },
    son: { actif: "Sound on", coupe: "Sound off" },
    versionTest: "Test version",
    lire: "Read aloud",
    mode: { titre: "Display mode", images: "Pictures", mixte: "Pictures and words", mots: "Words" },
    credits: { titre: "Credits and licenses", intro: "BlockHeroes uses content made by other people. Here is what it is, who made it and the license it is used under.", lien: "Credits", par: "By", licence: "License", fichiers: "Files used", usages: { voix: "Voices for reading aloud (images mode), generated with Piper: French voice from the SIWIS database (University of Edinburgh), German voice by Thorsten Müller, English voice from Keith Ito’s LJ Speech.", editeur: "Block editor (code unmodified).", police: "Typeface used by the interface.", sons: "Sound samples for the Music Studio: piano, xylophone, drums, triangle and cowbell (trimmed, normalized and converted to MP3).", guitare: "Guitar samples for the Music Studio (trimmed, normalized and converted to MP3).", bruitages: "Animal and nature sounds for the Free Studio (trimmed, normalized and converted to MP3). The author and license of each sound are given below.", personnages: "Pictures of the heroes and villains in the games, used with the permission of techeroes gGmbH (all rights reserved)." } },
    profils: { joueur: "Player", invite: "Guest", nouveau: "+ New player…", prenom: "Player’s name?", effacer: "Erase this player", confirmeInvite: () => `Erase the guest’s progress?`, confirmeSupprimer: (nom) => `Delete player “${nom}” and their progress?` },
    ecouter: "Listen to the model",
    sonCode: { note: "playNote", bruitage: "playSound" },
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
      jouerNote: "play note %1", jouerNoteAide: "Plays a note of the scale.",
      notes: { do: "C", re: "D", mi: "E", fa: "F", sol: "G", la: "A", si: "B", do2: "high C" },
      bruitage: "play sound %1", bruitageAide: "Plays a short sound effect.",
      bruits: { bip: "beep", succes: "success", erreur: "error", piece: "coin", sifflet: "whistle" },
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
      sons: { boum: "boom (bass drum)", tchak: "tchak (snare)", tss: "tss (hi-hat)", clap: "clap", triangle: "triangle", cloche: "cowbell" },
      instruments: { piano: "piano", synthe: "synth", xylophone: "xylophone", basse: "bass", guitare: "guitar" },
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "create the pattern", UNNAMED_KEY: "my tune" },
      effet: "play the sound %1", effetAide: "Plays an animal or nature sound. It plays in full, for as long as the recording lasts.", effets: { chat: "cat (meow)", chien: "dog (woof)", coq: "rooster (cock-a-doodle-doo)", mouton: "sheep (baa)", cheval: "horse (neigh)", cochon: "pig (oink)", oiseau: "bird (tweet)", grenouille: "frogs (ribbit)", loup: "wolf (howl)", pluie: "rain", vent: "wind", vagues: "sea (waves)", orage: "storm (thunder)", feu: "fire (crackle)", ruisseau: "stream", pet: "fart (toot!)" },
      tempo: "speed %1", tempoAide: "Changes the speed of the notes that follow.", tempos: { lent: "slow", normal: "normal", rapide: "fast", tres_rapide: "very fast" },
      transposer: "shift the notes by %1 semitones", transposerAide: "Moves all the following notes up (+) or down (−): 12 semitones make one octave.",
      volume: "volume %1", volumeAide: "Changes the volume of the notes that follow.", volumes: { doux: "soft", normal: "normal", fort: "loud" },
      accord: "play at the same time", accordAide: "The notes and sounds inside start together: a chord.",
      durees: { "0.25": "¼ beat", "0.5": "½ beat", 1: "1 beat", 2: "2 beats", 3: "3 beats", 4: "4 beats", 8: "8 beats" },
    },
    atelier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Jim" },
      avancer: "walk",
      avancerAide: "Jim walks one square forward.",
      jusqua: "repeat until the workbench",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["loose screw here", "vis"], ["short circuit ahead", "court_circuit"]],
      actions: {
        visser: { label: "tighten the screw", tooltip: "Tightens the loose screw on Jim’s square." },
      },
    },
    convoi: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach the group" },
      avancer: "walk",
      avancerAide: "T-Fox walks one square forward.",
      jusqua: "repeat until the shelter",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["friend here", "ami"], ["barricade ahead", "barricade"]],
      actions: {
        aider: { label: "help the friend", tooltip: "Helps the friend standing on T-Fox’s square." },
      },
    },
    mira: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Mira a shape" },
      avancer: "walk",
      avancerAide: "Mira walks one square forward.",
      jusqua: "repeat until the pencil",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["model here", "modele"], ["obstacle ahead", "obstacle"]],
      actions: {
        peindre: { label: "paint the square", tooltip: "Paints the square Mira is standing on." },
      },
    },
    coffre: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Matheo" },
      avancer: "walk",
      avancerAide: "Matheo walks one square forward.",
      jusqua: "repeat until the vault",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["digit here", "chiffre"], ["even digit", "pair"], ["odd digit", "impair"], ["digit 5 or more", "grand"], ["total reached", "assez"]],
      actions: {
        noter: { label: "note the digit", tooltip: "Adds the digit on this square to the total (once only)." },
      },
    },
    detecteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Anna" },
      avancer: "scroll",
      avancerAide: "Anna moves on to the next message.",
      jusqua: "repeat until the end of the feed",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["no source", "sans_source"], ["widely shared", "tres_partage"]],
      actions: {
        signaler: { label: "flag the message", tooltip: "Flags the message on Anna’s square as false." },
      },
    },
    cuisine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "write a recipe" },
      avancer: "walk",
      avancerAide: "Goki walks one square forward.",
      jusqua: "repeat until the table",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["healthy food here", "sain"], ["junk food here", "malbouffe"]],
      actions: {
        prendre: { label: "take the food", tooltip: "Puts the food on Goki’s square on the tray." },
      },
    },
    labyrinthe: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach John-Bot" },
      avancer: "roll",
      avancerAide: "John-Bot rolls one square forward.",
      jusqua: "repeat until the exit",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"]],
      actions: {  },
    },
    usine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Jim" },
      avancer: "move on",
      avancerAide: "The belt moves on.",
      jusqua: "repeat until the end of the belt",
      conditions: [["red piece", "rouge"], ["big piece", "grande"], ["broken piece", "casse"]],
      actions: {
        garder: { label: "keep the piece", tooltip: "Sends the piece to the “keep” bin." },
        rejeter: { label: "reject the piece", tooltip: "Sends the piece to the scrap bin." },
      },
      start: "%1 for each piece",
      startHelp: "The blocks below run once for each piece that reaches Jim.",
    },
    defense: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Farah" },
      avancer: "move",
      avancerAide: "Farah moves.",
      jusqua: "repeat until the end of the match",
      conditions: [["player in my lane", "ennemi_ici"], ["player above", "ennemi_haut"], ["player below", "ennemi_bas"], ["out of balls", "balles_vides"]],
      actions: {
        monter: { label: "move up", tooltip: "Farah moves up one lane." },
        descendre: { label: "move down", tooltip: "Farah moves down one lane." },
        tirer: { label: "shoot", tooltip: "Shoots at the nearest player in Farah’s lane (once per turn)." },
        recharger: { label: "reload", tooltip: "Refills Farah’s balls (it counts as the turn’s shot)." },
      },
      start: "%1 at every turn",
      startHelp: "The blocks below run once at every turn of the match.",
    },
    metier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Maya" },
      avancer: "weave",
      avancerAide: "Maya weaves.",
      jusqua: "repeat until the tapestry is done",
      conditions: [["thread is colored", "colore"], ["left neighbor is colored", "colore_gauche"], ["right neighbor is colored", "colore_droite"]],
      actions: {
        colorer: { label: "color the thread", tooltip: "The thread will be colored in the next row." },
        decolorer: { label: "uncolor the thread", tooltip: "The thread will not be colored in the next row." },
      },
      start: "%1 for each thread",
      startHelp: "The blocks below run for every thread of the row, at every generation.",
    },
    course: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Ronney" },
      avancer: "run",
      avancerAide: "Ronney runs one square forward.",
      jusqua: "repeat until the goal",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["danger ahead", "danger_devant"]],
      actions: {
        attendre: { label: "wait", tooltip: "Ronney stays still for one step (Atalanta moves on)." },
      },
    },
    semaine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Goki a day" },
      avancer: "go on",
      avancerAide: "The day goes on.",
      jusqua: "repeat until the end of the week",
      conditions: [["low energy", "energie_basse"], ["high energy", "energie_haute"], ["last day", "dernier_jour"]],
      actions: {
        manger: { label: "eat", tooltip: "Goki eats: +2 energy. Uses one of the day’s 3 slots." },
        dormir: { label: "sleep", tooltip: "Goki rests: +3 energy. Uses one slot." },
        sport: { label: "exercise", tooltip: "Goki exercises: −4 energy, +1 fitness. Needs at least 4 energy. Uses one slot." },
      },
      start: "%1 every day",
      startHelp: "The blocks below run once a day.",
    },
    circuit: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "program the board" },
      avancer: "go on",
      avancerAide: "The cycle goes on.",
      jusqua: "repeat until the cycles end",
      conditions: [["button pressed", "bouton_appuye"], ["it is dark", "il_fait_nuit"], ["LED is on", "led_allumee"]],
      actions: {
        allumer_led: { label: "turn the LED on", tooltip: "Powers the LED: it stays on until you turn it off." },
        eteindre_led: { label: "turn the LED off", tooltip: "Cuts the power to the LED." },
        sonner: { label: "sound the buzzer", tooltip: "The buzzer sounds during this cycle only." },
      },
    },
    jumeaux: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach the twins" },
      avancer: "run",
      avancerAide: "The hero runs one square forward.",
      jusqua: "repeat until both are at the goal",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["I am Ronney", "moi_ronney"], ["I am Farah", "moi_farah"], ["I am on a plate", "plaque_ici"], ["my friend is at the goal", "ami_au_but"], ["my friend is on a plate", "ami_sur_plaque"]],
      actions: {
        attendre: { label: "wait", tooltip: "The hero stays still for this turn." },
      },
      start: "%1 at every turn",
      startHelp: "The blocks below run at every turn, first for Ronney, then for Farah.",
    },
    chanteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach John-Bot a song" },
      avancer: "roll",
      avancerAide: "John-Bot rolls one square forward.",
      jusqua: "repeat until the stage",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["golden square here", "doree"], ["obstacle ahead", "obstacle"]],
      actions: {  },
    },
    monnaie: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Lina" },
      avancer: "walk",
      avancerAide: "Lina walks one square forward.",
      jusqua: "repeat until the counter",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["coin here", "piece"], ["the coin does not go over the price", "rentre"], ["small coin here", "centimes"], ["the amount is right", "paye"]],
      actions: { prendre: { label: "take the coin", tooltip: "Adds the coin or note on this square to what Lina pays." } },
    },
    aimants: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Ferro" },
      avancer: "move forward",
      avancerAide: "Ferro moves forward one square.",
      jusqua: "repeat until the station",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["iron or steel here", "metal"], ["magnet ahead", "aimant"], ["opposite pole ahead", "oppose"]],
      actions: {
        attirer: { label: "attract the object", tooltip: "The magnet attracts the object on Ferro’s square, if it is made of iron or steel." },
        retourner: { label: "flip the magnet", tooltip: "Changes the pole facing forward: north becomes south, south becomes north." },
      },
    },
    squelettes: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "assemble" },
      avancer: "go on",
      avancerAide: "Moves on to the next bone.",
      jusqua: "repeat until the skeleton is done",
      conditions: [],
      actions: {
        crane: { label: "add the skull", tooltip: "The skull protects the brain." },
        vertebre: { label: "add a vertebra", tooltip: "Vertebrae, one after the other, make the backbone, and the tail of many animals." },
        cote: { label: "add the ribs", tooltip: "The ribs protect the heart and lungs. In a fish, they are thin fish bones." },
        bras: { label: "add an arm (front leg)", tooltip: "Front limb: an arm for humans and monkeys, a front leg for the turtle." },
        jambe: { label: "add a leg (back leg)", tooltip: "Back limb: a leg for humans and monkeys, a back leg for the turtle." },
        nageoire: { label: "add a fin", tooltip: "A fish swims with fins, not with legs." },
        carapace: { label: "add the shell", tooltip: "Turtle: a shell joined to the ribs and backbone. Crab: a hard shell that is its skeleton, on the outside." },
        pince: { label: "add a claw", tooltip: "The crab’s two claws are part of its outer skeleton." },
        patte: { label: "add a jointed leg", tooltip: "A crab has eight jointed legs, covered by a hard shell." },
      },
    },
    prehistoire: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Oka" },
      avancer: "walk",
      avancerAide: "Oka walks one square forward.",
      jusqua: "repeat until the cave",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["flint here", "silex"], ["wood here", "bois"], ["berries here", "baies"], ["hearth here", "foyer"], ["wall to paint here", "paroi"]],
      actions: {
        ramasser: { label: "pick up", tooltip: "Picks up what is on Oka’s square: flint, wood or berries." },
        allumer: { label: "light the fire", tooltip: "On a hearth: Oka strikes the flint against a stone, and the sparks light the wood (one piece burns)." },
        peindre: { label: "paint the wall", tooltip: "Paints an animal on the cave wall, with colored earth." },
      },
    },
    donjon: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "teach Tilo" },
      avancer: "move forward",
      avancerAide: "Tilo moves one square forward.",
      jusqua: "repeat until the portal",
      conditions: [["path ahead", "devant"], ["path to the left", "gauche"], ["path to the right", "droite"], ["monster ahead", "monstre"], ["locked door ahead", "porte"], ["chest here", "coffre"], ["lever here", "levier"]],
      actions: {
        ouvrir: { label: "open", tooltip: "Opens the chest on Tilo’s square (it hides a key), or the door in front of him, with a key." },
        frapper: { label: "swing the sword", tooltip: "Tilo taps the monster in front of him with his wooden sword: the monster runs away." },
        activer: { label: "pull the lever", tooltip: "On a lever: raises every gate in the dungeon." },
      },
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
        canvasLabel: "The score: one row per track, one color per note",
      },
      code: { quand: "whenFlagClicked", note: "playNote", son: "playSound", silence: "rest", instrument: "setInstrument", tempo: "speed", transposer: "shift", volume: "volume", accord: "together", effet: "sound" },
      messages: {
        model: "Listen to the model",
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
    studio: {
      titre: "Free Studio",
      accroche: "Compose whatever you like: every note, drums, instruments, speed, volume and chords are here.",
      notions: ["free creation", "sequences", "in parallel"],
      page: {
        eyebrow: "Free Studio · Create",
        headline: "Compose freely",
        intro: "No mission here: put the blocks together however you like. Several “green flag” blocks play at the same time, and “play at the same time” makes chords.",
        canvasLabel: "The score: one line per track, one color per note",
      },
      messages: { libreJoue: "Played! Change your tune and play it again." },
    },
    atelier: {
      titre: "Jim’s Workshop",
      accroche: "Help Jim repair the machine: tighten every loose screw, and watch out for Buggster’s bugs.",
      notions: ["sequences", "debugging", "functions"],
      page: {
        eyebrow: "Jim’s Workshop · Coding mission",
        headline: "Program Jim",
        intro: "Put blocks under the green flag: Jim walks along the machine, tightens the loose screws and reaches the workbench. Buggster has messed up some programs: find the bug and fix it.",
        canvasLabel: "The workshop: Jim, the loose screws, the short circuits and the workbench",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", visser: "tightenScrew();" },
        arrivee: "atWorkbench()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", vis: "looseScrewHere()", court_circuit: "shortCircuitAhead()" },
      },
      messages: {
        running: "Jim is following your program…",
        reset: "Jim is back at the start.",
        win: "Well done, the machine is repaired!",
        crash: "Ouch! Jim bumped into a wall or a short circuit set by Buggster.",
        actionfail: "There is no loose screw on this square.",
        short: "Jim stopped before reaching the workbench. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `Jim is at the workbench, but ${left} screw${left > 1 ? "s are" : " is"} still loose.`,
      },
    },
    convoi: {
      titre: "The Convoy",
      accroche: "Lead your friends to the shelter: T-Fox leaves no one behind, even when Lord Me First blocks the way.",
      notions: ["loops", "conditions", "variables"],
      page: {
        eyebrow: "The Convoy · Coding mission",
        headline: "Program T-Fox",
        intro: "Put blocks under the green flag: T-Fox walks, turns and helps each friend who fell behind, then reaches the shelter. Nobody must be left behind!",
        canvasLabel: "The map: T-Fox, the friends to help, Lord Me First’s barricades and the shelter",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", aider: "helpFriend();" },
        arrivee: "atShelter()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", ami: "friendHere()", barricade: "barricadeAhead()" },
      },
      messages: {
        running: "T-Fox is following your program…",
        reset: "T-Fox is back at the start.",
        win: "Well done, nobody was left behind!",
        crash: "Ouch! T-Fox bumped into a wall or one of Lord Me First’s barricades.",
        actionfail: "There is no friend to help on this square.",
        short: "T-Fox stopped before reaching the shelter. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `T-Fox reached the shelter, but ${left} friend${left > 1 ? "s are" : " is"} still behind. Leave no one behind!`,
      },
    },
    mira: {
      titre: "Mira’s Workshop",
      accroche: "Draw with Mira’s turtle: paint the model square by square, with as few blocks as possible.",
      notions: ["loops", "functions", "planning"],
      page: {
        eyebrow: "Mira’s Workshop · Coding mission",
        headline: "Program Mira",
        intro: "Put blocks under the green flag: Mira walks and paints the squares of the dotted model, then ends on the pencil. Atalanta rushes without thinking: plan before you run, and use few blocks!",
        canvasLabel: "The drawing board: Mira, the dotted model, the painted squares and the pencil",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", peindre: "paintSquare();" },
        arrivee: "atPencil()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", modele: "modelHere()", obstacle: "obstacleAhead()" },
      },
      messages: {
        running: "Mira is following your program…",
        reset: "Mira is back at the start.",
        win: "Well done, the drawing is complete!",
        crash: "Ouch! Mira bumped into a wall or an obstacle.",
        actionfail: "This square is not part of the model: there is nothing to paint here.",
        short: "Mira stopped before reaching the pencil. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `Mira reached the pencil, but ${left} square${left > 1 ? "s" : ""} of the model ${left > 1 ? "are" : "is"} still unpainted.`,
      },
    },
    coffre: {
      titre: "The Number Vault",
      accroche: "Note the digits you meet and open the vault: the total must be exactly the code.",
      notions: ["arithmetic", "conditions", "logic"],
      page: {
        eyebrow: "The Number Vault · Coding mission",
        headline: "Program Matheo",
        intro: "Put blocks under the green flag: Matheo walks, notes digits and reaches the vault. The vault opens only if the total of the noted digits is exactly the code. 404-Evil Hacker’s firewalls block some passages.",
        canvasLabel: "The vault corridor: Matheo, the digits, the firewalls and the vault with its total and its code",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", noter: "noteDigit();" },
        arrivee: "atVault()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", chiffre: "digitHere()", pair: "isEven()", impair: "isOdd()", grand: "isFiveOrMore()", assez: "totalReached()" },
      },
      messages: {
        running: "Matheo is following your program…",
        reset: "Matheo is back at the start.",
        win: "Well done, the vault is open!",
        crash: "Ouch! Matheo bumped into a wall or a firewall.",
        actionfail: "Nothing to note here: there is no digit, or you already noted it.",
        short: "The vault stays closed. Matheo must reach it with a total exactly equal to the code.",
        targets: (left) => `The vault stays closed: ${left} more to go.`,
      },
    },
    detecteur: {
      titre: "The Detector",
      accroche: "Scroll through the feed and flag only the false messages: check the signs before you act.",
      notions: ["logic", "conditions", "loops"],
      page: {
        eyebrow: "The Detector · Coding mission",
        headline: "Program Anna",
        intro: "Put blocks under the green flag: Anna scrolls through the messages and flags the false ones. A “?” means no source, an arrow means widely shared. Careful: flagging a true message is a mistake!",
        canvasLabel: "The feed: Anna, the messages with their signs and the end of the feed",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", signaler: "flagMessage();" },
        arrivee: "atEndOfFeed()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", sans_source: "noSource()", tres_partage: "widelyShared()" },
      },
      messages: {
        running: "Anna is following your program…",
        reset: "Anna is back at the start.",
        win: "Well done, every false message is flagged!",
        crash: "Ouch! Anna bumped into a wall or one of Mr. Brain Thief’s screens.",
        actionfail: "This message must not be flagged: you flagged a true one!",
        short: "Anna stopped before the end of the feed. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `Anna reached the end, but ${left} false message${left > 1 ? "s" : ""} slipped through.`,
      },
    },
    cuisine: {
      titre: "Goki’s Kitchen",
      accroche: "Fill the tray with healthy food, leave the junk food and bring it all to the table.",
      notions: ["variables", "functions", "conditions"],
      page: {
        eyebrow: "Goki’s Kitchen · Coding mission",
        headline: "Program Goki",
        intro: "Put blocks under the green flag: Goki walks through the kitchen, takes the healthy food (green apples), leaves the junk food and brings everything to the table.",
        canvasLabel: "The kitchen: Goki, the healthy food, the junk food and the table",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", prendre: "takeFood();" },
        arrivee: "atTable()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", sain: "healthyHere()", malbouffe: "junkHere()" },
      },
      messages: {
        running: "Goki is following your program…",
        reset: "Goki is back at the start.",
        win: "Well done, the tray is balanced!",
        crash: "Ouch! Goki bumped into a wall.",
        actionfail: "That is not healthy food: Goki shouldn’t take it!",
        short: "Goki stopped before reaching the table. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `The table is set, but ${left} healthy item${left > 1 ? "s are" : " is"} still missing from the tray.`,
      },
    },
    labyrinthe: {
      titre: "The Blind Robot",
      accroche: "John-Bot can’t see the map and Dex keeps restarting the game: write one program that gets out of every maze.",
      notions: ["algorithms", "conditions", "loops"],
      page: {
        eyebrow: "The Blind Robot · Coding mission",
        headline: "Program John-Bot",
        intro: "Put blocks under the green flag: John-Bot rolls through the maze to the exit. But after each run Dex restarts the game with other mazes: your program must work in all of them, so write rules, not a route.",
        canvasLabel: "The maze: John-Bot, the walls and the exit portal",
      },
      code: {
        appels: { avancer: "roll();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();" },
        arrivee: "atExit()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()" },
      },
      messages: {
        running: "John-Bot is following your program…",
        reset: "John-Bot is back at the start.",
        win: "Well done, John-Bot gets out of every maze!",
        crash: "Ouch! John-Bot bumped into a wall.",
        actionfail: "—",
        short: "John-Bot stopped before the exit. Some blocks are missing, or they are in the wrong order. Dex may also have changed the maze!",
        targets: (left) => `John-Bot reached the exit, but ${left} thing${left > 1 ? "s are" : " is"} left.`,
      },
    },
    usine: {
      titre: "The Sorting Belt",
      accroche: "Pieces roll toward Jim: write the rule that keeps the good ones and rejects the others, whatever Buggster slips in.",
      notions: ["conditions", "logic", "variables"],
      page: {
        eyebrow: "The Sorting Belt · Coding mission",
        headline: "Program Jim",
        intro: "Your program runs once for each piece that reaches Jim. Look at the piece (red? big? broken?) and decide: keep it or reject it. A wrong sort stops the belt!",
        canvasLabel: "The belt: the pieces, Jim, Buggster and the two bins",
      },
      code: {
        appels: { garder: "keepPiece();", rejeter: "rejectPiece();" },
        arrivee: "atEndOfBelt()",
        conditions: { rouge: "isRed()", grande: "isBig()", casse: "isBroken()" },
      },
      messages: {
        running: "The belt is running…",
        reset: "The belt is back at the start.",
        win: "Well done, every piece is in the right bin!",
        crash: "Ouch! Something went wrong on the belt.",
        actionfail: "This piece has already been sorted: one decision per piece.",
        short: "The belt stopped before the end.",
        erreur: "Oops! A piece went into the wrong bin and the belt stopped.",
        oubli: "A piece went by without being sorted. Every piece must be kept or rejected.",
        targets: (left) => `${left} piece${left > 1 ? "s" : ""} left.`,
      },
    },
    defense: {
      titre: "Farah’s Defense",
      accroche: "LaZYY’s players walk slowly but surely toward the goal: write the rule that makes Farah react at every turn.",
      notions: ["events", "conditions", "priorities"],
      page: {
        eyebrow: "Farah’s Defense · Coding mission",
        headline: "Program Farah",
        intro: "Your program runs once at every turn: first LaZYY’s players move one column closer to the goal, then Farah reacts. She can move up or down a lane and take one shot per turn at the nearest player in her lane. If a player reaches the goal, you lose!",
        canvasLabel: "The pitch: lanes, Farah, LaZYY’s players and the goal",
      },
      code: {
        appels: { monter: "moveUp();", descendre: "moveDown();", tirer: "shoot();", recharger: "reload();" },
        arrivee: "matchOver()",
        conditions: { ennemi_ici: "playerInLane()", ennemi_haut: "playerAbove()", ennemi_bas: "playerBelow()", balles_vides: "outOfBalls()" },
      },
      messages: {
        running: "The match is on…",
        reset: "The pitch is back to the start.",
        win: "Well done, nobody scored!",
        crash: "Ouch! Farah ran into the edge of the pitch.",
        actionfail: "Nothing to shoot at in this lane, or the ball isn’t ready: one shot per turn.",
        short: "The match stopped too soon.",
        but: "Goal! One of LaZYY’s players reached the goal.",
        sansballe: "No balls left! Reload before you shoot.",
        targets: (left) => `${left} left.`,
      },
    },
    metier: {
      titre: "Maya’s Loom",
      accroche: "Weave a tapestry thread by thread: find the rule that reproduces Divi’s model.",
      notions: ["patterns", "logic", "rules"],
      page: {
        eyebrow: "Maya’s Loom · Coding mission",
        headline: "Program Maya",
        intro: "Your program runs for every thread of the row, at every generation: each thread looks at the row above (itself and its two neighbors) and decides whether it is colored in the next row. With no action a thread keeps its color, and the last action wins. Weave exactly the golden dotted model, or Divi’s fake copy wins!",
        canvasLabel: "The loom: the woven rows, the golden model, Maya and Divi",
      },
      code: {
        appels: { colorer: "colorThread();", decolorer: "uncolorThread();" },
        arrivee: "tapestryDone()",
        conditions: { colore: "isColored()", colore_gauche: "leftIsColored()", colore_droite: "rightIsColored()" },
      },
      messages: {
        running: "Maya is weaving…",
        reset: "The loom is back to the start.",
        win: "Well done, the tapestry matches the model!",
        crash: "—",
        actionfail: "—",
        short: "The tapestry is not the model: wrong threads are red, missing ones are outlined in red.",
        targets: (left) => `${left} left.`,
      },
    },
    course: {
      titre: "Racing Atalanta",
      accroche: "Cross the stadium without being caught: Atalanta is fast, so timing is everything.",
      notions: ["timing", "conditions", "loops"],
      page: {
        eyebrow: "Racing Atalanta · Coding mission",
        headline: "Program Ronney",
        intro: "Ronney crosses the stadium to the goal. Atalanta follows a patrol (the red numbers show where she is at each step: 0 is now) and moves one step every time Ronney moves, turns or waits. If they end up on the same square, or swap squares, Ronney is caught!",
        canvasLabel: "The stadium: Ronney, Atalanta’s numbered patrol and the goal",
      },
      code: {
        appels: { avancer: "run();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attendre: "wait();" },
        arrivee: "atGoal()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", danger_devant: "dangerAhead()" },
      },
      messages: {
        running: "Ronney is on the move…",
        reset: "Ronney is back at the start.",
        win: "Well done, Ronney reached the goal!",
        crash: "Ouch! Ronney bumped into a wall.",
        actionfail: "—",
        short: "Ronney stopped before the goal. Some blocks are missing, or they are in the wrong order.",
        pris: "Caught! Atalanta got Ronney: they ended up on the same square or swapped squares.",
        targets: (left) => `${left} left.`,
      },
    },
    semaine: {
      titre: "Goki’s Week",
      accroche: "Plan Goki’s days: eat, sleep and exercise with the right energy, while Dex tries to keep him up playing.",
      notions: ["variables", "conditions", "routines"],
      page: {
        eyebrow: "Goki’s Week · Coding mission",
        headline: "Program Goki",
        intro: "Your program is Goki’s typical day: it runs once a day, and variables remember things from one day to the next. Each morning Goki loses energy. He can do up to 3 activities a day: eat (+2 energy), sleep (+3) or exercise (−4 energy, +1 fitness). Reach the fitness goal without running out of energy!",
        canvasLabel: "Goki, his energy and fitness gauges, the days of the week and the three slots of the day",
      },
      code: {
        appels: { manger: "eat();", dormir: "sleep();", sport: "exercise();" },
        arrivee: "weekOver()",
        conditions: { energie_basse: "lowEnergy()", energie_haute: "highEnergy()", dernier_jour: "lastDay()" },
      },
      messages: {
        running: "The week has begun…",
        reset: "The week is back to the start.",
        win: "Well done, Goki had a great week!",
        crash: "Ouch! Something went wrong.",
        actionfail: "No time left today: only 3 activities a day.",
        short: "The week is over but the goal is not reached: Goki needs more fitness, or he has no energy left.",
        epuise: "Goki is exhausted: he started a day with no energy, or tried to exercise with less than 4.",
        courbature: "Sore muscles! Exercising two days in a row is too much.",
        targets: (left) => `${left} left.`,
      },
    },
    circuit: {
      titre: "Circuit",
      accroche: "Program a small electronic board: an LED, a buzzer, a button and a light sensor, just like with an Arduino.",
      notions: ["electronics", "conditions", "loop() cycle"],
      page: {
        eyebrow: "Circuit · Coding mission",
        headline: "Program the board",
        intro: "Your program is the board’s loop() function: it runs on every cycle, forever. The LED keeps its state from one cycle to the next (on until you turn it off); the buzzer only sounds during the cycle where you command it. At each cycle the button may be pressed and the sensor tells whether it is dark. Under the circuit, the strip shows in outline what the board must do and in solid what it does.",
        canvasLabel: "An electronic board with an LED, a buzzer, a button, a light sensor and the strip of cycles",
      },
      code: {
        appels: {"allumer_led": "ledOn();", "eteindre_led": "ledOff();", "sonner": "buzz();"},
        arrivee: "cyclesDone()",
        conditions: {"bouton_appuye": "buttonPressed()", "il_fait_nuit": "isDark()", "led_allumee": "ledIsOn()"},
      },
      messages: {
        running: "The board starts…",
        reset: "The board is back to the start.",
        win: "Well done, your circuit does exactly what it should!",
        crash: "Oops! Something went wrong.",
        short: "The cycles are not finished.",
        faux: "This cycle does not match what is asked: look at the red square in the strip.",
        targets: (left) => `Left: ${left}.`,
      },
    },
    circuits: {
      titre: "Circuit Lab",
      accroche: "A real simulator: place parts, draw wires and watch the current flow. Beware of LEDs burning out!",
      notions: ["electronics", "Ohm’s law", "simulation"],
      page: {
        eyebrow: "Circuit Lab · Mission",
        headline: "Build the circuit",
        intro: "Add parts with the buttons, move them, rotate them, then draw wires between their terminals by dragging a finger or the mouse from one point to another. The simulation runs live: the color of a wire shows its voltage (blue: 0 V, orange: the battery voltage) and the white dots show the current. Touch a part to measure it, change its value or open a switch. An LED without a resistor burns out!",
        canvasLabel: "Measuring screen: voltage and current of the chosen part",
      },
      messages: {
        zone: "Your circuit",
        moins: "Smaller value",
        plus: "Bigger value",
        zoneLabel: "Circuit building area",
        pivoter: "Rotate",
        supprimer: "Delete",
        fil: "Wire",
        ouvrir: "Open",
        fermer: "Close",
        composants: { pile: "Battery", resistance: "Resistor", led: "LED", ampoule: "Bulb", interrupteur: "Switch", buzzer: "Buzzer", condensateur: "Capacitor" },
        ajouter: (n) => `Add: ${n}`,
        composantsNb: "Parts",
        win: "Well done, your circuit does exactly what it should!",
        winTexte: (n, best, parfait) => parfait ? `Done with ${n} part${n > 1 ? "s" : ""}, the minimum!` : `Done with ${n} parts. It can be done with ${best}: can you find how?`,
        libre: "Free workshop: try anything you like!",
        pret: "Add parts, then connect them with wires.",
        reset: "The circuit is back to the start.",
        tientBon: "It works! Keep it like this for a moment…",
        causes: {
        surcharge: "Short circuit! The battery is overloaded: the current meets no part.",
        grille: "A part burned out: too much current. Add a resistor or change its value, then start again.",
        exige: "A part asked for in the instructions is missing.",
        allume: "Not quite: look at what is on or off.",
        fond: "The bulbs shine too weakly: they share the current.",
        courant: "The current is not in the right range: change the resistor value.",
        sonne: "The buzzer is not sounding: it needs current.",
        },
        leds: ["red", "yellow", "green", "blue"],
        mesure: "Touch a part to measure its voltage and current.",
        tension: "Voltage",
        courant: "Current",
        puissance: "Power",
        vueReelle: "Realistic view",
        vueSchema: "Diagram view",
      },
    },
    jumeaux: {
      titre: "The Twins",
      accroche: "Ronney and Farah run the same program, one after the other: make them cooperate to open the doors.",
      notions: ["cooperation", "conditions", "waiting"],
      page: {
        eyebrow: "The Twins · Coding mission",
        headline: "Program the twins",
        intro: "Ronney and Farah follow the same program: at every turn, Ronney runs all of it, then Farah does. Both must reach a golden circle. A plate opens the door of the same color as long as someone stands on it, so they must work together! If nobody moves during a whole turn, they are stuck.",
        canvasLabel: "The map: Ronney, Farah, the plates, the doors and the two goals",
      },
      code: {
        appels: { avancer: "run();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attendre: "wait();" },
        arrivee: "bothAtGoal()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", moi_ronney: "iAmRonney()", moi_farah: "iAmFarah()", plaque_ici: "onPlate()", ami_au_but: "friendAtGoal()", ami_sur_plaque: "friendOnPlate()" },
      },
      messages: {
        running: "The twins are on the move…",
        reset: "The twins are back at the start.",
        win: "Well done, both reached their goal!",
        crash: "Ouch! A hero bumped into a wall or a closed door.",
        actionfail: "—",
        short: "The twins stopped before reaching their goals. Some blocks are missing, or they are in the wrong order.",
        bloque: "Stuck! Nobody moved during a whole turn: someone is waiting for the other forever.",
        targets: (left) => `${left} left.`,
      },
    },
    chanteur: {
      titre: "The Singing Robot",
      accroche: "Cross the stage and play the exact melody with sound blocks: Divi imitates voices, and one wrong note makes her win.",
      notions: ["sound", "loops", "conditions"],
      page: {
        eyebrow: "The Singing Robot · Coding mission",
        headline: "Program John-Bot",
        intro: "John-Bot crosses the stage to Divi. On the way he must play the melody shown at the top (press “Listen to the model”) with the sound blocks. The right sounds in the right order, or Divi’s imitation wins!",
        canvasLabel: "The stage: John-Bot, the golden squares, Divi and the melody to play",
      },
      code: {
        appels: { avancer: "roll();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();" },
        arrivee: "atStage()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", doree: "goldenSquare()", obstacle: "obstacleAhead()" },
      },
      messages: {
        running: "John-Bot is on stage…",
        reset: "John-Bot is back at the start.",
        win: "Well done, the melody is perfect!",
        crash: "Ouch! John-Bot bumped into a wall.",
        actionfail: "—",
        short: "John-Bot stopped before the stage. Some blocks are missing, or they are in the wrong order.",
        faussenote: "Wrong melody! John-Bot reached the stage, but Divi heard a wrong or missing sound.",
        targets: (left) => `${left} left.`,
      },
    },
    monnaie: {
      titre: "Lina’s Shop",
      accroche: "Pay the exact price with coins and notes, in euros or another currency, and discover cents.",
      notions: ["money", "arithmetic", "conditions"],
      page: {
        eyebrow: "Lina’s Shop · Coding mission",
        headline: "Program Lina",
        intro: "Put blocks under the green flag: Lina picks up coins along the market street and must reach the counter with exactly the price. Every currency is split into smaller coins: 1 euro = 100 cents, 1 dollar = 100 cents, 1 rupee = 100 paise, and 1 bitcoin = 100 million satoshis. Choose your currency at the top of the picture.",
        canvasLabel: "The market street: Lina, the coins and notes, and the counter with what is paid and the price",
      },
      messages: {
        running: "Lina is following your program…",
        reset: "Lina is back at the start.",
        win: "Well done, the amount is exactly right!",
        crash: "Ouch! Lina bumped into a wall.",
        actionfail: "There is no coin to take on this square.",
        short: "Lina stopped before the counter. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `${left} thing${left > 1 ? "s" : ""} left to do.`,
        trop: "Too much money! The shopkeeper wants the exact price: Lina took one coin too many.",
        pasassez: "Not enough money: some coins are missing to pay the price.",
        unite: "Here you only pay with small coins, worth less than one unit (less than €1, $1…).",
      },
      etiquettes: { prix: "Price:", monnaie: "Currency" },
      devises: {
        EUR: { nom: "euro (€)", court: "c" },
        USD: { nom: "dollar ($)", court: "¢" },
        GBP: { nom: "pound sterling (£)", court: "p" },
        INR: { nom: "rupee (₹)", court: "paise" },
        RUB: { nom: "ruble (₽)", court: "kop." },
        AED: { nom: "dirham (AED)", court: "fils" },
        BTC: { nom: "bitcoin (₿)", court: "sat" },
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", prendre: "takeCoin();" },
        arrivee: "atCounter()",
        conditions: {
          devant: "pathAhead()",
          gauche: "pathLeft()",
          droite: "pathRight()",
          piece: "coinHere()",
          rentre: "coinFits()",
          centimes: "smallCoinHere()",
          paye: "exactAmount()",
        },
      },
    },
    aimants: {
      titre: "The Magnet Robot",
      accroche: "Ferro attracts iron and steel, but not aluminum or wood. And mind the poles: north and south attract, two matching poles push each other away.",
      notions: ["magnets", "conditions", "logic"],
      page: {
        eyebrow: "The Magnet Robot · Coding mission",
        headline: "Program Ferro",
        intro: "Put blocks under the green flag: with its magnet, Ferro picks up objects made of iron or steel (nails, paper clips), then reaches its station. A magnet does not attract aluminum, wood or plastic. Every magnet has two poles, north (red) and south (blue): two matching poles push each other away, two opposite poles attract and stick together.",
        canvasLabel: "Ferro’s path: the objects, the magnets lying there with their pole, and the charging station",
      },
      messages: {
        running: "Ferro is following your program…",
        reset: "Ferro is back at the start.",
        win: "Well done, Ferro sorted everything and reached its station!",
        crash: "Ouch! Ferro bumped into a wall.",
        actionfail: "The magnet attracts nothing here: it only attracts iron and steel, not aluminum, wood or plastic.",
        short: "Ferro stopped before its station. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `Ferro is at its station, but ${left} iron object${left > 1 ? "s are" : " is"} still waiting to be attracted.`,
        colle: "Clack! The two magnets stuck together: opposite poles attract. Flip your magnet before moving forward.",
      },
      poles: { N: "N", S: "S" },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attirer: "attract();", retourner: "flipMagnet();" },
        arrivee: "atStation()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", metal: "ironHere()", aimant: "magnetAhead()", oppose: "oppositePoleAhead()" },
      },
    },
    squelettes: {
      titre: "The Skeleton Museum",
      accroche: "Rebuild the skeleton of a human, a fish, a monkey, a turtle and a crab: each one has its own features.",
      notions: ["the body", "sequences", "loops"],
      page: {
        eyebrow: "The Skeleton Museum · Coding mission",
        headline: "Assemble the skeleton",
        intro: "Add the bones in order, from the head to the tail: the empty places are dotted. Vertebrae make the backbone. The fish has fins and fish bones, the monkey’s tail is made of vertebrae, the turtle’s ribs are joined to its shell… and the crab has no bones at all: its skeleton is on the outside!",
        canvasLabel: "The museum display case: the skeleton to rebuild, bone by bone",
      },
      messages: {
        running: "The bones are falling into place…",
        reset: "The display case is empty again.",
        win: "Well done, the skeleton is complete!",
        crash: "—",
        actionfail: "—",
        short: "The skeleton is not finished: some bones are missing.",
        targets: (left) => `${left} bone${left > 1 ? "s are" : " is"} still missing.`,
        mauvais: "That is not the right bone for this place. Look at the dotted place and the bone in red.",
        entrop: "One bone too many: this animal has no other bone here.",
        exo: "The crab has no bones inside! Its skeleton is on the outside: its hard shell (an exoskeleton).",
      },
      animaux: { humain: "The human", poisson: "The fish", singe: "The monkey", chimpanze: "The chimpanzee", tortue: "The turtle", crabe: "The crab" },
      code: {
        appels: {
          crane: "addSkull();",
          vertebre: "addVertebra();",
          cote: "addRibs();",
          bras: "addFrontLimb();",
          jambe: "addHindLimb();",
          nageoire: "addFin();",
          carapace: "addShell();",
          pince: "addClaw();",
          patte: "addLeg();",
        },
        arrivee: "skeletonDone()",
        conditions: {},
      },
    },
    prehistoire: {
      titre: "Oka’s Tribe",
      accroche: "Live in the Stone Age with Oka: gather flint, light the fire, paint the cave and get ready for winter.",
      notions: ["prehistory", "sequences", "variables"],
      page: {
        eyebrow: "Oka’s Tribe · Coding mission",
        headline: "Program Oka",
        intro: "A very long time ago, in the Stone Age, there was no metal and there were no shops. Put blocks under the green flag: Oka gathers flint and wood, lights the fire by striking flint against a stone (the sparks set the wood alight), paints animals on the cave walls, picks berries without touching the poisonous mushrooms, then goes back to the cave.",
        canvasLabel: "Oka’s land: flint, wood, berries, mushrooms, hearths, walls and the cave",
      },
      messages: {
        running: "Oka is following your program…",
        reset: "Oka is back at the start.",
        win: "Well done, the tribe is proud of Oka!",
        crash: "Ouch! Oka bumped into a rock.",
        actionfail: "Nothing to do here. To light the fire, Oka must be on a hearth with flint and wood.",
        short: "Oka stopped before the cave. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `Oka is at the cave, but ${left} thing${left > 1 ? "s are" : " is"} still left to do on the way.`,
        poison: "Stop! This mushroom is poisonous: you don’t pick it. Only pick the berries.",
        lourd: "Too heavy! Oka can only carry 3 pieces of wood: count them.",
        froid: "Not enough wood for the winter: Oka must bring 3 pieces back to the cave.",
      },
      code: {
        appels: {
          avancer: "walk();",
          tourner_gauche: "turnLeft();",
          tourner_droite: "turnRight();",
          ramasser: "pickUp();",
          allumer: "lightFire();",
          peindre: "paintWall();",
        },
        arrivee: "atCave()",
        conditions: {
          devant: "pathAhead()",
          gauche: "pathLeft()",
          droite: "pathRight()",
          silex: "flintHere()",
          bois: "woodHere()",
          baies: "berriesHere()",
          foyer: "hearthHere()",
          paroi: "wallHere()",
        },
      },
    },
    donjon: {
      titre: "Tilo’s Dungeon",
      accroche: "Explore an old dungeon with Tilo the fox: open the chests, find the keys, chase off the monsters and pull the levers.",
      notions: ["adventure", "conditions", "functions"],
      page: {
        eyebrow: "Tilo’s Dungeon · Coding mission",
        headline: "Program Tilo",
        intro: "Tilo, a young explorer fox, is visiting an old dungeon. Put blocks under the green flag: Tilo opens the chests (each one hides a key), opens the doors with those keys, chases off the moss monsters with his wooden sword, pulls the levers that raise the gates, then leaves through the portal.",
        canvasLabel: "The dungeon: Tilo, the chests, the doors, the monsters, the lever, the gates and the portal",
      },
      messages: {
        running: "Tilo is following your program…",
        reset: "Tilo is back at the start.",
        win: "Well done, Tilo is out of the dungeon!",
        crash: "Ouch! Tilo bumped into a wall, a locked door or a gate.",
        actionfail: "Nothing to do here: look at what is on Tilo’s square, or right in front of him.",
        short: "Tilo stopped before the portal. Some blocks are missing, or they are in the wrong order.",
        targets: (left) => `Tilo is at the portal, but ${left} chest${left > 1 ? "s are" : " is"} still closed.`,
        monstre: "Oops! Tilo walked onto a monster. Tap it with the sword first.",
        sanscle: "This door is locked and Tilo has no key: open a chest first.",
      },
      code: {
        appels: {
          avancer: "walk();",
          tourner_gauche: "turnLeft();",
          tourner_droite: "turnRight();",
          ouvrir: "open();",
          frapper: "swingSword();",
          activer: "pullLever();",
        },
        arrivee: "atPortal()",
        conditions: {
          devant: "pathAhead()",
          gauche: "pathLeft()",
          droite: "pathRight()",
          monstre: "monsterAhead()",
          porte: "lockedDoorAhead()",
          coffre: "chestHere()",
          levier: "leverHere()",
        },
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
        consigne: "A lantern is waiting to be lit. The dragon breathes fire straight ahead: turn it toward the lantern before breathing.",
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
        consigne: "The player can’t walk into the goal: they must shoot when the goal is straight ahead. Dribble to the corner, turn toward the goal, then shoot!",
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
        consigne: "No need to count the squares: repeat “if path ahead, fly, else turn right” until the ship docks.",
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
    studio: {
      "01-studio": {
        titre: "Free studio",
        consigne: "Your turn! All the music blocks are here. Try speed, volume, chords, or shift the notes to change their pitch.",
      },
    },
    musique: {
      "01-premieres-notes": {
        titre: "First notes",
        consigne: "Drag the “play note” block under the green flag and pick the note from the list. Play C, D, E, then click Run to listen.",
      },
      "02-au-clair-de-la-lune": {
        titre: "Au clair de la lune",
        consigne: "A famous French song! Some notes last longer: change their length in the block. Click “Listen to the model” to hear it.",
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
    atelier: {
      "01-une-vis-desserree": {
        titre: "A loose screw",
        consigne: "Jim must reach the workbench, but a screw is loose on the way. Walk onto it, drag “tighten the screw”, then keep going.",
      },
      "02-la-chaine-de-montage": {
        titre: "The assembly line",
        consigne: "Four screws, one after the other. Don’t write the same blocks four times: put them in a “repeat”.",
      },
      "03-la-vis-trop-tot": {
        titre: "Too early",
        consigne: "This program is already written, but Jim tightens the screw too early. Run it, see where Jim stands, then fix the blocks. The “Starting program” button brings it back.",
      },
      "04-la-boucle-trop-courte": {
        titre: "The short loop",
        consigne: "Jim goes round his loop one time too few. Find which number is wrong, then fix it.",
      },
      "05-le-mauvais-virage": {
        titre: "The wrong turn",
        consigne: "Jim turns the wrong way at the bend and bumps into the wall. Which block should you change?",
      },
      "06-la-condition-a-l-envers": {
        titre: "The upside-down condition",
        consigne: "This program should tighten every screw it meets and follow the corridor, but one test is the wrong way round. Run it and watch what Jim does.",
      },
      "07-la-vis-oubliee": {
        titre: "The forgotten screw",
        consigne: "The function “tighten_screw” should walk, tighten a screw and walk on, but one block is missing inside it. Fixing it once fixes all three calls.",
      },
      "08-le-grand-atelier": {
        titre: "The big workshop",
        consigne: "Screws everywhere, a corridor with bends and a short circuit set by Buggster. Use “repeat until the workbench”, “if loose screw here” and a choice of where to turn.",
      },
    },
    convoi: {
      "01-un-ami-en-retard": {
        titre: "A friend behind",
        consigne: "A friend is stuck on the way. Walk to them, drag “help the friend”, then lead everyone to the shelter.",
      },
      "02-deux-amis": {
        titre: "Two friends",
        consigne: "Two friends, same gesture: walk, help, walk. Put it in a “repeat”.",
      },
      "03-la-barricade": {
        titre: "The barricade",
        consigne: "Lord Me First blocked the corridor with a barricade. Take the side path, help your friend and reach the shelter. Left and right depend on where T-Fox is facing.",
      },
      "04-l-escalier-des-amis": {
        titre: "The staircase",
        consigne: "A friend on every step! Find the gesture that repeats (walk, help, turn right, walk, turn left) and repeat it.",
      },
      "05-un-oeil-sur-les-amis": {
        titre: "An eye on the friends",
        consigne: "You don’t know in advance where the friends are. Repeat “if friend here, help them” and walk until you reach the shelter.",
      },
      "06-le-labyrinthe-de-lord": {
        titre: "Lord Me First’s maze",
        consigne: "The convoy comes in from the right and has to follow the winding corridor. Combine “repeat until the shelter”, “if friend here” and a choice of where to turn.",
      },
      "07-le-compte-est-bon": {
        titre: "Counting the group",
        consigne: "Keep a variable “group” that counts the friends you helped: start at 0, add 1 each time and stop when the group has 3.",
      },
      "08-la-fonction-du-convoi": {
        titre: "The convoy function",
        consigne: "Write a function “join_friend” (walk, help, walk), then call it for each friend and finish at the shelter.",
      },
    },
    mira: {
      "01-le-premier-trait": {
        titre: "The first stroke",
        consigne: "Mira’s pencil paints the square she stands on. Walk onto the dotted square, paint it with “paint the square”, then reach the pencil.",
      },
      "02-la-ligne": {
        titre: "The line",
        consigne: "Five squares to paint in a row. Repeat “walk, paint” instead of writing it out five times.",
      },
      "03-l-escalier": {
        titre: "The staircase",
        consigne: "Draw the staircase: walk, paint, turn right, walk, paint, turn left. That gesture repeats! Atalanta rushes, so you only get 9 blocks.",
      },
      "04-le-carre": {
        titre: "The square",
        consigne: "Draw the outline of a square: four sides. Find what repeats and put it in a “repeat”.",
      },
      "05-le-grand-cadre": {
        titre: "The big frame",
        consigne: "A bigger square: each side is three squares to paint. Put a “repeat” inside another “repeat”.",
      },
      "06-trois-carres": {
        titre: "Three squares",
        consigne: "Write a function “draw_square” that paints a small square, then call it three times along the row.",
      },
      "07-le-carre-qui-deborde": {
        titre: "The square that goes too far",
        consigne: "Mira’s square doesn’t close: she forgets to turn and walks into the wall. Add the missing block.",
      },
    },
    coffre: {
      "01-le-premier-code": {
        titre: "The first code",
        consigne: "The vault needs the code 7. Walk onto the digits, note each one with “note the digit” (2 + 5), then reach the vault.",
      },
      "02-additionner": {
        titre: "Adding up",
        consigne: "The vault needs 15. All the digits are on the way: repeat “walk, note”.",
      },
      "03-sauter-les-pairs": {
        titre: "Skip the even digits",
        consigne: "Only the odd digits count: 1 + 3 + 5 + 7 = 16. Use “if odd digit”.",
      },
      "04-le-bon-total": {
        titre: "The right total",
        consigne: "Stop as soon as the total is enough: repeat until “total reached” (code 9), then step onto the vault.",
      },
      "05-impair-et-grand": {
        titre: "Odd and big",
        consigne: "The code 21 is made of the digits that are odd AND 5 or more. Combine two tests with “and”.",
      },
      "06-le-grand-coffre": {
        titre: "The big vault",
        consigne: "A winding corridor, a firewall and digits everywhere: note them all (code 20) and follow the corridor.",
      },
      "07-le-code-faux": {
        titre: "The wrong code",
        consigne: "The program adds up the even digits, but the vault needs the odd ones (code 16). Find the wrong test and fix it.",
      },
    },
    detecteur: {
      "01-le-premier-faux": {
        titre: "The first fake",
        consigne: "One message has a “?” and an arrow: it’s a fake. Scroll to it and drag “flag the message”.",
      },
      "02-le-fil": {
        titre: "The feed",
        consigne: "Fakes show up every other message. Repeat “scroll, flag, scroll”.",
      },
      "03-tout-n-est-pas-faux": {
        titre: "Not everything is fake",
        consigne: "A message with no source, or widely shared, is not necessarily fake: only flag the ones that are BOTH. Use “and”.",
      },
      "04-ou-bien-ou-bien": {
        titre: "One sign is enough",
        consigne: "This time any suspicious sign is enough: no source OR widely shared. Use “or”.",
      },
      "05-sans-source-mais-calme": {
        titre: "No source, but calm",
        consigne: "Flag the messages that have no source but are NOT widely shared. Use “and” with “not”.",
      },
      "06-le-grand-fil": {
        titre: "The big feed",
        consigne: "A long winding feed. Flag the messages with no source AND widely shared, and keep following the path.",
      },
      "07-le-filtre-troue": {
        titre: "The leaky filter",
        consigne: "The filter flags too many messages: it uses “or” where the rule says “and”. Fix it.",
      },
    },
    cuisine: {
      "01-le-premier-fruit": {
        titre: "The first fruit",
        consigne: "Goki has to bring a healthy apple to the table. Walk onto it, drag “take the food”, then go on.",
      },
      "02-le-panier": {
        titre: "The basket",
        consigne: "Three apples, evenly spaced. Repeat “walk, take, walk”.",
      },
      "03-pas-de-malbouffe": {
        titre: "No junk food",
        consigne: "Healthy food and junk food are mixed. Take only the healthy food: “if healthy food here, take it”.",
      },
      "04-les-portions": {
        titre: "The portions",
        consigne: "The tray holds 3 portions. Count them with a variable “portions”: start at 0, add 1 each time Goki takes food and stop at 3.",
      },
      "05-la-recette": {
        titre: "The recipe",
        consigne: "Write a recipe: a function “pick_food” (walk, take, turn right, walk, take, turn left). Then call it three times.",
      },
      "06-le-marche": {
        titre: "The market",
        consigne: "A long winding market with junk food on the way. Take only the healthy food and follow the path.",
      },
      "07-le-plat-incomplet": {
        titre: "The incomplete dish",
        consigne: "Goki takes the junk food and leaves the healthy food: the test is wrong. Fix it.",
      },
    },
    labyrinthe: {
      "01-deux-couloirs": {
        titre: "Two corridors",
        consigne: "Dex restarts the game with another corridor. Don’t count squares: roll while the path is clear, and turn right when it isn’t.",
      },
      "02-droite-ou-gauche": {
        titre: "Right or left",
        consigne: "The corridors now turn both ways. When the way ahead is blocked, look to your left: is there a path?",
      },
      "03-la-main-sur-le-mur": {
        titre: "A hand on the wall",
        consigne: "Real mazes have dead ends. The trick: keep a hand on the right wall. If there is a path on your right, take it; otherwise go straight; otherwise turn left.",
      },
      "04-les-grands-labyrinthes": {
        titre: "Huge mazes",
        consigne: "Dex made the mazes bigger, but the rule is the same. A short program is enough!",
      },
      "05-le-defi-du-jour": {
        titre: "The daily challenge",
        consigne: "Every day Dex builds new mazes. Your program must get out of all of them. Come back tomorrow: it will have to work again!",
      },
      "06-le-robot-qui-tourne": {
        titre: "The robot going in circles",
        consigne: "In some mazes John-Bot turns in circles. Find the bug: the rule looks at one side but turns to the other. Press “Starting program” to get it back.",
      },
      "partage": {
        titre: "A friend’s maze",
        consigne: "Someone drew this maze for you. Write a program that gets out of it, with as few blocks as possible!",
      },
    },
    usine: {
      "01-tout-garder": {
        titre: "Keep everything",
        consigne: "Jim’s program runs once for each piece. All these pieces are good: keep them all.",
      },
      "02-les-pieces-cassees": {
        titre: "Broken pieces",
        consigne: "Buggster slipped broken pieces onto the belt. Reject the broken ones and keep the others.",
      },
      "03-rouge-ou-grande": {
        titre: "Red or big",
        consigne: "Today’s rule: keep a piece if it is red OR big, and reject the rest. Combine the two conditions with an “or” block.",
      },
      "04-rouge-et-intacte": {
        titre: "Red and intact",
        consigne: "New rule: keep a piece only if it is red AND not broken. Use “and” and “not”.",
      },
      "05-les-trois-premieres": {
        titre: "The first three",
        consigne: "Only three pieces are needed: keep the first three that are not broken, then reject everything else. Count with a variable: it keeps its value from one piece to the next.",
      },
      "06-le-tri-de-buggster": {
        titre: "Buggster’s sorting",
        consigne: "Buggster changed the rule: good pieces are being rejected! The rule should be “red OR big”. Find the bug. Press “Starting program” to get it back.",
      },
    },
    defense: {
      "01-un-seul-couloir": {
        titre: "A single lane",
        consigne: "The players arrive in Farah’s lane. Shooting at nothing is a mistake: shoot only when there is a player in your lane.",
      },
      "02-haut-et-bas": {
        titre: "Up and down",
        consigne: "Now players come along the other lanes. Move toward them (“player above”, “player below”), then shoot.",
      },
      "03-tout-le-terrain": {
        titre: "The whole pitch",
        consigne: "Players arrive on several lanes at once. Two “if” in a row make Farah go back and forth! Do one thing per turn: shoot, otherwise move.",
      },
      "04-les-balles": {
        titre: "Balls",
        consigne: "Farah has only 3 balls. When she is out, she must reload (it takes the whole turn). Check before you shoot.",
      },
      "05-le-plan-de-lazyy": {
        titre: "LaZYY’s plan",
        consigne: "LaZYY’s program works on easy days, but not today: Farah goes back and forth when players are on both sides. Fix it. Press “Starting program” to get it back.",
      },
      "06-le-grand-match": {
        titre: "The big match",
        consigne: "Fast players, sleepy players (z z z), three lanes and only 3 balls. Combine everything you have learned!",
      },
    },
    metier: {
      "01-un-fil-colore": {
        titre: "A colored thread",
        consigne: "One thread is colored. Make the color travel to the right: a thread becomes colored when its left neighbor is.",
      },
      "02-dans-les-deux-sens": {
        titre: "In both directions",
        consigne: "Now the color spreads both ways, to the left and to the right. Combine two conditions.",
      },
      "03-le-fil-qui-s-eteint": {
        titre: "The fading thread",
        consigne: "In Divi’s model, a colored thread fades but colors its neighbors. A colored thread must lose its color, while a thread next to a colored one gets colored. The last action wins: mind the order!",
      },
      "04-le-triangle-de-divi": {
        titre: "Divi’s triangle",
        consigne: "A famous pattern: a thread is colored if exactly one of its two neighbors is. Two “if / else” blocks inside each other are enough.",
      },
      "05-la-copie-ratee": {
        titre: "The failed copy",
        consigne: "This program should weave Divi’s triangle, but it colors too much. Find the bug. Press “Starting program” to get it back.",
      },
      "06-le-tissage-chaotique": {
        titre: "The chaotic weaving",
        consigne: "The hardest pattern. A thread will be colored if exactly one of these is true: its left neighbor is colored; the thread itself or its right neighbor is colored. Use the official “if”, “or” and condition blocks.",
      },
    },
    course: {
      "01-le-feu-rouge": {
        titre: "Red light",
        consigne: "Atalanta crosses the corridor in the middle. The red numbers show when she is on each square (0 = now). Don’t run into her: wait for the right moment.",
      },
      "02-le-bon-moment": {
        titre: "The right moment",
        consigne: "Atalanta changes her rhythm each time (several patrols, one after the other). Don’t count the steps: ask “danger ahead?” and wait only when needed.",
      },
      "03-le-virage": {
        titre: "The turn",
        consigne: "Same idea, with a turn in the corridor. Check for danger first, then follow the corridor.",
      },
      "04-deux-passages": {
        titre: "Two crossings",
        consigne: "Atalanta now crosses in two places, one after the other. One short program is enough for every rhythm!",
      },
      "05-le-feu-vert": {
        titre: "Green light",
        consigne: "Ronney does the opposite of what he should: he runs when there is danger! Fix the program. Press “Starting program” to get it back.",
      },
    },
    semaine: {
      "01-une-journee-normale": {
        titre: "A normal day",
        consigne: "Goki loses energy every day. With nothing to eat and no sleep, he is exhausted by day 3. Give him a daily routine!",
      },
      "02-du-sport": {
        titre: "Exercise",
        consigne: "Goki wants to get fit: exercise on 3 of the 4 days. Order matters: exercise needs energy, so eat and sleep first.",
      },
      "03-garder-de-l-energie": {
        titre: "Saving energy",
        consigne: "A whole week of exercise! But every single day would exhaust Goki. Exercise only on days when his energy is high.",
      },
      "04-un-jour-sur-deux": {
        titre: "Every other day",
        consigne: "Doctor’s orders: no exercise two days in a row (sore muscles!). Goki must remember whether he exercised yesterday: use a variable.",
      },
      "05-le-planning-oublie": {
        titre: "The forgotten planning",
        consigne: "Goki’s planning exercises once, then forgets to reset its memory. Find the bug. Press “Starting program” to get it back.",
      },
    },
    circuit: {
      "01-la-premiere-led": {
        titre: "The first LED",
        consigne: "An LED is wired to the board. Turn it on, and it must stay on for the 4 cycles. The program repeats on every cycle.",
      },
      "02-le-clignotant": {
        titre: "The blinker",
        consigne: "The LED must blink: on, off, on… It keeps its state from one cycle to the next. Use “LED is on” to know where it stands.",
      },
      "03-le-bouton": {
        titre: "The button",
        consigne: "The LED must be on only while the button is pressed. When it is released, you must turn it off: it won’t do it by itself!",
      },
      "04-la-veilleuse-et-l-alarme": {
        titre: "The night light and the alarm",
        consigne: "The LED lights up when it is dark, and the buzzer sounds when the button is pressed. Two outputs, two conditions.",
      },
      "05-la-lampe-de-lecture": {
        titre: "The reading lamp",
        consigne: "The lamp lights up only if it is dark AND the button is pressed. Combine two conditions with “and”.",
      },
    },
    circuits: {
      "01-allume-l-ampoule": {
        titre: "Light the bulb",
        consigne: "A 3 V battery is already there. Place a bulb and connect it to the battery with wires: one wire from + to the bulb, another from the bulb to −.",
      },
      "02-l-interrupteur": {
        titre: "The switch",
        consigne: "Add a switch to the circuit to turn the bulb on and off. Touch it to open or close it.",
      },
      "03-proteger-la-led": {
        titre: "Protect the LED",
        consigne: "An LED lights up with little current (about 15 mA). On a 9 V battery it burns out by itself! Add a resistor to limit the current, and choose its value.",
      },
      "04-deux-led": {
        titre: "Two LEDs",
        consigne: "Light two LEDs with the 9 V battery and a single resistor. In series or in parallel, your choice!",
      },
      "05-en-parallele": {
        titre: "In parallel",
        consigne: "Light two bulbs at full power. Putting them one after the other makes them dim: give each its own path.",
      },
      "06-l-alarme": {
        titre: "The alarm",
        consigne: "Make the buzzer sound, but only when you decide: add a switch.",
      },
      "07-atelier-libre": {
        titre: "Free workshop",
        consigne: "Anything goes: battery, resistors, LEDs, bulbs, switches, buzzer and capacitors. Watch a capacitor charge through a resistor!",
      },
    },
    jumeaux: {
      "01-deux-couloirs": {
        titre: "Two corridors",
        consigne: "Ronney and Farah follow the same program at every turn. Each walks along their own corridor: they only advance while the path is clear.",
      },
      "02-la-porte": {
        titre: "The door",
        consigne: "A door blocks Ronney’s way. It stays open only while someone stands on the plate of the same color. Farah must stay on the plate until Ronney reaches the goal. Use “I am on a plate” and “my friend is at the goal”.",
      },
      "03-la-plaque-oubliee": {
        titre: "The forgotten plate",
        consigne: "Farah leaves the plate too early and the door closes on Ronney. Find the bug. Press “Starting program” to get it back.",
      },
      "04-la-chaine": {
        titre: "The chain",
        consigne: "Two plates, two doors: Ronney’s plate opens Farah’s door, and Farah’s plate opens Ronney’s door. Ronney must wait on his plate until Farah is on hers, and Farah must wait until Ronney is at the goal. You will need “I am Ronney”.",
      },
    },
    chanteur: {
      "01-do-re-mi": {
        titre: "Three notes",
        consigne: "Play the three notes of the model while crossing the stage: one note on each square, then roll on.",
      },
      "02-quatre-fois": {
        titre: "Four times",
        consigne: "The same note four times. Don’t write it four times: use a loop.",
      },
      "03-deux-notes": {
        titre: "Two notes",
        consigne: "Two notes, over and over. Put both notes inside the loop.",
      },
      "04-la-couleur-des-notes": {
        titre: "The color of the notes",
        consigne: "Golden squares play the first note of the model, the other squares the second one. Look at the square before you play.",
      },
      "05-le-sonar": {
        titre: "The sonar",
        consigne: "John-Bot beeps each time a wall blocks the way, then turns right. Use the sound effect block.",
      },
      "06-la-fausse-note": {
        titre: "The wrong note",
        consigne: "Divi swapped the notes in John-Bot’s program: golden squares and plain squares are the wrong way round. Find the bug. Press “Starting program” to get it back.",
      },
    },
    monnaie: {
      "01-cent-centimes": {
        titre: "A hundred cents",
        consigne: "Two 50-cent coins make 1 euro (and two 50-cent coins make 1 dollar). Take both coins with “take the coin”, then go to the counter.",
      },
      "02-cinq-pieces": { titre: "Five coins", consigne: "Five 20-cent coins: how much is that? Take them all with a “repeat”, then go to the counter." },
      "03-pas-trop": {
        titre: "Not one coin too many",
        consigne: "All the coins together are more than the price. Only take a coin if it does not go over the price: use “if the coin does not go over the price”.",
      },
      "04-le-compte-est-bon": {
        titre: "The amount is right",
        consigne: "Pick up coins until the amount is right (“repeat until” with “the amount is right”), then walk to the counter.",
      },
      "05-que-des-centimes": {
        titre: "Only small coins",
        consigne: "This shopkeeper only takes small coins, worth less than one unit: the cents. Take a coin only if it is a small coin AND it does not go over the price.",
      },
      "06-trop-de-pieces": {
        titre: "Too many coins",
        consigne: "Lina’s program takes every coin, and the shopkeeper says no: it’s too much! Find the bug to pay just the price. Press “Starting program” to get it back.",
      },
      "07-la-grande-rue": {
        titre: "The high street",
        consigne: "The street turns. Repeat until the counter: take the coin if it does not go over the price, move forward if the path is clear, otherwise turn right.",
      },
    },
    aimants: {
      "01-le-premier-clou": { titre: "The first nail", consigne: "An iron nail is lying on the path. Move up to it, use “attract the object”, then reach the station." },
      "02-les-trombones": { titre: "Paper clips", consigne: "Four steel paper clips, one after the other. Steel is attracted just like iron. Use “repeat”." },
      "03-pas-tout-est-en-fer": {
        titre: "Not everything is iron",
        consigne: "The can is aluminum, the plank is wood, the cap is plastic: the magnet does not attract them! Only attract iron and steel, with “if iron or steel here”.",
      },
      "04-repousser": {
        titre: "Push away",
        consigne: "A magnet lies on the path, with its south pole facing Ferro. Ferro’s magnet shows its north pole: north and south attract, they will stick together! Flip your magnet first, because two matching poles push each other away.",
      },
      "05-nord-ou-sud": {
        titre: "North or south?",
        consigne: "North and south magnets follow one another. Before each step, look: if the pole ahead is opposite to yours, flip your magnet. Every magnet will be pushed away.",
      },
      "06-le-grand-tri": {
        titre: "The big sort",
        consigne: "Objects and magnets, all mixed up! Repeat until the station: attract the iron, flip the magnet if an opposite pole is ahead, then move forward.",
      },
      "07-l-aimant-a-l-envers": {
        titre: "The magnet the wrong way round",
        consigne: "Ferro sticks to the very first magnet: its program checks the pole too late. Find the bug. Press “Starting program” to get it back.",
      },
    },
    squelettes: {
      "01-l-humain": {
        titre: "The human",
        consigne: "Add the bones from head to feet: the skull, three vertebrae for the backbone, the ribs, then the two arms and the two legs.",
      },
      "02-le-poisson": {
        titre: "The fish",
        consigne: "A fish has no arms or legs: it has fins. After the skull and a fin, its backbone repeats a vertebra and fish bones six times. A fin ends the tail. Use “repeat”.",
      },
      "03-le-singe": {
        titre: "The monkey",
        consigne: "A monkey looks like a human, with longer arms. And its tail? It is made of vertebrae: six more at the end of the backbone!",
      },
      "04-la-tortue": {
        titre: "The turtle",
        consigne: "A turtle has no separate ribs: they are joined to its shell, together with the backbone. Add the skull, two neck vertebrae, the shell, the four legs, then three vertebrae for the tail.",
      },
      "05-le-crabe": {
        titre: "The crab",
        consigne: "A crab has no bones inside: its skeleton is on the outside, it is its hard shell. Add the shell, the two claws, then its eight jointed legs.",
      },
      "06-le-chimpanze": {
        titre: "The chimpanzee",
        consigne: "This program builds a monkey… but the chimpanzee is an ape: it has no tail! Find the bug. Press “Starting program” to get it back.",
      },
    },
    prehistoire: {
      "01-le-premier-silex": {
        titre: "The first flint",
        consigne: "Flint is a very hard stone: by chipping it, the tribe makes sharp tools. Walk to the flint, pick it up, then go back to the cave.",
      },
      "02-le-fagot": { titre: "The bundle of wood", consigne: "Four pieces of wood for the fire, one after the other. Use “repeat”." },
      "03-le-feu": { titre: "The fire", consigne: "To light the fire, you need flint and wood. Pick them up, then use “light the fire” on the hearth." },
      "04-la-grotte-peinte": {
        titre: "The painted cave",
        consigne: "Prehistoric people painted animals on cave walls, with colored earth. Paint the three walls: the move repeats.",
      },
      "05-la-cueillette": {
        titre: "Berry picking",
        consigne: "Berries and mushrooms on the path. Careful, these mushrooms are poisonous! Only pick the berries, with “if berries here”.",
      },
      "06-l-hiver": {
        titre: "Winter",
        consigne: "Winter is coming: bring 3 pieces of wood back to the cave. Oka cannot carry more, and the wood is never in the same place. Count it with a variable: only pick up if there is wood here AND you carry fewer than 3.",
      },
      "07-le-feu-qui-ne-prend-pas": {
        titre: "The fire won’t light",
        consigne: "The fire does not light: something is missing. Run the program, look at what Oka carries, then fix it. Press “Starting program” to get it back.",
      },
    },
    donjon: {
      "01-le-premier-coffre": {
        titre: "The first chest",
        consigne: "Every chest hides a key. Go to the chest and open it, then use “open” again facing the door: the key opens it. Then head for the portal.",
      },
      "02-l-epee-de-bois": {
        titre: "The wooden sword",
        consigne: "Three moss monsters block the corridor. Don’t walk onto them: tap them with the sword first (“swing the sword” aims at the square in front of Tilo). The move repeats.",
      },
      "03-le-levier": { titre: "The lever", consigne: "A gate blocks the way to the portal. Pull the lever to raise it, then take the right path." },
      "04-la-salle-aux-tresors": { titre: "The treasure room", consigne: "Chests, but not on every tile! Move square by square and only open when there is a chest: use “if”." },
      "05-le-couloir-des-surprises": {
        titre: "The corridor of surprises",
        consigne: "The corridor changes on every try: chests, doors and monsters are never in the same place. One program must work everywhere: at each step, look at what is there and react.",
      },
      "06-le-geste-du-gardien": {
        titre: "The guardian’s move",
        consigne: "Three identical rooms: a monster, a chest, a door. Teach Tilo the move only once (a function), then call it three times.",
      },
      "07-le-donjon-a-l-envers": {
        titre: "The topsy-turvy dungeon",
        consigne: "This program has two bugs: Tilo walks onto the monster, then turns the wrong way. Find them and fix them. Press “Starting program” to get it back.",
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
    "l-equipe-techeroes": {
      titre: "The TecHeroes team",
      description: "Six heroes, six ideas: lead the friends, paint, add up, spot the fakes, cook and repair. A path across the new universes, ending with a bug to fix.",
    },
    "nouvelles-facons-de-coder": {
      titre: "New ways to code",
      description: "Not just walking: sort on a belt, react at every turn, remember from day to day, weave patterns, share a program between two heroes and play music. Nine worlds, nine ways to think.",
    },
    "les-sciences": {
      titre: "Science in blocks",
      description: "Coins and cents, magnets, animal skeletons and life in the Stone Age: discover the world while you code.",
    },
  },
  // liens extérieurs de l'accueil
  liens: {
  },
};

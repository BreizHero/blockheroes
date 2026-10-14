// Français. Chaque langue est un fichier comme celui-ci (src/langues/<code>.js), avec exactement la même structure :
// copier ce fichier (ou en.js) pour ajouter une langue, puis traduire les textes.
// Les clés (noms à gauche, identifiants de niveaux, valeurs comme "devant" dans les conditions) ne se traduisent pas.

const ordinalFr = (n) => (n === 1 ? "1re" : `${n}e`);

export default {
  code: "fr",
  nom: "Français",
  direction: "ltr",
  // interface commune (accueil, boutons, messages)
  ui: {
    ready: "Assemble tes blocs, puis clique sur Exécuter.",
    empty: "Attache des blocs sous « quand le drapeau vert est cliqué ».",
    stopped: "Programme arrêté. Modifie tes blocs et réessaie.",
    run: "Exécuter",
    stop: "Arrêter",
    reset: "Recommencer",
    back: "← Tous les jeux",
    program: "Ton programme",
    blocks: "blocs",
    levels: "Niveaux",
    stage: "Le terrain",
    codeSummary: "Voir mon code en JavaScript",
    codeHelp: "Chaque bloc correspond à une ligne de vrai code. Le voilà écrit comme un développeur l’écrirait.",
    pythonSummary: "Voir mon code en Python",
    pythonHelp: "Le même programme écrit en Python : l’indentation (les espaces en début de ligne) montre quels blocs sont dans une boucle ou une condition.",
    winDialog: "Niveau réussi",
    stay: "Rester ici",
    next: "Niveau suivant",
    starsLabel: (n) => `${n} étoiles sur 3`,
    levelLabel: (i, title, done) => `Niveau ${i} : ${title}${done ? ", réussi" : ""}`,
    boucle: "Le programme tourne en rond : il n’arrive jamais au bout.",
    levelNum: (i, n) => `Niveau ${i} sur ${n}`,
    winTitle: (last) => (last ? "Tu as fini tous les niveaux !" : "Bravo !"),
    winText: (n, best, perfect) => perfect
      ? `Programme parfait : ${n} bloc${n > 1 ? "s" : ""}, c’est la solution la plus courte. Voici ton code écrit en JavaScript :`
      : `Réussi avec ${n} blocs. On peut le faire en ${best} blocs : sauras-tu trouver comment ? Voici ton code écrit en JavaScript :`,
    emptyCode: "// Ton programme est vide pour l’instant.\n",
    emptyPython: "# Ton programme est vide pour l’instant.\n",
    departBtn: "Programme de départ",
    departRestored: "Le programme avec le bug est revenu. Lance-le et cherche ce qui cloche.",
    // accueil
    homeEyebrow: "Apprendre à coder avec des blocs",
    homeIntro: "Choisis ton héros. Dans chaque jeu, tu assembles des blocs pour lui donner des instructions : avancer, tourner, répéter, décider.",
    play: "Jouer",
    continue: "Continuer",
    progress: (d, n) => `${d} / ${n} niveaux réussis`,
    cardLabel: (title, d, n) => `${title} : ${d} niveaux réussis sur ${n}`,
    language: "Langue",
    // parcours
    parcoursSection: "Suivre un parcours",
    parcoursIntro: "Des niveaux choisis dans plusieurs univers, dans le bon ordre.",
    universSection: "Tous les univers",
    parcoursEyebrow: "Parcours",
    parcoursProgress: (d, n) => `${d} / ${n} étapes réussies`,
    parcoursLabel: (titre, i, n) => `Parcours ${titre} · étape ${i} sur ${n}`,
    backParcours: "← Le parcours",
    nextStep: "Étape suivante",
    winParcours: "Parcours terminé, bravo !",
    stepDone: "réussie",
    start: "Commencer",
    notions: { sequence: "séquence", orientation: "s’orienter", duree: "durées", boucle: "boucle", motif: "motif qui se répète", action: "agir", condition: "condition", imbrication: "conditions imbriquées", parallele: "en même temps", etat: "instruments", creation: "création libre", debogage: "débogage", variable: "variable", fonction: "fonction" },
    credit: "BlockHeroes · Éditeur de blocs : Blockly (licence Apache 2.0), non modifié. Dessins, niveaux et code des jeux originaux.",
  },
  // libellés de tous les blocs : communs, puis vocabulaire de chaque jeu (blocs maison et blocs officiels de Blockly)
  blocs: {
    communs: {
      start: "quand %1 est cliqué", flag: "drapeau vert", startHelp: "Le programme commence ici.",
      left: "tourner à gauche ↺", leftHelp: "Pivote d’un quart de tour vers la gauche.",
      right: "tourner à droite ↻", rightHelp: "Pivote d’un quart de tour vers la droite.",
      repeat: "répéter %1 fois %2 %3", repeatHelp: "Refait les blocs à l’intérieur ce nombre de fois.",
      untilHelp: "Refait les blocs à l’intérieur jusqu’à l’arrivée.",
      if: "si %1 alors %2 %3", ifHelp: "Fait les blocs à l’intérieur seulement si la condition est vraie.",
      ifElse: "si %1 alors %2 %3 sinon %4 %5", ifElseHelp: "Choisit entre deux suites de blocs selon la condition.",
      atGoal: "à l’arrivée", conditionHelp: "Un test vrai ou faux sur le héros et la carte, à brancher dans un « si » ou une boucle.",
    },
    crabe: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre au crabe" },
      avancer: "avancer",
      avancerAide: "Le crabe avance d’une case.",
      jusqua: "répéter jusqu’à l’abri",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["coquillage ici", "coquillage"]],
      actions: { ramasser: { label: "ramasser le coquillage", tooltip: "Ramasse le coquillage sur la case du crabe." } },
    },
    labo: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre au crabe" },
      avancer: "avancer",
      avancerAide: "Le crabe avance d’une case.",
      jusqua: "répéter jusqu’à l’abri",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["coquillage ici", "coquillage"]],
      actions: { ramasser: { label: "ramasser le coquillage", tooltip: "Ramasse le coquillage sur la case du crabe." } },
    },
    dragon: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre au dragon" },
      avancer: "voler",
      avancerAide: "Le dragon vole d’une case droit devant lui.",
      jusqua: "répéter jusqu’au nid",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["lanterne devant", "lanterne"]],
      actions: { souffler: { label: "souffler du feu", tooltip: "Allume la lanterne placée juste devant le dragon." } },
    },
    football: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "nouvelle action" },
      avancer: "dribbler",
      avancerAide: "Le joueur avance d’une case avec le ballon.",
      jusqua: "répéter jusqu’au but",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["but en vue", "but"], ["coéquipier en vue", "coequipier"]],
      actions: {
        passer: { label: "faire une passe", tooltip: "Passe le ballon au coéquipier en ligne droite devant, qui le renvoie." },
        tirer: { label: "tirer au but", tooltip: "Tire droit devant : ça marche si le but est en ligne droite, sans obstacle." },
      },
    },
    espace: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre au vaisseau" },
      avancer: "voler",
      avancerAide: "Le vaisseau avance d’une case.",
      jusqua: "répéter jusqu’à l’amarrage",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["cristal ici", "cristal"], ["mine devant", "mine"]],
      actions: { ramasser: { label: "ramasser le cristal", tooltip: "Ramasse le cristal sur la case du vaisseau." } },
    },
    musique: {
      note: "jouer la note %1 pendant %2", noteAide: "Joue une note avec l’instrument choisi.",
      son: "jouer %1 pendant %2", sonAide: "Joue un son de batterie.",
      silence: "silence pendant %1", silenceAide: "Ne joue rien pendant ce temps.",
      instrument: "instrument %1", instrumentAide: "Choisit l’instrument des notes suivantes de cette piste.",
      notes: { sol_grave: "sol grave", la_grave: "la grave", si_grave: "si grave", do: "do", re: "ré", mi: "mi", fa: "fa", sol: "sol", la: "la", si: "si", do_aigu: "do aigu" },
      sons: { boum: "boum (grosse caisse)", tchak: "tchak (caisse claire)", tss: "tss (charleston)", clap: "clap" },
      instruments: { piano: "piano", synthe: "synthé", xylophone: "xylophone", basse: "basse" },
      durees: { "0.5": "½ temps", 1: "1 temps", 2: "2 temps", 4: "4 temps" },
    },
  },
  // textes de chaque jeu (titre, libellés des blocs, noms des fonctions JavaScript, messages)
  jeux: {
    crabe: {
      titre: "Crabe Codeur",
      accroche: "Guide le crabe à travers le récif jusqu’à son anémone, en ramassant les coquillages.",
      notions: ["séquences", "boucles", "conditions"],
      page: {
        eyebrow: "Crabe Codeur · Mission de code",
        headline: "Programme le crabe",
        intro: "Assemble des blocs sous le drapeau vert, puis lance ton programme : le crabe suit tes instructions une par une.",
        canvasLabel: "Le récif : le crabe, son chemin et son anémone",
      },
      code: {
        appels: { avancer: "avancer();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", ramasser: "ramasser();" },
        arrivee: "abriAtteint()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", coquillage: "coquillageIci()" },
      },
      messages: {
        running: "Le crabe suit ton programme…",
        reset: "Le crabe est revenu au départ.",
        win: "Bravo, le crabe est rentré chez lui !",
        crash: "Aïe ! Le crabe s’est cogné contre le corail. Regarde où il était quand il s’est arrêté.",
        actionfail: "Il n’y a pas de coquillage à ramasser sur cette case.",
        short: "Le crabe s’est arrêté avant son anémone. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `Le crabe est rentré, mais il reste ${left} coquillage${left > 1 ? "s" : ""} à ramasser.`,
      },
    },
    labo: {
      titre: "Labo des blocs",
      accroche: "Essaie un par un les blocs officiels de Blockly : boucles, logique, nombres, variables, procédures et listes.",
      notions: ["boucles", "logique", "variables", "procédures"],
      page: {
        eyebrow: "Labo des blocs · Banc d’essai",
        headline: "Essaie les blocs",
        intro: "Chaque niveau présente un bloc officiel. Glisse-le dans ton programme, puis lance-le.",
        canvasLabel: "Le récif d’essai : le crabe, son chemin et son anémone",
      },
      code: {
        appels: { avancer: "avancer();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", ramasser: "ramasser();" },
        arrivee: "abriAtteint()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", coquillage: "coquillageIci()" },
      },
      messages: {
        running: "Le crabe suit ton programme…",
        reset: "Le crabe est revenu au départ.",
        win: "Bravo, le crabe est rentré chez lui !",
        crash: "Aïe ! Le crabe s’est cogné contre le corail. Regarde où il était quand il s’est arrêté.",
        actionfail: "Il n’y a pas de coquillage à ramasser sur cette case.",
        short: "Le crabe s’est arrêté avant son anémone. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `Le crabe est rentré, mais il reste ${left} coquillage${left > 1 ? "s" : ""} à ramasser.`,
      },
    },
    dragon: {
      titre: "Le petit dragon",
      accroche: "Fais voler le petit dragon jusqu’à son nid et allume toutes les lanternes de son souffle de feu.",
      notions: ["séquences", "boucles", "conditions", "agir devant soi"],
      page: {
        eyebrow: "Le petit dragon · Mission de code",
        headline: "Programme le dragon",
        intro: "Assemble des blocs sous le drapeau vert : le dragon vole, tourne et souffle du feu pour allumer les lanternes avant de rentrer au nid.",
        canvasLabel: "Le ciel du dragon : les montagnes, les lanternes et son nid",
      },
      code: {
        appels: { avancer: "voler();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", souffler: "soufflerDuFeu();" },
        arrivee: "nidAtteint()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", lanterne: "lanterneDevant()" },
      },
      messages: {
        running: "Le dragon suit ton programme…",
        reset: "Le dragon est revenu au départ.",
        win: "Bravo, le dragon est rentré au nid !",
        crash: "Aïe ! Le dragon s’est cogné. Il ne peut traverser ni les montagnes ni les lanternes.",
        actionfail: "Le dragon a soufflé dans le vide : il n’y a pas de lanterne juste devant lui.",
        short: "Le dragon s’est arrêté avant son nid. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `Le dragon est rentré, mais il reste ${left} lanterne${left > 1 ? "s" : ""} à allumer.`,
      },
    },
    football: {
      titre: "Football",
      accroche: "Dribble entre les défenseurs, fais des passes à tes coéquipiers et marque en tirant au but.",
      notions: ["séquences", "boucles imbriquées", "conditions", "voir loin"],
      page: {
        eyebrow: "Football · Mission de code",
        headline: "Programme le joueur",
        intro: "Assemble des blocs sous le drapeau vert : le joueur dribble, tourne, fait des passes et tire au but quand il le voit.",
        canvasLabel: "Le terrain : le joueur, les défenseurs, les coéquipiers et le but",
      },
      code: {
        appels: { avancer: "dribbler();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", passer: "faireUnePasse();", tirer: "tirerAuBut();" },
        arrivee: "butMarque()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", but: "butEnVue()", coequipier: "coequipierEnVue()" },
      },
      messages: {
        running: "Le joueur suit ton programme…",
        reset: "Le joueur est revenu au coup d’envoi.",
        win: "BUUUT ! Bien joué !",
        crash: "Aïe ! Le joueur a percuté un défenseur ou il est sorti du terrain.",
        actionfail: "Raté ! Le ballon part tout droit : le coéquipier ou le but doit être en ligne droite devant, sans obstacle.",
        short: "Le match est fini, mais le joueur n’a pas marqué. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `But ! Mais ${left} coéquipier${left > 1 ? "s n’ont" : " n’a"} pas reçu de passe.`,
      },
    },
    espace: {
      titre: "Mission Cosmos",
      accroche: "Guide le petit vaisseau entre les astéroïdes pour rejoindre le robot, en ramassant les cristaux et en évitant les mines.",
      notions: ["séquences", "boucles", "conditions", "débogage"],
      page: {
        eyebrow: "Mission Cosmos · Mission de code",
        headline: "Programme le vaisseau",
        intro: "Assemble des blocs sous le drapeau vert : le petit vaisseau vole, tourne et ramasse des cristaux pour rejoindre le robot qui l’attend, sans toucher un astéroïde ni une mine.",
        canvasLabel: "L’espace : le vaisseau, les astéroïdes, les mines, les cristaux et le robot",
      },
      code: {
        appels: { avancer: "voler();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", ramasser: "ramasserCristal();" },
        arrivee: "amarrageAtteint()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", cristal: "cristalIci()", mine: "mineDevant()" },
      },
      messages: {
        running: "Le vaisseau suit ton programme…",
        reset: "Le vaisseau est revenu au départ.",
        win: "Bravo, le robot est sauvé !",
        crash: "Boum ! Le vaisseau a heurté un astéroïde ou une mine. Regarde où il était quand il s’est arrêté.",
        actionfail: "Il n’y a pas de cristal à ramasser sur cette case.",
        short: "Le vaisseau s’est arrêté avant d’atteindre le robot. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `Le robot est sauvé, mais il reste ${left} cristal${left > 1 ? "aux" : ""} à ramasser.`,
      },
    },
    musique: {
      titre: "Studio musique",
      accroche: "Compose ta musique avec des blocs : notes, batterie, instruments, et plusieurs pistes qui jouent ensemble.",
      notions: ["séquences", "boucles", "en parallèle"],
      page: {
        eyebrow: "Studio musique · Mission de code",
        headline: "Compose ta musique",
        intro: "Chaque bloc joue une note ou un son, l’un après l’autre. Plusieurs blocs « drapeau vert » jouent en même temps, comme les musiciens d’un groupe.",
        canvasLabel: "La partition : une ligne par piste, une couleur par note",
      },
      code: { quand: "quandDrapeauClique", note: "jouerNote", son: "jouerSon", silence: "silence", instrument: "instrument" },
      messages: {
        model: "Écouter le modèle",
        modelPlaying: "Écoute bien le modèle…",
        running: "Ta musique joue…",
        reset: "Musique arrêtée.",
        win: "Bravo, c’est exactement ça !",
        winLibre: "Belle composition !",
        vide: "Ta musique est vide : ajoute des blocs sous le drapeau vert.",
        tropDeBlocs: (max) => `Tu as droit à ${max} blocs au maximum. Cherche ce qui se répète !`,
        tropLong: "Ta musique est trop longue : réduis le nombre de répétitions.",
        court: (manque) => `Ta musique doit durer au moins 8 temps : il manque ${manque} temps.`,
        pistes: (attendues, jouees) => `Il faut ${attendues} pistes qui jouent en même temps, ta musique en a ${jouees}. Ajoute un bloc « quand le drapeau vert est cliqué ».`,
        note: (i, attendu, joue) => `La ${ordinalFr(i)} note devrait être ${attendu}, ta musique joue ${joue}.`,
        manque: (i, attendu) => `Il manque la suite : la ${ordinalFr(i)} note devrait être ${attendu}.`,
        enTrop: (i) => `Il y a des notes en trop à partir de la ${ordinalFr(i)}.`,
        instrument: (nom) => `Les notes sont justes, mais cette piste doit être jouée par : ${nom}.`,
        unePiste: "Une des pistes ne correspond pas. ",
        silenceNom: "un silence",
        pendant: (nom, duree) => `${nom} (${duree})`,
        vide2: "Ta musique apparaîtra ici",
        piste: (i) => `${i}`,
        pasDeSon: "Le son n’est pas disponible sur cet appareil, mais la partition s’affiche.",
      },
    },
  },
  // titre et consigne de chaque niveau
  niveaux: {
    crabe: {
      "01-premiers-pas": {
        titre: "Premiers pas",
        consigne: "Le crabe veut rentrer dans son anémone. Glisse le bloc « avancer » sous le bloc jaune, autant de fois qu’il faut, puis clique sur Exécuter.",
      },
      "02-le-virage": {
        titre: "Le virage",
        consigne: "Le chemin tourne ! Le crabe pivote sur place. Attention : sa gauche et sa droite dépendent de la direction où il regarde.",
      },
      "03-zigzag": {
        titre: "Zigzag",
        consigne: "Un chemin en escalier. Combien de blocs te faut-il pour arriver en bas ?",
      },
      "04-repeter": {
        titre: "Répéter",
        consigne: "Ce chemin est très long et tu n’as droit qu’à 3 blocs. Le bloc orange « répéter » refait plusieurs fois ce qu’il contient.",
      },
      "05-l-escalier": {
        titre: "L’escalier",
        consigne: "Tu as vu un motif dans le niveau Zigzag ? Mets-le dans un « répéter » : 7 blocs suffisent pour ce grand escalier.",
      },
      "06-les-coquillages": {
        titre: "Les coquillages",
        consigne: "Ramasse tous les coquillages avant d’entrer dans l’anémone. Cherche ce qui se répète !",
      },
      "07-le-tourbillon": {
        titre: "Le tourbillon",
        consigne: "Le crabe doit décider seul. « répéter jusqu’à l’abri » continue jusqu’à l’arrivée, et « si … sinon » lui fait choisir : avancer s’il y a un chemin devant, tourner sinon.",
      },
      "08-le-labyrinthe": {
        titre: "Le labyrinthe",
        consigne: "Cette fois le chemin tourne dans les deux sens. Le crabe regarde devant, puis à gauche, avant de choisir. Astuce : on peut mettre un « si » dans un autre.",
      },
      "09-la-chasse-aux-tresors": {
        titre: "La chasse aux trésors",
        consigne: "Le tourbillon revient, avec des coquillages cachés. À chaque case, le crabe doit vérifier s’il y en a un sous ses pattes.",
      },
      "10-le-programme-deraille": {
        titre: "Le programme déraille",
        consigne: "Le programme du crabe est déjà là, mais il échoue en route : il essaie de ramasser un coquillage là où il n’y en a pas. Lance-le, trouve l’étape qui manque dans la boucle, puis corrige-le.",
      },
      "11-le-compteur": {
        titre: "Le compteur",
        consigne: "Les deux côtés du chemin ont la même longueur. Crée une variable n, donne-lui cette longueur une seule fois, puis utilise n dans les deux blocs « répéter ».",
      },
      "12-le-sac-a-coquillages": {
        titre: "Le sac à coquillages",
        consigne: "Compte les coquillages dans une variable : commence à 0, ajoute 1 à chaque coquillage ramassé et avance tant que le sac en contient moins de 3. L’anémone est juste après le dernier coquillage.",
      },
      "13-le-geste-oublie": {
        titre: "Le geste oublié",
        consigne: "Le programme utilise une fonction « pick_step » appelée trois fois, mais le crabe arrive sans tous ses coquillages. Ouvre la fonction, trouve ce qui manque et corrige-la.",
      },
    },
    labo: {
      "01-tant-que": {
        titre: "Répéter jusqu’à",
        consigne: "Glisse le bloc « répéter jusqu’à », branche-lui le test « à l’arrivée » et mets « avancer » dedans. Le crabe marche jusqu’à la maison.",
      },
      "02-si-sinon": {
        titre: "Si, sinon",
        consigne: "Le chemin serpente. Dans une boucle « répéter jusqu’à l’arrivée », utilise « si chemin devant, avancer, sinon tourner à droite ».",
      },
      "03-repeter-n": {
        titre: "Répéter n fois",
        consigne: "Utilise le bloc officiel « répéter fois » : compte les cases jusqu’à l’anémone et tape le nombre.",
      },
      "04-sinon-si": {
        titre: "Sinon si",
        consigne: "Le chemin bifurque à chaque virage. Utilise « si … sinon si … sinon » : avancer si c’est libre, sinon à gauche si possible, sinon à droite.",
      },
      "05-non": {
        titre: "Non",
        consigne: "Répète tant que le crabe n’est PAS à l’arrivée : branche « non » dans le bloc « répéter tant que », et le test « à l’arrivée » dans « non ».",
      },
      "06-et": {
        titre: "Et",
        consigne: "Ramasse les coquillages seulement aux carrefours, là où la gauche ET la droite sont libres. Combine les deux tests avec « et ».",
      },
      "07-ou": {
        titre: "Ou",
        consigne: "Les coquillages se cachent là où il y a une alcôve sur le côté, à gauche OU à droite. Combine les deux tests avec « ou ».",
      },
      "08-calcul": {
        titre: "Un calcul",
        consigne: "L’anémone est à 6 cases. Branche un calcul (par exemple 2 × 3) dans « répéter fois ».",
      },
      "09-variable": {
        titre: "Une variable",
        consigne: "Crée une variable n et donne-lui la valeur 6, puis répète « avancer » n fois : prends le bloc « n » pour utiliser sa valeur.",
      },
      "10-changer": {
        titre: "Changer une variable",
        consigne: "Une nouvelle variable vaut 0 au départ. Utilise « ajouter à n » pour l’amener à 6, puis répète « avancer » n fois.",
      },
      "11-comparer": {
        titre: "Comparer",
        consigne: "Mets n à 0 et répète tant que n < 5 : avance et ajoute 1 à n à chaque tour.",
      },
      "12-procedure": {
        titre: "Une procédure",
        consigne: "Le chemin est un escalier fait des quatre mêmes mouvements. Définis une procédure avec ces mouvements, puis appelle-la trois fois.",
      },
      "13-parametre": {
        titre: "Un paramètre",
        consigne: "Définis une procédure avec un paramètre n qui avance de n cases (le bouton ⚙ ajoute n). Appelle-la avec 3, tourne à droite, appelle-la avec 2.",
      },
      "14-liste": {
        titre: "Une liste",
        consigne: "Mets la liste [3, 2] dans une variable. Avance d’autant de cases que son premier élément, tourne à droite, puis d’autant que son deuxième élément.",
      },
      "15-longueur": {
        titre: "Longueur d’une liste",
        consigne: "Mets une liste de 3 éléments dans une variable, puis répète « avancer » autant de fois que la longueur de la liste.",
      },
    },
    dragon: {
      "01-premier-envol": {
        titre: "Premier envol",
        consigne: "Le petit dragon rentre à son nid. Glisse le bloc « voler » sous le bloc jaune, autant de fois qu’il faut, puis clique sur Exécuter.",
      },
      "02-premiere-lanterne": {
        titre: "Première lanterne",
        consigne: "Une lanterne attend d’être allumée. Le dragon souffle du feu droit devant lui : tourne-le vers la lanterne avant de souffler.",
      },
      "03-l-allee-des-lanternes": {
        titre: "L’allée des lanternes",
        consigne: "Trois lanternes, et toujours les mêmes gestes. Trouve le motif et mets-le dans un « répéter ».",
      },
      "04-le-tour-de-la-montagne": {
        titre: "Le tour de la montagne",
        consigne: "Le dragon contourne la montagne sans savoir combien de cases voler. « répéter jusqu’au nid » et « si … sinon » le laissent décider seul.",
      },
      "05-lanternes-cachees": {
        titre: "Lanternes cachées",
        consigne: "Des lanternes se cachent à gauche du chemin, mais pas partout. À chaque case, le dragon regarde à gauche et ne souffle que s’il voit une lanterne.",
      },
      "06-la-grande-tournee": {
        titre: "La grande tournée",
        consigne: "Le tour de la montagne, avec une lanterne à chaque virage. Le dragon doit allumer chaque lanterne qu’il trouve devant lui avant de tourner.",
      },
      "07-la-torche-capricieuse": {
        titre: "La torche capricieuse",
        consigne: "Le dragon souffle du feu sur chaque case, même là où il n’y a pas de lanterne ! Lance le programme, puis corrige-le pour qu’il ne souffle que s’il y a une lanterne.",
      },
      "08-la-recette-du-dragon": {
        titre: "La recette du dragon",
        consigne: "Trois lanternes sont accrochées au-dessus du chemin. Écris une fonction avec les quatre gestes qui allument une lanterne (voler, tourner à gauche, souffler, tourner à droite), puis appelle-la trois fois.",
      },
    },
    football: {
      "01-coup-d-envoi": {
        titre: "Coup d’envoi",
        consigne: "Le joueur ne peut pas entrer dans le but : il doit tirer quand le but est droit devant lui. Dribble jusqu’au virage, tourne-toi vers le but, puis tire !",
      },
      "02-le-contournement": {
        titre: "Virage sur virage",
        consigne: "Le chemin tourne deux fois : tourne à droite, puis à gauche, avant de tirer au but. Attention : la gauche et la droite dépendent de la direction où regarde le joueur.",
      },
      "03-la-course": {
        titre: "La course",
        consigne: "Une longue course le long de la ligne ! Au lieu d’empiler le même bloc encore et encore, utilise « répéter », puis tourne et tire.",
      },
      "04-le-une-deux": {
        titre: "Le une-deux",
        consigne: "Un coéquipier attend le ballon. La passe part en ligne droite, aussi loin qu’il faut : fais-lui une passe, puis va marquer.",
      },
      "05-le-slalom": {
        titre: "Le slalom",
        consigne: "Des défenseurs partout ! Le chemin se répète : trouve le motif et mets-le dans un « répéter ». 6 blocs maximum.",
      },
      "06-l-echauffement": {
        titre: "L’échauffement",
        consigne: "Trois longues marches d’escalier. Même avec un « répéter », c’est trop long : mets un « répéter » dans un autre « répéter ». 7 blocs maximum.",
      },
      "07-voir-le-but": {
        titre: "Voir le but",
        consigne: "Le joueur ne connaît pas le chemin. À chaque pas, il regarde : s’il voit le but, il tire ; sinon il avance, ou il tourne si le chemin est bloqué.",
      },
      "08-la-passe-decisive": {
        titre: "La passe décisive",
        consigne: "Des coéquipiers attendent en haut du terrain, mais pas partout ! À chaque case, regarde vers le haut : ne passe que s’il y en a un. Puis continue et tire.",
      },
      "09-la-grande-finale": {
        titre: "La grande finale",
        consigne: "Deux coéquipiers et le but, sans savoir où ils sont. Avant chaque pas : passe au coéquipier si tu le vois, tire si tu vois le but, sinon avance ou tourne.",
      },
      "10-le-tir-manque": {
        titre: "Le tir manqué",
        consigne: "Le joueur dribble en slalom, mais il tire trop tôt et le ballon file droit sur un défenseur. Lance le programme, trouve ce qui cloche dans la boucle, puis corrige-le.",
      },
      "11-le-compteur-de-passes": {
        titre: "Le compteur de passes",
        consigne: "Trois coéquipiers entourent le joueur. Compte les passes dans une variable : répète tant qu’elle est inférieure à 3 (passer, tourner à droite, ajouter 1), puis tire au but.",
      },
    },
    espace: {
      "01-decollage": {
        titre: "Décollage",
        consigne: "Le petit vaisseau veut rejoindre le robot qui l’attend à sa baie. Glisse le bloc « voler » sous le bloc jaune, autant de fois qu’il faut, puis clique sur Exécuter.",
      },
      "02-virage-serre": {
        titre: "Virage serré",
        consigne: "Le chemin tourne entre les astéroïdes ! Le vaisseau tourne sur place. Attention : sa gauche et sa droite dépendent de la direction où il regarde.",
      },
      "03-demi-tour": {
        titre: "Demi-tour",
        consigne: "Deux virages de suite ramènent le vaisseau dans l’autre sens. Prépare tout le trajet avant de construire ton programme.",
      },
      "04-ligne-droite": {
        titre: "Ligne droite",
        consigne: "Le robot est loin ! Au lieu d’empiler le même bloc encore et encore, utilise « répéter ».",
      },
      "05-escalier-d-asteroides": {
        titre: "Escalier d’astéroïdes",
        consigne: "Le même petit mouvement revient encore et encore, comme un escalier. Trouve le motif et mets-le dans une boucle.",
      },
      "06-premiers-cristaux": {
        titre: "Premiers cristaux",
        consigne: "Des cristaux flottent sur le chemin. Arrête-toi sur chacun et utilise « ramasser le cristal » avant de repartir. Cherche le motif !",
      },
      "07-le-tourbillon-spatial": {
        titre: "Tourbillon spatial",
        consigne: "Pas besoin de compter les cases : répète « si le chemin est devant, voler, sinon tourner à droite » jusqu’à l’amarrage.",
      },
      "08-champ-de-mines": {
        titre: "Champ de mines",
        consigne: "Les virages sont bloqués tantôt par un astéroïde, tantôt par une mine, et il ne faut pas toujours tourner du même côté. Teste « mine devant ».",
      },
      "09-la-ceinture-de-cristaux": {
        titre: "La ceinture de cristaux",
        consigne: "Des cristaux, des astéroïdes et des mines en même temps ! Rassemble tout ce que tu sais : ramasser, voler, tourner du bon côté.",
      },
      "10-navigation-en-panne": {
        titre: "Navigation en panne",
        consigne: "L’ordinateur de bord a un bug : son programme est déjà là, mais le vaisseau finit par se crasher. Lance-le, regarde où ça déraille, puis corrige les blocs. Le bouton « Programme de départ » le remet comme au début.",
      },
      "11-le-grand-slalom": {
        titre: "Le grand slalom",
        consigne: "Le trajet a trois lignes droites de longueurs différentes. Écris une fonction avec un paramètre n qui vole de n cases, puis appelle-la avec 4, 2 et 3 (tourne à droite entre les appels).",
      },
    },
    musique: {
      "01-premieres-notes": {
        titre: "Premières notes",
        consigne: "Glisse le bloc « jouer la note » sous le drapeau vert et choisis la note dans la liste. Joue do, ré, mi, puis clique sur Exécuter pour écouter.",
      },
      "02-au-clair-de-la-lune": {
        titre: "Au clair de la lune",
        consigne: "Une chanson célèbre ! Certaines notes durent plus longtemps : change leur durée dans le bloc. Clique sur « Écouter le modèle » pour l’entendre.",
      },
      "03-le-rythme": {
        titre: "Le rythme",
        consigne: "Place à la batterie : boum, tchak, boum, tchak… quatre fois. Tu n’as droit qu’à 3 blocs : utilise « répéter ».",
      },
      "04-frere-jacques": {
        titre: "Frère Jacques",
        consigne: "Dans cette chanson, chaque morceau se joue deux fois. Trouve-les et mets chacun dans un « répéter ». N’oublie pas : sol dure 2 temps.",
      },
      "05-en-meme-temps": {
        titre: "En même temps",
        consigne: "Deux pistes jouées ensemble : la mélodie et la batterie. Ajoute un deuxième bloc « quand le drapeau vert est cliqué » : tout ce qui est dessous démarre en même temps que le premier.",
      },
      "06-le-groupe": {
        titre: "Le groupe",
        consigne: "Trois musiciens : le piano joue la mélodie, la basse joue do puis sol grave (4 temps chacun) et la batterie garde le rythme. Le bloc « instrument » choisit qui joue la piste.",
      },
      "07-studio-libre": {
        titre: "Studio libre",
        consigne: "À toi de composer ! Tous les blocs sont là. Crée une musique d’au moins 8 temps, avec autant de pistes que tu veux.",
      },
    },
  },
  // parcours
  parcours: {
    "premiers-pas": {
      titre: "Premiers pas",
      description: "Pour débuter : donner des instructions dans l’ordre, puis les répéter. Le crabe, la musique, le dragon et le football à tour de rôle.",
    },
    "decider-seul": {
      titre: "Décider seul",
      description: "Le héros ne sait pas à l’avance où aller : il regarde autour de lui et choisit. Boucles jusqu’à l’arrivée et conditions.",
    },
    "le-grand-voyage": {
      titre: "Le grand voyage",
      description: "Le parcours complet, des premières instructions jusqu’aux pistes qui jouent en même temps. Chaque notion une seule fois, dans le bon ordre.",
    },
    "les-super-pouvoirs": {
      titre: "Les super-pouvoirs du code",
      description: "Deux idées puissantes : retenir une valeur dans une variable, et ranger des gestes dans une fonction pour les réutiliser. Le crabe, le dragon, le football et l’espace se relaient, jusqu’à un dernier bug à corriger.",
    },
    "la-chasse-aux-bugs": {
      titre: "La chasse aux bugs",
      description: "Chaque programme est déjà écrit, mais il contient un bug. Lance-le, repère où ça déraille et corrige les blocs. Le crabe, le dragon, le football et l’espace se relaient.",
    },
  },
  // liens extérieurs de l'accueil
  liens: {
    "music-lab": { titre: "Music Lab (Code.org)", accroche: "Pour aller plus loin en musique : le studio de Code.org, avec des morceaux d’artistes. S’ouvre sur leur site, connexion internet nécessaire.", bouton: "Ouvrir" },
  },
};

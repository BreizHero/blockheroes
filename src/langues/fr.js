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
    starsLabel: (n) => `${n} étoile${n > 1 ? "s" : ""} sur 3`,
    levelLabel: (i, title, done) => `Niveau ${i} : ${title}${done ? ", réussi" : ""}`,
    boucle: "Le programme tourne en rond : il n’arrive jamais au bout.",
    levelNum: (i, n) => `Niveau ${i} sur ${n}`,
    winTitle: (last) => (last ? "Tu as fini tous les niveaux !" : "Bravo !"),
    winText: (n, best, perfect) => perfect
      ? `Programme parfait : ${n} bloc${n > 1 ? "s" : ""}, c’est la solution la plus courte.`
      : `Réussi avec ${n} blocs. On peut le faire en ${best} blocs : sauras-tu trouver comment ?`,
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
    notions: { sequence: "séquence", orientation: "s’orienter", duree: "durées", boucle: "boucle", motif: "motif qui se répète", action: "agir", condition: "condition", imbrication: "conditions imbriquées", parallele: "en même temps", etat: "instruments", creation: "création libre", debogage: "débogage", variable: "variable", fonction: "fonction", logique: "logique", calcul: "calcul", algorithme: "algorithme", evenement: "évènement", son: "son" },
    creer: {
      carte: { titre: "Crée un labyrinthe", accroche: "Dessine ton propre labyrinthe, résous-le avec des blocs et partage-le avec un ami.", bouton: "Créer" },
      titre: "Crée un labyrinthe",
      intro: "Dessine un labyrinthe, puis résous-le toi-même avec des blocs. Si ton programme en sort, tu obtiens un lien à partager : un ami pourra jouer ton labyrinthe !",
      grilleLabel: "Éditeur de labyrinthe : clique ou glisse pour dessiner",
      outils: { mur: "Mur", chemin: "Chemin", depart: "Départ", sortie: "Sortie" },
      vider: "Tout effacer",
      taille: "Taille", directionTitre: "Direction de départ", max: "Limite de blocs (0 = aucune)", blocsTitre: "Blocs proposés",
      blocsNoms: { avancer: "Rouler", gauche: "Tourner à gauche", droite: "Tourner à droite", repeter: "Répéter", jusqua: "Répéter jusqu’à la sortie", si: "Si", sinon: "Si / sinon" },
      aleatoire: "Labyrinthe au hasard", murs: "Tout en murs",
      tester: "Tester mon labyrinthe",
      retour: "← Retour à l’éditeur",
      erreurs: { taille: "Ce labyrinthe n’est pas valide.", departSortie: "Place exactement un départ et une sortie.", chemin: "La sortie n’est pas accessible depuis le départ : ouvre un chemin !", outils: "Garde au moins le bloc « rouler »." },
      partage: { titre: (n) => `Ton labyrinthe marche avec ${n} bloc${n > 1 ? "s" : ""} !`, texte: "Partage ce lien : ton ami essaiera de faire mieux que ton nombre de blocs.", lien: "Lien vers ton labyrinthe", copier: "Copier le lien", copie: "Copié !" },
      invalide: "Ce lien n’est pas un labyrinthe valide.",
    },
    son: { actif: "Son activé", coupe: "Son coupé" },
    versionTest: "Version de test",
    lire: "Lire à voix haute",
    mode: { titre: "Mode d’affichage", images: "Images", mixte: "Images et mots", mots: "Mots" },
    credits: { titre: "Crédits et licences", intro: "BlockHeroes utilise des contenus créés par d’autres personnes. Voici ce qu’ils sont, qui les a faits et sous quelle licence ils sont utilisés.", lien: "Crédits", par: "Par", licence: "Licence", fichiers: "Fichiers utilisés", usages: { voix: "Voix de la lecture à voix haute (mode images), générées avec Piper : voix française d’après la base SIWIS (université d’Édimbourg), voix allemande de Thorsten Müller, voix anglaise d’après LJ Speech de Keith Ito.", editeur: "Éditeur de blocs (code non modifié).", police: "Police de caractères de l’interface.", sons: "Échantillons sonores du Studio musique : piano, xylophone, batterie, triangle et cloche à vache (extraits, normalisés et convertis en MP3).", guitare: "Échantillons de guitare du Studio musique (extraits, normalisés et convertis en MP3).", bruitages: "Bruitages d’animaux et de la nature du Studio libre (découpés, normalisés et convertis en MP3). L’auteur et la licence de chaque son sont indiqués ci-dessous.", personnages: "Images des héros et des méchants des jeux, utilisées avec l’autorisation de techeroes gGmbH (tous droits réservés)." } },
    profils: { joueur: "Joueur", invite: "Invité", nouveau: "+ Nouveau joueur…", prenom: "Prénom du joueur ?", effacer: "Effacer ce joueur", confirmeInvite: () => `Effacer la progression de l’invité ?`, confirmeSupprimer: (nom) => `Supprimer le joueur « ${nom} » et sa progression ?` },
    ecouter: "Écouter le modèle",
    sonCode: { note: "jouerNote", bruitage: "jouerBruitage" },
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
      jouerNote: "jouer la note %1", jouerNoteAide: "Joue une note de la gamme.",
      notes: { do: "do", re: "ré", mi: "mi", fa: "fa", sol: "sol", la: "la", si: "si", do2: "do aigu" },
      bruitage: "jouer le son %1", bruitageAide: "Joue un court bruitage.",
      bruits: { bip: "bip", succes: "réussite", erreur: "erreur", piece: "pièce", sifflet: "sifflet" },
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
      sons: { boum: "boum (grosse caisse)", tchak: "tchak (caisse claire)", tss: "tss (charleston)", clap: "clap", triangle: "triangle", cloche: "cloche à vache" },
      instruments: { piano: "piano", synthe: "synthé", xylophone: "xylophone", basse: "basse", guitare: "guitare" },
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "créer le motif", UNNAMED_KEY: "ma mélodie" },
      effet: "jouer le bruit %1", effetAide: "Joue un bruit d’animal ou de la nature. Il se joue en entier, sa durée est celle du fichier.", effets: { chat: "chat (miaou)", chien: "chien (ouaf)", coq: "coq (cocorico)", mouton: "mouton (bêê)", cheval: "cheval (hennissement)", cochon: "cochon (groin-groin)", oiseau: "oiseau (cui-cui)", grenouille: "grenouilles (coâ)", loup: "loup (hurlement)", pluie: "pluie", vent: "vent", vagues: "mer (vagues)", orage: "orage (tonnerre)", feu: "feu (crépitement)", ruisseau: "ruisseau", pet: "pet (prout !)" },
      tempo: "vitesse %1", tempoAide: "Change la vitesse des notes qui suivent.", tempos: { lent: "lente", normal: "normale", rapide: "rapide", tres_rapide: "très rapide" },
      transposer: "décaler les notes de %1 demi-tons", transposerAide: "Monte (+) ou descend (−) toutes les notes qui suivent : 12 demi-tons font une octave.",
      volume: "volume %1", volumeAide: "Change le volume des notes qui suivent.", volumes: { doux: "doux", normal: "normal", fort: "fort" },
      accord: "jouer en même temps", accordAide: "Les notes et les sons placés dedans démarrent ensemble : c’est un accord.",
      durees: { "0.25": "¼ temps", "0.5": "½ temps", 1: "1 temps", 2: "2 temps", 3: "3 temps", 4: "4 temps", 8: "8 temps" },
    },
    atelier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à Jim" },
      avancer: "marcher",
      avancerAide: "Jim avance d’une case.",
      jusqua: "répéter jusqu’à l’établi",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["vis desserrée ici", "vis"], ["court-circuit devant", "court_circuit"]],
      actions: {
        visser: { label: "visser la vis", tooltip: "Visse la vis desserrée sur la case de Jim." },
      },
    },
    convoi: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre au groupe" },
      avancer: "avancer",
      avancerAide: "T-Fox avance d’une case.",
      jusqua: "répéter jusqu’au refuge",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["ami ici", "ami"], ["barricade devant", "barricade"]],
      actions: {
        aider: { label: "aider l’ami", tooltip: "Aide l’ami qui se trouve sur la case de T-Fox." },
      },
    },
    mira: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre une forme à Mira" },
      avancer: "avancer",
      avancerAide: "Mira avance d’une case.",
      jusqua: "répéter jusqu’au crayon",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["modèle ici", "modele"], ["obstacle devant", "obstacle"]],
      actions: {
        peindre: { label: "peindre la case", tooltip: "Peint la case sur laquelle se trouve Mira." },
      },
    },
    coffre: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à Matheo" },
      avancer: "avancer",
      avancerAide: "Matheo avance d’une case.",
      jusqua: "répéter jusqu’au coffre",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["chiffre ici", "chiffre"], ["chiffre pair", "pair"], ["chiffre impair", "impair"], ["chiffre 5 ou plus", "grand"], ["total atteint", "assez"]],
      actions: {
        noter: { label: "noter le chiffre", tooltip: "Ajoute le chiffre de cette case au total (une seule fois)." },
      },
    },
    detecteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à Anna" },
      avancer: "faire défiler",
      avancerAide: "Anna passe au message suivant.",
      jusqua: "répéter jusqu’à la fin du fil",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["sans source", "sans_source"], ["très partagé", "tres_partage"]],
      actions: {
        signaler: { label: "signaler le message", tooltip: "Signale comme faux le message sur la case d’Anna." },
      },
    },
    cuisine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "écrire une recette" },
      avancer: "avancer",
      avancerAide: "Goki avance d’une case.",
      jusqua: "répéter jusqu’à la table",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["aliment sain ici", "sain"], ["malbouffe ici", "malbouffe"]],
      actions: {
        prendre: { label: "prendre l’aliment", tooltip: "Met sur le plateau l’aliment qui se trouve sur la case de Goki." },
      },
    },
    labyrinthe: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à John-Bot" },
      avancer: "rouler",
      avancerAide: "John-Bot roule d’une case vers l’avant.",
      jusqua: "répéter jusqu’à la sortie",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"]],
      actions: {  },
    },
    usine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à Jim" },
      avancer: "avancer",
      avancerAide: "Le tapis avance.",
      jusqua: "répéter jusqu’à la fin du tapis",
      conditions: [["pièce rouge", "rouge"], ["pièce grande", "grande"], ["pièce cassée", "casse"]],
      actions: {
        garder: { label: "garder la pièce", tooltip: "Envoie la pièce dans le bac « garder »." },
        rejeter: { label: "rejeter la pièce", tooltip: "Envoie la pièce dans le bac des rebuts." },
      },
      start: "%1 pour chaque pièce",
      startHelp: "Les blocs en dessous s’exécutent une fois pour chaque pièce qui arrive devant Jim.",
    },
    defense: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à Farah" },
      avancer: "bouger",
      avancerAide: "Farah bouge.",
      jusqua: "répéter jusqu’à la fin du match",
      conditions: [["joueur sur ma voie", "ennemi_ici"], ["joueur au-dessus", "ennemi_haut"], ["joueur en dessous", "ennemi_bas"], ["plus aucune balle", "balles_vides"]],
      actions: {
        monter: { label: "monter", tooltip: "Farah monte d’une voie." },
        descendre: { label: "descendre", tooltip: "Farah descend d’une voie." },
        tirer: { label: "tirer", tooltip: "Tire sur le joueur le plus proche de la voie de Farah (une fois par tour)." },
        recharger: { label: "recharger", tooltip: "Remplit les balles de Farah (compte comme le tir du tour)." },
      },
      start: "%1 à chaque tour",
      startHelp: "Les blocs en dessous s’exécutent une fois à chaque tour du match.",
    },
    metier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à Maya" },
      avancer: "tisser",
      avancerAide: "Maya tisse.",
      jusqua: "répéter jusqu’à la fin de la tapisserie",
      conditions: [["le fil est coloré", "colore"], ["le voisin de gauche est coloré", "colore_gauche"], ["le voisin de droite est coloré", "colore_droite"]],
      actions: {
        colorer: { label: "colorer le fil", tooltip: "Le fil sera coloré dans la rangée suivante." },
        decolorer: { label: "décolorer le fil", tooltip: "Le fil ne sera pas coloré dans la rangée suivante." },
      },
      start: "%1 pour chaque fil",
      startHelp: "Les blocs en dessous s’exécutent pour chaque fil de la rangée, à chaque génération.",
    },
    course: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à Ronney" },
      avancer: "courir",
      avancerAide: "Ronney court d’une case vers l’avant.",
      jusqua: "répéter jusqu’au but",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["danger devant", "danger_devant"]],
      actions: {
        attendre: { label: "attendre", tooltip: "Ronney reste immobile pendant un pas (Atalanta avance)." },
      },
    },
    semaine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre une journée à Goki" },
      avancer: "continuer",
      avancerAide: "La journée continue.",
      jusqua: "répéter jusqu’à la fin de la semaine",
      conditions: [["énergie basse", "energie_basse"], ["énergie haute", "energie_haute"], ["dernier jour", "dernier_jour"]],
      actions: {
        manger: { label: "manger", tooltip: "Goki mange : +2 énergie. Utilise un des 3 créneaux du jour." },
        dormir: { label: "dormir", tooltip: "Goki se repose : +3 énergie. Utilise un créneau." },
        sport: { label: "faire du sport", tooltip: "Goki fait du sport : −4 énergie, +1 forme. Demande au moins 4 d’énergie. Utilise un créneau." },
      },
      start: "%1 chaque jour",
      startHelp: "Les blocs en dessous s’exécutent une fois par jour.",
    },
    circuit: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "programmer la carte" },
      avancer: "continuer",
      avancerAide: "Le cycle continue.",
      jusqua: "répéter jusqu’à la fin des cycles",
      conditions: [["bouton appuyé", "bouton_appuye"], ["il fait nuit", "il_fait_nuit"], ["LED allumée", "led_allumee"]],
      actions: {
        allumer_led: { label: "allumer la LED", tooltip: "Met la LED sous tension : elle reste allumée jusqu’à ce qu’on l’éteigne." },
        eteindre_led: { label: "éteindre la LED", tooltip: "Coupe le courant de la LED." },
        sonner: { label: "faire sonner le buzzer", tooltip: "Le buzzer sonne pendant ce cycle seulement." },
      },
    },
    jumeaux: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre aux jumeaux" },
      avancer: "courir",
      avancerAide: "Le héros court d’une case vers l’avant.",
      jusqua: "répéter jusqu’à ce que les deux soient au but",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["je suis Ronney", "moi_ronney"], ["je suis Farah", "moi_farah"], ["je suis sur une plaque", "plaque_ici"], ["mon ami est au but", "ami_au_but"], ["mon ami est sur une plaque", "ami_sur_plaque"]],
      actions: {
        attendre: { label: "attendre", tooltip: "Le héros reste immobile pendant ce tour." },
      },
      start: "%1 à chaque tour",
      startHelp: "Les blocs en dessous s’exécutent à chaque tour, d’abord pour Ronney, puis pour Farah.",
    },
    chanteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre une chanson à John-Bot" },
      avancer: "rouler",
      avancerAide: "John-Bot roule d’une case vers l’avant.",
      jusqua: "répéter jusqu’à la scène",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["case dorée ici", "doree"], ["obstacle devant", "obstacle"]],
      actions: {  },
    },
    monnaie: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à Lina" },
      avancer: "avancer",
      avancerAide: "Lina avance d’une case.",
      jusqua: "répéter jusqu’au comptoir",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["pièce ici", "piece"], ["la pièce ne dépasse pas le prix", "rentre"], ["pièce de centimes ici", "centimes"], ["le compte est bon", "paye"]],
      actions: { prendre: { label: "prendre la pièce", tooltip: "Ajoute la pièce ou le billet de cette case à ce que Lina paie." } },
    },
    aimants: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à Ferro" },
      avancer: "avancer",
      avancerAide: "Ferro avance d’une case.",
      jusqua: "répéter jusqu’à la borne",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["fer ou acier ici", "metal"], ["aimant devant", "aimant"], ["pôle opposé devant", "oppose"]],
      actions: {
        attirer: { label: "attirer l’objet", tooltip: "L’aimant attire l’objet de la case de Ferro, s’il est en fer ou en acier." },
        retourner: { label: "retourner l’aimant", tooltip: "Change le pôle tourné vers l’avant : le nord devient le sud, le sud devient le nord." },
      },
    },
    squelettes: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "assembler" },
      avancer: "continuer",
      avancerAide: "Passe à l’os suivant.",
      jusqua: "répéter jusqu’à la fin du squelette",
      conditions: [],
      actions: {
        crane: { label: "poser le crâne", tooltip: "Le crâne protège le cerveau." },
        vertebre: { label: "poser une vertèbre", tooltip: "Les vertèbres, l’une derrière l’autre, forment la colonne vertébrale, et la queue de beaucoup d’animaux." },
        cote: { label: "poser les côtes", tooltip: "Les côtes protègent le cœur et les poumons. Chez le poisson, ce sont de fines arêtes." },
        bras: { label: "poser un bras (patte avant)", tooltip: "Membre avant : bras chez l’humain et le singe, patte avant chez la tortue." },
        jambe: { label: "poser une jambe (patte arrière)", tooltip: "Membre arrière : jambe chez l’humain et le singe, patte arrière chez la tortue." },
        nageoire: { label: "poser une nageoire", tooltip: "Le poisson nage avec des nageoires, pas avec des pattes." },
        carapace: {
          label: "poser la carapace",
          tooltip: "Tortue : carapace soudée aux côtes et à la colonne. Crabe : carapace dure qui est son squelette, à l’extérieur.",
        },
        pince: { label: "poser une pince", tooltip: "Les deux pinces du crabe font partie de son squelette extérieur." },
        patte: { label: "poser une patte articulée", tooltip: "Le crabe a huit pattes articulées, couvertes d’une coque dure." },
      },
    },
    prehistoire: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à Oka" },
      avancer: "marcher",
      avancerAide: "Oka avance d’une case.",
      jusqua: "répéter jusqu’à la grotte",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["silex ici", "silex"], ["bois ici", "bois"], ["baies ici", "baies"], ["foyer ici", "foyer"], ["paroi à peindre ici", "paroi"]],
      actions: {
        ramasser: { label: "ramasser", tooltip: "Ramasse ce qui est sur la case d’Oka : silex, bois ou baies." },
        allumer: { label: "allumer le feu", tooltip: "Sur un foyer : Oka frappe son silex contre une pierre, les étincelles enflamment le bois (un morceau brûle)." },
        peindre: { label: "peindre la paroi", tooltip: "Peint un animal sur la paroi de la grotte, avec de la terre colorée." },
      },
    },
    donjon: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "apprendre à Tilo" },
      avancer: "avancer",
      avancerAide: "Tilo avance d’une case.",
      jusqua: "répéter jusqu’au portail",
      conditions: [["chemin devant", "devant"], ["chemin à gauche", "gauche"], ["chemin à droite", "droite"], ["monstre devant", "monstre"], ["porte fermée devant", "porte"], ["coffre ici", "coffre"], ["levier ici", "levier"]],
      actions: {
        ouvrir: { label: "ouvrir", tooltip: "Ouvre le coffre de la case de Tilo (il cache une clé), ou la porte devant lui, avec une clé." },
        frapper: { label: "frapper avec l’épée", tooltip: "Tilo touche le monstre devant lui avec son épée de bois : le monstre s’enfuit." },
        activer: { label: "actionner le levier", tooltip: "Sur un levier : lève toutes les grilles du donjon." },
      },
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
        targets: (left) => `Le robot est sauvé, mais il reste ${left} crist${left > 1 ? "aux" : "al"} à ramasser.`,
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
      code: { quand: "quandDrapeauClique", note: "jouerNote", son: "jouerSon", silence: "silence", instrument: "instrument", tempo: "vitesse", transposer: "decaler", volume: "volume", accord: "ensemble", effet: "bruit" },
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
    studio: {
      titre: "Studio libre",
      accroche: "Compose ce que tu veux : toutes les notes, la batterie, les instruments, la vitesse, le volume et les accords sont là.",
      notions: ["création libre", "séquences", "en parallèle"],
      page: {
        eyebrow: "Studio libre · Création",
        headline: "Compose librement",
        intro: "Pas de mission ici : assemble les blocs comme tu veux. Plusieurs blocs « drapeau vert » jouent en même temps, et « jouer en même temps » fait des accords.",
        canvasLabel: "La partition : une ligne par piste, une couleur par note",
      },
      messages: { libreJoue: "C’est joué ! Change ton morceau et rejoue-le." },
    },
    atelier: {
      titre: "L’atelier de Jim",
      accroche: "Aide Jim à réparer la machine : visse chaque vis desserrée, et méfie-toi des bugs de Buggster.",
      notions: ["séquences", "débogage", "fonctions"],
      page: {
        eyebrow: "L’atelier de Jim · Mission de code",
        headline: "Programme Jim",
        intro: "Assemble des blocs sous le drapeau vert : Jim longe la machine, visse les vis desserrées et rejoint l’établi. Buggster a brouillé certains programmes : trouve le bug et répare-le.",
        canvasLabel: "L’atelier : Jim, les vis desserrées, les courts-circuits et l’établi",
      },
      code: {
        appels: { avancer: "marcher();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", visser: "visser();" },
        arrivee: "etabliAtteint()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", vis: "visDesserreeIci()", court_circuit: "courtCircuitDevant()" },
      },
      messages: {
        running: "Jim suit ton programme…",
        reset: "Jim est revenu au départ.",
        win: "Bravo, la machine est réparée !",
        crash: "Aïe ! Jim s’est cogné contre un mur ou un court-circuit de Buggster.",
        actionfail: "Il n’y a pas de vis desserrée sur cette case.",
        short: "Jim s’est arrêté avant l’établi. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `Jim est à l’établi, mais il reste ${left} vis desserrée${left > 1 ? "s" : ""}.`,
      },
    },
    convoi: {
      titre: "Le convoi",
      accroche: "Mène tes amis jusqu’au refuge : T-Fox n’abandonne personne, même quand Lord Me First bloque le passage.",
      notions: ["boucles", "conditions", "variables"],
      page: {
        eyebrow: "Le convoi · Mission de code",
        headline: "Programme T-Fox",
        intro: "Assemble des blocs sous le drapeau vert : T-Fox avance, tourne et aide chaque ami resté en arrière, puis rejoint le refuge. Personne ne doit rester derrière !",
        canvasLabel: "La carte : T-Fox, les amis à aider, les barricades de Lord Me First et le refuge",
      },
      code: {
        appels: { avancer: "avancer();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", aider: "aiderAmi();" },
        arrivee: "refugeAtteint()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", ami: "amiIci()", barricade: "barricadeDevant()" },
      },
      messages: {
        running: "T-Fox suit ton programme…",
        reset: "T-Fox est revenu au départ.",
        win: "Bravo, personne n’est resté derrière !",
        crash: "Aïe ! T-Fox s’est cogné contre un mur ou une barricade de Lord Me First.",
        actionfail: "Il n’y a pas d’ami à aider sur cette case.",
        short: "T-Fox s’est arrêté avant le refuge. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `T-Fox est au refuge, mais il reste ${left} ami${left > 1 ? "s" : ""} derrière. Ne laisse personne en arrière !`,
      },
    },
    mira: {
      titre: "L’atelier de Mira",
      accroche: "Dessine avec la tortue de Mira : peins le modèle case par case, avec le moins de blocs possible.",
      notions: ["boucles", "fonctions", "planification"],
      page: {
        eyebrow: "L’atelier de Mira · Mission de code",
        headline: "Programme Mira",
        intro: "Assemble des blocs sous le drapeau vert : Mira avance et peint les cases du modèle en pointillés, puis finit sur le crayon. Atalanta fonce sans réfléchir : prépare ton plan avant de lancer, et utilise peu de blocs !",
        canvasLabel: "La planche à dessin : Mira, le modèle en pointillés, les cases peintes et le crayon",
      },
      code: {
        appels: { avancer: "avancer();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", peindre: "peindreCase();" },
        arrivee: "crayonAtteint()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", modele: "modeleIci()", obstacle: "obstacleDevant()" },
      },
      messages: {
        running: "Mira suit ton programme…",
        reset: "Mira est revenue au départ.",
        win: "Bravo, le dessin est terminé !",
        crash: "Aïe ! Mira s’est cognée contre un mur ou un obstacle.",
        actionfail: "Cette case ne fait pas partie du modèle : il n’y a rien à peindre ici.",
        short: "Mira s’est arrêtée avant le crayon. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `Mira a atteint le crayon, mais il reste ${left} case${left > 1 ? "s" : ""} du modèle à peindre.`,
      },
    },
    coffre: {
      titre: "Le coffre aux chiffres",
      accroche: "Note les chiffres que tu croises et ouvre le coffre : le total doit être exactement le code.",
      notions: ["calcul", "conditions", "logique"],
      page: {
        eyebrow: "Le coffre aux chiffres · Mission de code",
        headline: "Programme Matheo",
        intro: "Assemble des blocs sous le drapeau vert : Matheo avance, note des chiffres et rejoint le coffre. Le coffre ne s’ouvre que si le total des chiffres notés est exactement le code. Les pare-feu de 404-Evil Hacker bloquent certains passages.",
        canvasLabel: "Le couloir du coffre : Matheo, les chiffres, les pare-feu et le coffre avec son total et son code",
      },
      code: {
        appels: { avancer: "avancer();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", noter: "noterChiffre();" },
        arrivee: "coffreAtteint()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", chiffre: "chiffreIci()", pair: "estPair()", impair: "estImpair()", grand: "estCinqOuPlus()", assez: "totalAtteint()" },
      },
      messages: {
        running: "Matheo suit ton programme…",
        reset: "Matheo est revenu au départ.",
        win: "Bravo, le coffre est ouvert !",
        crash: "Aïe ! Matheo s’est cogné contre un mur ou un pare-feu.",
        actionfail: "Rien à noter ici : il n’y a pas de chiffre, ou tu l’as déjà noté.",
        short: "Le coffre reste fermé. Matheo doit l’atteindre avec un total exactement égal au code.",
        targets: (left) => `Le coffre reste fermé : encore ${left} à faire.`,
      },
    },
    detecteur: {
      titre: "Le détecteur",
      accroche: "Fais défiler le fil et signale uniquement les faux messages : vérifie les signes avant d’agir.",
      notions: ["logique", "conditions", "boucles"],
      page: {
        eyebrow: "Le détecteur · Mission de code",
        headline: "Programme Anna",
        intro: "Assemble des blocs sous le drapeau vert : Anna parcourt les messages et signale les faux. Un « ? » veut dire sans source, une flèche veut dire très partagé. Attention : signaler un vrai message est une erreur !",
        canvasLabel: "Le fil : Anna, les messages avec leurs signes et la fin du fil",
      },
      code: {
        appels: { avancer: "faireDefiler();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", signaler: "signalerMessage();" },
        arrivee: "finDuFilAtteinte()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", sans_source: "sansSource()", tres_partage: "tresPartage()" },
      },
      messages: {
        running: "Anna suit ton programme…",
        reset: "Anna est revenue au départ.",
        win: "Bravo, tous les faux messages sont signalés !",
        crash: "Aïe ! Anna s’est cognée contre un mur ou un écran de Mr. Brain Thief.",
        actionfail: "Ce message ne doit pas être signalé : tu as signalé un vrai message !",
        short: "Anna s’est arrêtée avant la fin du fil. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `Anna est au bout du fil, mais ${left} faux message${left > 1 ? "s" : ""} ${left > 1 ? "sont" : "est"} passé${left > 1 ? "s" : ""} entre les mailles.`,
      },
    },
    cuisine: {
      titre: "La cuisine de Goki",
      accroche: "Remplis le plateau d’aliments sains, laisse la malbouffe et apporte le tout à table.",
      notions: ["variables", "fonctions", "conditions"],
      page: {
        eyebrow: "La cuisine de Goki · Mission de code",
        headline: "Programme Goki",
        intro: "Assemble des blocs sous le drapeau vert : Goki traverse la cuisine, prend les aliments sains (les pommes vertes), laisse la malbouffe et apporte tout à table.",
        canvasLabel: "La cuisine : Goki, les aliments sains, la malbouffe et la table",
      },
      code: {
        appels: { avancer: "avancer();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", prendre: "prendreAliment();" },
        arrivee: "tableAtteinte()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", sain: "sainIci()", malbouffe: "malbouffeIci()" },
      },
      messages: {
        running: "Goki suit ton programme…",
        reset: "Goki est revenu au départ.",
        win: "Bravo, le plateau est équilibré !",
        crash: "Aïe ! Goki s’est cogné contre un mur.",
        actionfail: "Ce n’est pas un aliment sain : Goki ne doit pas le prendre !",
        short: "Goki s’est arrêté avant la table. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `La table est mise, mais il manque ${left} aliment${left > 1 ? "s" : ""} sain${left > 1 ? "s" : ""} sur le plateau.`,
      },
    },
    labyrinthe: {
      titre: "Le robot aveugle",
      accroche: "John-Bot ne voit pas la carte et Dex relance sans cesse la partie : écris un seul programme qui sort de tous les labyrinthes.",
      notions: ["algorithmes", "conditions", "boucles"],
      page: {
        eyebrow: "Le robot aveugle · Mission de code",
        headline: "Programme John-Bot",
        intro: "Assemble des blocs sous le drapeau vert : John-Bot roule dans le labyrinthe jusqu’à la sortie. Mais après chaque essai, Dex relance la partie avec d’autres labyrinthes : ton programme doit marcher dans tous, alors écris des règles, pas un trajet.",
        canvasLabel: "Le labyrinthe : John-Bot, les murs et le portail de sortie",
      },
      code: {
        appels: { avancer: "rouler();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();" },
        arrivee: "alaSortie()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()" },
      },
      messages: {
        running: "John-Bot suit ton programme…",
        reset: "John-Bot est revenu au départ.",
        win: "Bravo, John-Bot sort de tous les labyrinthes !",
        crash: "Aïe ! John-Bot s’est cogné contre un mur.",
        actionfail: "—",
        short: "John-Bot s’est arrêté avant la sortie. Il manque des blocs, ou ils ne sont pas dans le bon ordre. Dex a peut-être aussi changé le labyrinthe !",
        targets: (left) => `John-Bot est à la sortie, mais il reste ${left} chose${left > 1 ? "s" : ""}.`,
      },
    },
    usine: {
      titre: "Le tapis de tri",
      accroche: "Les pièces roulent vers Jim : écris la règle qui garde les bonnes et rejette les autres, quoi que Buggster glisse dedans.",
      notions: ["conditions", "logique", "variables"],
      page: {
        eyebrow: "Le tapis de tri · Mission de code",
        headline: "Programme Jim",
        intro: "Ton programme s’exécute une fois pour chaque pièce qui arrive devant Jim. Regarde la pièce (rouge ? grande ? cassée ?) et décide : la garder ou la rejeter. Une erreur de tri arrête le tapis !",
        canvasLabel: "Le tapis : les pièces, Jim, Buggster et les deux bacs",
      },
      code: {
        appels: { garder: "garderLaPiece();", rejeter: "rejeterLaPiece();" },
        arrivee: "finDuTapis()",
        conditions: { rouge: "estRouge()", grande: "estGrande()", casse: "estCassee()" },
      },
      messages: {
        running: "Le tapis tourne…",
        reset: "Le tapis est revenu au départ.",
        win: "Bravo, chaque pièce est dans le bon bac !",
        crash: "Aïe ! Quelque chose a mal tourné sur le tapis.",
        actionfail: "Cette pièce est déjà triée : une seule décision par pièce.",
        short: "Le tapis s’est arrêté avant la fin.",
        erreur: "Oups ! Une pièce est tombée dans le mauvais bac et le tapis s’est arrêté.",
        oubli: "Une pièce est passée sans être triée. Chaque pièce doit être gardée ou rejetée.",
        targets: (left) => `Il reste ${left} pièce${left > 1 ? "s" : ""}.`,
      },
    },
    defense: {
      titre: "La défense de Farah",
      accroche: "Les joueurs de LaZYY avancent lentement mais sûrement vers le but : écris la règle qui fait réagir Farah à chaque tour.",
      notions: ["évènements", "conditions", "priorités"],
      page: {
        eyebrow: "La défense de Farah · Mission de code",
        headline: "Programme Farah",
        intro: "Ton programme s’exécute une fois à chaque tour : d’abord les joueurs de LaZYY avancent d’une colonne vers le but, puis Farah réagit. Elle peut monter ou descendre d’une voie et tirer une fois par tour sur le joueur le plus proche de sa voie. Si un joueur atteint le but, c’est perdu !",
        canvasLabel: "Le terrain : les voies, Farah, les joueurs de LaZYY et le but",
      },
      code: {
        appels: { monter: "monter();", descendre: "descendre();", tirer: "tirer();", recharger: "recharger();" },
        arrivee: "matchTermine()",
        conditions: { ennemi_ici: "joueurSurMaVoie()", ennemi_haut: "joueurAuDessus()", ennemi_bas: "joueurEnDessous()", balles_vides: "plusDeBalles()" },
      },
      messages: {
        running: "Le match est lancé…",
        reset: "Le terrain est revenu au départ.",
        win: "Bravo, personne n’a marqué !",
        crash: "Aïe ! Farah a foncé dans le bord du terrain.",
        actionfail: "Rien à tirer sur cette voie, ou la balle n’est pas prête : un seul tir par tour.",
        short: "Le match s’est arrêté trop tôt.",
        but: "But ! Un joueur de LaZYY a atteint le but.",
        sansballe: "Plus de balles ! Recharge avant de tirer.",
        targets: (left) => `Il en reste ${left}.`,
      },
    },
    metier: {
      titre: "Le métier à tisser de Maya",
      accroche: "Tisse une tapisserie fil par fil : trouve la règle qui reproduit le modèle de Divi.",
      notions: ["motifs", "logique", "règles"],
      page: {
        eyebrow: "Le métier à tisser de Maya · Mission de code",
        headline: "Programme Maya",
        intro: "Ton programme s’exécute pour chaque fil de la rangée, à chaque génération : chaque fil regarde la rangée du dessus (lui-même et ses deux voisins) et décide s’il sera coloré dans la rangée suivante. Sans action, un fil garde sa couleur, et la dernière action l’emporte. Tisse exactement le modèle en pointillés d’or, sinon c’est la fausse copie de Divi qui gagne !",
        canvasLabel: "Le métier : les rangées tissées, le modèle doré, Maya et Divi",
      },
      code: {
        appels: { colorer: "colorerLeFil();", decolorer: "decolorerLeFil();" },
        arrivee: "tapisserieFinie()",
        conditions: { colore: "estColore()", colore_gauche: "gaucheEstColore()", colore_droite: "droiteEstColore()" },
      },
      messages: {
        running: "Maya tisse…",
        reset: "Le métier est revenu au départ.",
        win: "Bravo, la tapisserie est conforme au modèle !",
        crash: "—",
        actionfail: "—",
        short: "La tapisserie n’est pas le modèle : les fils faux sont en rouge, les fils manquants sont entourés de rouge.",
        targets: (left) => `Il en reste ${left}.`,
      },
    },
    course: {
      titre: "La course contre Atalanta",
      accroche: "Traverse le stade sans te faire prendre : Atalanta est rapide, tout est une question de timing.",
      notions: ["timing", "conditions", "boucles"],
      page: {
        eyebrow: "La course contre Atalanta · Mission de code",
        headline: "Programme Ronney",
        intro: "Ronney traverse le stade jusqu’au but. Atalanta suit une ronde (les nombres rouges montrent où elle est à chaque pas : 0, c’est maintenant) et avance d’un pas chaque fois que Ronney avance, tourne ou attend. Si elle et lui se retrouvent sur la même case, ou échangent leurs cases, Ronney est pris !",
        canvasLabel: "Le stade : Ronney, la ronde numérotée d’Atalanta et le but",
      },
      code: {
        appels: { avancer: "courir();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", attendre: "attendre();" },
        arrivee: "auBut()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", danger_devant: "dangerDevant()" },
      },
      messages: {
        running: "Ronney se met en route…",
        reset: "Ronney est revenu au départ.",
        win: "Bravo, Ronney a atteint le but !",
        crash: "Aïe ! Ronney s’est cogné contre un mur.",
        actionfail: "—",
        short: "Ronney s’est arrêté avant le but. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        pris: "Pris ! Atalanta a rattrapé Ronney : ils se sont retrouvés sur la même case ou ont échangé leurs cases.",
        targets: (left) => `Il en reste ${left}.`,
      },
    },
    semaine: {
      titre: "La semaine de Goki",
      accroche: "Organise les journées de Goki : manger, dormir et faire du sport avec la bonne énergie, pendant que Dex essaie de le garder éveillé à jouer.",
      notions: ["variables", "conditions", "routines"],
      page: {
        eyebrow: "La semaine de Goki · Mission de code",
        headline: "Programme Goki",
        intro: "Ton programme est la journée type de Goki : il s’exécute une fois par jour, et les variables se souviennent des choses d’un jour à l’autre. Chaque matin, Goki perd de l’énergie. Il peut faire jusqu’à 3 activités par jour : manger (+2 énergie), dormir (+3) ou faire du sport (−4 énergie, +1 forme). Atteins l’objectif de forme sans tomber à court d’énergie !",
        canvasLabel: "Goki, ses jauges d’énergie et de forme, les jours de la semaine et les trois créneaux de la journée",
      },
      code: {
        appels: { manger: "manger();", dormir: "dormir();", sport: "faireDuSport();" },
        arrivee: "semaineFinie()",
        conditions: { energie_basse: "energieBasse()", energie_haute: "energieHaute()", dernier_jour: "dernierJour()" },
      },
      messages: {
        running: "La semaine commence…",
        reset: "La semaine est revenue au départ.",
        win: "Bravo, Goki a fait une super semaine !",
        crash: "Aïe ! Quelque chose a mal tourné.",
        actionfail: "Plus de temps aujourd’hui : seulement 3 activités par jour.",
        short: "La semaine est finie mais l’objectif n’est pas atteint : Goki manque de forme, ou il n’a plus d’énergie.",
        epuise: "Goki est épuisé : il a commencé un jour sans énergie, ou voulu faire du sport avec moins de 4.",
        courbature: "Courbatures ! Faire du sport deux jours de suite, c’est trop.",
        targets: (left) => `Il en reste ${left}.`,
      },
    },
    circuit: {
      titre: "Circuit",
      accroche: "Programme une petite carte électronique : une LED, un buzzer, un bouton et un capteur de lumière, comme avec un Arduino.",
      notions: ["électronique", "conditions", "boucle loop()"],
      page: {
        eyebrow: "Circuit · Mission de code",
        headline: "Programme la carte",
        intro: "Ton programme est la fonction loop() de la carte : elle s’exécute à chaque cycle, tout le temps. La LED garde son état d’un cycle à l’autre (allumée jusqu’à ce qu’on l’éteigne), le buzzer ne sonne que pendant le cycle où on le commande. À chaque cycle, le bouton peut être appuyé et le capteur peut dire s’il fait nuit. Sous le montage, la frise montre en contour ce que la carte doit faire et en plein ce qu’elle fait.",
        canvasLabel: "Une carte électronique avec une LED, un buzzer, un bouton, un capteur de lumière et la frise des cycles",
      },
      code: {
        appels: {"allumer_led": "allumerLed();", "eteindre_led": "eteindreLed();", "sonner": "sonner();"},
        arrivee: "cyclesFinis()",
        conditions: {"bouton_appuye": "boutonAppuye()", "il_fait_nuit": "ilFaitNuit()", "led_allumee": "ledAllumee()"},
      },
      messages: {
        running: "La carte démarre…",
        reset: "La carte est revenue au départ.",
        win: "Bravo, ton montage fait exactement ce qu’il faut !",
        crash: "Aïe ! Quelque chose a mal tourné.",
        short: "Les cycles ne sont pas finis.",
        faux: "Ce cycle ne correspond pas à ce qui est demandé : regarde la case rouge de la frise.",
        targets: (left) => `Il en reste ${left}.`,
      },
    },
    circuits: {
      titre: "Labo des circuits",
      accroche: "Un vrai simulateur : place des composants, tire des fils et regarde le courant circuler. Attention aux LED qui grillent !",
      notions: ["électronique", "loi d’Ohm", "simulation"],
      page: {
        eyebrow: "Labo des circuits · Mission",
        headline: "Monte le circuit",
        intro: "Ajoute des composants avec les boutons, déplace-les, pivote-les, puis tire des fils entre leurs bornes en glissant du doigt ou de la souris d’un point à l’autre. La simulation tourne en direct : la couleur d’un fil montre sa tension (bleu : 0 V, orange : la tension de la pile) et les points blancs montrent le courant. Touche un composant pour le mesurer, changer sa valeur ou ouvrir un interrupteur. Une LED sans résistance grille !",
        canvasLabel: "Écran de mesure : tension et courant du composant choisi",
      },
      messages: {
        zone: "Ton circuit",
        moins: "Valeur plus petite",
        plus: "Valeur plus grande",
        zoneLabel: "Zone de montage du circuit",
        pivoter: "Pivoter",
        supprimer: "Supprimer",
        fil: "Fil",
        ouvrir: "Ouvrir",
        fermer: "Fermer",
        composants: { pile: "Pile", resistance: "Résistance", led: "LED", ampoule: "Ampoule", interrupteur: "Interrupteur", buzzer: "Buzzer", condensateur: "Condensateur" },
        ajouter: (n) => `Ajouter : ${n}`,
        composantsNb: "Composants",
        win: "Bravo, ton circuit fait exactement ce qu’il faut !",
        winTexte: (n, best, parfait) => parfait ? `Réussi avec ${n} composant${n > 1 ? "s" : ""}, le minimum !` : `Réussi avec ${n} composants. On peut le faire avec ${best} : sauras-tu trouver comment ?`,
        libre: "Atelier libre : essaie tout ce que tu veux !",
        pret: "Ajoute des composants puis relie-les avec des fils.",
        reset: "Le circuit est revenu au départ.",
        tientBon: "Ça marche ! Garde-le encore un instant…",
        causes: {
        surcharge: "Court-circuit ! La pile est en surcharge : le courant ne rencontre aucun composant.",
        grille: "Un composant a grillé : trop de courant. Ajoute une résistance ou change sa valeur, puis recommence.",
        exige: "Il manque un composant demandé dans la consigne.",
        allume: "Ce n’est pas encore ça : regarde ce qui est allumé ou éteint.",
        fond: "Les ampoules brillent trop faiblement : elles se partagent le courant.",
        courant: "Le courant n’est pas dans la bonne zone : change la valeur de la résistance.",
        sonne: "Le buzzer ne sonne pas : il lui faut du courant.",
        },
        leds: ["rouge", "jaune", "verte", "bleue"],
        mesure: "Touche un composant pour mesurer sa tension et son courant.",
        tension: "Tension",
        courant: "Courant",
        puissance: "Puissance",
        vueReelle: "Vue réaliste",
        vueSchema: "Vue schéma",
      },
    },
    jumeaux: {
      titre: "Les jumeaux",
      accroche: "Ronney et Farah exécutent le même programme, l’un après l’autre : fais-les coopérer pour ouvrir les portes.",
      notions: ["coopération", "conditions", "attente"],
      page: {
        eyebrow: "Les jumeaux · Mission de code",
        headline: "Programme les jumeaux",
        intro: "Ronney et Farah suivent le même programme : à chaque tour, Ronney l’exécute en entier, puis Farah. Tous les deux doivent atteindre un cercle doré. Une plaque ouvre la porte de la même couleur tant que quelqu’un se tient dessus : ils doivent donc travailler ensemble ! Si personne ne bouge pendant un tour entier, ils sont bloqués.",
        canvasLabel: "La carte : Ronney, Farah, les plaques, les portes et les deux arrivées",
      },
      code: {
        appels: { avancer: "courir();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();", attendre: "attendre();" },
        arrivee: "lesDeuxAuBut()",
        conditions: {
          devant: "cheminDevant()",
          gauche: "cheminAGauche()",
          droite: "cheminADroite()",
          moi_ronney: "jeSuisRonney()",
          moi_farah: "jeSuisFarah()",
          plaque_ici: "surUnePlaque()",
          ami_au_but: "amiAuBut()",
          ami_sur_plaque: "amiSurUnePlaque()",
        },
      },
      messages: {
        running: "Les jumeaux se mettent en route…",
        reset: "Les jumeaux sont revenus au départ.",
        win: "Bravo, les deux ont atteint leur but !",
        crash: "Aïe ! Un héros s’est cogné contre un mur ou une porte fermée.",
        actionfail: "—",
        short: "Les jumeaux se sont arrêtés avant leurs arrivées. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        bloque: "Bloqués ! Personne n’a bougé pendant un tour entier : quelqu’un attend l’autre pour toujours.",
        targets: (left) => `Il en reste ${left}.`,
      },
    },
    chanteur: {
      titre: "Le robot chanteur",
      accroche: "Traverse la scène et joue la mélodie exacte avec des blocs de son : Divi imite les voix, et une seule fausse note la fait gagner.",
      notions: ["son", "boucles", "conditions"],
      page: {
        eyebrow: "Le robot chanteur · Mission de code",
        headline: "Programme John-Bot",
        intro: "John-Bot traverse la scène jusqu’à Divi. En chemin il doit jouer la mélodie affichée en haut (appuie sur « Écouter le modèle ») avec les blocs de son. Les bons sons dans le bon ordre, sinon l’imitation de Divi gagne !",
        canvasLabel: "La scène : John-Bot, les cases dorées, Divi et la mélodie à jouer",
      },
      code: {
        appels: { avancer: "rouler();", tourner_gauche: "tournerAGauche();", tourner_droite: "tournerADroite();" },
        arrivee: "surLaScene()",
        conditions: { devant: "cheminDevant()", gauche: "cheminAGauche()", droite: "cheminADroite()", doree: "caseDoree()", obstacle: "obstacleDevant()" },
      },
      messages: {
        running: "John-Bot est sur scène…",
        reset: "John-Bot est revenu au départ.",
        win: "Bravo, la mélodie est parfaite !",
        crash: "Aïe ! John-Bot s’est cogné contre un mur.",
        actionfail: "—",
        short: "John-Bot s’est arrêté avant la scène. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        faussenote: "Fausse mélodie ! John-Bot est sur la scène, mais Divi a entendu un son faux ou manquant.",
        targets: (left) => `Il en reste ${left}.`,
      },
    },
    monnaie: {
      titre: "La boutique de Lina",
      accroche: "Paie le prix exact avec des pièces et des billets, en euros ou dans une autre monnaie, et découvre les centimes.",
      notions: ["monnaie", "calcul", "conditions"],
      page: {
        eyebrow: "La boutique de Lina · Mission de code",
        headline: "Programme Lina",
        intro: "Assemble des blocs sous le drapeau vert : Lina ramasse des pièces dans la rue du marché et doit arriver au comptoir avec exactement le prix. Chaque monnaie se divise en pièces plus petites : 1 euro = 100 centimes, 1 dollar = 100 cents, 1 roupie = 100 paise, et 1 bitcoin = 100 millions de satoshis. Choisis ta monnaie en haut du dessin.",
        canvasLabel: "La rue du marché : Lina, les pièces et les billets, et le comptoir avec ce qui est payé et le prix",
      },
      messages: {
        running: "Lina suit ton programme…",
        reset: "Lina est revenue au départ.",
        win: "Bravo, le compte est bon !",
        crash: "Aïe ! Lina s’est cognée contre un mur.",
        actionfail: "Il n’y a pas de pièce à prendre sur cette case.",
        short: "Lina s’est arrêtée avant le comptoir. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `Il reste ${left} chose${left > 1 ? "s" : ""} à faire.`,
        trop: "Trop d’argent ! Le marchand veut le prix exact : Lina a pris une pièce de trop.",
        pasassez: "Pas assez d’argent : il manque des pièces pour payer le prix.",
        unite: "Ici, on ne paie qu’avec de petites pièces, qui valent moins d’une unité (moins de 1 €, de 1 $…).",
      },
      etiquettes: { prix: "Prix :", monnaie: "Monnaie" },
      devises: {
        EUR: { nom: "euro (€)", court: "c" },
        USD: { nom: "dollar ($)", court: "¢" },
        GBP: { nom: "livre sterling (£)", court: "p" },
        INR: { nom: "roupie (₹)", court: "paise" },
        RUB: { nom: "rouble (₽)", court: "kop." },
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
      titre: "Le robot aimanté",
      accroche: "Ferro attire le fer et l’acier, mais pas l’aluminium ni le bois. Et gare aux pôles : nord et sud s’attirent, deux pôles pareils se repoussent.",
      notions: ["aimants", "conditions", "logique"],
      page: {
        eyebrow: "Le robot aimanté · Mission de code",
        headline: "Programme Ferro",
        intro: "Assemble des blocs sous le drapeau vert : Ferro ramasse avec son aimant les objets en fer ou en acier (clous, trombones), puis rejoint sa borne. Un aimant n’attire pas l’aluminium, le bois ni le plastique. Chaque aimant a deux pôles, nord (rouge) et sud (bleu) : deux pôles pareils se repoussent, deux pôles opposés s’attirent et se collent.",
        canvasLabel: "Le chemin de Ferro : les objets, les aimants posés avec leur pôle, et la borne de recharge",
      },
      messages: {
        running: "Ferro suit ton programme…",
        reset: "Ferro est revenu au départ.",
        win: "Bravo, Ferro a tout trié et rejoint sa borne !",
        crash: "Aïe ! Ferro s’est cogné contre un mur.",
        actionfail: "L’aimant n’attire rien ici : il n’attire que le fer et l’acier, pas l’aluminium, le bois ni le plastique.",
        short: "Ferro s’est arrêté avant sa borne. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `Ferro est à sa borne, mais il reste ${left} objet${left > 1 ? "s" : ""} en fer à attirer.`,
        colle: "Clac ! Les deux aimants se sont collés : des pôles opposés s’attirent. Retourne ton aimant avant d’avancer.",
      },
      poles: { N: "N", S: "S" },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attirer: "attract();", retourner: "flipMagnet();" },
        arrivee: "atStation()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", metal: "ironHere()", aimant: "magnetAhead()", oppose: "oppositePoleAhead()" },
      },
    },
    squelettes: {
      titre: "Le muséum des squelettes",
      accroche: "Reconstruis le squelette d’un humain, d’un poisson, d’un singe, d’une tortue et d’un crabe : chacun a ses particularités.",
      notions: ["le corps", "séquences", "boucles"],
      page: {
        eyebrow: "Le muséum des squelettes · Mission de code",
        headline: "Assemble le squelette",
        intro: "Pose les os dans l’ordre, de la tête vers la queue : les places vides sont en pointillés. Les vertèbres forment la colonne vertébrale. Le poisson a des nageoires et des arêtes, la queue du singe est faite de vertèbres, les côtes de la tortue sont soudées à sa carapace… et le crabe n’a aucun os : son squelette est à l’extérieur !",
        canvasLabel: "La vitrine du muséum : le squelette à reconstruire, os par os",
      },
      messages: {
        running: "Les os se mettent en place…",
        reset: "La vitrine est de nouveau vide.",
        win: "Bravo, le squelette est complet !",
        crash: "—",
        actionfail: "—",
        short: "Le squelette n’est pas fini : il manque des os.",
        targets: (left) => `Il manque encore ${left} os.`,
        mauvais: "Ce n’est pas le bon os à cet endroit. Regarde la place en pointillés et l’os en rouge.",
        entrop: "Un os de trop : cet animal n’en a pas d’autre ici.",
        exo: "Le crabe n’a aucun os à l’intérieur ! Son squelette est dehors : c’est sa carapace dure (un exosquelette).",
      },
      animaux: { humain: "L’humain", poisson: "Le poisson", singe: "Le singe", chimpanze: "Le chimpanzé", tortue: "La tortue", crabe: "Le crabe" },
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
      titre: "La tribu d’Oka",
      accroche: "Vis à l’âge de pierre avec Oka : ramasse des silex, allume le feu, peins la grotte et prépare l’hiver.",
      notions: ["préhistoire", "séquences", "variables"],
      page: {
        eyebrow: "La tribu d’Oka · Mission de code",
        headline: "Programme Oka",
        intro: "Il y a très longtemps, à l’âge de pierre, il n’y avait ni métal ni magasins. Assemble des blocs sous le drapeau vert : Oka ramasse des silex et du bois, allume le feu en frappant un silex contre une pierre (les étincelles enflamment le bois), peint des animaux sur les parois de la grotte, cueille des baies sans toucher aux champignons toxiques, puis rentre à la grotte.",
        canvasLabel: "Le paysage d’Oka : silex, bois, baies, champignons, foyers, parois et la grotte",
      },
      messages: {
        running: "Oka suit ton programme…",
        reset: "Oka est revenu au départ.",
        win: "Bravo, la tribu est fière d’Oka !",
        crash: "Aïe ! Oka s’est cogné contre un rocher.",
        actionfail: "Rien à faire ici. Pour le feu, il faut être sur un foyer avec un silex et du bois.",
        short: "Oka s’est arrêté avant la grotte. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `Oka est à la grotte, mais il reste ${left} chose${left > 1 ? "s" : ""} à faire en chemin.`,
        poison: "Stop ! Ce champignon est toxique : on ne le ramasse pas. Ne cueille que les baies.",
        lourd: "C’est trop lourd ! Oka ne peut porter que 3 morceaux de bois : compte-les.",
        froid: "Pas assez de bois pour l’hiver : il faut en rapporter 3 à la grotte.",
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
      titre: "Le donjon de Tilo",
      accroche: "Explore un vieux donjon avec Tilo le renard : ouvre les coffres, trouve les clés, chasse les monstres et actionne les leviers.",
      notions: ["aventure", "conditions", "fonctions"],
      page: {
        eyebrow: "Le donjon de Tilo · Mission de code",
        headline: "Programme Tilo",
        intro: "Tilo, un jeune renard explorateur, visite un vieux donjon. Assemble des blocs sous le drapeau vert : Tilo ouvre les coffres (chacun cache une clé), ouvre les portes avec ces clés, chasse les monstres de mousse avec son épée de bois, actionne les leviers qui lèvent les grilles, puis sort par le portail.",
        canvasLabel: "Le donjon : Tilo, les coffres, les portes, les monstres, le levier, les grilles et le portail",
      },
      messages: {
        running: "Tilo suit ton programme…",
        reset: "Tilo est revenu au départ.",
        win: "Bravo, Tilo sort du donjon !",
        crash: "Aïe ! Tilo s’est cogné contre un mur, une porte fermée ou une grille.",
        actionfail: "Rien à faire ici : regarde ce qu’il y a sur la case de Tilo, ou juste devant lui.",
        short: "Tilo s’est arrêté avant le portail. Il manque des blocs, ou ils ne sont pas dans le bon ordre.",
        targets: (left) => `Tilo est au portail, mais il reste ${left} coffre${left > 1 ? "s" : ""} fermé${left > 1 ? "s" : ""}.`,
        monstre: "Oups ! Tilo a marché sur un monstre. Touche-le d’abord avec l’épée.",
        sanscle: "Cette porte est fermée à clé et Tilo n’a pas de clé : ouvre d’abord un coffre.",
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
        titre: "Répéter jusqu’à ce que",
        consigne: "Glisse le bloc « répéter jusqu’à ce que », branche-lui le test « à l’arrivée » et mets « avancer » dedans. Le crabe marche jusqu’à la maison.",
      },
      "02-si-sinon": {
        titre: "Si, sinon",
        consigne: "Le chemin serpente. Dans une boucle « répéter jusqu’à ce que » avec « à l’arrivée », utilise « si chemin devant, avancer, sinon tourner à droite ».",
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
        consigne: "Une nouvelle variable vaut 0 au départ. Utilise « incrémenter n de » pour l’amener à 6, puis répète « avancer » n fois.",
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
        consigne: "Pas besoin de compter les cases : répète « si chemin devant, voler, sinon tourner à droite » jusqu’à l’amarrage.",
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
    studio: {
      "01-studio": {
        titre: "Studio libre",
        consigne: "À toi de jouer ! Tous les blocs de musique sont là. Essaie la vitesse, le volume, les accords ou décale les notes pour changer de hauteur.",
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
    atelier: {
      "01-une-vis-desserree": {
        titre: "Une vis desserrée",
        consigne: "Jim doit rejoindre l’établi, mais une vis est desserrée sur le chemin. Avance jusqu’à elle, glisse « visser la vis », puis continue.",
      },
      "02-la-chaine-de-montage": {
        titre: "La chaîne de montage",
        consigne: "Quatre vis, l’une après l’autre. N’écris pas quatre fois les mêmes blocs : mets-les dans un « répéter ».",
      },
      "03-la-vis-trop-tot": {
        titre: "Trop tôt",
        consigne: "Ce programme est déjà écrit, mais Jim visse la vis trop tôt. Lance-le, regarde où Jim se trouve, puis corrige les blocs. Le bouton « Programme de départ » le remet.",
      },
      "04-la-boucle-trop-courte": {
        titre: "La boucle trop courte",
        consigne: "Il manque un tour à la boucle de Jim. Trouve quel nombre est faux, puis corrige-le.",
      },
      "05-le-mauvais-virage": {
        titre: "Le mauvais virage",
        consigne: "Jim tourne du mauvais côté au virage et se cogne contre le mur. Quel bloc faut-il changer ?",
      },
      "06-la-condition-a-l-envers": {
        titre: "La condition à l’envers",
        consigne: "Ce programme devrait visser chaque vis rencontrée et suivre le couloir, mais un test est à l’envers. Lance-le et regarde ce que fait Jim.",
      },
      "07-la-vis-oubliee": {
        titre: "La vis oubliée",
        consigne: "La fonction « tighten_screw » devrait avancer, visser une vis et avancer encore, mais il manque un bloc dedans. En la réparant une fois, tu répares les trois appels.",
      },
      "08-le-grand-atelier": {
        titre: "Le grand atelier",
        consigne: "Des vis partout, un couloir avec des virages et un court-circuit de Buggster. Utilise « répéter jusqu’à l’établi », « si vis desserrée ici » et un choix de direction.",
      },
    },
    convoi: {
      "01-un-ami-en-retard": {
        titre: "Un ami en retard",
        consigne: "Un ami est coincé sur le chemin. Avance jusqu’à lui, glisse « aider l’ami », puis mène tout le monde au refuge.",
      },
      "02-deux-amis": {
        titre: "Deux amis",
        consigne: "Deux amis, le même geste : avancer, aider, avancer. Mets-le dans un « répéter ».",
      },
      "03-la-barricade": {
        titre: "La barricade",
        consigne: "Lord Me First a bloqué le couloir avec une barricade. Prends le chemin de côté, aide ton ami et rejoins le refuge. La gauche et la droite dépendent de la direction où regarde T-Fox.",
      },
      "04-l-escalier-des-amis": {
        titre: "L’escalier des amis",
        consigne: "Un ami sur chaque marche ! Trouve le geste qui se répète (avancer, aider, tourner à droite, avancer, tourner à gauche) et répète-le.",
      },
      "05-un-oeil-sur-les-amis": {
        titre: "Un œil sur les amis",
        consigne: "Tu ne sais pas à l’avance où sont les amis. Répète « si ami ici, l’aider » et avance jusqu’au refuge.",
      },
      "06-le-labyrinthe-de-lord": {
        titre: "Le labyrinthe de Lord",
        consigne: "Le convoi arrive par la droite et doit suivre le couloir sinueux. Combine « répéter jusqu’au refuge », « si ami ici » et un choix de direction.",
      },
      "07-le-compte-est-bon": {
        titre: "Le compte est bon",
        consigne: "Garde une variable « group » qui compte les amis aidés : commence à 0, ajoute 1 à chaque fois et arrête-toi quand le groupe en a 3.",
      },
      "08-la-fonction-du-convoi": {
        titre: "La fonction du convoi",
        consigne: "Écris une fonction « join_friend » (avancer, aider, avancer), puis appelle-la pour chaque ami et termine au refuge.",
      },
    },
    mira: {
      "01-le-premier-trait": {
        titre: "Le premier trait",
        consigne: "Le crayon de Mira peint la case où elle se trouve. Avance jusqu’à la case en pointillés, peins-la avec « peindre la case », puis rejoins le crayon.",
      },
      "02-la-ligne": {
        titre: "La ligne",
        consigne: "Cinq cases à peindre à la suite. Répète « avancer, peindre » au lieu de l’écrire cinq fois.",
      },
      "03-l-escalier": {
        titre: "L’escalier",
        consigne: "Dessine l’escalier : avancer, peindre, tourner à droite, avancer, peindre, tourner à gauche. Ce geste se répète ! Atalanta fonce, donc tu n’as que 9 blocs.",
      },
      "04-le-carre": {
        titre: "Le carré",
        consigne: "Dessine le contour d’un carré : quatre côtés. Trouve ce qui se répète et mets-le dans un « répéter ».",
      },
      "05-le-grand-cadre": {
        titre: "Le grand cadre",
        consigne: "Un carré plus grand : chaque côté compte trois cases à peindre. Mets un « répéter » dans un autre « répéter ».",
      },
      "06-trois-carres": {
        titre: "Trois carrés",
        consigne: "Écris une fonction « draw_square » qui peint un petit carré, puis appelle-la trois fois le long de la rangée.",
      },
      "07-le-carre-qui-deborde": {
        titre: "Le carré qui déborde",
        consigne: "Le carré de Mira ne se ferme pas : elle oublie de tourner et fonce dans le mur. Ajoute le bloc qui manque.",
      },
    },
    coffre: {
      "01-le-premier-code": {
        titre: "Le premier code",
        consigne: "Le coffre demande le code 7. Avance sur les chiffres, note chacun avec « noter le chiffre » (2 + 5), puis rejoins le coffre.",
      },
      "02-additionner": {
        titre: "Additionner",
        consigne: "Le coffre demande 15. Tous les chiffres sont sur le chemin : répète « avancer, noter ».",
      },
      "03-sauter-les-pairs": {
        titre: "Sauter les pairs",
        consigne: "Seuls les chiffres impairs comptent : 1 + 3 + 5 + 7 = 16. Utilise « si chiffre impair ».",
      },
      "04-le-bon-total": {
        titre: "Le bon total",
        consigne: "Arrête-toi dès que le total suffit : répète jusqu’à « total atteint » (code 9), puis passe sur le coffre.",
      },
      "05-impair-et-grand": {
        titre: "Impair et grand",
        consigne: "Le code 21 est fait des chiffres impairs ET d’au moins 5. Combine deux tests avec « et ».",
      },
      "06-le-grand-coffre": {
        titre: "Le grand coffre",
        consigne: "Un couloir sinueux, un pare-feu et des chiffres partout : note-les tous (code 20) et suis le couloir.",
      },
      "07-le-code-faux": {
        titre: "Le mauvais code",
        consigne: "Le programme additionne les chiffres pairs, mais le coffre veut les impairs (code 16). Trouve le mauvais test et corrige-le.",
      },
    },
    detecteur: {
      "01-le-premier-faux": {
        titre: "Le premier faux",
        consigne: "Un message porte un « ? » et une flèche : c’est un faux. Fais défiler jusqu’à lui et glisse « signaler le message ».",
      },
      "02-le-fil": {
        titre: "Le fil",
        consigne: "Un faux apparaît un message sur deux. Répète « faire défiler, signaler, faire défiler ».",
      },
      "03-tout-n-est-pas-faux": {
        titre: "Tout n’est pas faux",
        consigne: "Un message sans source, ou très partagé, n’est pas forcément faux : signale seulement ceux qui sont les DEUX. Utilise « et ».",
      },
      "04-ou-bien-ou-bien": {
        titre: "Un seul signe suffit",
        consigne: "Cette fois, un seul signe suspect suffit : sans source OU très partagé. Utilise « ou ».",
      },
      "05-sans-source-mais-calme": {
        titre: "Sans source, mais calme",
        consigne: "Signale les messages sans source qui ne sont PAS très partagés. Utilise « et » avec « non ».",
      },
      "06-le-grand-fil": {
        titre: "Le grand fil",
        consigne: "Un long fil sinueux. Signale les messages sans source ET très partagés, et continue de suivre le chemin.",
      },
      "07-le-filtre-troue": {
        titre: "Le filtre troué",
        consigne: "Le filtre signale trop de messages : il utilise « ou » là où la règle dit « et ». Corrige-le.",
      },
    },
    cuisine: {
      "01-le-premier-fruit": {
        titre: "Le premier fruit",
        consigne: "Goki doit apporter une pomme saine à table. Avance jusqu’à elle, glisse « prendre l’aliment », puis continue.",
      },
      "02-le-panier": {
        titre: "Le panier",
        consigne: "Trois pommes à égale distance. Répète « avancer, prendre, avancer ».",
      },
      "03-pas-de-malbouffe": {
        titre: "Pas de malbouffe",
        consigne: "Les aliments sains et la malbouffe sont mélangés. Ne prends que les aliments sains : « si aliment sain ici, le prendre ».",
      },
      "04-les-portions": {
        titre: "Les portions",
        consigne: "Le plateau contient 3 portions. Compte-les avec une variable « portions » : commence à 0, ajoute 1 à chaque aliment pris et arrête-toi à 3.",
      },
      "05-la-recette": {
        titre: "La recette",
        consigne: "Écris une recette : une fonction « pick_food » (avancer, prendre, tourner à droite, avancer, prendre, tourner à gauche). Appelle-la ensuite trois fois.",
      },
      "06-le-marche": {
        titre: "Le marché",
        consigne: "Un long marché sinueux avec de la malbouffe sur le chemin. Ne prends que les aliments sains et suis le chemin.",
      },
      "07-le-plat-incomplet": {
        titre: "Le plat incomplet",
        consigne: "Goki prend la malbouffe et laisse les aliments sains : le test est faux. Corrige-le.",
      },
    },
    labyrinthe: {
      "01-deux-couloirs": {
        titre: "Deux couloirs",
        consigne: "Dex relance la partie avec un autre couloir. Ne compte pas les cases : roule tant que le chemin est libre, et tourne à droite quand il ne l’est plus.",
      },
      "02-droite-ou-gauche": {
        titre: "À droite ou à gauche",
        consigne: "Les couloirs tournent maintenant dans les deux sens. Quand le chemin devant est bloqué, regarde à gauche : y a-t-il un chemin ?",
      },
      "03-la-main-sur-le-mur": {
        titre: "Une main sur le mur",
        consigne: "Les vrais labyrinthes ont des impasses. L’astuce : garde une main sur le mur de droite. S’il y a un chemin à droite, prends-le ; sinon va tout droit ; sinon tourne à gauche.",
      },
      "04-les-grands-labyrinthes": {
        titre: "Les grands labyrinthes",
        consigne: "Dex a agrandi les labyrinthes, mais la règle reste la même. Un programme court suffit !",
      },
      "05-le-defi-du-jour": {
        titre: "Le défi du jour",
        consigne: "Chaque jour, Dex construit de nouveaux labyrinthes. Ton programme doit sortir de tous. Reviens demain : il devra marcher encore !",
      },
      "06-le-robot-qui-tourne": {
        titre: "Le robot qui tourne en rond",
        consigne: "Dans certains labyrinthes, John-Bot tourne en rond. Trouve le bug : la règle regarde un côté mais tourne de l’autre. Appuie sur « Programme de départ » pour le retrouver.",
      },
      "partage": {
        titre: "Le labyrinthe d’un ami",
        consigne: "Quelqu’un a dessiné ce labyrinthe pour toi. Écris un programme qui en sort, avec le moins de blocs possible !",
      },
    },
    usine: {
      "01-tout-garder": {
        titre: "Tout garder",
        consigne: "Le programme de Jim s’exécute une fois pour chaque pièce. Toutes ces pièces sont bonnes : garde-les toutes.",
      },
      "02-les-pieces-cassees": {
        titre: "Les pièces cassées",
        consigne: "Buggster a glissé des pièces cassées sur le tapis. Rejette les cassées et garde les autres.",
      },
      "03-rouge-ou-grande": {
        titre: "Rouge ou grande",
        consigne: "Règle du jour : garde une pièce si elle est rouge OU grande, et rejette les autres. Combine les deux conditions avec un bloc « ou ».",
      },
      "04-rouge-et-intacte": {
        titre: "Rouge et intacte",
        consigne: "Nouvelle règle : garde une pièce seulement si elle est rouge ET pas cassée. Utilise « et » et « non ».",
      },
      "05-les-trois-premieres": {
        titre: "Les trois premières",
        consigne: "Il ne faut que trois pièces : garde les trois premières qui ne sont pas cassées, puis rejette tout le reste. Compte avec une variable : elle garde sa valeur d’une pièce à l’autre.",
      },
      "06-le-tri-de-buggster": {
        titre: "Le tri de Buggster",
        consigne: "Buggster a changé la règle : des bonnes pièces sont rejetées ! La règle devrait être « rouge OU grande ». Trouve le bug. Appuie sur « Programme de départ » pour le retrouver.",
      },
    },
    defense: {
      "01-un-seul-couloir": {
        titre: "Une seule voie",
        consigne: "Les joueurs arrivent sur la voie de Farah. Tirer dans le vide est une erreur : tire seulement quand un joueur est sur ta voie.",
      },
      "02-haut-et-bas": {
        titre: "Monter et descendre",
        consigne: "Maintenant des joueurs arrivent par les autres voies. Va vers eux (« joueur au-dessus », « joueur en dessous »), puis tire.",
      },
      "03-tout-le-terrain": {
        titre: "Tout le terrain",
        consigne: "Des joueurs arrivent sur plusieurs voies à la fois. Deux « si » à la suite font faire des allers-retours à Farah ! Fais une seule chose par tour : tirer, sinon bouger.",
      },
      "04-les-balles": {
        titre: "Les balles",
        consigne: "Farah n’a que 3 balles. Quand elle n’en a plus, elle doit recharger (cela prend tout le tour). Vérifie avant de tirer.",
      },
      "05-le-plan-de-lazyy": {
        titre: "Le plan de LaZYY",
        consigne: "Le programme de LaZYY marche les jours faciles, mais pas aujourd’hui : Farah fait des allers-retours quand des joueurs sont des deux côtés. Répare-le. Appuie sur « Programme de départ » pour le retrouver.",
      },
      "06-le-grand-match": {
        titre: "Le grand match",
        consigne: "Des joueurs rapides, des joueurs endormis (z z z), trois voies et seulement 3 balles. Combine tout ce que tu as appris !",
      },
    },
    metier: {
      "01-un-fil-colore": {
        titre: "Un fil coloré",
        consigne: "Un fil est coloré. Fais voyager la couleur vers la droite : un fil devient coloré quand son voisin de gauche l’est.",
      },
      "02-dans-les-deux-sens": {
        titre: "Dans les deux sens",
        consigne: "Maintenant la couleur se propage dans les deux sens, vers la gauche et vers la droite. Combine deux conditions.",
      },
      "03-le-fil-qui-s-eteint": {
        titre: "Le fil qui s’éteint",
        consigne: "Dans le modèle de Divi, un fil coloré s’éteint mais colore ses voisins. Un fil coloré doit perdre sa couleur, alors qu’un fil à côté d’un fil coloré devient coloré. La dernière action l’emporte : fais attention à l’ordre !",
      },
      "04-le-triangle-de-divi": {
        titre: "Le triangle de Divi",
        consigne: "Un motif célèbre : un fil est coloré si exactement un de ses deux voisins l’est. Deux blocs « si / sinon » imbriqués suffisent.",
      },
      "05-la-copie-ratee": {
        titre: "La copie ratée",
        consigne: "Ce programme devrait tisser le triangle de Divi, mais il colore trop. Trouve le bug. Appuie sur « Programme de départ » pour le retrouver.",
      },
      "06-le-tissage-chaotique": {
        titre: "Le tissage chaotique",
        consigne: "Le motif le plus difficile. Un fil sera coloré si exactement une de ces choses est vraie : son voisin de gauche est coloré ; le fil lui-même ou son voisin de droite est coloré. Utilise les blocs officiels « si », « ou » et condition.",
      },
    },
    course: {
      "01-le-feu-rouge": {
        titre: "Feu rouge",
        consigne: "Atalanta traverse le couloir au milieu. Les nombres rouges montrent quand elle est sur chaque case (0 = maintenant). Ne lui fonce pas dedans : attends le bon moment.",
      },
      "02-le-bon-moment": {
        titre: "Le bon moment",
        consigne: "Atalanta change de rythme à chaque essai (plusieurs rondes, l’une après l’autre). Ne compte pas les pas : demande « danger devant ? » et n’attends que si c’est nécessaire.",
      },
      "03-le-virage": {
        titre: "Le virage",
        consigne: "Même idée, avec un virage dans le couloir. Vérifie d’abord le danger, puis suis le couloir.",
      },
      "04-deux-passages": {
        titre: "Deux passages",
        consigne: "Atalanta traverse maintenant à deux endroits, l’un après l’autre. Un seul programme court suffit pour tous les rythmes !",
      },
      "05-le-feu-vert": {
        titre: "Feu vert",
        consigne: "Ronney fait le contraire de ce qu’il faut : il court quand il y a du danger ! Répare le programme. Appuie sur « Programme de départ » pour le retrouver.",
      },
    },
    semaine: {
      "01-une-journee-normale": {
        titre: "Une journée normale",
        consigne: "Goki perd de l’énergie chaque jour. Sans rien manger ni dormir, il est épuisé dès le jour 3. Donne-lui une routine quotidienne !",
      },
      "02-du-sport": {
        titre: "Du sport",
        consigne: "Goki veut se mettre en forme : du sport 3 jours sur 4. L’ordre compte : le sport demande de l’énergie, alors mange et dors d’abord.",
      },
      "03-garder-de-l-energie": {
        titre: "Garder de l’énergie",
        consigne: "Une semaine entière de sport ! Mais chaque jour épuiserait Goki. Fais du sport seulement les jours où son énergie est haute.",
      },
      "04-un-jour-sur-deux": {
        titre: "Un jour sur deux",
        consigne: "Ordre du médecin : pas de sport deux jours de suite (courbatures !). Goki doit se souvenir s’il a fait du sport hier : utilise une variable.",
      },
      "05-le-planning-oublie": {
        titre: "Le planning oublié",
        consigne: "Le planning de Goki fait du sport une fois, puis oublie de remettre sa mémoire à zéro. Trouve le bug. Appuie sur « Programme de départ » pour le retrouver.",
      },
    },
    circuit: {
      "01-la-premiere-led": {
        titre: "La première LED",
        consigne: "Une LED est branchée sur la carte. Allume-la, et elle doit rester allumée pendant les 4 cycles. Le programme est répété à chaque cycle.",
      },
      "02-le-clignotant": {
        titre: "Le clignotant",
        consigne: "La LED doit clignoter : allumée, éteinte, allumée… Elle garde son état d’un cycle à l’autre. Utilise « LED allumée » pour savoir où elle en est.",
      },
      "03-le-bouton": {
        titre: "Le bouton",
        consigne: "La LED ne doit être allumée que tant qu’on appuie sur le bouton. Quand on relâche, il faut l’éteindre : elle ne le fait pas toute seule !",
      },
      "04-la-veilleuse-et-l-alarme": {
        titre: "La veilleuse et l’alarme",
        consigne: "La LED s’allume quand il fait nuit, et le buzzer sonne quand on appuie sur le bouton. Deux sorties, deux conditions.",
      },
      "05-la-lampe-de-lecture": {
        titre: "La lampe de lecture",
        consigne: "La lampe ne s’allume que s’il fait nuit ET qu’on appuie sur le bouton. Combine deux conditions avec « et ».",
      },
    },
    circuits: {
      "01-allume-l-ampoule": {
        titre: "Allume l’ampoule",
        consigne: "Une pile de 3 V est déjà là. Place une ampoule et relie-la à la pile avec des fils : un fil du + vers l’ampoule, un autre de l’ampoule vers le −.",
      },
      "02-l-interrupteur": {
        titre: "L’interrupteur",
        consigne: "Ajoute un interrupteur dans le circuit pour allumer et éteindre l’ampoule. Touche-le pour l’ouvrir ou le fermer.",
      },
      "03-proteger-la-led": {
        titre: "Protège la LED",
        consigne: "Une LED s’allume avec peu de courant (environ 15 mA). Sur une pile de 9 V, elle grille toute seule ! Ajoute une résistance pour limiter le courant, et choisis sa valeur.",
      },
      "04-deux-led": {
        titre: "Deux LED",
        consigne: "Allume deux LED avec la pile de 9 V et une seule résistance. En série ou en parallèle, à toi de voir !",
      },
      "05-en-parallele": {
        titre: "En parallèle",
        consigne: "Allume deux ampoules à pleine puissance. Les mettre l’une derrière l’autre les rend faibles : donne à chacune son propre chemin.",
      },
      "06-l-alarme": {
        titre: "L’alarme",
        consigne: "Fais sonner le buzzer, mais seulement quand tu le décides : ajoute un interrupteur.",
      },
      "07-atelier-libre": {
        titre: "Atelier libre",
        consigne: "Tout est permis : pile, résistances, LED, ampoules, interrupteurs, buzzer et condensateurs. Regarde un condensateur se charger à travers une résistance !",
      },
    },
    jumeaux: {
      "01-deux-couloirs": {
        titre: "Deux couloirs",
        consigne: "Ronney et Farah suivent le même programme à chaque tour. Chacun suit son couloir : ils n’avancent que tant que le chemin est libre.",
      },
      "02-la-porte": {
        titre: "La porte",
        consigne: "Une porte barre la route de Ronney. Elle reste ouverte seulement tant que quelqu’un se tient sur la plaque de la même couleur. Farah doit rester sur la plaque jusqu’à ce que Ronney soit au but. Utilise « je suis sur une plaque » et « mon ami est au but ».",
      },
      "03-la-plaque-oubliee": {
        titre: "La plaque oubliée",
        consigne: "Farah quitte la plaque trop tôt et la porte se referme sur Ronney. Trouve le bug. Appuie sur « Programme de départ » pour le retrouver.",
      },
      "04-la-chaine": {
        titre: "La chaîne",
        consigne: "Deux plaques, deux portes : la plaque de Ronney ouvre la porte de Farah, et la plaque de Farah ouvre la porte de Ronney. Ronney doit attendre sur sa plaque que Farah soit sur la sienne, et Farah doit attendre que Ronney soit au but. Il te faudra « je suis Ronney ».",
      },
    },
    chanteur: {
      "01-do-re-mi": {
        titre: "Trois notes",
        consigne: "Joue les trois notes du modèle en traversant la scène : une note sur chaque case, puis avance.",
      },
      "02-quatre-fois": {
        titre: "Quatre fois",
        consigne: "La même note quatre fois. Ne l’écris pas quatre fois : utilise une boucle.",
      },
      "03-deux-notes": {
        titre: "Deux notes",
        consigne: "Deux notes, encore et encore. Mets les deux notes dans la boucle.",
      },
      "04-la-couleur-des-notes": {
        titre: "La couleur des notes",
        consigne: "Les cases dorées jouent la première note du modèle, les autres cases la deuxième. Regarde la case avant de jouer.",
      },
      "05-le-sonar": {
        titre: "Le sonar",
        consigne: "John-Bot fait un bip chaque fois qu’un mur barre la route, puis tourne à droite. Utilise le bloc de bruitage.",
      },
      "06-la-fausse-note": {
        titre: "La fausse note",
        consigne: "Divi a échangé les notes dans le programme de John-Bot : les cases dorées et les cases normales sont à l’envers. Trouve le bug. Appuie sur « Programme de départ » pour le retrouver.",
      },
    },
    monnaie: {
      "01-cent-centimes": {
        titre: "Cent centimes",
        consigne: "Deux pièces de 50 centimes font 1 euro (et deux pièces de 50 cents font 1 dollar). Prends les deux pièces avec « prendre la pièce », puis va au comptoir.",
      },
      "02-cinq-pieces": { titre: "Cinq pièces", consigne: "Cinq pièces de 20 centimes, combien ça fait ? Prends-les toutes avec un « répéter », puis va au comptoir." },
      "03-pas-trop": {
        titre: "Pas une pièce de trop",
        consigne: "Toutes les pièces ensemble dépassent le prix. Ne prends une pièce que si elle ne dépasse pas le prix : utilise « si la pièce ne dépasse pas le prix ».",
      },
      "04-le-compte-est-bon": {
        titre: "Le compte est bon",
        consigne: "Ramasse des pièces jusqu’à ce que le compte soit bon (« répéter jusqu’à ce que » avec « le compte est bon »), puis marche jusqu’au comptoir.",
      },
      "05-que-des-centimes": {
        titre: "Que des petites pièces",
        consigne: "Ce marchand n’accepte que les petites pièces, qui valent moins d’une unité : les centimes. Prends une pièce seulement si c’est une pièce de centimes ET qu’elle ne dépasse pas le prix.",
      },
      "06-trop-de-pieces": {
        titre: "Trop de pièces",
        consigne: "Le programme de Lina prend toutes les pièces, et le marchand refuse : c’est trop ! Trouve le bug pour payer juste le prix. Appuie sur « Programme de départ » pour le retrouver.",
      },
      "07-la-grande-rue": {
        titre: "La grande rue",
        consigne: "La rue tourne. Répète jusqu’au comptoir : prends la pièce si elle ne dépasse pas le prix, avance si le chemin est libre, sinon tourne à droite.",
      },
    },
    aimants: {
      "01-le-premier-clou": {
        titre: "Le premier clou",
        consigne: "Un clou en fer traîne sur le chemin. Avance jusqu’à lui, utilise « attirer l’objet », puis rejoins la borne.",
      },
      "02-les-trombones": { titre: "Les trombones", consigne: "Quatre trombones en acier, l’un après l’autre. L’acier est attiré comme le fer. Utilise « répéter »." },
      "03-pas-tout-est-en-fer": {
        titre: "Tout n’est pas en fer",
        consigne: "La canette est en aluminium, la planche en bois, le bouchon en plastique : l’aimant ne les attire pas ! Attire seulement le fer et l’acier, avec « si fer ou acier ici ».",
      },
      "04-repousser": {
        titre: "Repousser",
        consigne: "Un aimant est posé sur le chemin, pôle sud vers Ferro. L’aimant de Ferro montre son pôle nord : nord et sud s’attirent, ils vont se coller ! Retourne d’abord ton aimant, car deux pôles pareils se repoussent.",
      },
      "05-nord-ou-sud": {
        titre: "Nord ou sud ?",
        consigne: "Des aimants nord et sud se suivent. Avant chaque pas, regarde : si le pôle devant est opposé au tien, retourne ton aimant. Chaque aimant sera repoussé.",
      },
      "06-le-grand-tri": {
        titre: "Le grand tri",
        consigne: "Des objets et des aimants, tout mélangés ! Répète jusqu’à la borne : attire le fer, retourne l’aimant si un pôle opposé est devant, puis avance.",
      },
      "07-l-aimant-a-l-envers": {
        titre: "L’aimant à l’envers",
        consigne: "Ferro se colle tout de suite au premier aimant : son programme regarde le pôle trop tard. Trouve le bug. Appuie sur « Programme de départ » pour le retrouver.",
      },
    },
    squelettes: {
      "01-l-humain": {
        titre: "L’humain",
        consigne: "Pose les os de la tête aux pieds : le crâne, trois vertèbres pour la colonne, les côtes, puis les deux bras et les deux jambes.",
      },
      "02-le-poisson": {
        titre: "Le poisson",
        consigne: "Un poisson n’a ni bras ni jambes : il a des nageoires. Après le crâne et une nageoire, sa colonne alterne six fois une vertèbre et des arêtes. Une nageoire finit la queue. Utilise « répéter ».",
      },
      "03-le-singe": {
        titre: "Le singe",
        consigne: "Le singe ressemble à l’humain, avec des bras plus longs. Et sa queue ? Elle est faite de vertèbres : six de plus au bout de la colonne !",
      },
      "04-la-tortue": {
        titre: "La tortue",
        consigne: "La tortue n’a pas de côtes séparées : elles sont soudées à sa carapace, avec la colonne. Pose le crâne, deux vertèbres du cou, la carapace, les quatre pattes, puis trois vertèbres pour la queue.",
      },
      "05-le-crabe": {
        titre: "Le crabe",
        consigne: "Le crabe n’a aucun os à l’intérieur : son squelette est à l’extérieur, c’est sa carapace dure. Pose la carapace, les deux pinces, puis ses huit pattes articulées.",
      },
      "06-le-chimpanze": {
        titre: "Le chimpanzé",
        consigne: "Ce programme construit un singe… mais le chimpanzé est un grand singe : il n’a pas de queue ! Trouve le bug. Appuie sur « Programme de départ » pour le retrouver.",
      },
    },
    prehistoire: {
      "01-le-premier-silex": {
        titre: "Le premier silex",
        consigne: "Le silex est une pierre très dure : en la taillant, la tribu fabrique des outils tranchants. Avance jusqu’au silex, ramasse-le, puis rentre à la grotte.",
      },
      "02-le-fagot": { titre: "Le fagot", consigne: "Quatre morceaux de bois pour le feu, l’un après l’autre. Utilise « répéter »." },
      "03-le-feu": { titre: "Le feu", consigne: "Pour allumer le feu, il faut un silex et du bois. Ramasse-les, puis utilise « allumer le feu » sur le foyer." },
      "04-la-grotte-peinte": {
        titre: "La grotte peinte",
        consigne: "Les humains de la préhistoire peignaient des animaux sur les parois des grottes, avec de la terre colorée. Peins les trois parois : le geste se répète.",
      },
      "05-la-cueillette": {
        titre: "La cueillette",
        consigne: "Des baies et des champignons sur le chemin. Attention, ces champignons sont toxiques ! Ne ramasse que les baies, avec « si baies ici ».",
      },
      "06-l-hiver": {
        titre: "L’hiver",
        consigne: "L’hiver arrive : rapporte 3 morceaux de bois à la grotte. Oka ne peut pas en porter plus, et le bois n’est pas toujours au même endroit. Compte-les avec une variable : ramasse seulement s’il y a du bois ici ET que tu en portes moins de 3.",
      },
      "07-le-feu-qui-ne-prend-pas": {
        titre: "Le feu qui ne prend pas",
        consigne: "Le feu ne s’allume pas : il manque quelque chose. Lance le programme, regarde ce qu’Oka porte, puis corrige-le. Appuie sur « Programme de départ » pour le retrouver.",
      },
    },
    donjon: {
      "01-le-premier-coffre": {
        titre: "Le premier coffre",
        consigne: "Chaque coffre cache une clé. Va sur le coffre et ouvre-le, puis utilise encore « ouvrir » face à la porte : la clé l’ouvre. Ensuite, file vers le portail.",
      },
      "02-l-epee-de-bois": {
        titre: "L’épée de bois",
        consigne: "Trois monstres de mousse bloquent le couloir. Ne leur marche pas dessus : touche-les d’abord avec l’épée (« frapper » vise la case devant Tilo). Le geste se répète.",
      },
      "03-le-levier": { titre: "Le levier", consigne: "Une grille ferme le passage vers le portail. Actionne le levier pour la lever, puis prends le bon chemin." },
      "04-la-salle-aux-tresors": {
        titre: "La salle aux trésors",
        consigne: "Des coffres, mais pas sur toutes les dalles ! Avance case par case et n’ouvre que s’il y a un coffre : utilise « si ».",
      },
      "05-le-couloir-des-surprises": {
        titre: "Le couloir des surprises",
        consigne: "Le couloir change à chaque essai : coffres, portes et monstres ne sont jamais au même endroit. Un seul programme doit marcher partout : à chaque pas, regarde ce qu’il y a et réagis.",
      },
      "06-le-geste-du-gardien": {
        titre: "Le geste du gardien",
        consigne: "Trois salles pareilles : un monstre, un coffre, une porte. Apprends le geste à Tilo une seule fois (une fonction), puis appelle-le trois fois.",
      },
      "07-le-donjon-a-l-envers": {
        titre: "Le donjon à l’envers",
        consigne: "Ce programme a deux bugs : Tilo tombe sur le monstre, puis tourne du mauvais côté. Trouve-les et corrige-les. Appuie sur « Programme de départ » pour le retrouver.",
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
    "l-equipe-techeroes": {
      titre: "L’équipe TecHeroes",
      description: "Six héros, six idées : guider les amis, peindre, additionner, repérer les fausses infos, cuisiner et réparer. Un parcours à travers les nouveaux univers, avec un bug à corriger pour finir.",
    },
    "nouvelles-facons-de-coder": {
      titre: "Nouvelles façons de coder",
      description: "Pas seulement marcher : trier sur un tapis, réagir à chaque tour, se souvenir d’un jour à l’autre, tisser des motifs, partager un programme entre deux héros et jouer de la musique. Neuf mondes, neuf façons de réfléchir.",
    },
    "les-sciences": {
      titre: "Les sciences en blocs",
      description: "Des pièces et des centimes, des aimants, des squelettes d’animaux et la vie à l’âge de pierre : on découvre le monde en programmant.",
    },
  },
  // liens extérieurs de l'accueil
  liens: {
  },
};

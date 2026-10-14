// Allemand (Deutsch). Chaque langue autre que le français est un fichier comme celui-ci (src/langues/<code>.js),
// avec exactement la même structure : copier ce fichier pour ajouter une langue, puis traduire les textes.
// Les clés (noms à gauche, identifiants de niveaux, valeurs comme "devant" dans les conditions) ne se traduisent pas.

const ordinalDe = (n) => `${n}.`;

export default {
  code: "de",
  nom: "Deutsch",
  direction: "ltr",
  // interface commune (accueil, boutons, messages)
  ui: {
    ready: "Setz deine Blöcke zusammen und klicke dann auf Start.",
    empty: "Häng Blöcke unter „Wenn die grüne Flagge angeklickt wird“.",
    stopped: "Programm angehalten. Ändere deine Blöcke und versuch es noch mal.",
    run: "Start",
    stop: "Stopp",
    reset: "Neu anfangen",
    back: "← Alle Spiele",
    program: "Dein Programm",
    blocks: "Blöcke",
    levels: "Level",
    stage: "Das Spielfeld",
    codeSummary: "Meinen Code in JavaScript ansehen",
    codeHelp: "Jeder Block entspricht einer Zeile echtem Code. Hier ist er, so wie ihn ein Programmierer schreiben würde.",
    pythonSummary: "Meinen Code in Python ansehen",
    pythonHelp: "Dasselbe Programm in Python geschrieben: Die Einrückung (die Leerzeichen am Zeilenanfang) zeigt, welche Blöcke in einer Schleife oder Bedingung stehen.",
    winDialog: "Level geschafft",
    stay: "Hierbleiben",
    next: "Nächstes Level",
    starsLabel: (n) => `${n} von 3 Sternen`,
    levelLabel: (i, title, done) => `Level ${i}: ${title}${done ? ", geschafft" : ""}`,
    boucle: "Das Programm dreht sich im Kreis: Es kommt nie ans Ende.",
    levelNum: (i, n) => `Level ${i} von ${n}`,
    winTitle: (last) => (last ? "Du hast alle Level geschafft!" : "Super gemacht!"),
    winText: (n, best, perfect) => perfect
      ? `Perfektes Programm: ${n} ${n > 1 ? "Blöcke" : "Block"}, die kürzeste Lösung. Hier ist dein Code in JavaScript:`
      : `Gelöst mit ${n} Blöcken. Es geht auch mit ${best} Blöcken: Findest du heraus, wie? Hier ist dein Code in JavaScript:`,
    emptyCode: "// Dein Programm ist noch leer.\n",
    emptyPython: "# Dein Programm ist noch leer.\n",
    departBtn: "Startprogramm",
    departRestored: "Das Programm mit dem Fehler ist zurück. Starte es und finde heraus, was nicht stimmt.",
    homeEyebrow: "Programmieren lernen mit Blöcken",
    homeIntro: "Wähle deinen Helden. In jedem Spiel setzt du Blöcke zusammen, um ihm Befehle zu geben: gehen, drehen, wiederholen, entscheiden.",
    play: "Spielen",
    continue: "Weiterspielen",
    progress: (d, n) => `${d} / ${n} Level geschafft`,
    cardLabel: (title, d, n) => `${title}: ${d} von ${n} Leveln geschafft`,
    language: "Sprache",
    parcoursSection: "Einem Weg folgen",
    parcoursIntro: "Level aus verschiedenen Welten, in der richtigen Reihenfolge.",
    universSection: "Alle Welten",
    parcoursEyebrow: "Weg",
    parcoursProgress: (d, n) => `${d} / ${n} Etappen geschafft`,
    parcoursLabel: (titre, i, n) => `Weg ${titre} · Etappe ${i} von ${n}`,
    backParcours: "← Der Weg",
    nextStep: "Nächste Etappe",
    winParcours: "Weg geschafft, super gemacht!",
    stepDone: "geschafft",
    start: "Los geht’s",
    notions: { sequence: "Reihenfolge", orientation: "Drehen", duree: "Notenlängen", boucle: "Schleife", motif: "Wiederholtes Muster", action: "Handeln", condition: "Bedingung", imbrication: "Verschachtelte Bedingungen", parallele: "Gleichzeitig", etat: "Instrumente", creation: "Freies Gestalten", debogage: "Fehlersuche", variable: "Variable", fonction: "Funktion" },
    credit: "BlockHeroes · Block-Editor: Blockly (Apache-2.0-Lizenz), unverändert. Eigene Grafiken, Level und eigener Code.",
  },
  // libellés de tous les blocs : communs, puis vocabulaire de chaque jeu (blocs maison et blocs officiels de Blockly)
  blocs: {
    communs: {
      start: "Wenn %1 angeklickt", flag: "grüne Flagge", startHelp: "Hier beginnt das Programm.",
      left: "nach links drehen ↺", leftHelp: "Dreht sich um eine Vierteldrehung nach links.",
      right: "nach rechts drehen ↻", rightHelp: "Dreht sich um eine Vierteldrehung nach rechts.",
      repeat: "wiederhole %1 mal %2 %3", repeatHelp: "Führt die Blöcke darin so oft aus.",
      untilHelp: "Führt die Blöcke darin aus, bis der Held zu Hause ist.",
      if: "falls %1 dann %2 %3", ifHelp: "Führt die Blöcke darin nur aus, wenn die Bedingung stimmt.",
      ifElse: "falls %1 dann %2 %3 sonst %4 %5", ifElseHelp: "Wählt je nach Bedingung zwischen zwei Gruppen von Blöcken.",
      atGoal: "am Ziel", conditionHelp: "Ein Wahr-oder-falsch-Test über Held und Karte, zum Einstecken in ein „wenn“ oder eine Schleife.",
    },
    crabe: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "der Krabbe beibringen" },
      avancer: "vorwärts gehen",
      avancerAide: "Die Krabbe geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zu Hause",
      conditions: [["Weg vorne", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Muschel hier", "coquillage"]],
      actions: { ramasser: { label: "Muschel aufheben", tooltip: "Hebt die Muschel auf dem Feld der Krabbe auf." } },
    },
    labo: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "der Krabbe beibringen" },
      avancer: "vorwärts gehen",
      avancerAide: "Die Krabbe geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zu Hause",
      conditions: [["Weg vorne", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Muschel hier", "coquillage"]],
      actions: { ramasser: { label: "Muschel aufheben", tooltip: "Hebt die Muschel auf dem Feld der Krabbe auf." } },
    },
    dragon: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "dem Drachen beibringen" },
      avancer: "fliegen",
      avancerAide: "Der Drache fliegt ein Feld geradeaus.",
      jusqua: "wiederhole bis zum Nest",
      conditions: [["Weg vorne", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Laterne vorne", "lanterne"]],
      actions: { souffler: { label: "Feuer speien", tooltip: "Zündet die Laterne direkt vor dem Drachen an." } },
    },
    football: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "neuer Spielzug" },
      avancer: "dribbeln",
      avancerAide: "Der Spieler geht mit dem Ball ein Feld vorwärts.",
      jusqua: "wiederhole bis zum Tor",
      conditions: [["Weg vorne", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Tor in Sicht", "but"], ["Mitspieler in Sicht", "coequipier"]],
      actions: {
        passer: { label: "Ball passen", tooltip: "Passt den Ball zum Mitspieler direkt geradeaus, der ihn zurückspielt." },
        tirer: { label: "aufs Tor schießen", tooltip: "Schießt geradeaus: Das klappt, wenn das Tor in gerader Linie liegt und nichts im Weg ist." },
      },
    },
    espace: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "dem Raumschiff beibringen" },
      avancer: "fliegen",
      avancerAide: "Das Raumschiff fliegt ein Feld vorwärts.",
      jusqua: "wiederhole bis zum Andocken",
      conditions: [["Weg vorne", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Kristall hier", "cristal"], ["Mine voraus", "mine"]],
      actions: { ramasser: { label: "Kristall einsammeln", tooltip: "Sammelt den Kristall auf dem Feld des Raumschiffs ein." } },
    },
    musique: {
      note: "spiele Note %1 für %2", noteAide: "Spielt eine Note mit dem gewählten Instrument.",
      son: "spiele %1 für %2", sonAide: "Spielt einen Schlagzeugklang.",
      silence: "Pause für %1", silenceAide: "Spielt so lange nichts.",
      instrument: "Instrument %1", instrumentAide: "Wählt das Instrument für die nächsten Noten dieser Spur.",
      notes: { sol_grave: "tiefes G", la_grave: "tiefes A", si_grave: "tiefes H", do: "C", re: "D", mi: "E", fa: "F", sol: "G", la: "A", si: "H", do_aigu: "hohes C" },
      sons: { boum: "bumm (große Trommel)", tchak: "tschak (Snare)", tss: "tss (Hi-Hat)", clap: "klatsch" },
      instruments: { piano: "Klavier", synthe: "Synthesizer", xylophone: "Xylofon", basse: "Bass" },
      durees: { "0.5": "½ Schlag", 1: "1 Schlag", 2: "2 Schläge", 4: "4 Schläge" },
    },
  },
  // textes de chaque jeu (titre, libellés des blocs, noms des fonctions JavaScript, messages)
  jeux: {
    crabe: {
      titre: "Code-Krabbe",
      accroche: "Führe die Krabbe über das Riff zu ihrer Seeanemone und sammle unterwegs die Muscheln ein.",
      notions: ["Reihenfolgen", "Schleifen", "Bedingungen"],
      page: {
        eyebrow: "Code-Krabbe · Programmier-Mission",
        headline: "Programmiere die Krabbe",
        intro: "Setz Blöcke unter die grüne Flagge und starte dann dein Programm: Die Krabbe führt deine Befehle einen nach dem anderen aus.",
        canvasLabel: "Das Riff: die Krabbe, ihr Weg und ihre Seeanemone",
      },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "pickUpShell();" },
        arrivee: "isHome()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", coquillage: "shellHere()" },
      },
      messages: {
        running: "Die Krabbe folgt deinem Programm…",
        reset: "Die Krabbe ist wieder am Start.",
        win: "Super, die Krabbe ist zu Hause angekommen!",
        crash: "Autsch! Die Krabbe ist gegen die Koralle gestoßen. Schau, wo sie stehen geblieben ist.",
        actionfail: "Auf diesem Feld gibt es keine Muschel zum Aufheben.",
        short: "Die Krabbe ist stehen geblieben, bevor sie ihre Anemone erreicht hat. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge.",
        targets: (left) => `Die Krabbe ist zu Hause, aber ${left} ${left > 1 ? "Muscheln warten" : "Muschel wartet"} noch darauf, aufgehoben zu werden.`,
      },
    },
    labo: {
      titre: "Blocklabor",
      accroche: "Probiere die offiziellen Blockly-Blöcke einzeln aus: Schleifen, Logik, Zahlen, Variablen, Prozeduren und Listen.",
      notions: ["Schleifen", "Logik", "Variablen", "Prozeduren"],
      page: {
        eyebrow: "Blocklabor · Prüfstand",
        headline: "Probiere die Blöcke aus",
        intro: "Jedes Level stellt einen offiziellen Block vor. Zieh ihn in dein Programm und starte es.",
        canvasLabel: "Das Testriff: die Krabbe, ihr Weg und ihre Seeanemone",
      },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "pickUpShell();" },
        arrivee: "isHome()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", coquillage: "shellHere()" },
      },
      messages: {
        running: "Die Krabbe folgt deinem Programm…",
        reset: "Die Krabbe ist wieder am Start.",
        win: "Super, die Krabbe ist zu Hause angekommen!",
        crash: "Autsch! Die Krabbe ist gegen die Koralle gestoßen. Schau, wo sie stehen geblieben ist.",
        actionfail: "Auf diesem Feld gibt es keine Muschel zum Aufheben.",
        short: "Die Krabbe ist stehen geblieben, bevor sie ihre Anemone erreicht hat. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge.",
        targets: (left) => `Die Krabbe ist zu Hause, aber ${left} ${left > 1 ? "Muscheln warten" : "Muschel wartet"} noch darauf, aufgehoben zu werden.`,
      },
    },
    dragon: {
      titre: "Der kleine Drache",
      accroche: "Lass den kleinen Drachen zurück zu seinem Nest fliegen und zünde mit seinem Feueratem alle Laternen an.",
      notions: ["Reihenfolgen", "Schleifen", "Bedingungen", "nach vorne handeln"],
      page: {
        eyebrow: "Der kleine Drache · Programmier-Mission",
        headline: "Programmiere den Drachen",
        intro: "Setz Blöcke unter die grüne Flagge: Der Drache fliegt, dreht sich und speit Feuer, um die Laternen anzuzünden, bevor er zurück in sein Nest fliegt.",
        canvasLabel: "Der Himmel des Drachen: die Berge, die Laternen und sein Nest",
      },
      code: {
        appels: { avancer: "fly();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", souffler: "breatheFire();" },
        arrivee: "atNest()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", lanterne: "lanternAhead()" },
      },
      messages: {
        running: "Der Drache folgt deinem Programm…",
        reset: "Der Drache ist wieder am Start.",
        win: "Super, der Drache ist zurück in seinem Nest!",
        crash: "Autsch! Der Drache ist gegen etwas gestoßen. Er kann nicht durch Berge oder Laternen fliegen.",
        actionfail: "Der Drache hat ins Leere Feuer gespien: Direkt vor ihm ist keine Laterne.",
        short: "Der Drache ist stehen geblieben, bevor er sein Nest erreicht hat. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge.",
        targets: (left) => `Der Drache ist zu Hause, aber ${left} ${left > 1 ? "Laternen sind" : "Laterne ist"} noch nicht angezündet.`,
      },
    },
    football: {
      titre: "Fußball",
      accroche: "Dribble an den Verteidigern vorbei, spiel deinen Mitspielern Pässe zu und schieß ein Tor.",
      notions: ["Reihenfolgen", "verschachtelte Schleifen", "Bedingungen", "weit sehen"],
      page: {
        eyebrow: "Fußball · Programmier-Mission",
        headline: "Programmiere den Spieler",
        intro: "Setz Blöcke unter die grüne Flagge: Der Spieler dribbelt, dreht sich, passt und schießt, wenn er das Tor sieht.",
        canvasLabel: "Das Spielfeld: der Spieler, die Verteidiger, die Mitspieler und das Tor",
      },
      code: {
        appels: { avancer: "dribble();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", passer: "passBall();", tirer: "shoot();" },
        arrivee: "goalScored()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", but: "goalInSight()", coequipier: "teammateInSight()" },
      },
      messages: {
        running: "Der Spieler folgt deinem Programm…",
        reset: "Der Spieler ist wieder beim Anstoß.",
        win: "TOOOR! Super gespielt!",
        crash: "Autsch! Der Spieler ist gegen einen Verteidiger gelaufen oder vom Spielfeld gerannt.",
        actionfail: "Daneben! Der Ball fliegt geradeaus: Der Mitspieler oder das Tor muss in gerader Linie vorne sein, ohne dass etwas im Weg ist.",
        short: "Das Spiel ist vorbei, aber der Spieler hat kein Tor geschossen. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge.",
        targets: (left) => `Tor! Aber ${left} ${left > 1 ? "Mitspieler haben" : "Mitspieler hat"} keinen Pass bekommen.`,
      },
    },
    espace: {
      titre: "Kosmos-Mission",
      accroche: "Steuere das kleine Raumschiff zwischen den Asteroiden hindurch zum Roboter, sammle Kristalle ein und weiche den Minen aus.",
      notions: ["Reihenfolgen", "Schleifen", "Bedingungen", "Fehlersuche"],
      page: {
        eyebrow: "Kosmos-Mission · Programmier-Mission",
        headline: "Programmiere das Raumschiff",
        intro: "Setze Blöcke unter die grüne Flagge: Das kleine Raumschiff fliegt, dreht sich und sammelt Kristalle ein, um den wartenden Roboter zu erreichen – ohne einen Asteroiden oder eine Mine zu berühren.",
        canvasLabel: "Der Weltraum: das Raumschiff, die Asteroiden, die Minen, die Kristalle und der Roboter",
      },
      code: {
        appels: { avancer: "flyForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "collectCrystal();" },
        arrivee: "isDocked()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", cristal: "crystalHere()", mine: "mineAhead()" },
      },
      messages: {
        running: "Das Raumschiff folgt deinem Programm…",
        reset: "Das Raumschiff ist wieder am Start.",
        win: "Super, der Roboter ist gerettet!",
        crash: "Bumm! Das Raumschiff ist gegen einen Asteroiden oder eine Mine geflogen. Schau, wo es stehen geblieben ist.",
        actionfail: "Auf diesem Feld gibt es keinen Kristall zum Einsammeln.",
        short: "Das Raumschiff ist stehen geblieben, bevor es den Roboter erreicht hat. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge.",
        targets: (left) => `Der Roboter ist gerettet, aber ${left} ${left > 1 ? "Kristalle liegen" : "Kristall liegt"} noch da.`,
      },
    },
    musique: {
      titre: "Musikstudio",
      accroche: "Komponiere Musik mit Blöcken: Noten, Schlagzeug, Instrumente und mehrere Spuren, die zusammen spielen.",
      notions: ["Reihenfolgen", "Schleifen", "gleichzeitige Spuren"],
      page: {
        eyebrow: "Musikstudio · Programmier-Mission",
        headline: "Komponiere deine Musik",
        intro: "Jeder Block spielt eine Note oder einen Klang, einen nach dem anderen. Mehrere „grüne Flagge“-Blöcke spielen gleichzeitig, wie die Musiker in einer Band.",
        canvasLabel: "Die Partitur: eine Zeile pro Spur, eine Farbe pro Note",
      },
      code: { quand: "whenFlagClicked", note: "playNote", son: "playSound", silence: "rest", instrument: "setInstrument" },
      messages: {
        model: "Vorlage anhören",
        modelPlaying: "Hör dir die Vorlage gut an…",
        running: "Deine Musik spielt…",
        reset: "Musik angehalten.",
        win: "Super, genau so ist es!",
        winLibre: "Schöne Komposition!",
        vide: "Deine Musik ist leer: Füge Blöcke unter der grünen Flagge hinzu.",
        tropDeBlocs: (max) => `Du darfst höchstens ${max} Blöcke benutzen. Such nach dem, was sich wiederholt!`,
        tropLong: "Deine Musik ist zu lang: Benutze weniger Wiederholungen.",
        court: (manque) => `Deine Musik muss mindestens 8 Schläge lang sein: Es fehlen noch ${manque}.`,
        pistes: (attendues, jouees) => `Es müssen ${attendues} Spuren gleichzeitig spielen, deine Musik hat ${jouees}. Füge einen „Wenn grüne Flagge angeklickt“-Block hinzu.`,
        note: (i, attendu, joue) => `Die ${ordinalDe(i)} Note sollte ${attendu} sein, deine Musik spielt ${joue}.`,
        manque: (i, attendu) => `Da fehlt etwas: Die ${ordinalDe(i)} Note sollte ${attendu} sein.`,
        enTrop: (i) => `Ab der ${ordinalDe(i)} Note sind zu viele Noten da.`,
        instrument: (nom) => `Die Noten stimmen, aber diese Spur muss gespielt werden von: ${nom}.`,
        unePiste: "Eine der Spuren stimmt nicht. ",
        silenceNom: "eine Pause",
        pendant: (nom, duree) => `${nom} (${duree})`,
        vide2: "Hier erscheint deine Musik",
        piste: (i) => `${i}`,
        pasDeSon: "Auf diesem Gerät gibt es keinen Ton, aber die Partitur wird trotzdem angezeigt.",
      },
    },
  },
  // titre et consigne de chaque niveau
  niveaux: {
    crabe: {
      "01-premiers-pas": {
        titre: "Erste Schritte",
        consigne: "Die Krabbe möchte nach Hause zu ihrer Seeanemone. Zieh den Block „vorwärts gehen“ so oft wie nötig unter den gelben Block und klicke dann auf Start.",
      },
      "02-le-virage": {
        titre: "Die Kurve",
        consigne: "Der Weg macht eine Kurve! Die Krabbe dreht sich auf der Stelle. Pass auf: Ihr Links und Rechts hängt davon ab, in welche Richtung sie schaut.",
      },
      "03-zigzag": {
        titre: "Zickzack",
        consigne: "Ein Weg wie eine Treppe. Wie viele Blöcke brauchst du, um unten anzukommen?",
      },
      "04-repeter": {
        titre: "Wiederholen",
        consigne: "Dieser Weg ist sehr lang und du hast nur 3 Blöcke. Der orange Block „wiederhole“ führt das, was in ihm steckt, mehrmals aus.",
      },
      "05-l-escalier": {
        titre: "Die Treppe",
        consigne: "Hast du im Level Zickzack ein Muster entdeckt? Steck es in ein „wiederhole“: 7 Blöcke reichen für diese große Treppe.",
      },
      "06-les-coquillages": {
        titre: "Die Muscheln",
        consigne: "Sammle alle Muscheln ein, bevor du in die Anemone gehst. Such nach dem, was sich wiederholt!",
      },
      "07-le-tourbillon": {
        titre: "Der Strudel",
        consigne: "Die Krabbe muss selbst entscheiden. „wiederhole bis zu Hause“ macht weiter, bis sie ankommt, und mit „falls … sonst“ kann sie wählen: vorwärts gehen, wenn vorne ein Weg ist, sonst drehen.",
      },
      "08-le-labyrinthe": {
        titre: "Das Labyrinth",
        consigne: "Diesmal biegt der Weg in beide Richtungen ab. Die Krabbe schaut nach vorne, dann nach links, bevor sie wählt. Tipp: Du kannst ein „falls“ in ein anderes stecken.",
      },
      "09-la-chasse-aux-tresors": {
        titre: "Die Schatzsuche",
        consigne: "Der Strudel ist zurück, mit versteckten Muscheln. Auf jedem Feld muss die Krabbe nachsehen, ob eine unter ihren Scheren liegt.",
      },
      "10-le-programme-deraille": {
        titre: "Das Programm entgleist",
        consigne: "Das Programm der Krabbe ist schon da, aber es scheitert unterwegs: Es versucht, eine Muschel aufzuheben, wo keine liegt. Starte es, finde den fehlenden Schritt in der Schleife und repariere es.",
      },
      "11-le-compteur": {
        titre: "Der Zähler",
        consigne: "Beide Teile des Wegs sind gleich lang. Erstelle eine Variable n, setze sie einmal auf diese Länge und benutze n in beiden „wiederhole“-Blöcken.",
      },
      "12-le-sac-a-coquillages": {
        titre: "Der Muschelsack",
        consigne: "Zähle die Muscheln in einer Variablen: Beginne bei 0, addiere bei jeder aufgesammelten Muschel 1 und geh weiter, solange der Sack weniger als 3 enthält. Die Seeanemone liegt direkt hinter der letzten Muschel.",
      },
      "13-le-geste-oublie": {
        titre: "Die vergessene Bewegung",
        consigne: "Das Programm benutzt eine Funktion „pick_step“, die dreimal aufgerufen wird, aber die Krabbe kommt nicht mit allen Muscheln an. Sieh dir die Funktion an, finde, was fehlt, und repariere sie.",
      },
    },
    labo: {
      "01-tant-que": {
        titre: "Wiederhole bis",
        consigne: "Zieh den Block „wiederhole bis“, steck den Test „am Ziel“ hinein und leg „vorwärts“ dazwischen. Die Krabbe läuft, bis sie zu Hause ist.",
      },
      "02-si-sinon": {
        titre: "Wenn, sonst",
        consigne: "Der Weg windet sich. Benutze in einer Schleife „wiederhole bis am Ziel“: „wenn Weg voraus, vorwärts, sonst nach rechts drehen“.",
      },
      "03-repeter-n": {
        titre: "n-mal wiederholen",
        consigne: "Nimm den offiziellen Block „wiederhole mal“: Zähl die Felder bis zur Seeanemone und tipp die Zahl ein.",
      },
      "04-sinon-si": {
        titre: "Sonst wenn",
        consigne: "Der Weg gabelt sich an jeder Kurve. Benutze „wenn … sonst wenn … sonst“: vorwärts, wenn frei, sonst links, wenn möglich, sonst rechts.",
      },
      "05-non": {
        titre: "Nicht",
        consigne: "Wiederhole, solange die Krabbe NICHT am Ziel ist: Steck „nicht“ in den Block „wiederhole solange“ und den Test „am Ziel“ in „nicht“.",
      },
      "06-et": {
        titre: "Und",
        consigne: "Sammle die Muscheln nur an Kreuzungen, wo links UND rechts frei ist. Verbinde die beiden Tests mit „und“.",
      },
      "07-ou": {
        titre: "Oder",
        consigne: "Muscheln verstecken sich dort, wo seitlich eine Nische ist, links ODER rechts. Verbinde die beiden Tests mit „oder“.",
      },
      "08-calcul": {
        titre: "Eine Rechnung",
        consigne: "Die Seeanemone ist 6 Felder entfernt. Steck eine Rechnung (z. B. 2 × 3) in „wiederhole mal“.",
      },
      "09-variable": {
        titre: "Eine Variable",
        consigne: "Erstelle eine Variable n, setze sie auf 6 und wiederhole „vorwärts“ n-mal: Nimm den Block „n“, um ihren Wert zu benutzen.",
      },
      "10-changer": {
        titre: "Eine Variable ändern",
        consigne: "Eine neue Variable beginnt bei 0. Bring sie mit „ändere n um“ auf 6 und wiederhole „vorwärts“ n-mal.",
      },
      "11-comparer": {
        titre: "Vergleichen",
        consigne: "Setze n auf 0 und wiederhole, solange n < 5: Geh vorwärts und addiere jedes Mal 1 zu n.",
      },
      "12-procedure": {
        titre: "Eine Prozedur",
        consigne: "Der Weg ist eine Treppe aus denselben vier Bewegungen. Definiere eine Prozedur mit diesen Bewegungen und ruf sie dreimal auf.",
      },
      "13-parametre": {
        titre: "Ein Parameter",
        consigne: "Definiere eine Prozedur mit einem Parameter n, die n Felder vorwärts geht (mit ⚙ fügst du n hinzu). Ruf sie mit 3 auf, dreh dich nach rechts, ruf sie mit 2 auf.",
      },
      "14-liste": {
        titre: "Eine Liste",
        consigne: "Leg die Liste [3, 2] in eine Variable. Geh so viele Felder vorwärts wie ihr erstes Element, dreh dich nach rechts, dann so viele wie ihr zweites.",
      },
      "15-longueur": {
        titre: "Länge einer Liste",
        consigne: "Leg eine Liste mit 3 Elementen in eine Variable und wiederhole „vorwärts“ so oft, wie die Liste lang ist.",
      },
    },
    dragon: {
      "01-premier-envol": {
        titre: "Der erste Flug",
        consigne: "Der kleine Drache fliegt nach Hause zu seinem Nest. Zieh den Block „fliegen“ so oft wie nötig unter den gelben Block und klicke dann auf Start.",
      },
      "02-premiere-lanterne": {
        titre: "Die erste Laterne",
        consigne: "Eine Laterne wartet darauf, angezündet zu werden. Der Drache speit Feuer geradeaus: Dreh ihn zur Laterne, bevor er Feuer speit.",
      },
      "03-l-allee-des-lanternes": {
        titre: "Die Laternenallee",
        consigne: "Drei Laternen und immer dieselben Bewegungen. Finde das Muster und steck es in ein „wiederhole“.",
      },
      "04-le-tour-de-la-montagne": {
        titre: "Rund um den Berg",
        consigne: "Der Drache fliegt um den Berg herum, ohne zu wissen, wie viele Felder er fliegen muss. Mit „wiederhole bis zum Nest“ und „falls … sonst“ kann er selbst entscheiden.",
      },
      "05-lanternes-cachees": {
        titre: "Versteckte Laternen",
        consigne: "Manche Laternen verstecken sich links vom Weg, aber nicht überall. Auf jedem Feld schaut der Drache nach links und speit nur Feuer, wenn er eine Laterne sieht.",
      },
      "06-la-grande-tournee": {
        titre: "Die große Runde",
        consigne: "Wieder rund um den Berg, mit einer Laterne an jeder Ecke. Der Drache muss jede Laterne, die er vor sich findet, anzünden, bevor er sich dreht.",
      },
      "07-la-torche-capricieuse": {
        titre: "Die launische Fackel",
        consigne: "Der Drache speit auf jedem Feld Feuer, sogar dort, wo keine Laterne ist! Starte das Programm und repariere es so, dass der Drache nur Feuer speit, wenn eine Laterne da ist.",
      },
      "08-la-recette-du-dragon": {
        titre: "Das Rezept des Drachen",
        consigne: "Drei Laternen hängen über dem Weg. Schreibe eine Funktion mit den vier Bewegungen, die eine Laterne anzünden (fliegen, links drehen, Feuer speien, rechts drehen), und ruf sie dreimal auf.",
      },
    },
    football: {
      "01-coup-d-envoi": {
        titre: "Anstoß",
        consigne: "Der Spieler kann nicht ins Tor laufen: Er muss schießen, wenn das Tor direkt vor ihm ist. Dribble bis zur Ecke, dreh dich zum Tor und schieß!",
      },
      "02-le-contournement": {
        titre: "Kurve auf Kurve",
        consigne: "Der Weg biegt zweimal ab: erst rechts, dann links, und dann aufs Tor schießen. Achtung: Links und rechts hängen davon ab, in welche Richtung der Spieler schaut.",
      },
      "03-la-course": {
        titre: "Der Sprint",
        consigne: "Ein langer Lauf an der Seitenlinie! Statt denselben Block immer wieder zu stapeln, benutze „wiederhole“, dreh dich dann und schieße.",
      },
      "04-le-une-deux": {
        titre: "Der Doppelpass",
        consigne: "Ein Mitspieler wartet auf den Ball. Ein Pass geht in gerader Linie, so weit wie nötig: Spiel ihm den Ball zu und schieß dann ein Tor.",
      },
      "05-le-slalom": {
        titre: "Der Slalom",
        consigne: "Überall Verteidiger! Der Weg wiederholt sich: Finde das Muster und steck es in ein „wiederhole“. Höchstens 6 Blöcke.",
      },
      "06-l-echauffement": {
        titre: "Das Aufwärmen",
        consigne: "Drei lange Treppenstufen. Selbst mit einem „wiederhole“ ist es zu lang: Steck ein „wiederhole“ in ein anderes „wiederhole“. Höchstens 7 Blöcke.",
      },
      "07-voir-le-but": {
        titre: "Das Tor im Blick",
        consigne: "Der Spieler kennt den Weg nicht. Bei jedem Schritt schaut er: Wenn er das Tor sieht, schießt er; sonst geht er vorwärts oder dreht sich, wenn der Weg versperrt ist.",
      },
      "08-la-passe-decisive": {
        titre: "Der entscheidende Pass",
        consigne: "Mitspieler warten oben am Spielfeldrand, aber nicht überall! Schau auf jedem Feld nach oben: Spiele nur ab, wenn dort einer steht. Dann lauf weiter und schieße.",
      },
      "09-la-grande-finale": {
        titre: "Das große Finale",
        consigne: "Zwei Mitspieler und das Tor, ohne zu wissen, wo sie sind. Vor jedem Schritt: Pass, wenn du einen Mitspieler siehst, schieß, wenn du das Tor siehst, sonst geh vorwärts oder dreh dich.",
      },
      "10-le-tir-manque": {
        titre: "Der verfehlte Schuss",
        consigne: "Der Spieler dribbelt im Slalom, schießt aber zu früh, und der Ball fliegt geradewegs auf einen Verteidiger. Starte das Programm, finde den Fehler in der Schleife und repariere ihn.",
      },
      "11-le-compteur-de-passes": {
        titre: "Der Passzähler",
        consigne: "Drei Mitspieler umgeben den Spieler. Zähle die Pässe in einer Variablen: Wiederhole, solange sie unter 3 ist (passen, nach rechts drehen, 1 addieren), und schieße dann aufs Tor.",
      },
    },
    espace: {
      "01-decollage": {
        titre: "Start",
        consigne: "Das kleine Raumschiff möchte zum Roboter, der an seiner Andockstation wartet. Ziehe den Block „fliegen“ so oft wie nötig unter den gelben Block und klicke dann auf Start.",
      },
      "02-virage-serre": {
        titre: "Enge Kurve",
        consigne: "Der Weg biegt zwischen den Asteroiden ab! Das Raumschiff dreht sich auf der Stelle. Achtung: Links und rechts hängen davon ab, in welche Richtung es schaut.",
      },
      "03-demi-tour": {
        titre: "Kehrtwende",
        consigne: "Zwei Kurven hintereinander schicken das Raumschiff in die andere Richtung zurück. Plane die ganze Strecke, bevor du dein Programm baust.",
      },
      "04-ligne-droite": {
        titre: "Gerade Strecke",
        consigne: "Der Roboter ist weit weg! Statt denselben Block immer wieder zu stapeln, benutze „wiederhole“.",
      },
      "05-escalier-d-asteroides": {
        titre: "Asteroiden-Treppe",
        consigne: "Dieselbe kleine Bewegung kommt immer wieder, wie bei einer Treppe. Finde das Muster und packe es in eine Schleife.",
      },
      "06-premiers-cristaux": {
        titre: "Erste Kristalle",
        consigne: "Auf dem Weg schweben Kristalle. Halte auf jedem an und benutze „Kristall einsammeln“, bevor du weiterfliegst. Finde das Muster!",
      },
      "07-le-tourbillon-spatial": {
        titre: "Weltraumwirbel",
        consigne: "Du musst die Felder nicht zählen: Wiederhole „wenn der Weg vorne frei ist, fliegen, sonst nach rechts drehen“, bis das Raumschiff andockt.",
      },
      "08-champ-de-mines": {
        titre: "Minenfeld",
        consigne: "Mal blockiert ein Asteroid die Kurve, mal eine Mine, und du musst nicht immer in dieselbe Richtung abbiegen. Teste „Mine voraus“.",
      },
      "09-la-ceinture-de-cristaux": {
        titre: "Der Kristallgürtel",
        consigne: "Kristalle, Asteroiden und Minen auf einmal! Nutze alles, was du kannst: einsammeln, fliegen, in die richtige Richtung drehen.",
      },
      "10-navigation-en-panne": {
        titre: "Navigationsfehler",
        consigne: "Der Bordcomputer hat einen Fehler: Sein Programm ist schon da, aber das Raumschiff stürzt am Ende ab. Starte es, sieh, wo es schiefgeht, und repariere dann die Blöcke. Mit dem Knopf „Startprogramm“ kommt es zurück.",
      },
      "11-le-grand-slalom": {
        titre: "Der große Slalom",
        consigne: "Die Route hat drei gerade Strecken unterschiedlicher Länge. Schreibe eine Funktion mit einem Parameter n, die n Felder fliegt, und ruf sie mit 4, 2 und 3 auf (zwischen den Aufrufen nach rechts drehen).",
      },
    },
    musique: {
      "01-premieres-notes": {
        titre: "Erste Noten",
        consigne: "Zieh den Block „spiele Note“ unter die grüne Flagge und wähle die Note aus der Liste. Spiel C, D, E und klicke dann auf Start, um zuzuhören.",
      },
      "02-au-clair-de-la-lune": {
        titre: "Au clair de la lune",
        consigne: "Ein berühmtes französisches Lied! Manche Noten dauern länger: Ändere ihre Länge im Block. Klicke auf „Vorlage anhören“, um es dir anzuhören.",
      },
      "03-le-rythme": {
        titre: "Der Rhythmus",
        consigne: "Zeit fürs Schlagzeug: bumm, tschak, bumm, tschak… viermal. Du hast nur 3 Blöcke: Benutze „wiederhole“.",
      },
      "04-frere-jacques": {
        titre: "Bruder Jakob",
        consigne: "In diesem Lied wird jeder Teil zweimal gespielt. Finde die Teile und steck jeden in ein „wiederhole“. Vergiss nicht: G dauert 2 Schläge.",
      },
      "05-en-meme-temps": {
        titre: "Gleichzeitig",
        consigne: "Zwei Spuren spielen zusammen: die Melodie und das Schlagzeug. Füge einen zweiten „Wenn grüne Flagge angeklickt“-Block hinzu: Alles darunter startet gleichzeitig mit dem ersten.",
      },
      "06-le-groupe": {
        titre: "Die Band",
        consigne: "Drei Musiker: Das Klavier spielt die Melodie, der Bass spielt C und dann tiefes G (je 4 Schläge) und das Schlagzeug hält den Takt. Der Block „Instrument“ wählt, wer die Spur spielt.",
      },
      "07-studio-libre": {
        titre: "Freies Studio",
        consigne: "Jetzt komponierst du! Alle Blöcke sind da. Mach ein Musikstück, das mindestens 8 Schläge lang ist, mit so vielen Spuren, wie du willst.",
      },
    },
  },
  // parcours
  parcours: {
    "premiers-pas": {
      titre: "Erste Schritte",
      description: "Zum Einstieg: Befehle in der richtigen Reihenfolge geben und sie dann wiederholen. Die Krabbe, die Musik, der Drache und der Fußball wechseln sich ab.",
    },
    "decider-seul": {
      titre: "Selbst entscheiden",
      description: "Der Held kennt den Weg nicht vorher: Er schaut sich um und wählt. Schleifen bis zum Ziel und Bedingungen.",
    },
    "le-grand-voyage": {
      titre: "Die große Reise",
      description: "Der ganze Weg, von den ersten Befehlen bis zu Spuren, die gleichzeitig spielen. Jede Idee einmal, in der richtigen Reihenfolge.",
    },
    "les-super-pouvoirs": {
      titre: "Die Superkräfte des Codes",
      description: "Zwei starke Ideen: einen Wert in einer Variablen merken und Bewegungen in einer Funktion bündeln, um sie wiederzuverwenden. Krabbe, Drache, Fußball und Weltraum wechseln sich ab, bis zu einem letzten Fehler, den du beheben musst.",
    },
    "la-chasse-aux-bugs": {
      titre: "Die Fehlerjagd",
      description: "Jedes Programm ist schon geschrieben, enthält aber einen Fehler. Starte es, finde die Stelle, an der es schiefgeht, und repariere die Blöcke. Krabbe, Drache, Fußball und Weltraum wechseln sich ab.",
    },
  },
  // liens extérieurs de l'accueil
  liens: {
    "music-lab": { titre: "Music Lab (Code.org)", accroche: "Um mit Musik weiterzumachen: das Studio von Code.org, mit Stücken von echten Künstlern. Öffnet sich auf deren Website, Internetverbindung nötig.", bouton: "Öffnen" },
  },
};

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
    empty: "Häng Blöcke unter „Wenn grüne Flagge angeklickt“.",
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
      ? `Perfektes Programm: ${n} ${n > 1 ? "Blöcke" : "Block"}, die kürzeste Lösung.`
      : `Gelöst mit ${n} Blöcken. Es geht auch mit ${best} Blöcken: Findest du heraus, wie?`,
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
    notions: { sequence: "Reihenfolge", orientation: "Drehen", duree: "Notenlängen", boucle: "Schleife", motif: "Wiederholtes Muster", action: "Handeln", condition: "Bedingung", imbrication: "Verschachtelte Bedingungen", parallele: "Gleichzeitig", etat: "Instrumente", creation: "Freies Gestalten", debogage: "Fehlersuche", variable: "Variable", fonction: "Funktion", logique: "Logik", calcul: "Rechnen", algorithme: "Algorithmus", evenement: "Ereignis", son: "Klang" },
    creer: {
      carte: { titre: "Baue ein Labyrinth", accroche: "Zeichne dein eigenes Labyrinth, löse es mit Blöcken und teile es mit einem Freund.", bouton: "Erstellen" },
      titre: "Baue ein Labyrinth",
      intro: "Zeichne ein Labyrinth und löse es dann selbst mit Blöcken. Findet dein Programm hinaus, bekommst du einen Link zum Teilen: Ein Freund kann dein Labyrinth spielen!",
      grilleLabel: "Labyrinth-Editor: klicken oder ziehen zum Zeichnen",
      outils: { mur: "Wand", chemin: "Weg", depart: "Start", sortie: "Ausgang" },
      vider: "Alles löschen",
      taille: "Größe", directionTitre: "Startrichtung", max: "Blockgrenze (0 = keine)", blocsTitre: "Verfügbare Blöcke",
      blocsNoms: { avancer: "Rollen", gauche: "Nach links drehen", droite: "Nach rechts drehen", repeter: "Wiederholen", jusqua: "Wiederholen bis zum Ausgang", si: "Falls", sinon: "Falls / sonst" },
      aleatoire: "Zufälliges Labyrinth", murs: "Alles Wände",
      tester: "Mein Labyrinth testen",
      retour: "← Zurück zum Editor",
      erreurs: { taille: "Dieses Labyrinth ist nicht gültig.", departSortie: "Setze genau einen Start und einen Ausgang.", chemin: "Der Ausgang ist vom Start aus nicht erreichbar: Öffne einen Weg!", outils: "Behalte mindestens den Block „rollen“." },
      partage: { titre: (n) => `Dein Labyrinth funktioniert mit ${n} ${n > 1 ? "Blöcken" : "Block"}!`, texte: "Teile diesen Link: Dein Freund versucht, deine Blockzahl zu unterbieten.", lien: "Link zu deinem Labyrinth", copier: "Link kopieren", copie: "Kopiert!" },
      invalide: "Dieser Link ist kein gültiges Labyrinth.",
    },
    son: { actif: "Ton an", coupe: "Ton aus" },
    versionTest: "Testversion",
    lire: "Vorlesen",
    mode: { titre: "Anzeigemodus", images: "Bilder", mixte: "Bilder und Wörter", mots: "Wörter" },
    credits: { titre: "Quellen und Lizenzen", intro: "BlockHeroes verwendet Inhalte, die andere Personen gemacht haben. Hier steht, was es ist, wer es gemacht hat und unter welcher Lizenz es verwendet wird.", lien: "Quellen", par: "Von", licence: "Lizenz", fichiers: "Verwendete Dateien", usages: { voix: "Stimmen für das Vorlesen (Bildermodus), mit Piper erzeugt: französische Stimme nach der SIWIS-Datenbank (Universität Edinburgh), deutsche Stimme von Thorsten Müller, englische Stimme nach Keith Itos LJ Speech.", editeur: "Blockeditor (Code unverändert).", police: "Schriftart der Oberfläche.", sons: "Klangproben für das Musikstudio: Klavier, Xylofon, Schlagzeug, Triangel und Kuhglocke (gekürzt, normalisiert und in MP3 umgewandelt).", guitare: "Gitarrenproben für das Musikstudio (gekürzt, normalisiert und in MP3 umgewandelt).", bruitages: "Tier- und Naturgeräusche für das Freie Studio (gekürzt, normalisiert und in MP3 umgewandelt). Urheber und Lizenz jedes Geräuschs stehen unten.", personnages: "Bilder der Helden und Schurken in den Spielen, mit Erlaubnis der techeroes gGmbH verwendet (alle Rechte vorbehalten)." } },
    profils: { joueur: "Spieler", invite: "Gast", nouveau: "+ Neuer Spieler…", prenom: "Name des Spielers?", effacer: "Diesen Spieler löschen", confirmeInvite: () => `Fortschritt des Gasts löschen?`, confirmeSupprimer: (nom) => `Spieler „${nom}“ und seinen Fortschritt löschen?` },
    ecouter: "Vorlage anhören",
    sonCode: { note: "playNote", bruitage: "playSound" },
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
      atGoal: "am Ziel", conditionHelp: "Ein Wahr-oder-falsch-Test über Held und Karte, zum Einstecken in ein „falls“ oder eine Schleife.",
      jouerNote: "spiele Note %1", jouerNoteAide: "Spielt eine Note der Tonleiter.",
      notes: { do: "C", re: "D", mi: "E", fa: "F", sol: "G", la: "A", si: "H", do2: "hohes C" },
      bruitage: "spiele Geräusch %1", bruitageAide: "Spielt ein kurzes Geräusch.",
      bruits: { bip: "Piepton", succes: "Erfolg", erreur: "Fehler", piece: "Münze", sifflet: "Pfiff" },
    },
    crabe: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "der Krabbe beibringen" },
      avancer: "vorwärts gehen",
      avancerAide: "Die Krabbe geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zu Hause",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Muschel hier", "coquillage"]],
      actions: { ramasser: { label: "Muschel aufheben", tooltip: "Hebt die Muschel auf dem Feld der Krabbe auf." } },
    },
    labo: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "der Krabbe beibringen" },
      avancer: "vorwärts gehen",
      avancerAide: "Die Krabbe geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zu Hause",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Muschel hier", "coquillage"]],
      actions: { ramasser: { label: "Muschel aufheben", tooltip: "Hebt die Muschel auf dem Feld der Krabbe auf." } },
    },
    dragon: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "dem Drachen beibringen" },
      avancer: "fliegen",
      avancerAide: "Der Drache fliegt ein Feld geradeaus.",
      jusqua: "wiederhole bis zum Nest",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Laterne voraus", "lanterne"]],
      actions: { souffler: { label: "Feuer speien", tooltip: "Zündet die Laterne direkt vor dem Drachen an." } },
    },
    football: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "neuer Spielzug" },
      avancer: "dribbeln",
      avancerAide: "Der Spieler geht mit dem Ball ein Feld vorwärts.",
      jusqua: "wiederhole bis zum Tor",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Tor in Sicht", "but"], ["Mitspieler in Sicht", "coequipier"]],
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
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Kristall hier", "cristal"], ["Mine voraus", "mine"]],
      actions: { ramasser: { label: "Kristall einsammeln", tooltip: "Sammelt den Kristall auf dem Feld des Raumschiffs ein." } },
    },
    musique: {
      note: "spiele Note %1 für %2", noteAide: "Spielt eine Note mit dem gewählten Instrument.",
      son: "spiele %1 für %2", sonAide: "Spielt einen Schlagzeugklang.",
      silence: "Pause für %1", silenceAide: "Spielt so lange nichts.",
      instrument: "Instrument %1", instrumentAide: "Wählt das Instrument für die nächsten Noten dieser Spur.",
      notes: { sol_grave: "tiefes G", la_grave: "tiefes A", si_grave: "tiefes H", do: "C", re: "D", mi: "E", fa: "F", sol: "G", la: "A", si: "H", do_aigu: "hohes C" },
      sons: { boum: "bumm (große Trommel)", tchak: "tschak (Snare)", tss: "tss (Hi-Hat)", clap: "klatsch", triangle: "Triangel", cloche: "Kuhglocke" },
      instruments: { piano: "Klavier", synthe: "Synthesizer", xylophone: "Xylofon", basse: "Bass", guitare: "Gitarre" },
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Muster erstellen", UNNAMED_KEY: "meine Melodie" },
      effet: "spiele das Geräusch %1", effetAide: "Spielt ein Tier- oder Naturgeräusch. Es wird ganz abgespielt, so lang wie die Aufnahme.", effets: { chat: "Katze (Miau)", chien: "Hund (Wau)", coq: "Hahn (Kikeriki)", mouton: "Schaf (Mäh)", cheval: "Pferd (Wiehern)", cochon: "Schwein (Grunzen)", oiseau: "Vogel (Piep)", grenouille: "Frösche (Quak)", loup: "Wolf (Heulen)", pluie: "Regen", vent: "Wind", vagues: "Meer (Wellen)", orage: "Gewitter (Donner)", feu: "Feuer (Knistern)", ruisseau: "Bach", pet: "Pups (Pups!)" },
      tempo: "Tempo %1", tempoAide: "Ändert das Tempo der folgenden Noten.", tempos: { lent: "langsam", normal: "normal", rapide: "schnell", tres_rapide: "sehr schnell" },
      transposer: "Noten um %1 Halbtöne verschieben", transposerAide: "Verschiebt alle folgenden Noten nach oben (+) oder unten (−): 12 Halbtöne sind eine Oktave.",
      volume: "Lautstärke %1", volumeAide: "Ändert die Lautstärke der folgenden Noten.", volumes: { doux: "leise", normal: "normal", fort: "laut" },
      accord: "gleichzeitig spielen", accordAide: "Die Noten und Klänge darin beginnen gleichzeitig: ein Akkord.",
      durees: { "0.25": "¼ Schlag", "0.5": "½ Schlag", 1: "1 Schlag", 2: "2 Schläge", 3: "3 Schläge", 4: "4 Schläge", 8: "8 Schläge" },
    },
    atelier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Jim etwas beibringen" },
      avancer: "gehen",
      avancerAide: "Jim geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zur Werkbank",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["lockere Schraube hier", "vis"], ["Kurzschluss voraus", "court_circuit"]],
      actions: {
        visser: { label: "Schraube festziehen", tooltip: "Zieht die lockere Schraube auf Jims Feld fest." },
      },
    },
    convoi: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "der Gruppe etwas beibringen" },
      avancer: "gehen",
      avancerAide: "T-Fox geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zum Unterschlupf",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Freund hier", "ami"], ["Barrikade voraus", "barricade"]],
      actions: {
        aider: { label: "dem Freund helfen", tooltip: "Hilft dem Freund auf T-Fox’ Feld." },
      },
    },
    mira: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Mira eine Form beibringen" },
      avancer: "gehen",
      avancerAide: "Mira geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zum Stift",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Vorbild hier", "modele"], ["Hindernis voraus", "obstacle"]],
      actions: {
        peindre: { label: "Feld malen", tooltip: "Malt das Feld, auf dem Mira steht." },
      },
    },
    coffre: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Matheo etwas beibringen" },
      avancer: "gehen",
      avancerAide: "Matheo geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zum Tresor",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Ziffer hier", "chiffre"], ["gerade Ziffer", "pair"], ["ungerade Ziffer", "impair"], ["Ziffer ab 5", "grand"], ["Summe erreicht", "assez"]],
      actions: {
        noter: { label: "Ziffer notieren", tooltip: "Addiert die Ziffer dieses Felds zur Summe (nur einmal)." },
      },
    },
    detecteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Anna etwas beibringen" },
      avancer: "scrollen",
      avancerAide: "Anna geht zur nächsten Nachricht.",
      jusqua: "wiederhole bis zum Ende des Feeds",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["keine Quelle", "sans_source"], ["weit verbreitet", "tres_partage"]],
      actions: {
        signaler: { label: "Nachricht melden", tooltip: "Meldet die Nachricht auf Annas Feld als falsch." },
      },
    },
    cuisine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "ein Rezept schreiben" },
      avancer: "gehen",
      avancerAide: "Goki geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zum Tisch",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["gesundes Essen hier", "sain"], ["Junkfood hier", "malbouffe"]],
      actions: {
        prendre: { label: "Essen nehmen", tooltip: "Legt das Essen auf Gokis Feld auf das Tablett." },
      },
    },
    labyrinthe: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "John-Bot beibringen" },
      avancer: "rollen",
      avancerAide: "John-Bot rollt ein Feld vorwärts.",
      jusqua: "wiederhole bis zum Ausgang",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"]],
      actions: {  },
    },
    usine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Jim beibringen" },
      avancer: "weiter",
      avancerAide: "Das Band läuft weiter.",
      jusqua: "wiederhole bis zum Bandende",
      conditions: [["rotes Teil", "rouge"], ["großes Teil", "grande"], ["kaputtes Teil", "casse"]],
      actions: {
        garder: { label: "Teil behalten", tooltip: "Schickt das Teil in den Behälter „behalten“." },
        rejeter: { label: "Teil aussortieren", tooltip: "Schickt das Teil in den Ausschussbehälter." },
      },
      start: "%1 für jedes Teil",
      startHelp: "Die Blöcke darunter laufen einmal für jedes Teil, das bei Jim ankommt.",
    },
    defense: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Farah beibringen" },
      avancer: "bewegen",
      avancerAide: "Farah bewegt sich.",
      jusqua: "wiederhole bis zum Spielende",
      conditions: [["Spieler auf meiner Bahn", "ennemi_ici"], ["Spieler oberhalb", "ennemi_haut"], ["Spieler unterhalb", "ennemi_bas"], ["keine Bälle mehr", "balles_vides"]],
      actions: {
        monter: { label: "nach oben", tooltip: "Farah wechselt eine Bahn nach oben." },
        descendre: { label: "nach unten", tooltip: "Farah wechselt eine Bahn nach unten." },
        tirer: { label: "schießen", tooltip: "Schießt auf den nächsten Spieler auf Farahs Bahn (einmal pro Runde)." },
        recharger: { label: "nachladen", tooltip: "Füllt Farahs Bälle auf (zählt als Schuss der Runde)." },
      },
      start: "%1 in jeder Runde",
      startHelp: "Die Blöcke darunter laufen in jeder Runde des Spiels einmal.",
    },
    metier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Maya beibringen" },
      avancer: "weben",
      avancerAide: "Maya webt.",
      jusqua: "wiederhole bis der Wandteppich fertig ist",
      conditions: [["Faden ist gefärbt", "colore"], ["linker Nachbar ist gefärbt", "colore_gauche"], ["rechter Nachbar ist gefärbt", "colore_droite"]],
      actions: {
        colorer: { label: "Faden färben", tooltip: "Der Faden wird in der nächsten Reihe gefärbt sein." },
        decolorer: { label: "Faden entfärben", tooltip: "Der Faden wird in der nächsten Reihe nicht gefärbt sein." },
      },
      start: "%1 für jeden Faden",
      startHelp: "Die Blöcke darunter laufen für jeden Faden der Reihe, in jeder Generation.",
    },
    course: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Ronney beibringen" },
      avancer: "rennen",
      avancerAide: "Ronney rennt ein Feld vorwärts.",
      jusqua: "wiederhole bis zum Ziel",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Gefahr voraus", "danger_devant"]],
      actions: {
        attendre: { label: "warten", tooltip: "Ronney bleibt einen Schritt lang stehen (Atalanta geht weiter)." },
      },
    },
    semaine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Goki einen Tag beibringen" },
      avancer: "weiter",
      avancerAide: "Der Tag geht weiter.",
      jusqua: "wiederhole bis zum Ende der Woche",
      conditions: [["wenig Energie", "energie_basse"], ["viel Energie", "energie_haute"], ["letzter Tag", "dernier_jour"]],
      actions: {
        manger: { label: "essen", tooltip: "Goki isst: +2 Energie. Belegt eines der 3 Zeitfenster des Tages." },
        dormir: { label: "schlafen", tooltip: "Goki ruht sich aus: +3 Energie. Belegt ein Zeitfenster." },
        sport: { label: "Sport treiben", tooltip: "Goki treibt Sport: −4 Energie, +1 Fitness. Braucht mindestens 4 Energie. Belegt ein Zeitfenster." },
      },
      start: "%1 jeden Tag",
      startHelp: "Die Blöcke darunter laufen einmal pro Tag.",
    },
    circuit: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "die Platine programmieren" },
      avancer: "weiter",
      avancerAide: "Der Zyklus geht weiter.",
      jusqua: "wiederhole bis die Zyklen zu Ende sind",
      conditions: [["Taster gedrückt", "bouton_appuye"], ["es ist dunkel", "il_fait_nuit"], ["LED an", "led_allumee"]],
      actions: {
        allumer_led: { label: "LED einschalten", tooltip: "Schaltet die LED ein: Sie bleibt an, bis du sie ausschaltest." },
        eteindre_led: { label: "LED ausschalten", tooltip: "Unterbricht den Strom zur LED." },
        sonner: { label: "Summer ertönen lassen", tooltip: "Der Summer ertönt nur in diesem Zyklus." },
      },
    },
    jumeaux: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "den Zwillingen beibringen" },
      avancer: "rennen",
      avancerAide: "Der Held rennt ein Feld vorwärts.",
      jusqua: "wiederhole, bis beide am Ziel sind",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["ich bin Ronney", "moi_ronney"], ["ich bin Farah", "moi_farah"], ["ich stehe auf einer Platte", "plaque_ici"], ["mein Freund ist am Ziel", "ami_au_but"], ["mein Freund steht auf einer Platte", "ami_sur_plaque"]],
      actions: {
        attendre: { label: "warten", tooltip: "Der Held bleibt in dieser Runde stehen." },
      },
      start: "%1 in jeder Runde",
      startHelp: "Die Blöcke darunter laufen in jeder Runde, zuerst für Ronney, dann für Farah.",
    },
    chanteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "John-Bot ein Lied beibringen" },
      avancer: "rollen",
      avancerAide: "John-Bot rollt ein Feld vorwärts.",
      jusqua: "wiederhole bis zur Bühne",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["goldenes Feld hier", "doree"], ["Hindernis voraus", "obstacle"]],
      actions: {  },
    },
    monnaie: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Lina beibringen" },
      avancer: "gehen",
      avancerAide: "Lina geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zur Theke",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Münze hier", "piece"], ["Münze passt in den Preis", "rentre"], ["kleine Münze hier", "centimes"], ["Betrag stimmt", "paye"]],
      actions: { prendre: { label: "Münze nehmen", tooltip: "Legt die Münze oder den Schein auf diesem Feld zu dem, was Lina bezahlt." } },
    },
    aimants: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Ferro beibringen" },
      avancer: "vorwärts fahren",
      avancerAide: "Ferro fährt ein Feld vorwärts.",
      jusqua: "wiederhole bis zur Ladestation",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Eisen oder Stahl hier", "metal"], ["Magnet voraus", "aimant"], ["Gegenpol voraus", "oppose"]],
      actions: {
        attirer: { label: "Gegenstand anziehen", tooltip: "Der Magnet zieht den Gegenstand auf Ferros Feld an, wenn er aus Eisen oder Stahl ist." },
        retourner: { label: "Magnet umdrehen", tooltip: "Wechselt den Pol, der nach vorne zeigt: Aus Nord wird Süd, aus Süd wird Nord." },
      },
    },
    squelettes: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "zusammensetzen" },
      avancer: "weiter",
      avancerAide: "Weiter zum nächsten Knochen.",
      jusqua: "wiederhole bis das Skelett fertig ist",
      conditions: [],
      actions: {
        crane: { label: "Schädel einsetzen", tooltip: "Der Schädel schützt das Gehirn." },
        vertebre: { label: "Wirbel einsetzen", tooltip: "Wirbel bilden, einer hinter dem anderen, die Wirbelsäule – und bei vielen Tieren den Schwanz." },
        cote: { label: "Rippen einsetzen", tooltip: "Die Rippen schützen Herz und Lunge. Beim Fisch sind es feine Gräten." },
        bras: { label: "Arm (Vorderbein) einsetzen", tooltip: "Vordere Gliedmaße: Arm bei Mensch und Affe, Vorderbein bei der Schildkröte." },
        jambe: { label: "Bein (Hinterbein) einsetzen", tooltip: "Hintere Gliedmaße: Bein bei Mensch und Affe, Hinterbein bei der Schildkröte." },
        nageoire: { label: "Flosse einsetzen", tooltip: "Ein Fisch schwimmt mit Flossen, nicht mit Beinen." },
        carapace: {
          label: "Panzer einsetzen",
          tooltip: "Schildkröte: Panzer, mit Rippen und Wirbelsäule verwachsen. Krabbe: harter Panzer, der ihr Skelett ist – außen.",
        },
        pince: { label: "Schere einsetzen", tooltip: "Die zwei Scheren der Krabbe gehören zu ihrem Außenskelett." },
        patte: { label: "Gliederbein einsetzen", tooltip: "Eine Krabbe hat acht Gliederbeine mit harter Hülle." },
      },
    },
    prehistoire: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Oka beibringen" },
      avancer: "gehen",
      avancerAide: "Oka geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zur Höhle",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Feuerstein hier", "silex"], ["Holz hier", "bois"], ["Beeren hier", "baies"], ["Feuerstelle hier", "foyer"], ["Wand zum Bemalen hier", "paroi"]],
      actions: {
        ramasser: { label: "aufheben", tooltip: "Hebt auf, was auf Okas Feld liegt: Feuerstein, Holz oder Beeren." },
        allumer: {
          label: "Feuer machen",
          tooltip: "An einer Feuerstelle: Oka schlägt den Feuerstein gegen einen Stein, die Funken entzünden das Holz (ein Stück verbrennt).",
        },
        peindre: { label: "Wand bemalen", tooltip: "Malt ein Tier an die Höhlenwand, mit farbiger Erde." },
      },
    },
    donjon: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Tilo beibringen" },
      avancer: "vorwärts gehen",
      avancerAide: "Tilo geht ein Feld vorwärts.",
      jusqua: "wiederhole bis zum Portal",
      conditions: [["Weg voraus", "devant"], ["Weg links", "gauche"], ["Weg rechts", "droite"], ["Monster voraus", "monstre"], ["verschlossene Tür voraus", "porte"], ["Truhe hier", "coffre"], ["Hebel hier", "levier"]],
      actions: {
        ouvrir: { label: "öffnen", tooltip: "Öffnet die Truhe auf Tilos Feld (darin steckt ein Schlüssel) oder mit einem Schlüssel die Tür vor ihm." },
        frapper: { label: "mit dem Schwert tippen", tooltip: "Tilo tippt das Monster vor sich mit seinem Holzschwert an: Das Monster läuft davon." },
        activer: { label: "den Hebel ziehen", tooltip: "Auf einem Hebel: Zieht alle Gitter im Verlies hoch." },
      },
    },
  },
  // textes de chaque jeu (titre, libellés des blocs, noms des fonctions JavaScript, messages)
  jeux: {
    crabe: {
      titre: "Code-Krabbe",
      accroche: "Führe die Krabbe über das Riff zu ihrer Seeanemone und sammle unterwegs die Muscheln ein.",
      notions: ["Reihenfolgen", "Schleifen", "Bedingungen"],
      page: {
        eyebrow: "Code-Krabbe · Programmiermission",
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
        eyebrow: "Der kleine Drache · Programmiermission",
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
        eyebrow: "Fußball · Programmiermission",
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
        eyebrow: "Kosmos-Mission · Programmiermission",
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
        eyebrow: "Musikstudio · Programmiermission",
        headline: "Komponiere deine Musik",
        intro: "Jeder Block spielt eine Note oder einen Klang, einen nach dem anderen. Mehrere „grüne Flagge“-Blöcke spielen gleichzeitig, wie die Musiker in einer Band.",
        canvasLabel: "Die Partitur: eine Zeile pro Spur, eine Farbe pro Note",
      },
      code: { quand: "whenFlagClicked", note: "playNote", son: "playSound", silence: "rest", instrument: "setInstrument", tempo: "tempo", transposer: "verschieben", volume: "lautstaerke", accord: "zusammen", effet: "geraeusch" },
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
        court: (manque) => `Deine Musik muss mindestens 8 Schläge lang sein: Es ${manque > 1 ? "fehlen" : "fehlt"} noch ${manque}.`,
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
    studio: {
      titre: "Freies Studio",
      accroche: "Komponiere, was du willst: alle Noten, Schlagzeug, Instrumente, Tempo, Lautstärke und Akkorde sind da.",
      notions: ["freies Gestalten", "Reihenfolgen", "gleichzeitige Spuren"],
      page: {
        eyebrow: "Freies Studio · Gestalten",
        headline: "Komponiere frei",
        intro: "Hier gibt es keine Mission: Setze die Blöcke zusammen, wie du willst. Mehrere „grüne Flagge“-Blöcke spielen gleichzeitig, und „gleichzeitig spielen“ macht Akkorde.",
        canvasLabel: "Die Partitur: eine Zeile pro Spur, eine Farbe pro Note",
      },
      messages: { libreJoue: "Gespielt! Ändere dein Stück und spiel es noch einmal." },
    },
    atelier: {
      titre: "Jims Werkstatt",
      accroche: "Hilf Jim, die Maschine zu reparieren: Zieh jede lockere Schraube fest und nimm dich vor Buggsters Fehlern in Acht.",
      notions: ["Reihenfolgen", "Fehlersuche", "Funktionen"],
      page: {
        eyebrow: "Jims Werkstatt · Programmiermission",
        headline: "Programmiere Jim",
        intro: "Setze Blöcke unter die grüne Flagge: Jim geht an der Maschine entlang, zieht die lockeren Schrauben fest und erreicht die Werkbank. Buggster hat einige Programme durcheinandergebracht: Finde den Fehler und behebe ihn.",
        canvasLabel: "Die Werkstatt: Jim, die lockeren Schrauben, die Kurzschlüsse und die Werkbank",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", visser: "tightenScrew();" },
        arrivee: "atWorkbench()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", vis: "looseScrewHere()", court_circuit: "shortCircuitAhead()" },
      },
      messages: {
        running: "Jim folgt deinem Programm…",
        reset: "Jim ist wieder am Start.",
        win: "Super, die Maschine ist repariert!",
        crash: "Autsch! Jim ist gegen eine Wand oder einen Kurzschluss von Buggster gestoßen.",
        actionfail: "Auf diesem Feld gibt es keine lockere Schraube.",
        short: "Jim ist stehen geblieben, bevor er die Werkbank erreicht hat. Es fehlen Blöcke, oder sie stehen in der falschen Reihenfolge.",
        targets: (left) => `Jim ist an der Werkbank, aber ${left} ${left > 1 ? "Schrauben sind" : "Schraube ist"} noch locker.`,
      },
    },
    convoi: {
      titre: "Der Konvoi",
      accroche: "Führe deine Freunde zum Unterschlupf: T-Fox lässt niemanden zurück, auch wenn Lord Me First den Weg versperrt.",
      notions: ["Schleifen", "Bedingungen", "Variablen"],
      page: {
        eyebrow: "Der Konvoi · Programmiermission",
        headline: "Programmiere T-Fox",
        intro: "Setze Blöcke unter die grüne Flagge: T-Fox geht, dreht sich und hilft jedem Freund, der zurückgeblieben ist, und erreicht dann den Unterschlupf. Niemand darf zurückbleiben!",
        canvasLabel: "Die Karte: T-Fox, die Freunde, denen er helfen muss, Lord Me Firsts Barrikaden und der Unterschlupf",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", aider: "helpFriend();" },
        arrivee: "atShelter()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", ami: "friendHere()", barricade: "barricadeAhead()" },
      },
      messages: {
        running: "T-Fox folgt deinem Programm…",
        reset: "T-Fox ist wieder am Start.",
        win: "Super, niemand ist zurückgeblieben!",
        crash: "Autsch! T-Fox ist gegen eine Wand oder eine Barrikade von Lord Me First gestoßen.",
        actionfail: "Auf diesem Feld gibt es keinen Freund, dem man helfen könnte.",
        short: "T-Fox ist stehen geblieben, bevor er den Unterschlupf erreicht hat. Es fehlen Blöcke, oder sie stehen in der falschen Reihenfolge.",
        targets: (left) => `T-Fox hat den Unterschlupf erreicht, aber ${left} ${left > 1 ? "Freunde sind" : "Freund ist"} noch zurück. Lass niemanden zurück!`,
      },
    },
    mira: {
      titre: "Miras Werkstatt",
      accroche: "Zeichne mit Miras Schildkröte: Male das Vorbild Feld für Feld, mit möglichst wenigen Blöcken.",
      notions: ["Schleifen", "Funktionen", "Planen"],
      page: {
        eyebrow: "Miras Werkstatt · Programmiermission",
        headline: "Programmiere Mira",
        intro: "Setze Blöcke unter die grüne Flagge: Mira geht und malt die Felder des gestrichelten Vorbilds und endet dann beim Stift. Atalanta stürmt los, ohne nachzudenken: Plane, bevor du startest, und nutze wenige Blöcke!",
        canvasLabel: "Das Zeichenbrett: Mira, das gestrichelte Vorbild, die gemalten Felder und der Stift",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", peindre: "paintSquare();" },
        arrivee: "atPencil()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", modele: "modelHere()", obstacle: "obstacleAhead()" },
      },
      messages: {
        running: "Mira folgt deinem Programm…",
        reset: "Mira ist wieder am Start.",
        win: "Super, die Zeichnung ist fertig!",
        crash: "Autsch! Mira ist gegen eine Wand oder ein Hindernis gestoßen.",
        actionfail: "Dieses Feld gehört nicht zum Vorbild: Hier gibt es nichts zu malen.",
        short: "Mira ist stehen geblieben, bevor sie den Stift erreicht hat. Es fehlen Blöcke, oder sie stehen in der falschen Reihenfolge.",
        targets: (left) => `Mira hat den Stift erreicht, aber ${left} ${left > 1 ? "Felder des Vorbilds sind" : "Feld des Vorbilds ist"} noch nicht gemalt.`,
      },
    },
    coffre: {
      titre: "Der Zahlentresor",
      accroche: "Notiere die Ziffern, die du triffst, und öffne den Tresor: Die Summe muss genau der Code sein.",
      notions: ["Rechnen", "Bedingungen", "Logik"],
      page: {
        eyebrow: "Der Zahlentresor · Programmiermission",
        headline: "Programmiere Matheo",
        intro: "Setze Blöcke unter die grüne Flagge: Matheo geht, notiert Ziffern und erreicht den Tresor. Der Tresor öffnet sich nur, wenn die Summe der notierten Ziffern genau der Code ist. Die Firewalls von 404-Evil Hacker versperren manche Wege.",
        canvasLabel: "Der Tresorgang: Matheo, die Ziffern, die Firewalls und der Tresor mit Summe und Code",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", noter: "noteDigit();" },
        arrivee: "atVault()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", chiffre: "digitHere()", pair: "isEven()", impair: "isOdd()", grand: "isFiveOrMore()", assez: "totalReached()" },
      },
      messages: {
        running: "Matheo folgt deinem Programm…",
        reset: "Matheo ist wieder am Start.",
        win: "Super, der Tresor ist offen!",
        crash: "Autsch! Matheo ist gegen eine Wand oder eine Firewall gestoßen.",
        actionfail: "Hier gibt es nichts zu notieren: keine Ziffer, oder du hast sie schon notiert.",
        short: "Der Tresor bleibt zu. Matheo muss ihn mit einer Summe erreichen, die genau dem Code entspricht.",
        targets: (left) => `Der Tresor bleibt zu: Es ${left > 1 ? "fehlen" : "fehlt"} noch ${left}.`,
      },
    },
    detecteur: {
      titre: "Der Detektor",
      accroche: "Scrolle durch den Feed und melde nur die falschen Nachrichten: Prüfe die Zeichen, bevor du handelst.",
      notions: ["Logik", "Bedingungen", "Schleifen"],
      page: {
        eyebrow: "Der Detektor · Programmiermission",
        headline: "Programmiere Anna",
        intro: "Setze Blöcke unter die grüne Flagge: Anna scrollt durch die Nachrichten und meldet die falschen. Ein „?“ heißt keine Quelle, ein Pfeil heißt weit verbreitet. Vorsicht: Eine wahre Nachricht zu melden ist ein Fehler!",
        canvasLabel: "Der Feed: Anna, die Nachrichten mit ihren Zeichen und das Ende des Feeds",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", signaler: "flagMessage();" },
        arrivee: "atEndOfFeed()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", sans_source: "noSource()", tres_partage: "widelyShared()" },
      },
      messages: {
        running: "Anna folgt deinem Programm…",
        reset: "Anna ist wieder am Start.",
        win: "Super, alle falschen Nachrichten sind gemeldet!",
        crash: "Autsch! Anna ist gegen eine Wand oder einen Bildschirm von Mr. Brain Thief gestoßen.",
        actionfail: "Diese Nachricht darf nicht gemeldet werden: Du hast eine wahre gemeldet!",
        short: "Anna ist stehen geblieben, bevor sie das Ende des Feeds erreicht hat. Es fehlen Blöcke, oder sie stehen in der falschen Reihenfolge.",
        targets: (left) => `Anna hat das Ende erreicht, aber ${left} ${left > 1 ? "falsche Nachrichten sind" : "falsche Nachricht ist"} durchgerutscht.`,
      },
    },
    cuisine: {
      titre: "Gokis Küche",
      accroche: "Fülle das Tablett mit gesundem Essen, lass das Junkfood liegen und bring alles zum Tisch.",
      notions: ["Variablen", "Funktionen", "Bedingungen"],
      page: {
        eyebrow: "Gokis Küche · Programmiermission",
        headline: "Programmiere Goki",
        intro: "Setze Blöcke unter die grüne Flagge: Goki geht durch die Küche, nimmt das gesunde Essen (grüne Äpfel), lässt das Junkfood liegen und bringt alles zum Tisch.",
        canvasLabel: "Die Küche: Goki, das gesunde Essen, das Junkfood und der Tisch",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", prendre: "takeFood();" },
        arrivee: "atTable()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", sain: "healthyHere()", malbouffe: "junkHere()" },
      },
      messages: {
        running: "Goki folgt deinem Programm…",
        reset: "Goki ist wieder am Start.",
        win: "Super, das Tablett ist ausgewogen!",
        crash: "Autsch! Goki ist gegen eine Wand gestoßen.",
        actionfail: "Das ist kein gesundes Essen: Goki darf es nicht nehmen!",
        short: "Goki ist stehen geblieben, bevor er den Tisch erreicht hat. Es fehlen Blöcke, oder sie stehen in der falschen Reihenfolge.",
        targets: (left) => `Der Tisch ist gedeckt, aber auf dem Tablett ${left > 1 ? "fehlen" : "fehlt"} noch ${left} ${left > 1 ? "gesunde Dinge" : "gesundes Ding"}.`,
      },
    },
    labyrinthe: {
      titre: "Der blinde Roboter",
      accroche: "John-Bot sieht die Karte nicht und Dex startet das Spiel ständig neu: Schreibe ein einziges Programm, das aus jedem Labyrinth herausfindet.",
      notions: ["Algorithmen", "Bedingungen", "Schleifen"],
      page: {
        eyebrow: "Der blinde Roboter · Programmiermission",
        headline: "Programmiere John-Bot",
        intro: "Setze Blöcke unter die grüne Flagge: John-Bot rollt durch das Labyrinth zum Ausgang. Doch nach jedem Versuch startet Dex das Spiel mit anderen Labyrinthen neu: Dein Programm muss in allen funktionieren – schreibe also Regeln, keinen Weg.",
        canvasLabel: "Das Labyrinth: John-Bot, die Wände und das Ausgangsportal",
      },
      code: {
        appels: { avancer: "roll();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();" },
        arrivee: "atExit()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()" },
      },
      messages: {
        running: "John-Bot folgt deinem Programm…",
        reset: "John-Bot ist wieder am Start.",
        win: "Super, John-Bot findet aus jedem Labyrinth heraus!",
        crash: "Autsch! John-Bot ist gegen eine Wand gestoßen.",
        actionfail: "—",
        short: "John-Bot ist vor dem Ausgang stehen geblieben. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge. Vielleicht hat Dex auch das Labyrinth geändert!",
        targets: (left) => `John-Bot hat den Ausgang erreicht, aber ${left} ${left > 1 ? "Dinge sind" : "Ding ist"} noch übrig.`,
      },
    },
    usine: {
      titre: "Das Sortierband",
      accroche: "Die Teile rollen auf Jim zu: Schreibe die Regel, die die guten behält und die anderen aussortiert, was Buggster auch dazwischenschmuggelt.",
      notions: ["Bedingungen", "Logik", "Variablen"],
      page: {
        eyebrow: "Das Sortierband · Programmiermission",
        headline: "Programmiere Jim",
        intro: "Dein Programm läuft einmal für jedes Teil, das bei Jim ankommt. Sieh dir das Teil an (rot? groß? kaputt?) und entscheide: behalten oder aussortieren. Ein Sortierfehler stoppt das Band!",
        canvasLabel: "Das Band: die Teile, Jim, Buggster und die zwei Behälter",
      },
      code: {
        appels: { garder: "keepPiece();", rejeter: "rejectPiece();" },
        arrivee: "atEndOfBelt()",
        conditions: { rouge: "isRed()", grande: "isBig()", casse: "isBroken()" },
      },
      messages: {
        running: "Das Band läuft…",
        reset: "Das Band ist wieder am Anfang.",
        win: "Super, jedes Teil liegt im richtigen Behälter!",
        crash: "Autsch! Auf dem Band ist etwas schiefgegangen.",
        actionfail: "Dieses Teil ist schon sortiert: eine Entscheidung pro Teil.",
        short: "Das Band ist vor dem Ende stehen geblieben.",
        erreur: "Hoppla! Ein Teil ist im falschen Behälter gelandet und das Band ist stehen geblieben.",
        oubli: "Ein Teil ist unsortiert vorbeigelaufen. Jedes Teil muss behalten oder aussortiert werden.",
        targets: (left) => `Es ${left > 1 ? "bleiben" : "bleibt"} noch ${left} Teil${left > 1 ? "e" : ""}.`,
      },
    },
    defense: {
      titre: "Farahs Verteidigung",
      accroche: "LaZYYs Spieler laufen langsam, aber sicher aufs Tor zu: Schreibe die Regel, mit der Farah in jeder Runde reagiert.",
      notions: ["Ereignisse", "Bedingungen", "Prioritäten"],
      page: {
        eyebrow: "Farahs Verteidigung · Programmiermission",
        headline: "Programmiere Farah",
        intro: "Dein Programm läuft in jeder Runde einmal: Zuerst rücken LaZYYs Spieler eine Spalte näher ans Tor, dann reagiert Farah. Sie kann eine Bahn nach oben oder unten wechseln und pro Runde einmal auf den nächsten Spieler ihrer Bahn schießen. Erreicht ein Spieler das Tor, hast du verloren!",
        canvasLabel: "Das Spielfeld: Bahnen, Farah, LaZYYs Spieler und das Tor",
      },
      code: {
        appels: { monter: "moveUp();", descendre: "moveDown();", tirer: "shoot();", recharger: "reload();" },
        arrivee: "matchOver()",
        conditions: { ennemi_ici: "playerInLane()", ennemi_haut: "playerAbove()", ennemi_bas: "playerBelow()", balles_vides: "outOfBalls()" },
      },
      messages: {
        running: "Das Spiel läuft…",
        reset: "Das Spielfeld ist wieder am Anfang.",
        win: "Super, niemand hat ein Tor erzielt!",
        crash: "Autsch! Farah ist gegen den Spielfeldrand gelaufen.",
        actionfail: "Auf dieser Bahn gibt es nichts zu treffen, oder der Ball ist noch nicht bereit: ein Schuss pro Runde.",
        short: "Das Spiel wurde zu früh beendet.",
        but: "Tor! Ein Spieler von LaZYY hat das Tor erreicht.",
        sansballe: "Keine Bälle mehr! Lade nach, bevor du schießt.",
        targets: (left) => `Noch übrig: ${left}.`,
      },
    },
    metier: {
      titre: "Mayas Webstuhl",
      accroche: "Webe einen Wandteppich Faden für Faden: Finde die Regel, die Divis Vorlage nachbildet.",
      notions: ["Muster", "Logik", "Regeln"],
      page: {
        eyebrow: "Mayas Webstuhl · Programmiermission",
        headline: "Programmiere Maya",
        intro: "Dein Programm läuft für jeden Faden der Reihe, in jeder Generation: Jeder Faden schaut auf die Reihe darüber (sich selbst und seine zwei Nachbarn) und entscheidet, ob er in der nächsten Reihe gefärbt ist. Ohne Aktion behält ein Faden seine Farbe, und die letzte Aktion gilt. Webe genau die goldene gepunktete Vorlage, sonst gewinnt Divis Fälschung!",
        canvasLabel: "Der Webstuhl: die gewebten Reihen, die goldene Vorlage, Maya und Divi",
      },
      code: {
        appels: { colorer: "colorThread();", decolorer: "uncolorThread();" },
        arrivee: "tapestryDone()",
        conditions: { colore: "isColored()", colore_gauche: "leftIsColored()", colore_droite: "rightIsColored()" },
      },
      messages: {
        running: "Maya webt…",
        reset: "Der Webstuhl ist wieder am Anfang.",
        win: "Super, der Wandteppich entspricht der Vorlage!",
        crash: "—",
        actionfail: "—",
        short: "Der Wandteppich entspricht nicht der Vorlage: falsche Fäden sind rot, fehlende rot umrandet.",
        targets: (left) => `Noch übrig: ${left}.`,
      },
    },
    course: {
      titre: "Das Rennen gegen Atalanta",
      accroche: "Durchquere das Stadion, ohne erwischt zu werden: Atalanta ist schnell, auf das richtige Timing kommt es an.",
      notions: ["Timing", "Bedingungen", "Schleifen"],
      page: {
        eyebrow: "Das Rennen gegen Atalanta · Programmiermission",
        headline: "Programmiere Ronney",
        intro: "Ronney durchquert das Stadion bis zum Ziel. Atalanta folgt einer Runde (die roten Zahlen zeigen, wo sie bei jedem Schritt ist: 0 ist jetzt) und macht einen Schritt, jedes Mal wenn Ronney sich bewegt, dreht oder wartet. Stehen beide auf demselben Feld oder tauschen sie die Felder, ist Ronney erwischt!",
        canvasLabel: "Das Stadion: Ronney, Atalantas nummerierte Runde und das Ziel",
      },
      code: {
        appels: { avancer: "run();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attendre: "wait();" },
        arrivee: "atGoal()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", danger_devant: "dangerAhead()" },
      },
      messages: {
        running: "Ronney ist unterwegs…",
        reset: "Ronney ist wieder am Start.",
        win: "Super, Ronney hat das Ziel erreicht!",
        crash: "Autsch! Ronney ist gegen eine Wand gerannt.",
        actionfail: "—",
        short: "Ronney ist vor dem Ziel stehen geblieben. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge.",
        pris: "Erwischt! Atalanta hat Ronney gefangen: Sie standen auf demselben Feld oder haben die Felder getauscht.",
        targets: (left) => `Noch übrig: ${left}.`,
      },
    },
    semaine: {
      titre: "Gokis Woche",
      accroche: "Plane Gokis Tage: essen, schlafen und Sport mit der richtigen Energie, während Dex ihn zum Spielen wachhalten will.",
      notions: ["Variablen", "Bedingungen", "Routinen"],
      page: {
        eyebrow: "Gokis Woche · Programmiermission",
        headline: "Programmiere Goki",
        intro: "Dein Programm ist Gokis typischer Tag: Es läuft einmal pro Tag, und Variablen merken sich Dinge von einem Tag zum nächsten. Jeden Morgen verliert Goki Energie. Er kann bis zu 3 Aktivitäten pro Tag machen: essen (+2 Energie), schlafen (+3) oder Sport treiben (−4 Energie, +1 Fitness). Erreiche das Fitnessziel, ohne dass die Energie ausgeht!",
        canvasLabel: "Goki, seine Energie- und Fitnessanzeigen, die Wochentage und die drei Zeitfenster des Tages",
      },
      code: {
        appels: { manger: "eat();", dormir: "sleep();", sport: "exercise();" },
        arrivee: "weekOver()",
        conditions: { energie_basse: "lowEnergy()", energie_haute: "highEnergy()", dernier_jour: "lastDay()" },
      },
      messages: {
        running: "Die Woche beginnt…",
        reset: "Die Woche ist wieder am Anfang.",
        win: "Super, Goki hatte eine tolle Woche!",
        crash: "Autsch! Etwas ist schiefgegangen.",
        actionfail: "Heute ist keine Zeit mehr: nur 3 Aktivitäten pro Tag.",
        short: "Die Woche ist vorbei, aber das Ziel ist nicht erreicht: Goki braucht mehr Fitness oder hat keine Energie mehr.",
        epuise: "Goki ist erschöpft: Er hat einen Tag ohne Energie begonnen oder wollte mit weniger als 4 Energie Sport treiben.",
        courbature: "Muskelkater! Zwei Tage hintereinander Sport ist zu viel.",
        targets: (left) => `Noch übrig: ${left}.`,
      },
    },
    circuit: {
      titre: "Schaltkreis",
      accroche: "Programmiere eine kleine Elektronikplatine: eine LED, einen Summer, einen Taster und einen Lichtsensor, wie bei einem Arduino.",
      notions: ["Elektronik", "Bedingungen", "loop()-Zyklus"],
      page: {
        eyebrow: "Schaltkreis · Programmiermission",
        headline: "Programmiere die Platine",
        intro: "Dein Programm ist die Funktion loop() der Platine: Sie läuft in jedem Zyklus, immer wieder. Die LED behält ihren Zustand von einem Zyklus zum nächsten (an, bis du sie ausschaltest); der Summer ertönt nur in dem Zyklus, in dem du ihn befiehlst. In jedem Zyklus kann der Taster gedrückt sein, und der Sensor sagt, ob es dunkel ist. Unter der Schaltung zeigt der Streifen als Umriss, was die Platine tun soll, und ausgefüllt, was sie tut.",
        canvasLabel: "Eine Elektronikplatine mit LED, Summer, Taster, Lichtsensor und dem Streifen der Zyklen",
      },
      code: {
        appels: {"allumer_led": "ledAn();", "eteindre_led": "ledAus();", "sonner": "summen();"},
        arrivee: "zyklenFertig()",
        conditions: {"bouton_appuye": "tasterGedrueckt()", "il_fait_nuit": "esIstDunkel()", "led_allumee": "ledIstAn()"},
      },
      messages: {
        running: "Die Platine startet…",
        reset: "Die Platine ist wieder am Anfang.",
        win: "Bravo, deine Schaltung tut genau das Richtige!",
        crash: "Hoppla! Etwas ist schiefgelaufen.",
        short: "Die Zyklen sind noch nicht zu Ende.",
        faux: "Dieser Zyklus passt nicht zur Aufgabe: Sieh dir das rote Feld im Streifen an.",
        targets: (left) => `Noch offen: ${left}.`,
      },
    },
    circuits: {
      titre: "Schaltkreis-Labor",
      accroche: "Ein echter Simulator: Setze Bauteile, ziehe Drähte und sieh den Strom fließen. Vorsicht, LEDs können durchbrennen!",
      notions: ["Elektronik", "Ohmsches Gesetz", "Simulation"],
      page: {
        eyebrow: "Schaltkreis-Labor · Mission",
        headline: "Baue den Schaltkreis",
        intro: "Füge Bauteile mit den Knöpfen hinzu, verschiebe und drehe sie und ziehe dann Drähte zwischen ihren Anschlüssen, indem du mit dem Finger oder der Maus von einem Punkt zum anderen gleitest. Die Simulation läuft live: Die Farbe eines Drahts zeigt seine Spannung (blau: 0 V, orange: die Batteriespannung), die weißen Punkte zeigen den Strom. Tippe ein Bauteil an, um es zu messen, seinen Wert zu ändern oder einen Schalter zu öffnen. Eine LED ohne Widerstand brennt durch!",
        canvasLabel: "Messbildschirm: Spannung und Strom des gewählten Bauteils",
      },
      messages: {
        zone: "Dein Schaltkreis",
        moins: "Kleinerer Wert",
        plus: "Größerer Wert",
        zoneLabel: "Bereich zum Bauen des Schaltkreises",
        pivoter: "Drehen",
        supprimer: "Löschen",
        fil: "Draht",
        ouvrir: "Öffnen",
        fermer: "Schließen",
        composants: { pile: "Batterie", resistance: "Widerstand", led: "LED", ampoule: "Glühbirne", interrupteur: "Schalter", buzzer: "Summer", condensateur: "Kondensator" },
        ajouter: (n) => `Hinzufügen: ${n}`,
        composantsNb: "Bauteile",
        win: "Bravo, dein Schaltkreis tut genau das Richtige!",
        winTexte: (n, best, parfait) => parfait ? `Geschafft mit ${n} Bauteil${n > 1 ? "en" : ""}, dem Minimum!` : `Geschafft mit ${n} Bauteilen. Es geht mit ${best}: Findest du heraus, wie?`,
        libre: "Freie Werkstatt: Probiere alles aus!",
        pret: "Füge Bauteile hinzu und verbinde sie mit Drähten.",
        reset: "Der Schaltkreis ist wieder am Anfang.",
        tientBon: "Es funktioniert! Halte es noch einen Moment…",
        causes: {
        surcharge: "Kurzschluss! Die Batterie ist überlastet: Der Strom trifft auf kein Bauteil.",
        grille: "Ein Bauteil ist durchgebrannt: zu viel Strom. Füge einen Widerstand hinzu oder ändere seinen Wert und beginne neu.",
        exige: "Ein in der Aufgabe verlangtes Bauteil fehlt.",
        allume: "Noch nicht ganz: Sieh nach, was an oder aus ist.",
        fond: "Die Glühbirnen leuchten zu schwach: Sie teilen sich den Strom.",
        courant: "Der Strom liegt nicht im richtigen Bereich: Ändere den Wert des Widerstands.",
        sonne: "Der Summer ertönt nicht: Er braucht Strom.",
        },
        leds: ["rot", "gelb", "grün", "blau"],
        mesure: "Tippe ein Bauteil an, um Spannung und Strom zu messen.",
        tension: "Spannung",
        courant: "Strom",
        puissance: "Leistung",
        vueReelle: "Realistische Ansicht",
        vueSchema: "Schaltplan-Ansicht",
      },
    },
    jumeaux: {
      titre: "Die Zwillinge",
      accroche: "Ronney und Farah führen dasselbe Programm nacheinander aus: Bringe sie dazu, zusammenzuarbeiten, um die Türen zu öffnen.",
      notions: ["Zusammenarbeit", "Bedingungen", "Warten"],
      page: {
        eyebrow: "Die Zwillinge · Programmiermission",
        headline: "Programmiere die Zwillinge",
        intro: "Ronney und Farah folgen demselben Programm: In jeder Runde führt Ronney es ganz aus, danach Farah. Beide müssen einen goldenen Kreis erreichen. Eine Platte öffnet die Tür derselben Farbe, solange jemand darauf steht – sie müssen also zusammenarbeiten! Bewegt sich eine ganze Runde lang niemand, sind sie festgefahren.",
        canvasLabel: "Die Karte: Ronney, Farah, die Platten, die Türen und die zwei Ziele",
      },
      code: {
        appels: { avancer: "run();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attendre: "wait();" },
        arrivee: "bothAtGoal()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", moi_ronney: "iAmRonney()", moi_farah: "iAmFarah()", plaque_ici: "onPlate()", ami_au_but: "friendAtGoal()", ami_sur_plaque: "friendOnPlate()" },
      },
      messages: {
        running: "Die Zwillinge sind unterwegs…",
        reset: "Die Zwillinge sind wieder am Start.",
        win: "Super, beide haben ihr Ziel erreicht!",
        crash: "Autsch! Ein Held ist gegen eine Wand oder eine geschlossene Tür gerannt.",
        actionfail: "—",
        short: "Die Zwillinge sind vor ihren Zielen stehen geblieben. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge.",
        bloque: "Festgefahren! Eine ganze Runde lang hat sich niemand bewegt: Jemand wartet ewig auf den anderen.",
        targets: (left) => `Noch übrig: ${left}.`,
      },
    },
    chanteur: {
      titre: "Der singende Roboter",
      accroche: "Überquere die Bühne und spiele die genaue Melodie mit Klangblöcken: Divi imitiert Stimmen, und eine falsche Note lässt sie gewinnen.",
      notions: ["Klang", "Schleifen", "Bedingungen"],
      page: {
        eyebrow: "Der singende Roboter · Programmiermission",
        headline: "Programmiere John-Bot",
        intro: "John-Bot überquert die Bühne zu Divi. Unterwegs muss er die oben gezeigte Melodie (drücke „Vorlage anhören“) mit den Klangblöcken spielen. Die richtigen Klänge in der richtigen Reihenfolge, sonst gewinnt Divis Nachahmung!",
        canvasLabel: "Die Bühne: John-Bot, die goldenen Felder, Divi und die zu spielende Melodie",
      },
      code: {
        appels: { avancer: "roll();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();" },
        arrivee: "atStage()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", doree: "goldenSquare()", obstacle: "obstacleAhead()" },
      },
      messages: {
        running: "John-Bot steht auf der Bühne…",
        reset: "John-Bot ist wieder am Start.",
        win: "Super, die Melodie ist perfekt!",
        crash: "Autsch! John-Bot ist gegen eine Wand gestoßen.",
        actionfail: "—",
        short: "John-Bot ist vor der Bühne stehen geblieben. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge.",
        faussenote: "Falsche Melodie! John-Bot ist auf der Bühne, aber Divi hat einen falschen oder fehlenden Klang gehört.",
        targets: (left) => `Noch übrig: ${left}.`,
      },
    },
    monnaie: {
      titre: "Linas Laden",
      accroche: "Bezahle den genauen Preis mit Münzen und Scheinen, in Euro oder einer anderen Währung, und entdecke die Cents.",
      notions: ["Geld", "Rechnen", "Bedingungen"],
      page: {
        eyebrow: "Linas Laden · Programmiermission",
        headline: "Programmiere Lina",
        intro: "Setze Blöcke unter die grüne Flagge: Lina sammelt in der Marktstraße Münzen und muss mit genau dem Preis an der Theke ankommen. Jede Währung ist in kleinere Münzen geteilt: 1 Euro = 100 Cent, 1 Dollar = 100 Cent, 1 Rupie = 100 Paise und 1 Bitcoin = 100 Millionen Satoshi. Wähle deine Währung oben im Bild.",
        canvasLabel: "Die Marktstraße: Lina, die Münzen und Scheine und die Theke mit dem Bezahlten und dem Preis",
      },
      messages: {
        running: "Lina folgt deinem Programm…",
        reset: "Lina ist wieder am Start.",
        win: "Super, der Betrag stimmt genau!",
        crash: "Autsch! Lina ist gegen eine Wand gestoßen.",
        actionfail: "Auf diesem Feld gibt es keine Münze zum Nehmen.",
        short: "Lina ist vor der Theke stehen geblieben. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge.",
        targets: (left) => `Noch übrig: ${left}.`,
        trop: "Zu viel Geld! Der Händler will den genauen Preis: Lina hat eine Münze zu viel genommen.",
        pasassez: "Nicht genug Geld: Es fehlen Münzen, um den Preis zu bezahlen.",
        unite: "Hier zahlt man nur mit kleinen Münzen, die weniger als eine Einheit wert sind (weniger als 1 €, 1 $ …).",
      },
      etiquettes: { prix: "Preis:", monnaie: "Währung" },
      devises: {
        EUR: { nom: "Euro (€)", court: "ct" },
        USD: { nom: "Dollar ($)", court: "¢" },
        GBP: { nom: "Pfund Sterling (£)", court: "p" },
        INR: { nom: "Rupie (₹)", court: "Paise" },
        RUB: { nom: "Rubel (₽)", court: "Kop." },
        AED: { nom: "Dirham (AED)", court: "Fils" },
        BTC: { nom: "Bitcoin (₿)", court: "sat" },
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
      titre: "Der Magnetroboter",
      accroche: "Ferro zieht Eisen und Stahl an, aber kein Aluminium und kein Holz. Und Vorsicht bei den Polen: Nord und Süd ziehen sich an, gleiche Pole stoßen sich ab.",
      notions: ["Magnete", "Bedingungen", "Logik"],
      page: {
        eyebrow: "Der Magnetroboter · Programmiermission",
        headline: "Programmiere Ferro",
        intro: "Setze Blöcke unter die grüne Flagge: Mit seinem Magneten sammelt Ferro Gegenstände aus Eisen oder Stahl (Nägel, Büroklammern) und fährt dann zu seiner Ladestation. Ein Magnet zieht kein Aluminium, kein Holz und kein Plastik an. Jeder Magnet hat zwei Pole, Nord (rot) und Süd (blau): Gleiche Pole stoßen sich ab, entgegengesetzte Pole ziehen sich an und kleben zusammen.",
        canvasLabel: "Ferros Weg: die Gegenstände, die liegenden Magnete mit ihrem Pol und die Ladestation",
      },
      messages: {
        running: "Ferro folgt deinem Programm…",
        reset: "Ferro ist wieder am Start.",
        win: "Super, Ferro hat alles sortiert und ist an seiner Ladestation!",
        crash: "Autsch! Ferro ist gegen eine Wand gefahren.",
        actionfail: "Der Magnet zieht hier nichts an: Er zieht nur Eisen und Stahl an, kein Aluminium, Holz oder Plastik.",
        short: "Ferro ist vor seiner Ladestation stehen geblieben. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge.",
        targets: (left) => `Ferro ist an seiner Ladestation, aber ${left} ${left > 1 ? "Gegenstände aus Eisen liegen" : "Gegenstand aus Eisen liegt"} noch da.`,
        colle: "Klack! Die zwei Magnete kleben zusammen: Entgegengesetzte Pole ziehen sich an. Dreh deinen Magneten um, bevor du weiterfährst.",
      },
      poles: { N: "N", S: "S" },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attirer: "attract();", retourner: "flipMagnet();" },
        arrivee: "atStation()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", metal: "ironHere()", aimant: "magnetAhead()", oppose: "oppositePoleAhead()" },
      },
    },
    squelettes: {
      titre: "Das Skelettmuseum",
      accroche: "Baue das Skelett eines Menschen, eines Fisches, eines Affen, einer Schildkröte und einer Krabbe nach: Jedes hat seine Besonderheiten.",
      notions: ["der Körper", "Reihenfolgen", "Schleifen"],
      page: {
        eyebrow: "Das Skelettmuseum · Programmiermission",
        headline: "Setze das Skelett zusammen",
        intro: "Setze die Knochen der Reihe nach ein, vom Kopf bis zum Schwanz: Die leeren Plätze sind gestrichelt. Wirbel bilden die Wirbelsäule. Der Fisch hat Flossen und Gräten, der Schwanz des Affen besteht aus Wirbeln, die Rippen der Schildkröte sind mit ihrem Panzer verwachsen … und die Krabbe hat gar keine Knochen: Ihr Skelett ist außen!",
        canvasLabel: "Die Museumsvitrine: das Skelett, das Knochen für Knochen nachgebaut wird",
      },
      messages: {
        running: "Die Knochen kommen an ihren Platz…",
        reset: "Die Vitrine ist wieder leer.",
        win: "Super, das Skelett ist vollständig!",
        crash: "—",
        actionfail: "—",
        short: "Das Skelett ist nicht fertig: Es fehlen noch Knochen.",
        targets: (left) => `Es ${left > 1 ? "fehlen" : "fehlt"} noch ${left} Knochen.`,
        mauvais: "Das ist nicht der richtige Knochen an dieser Stelle. Sieh dir den gestrichelten Platz und den roten Knochen an.",
        entrop: "Ein Knochen zu viel: Dieses Tier hat hier keinen weiteren.",
        exo: "Die Krabbe hat innen keine Knochen! Ihr Skelett ist außen: ihr harter Panzer (ein Außenskelett).",
      },
      animaux: { humain: "Der Mensch", poisson: "Der Fisch", singe: "Der Affe", chimpanze: "Der Schimpanse", tortue: "Die Schildkröte", crabe: "Die Krabbe" },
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
      titre: "Okas Stamm",
      accroche: "Lebe mit Oka in der Steinzeit: Sammle Feuersteine, mach Feuer, bemale die Höhle und bereite dich auf den Winter vor.",
      notions: ["Urgeschichte", "Reihenfolgen", "Variablen"],
      page: {
        eyebrow: "Okas Stamm · Programmiermission",
        headline: "Programmiere Oka",
        intro: "Vor sehr langer Zeit, in der Steinzeit, gab es weder Metall noch Läden. Setze Blöcke unter die grüne Flagge: Oka sammelt Feuersteine und Holz, macht Feuer, indem er einen Feuerstein gegen einen Stein schlägt (die Funken entzünden das Holz), malt Tiere an die Höhlenwände, pflückt Beeren, ohne die giftigen Pilze anzufassen, und geht dann zurück in die Höhle.",
        canvasLabel: "Okas Land: Feuersteine, Holz, Beeren, Pilze, Feuerstellen, Wände und die Höhle",
      },
      messages: {
        running: "Oka folgt deinem Programm…",
        reset: "Oka ist wieder am Start.",
        win: "Super, der Stamm ist stolz auf Oka!",
        crash: "Autsch! Oka ist gegen einen Felsen gestoßen.",
        actionfail: "Hier gibt es nichts zu tun. Für das Feuer muss Oka an einer Feuerstelle sein und Feuerstein und Holz haben.",
        short: "Oka ist vor der Höhle stehen geblieben. Es fehlen Blöcke oder sie sind in der falschen Reihenfolge.",
        targets: (left) => `Oka ist an der Höhle, aber unterwegs ist noch etwas zu tun: ${left}.`,
        poison: "Halt! Dieser Pilz ist giftig: Man hebt ihn nicht auf. Pflücke nur die Beeren.",
        lourd: "Zu schwer! Oka kann nur 3 Stück Holz tragen: Zähle sie.",
        froid: "Nicht genug Holz für den Winter: Oka muss 3 Stück zur Höhle bringen.",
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
      titre: "Tilos Verlies",
      accroche: "Erkunde mit Tilo dem Fuchs ein altes Verlies: Öffne Truhen, finde Schlüssel, verscheuche Monster und ziehe Hebel.",
      notions: ["Abenteuer", "Bedingungen", "Funktionen"],
      page: {
        eyebrow: "Tilos Verlies · Code-Mission",
        headline: "Programmiere Tilo",
        intro: "Tilo, ein junger Fuchs und Entdecker, erkundet ein altes Verlies. Setze Blöcke unter die grüne Flagge: Tilo öffnet die Truhen (in jeder steckt ein Schlüssel), öffnet mit diesen Schlüsseln die Türen, verscheucht die Moosmonster mit seinem Holzschwert, zieht die Hebel, die die Gitter hochziehen, und verlässt das Verlies durch das Portal.",
        canvasLabel: "Das Verlies: Tilo, die Truhen, die Türen, die Monster, der Hebel, die Gitter und das Portal",
      },
      messages: {
        running: "Tilo folgt deinem Programm …",
        reset: "Tilo ist wieder am Start.",
        win: "Super, Tilo ist aus dem Verlies heraus!",
        crash: "Autsch! Tilo ist gegen eine Wand, eine verschlossene Tür oder ein Gitter gestoßen.",
        actionfail: "Hier gibt es nichts zu tun: Sieh nach, was auf Tilos Feld oder direkt vor ihm ist.",
        short: "Tilo ist vor dem Portal stehen geblieben. Es fehlen Blöcke, oder sie stehen in der falschen Reihenfolge.",
        targets: (left) => `Tilo ist am Portal, aber ${left === 1 ? "eine Truhe ist" : `${left} Truhen sind`} noch zu.`,
        monstre: "Hoppla! Tilo ist auf ein Monster getreten. Tippe es zuerst mit dem Schwert an.",
        sanscle: "Diese Tür ist verschlossen, und Tilo hat keinen Schlüssel: Öffne zuerst eine Truhe.",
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
        consigne: "Zieh den Block „wiederhole bis“, steck den Test „am Ziel“ hinein und leg „vorwärts gehen“ dazwischen. Die Krabbe läuft, bis sie zu Hause ist.",
      },
      "02-si-sinon": {
        titre: "Falls, sonst",
        consigne: "Der Weg windet sich. Benutze in einer Schleife „wiederhole bis am Ziel“: „falls Weg voraus, vorwärts gehen, sonst nach rechts drehen“.",
      },
      "03-repeter-n": {
        titre: "n-mal wiederholen",
        consigne: "Nimm den offiziellen Block „wiederhole mal“: Zähl die Felder bis zur Seeanemone und tipp die Zahl ein.",
      },
      "04-sinon-si": {
        titre: "Sonst falls",
        consigne: "Der Weg gabelt sich an jeder Kurve. Benutze „falls … sonst falls … sonst“: vorwärts, wenn frei, sonst links, wenn möglich, sonst rechts.",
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
        consigne: "Erstelle eine Variable n, setze sie auf 6 und wiederhole „vorwärts gehen“ n-mal: Nimm den Block „n“, um ihren Wert zu benutzen.",
      },
      "10-changer": {
        titre: "Eine Variable ändern",
        consigne: "Eine neue Variable beginnt bei 0. Bring sie mit „erhöhe n um“ auf 6 und wiederhole „vorwärts gehen“ n-mal.",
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
        consigne: "Leg eine Liste mit 3 Elementen in eine Variable und wiederhole „vorwärts gehen“ so oft, wie die Liste lang ist.",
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
        consigne: "Du musst die Felder nicht zählen: Wiederhole „falls Weg voraus, fliegen, sonst nach rechts drehen“, bis das Raumschiff andockt.",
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
    studio: {
      "01-studio": {
        titre: "Freies Studio",
        consigne: "Du bist dran! Alle Musikblöcke sind da. Probiere Tempo, Lautstärke, Akkorde oder verschiebe die Noten, um die Tonhöhe zu ändern.",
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
    atelier: {
      "01-une-vis-desserree": {
        titre: "Eine lockere Schraube",
        consigne: "Jim muss die Werkbank erreichen, aber auf dem Weg ist eine Schraube locker. Geh bis zu ihr, ziehe „Schraube festziehen“ hinein und geh weiter.",
      },
      "02-la-chaine-de-montage": {
        titre: "Das Fließband",
        consigne: "Vier Schrauben, eine nach der anderen. Schreibe nicht viermal dieselben Blöcke: Setze sie in ein „wiederhole“.",
      },
      "03-la-vis-trop-tot": {
        titre: "Zu früh",
        consigne: "Dieses Programm ist schon geschrieben, aber Jim zieht die Schraube zu früh fest. Starte es, sieh, wo Jim steht, und korrigiere dann die Blöcke. Der Knopf „Startprogramm“ stellt es wieder her.",
      },
      "04-la-boucle-trop-courte": {
        titre: "Die zu kurze Schleife",
        consigne: "Jim läuft einen Schleifendurchgang zu wenig. Finde heraus, welche Zahl falsch ist, und korrigiere sie.",
      },
      "05-le-mauvais-virage": {
        titre: "Die falsche Kurve",
        consigne: "Jim biegt in der Kurve falsch ab und stößt gegen die Wand. Welchen Block musst du ändern?",
      },
      "06-la-condition-a-l-envers": {
        titre: "Die verdrehte Bedingung",
        consigne: "Dieses Programm sollte jede Schraube festziehen und dem Gang folgen, aber ein Test ist verkehrt herum. Starte es und beobachte Jim.",
      },
      "07-la-vis-oubliee": {
        titre: "Die vergessene Schraube",
        consigne: "Die Funktion „tighten_screw“ sollte gehen, eine Schraube festziehen und weitergehen, aber ein Block fehlt darin. Wenn du sie einmal reparierst, sind alle drei Aufrufe repariert.",
      },
      "08-le-grand-atelier": {
        titre: "Die große Werkstatt",
        consigne: "Überall Schrauben, ein Gang mit Kurven und ein Kurzschluss von Buggster. Nutze „wiederhole bis zur Werkbank“, „falls lockere Schraube hier“ und eine Wahl der Richtung.",
      },
    },
    convoi: {
      "01-un-ami-en-retard": {
        titre: "Ein Freund bleibt zurück",
        consigne: "Ein Freund steckt auf dem Weg fest. Geh zu ihm, ziehe „dem Freund helfen“ hinein und führe dann alle zum Unterschlupf.",
      },
      "02-deux-amis": {
        titre: "Zwei Freunde",
        consigne: "Zwei Freunde, dieselbe Geste: gehen, helfen, gehen. Setze sie in ein „wiederhole“.",
      },
      "03-la-barricade": {
        titre: "Die Barrikade",
        consigne: "Lord Me First hat den Gang mit einer Barrikade versperrt. Nimm den Seitenweg, hilf deinem Freund und erreiche den Unterschlupf. Links und rechts hängen davon ab, wohin T-Fox schaut.",
      },
      "04-l-escalier-des-amis": {
        titre: "Die Treppe",
        consigne: "Auf jeder Stufe ein Freund! Finde die Geste, die sich wiederholt (gehen, helfen, rechts drehen, gehen, links drehen), und wiederhole sie.",
      },
      "05-un-oeil-sur-les-amis": {
        titre: "Ein Auge auf die Freunde",
        consigne: "Du weißt nicht im Voraus, wo die Freunde sind. Wiederhole „falls Freund hier, dem Freund helfen“ und geh weiter bis zum Unterschlupf.",
      },
      "06-le-labyrinthe-de-lord": {
        titre: "Lord Me Firsts Labyrinth",
        consigne: "Der Konvoi kommt von rechts und muss dem gewundenen Gang folgen. Kombiniere „wiederhole bis zum Unterschlupf“, „falls Freund hier“ und eine Wahl der Richtung.",
      },
      "07-le-compte-est-bon": {
        titre: "Die Gruppe zählen",
        consigne: "Führe eine Variable „group“, die zählt, wie vielen Freunden du geholfen hast: Beginne bei 0, addiere jedes Mal 1 und hör auf, wenn die Gruppe 3 hat.",
      },
      "08-la-fonction-du-convoi": {
        titre: "Die Konvoi-Funktion",
        consigne: "Schreibe eine Funktion „join_friend“ (gehen, helfen, gehen), rufe sie für jeden Freund auf und ende am Unterschlupf.",
      },
    },
    mira: {
      "01-le-premier-trait": {
        titre: "Der erste Strich",
        consigne: "Miras Stift malt das Feld, auf dem sie steht. Geh zum gestrichelten Feld, male es mit „Feld malen“ und erreiche dann den Stift.",
      },
      "02-la-ligne": {
        titre: "Die Linie",
        consigne: "Fünf Felder in einer Reihe zu malen. Wiederhole „gehen, malen“, statt es fünfmal hinzuschreiben.",
      },
      "03-l-escalier": {
        titre: "Die Treppe",
        consigne: "Zeichne die Treppe: gehen, malen, rechts drehen, gehen, malen, links drehen. Diese Geste wiederholt sich! Atalanta stürmt los, daher hast du nur 9 Blöcke.",
      },
      "04-le-carre": {
        titre: "Das Quadrat",
        consigne: "Zeichne den Umriss eines Quadrats: vier Seiten. Finde heraus, was sich wiederholt, und setze es in ein „wiederhole“.",
      },
      "05-le-grand-cadre": {
        titre: "Der große Rahmen",
        consigne: "Ein größeres Quadrat: Jede Seite besteht aus drei Feldern. Setze ein „wiederhole“ in ein anderes „wiederhole“.",
      },
      "06-trois-carres": {
        titre: "Drei Quadrate",
        consigne: "Schreibe eine Funktion „draw_square“, die ein kleines Quadrat malt, und rufe sie dreimal entlang der Reihe auf.",
      },
      "07-le-carre-qui-deborde": {
        titre: "Das Quadrat, das übersteht",
        consigne: "Miras Quadrat schließt sich nicht: Sie vergisst abzubiegen und läuft gegen die Wand. Füge den fehlenden Block hinzu.",
      },
    },
    coffre: {
      "01-le-premier-code": {
        titre: "Der erste Code",
        consigne: "Der Tresor verlangt den Code 7. Geh über die Ziffern, notiere jede mit „Ziffer notieren“ (2 + 5) und erreiche dann den Tresor.",
      },
      "02-additionner": {
        titre: "Addieren",
        consigne: "Der Tresor verlangt 15. Alle Ziffern liegen auf dem Weg: Wiederhole „gehen, notieren“.",
      },
      "03-sauter-les-pairs": {
        titre: "Gerade Ziffern überspringen",
        consigne: "Nur die ungeraden Ziffern zählen: 1 + 3 + 5 + 7 = 16. Nutze „falls ungerade Ziffer“.",
      },
      "04-le-bon-total": {
        titre: "Die richtige Summe",
        consigne: "Hör auf, sobald die Summe reicht: Wiederhole bis „Summe erreicht“ (Code 9) und geh dann auf den Tresor.",
      },
      "05-impair-et-grand": {
        titre: "Ungerade und groß",
        consigne: "Der Code 21 besteht aus den Ziffern, die ungerade UND mindestens 5 sind. Kombiniere zwei Tests mit „und“.",
      },
      "06-le-grand-coffre": {
        titre: "Der große Tresor",
        consigne: "Ein gewundener Gang, eine Firewall und überall Ziffern: Notiere alle (Code 20) und folge dem Gang.",
      },
      "07-le-code-faux": {
        titre: "Der falsche Code",
        consigne: "Das Programm addiert die geraden Ziffern, aber der Tresor will die ungeraden (Code 16). Finde den falschen Test und korrigiere ihn.",
      },
    },
    detecteur: {
      "01-le-premier-faux": {
        titre: "Die erste Fälschung",
        consigne: "Eine Nachricht trägt ein „?“ und einen Pfeil: Sie ist falsch. Scrolle bis zu ihr und ziehe „Nachricht melden“ hinein.",
      },
      "02-le-fil": {
        titre: "Der Feed",
        consigne: "Jede zweite Nachricht ist falsch. Wiederhole „scrollen, melden, scrollen“.",
      },
      "03-tout-n-est-pas-faux": {
        titre: "Nicht alles ist falsch",
        consigne: "Eine Nachricht ohne Quelle oder weit verbreitet ist nicht unbedingt falsch: Melde nur die, die BEIDES sind. Nutze „und“.",
      },
      "04-ou-bien-ou-bien": {
        titre: "Ein Zeichen genügt",
        consigne: "Diesmal genügt ein verdächtiges Zeichen: keine Quelle ODER weit verbreitet. Nutze „oder“.",
      },
      "05-sans-source-mais-calme": {
        titre: "Ohne Quelle, aber ruhig",
        consigne: "Melde die Nachrichten ohne Quelle, die NICHT weit verbreitet sind. Nutze „und“ mit „nicht“.",
      },
      "06-le-grand-fil": {
        titre: "Der große Feed",
        consigne: "Ein langer, gewundener Feed. Melde die Nachrichten ohne Quelle UND weit verbreitet und folge weiter dem Weg.",
      },
      "07-le-filtre-troue": {
        titre: "Der löchrige Filter",
        consigne: "Der Filter meldet zu viele Nachrichten: Er nutzt „oder“, wo die Regel „und“ sagt. Korrigiere ihn.",
      },
    },
    cuisine: {
      "01-le-premier-fruit": {
        titre: "Die erste Frucht",
        consigne: "Goki muss einen gesunden Apfel zum Tisch bringen. Geh bis zu ihm, ziehe „Essen nehmen“ hinein und geh weiter.",
      },
      "02-le-panier": {
        titre: "Der Korb",
        consigne: "Drei Äpfel im gleichen Abstand. Wiederhole „gehen, nehmen, gehen“.",
      },
      "03-pas-de-malbouffe": {
        titre: "Kein Junkfood",
        consigne: "Gesundes Essen und Junkfood sind gemischt. Nimm nur das gesunde Essen: „falls gesundes Essen hier, Essen nehmen“.",
      },
      "04-les-portions": {
        titre: "Die Portionen",
        consigne: "Das Tablett fasst 3 Portionen. Zähle sie mit einer Variablen „portions“: Beginne bei 0, addiere jedes Mal 1, wenn Goki Essen nimmt, und hör bei 3 auf.",
      },
      "05-la-recette": {
        titre: "Das Rezept",
        consigne: "Schreibe ein Rezept: eine Funktion „pick_food“ (gehen, nehmen, rechts drehen, gehen, nehmen, links drehen). Rufe sie dann dreimal auf.",
      },
      "06-le-marche": {
        titre: "Der Markt",
        consigne: "Ein langer, gewundener Markt mit Junkfood auf dem Weg. Nimm nur das gesunde Essen und folge dem Weg.",
      },
      "07-le-plat-incomplet": {
        titre: "Das unvollständige Gericht",
        consigne: "Goki nimmt das Junkfood und lässt das gesunde Essen liegen: Der Test ist falsch. Korrigiere ihn.",
      },
    },
    labyrinthe: {
      "01-deux-couloirs": {
        titre: "Zwei Gänge",
        consigne: "Dex startet das Spiel mit einem anderen Gang neu. Zähle keine Felder: Rolle, solange der Weg frei ist, und biege rechts ab, wenn er es nicht mehr ist.",
      },
      "02-droite-ou-gauche": {
        titre: "Rechts oder links",
        consigne: "Die Gänge biegen jetzt in beide Richtungen ab. Wenn der Weg voraus versperrt ist, schau nach links: Gibt es dort einen Weg?",
      },
      "03-la-main-sur-le-mur": {
        titre: "Eine Hand an der Wand",
        consigne: "Echte Labyrinthe haben Sackgassen. Der Trick: Lass eine Hand an der rechten Wand. Gibt es rechts einen Weg, nimm ihn; sonst geh geradeaus; sonst biege links ab.",
      },
      "04-les-grands-labyrinthes": {
        titre: "Riesige Labyrinthe",
        consigne: "Dex hat die Labyrinthe vergrößert, aber die Regel bleibt dieselbe. Ein kurzes Programm genügt!",
      },
      "05-le-defi-du-jour": {
        titre: "Die Tagesaufgabe",
        consigne: "Jeden Tag baut Dex neue Labyrinthe. Dein Programm muss aus allen herausfinden. Komm morgen wieder: Es muss dann wieder funktionieren!",
      },
      "06-le-robot-qui-tourne": {
        titre: "Der Roboter, der im Kreis fährt",
        consigne: "In manchen Labyrinthen fährt John-Bot im Kreis. Finde den Fehler: Die Regel schaut auf eine Seite, biegt aber zur anderen ab. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
      "partage": {
        titre: "Das Labyrinth eines Freundes",
        consigne: "Jemand hat dieses Labyrinth für dich gezeichnet. Schreibe ein Programm, das hinausfindet, mit möglichst wenigen Blöcken!",
      },
    },
    usine: {
      "01-tout-garder": {
        titre: "Alles behalten",
        consigne: "Jims Programm läuft einmal für jedes Teil. Alle diese Teile sind gut: Behalte sie alle.",
      },
      "02-les-pieces-cassees": {
        titre: "Kaputte Teile",
        consigne: "Buggster hat kaputte Teile aufs Band geschmuggelt. Sortiere die kaputten aus und behalte die anderen.",
      },
      "03-rouge-ou-grande": {
        titre: "Rot oder groß",
        consigne: "Regel von heute: Behalte ein Teil, wenn es rot ODER groß ist, und sortiere den Rest aus. Verbinde die beiden Bedingungen mit einem „oder“-Block.",
      },
      "04-rouge-et-intacte": {
        titre: "Rot und heil",
        consigne: "Neue Regel: Behalte ein Teil nur, wenn es rot UND nicht kaputt ist. Nutze „und“ und „nicht“.",
      },
      "05-les-trois-premieres": {
        titre: "Die ersten drei",
        consigne: "Es werden nur drei Teile gebraucht: Behalte die ersten drei, die nicht kaputt sind, und sortiere alles andere aus. Zähle mit einer Variablen: Sie behält ihren Wert von Teil zu Teil.",
      },
      "06-le-tri-de-buggster": {
        titre: "Buggsters Sortierung",
        consigne: "Buggster hat die Regel geändert: Gute Teile werden aussortiert! Die Regel sollte „rot ODER groß“ lauten. Finde den Fehler. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
    },
    defense: {
      "01-un-seul-couloir": {
        titre: "Eine einzige Bahn",
        consigne: "Die Spieler kommen auf Farahs Bahn. Ins Leere zu schießen ist ein Fehler: Schieße nur, wenn ein Spieler auf deiner Bahn ist.",
      },
      "02-haut-et-bas": {
        titre: "Hoch und runter",
        consigne: "Jetzt kommen Spieler auch auf den anderen Bahnen. Gehe zu ihnen („Spieler oberhalb“, „Spieler unterhalb“) und schieße dann.",
      },
      "03-tout-le-terrain": {
        titre: "Das ganze Spielfeld",
        consigne: "Spieler kommen auf mehreren Bahnen gleichzeitig. Zwei „falls“ hintereinander lassen Farah hin- und herlaufen! Tu pro Runde nur eine Sache: schießen, sonst bewegen.",
      },
      "04-les-balles": {
        titre: "Die Bälle",
        consigne: "Farah hat nur 3 Bälle. Sind sie weg, muss sie nachladen (das dauert die ganze Runde). Prüfe, bevor du schießt.",
      },
      "05-le-plan-de-lazyy": {
        titre: "LaZYYs Plan",
        consigne: "LaZYYs Programm klappt an leichten Tagen, aber heute nicht: Farah läuft hin und her, wenn auf beiden Seiten Spieler stehen. Repariere es. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
      "06-le-grand-match": {
        titre: "Das große Spiel",
        consigne: "Schnelle Spieler, schläfrige Spieler (z z z), drei Bahnen und nur 3 Bälle. Kombiniere alles, was du gelernt hast!",
      },
    },
    metier: {
      "01-un-fil-colore": {
        titre: "Ein gefärbter Faden",
        consigne: "Ein Faden ist gefärbt. Lass die Farbe nach rechts wandern: Ein Faden wird gefärbt, wenn sein linker Nachbar es ist.",
      },
      "02-dans-les-deux-sens": {
        titre: "In beide Richtungen",
        consigne: "Jetzt breitet sich die Farbe in beide Richtungen aus, nach links und nach rechts. Kombiniere zwei Bedingungen.",
      },
      "03-le-fil-qui-s-eteint": {
        titre: "Der verblassende Faden",
        consigne: "In Divis Vorlage verblasst ein gefärbter Faden, färbt aber seine Nachbarn. Ein gefärbter Faden muss seine Farbe verlieren, ein Faden neben einem gefärbten wird gefärbt. Die letzte Aktion gilt: Achte auf die Reihenfolge!",
      },
      "04-le-triangle-de-divi": {
        titre: "Divis Dreieck",
        consigne: "Ein berühmtes Muster: Ein Faden ist gefärbt, wenn genau einer seiner zwei Nachbarn gefärbt ist. Zwei ineinander verschachtelte „falls / sonst“-Blöcke genügen.",
      },
      "05-la-copie-ratee": {
        titre: "Die misslungene Kopie",
        consigne: "Dieses Programm soll Divis Dreieck weben, färbt aber zu viel. Finde den Fehler. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
      "06-le-tissage-chaotique": {
        titre: "Das chaotische Gewebe",
        consigne: "Das schwierigste Muster. Ein Faden wird gefärbt, wenn genau eines davon zutrifft: sein linker Nachbar ist gefärbt; der Faden selbst oder sein rechter Nachbar ist gefärbt. Nutze die offiziellen Blöcke „falls“, „oder“ und Bedingung.",
      },
    },
    course: {
      "01-le-feu-rouge": {
        titre: "Rote Ampel",
        consigne: "Atalanta quert den Gang in der Mitte. Die roten Zahlen zeigen, wann sie auf welchem Feld ist (0 = jetzt). Renne ihr nicht in die Arme: Warte auf den richtigen Moment.",
      },
      "02-le-bon-moment": {
        titre: "Der richtige Moment",
        consigne: "Atalanta ändert jedes Mal ihren Rhythmus (mehrere Runden nacheinander). Zähle die Schritte nicht: Frage „Gefahr voraus?“ und warte nur, wenn nötig.",
      },
      "03-le-virage": {
        titre: "Die Kurve",
        consigne: "Gleiche Idee, mit einer Kurve im Gang. Prüfe zuerst die Gefahr und folge dann dem Gang.",
      },
      "04-deux-passages": {
        titre: "Zwei Übergänge",
        consigne: "Atalanta quert jetzt an zwei Stellen nacheinander. Ein kurzes Programm genügt für jeden Rhythmus!",
      },
      "05-le-feu-vert": {
        titre: "Grüne Ampel",
        consigne: "Ronney macht das Gegenteil von dem, was er soll: Er rennt, wenn Gefahr droht! Repariere das Programm. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
    },
    semaine: {
      "01-une-journee-normale": {
        titre: "Ein normaler Tag",
        consigne: "Goki verliert jeden Tag Energie. Ohne Essen und Schlaf ist er an Tag 3 erschöpft. Gib ihm eine tägliche Routine!",
      },
      "02-du-sport": {
        titre: "Sport",
        consigne: "Goki will fit werden: Sport an 3 von 4 Tagen. Die Reihenfolge zählt: Sport braucht Energie, also erst essen und schlafen.",
      },
      "03-garder-de-l-energie": {
        titre: "Energie sparen",
        consigne: "Eine ganze Woche Sport! Aber Sport an jedem Tag würde Goki erschöpfen. Treibe nur an Tagen Sport, an denen seine Energie hoch ist.",
      },
      "04-un-jour-sur-deux": {
        titre: "Jeden zweiten Tag",
        consigne: "Ärztliche Anweisung: kein Sport an zwei Tagen hintereinander (Muskelkater!). Goki muss sich merken, ob er gestern Sport getrieben hat: Nutze eine Variable.",
      },
      "05-le-planning-oublie": {
        titre: "Der vergessene Plan",
        consigne: "Gokis Plan treibt einmal Sport und vergisst dann, sein Gedächtnis zurückzusetzen. Finde den Fehler. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
    },
    circuit: {
      "01-la-premiere-led": {
        titre: "Die erste LED",
        consigne: "Eine LED hängt an der Platine. Schalte sie ein, und sie muss in allen 4 Zyklen an bleiben. Das Programm wiederholt sich in jedem Zyklus.",
      },
      "02-le-clignotant": {
        titre: "Das Blinklicht",
        consigne: "Die LED soll blinken: an, aus, an… Sie behält ihren Zustand von Zyklus zu Zyklus. Mit „LED an“ erfährst du, wo sie steht.",
      },
      "03-le-bouton": {
        titre: "Der Taster",
        consigne: "Die LED soll nur leuchten, solange der Taster gedrückt ist. Beim Loslassen musst du sie ausschalten: Das passiert nicht von allein!",
      },
      "04-la-veilleuse-et-l-alarme": {
        titre: "Nachtlicht und Alarm",
        consigne: "Die LED leuchtet, wenn es dunkel ist, und der Summer ertönt, wenn der Taster gedrückt wird. Zwei Ausgänge, zwei Bedingungen.",
      },
      "05-la-lampe-de-lecture": {
        titre: "Die Leselampe",
        consigne: "Die Lampe leuchtet nur, wenn es dunkel ist UND der Taster gedrückt wird. Verbinde zwei Bedingungen mit „und“.",
      },
    },
    circuits: {
      "01-allume-l-ampoule": {
        titre: "Die Glühbirne an",
        consigne: "Eine 3-V-Batterie ist schon da. Setze eine Glühbirne und verbinde sie mit Drähten mit der Batterie: ein Draht vom + zur Glühbirne, ein anderer von der Glühbirne zum −.",
      },
      "02-l-interrupteur": {
        titre: "Der Schalter",
        consigne: "Füge einen Schalter in den Schaltkreis ein, um die Glühbirne ein- und auszuschalten. Tippe ihn an, um ihn zu öffnen oder zu schließen.",
      },
      "03-proteger-la-led": {
        titre: "Schütze die LED",
        consigne: "Eine LED leuchtet mit wenig Strom (etwa 15 mA). An einer 9-V-Batterie brennt sie von allein durch! Füge einen Widerstand hinzu, um den Strom zu begrenzen, und wähle seinen Wert.",
      },
      "04-deux-led": {
        titre: "Zwei LEDs",
        consigne: "Bringe zwei LEDs mit der 9-V-Batterie und nur einem Widerstand zum Leuchten. In Reihe oder parallel, du entscheidest!",
      },
      "05-en-parallele": {
        titre: "Parallel",
        consigne: "Bringe zwei Glühbirnen mit voller Leistung zum Leuchten. Hintereinander leuchten sie schwach: Gib jeder ihren eigenen Weg.",
      },
      "06-l-alarme": {
        titre: "Der Alarm",
        consigne: "Lass den Summer ertönen, aber nur, wenn du es willst: Füge einen Schalter hinzu.",
      },
      "07-atelier-libre": {
        titre: "Freie Werkstatt",
        consigne: "Alles ist erlaubt: Batterie, Widerstände, LEDs, Glühbirnen, Schalter, Summer und Kondensatoren. Sieh zu, wie sich ein Kondensator über einen Widerstand auflädt!",
      },
    },
    jumeaux: {
      "01-deux-couloirs": {
        titre: "Zwei Gänge",
        consigne: "Ronney und Farah folgen in jeder Runde demselben Programm. Jeder geht durch seinen Gang: Sie gehen nur weiter, solange der Weg frei ist.",
      },
      "02-la-porte": {
        titre: "Die Tür",
        consigne: "Eine Tür versperrt Ronney den Weg. Sie bleibt nur offen, solange jemand auf der Platte derselben Farbe steht. Farah muss auf der Platte bleiben, bis Ronney am Ziel ist. Nutze „ich stehe auf einer Platte“ und „mein Freund ist am Ziel“.",
      },
      "03-la-plaque-oubliee": {
        titre: "Die vergessene Platte",
        consigne: "Farah verlässt die Platte zu früh und die Tür schließt sich vor Ronney. Finde den Fehler. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
      "04-la-chaine": {
        titre: "Die Kette",
        consigne: "Zwei Platten, zwei Türen: Ronneys Platte öffnet Farahs Tür, und Farahs Platte öffnet Ronneys Tür. Ronney muss auf seiner Platte warten, bis Farah auf ihrer steht, und Farah muss warten, bis Ronney am Ziel ist. Du brauchst „ich bin Ronney“.",
      },
    },
    chanteur: {
      "01-do-re-mi": {
        titre: "Drei Noten",
        consigne: "Spiele die drei Noten der Vorlage beim Überqueren der Bühne: eine Note auf jedem Feld, dann rolle weiter.",
      },
      "02-quatre-fois": {
        titre: "Viermal",
        consigne: "Dieselbe Note viermal. Schreibe sie nicht viermal: Nutze eine Schleife.",
      },
      "03-deux-notes": {
        titre: "Zwei Noten",
        consigne: "Zwei Noten, immer wieder. Setze beide Noten in die Schleife.",
      },
      "04-la-couleur-des-notes": {
        titre: "Die Farbe der Noten",
        consigne: "Goldene Felder spielen die erste Note der Vorlage, die anderen Felder die zweite. Sieh dir das Feld an, bevor du spielst.",
      },
      "05-le-sonar": {
        titre: "Das Sonar",
        consigne: "John-Bot piept jedes Mal, wenn eine Wand den Weg versperrt, und biegt dann rechts ab. Nutze den Geräusch-Block.",
      },
      "06-la-fausse-note": {
        titre: "Die falsche Note",
        consigne: "Divi hat die Noten in John-Bots Programm vertauscht: Goldene und normale Felder sind verkehrt herum. Finde den Fehler. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
    },
    monnaie: {
      "01-cent-centimes": {
        titre: "Hundert Cent",
        consigne: "Zwei 50-Cent-Münzen ergeben 1 Euro (und zwei 50-Cent-Münzen ergeben 1 Dollar). Nimm beide Münzen mit „Münze nehmen“ und geh dann zur Theke.",
      },
      "02-cinq-pieces": { titre: "Fünf Münzen", consigne: "Fünf 20-Cent-Münzen – wie viel ist das? Nimm sie alle mit einem „wiederhole“ und geh dann zur Theke." },
      "03-pas-trop": {
        titre: "Keine Münze zu viel",
        consigne: "Alle Münzen zusammen sind mehr als der Preis. Nimm eine Münze nur, wenn sie in den Preis passt: Nutze „falls Münze passt in den Preis“.",
      },
      "04-le-compte-est-bon": { titre: "Der Betrag stimmt", consigne: "Sammle Münzen, bis der Betrag stimmt („wiederhole bis“ mit „Betrag stimmt“), und geh dann zur Theke." },
      "05-que-des-centimes": {
        titre: "Nur kleine Münzen",
        consigne: "Dieser Händler nimmt nur kleine Münzen, die weniger als eine Einheit wert sind: die Cents. Nimm eine Münze nur, wenn sie klein ist UND in den Preis passt.",
      },
      "06-trop-de-pieces": {
        titre: "Zu viele Münzen",
        consigne: "Linas Programm nimmt jede Münze, und der Händler lehnt ab: Das ist zu viel! Finde den Fehler, damit sie genau den Preis bezahlt. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
      "07-la-grande-rue": {
        titre: "Die Hauptstraße",
        consigne: "Die Straße biegt ab. Wiederhole bis zur Theke: Nimm die Münze, falls sie in den Preis passt, geh vorwärts, falls der Weg frei ist, sonst dreh dich nach rechts.",
      },
    },
    aimants: {
      "01-le-premier-clou": { titre: "Der erste Nagel", consigne: "Ein Eisennagel liegt auf dem Weg. Fahr zu ihm, nutze „Gegenstand anziehen“ und fahr dann zur Ladestation." },
      "02-les-trombones": {
        titre: "Büroklammern",
        consigne: "Vier Büroklammern aus Stahl, eine nach der anderen. Stahl wird genauso angezogen wie Eisen. Nutze „wiederhole“.",
      },
      "03-pas-tout-est-en-fer": {
        titre: "Nicht alles ist aus Eisen",
        consigne: "Die Dose ist aus Aluminium, das Brett aus Holz, der Deckel aus Plastik: Der Magnet zieht sie nicht an! Zieh nur Eisen und Stahl an, mit „falls Eisen oder Stahl hier“.",
      },
      "04-repousser": {
        titre: "Abstoßen",
        consigne: "Ein Magnet liegt auf dem Weg, mit dem Südpol zu Ferro. Ferros Magnet zeigt seinen Nordpol: Nord und Süd ziehen sich an, sie werden zusammenkleben! Dreh zuerst deinen Magneten um, denn gleiche Pole stoßen sich ab.",
      },
      "05-nord-ou-sud": {
        titre: "Nord oder Süd?",
        consigne: "Nord- und Südmagnete folgen aufeinander. Schau vor jedem Schritt: Falls der Pol voraus deinem entgegengesetzt ist, dreh deinen Magneten um. So wird jeder Magnet abgestoßen.",
      },
      "06-le-grand-tri": {
        titre: "Das große Sortieren",
        consigne: "Gegenstände und Magnete, alles durcheinander! Wiederhole bis zur Ladestation: Zieh das Eisen an, dreh den Magneten um, falls ein Gegenpol voraus ist, und fahr dann vorwärts.",
      },
      "07-l-aimant-a-l-envers": {
        titre: "Der verkehrte Magnet",
        consigne: "Ferro klebt sofort am ersten Magneten: Sein Programm prüft den Pol zu spät. Finde den Fehler. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
    },
    squelettes: {
      "01-l-humain": {
        titre: "Der Mensch",
        consigne: "Setze die Knochen vom Kopf bis zu den Füßen ein: den Schädel, drei Wirbel für die Wirbelsäule, die Rippen, dann die zwei Arme und die zwei Beine.",
      },
      "02-le-poisson": {
        titre: "Der Fisch",
        consigne: "Ein Fisch hat weder Arme noch Beine: Er hat Flossen. Nach dem Schädel und einer Flosse wechseln sich sechsmal ein Wirbel und Gräten ab. Eine Flosse beendet den Schwanz. Nutze „wiederhole“.",
      },
      "03-le-singe": {
        titre: "Der Affe",
        consigne: "Der Affe sieht aus wie ein Mensch, mit längeren Armen. Und sein Schwanz? Er besteht aus Wirbeln: sechs mehr am Ende der Wirbelsäule!",
      },
      "04-la-tortue": {
        titre: "Die Schildkröte",
        consigne: "Die Schildkröte hat keine einzelnen Rippen: Sie sind mit ihrem Panzer verwachsen, zusammen mit der Wirbelsäule. Setze den Schädel ein, zwei Halswirbel, den Panzer, die vier Beine und dann drei Wirbel für den Schwanz.",
      },
      "05-le-crabe": {
        titre: "Die Krabbe",
        consigne: "Die Krabbe hat innen keine Knochen: Ihr Skelett ist außen, es ist ihr harter Panzer. Setze den Panzer ein, die zwei Scheren und dann die acht Gliederbeine.",
      },
      "06-le-chimpanze": {
        titre: "Der Schimpanse",
        consigne: "Dieses Programm baut einen Affen … aber der Schimpanse ist ein Menschenaffe: Er hat keinen Schwanz! Finde den Fehler. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
    },
    prehistoire: {
      "01-le-premier-silex": {
        titre: "Der erste Feuerstein",
        consigne: "Feuerstein ist ein sehr harter Stein: Durch Abschlagen macht der Stamm daraus scharfe Werkzeuge. Geh zum Feuerstein, heb ihn auf und geh dann zurück in die Höhle.",
      },
      "02-le-fagot": { titre: "Das Holzbündel", consigne: "Vier Stück Holz für das Feuer, eins nach dem anderen. Nutze „wiederhole“." },
      "03-le-feu": { titre: "Das Feuer", consigne: "Für das Feuer brauchst du Feuerstein und Holz. Heb beides auf und nutze dann „Feuer machen“ an der Feuerstelle." },
      "04-la-grotte-peinte": {
        titre: "Die bemalte Höhle",
        consigne: "Die Menschen der Urzeit malten Tiere an die Höhlenwände, mit farbiger Erde. Bemale die drei Wände: Die Bewegung wiederholt sich.",
      },
      "05-la-cueillette": {
        titre: "Beeren sammeln",
        consigne: "Beeren und Pilze auf dem Weg. Vorsicht, diese Pilze sind giftig! Heb nur die Beeren auf, mit „falls Beeren hier“.",
      },
      "06-l-hiver": {
        titre: "Der Winter",
        consigne: "Der Winter kommt: Bring 3 Stück Holz zur Höhle. Oka kann nicht mehr tragen, und das Holz liegt nie an derselben Stelle. Zähle mit einer Variablen: Heb nur auf, falls hier Holz liegt UND du weniger als 3 trägst.",
      },
      "07-le-feu-qui-ne-prend-pas": {
        titre: "Das Feuer will nicht brennen",
        consigne: "Das Feuer geht nicht an: Etwas fehlt. Starte das Programm, sieh dir an, was Oka trägt, und korrigiere es. Drücke „Startprogramm“, um es zurückzubekommen.",
      },
    },
    donjon: {
      "01-le-premier-coffre": {
        titre: "Die erste Truhe",
        consigne: "In jeder Truhe steckt ein Schlüssel. Geh zur Truhe und öffne sie, dann benutze „öffnen“ noch einmal vor der Tür: Der Schlüssel schließt sie auf. Danach ab zum Portal.",
      },
      "02-l-epee-de-bois": {
        titre: "Das Holzschwert",
        consigne: "Drei Moosmonster versperren den Gang. Tritt nicht auf sie: Tippe sie zuerst mit dem Schwert an („mit dem Schwert tippen“ zielt auf das Feld vor Tilo). Die Bewegung wiederholt sich.",
      },
      "03-le-levier": { titre: "Der Hebel", consigne: "Ein Gitter versperrt den Weg zum Portal. Zieh den Hebel, um es hochzuziehen, und nimm dann den richtigen Weg." },
      "04-la-salle-aux-tresors": {
        titre: "Die Schatzkammer",
        consigne: "Truhen, aber nicht auf jeder Platte! Geh Feld für Feld und öffne nur, wenn dort eine Truhe steht: Benutze „falls“.",
      },
      "05-le-couloir-des-surprises": {
        titre: "Der Gang der Überraschungen",
        consigne: "Der Gang ändert sich bei jedem Versuch: Truhen, Türen und Monster sind nie am selben Ort. Ein einziges Programm muss überall funktionieren: Sieh bei jedem Schritt nach, was da ist, und reagiere.",
      },
      "06-le-geste-du-gardien": {
        titre: "Der Griff des Wächters",
        consigne: "Drei gleiche Räume: ein Monster, eine Truhe, eine Tür. Bring Tilo den Ablauf nur einmal bei (eine Funktion) und rufe ihn dann dreimal auf.",
      },
      "07-le-donjon-a-l-envers": {
        titre: "Das verdrehte Verlies",
        consigne: "Dieses Programm hat zwei Fehler: Tilo tritt auf das Monster und biegt dann in die falsche Richtung ab. Finde sie und korrigiere sie. Drücke „Startprogramm“, um es zurückzubekommen.",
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
    "l-equipe-techeroes": {
      titre: "Das TecHeroes-Team",
      description: "Sechs Helden, sechs Ideen: Freunde führen, malen, addieren, Fälschungen erkennen, kochen und reparieren. Ein Weg durch die neuen Welten, am Ende mit einem Fehler zum Beheben.",
    },
    "nouvelles-facons-de-coder": {
      titre: "Neue Arten zu programmieren",
      description: "Nicht nur laufen: auf einem Band sortieren, in jeder Runde reagieren, sich von Tag zu Tag erinnern, Muster weben, ein Programm für zwei Helden teilen und Musik spielen. Neun Welten, neun Denkweisen.",
    },
    "les-sciences": {
      titre: "Wissenschaft in Blöcken",
      description: "Münzen und Cents, Magnete, Tierskelette und das Leben in der Steinzeit: Entdecke die Welt, während du programmierst.",
    },
  },
  // liens extérieurs de l'accueil
  liens: {
  },
};

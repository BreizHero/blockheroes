// Hindi (हिन्दी). Chaque langue autre que le français est un fichier comme celui-ci (src/langues/<code>.js),
// avec exactement la même structure : copier ce fichier pour ajouter une langue, puis traduire les textes.
// Les clés (noms à gauche, identifiants de niveaux, valeurs comme "devant" dans les conditions) ne se traduisent pas.

const ordinalHi = (n) => ({ 1: "पहला", 2: "दूसरा", 3: "तीसरा", 4: "चौथा", 6: "छठा" })[n] ?? `${n}वाँ`;

export default {
  code: "hi",
  nom: "हिन्दी",
  direction: "ltr",
  // interface commune (accueil, boutons, messages)
  ui: {
    ready: "अपने ब्लॉक जोड़ो, फिर चलाओ पर क्लिक करो।",
    empty: "ब्लॉक को “जब हरा झंडा क्लिक हो” के नीचे जोड़ो।",
    stopped: "प्रोग्राम रुक गया। अपने ब्लॉक बदलो और फिर से कोशिश करो।",
    run: "चलाओ",
    stop: "रोको",
    reset: "फिर से शुरू करो",
    back: "← सभी खेल",
    program: "तुम्हारा प्रोग्राम",
    blocks: "ब्लॉक",
    levels: "लेवल",
    stage: "खेल का मैदान",
    codeSummary: "मेरा कोड JavaScript में देखो",
    codeHelp: "हर ब्लॉक असली कोड की एक लाइन के बराबर है। यह रहा, ठीक वैसे लिखा हुआ जैसे कोई डेवलपर लिखता है।",
    pythonSummary: "मेरा कोड Python में देखो",
    pythonHelp: "वही प्रोग्राम Python में लिखा हुआ: इंडेंटेशन (लाइन की शुरुआत की खाली जगह) बताता है कि कौन-से ब्लॉक किसी लूप या शर्त के अंदर हैं।",
    winDialog: "लेवल पूरा हुआ",
    stay: "यहीं रहो",
    next: "अगला लेवल",
    starsLabel: (n) => `3 में से ${n} ${n > 1 ? "सितारे" : "सितारा"}`,
    levelLabel: (i, title, done) => `लेवल ${i}: ${title}${done ? ", पूरा हुआ" : ""}`,
    boucle: "प्रोग्राम गोल-गोल घूम रहा है: वह कभी अंत तक नहीं पहुँचता।",
    levelNum: (i, n) => `लेवल ${i} / ${n}`,
    winTitle: (last) => (last ? "तुमने सारे लेवल पूरे कर लिए!" : "शाबाश!"),
    winText: (n, best, perfect) => perfect
      ? `एकदम सही प्रोग्राम: ${n} ब्लॉक, सबसे छोटा हल।`
      : `${n} ब्लॉक से हल किया। इसे ${best} ब्लॉक में भी किया जा सकता है: क्या तुम ढूँढ सकते हो कैसे?`,
    emptyCode: "// तुम्हारा प्रोग्राम अभी खाली है।\n",
    emptyPython: "# तुम्हारा प्रोग्राम अभी खाली है।\n",
    departBtn: "शुरुआती प्रोग्राम",
    departRestored: "बग वाला प्रोग्राम वापस आ गया। उसे चलाओ और पता लगाओ कि क्या गड़बड़ है।",
    homeEyebrow: "ब्लॉक से कोडिंग सीखो",
    homeIntro: "अपना हीरो चुनो। हर खेल में, तुम ब्लॉक जोड़कर उसे निर्देश देते हो: आगे बढ़ो, मुड़ो, दोहराओ, फ़ैसला करो।",
    play: "खेलो",
    continue: "जारी रखो",
    progress: (d, n) => `${d} / ${n} लेवल पूरे`,
    cardLabel: (title, d, n) => `${title}: ${n} में से ${d} लेवल पूरे`,
    language: "भाषा",
    parcoursSection: "एक रास्ता चुनो",
    parcoursIntro: "कई दुनियाओं से चुने गए लेवल, सही क्रम में।",
    universSection: "सारी दुनियाएँ",
    parcoursEyebrow: "रास्ता",
    parcoursProgress: (d, n) => `${d} / ${n} क़दम पूरे`,
    parcoursLabel: (titre, i, n) => `${titre} रास्ता · ${n} में से क़दम ${i}`,
    backParcours: "← रास्ता",
    nextStep: "अगला क़दम",
    winParcours: "रास्ता पूरा हुआ, शाबाश!",
    stepDone: "पूरा हुआ",
    start: "शुरू करो",
    notions: { sequence: "क्रम", orientation: "मुड़ना", duree: "स्वर की लंबाई", boucle: "लूप", motif: "दोहराने वाला पैटर्न", action: "काम करना", condition: "शर्त", imbrication: "शर्त के अंदर शर्त", parallele: "एक साथ", etat: "वाद्य यंत्र", creation: "अपनी रचना", debogage: "डीबगिंग", variable: "चर", fonction: "फ़ंक्शन", logique: "तर्क", calcul: "अंकगणित", algorithme: "एल्गोरिदम", evenement: "घटना", son: "ध्वनि" },
    creer: {
      carte: { titre: "भूलभुलैया बनाओ", accroche: "अपनी भूलभुलैया बनाओ, ब्लॉक से हल करो और किसी दोस्त को भेजो।", bouton: "बनाओ" },
      titre: "भूलभुलैया बनाओ",
      intro: "एक भूलभुलैया बनाओ, फिर उसे खुद ब्लॉक से हल करो। तुम्हारा प्रोग्राम बाहर निकल गया तो साझा करने के लिए एक लिंक मिलेगा: तुम्हारा दोस्त तुम्हारी भूलभुलैया खेल सकेगा!",
      grilleLabel: "भूलभुलैया संपादक: बनाने के लिए क्लिक करो या खींचो",
      outils: { mur: "दीवार", chemin: "रास्ता", depart: "शुरुआत", sortie: "निकास" },
      vider: "सब मिटाओ",
      taille: "आकार", directionTitre: "शुरुआती दिशा", max: "ब्लॉक की सीमा (0 = कोई नहीं)", blocsTitre: "उपलब्ध ब्लॉक",
      blocsNoms: { avancer: "लुढ़को", gauche: "बाएँ मुड़ो", droite: "दाएँ मुड़ो", repeter: "दोहराओ", jusqua: "निकास तक दोहराओ", si: "अगर", sinon: "अगर / वरना" },
      aleatoire: "यादृच्छिक भूलभुलैया", murs: "सब दीवारें",
      tester: "मेरी भूलभुलैया जाँचो",
      retour: "← संपादक पर वापस",
      erreurs: { taille: "यह भूलभुलैया मान्य नहीं है।", departSortie: "ठीक एक शुरुआत और एक निकास रखो।", chemin: "निकास तक शुरुआत से पहुँचा नहीं जा सकता: रास्ता खोलो!", outils: "कम से कम “लुढ़को” ब्लॉक रखो।" },
      partage: { titre: (n) => `तुम्हारी भूलभुलैया ${n} ब्लॉक से चलती है!`, texte: "यह लिंक साझा करो: तुम्हारा दोस्त तुम्हारे ब्लॉक की गिनती को हराने की कोशिश करेगा।", lien: "तुम्हारी भूलभुलैया का लिंक", copier: "लिंक कॉपी करो", copie: "कॉपी हो गया!" },
      invalide: "यह लिंक मान्य भूलभुलैया नहीं है।",
    },
    son: { actif: "आवाज़ चालू", coupe: "आवाज़ बंद" },
    versionTest: "टेस्ट संस्करण",
    lire: "ज़ोर से पढ़ो",
    mode: { titre: "दिखाने का तरीका", images: "चित्र", mixte: "चित्र और शब्द", mots: "शब्द" },
    credits: { titre: "श्रेय और लाइसेंस", intro: "BlockHeroes दूसरे लोगों की बनाई सामग्री का उपयोग करता है। यहाँ बताया गया है कि वह क्या है, किसने बनाई और किस लाइसेंस के तहत इस्तेमाल हुई।", lien: "श्रेय", par: "रचनाकार", licence: "लाइसेंस", fichiers: "उपयोग की गई फ़ाइलें", usages: { voix: "ज़ोर से पढ़ने की आवाज़ें (चित्र मोड), Piper से बनाई गईं: SIWIS डेटाबेस (एडिनबरा विश्वविद्यालय) से फ़्रेंच आवाज़, Thorsten Müller की जर्मन आवाज़, Keith Ito के LJ Speech से अंग्रेज़ी आवाज़।", editeur: "ब्लॉक एडिटर (कोड में कोई बदलाव नहीं)।", police: "इंटरफ़ेस का फ़ॉन्ट।", sons: "म्यूज़िक स्टूडियो के ध्वनि-नमूने: पियानो, ज़ाइलोफ़ोन, ड्रम, ट्राएंगल और गाय की घंटी (छोटे किए गए, सामान्यीकृत और MP3 में बदले गए)।", guitare: "म्यूज़िक स्टूडियो के गिटार के नमूने (छोटे किए गए, सामान्यीकृत और MP3 में बदले गए)।", bruitages: "खुले स्टूडियो के जानवरों और प्रकृति की आवाज़ें (छोटी की गईं, सामान्यीकृत और MP3 में बदली गईं)। हर आवाज़ के रचनाकार और लाइसेंस नीचे दिए हैं।", personnages: "खेलों के नायकों और खलनायकों की तस्वीरें, techeroes gGmbH की अनुमति से उपयोग की गईं (सर्वाधिकार सुरक्षित)।" } },
    profils: { joueur: "खिलाड़ी", invite: "मेहमान", nouveau: "+ नया खिलाड़ी…", prenom: "खिलाड़ी का नाम?", effacer: "इस खिलाड़ी को मिटाएँ", confirmeInvite: () => `मेहमान की प्रगति मिटाएँ?`, confirmeSupprimer: (nom) => `खिलाड़ी “${nom}” और उसकी प्रगति मिटाएँ?` },
    ecouter: "नमूना सुनो",
    sonCode: { note: "playNote", bruitage: "playSound" },
  },
  // libellés de tous les blocs : communs, puis vocabulaire de chaque jeu (blocs maison et blocs officiels de Blockly)
  blocs: {
    communs: {
      start: "जब %1 क्लिक हो", flag: "हरा झंडा", startHelp: "प्रोग्राम यहाँ से शुरू होता है।",
      left: "बाएँ मुड़ो ↺", leftHelp: "बाईं ओर चौथाई चक्कर घूमता है।",
      right: "दाएँ मुड़ो ↻", rightHelp: "दाईं ओर चौथाई चक्कर घूमता है।",
      repeat: "%1 बार दोहराओ %2 %3", repeatHelp: "अंदर के ब्लॉक को इतनी बार चलाता है।",
      untilHelp: "जब तक हीरो घर न पहुँचे, अंदर के ब्लॉक चलाता रहता है।",
      if: "अगर %1 तो %2 %3", ifHelp: "अंदर के ब्लॉक तभी चलाता है जब शर्त सही हो।",
      ifElse: "अगर %1 तो %2 %3 वरना %4 %5", ifElseHelp: "शर्त के हिसाब से ब्लॉक के दो समूहों में से एक चुनता है।",
      atGoal: "लक्ष्य पर", conditionHelp: "नायक और नक्शे के बारे में सही-या-गलत जाँच, जिसे “अगर” या लूप में लगाया जाता है।",
      jouerNote: "नोट %1 बजाओ", jouerNoteAide: "सुर-माला का एक नोट बजाता है।",
      notes: { do: "C", re: "D", mi: "E", fa: "F", sol: "G", la: "A", si: "B", do2: "ऊँचा C" },
      bruitage: "ध्वनि %1 बजाओ", bruitageAide: "एक छोटी ध्वनि बजाता है।",
      bruits: { bip: "बीप", succes: "सफलता", erreur: "त्रुटि", piece: "सिक्का", sifflet: "सीटी" },
    },
    crabe: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "केकड़े को सिखाओ" },
      avancer: "आगे बढ़ो",
      avancerAide: "केकड़ा एक खाना आगे बढ़ता है।",
      jusqua: "घर पहुँचने तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ सीपी है", "coquillage"]],
      actions: { ramasser: { label: "सीपी उठाओ", tooltip: "केकड़े के खाने पर रखी सीपी उठाता है।" } },
    },
    labo: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "केकड़े को सिखाओ" },
      avancer: "आगे बढ़ो",
      avancerAide: "केकड़ा एक खाना आगे बढ़ता है।",
      jusqua: "घर पहुँचने तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ सीपी है", "coquillage"]],
      actions: { ramasser: { label: "सीपी उठाओ", tooltip: "केकड़े के खाने पर रखी सीपी उठाता है।" } },
    },
    dragon: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "ड्रैगन को सिखाओ" },
      avancer: "उड़ो",
      avancerAide: "ड्रैगन सीधा एक खाना आगे उड़ता है।",
      jusqua: "घोंसले तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["आगे लालटेन है", "lanterne"]],
      actions: { souffler: { label: "आग उगलो", tooltip: "ड्रैगन के ठीक सामने वाली लालटेन जलाता है।" } },
    },
    football: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "नई चाल" },
      avancer: "ड्रिबल करो",
      avancerAide: "खिलाड़ी गेंद के साथ एक खाना आगे बढ़ता है।",
      jusqua: "गोल होने तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["गोल दिख रहा है", "but"], ["साथी दिख रहा है", "coequipier"]],
      actions: {
        passer: { label: "गेंद पास करो", tooltip: "गेंद ठीक सामने वाले साथी को पास करता है, जो उसे वापस पास कर देता है।" },
        tirer: { label: "गोल पर शॉट मारो", tooltip: "सीधा आगे शॉट मारता है: यह तभी काम करता है जब गोल सीधी लाइन में हो और बीच में कुछ न हो।" },
      },
    },
    espace: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "यान को सिखाओ" },
      avancer: "उड़ो",
      avancerAide: "यान एक खाना आगे उड़ता है।",
      jusqua: "डॉक होने तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ क्रिस्टल है", "cristal"], ["आगे माइन है", "mine"]],
      actions: { ramasser: { label: "क्रिस्टल उठाओ", tooltip: "यान के खाने पर रखा क्रिस्टल उठाता है।" } },
    },
    musique: {
      note: "स्वर %1 बजाओ %2 तक", noteAide: "चुने हुए वाद्य यंत्र से एक स्वर बजाता है।",
      son: "%1 बजाओ %2 तक", sonAide: "ड्रम की एक आवाज़ बजाता है।",
      silence: "%1 तक रुको", silenceAide: "इतनी देर तक कुछ नहीं बजाता।",
      instrument: "वाद्य यंत्र %1", instrumentAide: "इस ट्रैक के अगले स्वरों के लिए वाद्य यंत्र चुनता है।",
      notes: { sol_grave: "नीचा G", la_grave: "नीचा A", si_grave: "नीचा B", do: "C", re: "D", mi: "E", fa: "F", sol: "G", la: "A", si: "B", do_aigu: "ऊँचा C" },
      sons: { boum: "बूम (बड़ा ड्रम)", tchak: "चाक (स्नेयर)", tss: "त्स्स (हाई-हैट)", clap: "ताली", triangle: "ट्राएंगल", cloche: "गाय की घंटी" },
      instruments: { piano: "पियानो", synthe: "सिंथ", xylophone: "ज़ाइलोफ़ोन", basse: "बेस", guitare: "गिटार" },
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "पैटर्न बनाओ", UNNAMED_KEY: "मेरी धुन" },
      effet: "आवाज़ %1 बजाओ", effetAide: "जानवर या प्रकृति की आवाज़ बजाता है। यह पूरी बजती है, जितनी लंबी रिकॉर्डिंग है।", effets: { chat: "बिल्ली (म्याऊँ)", chien: "कुत्ता (भौं)", coq: "मुर्गा (कुकड़ू कूँ)", mouton: "भेड़ (में)", cheval: "घोड़ा (हिनहिनाना)", cochon: "सूअर (घुर्र)", oiseau: "चिड़िया (चीं-चीं)", grenouille: "मेंढक (टर्र-टर्र)", loup: "भेड़िया (हूऊ)", pluie: "बारिश", vent: "हवा", vagues: "समुद्र (लहरें)", orage: "तूफ़ान (गड़गड़ाहट)", feu: "आग (चटचट)", ruisseau: "नाला", pet: "मज़ेदार आवाज़ (पुर्र!)" },
      tempo: "गति %1", tempoAide: "आगे आने वाले स्वरों की गति बदलता है।", tempos: { lent: "धीमी", normal: "सामान्य", rapide: "तेज़", tres_rapide: "बहुत तेज़" },
      transposer: "स्वरों को %1 सेमिटोन खिसकाओ", transposerAide: "आगे के सभी स्वरों को ऊपर (+) या नीचे (−) करता है: 12 सेमिटोन एक सप्तक के बराबर होते हैं।",
      volume: "वॉल्यूम %1", volumeAide: "आगे आने वाले स्वरों की आवाज़ बदलता है।", volumes: { doux: "धीमी", normal: "सामान्य", fort: "तेज़" },
      accord: "एक साथ बजाओ", accordAide: "इसके अंदर के स्वर और ध्वनियाँ एक साथ शुरू होती हैं: एक कॉर्ड।",
      durees: { "0.25": "¼ ताल", "0.5": "½ ताल", 1: "1 ताल", 2: "2 ताल", 3: "3 ताल", 4: "4 ताल", 8: "8 ताल" },
    },
    atelier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Jim को सिखाओ" },
      avancer: "चलो",
      avancerAide: "Jim एक खाना आगे चलता है।",
      jusqua: "वर्कबेंच तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ ढीला पेंच", "vis"], ["आगे शॉर्ट सर्किट", "court_circuit"]],
      actions: {
        visser: { label: "पेंच कसो", tooltip: "Jim के खाने का ढीला पेंच कसता है।" },
      },
    },
    convoi: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "समूह को सिखाओ" },
      avancer: "चलो",
      avancerAide: "T-Fox एक खाना आगे चलता है।",
      jusqua: "आश्रय तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ दोस्त", "ami"], ["आगे बैरिकेड", "barricade"]],
      actions: {
        aider: { label: "दोस्त की मदद करो", tooltip: "T-Fox के खाने पर खड़े दोस्त की मदद करता है।" },
      },
    },
    mira: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Mira को आकार सिखाओ" },
      avancer: "चलो",
      avancerAide: "Mira एक खाना आगे चलती है।",
      jusqua: "पेंसिल तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ नमूना", "modele"], ["आगे रुकावट", "obstacle"]],
      actions: {
        peindre: { label: "खाना रंगो", tooltip: "जिस खाने पर Mira खड़ी है उसे रंगता है।" },
      },
    },
    coffre: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Matheo को सिखाओ" },
      avancer: "चलो",
      avancerAide: "Matheo एक खाना आगे चलता है।",
      jusqua: "तिजोरी तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ अंक", "chiffre"], ["सम अंक", "pair"], ["विषम अंक", "impair"], ["5 या उससे बड़ा अंक", "grand"], ["जोड़ पूरा", "assez"]],
      actions: {
        noter: { label: "अंक नोट करो", tooltip: "इस खाने का अंक जोड़ में जोड़ता है (सिर्फ़ एक बार)।" },
      },
    },
    detecteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Anna को सिखाओ" },
      avancer: "स्क्रॉल करो",
      avancerAide: "Anna अगले संदेश पर जाती है।",
      jusqua: "फ़ीड के अंत तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["बिना स्रोत", "sans_source"], ["बहुत शेयर किया गया", "tres_partage"]],
      actions: {
        signaler: { label: "संदेश रिपोर्ट करो", tooltip: "Anna के खाने के संदेश को झूठा बताकर रिपोर्ट करता है।" },
      },
    },
    cuisine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "रेसिपी लिखो" },
      avancer: "चलो",
      avancerAide: "Goki एक खाना आगे चलता है।",
      jusqua: "मेज़ तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ सेहतमंद खाना", "sain"], ["यहाँ जंक फ़ूड", "malbouffe"]],
      actions: {
        prendre: { label: "खाना उठाओ", tooltip: "Goki जहाँ खड़ा है, वहाँ की खाने की चीज़ ट्रे में रखता है।" },
      },
    },
    labyrinthe: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "John-Bot को सिखाओ" },
      avancer: "लुढ़को",
      avancerAide: "John-Bot एक खाना आगे लुढ़कता है।",
      jusqua: "निकास तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"]],
      actions: {  },
    },
    usine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Jim को सिखाओ" },
      avancer: "आगे बढ़ो",
      avancerAide: "पट्टी आगे बढ़ती है।",
      jusqua: "पट्टी के अंत तक दोहराओ",
      conditions: [["लाल पुर्ज़ा", "rouge"], ["बड़ा पुर्ज़ा", "grande"], ["टूटा पुर्ज़ा", "casse"]],
      actions: {
        garder: { label: "पुर्ज़ा रखो", tooltip: "पुर्ज़े को “रखो” डिब्बे में भेजता है।" },
        rejeter: { label: "पुर्ज़ा हटाओ", tooltip: "पुर्ज़े को कबाड़ के डिब्बे में भेजता है।" },
      },
      start: "%1 हर पुर्ज़े के लिए",
      startHelp: "नीचे के ब्लॉक Jim तक पहुँचने वाले हर पुर्ज़े के लिए एक बार चलते हैं।",
    },
    defense: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Farah को सिखाओ" },
      avancer: "हिलो",
      avancerAide: "Farah हिलती है।",
      jusqua: "खेल के अंत तक दोहराओ",
      conditions: [["मेरी लेन में खिलाड़ी", "ennemi_ici"], ["ऊपर खिलाड़ी", "ennemi_haut"], ["नीचे खिलाड़ी", "ennemi_bas"], ["गेंदें खत्म", "balles_vides"]],
      actions: {
        monter: { label: "ऊपर जाओ", tooltip: "Farah एक लेन ऊपर जाती है।" },
        descendre: { label: "नीचे जाओ", tooltip: "Farah एक लेन नीचे जाती है।" },
        tirer: { label: "शॉट मारो", tooltip: "Farah की लेन के सबसे पास वाले खिलाड़ी पर शॉट मारती है (हर बारी में एक बार)।" },
        recharger: { label: "दोबारा भरो", tooltip: "Farah की गेंदें फिर भर देता है (यह बारी का शॉट गिना जाता है)।" },
      },
      start: "%1 हर बारी में",
      startHelp: "नीचे के ब्लॉक मैच की हर बारी में एक बार चलते हैं।",
    },
    metier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Maya को सिखाओ" },
      avancer: "बुनो",
      avancerAide: "Maya बुनती है।",
      jusqua: "कालीन पूरा होने तक दोहराओ",
      conditions: [["धागा रंगा है", "colore"], ["बायाँ पड़ोसी रंगा है", "colore_gauche"], ["दायाँ पड़ोसी रंगा है", "colore_droite"]],
      actions: {
        colorer: { label: "धागा रंगो", tooltip: "अगली पंक्ति में धागा रंगा होगा।" },
        decolorer: { label: "धागे का रंग हटाओ", tooltip: "अगली पंक्ति में धागा रंगा नहीं होगा।" },
      },
      start: "%1 हर धागे के लिए",
      startHelp: "नीचे के ब्लॉक पंक्ति के हर धागे के लिए, हर पीढ़ी में चलते हैं।",
    },
    course: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Ronney को सिखाओ" },
      avancer: "दौड़ो",
      avancerAide: "Ronney एक खाना आगे दौड़ता है।",
      jusqua: "लक्ष्य तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["आगे खतरा", "danger_devant"]],
      actions: {
        attendre: { label: "रुको", tooltip: "Ronney एक कदम के लिए स्थिर रहता है (Atalanta आगे बढ़ती है)।" },
      },
    },
    semaine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Goki को दिन सिखाओ" },
      avancer: "आगे बढ़ो",
      avancerAide: "दिन आगे बढ़ता है।",
      jusqua: "सप्ताह के अंत तक दोहराओ",
      conditions: [["कम ऊर्जा", "energie_basse"], ["ज़्यादा ऊर्जा", "energie_haute"], ["आखिरी दिन", "dernier_jour"]],
      actions: {
        manger: { label: "खाओ", tooltip: "Goki खाता है: +2 ऊर्जा। दिन के 3 खानों में से एक लेता है।" },
        dormir: { label: "सोओ", tooltip: "Goki आराम करता है: +3 ऊर्जा। एक खाना लेता है।" },
        sport: { label: "कसरत करो", tooltip: "Goki कसरत करता है: −4 ऊर्जा, +1 फिटनेस। कम से कम 4 ऊर्जा चाहिए। एक खाना लेता है।" },
      },
      start: "%1 हर दिन",
      startHelp: "नीचे के ब्लॉक दिन में एक बार चलते हैं।",
    },
    circuit: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "बोर्ड को प्रोग्राम करो" },
      avancer: "जारी रखो",
      avancerAide: "चक्र आगे बढ़ता है।",
      jusqua: "चक्र खत्म होने तक दोहराओ",
      conditions: [["बटन दबा है", "bouton_appuye"], ["अंधेरा है", "il_fait_nuit"], ["LED जल रही है", "led_allumee"]],
      actions: {
        allumer_led: { label: "LED जलाओ", tooltip: "LED को बिजली देता है: वह बुझाने तक जलती रहती है।" },
        eteindre_led: { label: "LED बुझाओ", tooltip: "LED की बिजली काट देता है।" },
        sonner: { label: "बज़र बजाओ", tooltip: "बज़र सिर्फ़ इसी चक्र में बजता है।" },
      },
    },
    jumeaux: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "जुड़वाँ को सिखाओ" },
      avancer: "दौड़ो",
      avancerAide: "नायक एक खाना आगे दौड़ता है।",
      jusqua: "दोनों के लक्ष्य पर पहुँचने तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["मैं Ronney हूँ", "moi_ronney"], ["मैं Farah हूँ", "moi_farah"], ["मैं प्लेट पर हूँ", "plaque_ici"], ["मेरा दोस्त लक्ष्य पर है", "ami_au_but"], ["मेरा दोस्त प्लेट पर है", "ami_sur_plaque"]],
      actions: {
        attendre: { label: "रुको", tooltip: "नायक इस बारी में स्थिर रहता है।" },
      },
      start: "%1 हर बारी में",
      startHelp: "नीचे के ब्लॉक हर बारी में चलते हैं, पहले Ronney के लिए, फिर Farah के लिए।",
    },
    chanteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "John-Bot को गाना सिखाओ" },
      avancer: "लुढ़को",
      avancerAide: "John-Bot एक खाना आगे लुढ़कता है।",
      jusqua: "मंच तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ सुनहरा खाना", "doree"], ["आगे बाधा", "obstacle"]],
      actions: {  },
    },
    monnaie: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Lina को सिखाओ" },
      avancer: "चलो",
      avancerAide: "Lina एक खाना आगे चलती है।",
      jusqua: "काउंटर तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ सिक्का है", "piece"], ["सिक्का दाम से ज़्यादा नहीं होता", "rentre"], ["यहाँ छोटा सिक्का है", "centimes"], ["हिसाब बराबर है", "paye"]],
      actions: { prendre: { label: "सिक्का उठाओ", tooltip: "इस खाने का सिक्का या नोट Lina के भुगतान में जोड़ता है।" } },
    },
    aimants: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Ferro को सिखाओ" },
      avancer: "आगे बढ़ो",
      avancerAide: "Ferro एक खाना आगे बढ़ता है।",
      jusqua: "स्टेशन तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ लोहा या स्टील है", "metal"], ["आगे चुंबक है", "aimant"], ["आगे उल्टा ध्रुव है", "oppose"]],
      actions: {
        attirer: { label: "चीज़ खींचो", tooltip: "अगर Ferro के खाने की चीज़ लोहे या स्टील की है, तो चुंबक उसे खींच लेता है।" },
        retourner: { label: "चुंबक पलटो", tooltip: "आगे वाला ध्रुव बदलता है: उत्तर दक्षिण बन जाता है, दक्षिण उत्तर।" },
      },
    },
    squelettes: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "जोड़ो" },
      avancer: "आगे",
      avancerAide: "अगली हड्डी पर जाता है।",
      jusqua: "कंकाल पूरा होने तक दोहराओ",
      conditions: [],
      actions: {
        crane: { label: "खोपड़ी लगाओ", tooltip: "खोपड़ी दिमाग की रक्षा करती है।" },
        vertebre: { label: "कशेरुका लगाओ", tooltip: "एक के पीछे एक कशेरुकाएँ रीढ़ की हड्डी बनाती हैं, और कई जानवरों की पूँछ भी।" },
        cote: { label: "पसलियाँ लगाओ", tooltip: "पसलियाँ दिल और फेफड़ों की रक्षा करती हैं। मछली में ये पतले काँटे होते हैं।" },
        bras: { label: "बाँह (अगली टाँग) लगाओ", tooltip: "अगला अंग: इंसान और बंदर में बाँह, कछुए में अगली टाँग।" },
        jambe: { label: "पैर (पिछली टाँग) लगाओ", tooltip: "पिछला अंग: इंसान और बंदर में पैर, कछुए में पिछली टाँग।" },
        nageoire: { label: "पंख (फ़िन) लगाओ", tooltip: "मछली टाँगों से नहीं, पंखों से तैरती है।" },
        carapace: { label: "कवच लगाओ", tooltip: "कछुआ: कवच पसलियों और रीढ़ से जुड़ा होता है। केकड़ा: सख़्त कवच ही उसका कंकाल है, बाहर की ओर।" },
        pince: { label: "पंजा (चिमटा) लगाओ", tooltip: "केकड़े के दो चिमटे उसके बाहरी कंकाल का हिस्सा हैं।" },
        patte: { label: "जोड़दार टाँग लगाओ", tooltip: "केकड़े की आठ जोड़दार टाँगें होती हैं, सख़्त खोल से ढकी हुई।" },
      },
    },
    prehistoire: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Oka को सिखाओ" },
      avancer: "चलो",
      avancerAide: "Oka एक खाना आगे चलता है।",
      jusqua: "गुफा तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["यहाँ चकमक पत्थर है", "silex"], ["यहाँ लकड़ी है", "bois"], ["यहाँ बेर हैं", "baies"], ["यहाँ चूल्हा है", "foyer"], ["यहाँ रंगने की दीवार है", "paroi"]],
      actions: {
        ramasser: { label: "उठाओ", tooltip: "Oka के खाने पर जो है उसे उठाता है: चकमक पत्थर, लकड़ी या बेर।" },
        allumer: { label: "आग जलाओ", tooltip: "चूल्हे पर: Oka चकमक पत्थर को दूसरे पत्थर पर मारता है, चिंगारियाँ लकड़ी जला देती हैं (एक टुकड़ा जलता है)।" },
        peindre: { label: "दीवार रंगो", tooltip: "रंगीन मिट्टी से गुफा की दीवार पर एक जानवर बनाता है।" },
      },
    },
    donjon: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "Tilo को सिखाओ" },
      avancer: "आगे बढ़ो",
      avancerAide: "Tilo एक खाना आगे बढ़ता है।",
      jusqua: "द्वार तक दोहराओ",
      conditions: [["आगे रास्ता है", "devant"], ["बाईं ओर रास्ता है", "gauche"], ["दाईं ओर रास्ता है", "droite"], ["आगे राक्षस है", "monstre"], ["आगे बंद दरवाज़ा है", "porte"], ["यहाँ संदूक है", "coffre"], ["यहाँ लीवर है", "levier"]],
      actions: {
        ouvrir: { label: "खोलो", tooltip: "Tilo के खाने पर रखा संदूक खोलता है (उसमें एक चाबी छिपी है), या चाबी से उसके सामने का दरवाज़ा।" },
        frapper: { label: "तलवार चलाओ", tooltip: "Tilo अपनी लकड़ी की तलवार से सामने वाले राक्षस को छूता है: राक्षस भाग जाता है।" },
        activer: { label: "लीवर खींचो", tooltip: "लीवर पर: तहख़ाने की सारी जालियाँ ऊपर उठा देता है।" },
      },
    },
  },
  // textes de chaque jeu (titre, libellés des blocs, noms des fonctions JavaScript, messages)
  jeux: {
    crabe: {
      titre: "कोडर केकड़ा",
      accroche: "केकड़े को चट्टानों के बीच से उसके समुद्री एनीमोन तक ले जाओ, और रास्ते में सीपियाँ उठाओ।",
      notions: ["क्रम", "लूप", "शर्तें"],
      page: {
        eyebrow: "कोडर केकड़ा · कोडिंग मिशन",
        headline: "केकड़े का प्रोग्राम बनाओ",
        intro: "हरे झंडे के नीचे ब्लॉक लगाओ, फिर अपना प्रोग्राम चलाओ: केकड़ा तुम्हारे निर्देश एक-एक करके मानता है।",
        canvasLabel: "चट्टानें: केकड़ा, उसका रास्ता और उसका समुद्री एनीमोन",
      },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "pickUpShell();" },
        arrivee: "isHome()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", coquillage: "shellHere()" },
      },
      messages: {
        running: "केकड़ा तुम्हारा प्रोग्राम चला रहा है…",
        reset: "केकड़ा वापस शुरुआत पर है।",
        win: "शाबाश, केकड़ा घर पहुँच गया!",
        crash: "आउच! केकड़ा मूँगे से टकरा गया। देखो, रुकते समय वह कहाँ था।",
        actionfail: "इस खाने पर उठाने के लिए कोई सीपी नहीं है।",
        short: "केकड़ा अपने एनीमोन तक पहुँचने से पहले रुक गया। कुछ ब्लॉक कम हैं, या वे गलत क्रम में हैं।",
        targets: (left) => `केकड़ा घर पहुँच गया, लेकिन अभी ${left} ${left > 1 ? "सीपियाँ उठानी बाकी हैं" : "सीपी उठानी बाकी है"}।`,
      },
    },
    labo: {
      titre: "ब्लॉक प्रयोगशाला",
      accroche: "Blockly के आधिकारिक ब्लॉक एक-एक करके आज़माओ: लूप, तर्क, संख्याएँ, चर, प्रक्रियाएँ और सूचियाँ।",
      notions: ["लूप", "तर्क", "चर", "प्रक्रियाएँ"],
      page: {
        eyebrow: "ब्लॉक प्रयोगशाला · परीक्षण",
        headline: "ब्लॉक आज़माओ",
        intro: "हर स्तर एक आधिकारिक ब्लॉक सिखाता है। उसे अपने प्रोग्राम में खींचो और चलाओ।",
        canvasLabel: "परीक्षण की चट्टान: केकड़ा, उसका रास्ता और उसका समुद्री एनीमोन",
      },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "pickUpShell();" },
        arrivee: "isHome()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", coquillage: "shellHere()" },
      },
      messages: {
        running: "केकड़ा तुम्हारा प्रोग्राम चला रहा है…",
        reset: "केकड़ा वापस शुरुआत पर है।",
        win: "शाबाश, केकड़ा घर पहुँच गया!",
        crash: "आउच! केकड़ा मूँगे से टकरा गया। देखो, रुकते समय वह कहाँ था।",
        actionfail: "इस खाने पर उठाने के लिए कोई सीपी नहीं है।",
        short: "केकड़ा अपने एनीमोन तक पहुँचने से पहले रुक गया। कुछ ब्लॉक कम हैं, या वे गलत क्रम में हैं।",
        targets: (left) => `केकड़ा घर पहुँच गया, लेकिन अभी ${left} ${left > 1 ? "सीपियाँ उठानी बाकी हैं" : "सीपी उठानी बाकी है"}।`,
      },
    },
    dragon: {
      titre: "नन्हा ड्रैगन",
      accroche: "नन्हे ड्रैगन को उड़ाकर उसके घोंसले तक वापस ले जाओ और अपनी आग की साँस से हर लालटेन जलाओ।",
      notions: ["क्रम", "लूप", "शर्तें", "सामने काम करना"],
      page: {
        eyebrow: "नन्हा ड्रैगन · कोडिंग मिशन",
        headline: "ड्रैगन का प्रोग्राम बनाओ",
        intro: "हरे झंडे के नीचे ब्लॉक लगाओ: ड्रैगन उड़ता है, मुड़ता है और आग उगलकर लालटेन जलाता है, फिर उड़कर अपने घोंसले में लौटता है।",
        canvasLabel: "ड्रैगन का आसमान: पहाड़, लालटेन और उसका घोंसला",
      },
      code: {
        appels: { avancer: "fly();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", souffler: "breatheFire();" },
        arrivee: "atNest()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", lanterne: "lanternAhead()" },
      },
      messages: {
        running: "ड्रैगन तुम्हारा प्रोग्राम चला रहा है…",
        reset: "ड्रैगन वापस शुरुआत पर है।",
        win: "शाबाश, ड्रैगन अपने घोंसले में लौट आया!",
        crash: "आउच! ड्रैगन किसी चीज़ से टकरा गया। वह पहाड़ों या लालटेनों के आर-पार नहीं उड़ सकता।",
        actionfail: "ड्रैगन ने खाली जगह पर आग उगली: उसके ठीक सामने कोई लालटेन नहीं है।",
        short: "ड्रैगन अपने घोंसले तक पहुँचने से पहले रुक गया। कुछ ब्लॉक कम हैं, या वे गलत क्रम में हैं।",
        targets: (left) => `ड्रैगन घर पहुँच गया, लेकिन अभी ${left} ${left > 1 ? "लालटेनें बुझी हुई हैं" : "लालटेन बुझी हुई है"}।`,
      },
    },
    football: {
      titre: "फ़ुटबॉल",
      accroche: "डिफ़ेंडरों से बचकर ड्रिबल करो, अपने साथियों को पास दो और गोल पर शॉट मारकर गोल करो।",
      notions: ["क्रम", "लूप के अंदर लूप", "शर्तें", "दूर तक देखना"],
      page: {
        eyebrow: "फ़ुटबॉल · कोडिंग मिशन",
        headline: "खिलाड़ी का प्रोग्राम बनाओ",
        intro: "हरे झंडे के नीचे ब्लॉक लगाओ: खिलाड़ी ड्रिबल करता है, मुड़ता है, पास देता है और गोल दिखने पर शॉट मारता है।",
        canvasLabel: "मैदान: खिलाड़ी, डिफ़ेंडर, साथी खिलाड़ी और गोल",
      },
      code: {
        appels: { avancer: "dribble();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", passer: "passBall();", tirer: "shoot();" },
        arrivee: "goalScored()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", but: "goalInSight()", coequipier: "teammateInSight()" },
      },
      messages: {
        running: "खिलाड़ी तुम्हारा प्रोग्राम चला रहा है…",
        reset: "खिलाड़ी वापस किक-ऑफ़ पर है।",
        win: "गोओओल! बहुत बढ़िया खेले!",
        crash: "आउच! खिलाड़ी किसी डिफ़ेंडर से टकरा गया या मैदान से बाहर चला गया।",
        actionfail: "चूक गए! गेंद सीधी जाती है: साथी या गोल सीधी लाइन में आगे होना चाहिए, और बीच में कुछ नहीं होना चाहिए।",
        short: "मैच ख़त्म हो गया, लेकिन खिलाड़ी ने गोल नहीं किया। कुछ ब्लॉक कम हैं, या वे गलत क्रम में हैं।",
        targets: (left) => `गोल! लेकिन ${left} ${left > 1 ? "साथियों को" : "साथी को"} पास नहीं मिला।`,
      },
    },
    espace: {
      titre: "ब्रह्मांड मिशन",
      accroche: "छोटे यान को क्षुद्रग्रहों के बीच से निकालकर रोबोट तक पहुँचाओ, रास्ते में क्रिस्टल उठाओ और माइनों से बचो।",
      notions: ["क्रम", "लूप", "शर्तें", "डीबगिंग"],
      page: {
        eyebrow: "ब्रह्मांड मिशन · कोडिंग मिशन",
        headline: "यान को प्रोग्राम करो",
        intro: "हरे झंडे के नीचे ब्लॉक जोड़ो: छोटा यान उड़ता है, मुड़ता है और क्रिस्टल उठाता है, ताकि वह इंतज़ार करते रोबोट तक पहुँचे — बिना किसी क्षुद्रग्रह या माइन को छुए।",
        canvasLabel: "अंतरिक्ष: यान, क्षुद्रग्रह, माइनें, क्रिस्टल और रोबोट",
      },
      code: {
        appels: { avancer: "flyForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "collectCrystal();" },
        arrivee: "isDocked()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", cristal: "crystalHere()", mine: "mineAhead()" },
      },
      messages: {
        running: "यान तुम्हारा प्रोग्राम चला रहा है…",
        reset: "यान वापस शुरुआत पर है।",
        win: "शाबाश, रोबोट बच गया!",
        crash: "धड़ाम! यान किसी क्षुद्रग्रह या माइन से टकरा गया। देखो, रुकते समय वह कहाँ था।",
        actionfail: "इस खाने पर उठाने के लिए कोई क्रिस्टल नहीं है।",
        short: "यान रोबोट तक पहुँचने से पहले रुक गया। कुछ ब्लॉक कम हैं, या वे गलत क्रम में हैं।",
        targets: (left) => `रोबोट बच गया, लेकिन अभी ${left} ${left > 1 ? "क्रिस्टल उठाने बाकी हैं" : "क्रिस्टल उठाना बाकी है"}।`,
      },
    },
    musique: {
      titre: "म्यूज़िक स्टूडियो",
      accroche: "ब्लॉक से संगीत बनाओ: स्वर, ड्रम, वाद्य यंत्र, और एक साथ बजते कई ट्रैक।",
      notions: ["क्रम", "लूप", "एक साथ बजते ट्रैक"],
      page: {
        eyebrow: "म्यूज़िक स्टूडियो · कोडिंग मिशन",
        headline: "अपना संगीत बनाओ",
        intro: "हर ब्लॉक एक स्वर या एक आवाज़ बजाता है, एक के बाद एक। कई “हरा झंडा” ब्लॉक एक साथ बजते हैं, जैसे किसी बैंड के संगीतकार।",
        canvasLabel: "धुन का नक्शा: हर ट्रैक की एक लाइन, हर स्वर का एक रंग",
      },
      code: { quand: "whenFlagClicked", note: "playNote", son: "playSound", silence: "rest", instrument: "setInstrument", tempo: "gati", transposer: "khiskao", volume: "awaz", accord: "saath", effet: "awaz" },
      messages: {
        model: "नमूना सुनो",
        modelPlaying: "नमूने को ध्यान से सुनो…",
        running: "तुम्हारा संगीत बज रहा है…",
        reset: "संगीत रुक गया।",
        win: "शाबाश, बिल्कुल सही!",
        winLibre: "बहुत सुंदर रचना!",
        vide: "तुम्हारा संगीत खाली है: हरे झंडे के नीचे ब्लॉक जोड़ो।",
        tropDeBlocs: (max) => `तुम ज़्यादा से ज़्यादा ${max} ब्लॉक इस्तेमाल कर सकते हो। देखो क्या दोहराया जा रहा है!`,
        tropLong: "तुम्हारा संगीत बहुत लंबा है: कम बार दोहराओ।",
        court: (manque) => `तुम्हारा संगीत कम से कम 8 ताल का होना चाहिए: अभी ${manque} और चाहिए।`,
        pistes: (attendues, jouees) => `${attendues} ट्रैक एक साथ बजने चाहिए, तुम्हारे संगीत में ${jouees} हैं। एक “जब हरा झंडा क्लिक हो” ब्लॉक जोड़ो।`,
        note: (i, attendu, joue) => `${ordinalHi(i)} स्वर ${attendu} होना चाहिए, तुम्हारा संगीत ${joue} बजाता है।`,
        manque: (i, attendu) => `कुछ छूट गया है: ${ordinalHi(i)} स्वर ${attendu} होना चाहिए।`,
        enTrop: (i) => `${ordinalHi(i).replace(/ा$/, "े").replace(/वाँ$/, "वें")} स्वर से आगे फ़ालतू स्वर हैं।`,
        instrument: (nom) => `स्वर सही हैं, लेकिन यह ट्रैक इससे बजना चाहिए: ${nom}।`,
        unePiste: "एक ट्रैक मेल नहीं खाता। ",
        silenceNom: "एक विराम",
        pendant: (nom, duree) => `${nom} (${duree})`,
        vide2: "तुम्हारा संगीत यहाँ दिखेगा",
        piste: (i) => `${i}`,
        pasDeSon: "इस डिवाइस पर आवाज़ नहीं चल सकती, लेकिन धुन का नक्शा फिर भी दिखता है।",
      },
    },
    studio: {
      titre: "खुला स्टूडियो",
      accroche: "जो चाहो बनाओ: सभी स्वर, ड्रम, वाद्य, गति, वॉल्यूम और कॉर्ड यहाँ हैं।",
      notions: ["खुली रचना", "क्रम", "एक साथ"],
      page: {
        eyebrow: "खुला स्टूडियो · रचना",
        headline: "अपनी मर्ज़ी से रचो",
        intro: "यहाँ कोई मिशन नहीं है: ब्लॉक जैसे चाहो जोड़ो। कई “हरा झंडा” ब्लॉक एक साथ बजते हैं, और “एक साथ बजाओ” कॉर्ड बनाता है।",
        canvasLabel: "धुन का नक्शा: हर ट्रैक की एक लाइन, हर स्वर का एक रंग",
      },
      messages: { libreJoue: "बज गया! अपना संगीत बदलो और फिर बजाओ।" },
    },
    atelier: {
      titre: "Jim की वर्कशॉप",
      accroche: "Jim को मशीन ठीक करने में मदद करो: हर ढीला पेंच कसो और Buggster के बग से सावधान रहो।",
      notions: ["क्रम", "डीबगिंग", "फ़ंक्शन"],
      page: {
        eyebrow: "Jim की वर्कशॉप · कोडिंग मिशन",
        headline: "Jim को प्रोग्राम करो",
        intro: "हरे झंडे के नीचे ब्लॉक जोड़ो: Jim मशीन के साथ चलता है, ढीले पेंच कसता है और वर्कबेंच तक पहुँचता है। Buggster ने कुछ प्रोग्राम बिगाड़ दिए हैं: बग ढूँढो और उसे ठीक करो।",
        canvasLabel: "वर्कशॉप: Jim, ढीले पेंच, शॉर्ट सर्किट और वर्कबेंच",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", visser: "tightenScrew();" },
        arrivee: "atWorkbench()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", vis: "looseScrewHere()", court_circuit: "shortCircuitAhead()" },
      },
      messages: {
        running: "Jim तुम्हारा प्रोग्राम चला रहा है…",
        reset: "Jim फिर शुरुआत पर है।",
        win: "शाबाश, मशीन ठीक हो गई!",
        crash: "आउच! Jim दीवार या Buggster के शॉर्ट सर्किट से टकरा गया।",
        actionfail: "इस खाने में कोई ढीला पेंच नहीं है।",
        short: "Jim वर्कबेंच तक पहुँचने से पहले रुक गया। कुछ ब्लॉक कम हैं, या वे गलत क्रम में हैं।",
        targets: (left) => `Jim वर्कबेंच पर है, लेकिन अभी ${left} ${left > 1 ? "पेंच ढीले हैं" : "पेंच ढीला है"}।`,
      },
    },
    convoi: {
      titre: "काफ़िला",
      accroche: "दोस्तों को आश्रय तक पहुँचाओ: T-Fox किसी को पीछे नहीं छोड़ता, चाहे Lord Me First रास्ता रोके।",
      notions: ["लूप", "शर्तें", "चर"],
      page: {
        eyebrow: "काफ़िला · कोडिंग मिशन",
        headline: "T-Fox को प्रोग्राम करो",
        intro: "हरे झंडे के नीचे ब्लॉक जोड़ो: T-Fox चलता है, मुड़ता है और पीछे रह गए हर दोस्त की मदद करता है, फिर आश्रय तक पहुँचता है। कोई भी पीछे नहीं छूटना चाहिए!",
        canvasLabel: "नक्शा: T-Fox, मदद के इंतज़ार में दोस्त, Lord Me First की बैरिकेड और आश्रय",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", aider: "helpFriend();" },
        arrivee: "atShelter()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", ami: "friendHere()", barricade: "barricadeAhead()" },
      },
      messages: {
        running: "T-Fox तुम्हारा प्रोग्राम चला रहा है…",
        reset: "T-Fox फिर शुरुआत पर है।",
        win: "शाबाश, कोई पीछे नहीं छूटा!",
        crash: "आउच! T-Fox दीवार या Lord Me First की बैरिकेड से टकरा गया।",
        actionfail: "इस खाने में मदद के लिए कोई दोस्त नहीं है।",
        short: "T-Fox आश्रय तक पहुँचने से पहले रुक गया। कुछ ब्लॉक कम हैं, या वे गलत क्रम में हैं।",
        targets: (left) => `T-Fox आश्रय पहुँच गया, लेकिन ${left} ${left > 1 ? "दोस्त" : "दोस्त"} अभी पीछे ${left > 1 ? "हैं" : "है"}। किसी को पीछे मत छोड़ो!`,
      },
    },
    mira: {
      titre: "Mira की वर्कशॉप",
      accroche: "Mira के कछुए से चित्र बनाओ: कम से कम ब्लॉक से नमूने को खाना-दर-खाना रंगो।",
      notions: ["लूप", "फ़ंक्शन", "योजना"],
      page: {
        eyebrow: "Mira की वर्कशॉप · कोडिंग मिशन",
        headline: "Mira को प्रोग्राम करो",
        intro: "हरे झंडे के नीचे ब्लॉक जोड़ो: Mira चलती है और बिंदीदार नमूने के खाने रंगती है, फिर पेंसिल पर रुकती है। Atalanta बिना सोचे दौड़ती है: चलाने से पहले योजना बनाओ और कम ब्लॉक इस्तेमाल करो!",
        canvasLabel: "ड्रॉइंग बोर्ड: Mira, बिंदीदार नमूना, रंगे हुए खाने और पेंसिल",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", peindre: "paintSquare();" },
        arrivee: "atPencil()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", modele: "modelHere()", obstacle: "obstacleAhead()" },
      },
      messages: {
        running: "Mira तुम्हारा प्रोग्राम चला रही है…",
        reset: "Mira फिर शुरुआत पर है।",
        win: "शाबाश, चित्र पूरा हो गया!",
        crash: "आउच! Mira दीवार या रुकावट से टकरा गई।",
        actionfail: "यह खाना नमूने का हिस्सा नहीं है: यहाँ रंगने को कुछ नहीं है।",
        short: "Mira पेंसिल तक पहुँचने से पहले रुक गई। कुछ ब्लॉक कम हैं, या वे गलत क्रम में हैं।",
        targets: (left) => `Mira पेंसिल तक पहुँच गई, लेकिन नमूने ${left > 1 ? "के" : "का"} ${left} ${left > 1 ? "खाने अभी रंगे नहीं हैं" : "खाना अभी रंगा नहीं है"}।`,
      },
    },
    coffre: {
      titre: "अंकों की तिजोरी",
      accroche: "रास्ते में मिलने वाले अंक नोट करो और तिजोरी खोलो: जोड़ ठीक कोड के बराबर होना चाहिए।",
      notions: ["अंकगणित", "शर्तें", "तर्क"],
      page: {
        eyebrow: "अंकों की तिजोरी · कोडिंग मिशन",
        headline: "Matheo को प्रोग्राम करो",
        intro: "हरे झंडे के नीचे ब्लॉक जोड़ो: Matheo चलता है, अंक नोट करता है और तिजोरी तक पहुँचता है। तिजोरी तभी खुलती है जब नोट किए अंकों का जोड़ ठीक कोड के बराबर हो। 404-Evil Hacker की फ़ायरवॉल कुछ रास्ते रोकती हैं।",
        canvasLabel: "तिजोरी का गलियारा: Matheo, अंक, फ़ायरवॉल और जोड़ व कोड वाली तिजोरी",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", noter: "noteDigit();" },
        arrivee: "atVault()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", chiffre: "digitHere()", pair: "isEven()", impair: "isOdd()", grand: "isFiveOrMore()", assez: "totalReached()" },
      },
      messages: {
        running: "Matheo तुम्हारा प्रोग्राम चला रहा है…",
        reset: "Matheo फिर शुरुआत पर है।",
        win: "शाबाश, तिजोरी खुल गई!",
        crash: "आउच! Matheo दीवार या फ़ायरवॉल से टकरा गया।",
        actionfail: "यहाँ नोट करने को कुछ नहीं है: कोई अंक नहीं है, या तुम उसे पहले ही नोट कर चुके हो।",
        short: "तिजोरी बंद ही रही। Matheo को जोड़ ठीक कोड के बराबर रखकर वहाँ पहुँचना है।",
        targets: (left) => `तिजोरी बंद रही: अभी ${left} और बाकी ${left > 1 ? "हैं" : "है"}।`,
      },
    },
    detecteur: {
      titre: "डिटेक्टर",
      accroche: "फ़ीड स्क्रॉल करो और सिर्फ़ झूठे संदेशों को रिपोर्ट करो: कुछ करने से पहले संकेत जाँचो।",
      notions: ["तर्क", "शर्तें", "लूप"],
      page: {
        eyebrow: "डिटेक्टर · कोडिंग मिशन",
        headline: "Anna को प्रोग्राम करो",
        intro: "हरे झंडे के नीचे ब्लॉक जोड़ो: Anna संदेश स्क्रॉल करती है और झूठे संदेशों को रिपोर्ट करती है। “?” का मतलब बिना स्रोत, तीर का मतलब बहुत ज़्यादा शेयर किया गया। सावधान: सच्चे संदेश को रिपोर्ट करना गलती है!",
        canvasLabel: "फ़ीड: Anna, संकेतों वाले संदेश और फ़ीड का अंत",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", signaler: "flagMessage();" },
        arrivee: "atEndOfFeed()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", sans_source: "noSource()", tres_partage: "widelyShared()" },
      },
      messages: {
        running: "Anna तुम्हारा प्रोग्राम चला रही है…",
        reset: "Anna फिर शुरुआत पर है।",
        win: "शाबाश, सभी झूठे संदेश रिपोर्ट हो गए!",
        crash: "आउच! Anna दीवार या Mr. Brain Thief की स्क्रीन से टकरा गई।",
        actionfail: "इस संदेश को रिपोर्ट नहीं करना चाहिए: तुमने सच्चे संदेश को रिपोर्ट कर दिया!",
        short: "Anna फ़ीड के अंत तक पहुँचने से पहले रुक गई। कुछ ब्लॉक कम हैं, या वे गलत क्रम में हैं।",
        targets: (left) => `Anna अंत तक पहुँच गई, लेकिन ${left} ${left > 1 ? "झूठे संदेश बच निकले" : "झूठा संदेश बच निकला"}।`,
      },
    },
    cuisine: {
      titre: "Goki की रसोई",
      accroche: "ट्रे में सेहतमंद खाना भरो, जंक फ़ूड छोड़ दो और सब कुछ मेज़ तक ले जाओ।",
      notions: ["चर", "फ़ंक्शन", "शर्तें"],
      page: {
        eyebrow: "Goki की रसोई · कोडिंग मिशन",
        headline: "Goki को प्रोग्राम करो",
        intro: "हरे झंडे के नीचे ब्लॉक जोड़ो: Goki रसोई में चलता है, सेहतमंद खाना (हरे सेब) उठाता है, जंक फ़ूड छोड़ता है और सब कुछ मेज़ तक ले जाता है।",
        canvasLabel: "रसोई: Goki, सेहतमंद खाना, जंक फ़ूड और मेज़",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", prendre: "takeFood();" },
        arrivee: "atTable()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", sain: "healthyHere()", malbouffe: "junkHere()" },
      },
      messages: {
        running: "Goki तुम्हारा प्रोग्राम चला रहा है…",
        reset: "Goki फिर शुरुआत पर है।",
        win: "शाबाश, ट्रे संतुलित है!",
        crash: "आउच! Goki दीवार से टकरा गया।",
        actionfail: "यह सेहतमंद खाना नहीं है: Goki को इसे नहीं उठाना चाहिए!",
        short: "Goki मेज़ तक पहुँचने से पहले रुक गया। कुछ ब्लॉक कम हैं, या वे गलत क्रम में हैं।",
        targets: (left) => `मेज़ सज गई, लेकिन ट्रे में अभी ${left} ${left > 1 ? "सेहतमंद चीज़ें" : "सेहतमंद चीज़"} कम ${left > 1 ? "हैं" : "है"}।`,
      },
    },
    labyrinthe: {
      titre: "अंधा रोबोट",
      accroche: "John-Bot को नक्शा नहीं दिखता और Dex खेल बार-बार नए सिरे से शुरू कर देता है: ऐसा एक प्रोग्राम लिखो जो हर भूलभुलैया से बाहर निकल जाए।",
      notions: ["एल्गोरिदम", "शर्तें", "लूप"],
      page: {
        eyebrow: "अंधा रोबोट · कोडिंग मिशन",
        headline: "John-Bot को प्रोग्राम करो",
        intro: "हरे झंडे के नीचे ब्लॉक जोड़ो: John-Bot भूलभुलैया में लुढ़कते हुए निकास तक जाता है। पर हर कोशिश के बाद Dex दूसरी भूलभुलैयाओं के साथ खेल फिर शुरू कर देता है: तुम्हारा प्रोग्राम सब में चलना चाहिए, इसलिए रास्ता नहीं, नियम लिखो।",
        canvasLabel: "भूलभुलैया: John-Bot, दीवारें और निकास का द्वार",
      },
      code: {
        appels: { avancer: "roll();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();" },
        arrivee: "atExit()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()" },
      },
      messages: {
        running: "John-Bot तुम्हारे प्रोग्राम का पालन कर रहा है…",
        reset: "John-Bot फिर शुरुआत पर है।",
        win: "शाबाश, John-Bot हर भूलभुलैया से बाहर निकल गया!",
        crash: "आउच! John-Bot दीवार से टकरा गया।",
        actionfail: "—",
        short: "John-Bot निकास से पहले ही रुक गया। कुछ ब्लॉक कम हैं या गलत क्रम में हैं। हो सकता है Dex ने भूलभुलैया बदल दी हो!",
        targets: (left) => `John-Bot निकास पर पहुँच गया, पर ${left} बाकी ${left > 1 ? "हैं" : "है"}।`,
      },
    },
    usine: {
      titre: "छँटाई की पट्टी",
      accroche: "पुर्ज़े Jim की ओर लुढ़कते आते हैं: ऐसा नियम लिखो जो अच्छे पुर्ज़े रखे और बाकी हटा दे, चाहे Buggster कुछ भी घुसा दे।",
      notions: ["शर्तें", "तर्क", "चर"],
      page: {
        eyebrow: "छँटाई की पट्टी · कोडिंग मिशन",
        headline: "Jim को प्रोग्राम करो",
        intro: "तुम्हारा प्रोग्राम Jim तक पहुँचने वाले हर पुर्ज़े के लिए एक बार चलता है। पुर्ज़े को देखो (लाल? बड़ा? टूटा?) और तय करो: रखना है या हटाना है। गलत छँटाई पट्टी को रोक देती है!",
        canvasLabel: "पट्टी: पुर्ज़े, Jim, Buggster और दो डिब्बे",
      },
      code: {
        appels: { garder: "keepPiece();", rejeter: "rejectPiece();" },
        arrivee: "atEndOfBelt()",
        conditions: { rouge: "isRed()", grande: "isBig()", casse: "isBroken()" },
      },
      messages: {
        running: "पट्टी चल रही है…",
        reset: "पट्टी फिर शुरुआत पर है।",
        win: "शाबाश, हर पुर्ज़ा सही डिब्बे में है!",
        crash: "आउच! पट्टी पर कुछ गड़बड़ हो गई।",
        actionfail: "यह पुर्ज़ा पहले ही छँट चुका है: हर पुर्ज़े के लिए एक ही फ़ैसला।",
        short: "पट्टी अंत से पहले ही रुक गई।",
        erreur: "अरे! एक पुर्ज़ा गलत डिब्बे में चला गया और पट्टी रुक गई।",
        oubli: "एक पुर्ज़ा बिना छँटे निकल गया। हर पुर्ज़े को रखना या हटाना ज़रूरी है।",
        targets: (left) => `अभी ${left} ${left > 1 ? "पुर्ज़े बाकी हैं" : "पुर्ज़ा बाकी है"}।`,
      },
    },
    defense: {
      titre: "Farah का बचाव",
      accroche: "LaZYY के खिलाड़ी धीरे-धीरे पर पक्का गोल की ओर बढ़ते हैं: ऐसा नियम लिखो जिससे Farah हर बारी प्रतिक्रिया दे।",
      notions: ["घटनाएँ", "शर्तें", "प्राथमिकताएँ"],
      page: {
        eyebrow: "Farah का बचाव · कोडिंग मिशन",
        headline: "Farah को प्रोग्राम करो",
        intro: "तुम्हारा प्रोग्राम हर बारी में एक बार चलता है: पहले LaZYY के खिलाड़ी गोल की ओर एक कॉलम बढ़ते हैं, फिर Farah प्रतिक्रिया देती है। वह एक लेन ऊपर या नीचे जा सकती है और हर बारी में अपनी लेन के सबसे पास वाले खिलाड़ी पर एक बार शॉट मार सकती है। कोई खिलाड़ी गोल तक पहुँच गया तो हार जाओगे!",
        canvasLabel: "मैदान: लेनें, Farah, LaZYY के खिलाड़ी और गोल",
      },
      code: {
        appels: { monter: "moveUp();", descendre: "moveDown();", tirer: "shoot();", recharger: "reload();" },
        arrivee: "matchOver()",
        conditions: { ennemi_ici: "playerInLane()", ennemi_haut: "playerAbove()", ennemi_bas: "playerBelow()", balles_vides: "outOfBalls()" },
      },
      messages: {
        running: "मैच चल रहा है…",
        reset: "मैदान फिर शुरुआत पर है।",
        win: "शाबाश, किसी ने गोल नहीं किया!",
        crash: "आउच! Farah मैदान के किनारे से टकरा गई।",
        actionfail: "इस लेन में निशाना लगाने को कुछ नहीं है, या गेंद तैयार नहीं है: हर बारी में एक शॉट।",
        short: "मैच बहुत जल्दी रुक गया।",
        but: "गोल! LaZYY का एक खिलाड़ी गोल तक पहुँच गया।",
        sansballe: "गेंदें खत्म! शॉट से पहले दोबारा भरो।",
        targets: (left) => `${left} बाकी ${left > 1 ? "हैं" : "है"}।`,
      },
    },
    metier: {
      titre: "Maya का करघा",
      accroche: "धागा-दर-धागा एक कालीन बुनो: वह नियम खोजो जो Divi के नमूने को दोहराए।",
      notions: ["पैटर्न", "तर्क", "नियम"],
      page: {
        eyebrow: "Maya का करघा · कोडिंग मिशन",
        headline: "Maya को प्रोग्राम करो",
        intro: "तुम्हारा प्रोग्राम पंक्ति के हर धागे के लिए, हर पीढ़ी में चलता है: हर धागा ऊपर की पंक्ति को देखता है (खुद को और अपने दो पड़ोसियों को) और तय करता है कि अगली पंक्ति में वह रंगा होगा या नहीं। कोई क्रिया न हो तो धागा अपना रंग रखता है, और आखिरी क्रिया मान्य होती है। सुनहरे बिंदीदार नमूने को ठीक वैसा ही बुनो, वरना Divi की नकल जीत जाएगी!",
        canvasLabel: "करघा: बुनी हुई पंक्तियाँ, सुनहरा नमूना, Maya और Divi",
      },
      code: {
        appels: { colorer: "colorThread();", decolorer: "uncolorThread();" },
        arrivee: "tapestryDone()",
        conditions: { colore: "isColored()", colore_gauche: "leftIsColored()", colore_droite: "rightIsColored()" },
      },
      messages: {
        running: "Maya बुन रही है…",
        reset: "करघा फिर शुरुआत पर है।",
        win: "शाबाश, कालीन नमूने से मेल खाता है!",
        crash: "—",
        actionfail: "—",
        short: "कालीन नमूना नहीं है: गलत धागे लाल हैं, छूटे हुए धागे लाल घेरे में हैं।",
        targets: (left) => `${left} बाकी ${left > 1 ? "हैं" : "है"}।`,
      },
    },
    course: {
      titre: "Atalanta के साथ दौड़",
      accroche: "पकड़े गए बिना स्टेडियम पार करो: Atalanta तेज़ है, इसलिए सही समय ही सब कुछ है।",
      notions: ["समय", "शर्तें", "लूप"],
      page: {
        eyebrow: "Atalanta के साथ दौड़ · कोडिंग मिशन",
        headline: "Ronney को प्रोग्राम करो",
        intro: "Ronney स्टेडियम पार करके लक्ष्य तक जाता है। Atalanta एक गश्त पर चलती है (लाल संख्याएँ दिखाती हैं कि हर कदम पर वह कहाँ है: 0 मतलब अभी) और Ronney के हर बार चलने, मुड़ने या रुकने पर एक कदम चलती है। अगर दोनों एक ही खाने में पहुँचें, या खाने बदल लें, तो Ronney पकड़ा जाता है!",
        canvasLabel: "स्टेडियम: Ronney, Atalanta की क्रमांकित गश्त और लक्ष्य",
      },
      code: {
        appels: { avancer: "run();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attendre: "wait();" },
        arrivee: "atGoal()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", danger_devant: "dangerAhead()" },
      },
      messages: {
        running: "Ronney चल पड़ा है…",
        reset: "Ronney फिर शुरुआत पर है।",
        win: "शाबाश, Ronney लक्ष्य तक पहुँच गया!",
        crash: "आउच! Ronney दीवार से टकरा गया।",
        actionfail: "—",
        short: "Ronney लक्ष्य से पहले ही रुक गया। कुछ ब्लॉक कम हैं या गलत क्रम में हैं।",
        pris: "पकड़ा गया! Atalanta ने Ronney को पकड़ लिया: वे एक ही खाने में आ गए या खाने बदल लिए।",
        targets: (left) => `${left} बाकी ${left > 1 ? "हैं" : "है"}।`,
      },
    },
    semaine: {
      titre: "Goki का सप्ताह",
      accroche: "Goki के दिन तय करो: सही ऊर्जा के साथ खाना, सोना और कसरत, जबकि Dex उसे खेलने के लिए जगाए रखना चाहता है।",
      notions: ["चर", "शर्तें", "दिनचर्या"],
      page: {
        eyebrow: "Goki का सप्ताह · कोडिंग मिशन",
        headline: "Goki को प्रोग्राम करो",
        intro: "तुम्हारा प्रोग्राम Goki का सामान्य दिन है: वह दिन में एक बार चलता है, और चर एक दिन की बात अगले दिन तक याद रखते हैं। हर सुबह Goki की ऊर्जा घटती है। वह दिन में अधिकतम 3 काम कर सकता है: खाना (+2 ऊर्जा), सोना (+3) या कसरत (−4 ऊर्जा, +1 फिटनेस)। ऊर्जा खत्म हुए बिना फिटनेस का लक्ष्य पाओ!",
        canvasLabel: "Goki, उसकी ऊर्जा और फिटनेस के मापक, सप्ताह के दिन और दिन के तीन खाने",
      },
      code: {
        appels: { manger: "eat();", dormir: "sleep();", sport: "exercise();" },
        arrivee: "weekOver()",
        conditions: { energie_basse: "lowEnergy()", energie_haute: "highEnergy()", dernier_jour: "lastDay()" },
      },
      messages: {
        running: "सप्ताह शुरू हुआ…",
        reset: "सप्ताह फिर शुरुआत पर है।",
        win: "शाबाश, Goki का सप्ताह शानदार रहा!",
        crash: "आउच! कुछ गड़बड़ हो गई।",
        actionfail: "आज और समय नहीं: दिन में सिर्फ़ 3 काम।",
        short: "सप्ताह खत्म हुआ पर लक्ष्य नहीं मिला: Goki को और फिटनेस चाहिए, या उसकी ऊर्जा खत्म है।",
        epuise: "Goki थक चुका है: उसने बिना ऊर्जा के दिन शुरू किया, या 4 से कम ऊर्जा में कसरत करनी चाही।",
        courbature: "बदन दर्द! लगातार दो दिन कसरत बहुत ज़्यादा है।",
        targets: (left) => `${left} बाकी ${left > 1 ? "हैं" : "है"}।`,
      },
    },
    circuit: {
      titre: "सर्किट",
      accroche: "एक छोटा इलेक्ट्रॉनिक बोर्ड प्रोग्राम करो: एक LED, एक बज़र, एक बटन और एक रोशनी सेंसर, बिल्कुल Arduino की तरह।",
      notions: ["इलेक्ट्रॉनिक्स", "शर्तें", "loop() चक्र"],
      page: {
        eyebrow: "सर्किट · कोडिंग मिशन",
        headline: "बोर्ड को प्रोग्राम करो",
        intro: "तुम्हारा प्रोग्राम बोर्ड का loop() फ़ंक्शन है: वह हर चक्र में बार-बार चलता है। LED अपनी हालत एक चक्र से दूसरे चक्र तक याद रखती है (बुझाने तक जलती रहती है); बज़र सिर्फ़ उसी चक्र में बजता है जिसमें तुम उसे आदेश देते हो। हर चक्र में बटन दबा हो सकता है और सेंसर बताता है कि अंधेरा है या नहीं। सर्किट के नीचे की पट्टी रूपरेखा में दिखाती है कि बोर्ड को क्या करना है, और भरे रंग में कि वह क्या कर रहा है।",
        canvasLabel: "एक इलेक्ट्रॉनिक बोर्ड जिसमें LED, बज़र, बटन, रोशनी सेंसर और चक्रों की पट्टी है",
      },
      code: {
        appels: {"allumer_led": "ledJalao();", "eteindre_led": "ledBujhao();", "sonner": "bazarBajao();"},
        arrivee: "chakraKhatam()",
        conditions: {"bouton_appuye": "batanDabaHai()", "il_fait_nuit": "andheraHai()", "led_allumee": "ledJalRahiHai()"},
      },
      messages: {
        running: "बोर्ड चालू हो रहा है…",
        reset: "बोर्ड शुरुआत पर लौट आया।",
        win: "शाबाश, तुम्हारा सर्किट ठीक वही करता है जो चाहिए!",
        crash: "अरे! कुछ गड़बड़ हो गई।",
        short: "चक्र अभी खत्म नहीं हुए।",
        faux: "यह चक्र माँग से मेल नहीं खाता: पट्टी का लाल खाना देखो।",
        targets: (left) => `बाकी: ${left}.`,
      },
    },
    circuits: {
      titre: "सर्किट लैब",
      accroche: "एक असली सिमुलेटर: पुर्ज़े रखो, तार खींचो और करंट को बहते देखो। ध्यान रखना, LED जल सकती हैं!",
      notions: ["इलेक्ट्रॉनिक्स", "ओम का नियम", "सिमुलेशन"],
      page: {
        eyebrow: "सर्किट लैब · मिशन",
        headline: "सर्किट बनाओ",
        intro: "बटनों से पुर्ज़े जोड़ो, उन्हें खिसकाओ और घुमाओ, फिर उंगली या माउस को एक बिंदु से दूसरे तक घसीटकर उनके सिरों के बीच तार खींचो। सिमुलेशन सीधे चलता है: तार का रंग उसका वोल्टेज दिखाता है (नीला: 0 V, नारंगी: बैटरी का वोल्टेज) और सफ़ेद बिंदु करंट दिखाते हैं। किसी पुर्ज़े को छुओ ताकि उसे नापो, उसका मान बदलो या स्विच खोलो। रेज़िस्टर के बिना LED जल जाती है!",
        canvasLabel: "माप स्क्रीन: चुने हुए पुर्ज़े का वोल्टेज और करंट",
      },
      messages: {
        zone: "तुम्हारा सर्किट",
        moins: "छोटा मान",
        plus: "बड़ा मान",
        zoneLabel: "सर्किट बनाने का क्षेत्र",
        pivoter: "घुमाओ",
        supprimer: "हटाओ",
        fil: "तार",
        ouvrir: "खोलो",
        fermer: "बंद करो",
        composants: { pile: "बैटरी", resistance: "रेज़िस्टर", led: "LED", ampoule: "बल्ब", interrupteur: "स्विच", buzzer: "बज़र", condensateur: "कैपेसिटर" },
        ajouter: (n) => `जोड़ो: ${n}`,
        composantsNb: "पुर्ज़े",
        win: "शाबाश, तुम्हारा सर्किट ठीक वही करता है जो चाहिए!",
        winTexte: (n, best, parfait) => parfait ? `${n} ${n > 1 ? "पुर्ज़ों" : "पुर्ज़े"} से हो गया, यही कम से कम है!` : `${n} पुर्ज़ों से हो गया। यह ${best} से भी हो सकता है: क्या तुम तरीका ढूँढ सकते हो?`,
        libre: "खुली कार्यशाला: जो चाहो आज़माओ!",
        pret: "पुर्ज़े जोड़ो, फिर उन्हें तारों से जोड़ो।",
        reset: "सर्किट शुरुआत पर लौट आया।",
        tientBon: "चल रहा है! थोड़ी देर ऐसे ही रखो…",
        causes: {
        surcharge: "शॉर्ट सर्किट! बैटरी पर ज़्यादा भार है: करंट को कोई पुर्ज़ा नहीं मिलता।",
        grille: "एक पुर्ज़ा जल गया: बहुत ज़्यादा करंट। रेज़िस्टर जोड़ो या उसका मान बदलो, फिर दोबारा शुरू करो।",
        exige: "निर्देश में माँगा गया एक पुर्ज़ा कम है।",
        allume: "अभी ठीक नहीं: देखो क्या जल रहा है और क्या बुझा है।",
        fond: "बल्ब बहुत कम चमक रहे हैं: वे करंट बाँट लेते हैं।",
        courant: "करंट सही सीमा में नहीं है: रेज़िस्टर का मान बदलो।",
        sonne: "बज़र नहीं बज रहा: उसे करंट चाहिए।",
        },
        leds: ["लाल", "पीली", "हरी", "नीली"],
        mesure: "किसी पुर्ज़े को छुओ ताकि उसका वोल्टेज और करंट नाप सको।",
        tension: "वोल्टेज",
        courant: "करंट",
        puissance: "शक्ति",
        vueReelle: "असली रूप",
        vueSchema: "चित्र रूप",
      },
    },
    jumeaux: {
      titre: "जुड़वाँ",
      accroche: "Ronney और Farah एक के बाद एक वही प्रोग्राम चलाते हैं: दरवाज़े खोलने के लिए उन्हें मिलकर काम कराओ।",
      notions: ["सहयोग", "शर्तें", "प्रतीक्षा"],
      page: {
        eyebrow: "जुड़वाँ · कोडिंग मिशन",
        headline: "जुड़वाँ को प्रोग्राम करो",
        intro: "Ronney और Farah एक ही प्रोग्राम का पालन करते हैं: हर बारी में पहले Ronney उसे पूरा चलाता है, फिर Farah। दोनों को एक सुनहरे घेरे तक पहुँचना है। जब तक कोई प्लेट पर खड़ा रहे, वह प्लेट अपने रंग का दरवाज़ा खोले रखती है, इसलिए उन्हें साथ काम करना होगा! अगर पूरी बारी में कोई न हिले तो वे अटक जाते हैं।",
        canvasLabel: "नक्शा: Ronney, Farah, प्लेटें, दरवाज़े और दो लक्ष्य",
      },
      code: {
        appels: { avancer: "run();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attendre: "wait();" },
        arrivee: "bothAtGoal()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", moi_ronney: "iAmRonney()", moi_farah: "iAmFarah()", plaque_ici: "onPlate()", ami_au_but: "friendAtGoal()", ami_sur_plaque: "friendOnPlate()" },
      },
      messages: {
        running: "जुड़वाँ चल पड़े हैं…",
        reset: "जुड़वाँ फिर शुरुआत पर हैं।",
        win: "शाबाश, दोनों अपने लक्ष्य तक पहुँच गए!",
        crash: "आउच! एक नायक दीवार या बंद दरवाज़े से टकरा गया।",
        actionfail: "—",
        short: "जुड़वाँ अपने लक्ष्य से पहले ही रुक गए। कुछ ब्लॉक कम हैं या गलत क्रम में हैं।",
        bloque: "अटक गए! पूरी बारी में कोई नहीं हिला: कोई हमेशा दूसरे का इंतज़ार कर रहा है।",
        targets: (left) => `${left} बाकी ${left > 1 ? "हैं" : "है"}।`,
      },
    },
    chanteur: {
      titre: "गाने वाला रोबोट",
      accroche: "मंच पार करो और ध्वनि ब्लॉक से ठीक वही धुन बजाओ: Divi आवाज़ों की नकल करती है, और एक गलत सुर से वह जीत जाती है।",
      notions: ["ध्वनि", "लूप", "शर्तें"],
      page: {
        eyebrow: "गाने वाला रोबोट · कोडिंग मिशन",
        headline: "John-Bot को प्रोग्राम करो",
        intro: "John-Bot मंच पार करके Divi तक जाता है। रास्ते में उसे ऊपर दिखाई गई धुन (“नमूना सुनो” दबाओ) ध्वनि ब्लॉक से बजानी है। सही आवाज़ें सही क्रम में, वरना Divi की नकल जीत जाएगी!",
        canvasLabel: "मंच: John-Bot, सुनहरे खाने, Divi और बजाने वाली धुन",
      },
      code: {
        appels: { avancer: "roll();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();" },
        arrivee: "atStage()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", doree: "goldenSquare()", obstacle: "obstacleAhead()" },
      },
      messages: {
        running: "John-Bot मंच पर है…",
        reset: "John-Bot फिर शुरुआत पर है।",
        win: "शाबाश, धुन बिल्कुल सही है!",
        crash: "आउच! John-Bot दीवार से टकरा गया।",
        actionfail: "—",
        short: "John-Bot मंच से पहले ही रुक गया। कुछ ब्लॉक कम हैं या गलत क्रम में हैं।",
        faussenote: "गलत धुन! John-Bot मंच पर पहुँचा, पर Divi ने गलत या छूटी हुई आवाज़ सुनी।",
        targets: (left) => `${left} बाकी ${left > 1 ? "हैं" : "है"}।`,
      },
    },
    monnaie: {
      titre: "Lina की दुकान",
      accroche: "सिक्कों और नोटों से ठीक-ठीक दाम चुकाओ, रुपये या किसी दूसरी मुद्रा में, और पैसे के छोटे हिस्से समझो।",
      notions: ["पैसा", "अंकगणित", "शर्तें"],
      page: {
        eyebrow: "Lina की दुकान · कोडिंग मिशन",
        headline: "Lina को प्रोग्राम करो",
        intro: "हरे झंडे के नीचे ब्लॉक जोड़ो: Lina बाज़ार की गली में सिक्के उठाती है और उसे ठीक उतने ही पैसे लेकर काउंटर तक पहुँचना है जितना दाम है। हर मुद्रा छोटे सिक्कों में बँटी होती है: 1 रुपया = 100 पैसे, 1 यूरो = 100 सेंट, 1 डॉलर = 100 सेंट, और 1 बिटकॉइन = 10 करोड़ सातोशी। चित्र के ऊपर अपनी मुद्रा चुनो।",
        canvasLabel: "बाज़ार की गली: Lina, सिक्के और नोट, और काउंटर जिस पर चुकाई गई रकम और दाम दिखते हैं",
      },
      messages: {
        running: "Lina तुम्हारा प्रोग्राम चला रही है…",
        reset: "Lina फिर शुरुआत पर है।",
        win: "शाबाश, हिसाब बिल्कुल बराबर है!",
        crash: "आउच! Lina दीवार से टकरा गई।",
        actionfail: "इस खाने पर उठाने के लिए कोई सिक्का नहीं है।",
        short: "Lina काउंटर से पहले रुक गई। कुछ ब्लॉक कम हैं या गलत क्रम में हैं।",
        targets: (left) => `${left} बाकी ${left > 1 ? "हैं" : "है"}।`,
        trop: "बहुत ज़्यादा पैसे! दुकानदार ठीक-ठीक दाम चाहता है: Lina ने एक सिक्का ज़्यादा ले लिया।",
        pasassez: "पैसे कम हैं: दाम चुकाने के लिए और सिक्के चाहिए।",
        unite: "यहाँ सिर्फ़ छोटे सिक्कों से भुगतान होता है, जिनकी कीमत एक इकाई से कम हो (1 ₹, 1 € … से कम)।",
      },
      etiquettes: { prix: "दाम:", monnaie: "मुद्रा" },
      devises: {
        EUR: { nom: "यूरो (€)", court: "सेंट" },
        USD: { nom: "डॉलर ($)", court: "¢" },
        GBP: { nom: "पाउंड स्टर्लिंग (£)", court: "p" },
        INR: { nom: "रुपया (₹)", court: "पैसे" },
        RUB: { nom: "रूबल (₽)", court: "kop." },
        AED: { nom: "दिरहम (AED)", court: "फ़िल्स" },
        BTC: { nom: "बिटकॉइन (₿)", court: "sat" },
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
      titre: "चुंबक वाला रोबोट",
      accroche: "Ferro लोहे और स्टील को खींचता है, पर एल्युमिनियम और लकड़ी को नहीं। और ध्रुवों से सावधान: उत्तर और दक्षिण एक-दूसरे को खींचते हैं, एक जैसे ध्रुव एक-दूसरे को धकेलते हैं।",
      notions: ["चुंबक", "शर्तें", "तर्क"],
      page: {
        eyebrow: "चुंबक वाला रोबोट · कोडिंग मिशन",
        headline: "Ferro को प्रोग्राम करो",
        intro: "हरे झंडे के नीचे ब्लॉक जोड़ो: Ferro अपने चुंबक से लोहे या स्टील की चीज़ें (कीलें, पेपर क्लिप) उठाता है, फिर अपने स्टेशन तक जाता है। चुंबक एल्युमिनियम, लकड़ी और प्लास्टिक को नहीं खींचता। हर चुंबक के दो ध्रुव होते हैं, उत्तर (लाल) और दक्षिण (नीला): एक जैसे ध्रुव एक-दूसरे को धकेलते हैं, उल्टे ध्रुव एक-दूसरे को खींचकर चिपक जाते हैं।",
        canvasLabel: "Ferro का रास्ता: चीज़ें, अपने ध्रुव के साथ रखे चुंबक, और चार्जिंग स्टेशन",
      },
      messages: {
        running: "Ferro तुम्हारा प्रोग्राम चला रहा है…",
        reset: "Ferro फिर शुरुआत पर है।",
        win: "शाबाश, Ferro ने सब छाँट लिया और स्टेशन तक पहुँच गया!",
        crash: "आउच! Ferro दीवार से टकरा गया।",
        actionfail: "चुंबक यहाँ कुछ नहीं खींचता: वह सिर्फ़ लोहा और स्टील खींचता है, एल्युमिनियम, लकड़ी या प्लास्टिक नहीं।",
        short: "Ferro स्टेशन से पहले रुक गया। कुछ ब्लॉक कम हैं या गलत क्रम में हैं।",
        targets: (left) => `Ferro स्टेशन पर है, लेकिन अभी लोहे की ${left} ${left > 1 ? "चीज़ें बाकी हैं" : "चीज़ बाकी है"}।`,
        colle: "खट! दोनों चुंबक चिपक गए: उल्टे ध्रुव एक-दूसरे को खींचते हैं। आगे बढ़ने से पहले अपना चुंबक पलटो।",
      },
      poles: { N: "उ", S: "द" },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attirer: "attract();", retourner: "flipMagnet();" },
        arrivee: "atStation()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", metal: "ironHere()", aimant: "magnetAhead()", oppose: "oppositePoleAhead()" },
      },
    },
    squelettes: {
      titre: "कंकालों का संग्रहालय",
      accroche: "इंसान, मछली, बंदर, कछुए और केकड़े का कंकाल फिर से बनाओ: हर एक की अपनी खासियत है।",
      notions: ["शरीर", "क्रम", "लूप"],
      page: {
        eyebrow: "कंकालों का संग्रहालय · कोडिंग मिशन",
        headline: "कंकाल जोड़ो",
        intro: "सिर से पूँछ तक, क्रम से हड्डियाँ लगाओ: खाली जगहें बिंदीदार हैं। कशेरुकाएँ रीढ़ की हड्डी बनाती हैं। मछली के पंख और काँटे होते हैं, बंदर की पूँछ कशेरुकाओं से बनी है, कछुए की पसलियाँ उसके कवच से जुड़ी हैं… और केकड़े में कोई हड्डी नहीं होती: उसका कंकाल बाहर होता है!",
        canvasLabel: "संग्रहालय का शोकेस: हड्डी-दर-हड्डी बनने वाला कंकाल",
      },
      messages: {
        running: "हड्डियाँ अपनी जगह लग रही हैं…",
        reset: "शोकेस फिर खाली है।",
        win: "शाबाश, कंकाल पूरा हो गया!",
        crash: "—",
        actionfail: "—",
        short: "कंकाल अधूरा है: कुछ हड्डियाँ कम हैं।",
        targets: (left) => `अभी ${left} ${left > 1 ? "हड्डियाँ कम हैं" : "हड्डी कम है"}।`,
        mauvais: "इस जगह यह सही हड्डी नहीं है। बिंदीदार जगह और लाल हड्डी देखो।",
        entrop: "एक हड्डी ज़्यादा: इस जानवर के यहाँ और कोई हड्डी नहीं है।",
        exo: "केकड़े के अंदर कोई हड्डी नहीं है! उसका कंकाल बाहर है: उसका सख़्त कवच (बाहरी कंकाल)।",
      },
      animaux: { humain: "इंसान", poisson: "मछली", singe: "बंदर", chimpanze: "चिंपैंज़ी", tortue: "कछुआ", crabe: "केकड़ा" },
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
      titre: "Oka का क़बीला",
      accroche: "Oka के साथ पाषाण युग में रहो: चकमक पत्थर इकट्ठा करो, आग जलाओ, गुफा रंगो और सर्दी की तैयारी करो।",
      notions: ["प्रागैतिहासिक काल", "क्रम", "चर"],
      page: {
        eyebrow: "Oka का क़बीला · कोडिंग मिशन",
        headline: "Oka को प्रोग्राम करो",
        intro: "बहुत पहले, पाषाण युग में, न धातु थी न दुकानें। हरे झंडे के नीचे ब्लॉक जोड़ो: Oka चकमक पत्थर और लकड़ी इकट्ठा करता है, चकमक पत्थर को दूसरे पत्थर पर मारकर आग जलाता है (चिंगारियाँ लकड़ी जला देती हैं), गुफा की दीवारों पर जानवर बनाता है, ज़हरीले मशरूम छुए बिना बेर तोड़ता है, फिर गुफा में लौट आता है।",
        canvasLabel: "Oka की ज़मीन: चकमक पत्थर, लकड़ी, बेर, मशरूम, चूल्हे, दीवारें और गुफा",
      },
      messages: {
        running: "Oka तुम्हारा प्रोग्राम चला रहा है…",
        reset: "Oka फिर शुरुआत पर है।",
        win: "शाबाश, क़बीले को Oka पर गर्व है!",
        crash: "आउच! Oka चट्टान से टकरा गया।",
        actionfail: "यहाँ करने को कुछ नहीं है। आग जलाने के लिए चूल्हे पर चकमक पत्थर और लकड़ी के साथ होना चाहिए।",
        short: "Oka गुफा से पहले रुक गया। कुछ ब्लॉक कम हैं या गलत क्रम में हैं।",
        targets: (left) => `Oka गुफा पर है, लेकिन रास्ते में अभी ${left} ${left > 1 ? "काम बाकी हैं" : "काम बाकी है"}।`,
        poison: "रुको! यह मशरूम ज़हरीला है: इसे नहीं उठाते। सिर्फ़ बेर तोड़ो।",
        lourd: "बहुत भारी! Oka लकड़ी के सिर्फ़ 3 टुकड़े उठा सकता है: उन्हें गिनो।",
        froid: "सर्दी के लिए लकड़ी कम है: गुफा में 3 टुकड़े लाने हैं।",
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
      titre: "Tilo का तहख़ाना",
      accroche: "Tilo लोमड़ी के साथ एक पुराना तहख़ाना खोजो: संदूक खोलो, चाबियाँ ढूँढो, राक्षसों को भगाओ और लीवर खींचो।",
      notions: ["रोमांच", "शर्तें", "फ़ंक्शन"],
      page: {
        eyebrow: "Tilo का तहख़ाना · कोड मिशन",
        headline: "Tilo को प्रोग्राम करो",
        intro: "Tilo, एक नन्ही खोजी लोमड़ी, एक पुराने तहख़ाने में घूम रहा है। हरे झंडे के नीचे ब्लॉक जोड़ो: Tilo संदूक खोलता है (हर संदूक में एक चाबी छिपी है), उन चाबियों से दरवाज़े खोलता है, लकड़ी की तलवार से काई के राक्षसों को भगाता है, जालियाँ उठाने वाले लीवर खींचता है, और फिर द्वार से बाहर निकलता है।",
        canvasLabel: "तहख़ाना: Tilo, संदूक, दरवाज़े, राक्षस, लीवर, जालियाँ और द्वार",
      },
      messages: {
        running: "Tilo तुम्हारा प्रोग्राम चला रहा है…",
        reset: "Tilo शुरुआत पर लौट आया।",
        win: "शाबाश, Tilo तहख़ाने से बाहर निकल आया!",
        crash: "अरे! Tilo दीवार, बंद दरवाज़े या जाली से टकरा गया।",
        actionfail: "यहाँ करने को कुछ नहीं है: देखो Tilo के खाने पर या ठीक उसके सामने क्या है।",
        short: "Tilo द्वार से पहले रुक गया। कुछ ब्लॉक कम हैं, या वे सही क्रम में नहीं हैं।",
        targets: (left) => `Tilo द्वार पर है, पर अभी ${left} संदूक बंद ${left > 1 ? "हैं" : "है"}।`,
        monstre: "अरे! Tilo एक राक्षस पर चढ़ गया। पहले उसे तलवार से छुओ।",
        sanscle: "यह दरवाज़ा बंद है और Tilo के पास चाबी नहीं है: पहले कोई संदूक खोलो।",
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
        titre: "पहले क़दम",
        consigne: "केकड़ा अपने घर, समुद्री एनीमोन तक जाना चाहता है। “आगे बढ़ो” ब्लॉक को पीले ब्लॉक के नीचे जितनी बार ज़रूरी हो खींचकर लाओ, फिर चलाओ पर क्लिक करो।",
      },
      "02-le-virage": {
        titre: "मोड़",
        consigne: "रास्ता मुड़ता है! केकड़ा अपनी जगह पर ही मुड़ता है। ध्यान रहे: उसका बायाँ और दायाँ इस पर निर्भर करता है कि उसका मुँह किस तरफ़ है।",
      },
      "03-zigzag": {
        titre: "टेढ़ा-मेढ़ा",
        consigne: "सीढ़ी जैसा रास्ता। नीचे तक पहुँचने के लिए तुम्हें कितने ब्लॉक चाहिए?",
      },
      "04-repeter": {
        titre: "दोहराओ",
        consigne: "यह रास्ता बहुत लंबा है और तुम्हें सिर्फ़ 3 ब्लॉक मिलते हैं। नारंगी “दोहराओ” ब्लॉक अपने अंदर रखे ब्लॉक को कई बार चलाता है।",
      },
      "05-l-escalier": {
        titre: "सीढ़ी",
        consigne: "क्या तुमने टेढ़ा-मेढ़ा लेवल में कोई पैटर्न देखा? उसे “दोहराओ” के अंदर रखो: इस बड़ी सीढ़ी के लिए 7 ब्लॉक काफ़ी हैं।",
      },
      "06-les-coquillages": {
        titre: "सीपियाँ",
        consigne: "एनीमोन में जाने से पहले हर सीपी उठाओ। देखो क्या दोहराया जा रहा है!",
      },
      "07-le-tourbillon": {
        titre: "भँवर",
        consigne: "केकड़े को ख़ुद फ़ैसला करना है। “घर पहुँचने तक दोहराओ” तब तक चलता रहता है जब तक वह पहुँच न जाए, और “अगर … वरना” से वह चुन सकता है: आगे रास्ता हो तो आगे बढ़ो, वरना मुड़ो।",
      },
      "08-le-labyrinthe": {
        titre: "भूलभुलैया",
        consigne: "इस बार रास्ता दोनों तरफ़ मुड़ता है। केकड़ा चुनने से पहले आगे देखता है, फिर बाईं ओर। सुझाव: तुम एक “अगर” को दूसरे “अगर” के अंदर रख सकते हो।",
      },
      "09-la-chasse-aux-tresors": {
        titre: "ख़ज़ाने की खोज",
        consigne: "भँवर वापस आ गया है, छिपी हुई सीपियों के साथ। हर खाने पर केकड़े को देखना होगा कि उसके पंजों के नीचे सीपी है या नहीं।",
      },
      "10-le-programme-deraille": {
        titre: "पटरी से उतरा प्रोग्राम",
        consigne: "केकड़े का प्रोग्राम पहले से रखा है, लेकिन रास्ते में फेल हो जाता है: वह ऐसी जगह सीपी उठाने की कोशिश करता है जहाँ कोई सीपी नहीं है। उसे चलाओ, लूप में छूटा हुआ कदम ढूँढो और ठीक करो।",
      },
      "11-le-compteur": {
        titre: "गिनती",
        consigne: "रास्ते के दोनों हिस्से बराबर लंबे हैं। एक चर n बनाओ, उसे एक बार वह लंबाई दो, फिर दोनों “दोहराओ” ब्लॉकों में n का उपयोग करो।",
      },
      "12-le-sac-a-coquillages": {
        titre: "सीपियों का थैला",
        consigne: "एक चर में सीपियाँ गिनो: 0 से शुरू करो, हर उठाई सीपी पर 1 जोड़ो और जब तक थैले में 3 से कम हों आगे बढ़ते रहो। एनीमोन आख़िरी सीपी के ठीक बाद है।",
      },
      "13-le-geste-oublie": {
        titre: "भूली हुई चाल",
        consigne: "प्रोग्राम “pick_step” फ़ंक्शन को तीन बार बुलाता है, लेकिन केकड़ा सारी सीपियों के बिना पहुँचता है। फ़ंक्शन खोलो, देखो क्या छूटा है और ठीक करो।",
      },
    },
    labo: {
      "01-tant-que": {
        titre: "दोहराएँ जब तक",
        consigne: "“दोहराएँ जब तक” ब्लॉक खींचो, उसमें “लक्ष्य पर” जाँच लगाओ और अंदर “आगे बढ़ो” रखो। केकड़ा घर पहुँचने तक चलता है।",
      },
      "02-si-sinon": {
        titre: "यदि, अन्य",
        consigne: "रास्ता घुमावदार है। “दोहराएँ जब तक” लूप में “लक्ष्य पर” लगाओ, और अंदर: “यदि आगे रास्ता है तो आगे बढ़ो, अन्य दाएँ मुड़ो”।",
      },
      "03-repeter-n": {
        titre: "n बार दोहराओ",
        consigne: "आधिकारिक “बार दोहराएँ” ब्लॉक लो: समुद्री एनीमोन तक खाने गिनो और संख्या लिखो।",
      },
      "04-sinon-si": {
        titre: "यदि अन्य",
        consigne: "हर मोड़ पर रास्ता बँटता है। “यदि … यदि अन्य … अन्य” लगाओ: रास्ता खुला हो तो आगे, नहीं तो हो सके तो बाएँ, नहीं तो दाएँ।",
      },
      "05-non": {
        titre: "नहीं",
        consigne: "तब तक दोहराओ जब तक केकड़ा लक्ष्य पर नहीं है: “दोहराएँ जब कि” में “नहीं” लगाओ और “नहीं” में “लक्ष्य पर” जाँच।",
      },
      "06-et": {
        titre: "और",
        consigne: "सीपियाँ सिर्फ़ चौराहों पर उठाओ, जहाँ बायाँ और दायाँ दोनों खुले हैं। दोनों जाँचों को “और” से जोड़ो।",
      },
      "07-ou": {
        titre: "या",
        consigne: "सीपियाँ वहाँ छिपी हैं जहाँ बगल में खोह है, बाएँ या दाएँ। दोनों जाँचों को “या” से जोड़ो।",
      },
      "08-calcul": {
        titre: "एक गणना",
        consigne: "एनीमोन 6 खाने दूर है। “बार दोहराएँ” में एक गणना (जैसे 2 × 3) लगाओ।",
      },
      "09-variable": {
        titre: "एक चर",
        consigne: "एक चर n बनाओ और उसे 6 दो, फिर “आगे बढ़ो” को n बार दोहराओ: उसका मान लेने के लिए “n” ब्लॉक लो।",
      },
      "10-changer": {
        titre: "चर बदलो",
        consigne: "नया चर 0 से शुरू होता है। “n को … से बदलें” से उसे 6 करो, फिर “आगे बढ़ो” को n बार दोहराओ।",
      },
      "11-comparer": {
        titre: "तुलना",
        consigne: "n को 0 से शुरू करो और जब तक n < 5 है दोहराओ: हर बार आगे बढ़ो और n में 1 जोड़ो।",
      },
      "12-procedure": {
        titre: "एक प्रक्रिया",
        consigne: "रास्ता एक सीढ़ी है जो वही चार चालों से बनी है। इन चालों की एक प्रक्रिया बनाओ और उसे तीन बार बुलाओ।",
      },
      "13-parametre": {
        titre: "एक पैरामीटर",
        consigne: "पैरामीटर n वाली एक प्रक्रिया बनाओ जो n खाने आगे बढ़े (n जोड़ने के लिए ⚙ बटन दबाओ)। उसे 3 से बुलाओ, दाएँ मुड़ो, फिर 2 से बुलाओ।",
      },
      "14-liste": {
        titre: "एक सूची",
        consigne: "सूची [3, 2] को एक चर में रखो। उसके पहले तत्व जितने खाने आगे बढ़ो, दाएँ मुड़ो, फिर दूसरे तत्व जितने।",
      },
      "15-longueur": {
        titre: "सूची की लंबाई",
        consigne: "एक चर में 3 तत्वों की सूची रखो, फिर “आगे बढ़ो” को सूची की लंबाई जितनी बार दोहराओ।",
      },
    },
    dragon: {
      "01-premier-envol": {
        titre: "पहली उड़ान",
        consigne: "नन्हा ड्रैगन उड़कर अपने घोंसले में जा रहा है। “उड़ो” ब्लॉक को पीले ब्लॉक के नीचे जितनी बार ज़रूरी हो खींचकर लाओ, फिर चलाओ पर क्लिक करो।",
      },
      "02-premiere-lanterne": {
        titre: "पहली लालटेन",
        consigne: "एक लालटेन जलने का इंतज़ार कर रही है। ड्रैगन सीधा आगे आग उगलता है: आग उगलने से पहले उसे लालटेन की तरफ़ घुमाओ।",
      },
      "03-l-allee-des-lanternes": {
        titre: "लालटेनों की गली",
        consigne: "तीन लालटेनें, और हमेशा एक जैसी चालें। पैटर्न ढूँढो और उसे “दोहराओ” के अंदर रखो।",
      },
      "04-le-tour-de-la-montagne": {
        titre: "पहाड़ के चारों ओर",
        consigne: "ड्रैगन पहाड़ के चारों ओर उड़ता है, बिना यह जाने कि कितने खाने उड़ना है। “घोंसले तक दोहराओ” और “अगर … वरना” से वह ख़ुद फ़ैसला कर सकता है।",
      },
      "05-lanternes-cachees": {
        titre: "छिपी हुई लालटेनें",
        consigne: "कुछ लालटेनें रास्ते के बाईं ओर छिपी हैं, लेकिन हर जगह नहीं। हर खाने पर ड्रैगन बाईं ओर देखता है और लालटेन दिखे तभी आग उगलता है।",
      },
      "06-la-grande-tournee": {
        titre: "बड़ा चक्कर",
        consigne: "फिर से पहाड़ के चारों ओर, हर कोने पर एक लालटेन के साथ। मुड़ने से पहले ड्रैगन को अपने सामने मिली हर लालटेन जलानी है।",
      },
      "07-la-torche-capricieuse": {
        titre: "सनकी मशाल",
        consigne: "ड्रैगन हर खाने पर आग उगलता है, वहाँ भी जहाँ कोई लालटेन नहीं है! प्रोग्राम चलाओ, फिर उसे ऐसे ठीक करो कि ड्रैगन तभी आग उगले जब लालटेन हो।",
      },
      "08-la-recette-du-dragon": {
        titre: "ड्रैगन की विधि",
        consigne: "रास्ते के ऊपर तीन लालटेनें टंगी हैं। लालटेन जलाने की चार चालों (उड़ो, बाएँ मुड़ो, आग उगलो, दाएँ मुड़ो) का एक फ़ंक्शन लिखो और उसे तीन बार बुलाओ।",
      },
    },
    football: {
      "01-coup-d-envoi": {
        titre: "किक-ऑफ़",
        consigne: "खिलाड़ी चलकर गोल में नहीं जा सकता: जब गोल ठीक सामने हो तब उसे शॉट मारना है। कोने तक ड्रिबल करो, गोल की तरफ़ मुड़ो, फिर शॉट मारो!",
      },
      "02-le-contournement": {
        titre: "मोड़ पर मोड़",
        consigne: "रास्ता दो बार मुड़ता है: पहले दाएँ, फिर बाएँ मुड़ो, उसके बाद गोल पर शॉट मारो। ध्यान रखो: बायाँ और दायाँ इस पर निर्भर है कि खिलाड़ी किस ओर देख रहा है।",
      },
      "03-la-course": {
        titre: "लंबी दौड़",
        consigne: "किनारे की रेखा के साथ लंबी दौड़! एक ही ब्लॉक को बार-बार जोड़ने की जगह “दोहराओ” का इस्तेमाल करो, फिर मुड़ो और शॉट मारो।",
      },
      "04-le-une-deux": {
        titre: "वन-टू पास",
        consigne: "एक साथी गेंद का इंतज़ार कर रहा है। पास सीधी लाइन में जाता है, जितनी दूर ज़रूरी हो: उसे पास दो, फिर जाकर गोल करो।",
      },
      "05-le-slalom": {
        titre: "स्लैलम",
        consigne: "हर तरफ़ डिफ़ेंडर! रास्ता दोहराता है: पैटर्न ढूँढो और उसे “दोहराओ” के अंदर रखो। ज़्यादा से ज़्यादा 6 ब्लॉक।",
      },
      "06-l-echauffement": {
        titre: "वॉर्म-अप",
        consigne: "सीढ़ी के तीन लंबे क़दम। एक “दोहराओ” के साथ भी यह बहुत लंबा है: एक “दोहराओ” को दूसरे “दोहराओ” के अंदर रखो। ज़्यादा से ज़्यादा 7 ब्लॉक।",
      },
      "07-voir-le-but": {
        titre: "नज़र गोल पर",
        consigne: "खिलाड़ी को रास्ता नहीं पता। हर क़दम पर वह देखता है: अगर गोल दिखे, तो शॉट मारता है; वरना आगे बढ़ता है, या रास्ता बंद हो तो मुड़ता है।",
      },
      "08-la-passe-decisive": {
        titre: "निर्णायक पास",
        consigne: "साथी खिलाड़ी मैदान के ऊपर इंतज़ार कर रहे हैं, लेकिन हर जगह नहीं! हर खाने पर ऊपर देखो: पास तभी दो जब वहाँ कोई साथी हो। फिर आगे बढ़ो और शॉट मारो।",
      },
      "09-la-grande-finale": {
        titre: "बड़ा फ़ाइनल",
        consigne: "दो साथी और गोल, बिना यह जाने कि वे कहाँ हैं। हर क़दम से पहले: साथी दिखे तो पास दो, गोल दिखे तो शॉट मारो, वरना आगे बढ़ो या मुड़ो।",
      },
      "10-le-tir-manque": {
        titre: "चूका हुआ शॉट",
        consigne: "खिलाड़ी ज़िगज़ैग में ड्रिबल करता है, लेकिन बहुत जल्दी शॉट मार देता है और गेंद सीधी डिफेंडर की ओर जाती है। प्रोग्राम चलाओ, लूप में गलती ढूँढो और उसे ठीक करो।",
      },
      "11-le-compteur-de-passes": {
        titre: "पास गिनने वाला",
        consigne: "तीन साथी खिलाड़ी को घेरे हुए हैं। एक चर में पास गिनो: जब तक वह 3 से कम है दोहराओ (पास दो, दाएँ मुड़ो, 1 जोड़ो), फिर गोल पर शॉट मारो।",
      },
    },
    espace: {
      "01-decollage": {
        titre: "उड़ान की शुरुआत",
        consigne: "छोटा यान अपने डॉक पर इंतज़ार कर रहे रोबोट तक पहुँचना चाहता है। “उड़ो” ब्लॉक को पीले ब्लॉक के नीचे जितनी बार ज़रूरी हो खींचकर रखो, फिर चलाओ पर क्लिक करो।",
      },
      "02-virage-serre": {
        titre: "तीखा मोड़",
        consigne: "क्षुद्रग्रहों के बीच रास्ता मुड़ता है! यान अपनी जगह पर ही मुड़ता है। ध्यान रखो: उसका बायाँ और दायाँ इस पर निर्भर है कि वह किस ओर देख रहा है।",
      },
      "03-demi-tour": {
        titre: "यू-टर्न",
        consigne: "लगातार दो मोड़ यान को उलटी दिशा में वापस ले जाते हैं। प्रोग्राम बनाने से पहले पूरा रास्ता सोच लो।",
      },
      "04-ligne-droite": {
        titre: "सीधी रेखा",
        consigne: "रोबोट दूर है! एक ही ब्लॉक को बार-बार जोड़ने की जगह “दोहराओ” का इस्तेमाल करो।",
      },
      "05-escalier-d-asteroides": {
        titre: "क्षुद्रग्रहों की सीढ़ी",
        consigne: "वही छोटी चाल बार-बार आती है, ठीक सीढ़ी की तरह। पैटर्न ढूँढो और उसे लूप में डालो।",
      },
      "06-premiers-cristaux": {
        titre: "पहले क्रिस्टल",
        consigne: "रास्ते में क्रिस्टल तैर रहे हैं। हर एक पर रुको और आगे बढ़ने से पहले “क्रिस्टल उठाओ” का इस्तेमाल करो। पैटर्न ढूँढो!",
      },
      "07-le-tourbillon-spatial": {
        titre: "अंतरिक्ष का भँवर",
        consigne: "खाने गिनने की ज़रूरत नहीं: डॉक होने तक “अगर आगे रास्ता है तो उड़ो, वरना दाएँ मुड़ो” दोहराओ।",
      },
      "08-champ-de-mines": {
        titre: "माइनों का मैदान",
        consigne: "कभी मोड़ पर क्षुद्रग्रह रास्ता रोकता है, कभी माइन, और हर बार एक ही तरफ़ नहीं मुड़ना है। “आगे माइन है” को आज़माओ।",
      },
      "09-la-ceinture-de-cristaux": {
        titre: "क्रिस्टलों की पट्टी",
        consigne: "क्रिस्टल, क्षुद्रग्रह और माइनें, सब एक साथ! जो कुछ सीखा है सब जोड़ो: उठाओ, उड़ो, सही तरफ़ मुड़ो।",
      },
      "10-navigation-en-panne": {
        titre: "नेविगेशन खराब",
        consigne: "यान के कंप्यूटर में बग है: उसका प्रोग्राम पहले से रखा है, लेकिन यान अंत में टकरा जाता है। उसे चलाओ, देखो कहाँ गड़बड़ होती है, फिर ब्लॉक ठीक करो। “शुरुआती प्रोग्राम” बटन उसे वापस ले आता है।",
      },
      "11-le-grand-slalom": {
        titre: "बड़ा स्लैलम",
        consigne: "रास्ते में अलग-अलग लंबाई की तीन सीधी रेखाएँ हैं। पैरामीटर n वाला एक फ़ंक्शन लिखो जो n खाने उड़े, फिर उसे 4, 2 और 3 से बुलाओ (बुलावों के बीच दाएँ मुड़ो)।",
      },
    },
    studio: {
      "01-studio": {
        titre: "खुला स्टूडियो",
        consigne: "अब तुम्हारी बारी! संगीत के सारे ब्लॉक यहाँ हैं। गति, वॉल्यूम, कॉर्ड आज़माओ, या स्वरों को खिसकाकर ऊँचाई बदलो।",
      },
    },
    musique: {
      "01-premieres-notes": {
        titre: "पहले स्वर",
        consigne: "“स्वर बजाओ” ब्लॉक को हरे झंडे के नीचे खींचकर लाओ और सूची से स्वर चुनो। C, D, E बजाओ, फिर सुनने के लिए चलाओ पर क्लिक करो।",
      },
      "02-au-clair-de-la-lune": {
        titre: "Au clair de la lune",
        consigne: "एक मशहूर फ़्रांसीसी गाना! कुछ स्वर ज़्यादा देर तक बजते हैं: ब्लॉक में उनकी लंबाई बदलो। इसे सुनने के लिए “नमूना सुनो” पर क्लिक करो।",
      },
      "03-le-rythme": {
        titre: "ताल",
        consigne: "अब ड्रम की बारी: बूम, चाक, बूम, चाक… चार बार। तुम्हें सिर्फ़ 3 ब्लॉक मिलते हैं: “दोहराओ” इस्तेमाल करो।",
      },
      "04-frere-jacques": {
        titre: "फ़्रेर जाक",
        consigne: "इस गाने में हर हिस्सा दो बार बजता है। उन्हें ढूँढो और हर एक को “दोहराओ” के अंदर रखो। भूलना मत: G 2 ताल तक बजता है।",
      },
      "05-en-meme-temps": {
        titre: "एक साथ",
        consigne: "दो ट्रैक एक साथ: धुन और ड्रम। एक दूसरा “जब हरा झंडा क्लिक हो” ब्लॉक जोड़ो: उसके नीचे का सब कुछ पहले वाले के साथ ही शुरू होता है।",
      },
      "06-le-groupe": {
        titre: "बैंड",
        consigne: "तीन संगीतकार: पियानो धुन बजाता है, बेस C फिर नीचा G बजाता है (हर एक 4 ताल) और ड्रम ताल बनाए रखते हैं। “वाद्य यंत्र” ब्लॉक चुनता है कि ट्रैक कौन बजाएगा।",
      },
      "07-studio-libre": {
        titre: "खुला स्टूडियो",
        consigne: "अब तुम्हारी बारी है संगीत बनाने की! सारे ब्लॉक यहाँ हैं। कम से कम 8 ताल लंबा संगीत बनाओ, जितने चाहो उतने ट्रैक के साथ।",
      },
    },
    atelier: {
      "01-une-vis-desserree": {
        titre: "एक ढीला पेंच",
        consigne: "Jim को वर्कबेंच तक पहुँचना है, लेकिन रास्ते में एक पेंच ढीला है। उस तक चलो, “पेंच कसो” ब्लॉक खींचो और आगे बढ़ो।",
      },
      "02-la-chaine-de-montage": {
        titre: "असेंबली लाइन",
        consigne: "चार पेंच, एक के बाद एक। वही ब्लॉक चार बार मत लिखो: उन्हें “दोहराओ” में रखो।",
      },
      "03-la-vis-trop-tot": {
        titre: "बहुत जल्दी",
        consigne: "यह प्रोग्राम पहले से लिखा है, लेकिन Jim पेंच बहुत जल्दी कसता है। इसे चलाओ, देखो Jim कहाँ खड़ा है, फिर ब्लॉक ठीक करो। “शुरुआती प्रोग्राम” बटन इसे वापस ले आता है।",
      },
      "04-la-boucle-trop-courte": {
        titre: "छोटा लूप",
        consigne: "Jim अपने लूप का एक चक्कर कम लगाता है। पता करो कौन सी संख्या गलत है और उसे ठीक करो।",
      },
      "05-le-mauvais-virage": {
        titre: "गलत मोड़",
        consigne: "Jim मोड़ पर गलत तरफ़ मुड़ता है और दीवार से टकराता है। कौन सा ब्लॉक बदलना चाहिए?",
      },
      "06-la-condition-a-l-envers": {
        titre: "उल्टी शर्त",
        consigne: "यह प्रोग्राम हर पेंच कसे और गलियारे पर चले, लेकिन एक जाँच उल्टी है। इसे चलाओ और देखो Jim क्या करता है।",
      },
      "07-la-vis-oubliee": {
        titre: "भूला हुआ पेंच",
        consigne: "फ़ंक्शन “tighten_screw” को चलना, पेंच कसना और फिर चलना चाहिए, लेकिन उसके अंदर एक ब्लॉक कम है। उसे एक बार ठीक करो तो तीनों कॉल ठीक हो जाते हैं।",
      },
      "08-le-grand-atelier": {
        titre: "बड़ी वर्कशॉप",
        consigne: "हर जगह पेंच, मोड़ वाला गलियारा और Buggster का शॉर्ट सर्किट। “वर्कबेंच तक दोहराओ”, “अगर यहाँ ढीला पेंच” और दिशा चुनने का इस्तेमाल करो।",
      },
    },
    convoi: {
      "01-un-ami-en-retard": {
        titre: "पीछे रह गया दोस्त",
        consigne: "एक दोस्त रास्ते में फँसा है। उस तक चलो, “दोस्त की मदद करो” खींचो और फिर सबको आश्रय तक ले जाओ।",
      },
      "02-deux-amis": {
        titre: "दो दोस्त",
        consigne: "दो दोस्त, एक ही क्रिया: चलो, मदद करो, चलो। उसे “दोहराओ” में रखो।",
      },
      "03-la-barricade": {
        titre: "बैरिकेड",
        consigne: "Lord Me First ने गलियारे में बैरिकेड लगा दी है। बगल का रास्ता लो, दोस्त की मदद करो और आश्रय पहुँचो। बाएँ और दाएँ इस पर निर्भर करते हैं कि T-Fox किधर देख रहा है।",
      },
      "04-l-escalier-des-amis": {
        titre: "सीढ़ियाँ",
        consigne: "हर सीढ़ी पर एक दोस्त! जो क्रिया दोहराती है उसे ढूँढो (चलो, मदद करो, दाएँ मुड़ो, चलो, बाएँ मुड़ो) और उसे दोहराओ।",
      },
      "05-un-oeil-sur-les-amis": {
        titre: "दोस्तों पर नज़र",
        consigne: "तुम्हें पहले से नहीं पता कि दोस्त कहाँ हैं। “अगर यहाँ दोस्त हो तो मदद करो” दोहराओ और आश्रय तक चलो।",
      },
      "06-le-labyrinthe-de-lord": {
        titre: "Lord की भूलभुलैया",
        consigne: "काफ़िला दाईं ओर से आता है और घुमावदार गलियारे पर चलना है। “आश्रय तक दोहराओ”, “अगर यहाँ दोस्त” और दिशा चुनना मिलाओ।",
      },
      "07-le-compte-est-bon": {
        titre: "समूह गिनना",
        consigne: "एक चर “group” रखो जो मदद किए दोस्त गिने: 0 से शुरू करो, हर बार 1 जोड़ो और जब समूह में 3 हो जाएँ तो रुक जाओ।",
      },
      "08-la-fonction-du-convoi": {
        titre: "काफ़िले का फ़ंक्शन",
        consigne: "एक फ़ंक्शन “join_friend” लिखो (चलो, मदद करो, चलो), फिर हर दोस्त के लिए उसे बुलाओ और आश्रय पर खत्म करो।",
      },
    },
    mira: {
      "01-le-premier-trait": {
        titre: "पहली रेखा",
        consigne: "Mira की पेंसिल उस खाने को रंगती है जिस पर वह खड़ी है। बिंदीदार खाने तक चलो, “खाना रंगो” से उसे रंगो और फिर पेंसिल तक पहुँचो।",
      },
      "02-la-ligne": {
        titre: "रेखा",
        consigne: "एक कतार में पाँच खाने रंगने हैं। उसे पाँच बार लिखने की जगह “चलो, रंगो” दोहराओ।",
      },
      "03-l-escalier": {
        titre: "सीढ़ियाँ",
        consigne: "सीढ़ियाँ बनाओ: चलो, रंगो, दाएँ मुड़ो, चलो, रंगो, बाएँ मुड़ो। यह क्रिया दोहराती है! Atalanta दौड़ती है, इसलिए तुम्हारे पास सिर्फ़ 9 ब्लॉक हैं।",
      },
      "04-le-carre": {
        titre: "वर्ग",
        consigne: "वर्ग की रूपरेखा बनाओ: चार भुजाएँ। जो दोहराता है उसे ढूँढो और “दोहराओ” में रखो।",
      },
      "05-le-grand-cadre": {
        titre: "बड़ा फ़्रेम",
        consigne: "बड़ा वर्ग: हर भुजा में तीन खाने रंगने हैं। एक “दोहराओ” को दूसरे “दोहराओ” के अंदर रखो।",
      },
      "06-trois-carres": {
        titre: "तीन वर्ग",
        consigne: "एक फ़ंक्शन “draw_square” लिखो जो छोटा वर्ग रंगे, फिर उसे कतार में तीन बार बुलाओ।",
      },
      "07-le-carre-qui-deborde": {
        titre: "बाहर निकलता वर्ग",
        consigne: "Mira का वर्ग बंद नहीं होता: वह मुड़ना भूल जाती है और दीवार से टकराती है। कमी वाला ब्लॉक जोड़ो।",
      },
    },
    coffre: {
      "01-le-premier-code": {
        titre: "पहला कोड",
        consigne: "तिजोरी को कोड 7 चाहिए। अंकों पर चलो, हर एक को “अंक नोट करो” से नोट करो (2 + 5) और तिजोरी तक पहुँचो।",
      },
      "02-additionner": {
        titre: "जोड़ना",
        consigne: "तिजोरी को 15 चाहिए। सारे अंक रास्ते में हैं: “चलो, नोट करो” दोहराओ।",
      },
      "03-sauter-les-pairs": {
        titre: "सम अंक छोड़ो",
        consigne: "सिर्फ़ विषम अंक गिने जाते हैं: 1 + 3 + 5 + 7 = 16। “अगर विषम अंक” इस्तेमाल करो।",
      },
      "04-le-bon-total": {
        titre: "सही जोड़",
        consigne: "जोड़ पूरा होते ही रुक जाओ: “जोड़ पूरा” तक दोहराओ (कोड 9), फिर तिजोरी पर कदम रखो।",
      },
      "05-impair-et-grand": {
        titre: "विषम और बड़ा",
        consigne: "कोड 21 उन अंकों से बनता है जो विषम और साथ ही 5 या उससे बड़े हैं। दो जाँचें “और” से मिलाओ।",
      },
      "06-le-grand-coffre": {
        titre: "बड़ी तिजोरी",
        consigne: "घुमावदार गलियारा, एक फ़ायरवॉल और हर जगह अंक: सबको नोट करो (कोड 20) और गलियारे पर चलो।",
      },
      "07-le-code-faux": {
        titre: "गलत कोड",
        consigne: "प्रोग्राम सम अंक जोड़ता है, लेकिन तिजोरी को विषम अंक चाहिए (कोड 16)। गलत जाँच ढूँढो और ठीक करो।",
      },
    },
    detecteur: {
      "01-le-premier-faux": {
        titre: "पहला झूठ",
        consigne: "एक संदेश पर “?” और तीर है: वह झूठा है। उस तक स्क्रॉल करो और “संदेश रिपोर्ट करो” खींचो।",
      },
      "02-le-fil": {
        titre: "फ़ीड",
        consigne: "हर दूसरा संदेश झूठा है। “स्क्रॉल करो, रिपोर्ट करो, स्क्रॉल करो” दोहराओ।",
      },
      "03-tout-n-est-pas-faux": {
        titre: "सब झूठ नहीं है",
        consigne: "बिना स्रोत वाला या बहुत शेयर किया गया संदेश ज़रूरी नहीं कि झूठा हो: सिर्फ़ उन्हें रिपोर्ट करो जो दोनों हों। “और” इस्तेमाल करो।",
      },
      "04-ou-bien-ou-bien": {
        titre: "एक संकेत काफ़ी है",
        consigne: "इस बार कोई एक संदिग्ध संकेत काफ़ी है: बिना स्रोत या बहुत शेयर किया गया। “या” इस्तेमाल करो।",
      },
      "05-sans-source-mais-calme": {
        titre: "बिना स्रोत, पर शांत",
        consigne: "उन संदेशों को रिपोर्ट करो जिनका स्रोत नहीं है लेकिन जो बहुत शेयर नहीं हुए। “और” के साथ “नहीं” इस्तेमाल करो।",
      },
      "06-le-grand-fil": {
        titre: "बड़ी फ़ीड",
        consigne: "एक लंबी घुमावदार फ़ीड। बिना स्रोत और बहुत शेयर किए गए संदेश रिपोर्ट करो और रास्ते पर चलते रहो।",
      },
      "07-le-filtre-troue": {
        titre: "छेद वाला फ़िल्टर",
        consigne: "फ़िल्टर बहुत ज़्यादा संदेश रिपोर्ट करता है: जहाँ नियम में “और” है वहाँ वह “या” इस्तेमाल करता है। उसे ठीक करो।",
      },
    },
    cuisine: {
      "01-le-premier-fruit": {
        titre: "पहला फल",
        consigne: "Goki को एक सेहतमंद सेब मेज़ तक लाना है। उस तक चलो, “खाना उठाओ” खींचो और आगे बढ़ो।",
      },
      "02-le-panier": {
        titre: "टोकरी",
        consigne: "तीन सेब बराबर दूरी पर हैं। “चलो, उठाओ, चलो” दोहराओ।",
      },
      "03-pas-de-malbouffe": {
        titre: "जंक फ़ूड नहीं",
        consigne: "सेहतमंद खाना और जंक फ़ूड मिले हुए हैं। सिर्फ़ सेहतमंद खाना उठाओ: “अगर यहाँ सेहतमंद खाना हो तो उठाओ”।",
      },
      "04-les-portions": {
        titre: "हिस्से",
        consigne: "ट्रे में 3 हिस्से आते हैं। उन्हें चर “portions” से गिनो: 0 से शुरू करो, Goki के खाना उठाने पर हर बार 1 जोड़ो और 3 पर रुक जाओ।",
      },
      "05-la-recette": {
        titre: "रेसिपी",
        consigne: "एक रेसिपी लिखो: फ़ंक्शन “pick_food” (चलो, उठाओ, दाएँ मुड़ो, चलो, उठाओ, बाएँ मुड़ो)। फिर उसे तीन बार बुलाओ।",
      },
      "06-le-marche": {
        titre: "बाज़ार",
        consigne: "रास्ते में जंक फ़ूड वाला लंबा घुमावदार बाज़ार। सिर्फ़ सेहतमंद खाना उठाओ और रास्ते पर चलो।",
      },
      "07-le-plat-incomplet": {
        titre: "अधूरी थाली",
        consigne: "Goki जंक फ़ूड उठाता है और सेहतमंद खाना छोड़ देता है: जाँच गलत है। उसे ठीक करो।",
      },
    },
    labyrinthe: {
      "01-deux-couloirs": {
        titre: "दो गलियारे",
        consigne: "Dex दूसरे गलियारे के साथ खेल फिर शुरू करता है। खाने मत गिनो: रास्ता खुला हो तब तक लुढ़को, और बंद हो तो दाएँ मुड़ो।",
      },
      "02-droite-ou-gauche": {
        titre: "दाएँ या बाएँ",
        consigne: "अब गलियारे दोनों ओर मुड़ते हैं। जब आगे का रास्ता बंद हो, तो बाईं ओर देखो: क्या वहाँ रास्ता है?",
      },
      "03-la-main-sur-le-mur": {
        titre: "दीवार पर एक हाथ",
        consigne: "असली भूलभुलैयाओं में बंद गलियाँ होती हैं। तरकीब: एक हाथ दाईं दीवार पर रखो। दाईं ओर रास्ता हो तो उसी पर जाओ; नहीं तो सीधे जाओ; नहीं तो बाएँ मुड़ो।",
      },
      "04-les-grands-labyrinthes": {
        titre: "विशाल भूलभुलैयाएँ",
        consigne: "Dex ने भूलभुलैयाएँ बड़ी कर दी हैं, पर नियम वही है। एक छोटा प्रोग्राम काफी है!",
      },
      "05-le-defi-du-jour": {
        titre: "आज की चुनौती",
        consigne: "हर दिन Dex नई भूलभुलैयाएँ बनाता है। तुम्हारा प्रोग्राम सबसे बाहर निकलना चाहिए। कल फिर आओ: उसे फिर चलना होगा!",
      },
      "06-le-robot-qui-tourne": {
        titre: "चक्कर काटता रोबोट",
        consigne: "कुछ भूलभुलैयाओं में John-Bot चक्कर काटता रहता है। गलती ढूँढो: नियम एक तरफ देखता है पर दूसरी तरफ मुड़ता है। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
      "partage": {
        titre: "दोस्त की भूलभुलैया",
        consigne: "किसी ने यह भूलभुलैया तुम्हारे लिए बनाई है। कम से कम ब्लॉक में उससे बाहर निकलने वाला प्रोग्राम लिखो!",
      },
    },
    usine: {
      "01-tout-garder": {
        titre: "सब रखो",
        consigne: "Jim का प्रोग्राम हर पुर्ज़े के लिए एक बार चलता है। ये सभी पुर्ज़े अच्छे हैं: सबको रखो।",
      },
      "02-les-pieces-cassees": {
        titre: "टूटे पुर्ज़े",
        consigne: "Buggster ने पट्टी पर टूटे पुर्ज़े घुसा दिए। टूटे हटाओ और बाकी रखो।",
      },
      "03-rouge-ou-grande": {
        titre: "लाल या बड़ा",
        consigne: "आज का नियम: पुर्ज़ा लाल या बड़ा हो तो रखो, बाकी हटाओ। दोनों शर्तों को “या” ब्लॉक से जोड़ो।",
      },
      "04-rouge-et-intacte": {
        titre: "लाल और सलामत",
        consigne: "नया नियम: पुर्ज़ा तभी रखो जब वह लाल हो और टूटा न हो। “और” तथा “नहीं” का उपयोग करो।",
      },
      "05-les-trois-premieres": {
        titre: "पहले तीन",
        consigne: "सिर्फ़ तीन पुर्ज़े चाहिए: पहले तीन न टूटे पुर्ज़े रखो, फिर बाकी सब हटाओ। चर से गिनो: वह एक पुर्ज़े से दूसरे तक अपना मान बनाए रखता है।",
      },
      "06-le-tri-de-buggster": {
        titre: "Buggster की छँटाई",
        consigne: "Buggster ने नियम बदल दिया: अच्छे पुर्ज़े हटाए जा रहे हैं! नियम “लाल या बड़ा” होना चाहिए। गलती ढूँढो। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
    },
    defense: {
      "01-un-seul-couloir": {
        titre: "बस एक लेन",
        consigne: "खिलाड़ी Farah की लेन में आते हैं। खाली जगह शॉट मारना गलती है: तभी शॉट मारो जब तुम्हारी लेन में खिलाड़ी हो।",
      },
      "02-haut-et-bas": {
        titre: "ऊपर और नीचे",
        consigne: "अब खिलाड़ी दूसरी लेनों से भी आते हैं। उनकी ओर जाओ (“ऊपर खिलाड़ी”, “नीचे खिलाड़ी”), फिर शॉट मारो।",
      },
      "03-tout-le-terrain": {
        titre: "पूरा मैदान",
        consigne: "खिलाड़ी एक साथ कई लेनों में आते हैं। लगातार दो “अगर” Farah को आगे-पीछे दौड़ाते हैं! हर बारी में एक ही काम करो: शॉट मारो, नहीं तो हिलो।",
      },
      "04-les-balles": {
        titre: "गेंदें",
        consigne: "Farah के पास सिर्फ़ 3 गेंदें हैं। खत्म होने पर उसे दोबारा भरना पड़ता है (पूरी बारी लगती है)। शॉट से पहले जाँचो।",
      },
      "05-le-plan-de-lazyy": {
        titre: "LaZYY की योजना",
        consigne: "LaZYY का प्रोग्राम आसान दिनों में चलता है, आज नहीं: दोनों ओर खिलाड़ी हों तो Farah आगे-पीछे दौड़ती है। इसे ठीक करो। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
      "06-le-grand-match": {
        titre: "बड़ा मैच",
        consigne: "तेज़ खिलाड़ी, ऊँघते खिलाड़ी (z z z), तीन लेनें और सिर्फ़ 3 गेंदें। जो कुछ सीखा है सब मिलाओ!",
      },
    },
    metier: {
      "01-un-fil-colore": {
        titre: "एक रंगा धागा",
        consigne: "एक धागा रंगा है। रंग को दाईं ओर चलाओ: धागा तब रंगता है जब उसका बायाँ पड़ोसी रंगा हो।",
      },
      "02-dans-les-deux-sens": {
        titre: "दोनों दिशाओं में",
        consigne: "अब रंग दोनों ओर फैलता है, बाएँ और दाएँ। दो शर्तें जोड़ो।",
      },
      "03-le-fil-qui-s-eteint": {
        titre: "बुझता धागा",
        consigne: "Divi के नमूने में रंगा धागा बुझ जाता है पर अपने पड़ोसियों को रंग देता है। रंगे धागे का रंग जाना चाहिए, जबकि रंगे धागे के पास वाला धागा रंग जाता है। आखिरी क्रिया मान्य होती है: क्रम का ध्यान रखो!",
      },
      "04-le-triangle-de-divi": {
        titre: "Divi का त्रिकोण",
        consigne: "एक मशहूर पैटर्न: धागा तब रंगा होता है जब उसके दो पड़ोसियों में से ठीक एक रंगा हो। एक के अंदर एक दो “अगर / वरना” ब्लॉक काफी हैं।",
      },
      "05-la-copie-ratee": {
        titre: "बिगड़ी नकल",
        consigne: "यह प्रोग्राम Divi का त्रिकोण बुनने वाला है, पर बहुत ज़्यादा रंग देता है। गलती ढूँढो। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
      "06-le-tissage-chaotique": {
        titre: "अराजक बुनाई",
        consigne: "सबसे कठिन पैटर्न। धागा तब रंगेगा जब इनमें से ठीक एक बात सच हो: उसका बायाँ पड़ोसी रंगा है; खुद धागा या उसका दायाँ पड़ोसी रंगा है। आधिकारिक “यदि”, “या” और शर्त ब्लॉक इस्तेमाल करो।",
      },
    },
    course: {
      "01-le-feu-rouge": {
        titre: "लाल बत्ती",
        consigne: "Atalanta बीच में गलियारा पार करती है। लाल संख्याएँ दिखाती हैं कि वह कब किस खाने में होगी (0 = अभी)। उससे मत टकराओ: सही पल का इंतज़ार करो।",
      },
      "02-le-bon-moment": {
        titre: "सही पल",
        consigne: "Atalanta हर बार अपनी लय बदलती है (कई गश्तें, एक के बाद एक)। कदम मत गिनो: “आगे खतरा?” पूछो और ज़रूरत हो तभी रुको।",
      },
      "03-le-virage": {
        titre: "मोड़",
        consigne: "वही विचार, पर गलियारे में एक मोड़ के साथ। पहले खतरा जाँचो, फिर गलियारे के साथ चलो।",
      },
      "04-deux-passages": {
        titre: "दो रास्ते",
        consigne: "अब Atalanta दो जगहों से, एक के बाद एक, पार करती है। हर लय के लिए एक छोटा प्रोग्राम काफी है!",
      },
      "05-le-feu-vert": {
        titre: "हरी बत्ती",
        consigne: "Ronney उलटा करता है: खतरा हो तब दौड़ता है! प्रोग्राम ठीक करो। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
    },
    semaine: {
      "01-une-journee-normale": {
        titre: "एक सामान्य दिन",
        consigne: "Goki की ऊर्जा हर दिन घटती है। न खाए न सोए तो तीसरे दिन तक वह थक जाता है। उसे रोज़ की दिनचर्या दो!",
      },
      "02-du-sport": {
        titre: "कसरत",
        consigne: "Goki फिट होना चाहता है: 4 में से 3 दिन कसरत। क्रम मायने रखता है: कसरत में ऊर्जा लगती है, इसलिए पहले खाओ और सोओ।",
      },
      "03-garder-de-l-energie": {
        titre: "ऊर्जा बचाना",
        consigne: "पूरे सप्ताह कसरत! पर रोज़ कसरत Goki को थका देगी। कसरत सिर्फ़ उन दिनों करो जब उसकी ऊर्जा ज़्यादा हो।",
      },
      "04-un-jour-sur-deux": {
        titre: "एक दिन छोड़कर",
        consigne: "डॉक्टर का आदेश: लगातार दो दिन कसरत नहीं (बदन दर्द!)। Goki को याद रखना होगा कि कल कसरत की थी या नहीं: चर इस्तेमाल करो।",
      },
      "05-le-planning-oublie": {
        titre: "भूली हुई योजना",
        consigne: "Goki की योजना एक बार कसरत करती है, फिर अपनी याददाश्त रीसेट करना भूल जाती है। गलती ढूँढो। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
    },
    circuit: {
      "01-la-premiere-led": {
        titre: "पहली LED",
        consigne: "बोर्ड से एक LED जुड़ी है। उसे जलाओ, और वह चारों चक्रों में जलती रहनी चाहिए। प्रोग्राम हर चक्र में दोहराया जाता है।",
      },
      "02-le-clignotant": {
        titre: "टिमटिमाने वाली",
        consigne: "LED टिमटिमानी चाहिए: जले, बुझे, जले… वह अपनी हालत एक चक्र से दूसरे तक रखती है। “LED जल रही है” से पता करो कि वह किस हालत में है।",
      },
      "03-le-bouton": {
        titre: "बटन",
        consigne: "LED तभी तक जले जब तक बटन दबा है। बटन छोड़ने पर उसे बुझाना होगा: वह अपने-आप नहीं बुझती!",
      },
      "04-la-veilleuse-et-l-alarme": {
        titre: "रात की बत्ती और अलार्म",
        consigne: "अंधेरा होने पर LED जलती है, और बटन दबाने पर बज़र बजता है। दो आउटपुट, दो शर्तें।",
      },
      "05-la-lampe-de-lecture": {
        titre: "पढ़ने की लैंप",
        consigne: "लैंप तभी जले जब अंधेरा हो और बटन दबा हो। दो शर्तों को “और” से जोड़ो।",
      },
    },
    circuits: {
      "01-allume-l-ampoule": {
        titre: "बल्ब जलाओ",
        consigne: "3 V की बैटरी पहले से है। एक बल्ब रखो और तारों से उसे बैटरी से जोड़ो: एक तार + से बल्ब तक, दूसरा बल्ब से − तक।",
      },
      "02-l-interrupteur": {
        titre: "स्विच",
        consigne: "बल्ब को जलाने-बुझाने के लिए सर्किट में एक स्विच जोड़ो। उसे खोलने या बंद करने के लिए छुओ।",
      },
      "03-proteger-la-led": {
        titre: "LED को बचाओ",
        consigne: "LED थोड़े करंट (लगभग 15 mA) से जलती है। 9 V की बैटरी पर वह अपने-आप जल जाती है! करंट सीमित करने के लिए रेज़िस्टर जोड़ो और उसका मान चुनो।",
      },
      "04-deux-led": {
        titre: "दो LED",
        consigne: "9 V की बैटरी और सिर्फ़ एक रेज़िस्टर से दो LED जलाओ। श्रेणी में या समानांतर, तुम तय करो!",
      },
      "05-en-parallele": {
        titre: "समानांतर",
        consigne: "दो बल्ब पूरी शक्ति से जलाओ। एक के पीछे एक रखने पर वे मंद रहते हैं: हर एक को अपना रास्ता दो।",
      },
      "06-l-alarme": {
        titre: "अलार्म",
        consigne: "बज़र को बजाओ, पर तभी जब तुम चाहो: एक स्विच जोड़ो।",
      },
      "07-atelier-libre": {
        titre: "खुली कार्यशाला",
        consigne: "सब कुछ चलेगा: बैटरी, रेज़िस्टर, LED, बल्ब, स्विच, बज़र और कैपेसिटर। देखो कैपेसिटर रेज़िस्टर से होकर कैसे चार्ज होता है!",
      },
    },
    jumeaux: {
      "01-deux-couloirs": {
        titre: "दो गलियारे",
        consigne: "Ronney और Farah हर बारी में एक ही प्रोग्राम का पालन करते हैं। हर कोई अपने गलियारे में चलता है: वे तभी आगे बढ़ते हैं जब रास्ता खुला हो।",
      },
      "02-la-porte": {
        titre: "दरवाज़ा",
        consigne: "एक दरवाज़ा Ronney का रास्ता रोकता है। वह तभी तक खुला रहता है जब तक कोई उसी रंग की प्लेट पर खड़ा हो। Farah को प्लेट पर तब तक रहना है जब तक Ronney लक्ष्य तक न पहुँच जाए। “मैं प्लेट पर हूँ” और “मेरा दोस्त लक्ष्य पर है” इस्तेमाल करो।",
      },
      "03-la-plaque-oubliee": {
        titre: "भूली हुई प्लेट",
        consigne: "Farah प्लेट बहुत जल्दी छोड़ देती है और दरवाज़ा Ronney के सामने बंद हो जाता है। गलती ढूँढो। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
      "04-la-chaine": {
        titre: "शृंखला",
        consigne: "दो प्लेटें, दो दरवाज़े: Ronney की प्लेट Farah का दरवाज़ा खोलती है और Farah की प्लेट Ronney का। Ronney को अपनी प्लेट पर तब तक रुकना है जब तक Farah अपनी प्लेट पर न पहुँचे, और Farah को तब तक रुकना है जब तक Ronney लक्ष्य पर न पहुँच जाए। तुम्हें “मैं Ronney हूँ” चाहिए होगा।",
      },
    },
    chanteur: {
      "01-do-re-mi": {
        titre: "तीन सुर",
        consigne: "मंच पार करते हुए नमूने के तीन सुर बजाओ: हर खाने पर एक सुर, फिर आगे बढ़ो।",
      },
      "02-quatre-fois": {
        titre: "चार बार",
        consigne: "वही सुर चार बार। उसे चार बार मत लिखो: लूप इस्तेमाल करो।",
      },
      "03-deux-notes": {
        titre: "दो सुर",
        consigne: "दो सुर, बार-बार। दोनों सुर लूप के अंदर रखो।",
      },
      "04-la-couleur-des-notes": {
        titre: "सुरों का रंग",
        consigne: "सुनहरे खाने नमूने का पहला सुर बजाते हैं, बाकी खाने दूसरा। बजाने से पहले खाना देखो।",
      },
      "05-le-sonar": {
        titre: "सोनार",
        consigne: "John-Bot हर बार बीप करता है जब दीवार रास्ता रोकती है, फिर दाएँ मुड़ता है। ध्वनि-प्रभाव ब्लॉक इस्तेमाल करो।",
      },
      "06-la-fausse-note": {
        titre: "गलत सुर",
        consigne: "Divi ने John-Bot के प्रोग्राम में सुर बदल दिए: सुनहरे और साधारण खाने उलटे हो गए। गलती ढूँढो। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
    },
    monnaie: {
      "01-cent-centimes": {
        titre: "सौ पैसे",
        consigne: "50 पैसे के दो सिक्के 1 रुपया बनाते हैं (और 50 सेंट के दो सिक्के 1 यूरो)। “सिक्का उठाओ” से दोनों सिक्के उठाओ, फिर काउंटर पर जाओ।",
      },
      "02-cinq-pieces": { titre: "पाँच सिक्के", consigne: "20 पैसे के पाँच सिक्के कितने होते हैं? “दोहराओ” से सब उठाओ, फिर काउंटर पर जाओ।" },
      "03-pas-trop": {
        titre: "एक भी सिक्का ज़्यादा नहीं",
        consigne: "सारे सिक्के मिलाकर दाम से ज़्यादा हैं। सिक्का तभी उठाओ जब वह दाम से ज़्यादा न करे: “अगर सिक्का दाम से ज़्यादा नहीं होता” इस्तेमाल करो।",
      },
      "04-le-compte-est-bon": { titre: "हिसाब बराबर", consigne: "सिक्के तब तक उठाओ जब तक हिसाब बराबर न हो जाए (“दोहराएँ जब तक” के साथ “हिसाब बराबर है”), फिर काउंटर तक चलो।" },
      "05-que-des-centimes": {
        titre: "सिर्फ़ छोटे सिक्के",
        consigne: "यह दुकानदार सिर्फ़ छोटे सिक्के लेता है, जिनकी कीमत एक इकाई से कम हो: पैसे। सिक्का तभी उठाओ जब वह छोटा हो और दाम से ज़्यादा न करे।",
      },
      "06-trop-de-pieces": {
        titre: "बहुत ज़्यादा सिक्के",
        consigne: "Lina का प्रोग्राम सारे सिक्के उठा लेता है, और दुकानदार मना कर देता है: यह बहुत ज़्यादा है! गलती ढूँढो ताकि ठीक दाम चुके। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
      "07-la-grande-rue": {
        titre: "बड़ी गली",
        consigne: "गली मुड़ती है। काउंटर तक दोहराओ: अगर सिक्का दाम से ज़्यादा नहीं करता तो उठाओ, रास्ता खुला हो तो आगे बढ़ो, वरना दाएँ मुड़ो।",
      },
    },
    aimants: {
      "01-le-premier-clou": { titre: "पहली कील", consigne: "रास्ते में लोहे की एक कील पड़ी है। उस तक जाओ, “चीज़ खींचो” इस्तेमाल करो, फिर स्टेशन तक पहुँचो।" },
      "02-les-trombones": { titre: "पेपर क्लिप", consigne: "स्टील की चार पेपर क्लिप, एक के बाद एक। स्टील भी लोहे की तरह खिंचता है। “दोहराओ” इस्तेमाल करो।" },
      "03-pas-tout-est-en-fer": {
        titre: "सब कुछ लोहे का नहीं",
        consigne: "कैन एल्युमिनियम की है, तख़्ता लकड़ी का, ढक्कन प्लास्टिक का: चुंबक इन्हें नहीं खींचता! “अगर यहाँ लोहा या स्टील है” से सिर्फ़ लोहा और स्टील खींचो।",
      },
      "04-repousser": {
        titre: "धकेलना",
        consigne: "रास्ते में एक चुंबक रखा है, जिसका दक्षिण ध्रुव Ferro की ओर है। Ferro के चुंबक का उत्तर ध्रुव आगे है: उत्तर और दक्षिण एक-दूसरे को खींचते हैं, वे चिपक जाएँगे! पहले अपना चुंबक पलटो, क्योंकि एक जैसे ध्रुव एक-दूसरे को धकेलते हैं।",
      },
      "05-nord-ou-sud": {
        titre: "उत्तर या दक्षिण?",
        consigne: "उत्तर और दक्षिण वाले चुंबक एक के बाद एक हैं। हर क़दम से पहले देखो: अगर आगे का ध्रुव तुम्हारे ध्रुव से उल्टा है, तो अपना चुंबक पलटो। हर चुंबक धकेल दिया जाएगा।",
      },
      "06-le-grand-tri": { titre: "बड़ी छँटाई", consigne: "चीज़ें और चुंबक, सब मिले-जुले! स्टेशन तक दोहराओ: लोहा खींचो, आगे उल्टा ध्रुव हो तो चुंबक पलटो, फिर आगे बढ़ो।" },
      "07-l-aimant-a-l-envers": {
        titre: "उल्टा चुंबक",
        consigne: "Ferro पहले ही चुंबक से चिपक जाता है: उसका प्रोग्राम ध्रुव बहुत देर से देखता है। गलती ढूँढो। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
    },
    squelettes: {
      "01-l-humain": { titre: "इंसान", consigne: "सिर से पैरों तक हड्डियाँ लगाओ: खोपड़ी, रीढ़ के लिए तीन कशेरुकाएँ, पसलियाँ, फिर दो बाँहें और दो पैर।" },
      "02-le-poisson": {
        titre: "मछली",
        consigne: "मछली के न बाँहें होती हैं न पैर: उसके पंख होते हैं। खोपड़ी और एक पंख के बाद, उसकी रीढ़ में छह बार एक कशेरुका और काँटे आते हैं। पूँछ एक पंख पर खत्म होती है। “दोहराओ” इस्तेमाल करो।",
      },
      "03-le-singe": { titre: "बंदर", consigne: "बंदर इंसान जैसा दिखता है, बस उसकी बाँहें लंबी हैं। और उसकी पूँछ? वह कशेरुकाओं से बनी है: रीढ़ के आख़िर में छह और!" },
      "04-la-tortue": {
        titre: "कछुआ",
        consigne: "कछुए की पसलियाँ अलग नहीं होतीं: वे रीढ़ के साथ उसके कवच से जुड़ी होती हैं। खोपड़ी, गर्दन की दो कशेरुकाएँ, कवच, चारों टाँगें, फिर पूँछ के लिए तीन कशेरुकाएँ लगाओ।",
      },
      "05-le-crabe": {
        titre: "केकड़ा",
        consigne: "केकड़े के अंदर कोई हड्डी नहीं होती: उसका कंकाल बाहर होता है, उसका सख़्त कवच। कवच, दो चिमटे, फिर उसकी आठ जोड़दार टाँगें लगाओ।",
      },
      "06-le-chimpanze": {
        titre: "चिंपैंज़ी",
        consigne: "यह प्रोग्राम एक बंदर बनाता है… पर चिंपैंज़ी एक बड़ा वानर है: उसकी पूँछ नहीं होती! गलती ढूँढो। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
    },
    prehistoire: {
      "01-le-premier-silex": {
        titre: "पहला चकमक पत्थर",
        consigne: "चकमक बहुत सख़्त पत्थर है: उसे तराशकर क़बीला धारदार औज़ार बनाता है। चकमक पत्थर तक चलो, उसे उठाओ, फिर गुफा में लौटो।",
      },
      "02-le-fagot": { titre: "लकड़ी का गट्ठर", consigne: "आग के लिए लकड़ी के चार टुकड़े, एक के बाद एक। “दोहराओ” इस्तेमाल करो।" },
      "03-le-feu": { titre: "आग", consigne: "आग जलाने के लिए चकमक पत्थर और लकड़ी चाहिए। दोनों उठाओ, फिर चूल्हे पर “आग जलाओ” इस्तेमाल करो।" },
      "04-la-grotte-peinte": {
        titre: "रंगी हुई गुफा",
        consigne: "प्रागैतिहासिक लोग रंगीन मिट्टी से गुफाओं की दीवारों पर जानवर बनाते थे। तीनों दीवारें रंगो: यह क्रिया दोहराती है।",
      },
      "05-la-cueillette": { titre: "बेर तोड़ना", consigne: "रास्ते में बेर और मशरूम हैं। सावधान, ये मशरूम ज़हरीले हैं! “अगर यहाँ बेर हैं” से सिर्फ़ बेर उठाओ।" },
      "06-l-hiver": {
        titre: "सर्दी",
        consigne: "सर्दी आ रही है: गुफा में लकड़ी के 3 टुकड़े लाओ। Oka इससे ज़्यादा नहीं उठा सकता, और लकड़ी हर बार अलग जगह होती है। एक चर से गिनो: तभी उठाओ जब यहाँ लकड़ी हो और तुम्हारे पास 3 से कम हों।",
      },
      "07-le-feu-qui-ne-prend-pas": {
        titre: "आग नहीं जलती",
        consigne: "आग नहीं जल रही: कुछ कम है। प्रोग्राम चलाओ, देखो Oka के पास क्या है, फिर उसे ठीक करो। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
    },
    donjon: {
      "01-le-premier-coffre": {
        titre: "पहला संदूक",
        consigne: "हर संदूक में एक चाबी छिपी है। संदूक तक जाओ और उसे खोलो, फिर दरवाज़े के सामने दोबारा “खोलो” लगाओ: चाबी उसे खोल देगी। फिर द्वार की ओर चलो।",
      },
      "02-l-epee-de-bois": {
        titre: "लकड़ी की तलवार",
        consigne: "काई के तीन राक्षस गलियारा रोके खड़े हैं। उन पर मत चढ़ो: पहले उन्हें तलवार से छुओ (“तलवार चलाओ” Tilo के सामने वाले खाने पर काम करता है)। यह चाल दोहराई जाती है।",
      },
      "03-le-levier": { titre: "लीवर", consigne: "एक जाली द्वार का रास्ता रोके है। उसे उठाने के लिए लीवर खींचो, फिर सही रास्ता लो।" },
      "04-la-salle-aux-tresors": { titre: "ख़ज़ाने का कमरा", consigne: "संदूक हैं, पर हर पत्थर पर नहीं! एक-एक खाना आगे बढ़ो और तभी खोलो जब वहाँ संदूक हो: “अगर” का इस्तेमाल करो।" },
      "05-le-couloir-des-surprises": {
        titre: "अचरज भरा गलियारा",
        consigne: "हर कोशिश पर गलियारा बदल जाता है: संदूक, दरवाज़े और राक्षस कभी एक जगह नहीं होते। एक ही प्रोग्राम हर जगह चलना चाहिए: हर कदम पर देखो कि वहाँ क्या है, और उसी के हिसाब से काम करो।",
      },
      "06-le-geste-du-gardien": {
        titre: "पहरेदार की चाल",
        consigne: "तीन एक जैसे कमरे: एक राक्षस, एक संदूक, एक दरवाज़ा। Tilo को यह चाल बस एक बार सिखाओ (एक फ़ंक्शन), फिर उसे तीन बार बुलाओ।",
      },
      "07-le-donjon-a-l-envers": {
        titre: "उलटा तहख़ाना",
        consigne: "इस प्रोग्राम में दो गड़बड़ियाँ हैं: Tilo राक्षस पर चढ़ जाता है, फिर ग़लत तरफ़ मुड़ता है। उन्हें ढूँढो और ठीक करो। उसे वापस पाने के लिए “शुरुआती प्रोग्राम” दबाओ।",
      },
    },
  },
  // parcours
  parcours: {
    "premiers-pas": {
      titre: "पहले क़दम",
      description: "शुरुआत के लिए: क्रम से निर्देश दो, फिर उन्हें दोहराओ। केकड़ा, संगीत, ड्रैगन और फ़ुटबॉल बारी-बारी से आते हैं।",
    },
    "decider-seul": {
      titre: "फ़ैसले लेना",
      description: "हीरो को पहले से रास्ता नहीं पता: वह आसपास देखता है और चुनता है। पहुँचने तक चलने वाले लूप, और शर्तें।",
    },
    "le-grand-voyage": {
      titre: "लंबी यात्रा",
      description: "पूरा रास्ता, पहले निर्देशों से लेकर एक साथ बजते ट्रैक तक। हर बात एक बार, सही क्रम में।",
    },
    "les-super-pouvoirs": {
      titre: "कोडिंग की महाशक्तियाँ",
      description: "दो शक्तिशाली विचार: किसी मान को चर में याद रखना, और चालों को फ़ंक्शन में रखकर दोबारा इस्तेमाल करना। केकड़ा, ड्रैगन, फ़ुटबॉल और अंतरिक्ष बारी-बारी से आते हैं, आख़िर में ठीक करने के लिए एक और बग के साथ।",
    },
    "la-chasse-aux-bugs": {
      titre: "बग की खोज",
      description: "हर प्रोग्राम पहले से लिखा है, पर उसमें एक बग है। उसे चलाओ, देखो कहाँ गड़बड़ होती है और ब्लॉक ठीक करो। केकड़ा, ड्रैगन, फ़ुटबॉल और अंतरिक्ष बारी-बारी से आते हैं।",
    },
    "l-equipe-techeroes": {
      titre: "TecHeroes टीम",
      description: "छह नायक, छह विचार: दोस्तों को ले जाना, रंगना, जोड़ना, झूठ पहचानना, खाना बनाना और मरम्मत करना। नई दुनियाओं से होकर एक रास्ता, अंत में ठीक करने के लिए एक बग।",
    },
    "nouvelles-facons-de-coder": {
      titre: "कोड करने के नए तरीके",
      description: "सिर्फ़ चलना नहीं: पट्टी पर छँटाई, हर बारी में प्रतिक्रिया, एक दिन से दूसरे दिन तक याद रखना, पैटर्न बुनना, दो नायकों के बीच एक प्रोग्राम बाँटना और संगीत बजाना। नौ दुनिया, सोचने के नौ तरीके।",
    },
    "les-sciences": { titre: "ब्लॉकों में विज्ञान", description: "सिक्के और पैसे, चुंबक, जानवरों के कंकाल और पाषाण युग का जीवन: प्रोग्राम करते-करते दुनिया को जानो।" },
  },
  // liens extérieurs de l'accueil
  liens: {
  },
};

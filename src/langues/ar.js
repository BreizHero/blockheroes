// Arabe (العربية, écrit de droite à gauche). Chaque langue autre que le français est un fichier comme celui-ci (src/langues/<code>.js),
// avec exactement la même structure : copier ce fichier pour ajouter une langue, puis traduire les textes.
// Les clés (noms à gauche, identifiants de niveaux, valeurs comme "devant" dans les conditions) ne se traduisent pas.

// Nombres ordinaux au féminin (pour « النغمة ») : الأولى، الثانية… puis « رقم 11 ».
const ordinalAr = (n) =>
  ["", "الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة", "التاسعة", "العاشرة"][n] || `رقم ${n}`;

// Accord du nom avec le nombre : 1 → « واحد », 2 → duel, 3 à 10 → pluriel, sinon singulier.
const countAr = (n, [one, two, few, many]) =>
  n === 1 ? one : n === 2 ? two : Number.isInteger(n) && n >= 3 && n <= 10 ? `${n} ${few}` : `${n} ${many}`;

const KUTAL = ["كتلة واحدة", "كتلتان", "كتل", "كتلة"];
// Même mot après une préposition ou en complément (duel en -ين) : « باستخدام كتلتين ».
const KUTAL_GHAYR_MARFU = ["كتلة واحدة", "كتلتين", "كتل", "كتلة"];
const NABADAT = ["نبضة واحدة", "نبضتان", "نبضات", "نبضة"];

export default {
  code: "ar",
  nom: "العربية",
  direction: "rtl",
  // interface commune (accueil, boutons, messages)
  ui: {
    ready: "ركّب كتلك معًا، ثم انقر على «تشغيل».",
    empty: "ألصق كتل تحت «عند النقر على العلم الأخضر».",
    stopped: "توقّف البرنامج. غيّر كتلك وحاول مرة أخرى.",
    run: "تشغيل",
    stop: "إيقاف",
    reset: "ابدأ من جديد",
    back: "→ كل الألعاب",
    program: "برنامجك",
    blocks: "كتل",
    levels: "المستويات",
    stage: "ساحة اللعب",
    codeSummary: "اعرض شيفرتي بلغة JavaScript",
    codeHelp: "كل كتلة تقابل سطرًا واحدًا من شيفرة حقيقية. ها هي مكتوبة كما يكتبها المبرمج.",
    pythonSummary: "اعرض شيفرتي بلغة Python",
    pythonHelp: "البرنامج نفسه مكتوبًا بلغة Python: المسافة البادئة (الفراغات في أول السطر) تُظهر الكتل الموجودة داخل حلقة أو شرط.",
    winDialog: "اكتمل المستوى",
    stay: "ابقَ هنا",
    next: "المستوى التالي",
    starsLabel: (n) => (n === 1 ? "نجمة واحدة من 3" : n === 2 ? "نجمتان من 3" : `${n} نجوم من 3`),
    levelLabel: (i, title, done) => `المستوى ${i}: ${title}${done ? "، مكتمل" : ""}`,
    boucle: "البرنامج يدور في حلقة مفرغة: لن يصل إلى النهاية أبدًا.",
    levelNum: (i, n) => `المستوى ${i} من ${n}`,
    winTitle: (last) => (last ? "لقد أنهيت كل المستويات!" : "أحسنت!"),
    winText: (n, best, perfect) => perfect
      ? `برنامج مثالي: ${countAr(n, KUTAL)}، وهذا أقصر حل.`
      : `حللته باستخدام ${countAr(n, KUTAL_GHAYR_MARFU)}. يمكن حله باستخدام ${countAr(best, KUTAL_GHAYR_MARFU)}: هل تكتشف كيف؟`,
    emptyCode: "// برنامجك فارغ حاليًا.\n",
    emptyPython: "# برنامجك فارغ حاليًا.\n",
    departBtn: "البرنامج الأصلي",
    departRestored: "عاد البرنامج المعطوب. شغّله واكتشف ما الخطأ.",
    homeEyebrow: "تعلّم البرمجة بالكتل",
    homeIntro: "اختر بطلك. في كل لعبة تركّب كتل لتعطيه أوامر: تقدّم، استدر، كرّر، قرّر.",
    play: "العب",
    continue: "تابع",
    progress: (d, n) => `${d} / ${n} مستويات مكتملة`,
    cardLabel: (title, d, n) => `${title}: ${d} من ${n} مستويات مكتملة`,
    language: "اللغة",
    parcoursSection: "اتبع مسارًا",
    parcoursIntro: "مستويات مختارة من عدة عوالم، بالترتيب الصحيح.",
    universSection: "كل العوالم",
    parcoursEyebrow: "مسار",
    parcoursProgress: (d, n) => `${d} / ${n} خطوات مكتملة`,
    parcoursLabel: (titre, i, n) => `مسار ${titre} · الخطوة ${i} من ${n}`,
    backParcours: "→ المسار",
    nextStep: "الخطوة التالية",
    winParcours: "اكتمل المسار، أحسنت!",
    stepDone: "مكتملة",
    start: "ابدأ",
    notions: { sequence: "التسلسل", orientation: "الاستدارة", duree: "مدة النغمات", boucle: "الحلقة", motif: "النمط المتكرر", action: "الفعل", condition: "الشرط", imbrication: "الشروط المتداخلة", parallele: "في الوقت نفسه", etat: "الآلات الموسيقية", creation: "الإبداع الحر", debogage: "تصحيح الأخطاء", variable: "متغيّر", fonction: "دالة", logique: "المنطق", calcul: "الحساب", algorithme: "خوارزمية", evenement: "حدث", son: "صوت" },
    creer: {
      carte: { titre: "ابنِ متاهة", accroche: "ارسم متاهتك بنفسك، وحلّها بالكتل، وشاركها مع صديق.", bouton: "أنشئ" },
      titre: "ابنِ متاهة",
      intro: "ارسم متاهة ثم حلّها بنفسك بالكتل. إذا خرج برنامجك منها تحصل على رابط للمشاركة: يستطيع صديق أن يلعب متاهتك!",
      grilleLabel: "محرّر المتاهة: انقر أو اسحب للرسم",
      outils: { mur: "جدار", chemin: "طريق", depart: "بداية", sortie: "مخرج" },
      vider: "امسح الكل",
      taille: "الحجم", directionTitre: "اتجاه البداية", max: "حدّ الكتل (0 = بلا حد)", blocsTitre: "الكتل المتاحة",
      blocsNoms: { avancer: "تدحرج", gauche: "استدر يسارًا", droite: "استدر يمينًا", repeter: "كرّر", jusqua: "كرّر حتى المخرج", si: "إذا", sinon: "إذا / وإلا" },
      aleatoire: "متاهة عشوائية", murs: "كلها جدران",
      tester: "اختبر متاهتي",
      retour: "→ العودة إلى المحرّر",
      erreurs: { taille: "هذه المتاهة غير صالحة.", departSortie: "ضع بداية واحدة ومخرجًا واحدًا بالضبط.", chemin: "لا يمكن الوصول إلى المخرج من البداية: افتح طريقًا!", outils: "أبقِ على الأقل كتلة «تدحرج»." },
      partage: { titre: (n) => `تعمل متاهتك بـ ${countAr(n, KUTAL_GHAYR_MARFU)}!`, texte: "شارك هذا الرابط: سيحاول صديقك تحسين عدد كتلك.", lien: "رابط متاهتك", copier: "انسخ الرابط", copie: "تم النسخ!" },
      invalide: "هذا الرابط ليس متاهة صالحة.",
    },
    son: { actif: "الصوت مفعّل", coupe: "الصوت مكتوم" },
    versionTest: "نسخة تجريبية",
    lire: "اقرأ بصوت عالٍ",
    mode: { titre: "نمط العرض", images: "صور", mixte: "صور وكلمات", mots: "كلمات" },
    credits: { titre: "الشكر والتراخيص", intro: "يستخدم BlockHeroes محتوى صنعه آخرون. هنا ما هو، ومن صنعه، وبأي ترخيص يُستخدم.", lien: "الشكر", par: "من إعداد", licence: "الترخيص", fichiers: "الملفات المستخدمة", usages: { voix: "أصوات القراءة بصوت عالٍ (وضع الصور)، مولَّدة بواسطة Piper: صوت فرنسي من قاعدة SIWIS (جامعة إدنبرة)، وصوت ألماني لثورستن مولر، وصوت إنجليزي من LJ Speech لكيث إيتو.", editeur: "محرّر الكتل (الشيفرة دون تعديل).", police: "خط الواجهة.", sons: "عيّنات صوتية لاستوديو الموسيقى: بيانو وإكسيليفون وطبول ومثلث وجرس البقرة (مقتطعة ومعايَرة ومحوّلة إلى MP3).", guitare: "عيّنات غيتار لاستوديو الموسيقى (مقتطعة ومعايَرة ومحوّلة إلى MP3).", bruitages: "أصوات الحيوانات والطبيعة للاستوديو الحرّ (مقتطعة ومعايَرة ومحوّلة إلى MP3). مؤلف كل صوت وترخيصه مذكوران أدناه.", personnages: "صور الأبطال والأشرار في الألعاب، مستخدمة بإذن من techeroes gGmbH (جميع الحقوق محفوظة)." } },
    profils: { joueur: "اللاعب", invite: "ضيف", nouveau: "+ لاعب جديد…", prenom: "اسم اللاعب؟", effacer: "حذف هذا اللاعب", confirmeInvite: () => `مسح تقدّم الضيف؟`, confirmeSupprimer: (nom) => `حذف اللاعب «${nom}» وتقدّمه؟` },
    ecouter: "استمع إلى النموذج",
    sonCode: { note: "playNote", bruitage: "playSound" },
  },
  // libellés de tous les blocs : communs, puis vocabulaire de chaque jeu (blocs maison et blocs officiels de Blockly)
  blocs: {
    communs: {
      start: "عند النقر على %1", flag: "العلم الأخضر", startHelp: "البرنامج يبدأ من هنا.",
      left: "استدر يسارًا ↺", leftHelp: "يستدير ربع دورة إلى اليسار.",
      right: "استدر يمينًا ↻", rightHelp: "يستدير ربع دورة إلى اليمين.",
      repeat: "كرّر %1 مرات %2 %3", repeatHelp: "ينفّذ الكتل التي بداخله هذا العدد من المرات.",
      untilHelp: "ينفّذ الكتل التي بداخله حتى يصل البطل إلى بيته.",
      if: "إذا %1 إذن %2 %3", ifHelp: "ينفّذ الكتل التي بداخله فقط إذا كان الشرط صحيحًا.",
      ifElse: "إذا %1 إذن %2 %3 وإلا %4 %5", ifElseHelp: "يختار بين مجموعتين من الكتل حسب الشرط.",
      atGoal: "عند الهدف", conditionHelp: "اختبار صحيح أو خطأ حول البطل والخريطة، يُوصَل بكتلة «إذا» أو بحلقة.",
      jouerNote: "اعزف النغمة %1", jouerNoteAide: "يعزف نغمة من السلم الموسيقي.",
      notes: { do: "دو", re: "ري", mi: "مي", fa: "فا", sol: "صول", la: "لا", si: "سي", do2: "دو مرتفعة" },
      bruitage: "شغّل الصوت %1", bruitageAide: "يشغّل مؤثرًا صوتيًا قصيرًا.",
      bruits: { bip: "صوت تنبيه", succes: "نجاح", erreur: "خطأ", piece: "عملة", sifflet: "صفارة" },
    },
    crabe: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم السلطعون" },
      avancer: "تقدّم",
      avancerAide: "يتقدّم السلطعون مربعًا واحدًا.",
      jusqua: "كرّر حتى البيت",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["صدفة هنا", "coquillage"]],
      actions: { ramasser: { label: "التقط الصدفة", tooltip: "يلتقط الصدفة الموجودة في مربع السلطعون." } },
    },
    labo: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم السلطعون" },
      avancer: "تقدّم",
      avancerAide: "يتقدّم السلطعون مربعًا واحدًا.",
      jusqua: "كرّر حتى البيت",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["صدفة هنا", "coquillage"]],
      actions: { ramasser: { label: "التقط الصدفة", tooltip: "يلتقط الصدفة الموجودة في مربع السلطعون." } },
    },
    dragon: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم التنين" },
      avancer: "طِر",
      avancerAide: "يطير التنين مربعًا واحدًا إلى الأمام مباشرة.",
      jusqua: "كرّر حتى العش",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["فانوس أمامك", "lanterne"]],
      actions: { souffler: { label: "انفث النار", tooltip: "يشعل الفانوس الموجود أمام التنين مباشرة." } },
    },
    football: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "خطة جديدة" },
      avancer: "راوغ",
      avancerAide: "يتقدّم اللاعب مربعًا واحدًا بالكرة.",
      jusqua: "كرّر حتى الهدف",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["المرمى أمامك", "but"], ["زميل أمامك", "coequipier"]],
      actions: {
        passer: { label: "مرّر الكرة", tooltip: "يمرّر الكرة إلى الزميل الموجود أمامه مباشرة، فيعيدها إليه." },
        tirer: { label: "سدّد نحو المرمى", tooltip: "يسدّد إلى الأمام مباشرة: ينجح ذلك إذا كان المرمى على خط مستقيم دون أي عائق." },
      },
    },
    espace: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم المركبة" },
      avancer: "طِر",
      avancerAide: "تطير المركبة مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى الالتحام",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["بلّورة هنا", "cristal"], ["لغم أمامك", "mine"]],
      actions: { ramasser: { label: "اجمع البلّورة", tooltip: "تجمع البلّورة الموجودة في مربع المركبة." } },
    },
    musique: {
      note: "اعزف النغمة %1 لمدة %2", noteAide: "يعزف نغمة بالآلة المختارة.",
      son: "اعزف %1 لمدة %2", sonAide: "يعزف صوت طبل.",
      silence: "صمت لمدة %1", silenceAide: "لا يعزف شيئًا طوال هذه المدة.",
      instrument: "الآلة %1", instrumentAide: "يختار الآلة للنغمات التالية في هذا المسار.",
      notes: { sol_grave: "صول منخفضة", la_grave: "لا منخفضة", si_grave: "سي منخفضة", do: "دو", re: "ري", mi: "مي", fa: "فا", sol: "صول", la: "لا", si: "سي", do_aigu: "دو مرتفعة" },
      sons: { boum: "بوم (الطبل الكبير)", tchak: "تشاك (طبل الإيقاع)", tss: "تسس (الصنج)", clap: "تصفيق", triangle: "مثلث", cloche: "جرس البقرة" },
      instruments: { piano: "بيانو", synthe: "مُركِّب صوتي", xylophone: "إكسيليفون", basse: "باص", guitare: "غيتار" },
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "أنشئ النمط", UNNAMED_KEY: "لحني" },
      effet: "اعزف الصوت %1", effetAide: "يعزف صوت حيوان أو صوتًا من الطبيعة. يُعزف كاملًا، بطول التسجيل نفسه.", effets: { chat: "قطة (مواء)", chien: "كلب (نباح)", coq: "ديك (صياح)", mouton: "خروف (ثغاء)", cheval: "حصان (صهيل)", cochon: "خنزير (قرقرة)", oiseau: "عصفور (زقزقة)", grenouille: "ضفادع (نقيق)", loup: "ذئب (عواء)", pluie: "مطر", vent: "ريح", vagues: "بحر (أمواج)", orage: "عاصفة (رعد)", feu: "نار (طقطقة)", ruisseau: "جدول", pet: "صوت مضحك (بررر!)" },
      tempo: "السرعة %1", tempoAide: "يغيّر سرعة النوتات التالية.", tempos: { lent: "بطيئة", normal: "عادية", rapide: "سريعة", tres_rapide: "سريعة جدًا" },
      transposer: "انقل النوتات بمقدار %1 نصف نغمة", transposerAide: "يرفع (+) أو يخفض (−) كل النوتات التالية: 12 نصف نغمة تساوي أوكتافًا.",
      volume: "مستوى الصوت %1", volumeAide: "يغيّر مستوى صوت النوتات التالية.", volumes: { doux: "خافت", normal: "عادي", fort: "عالٍ" },
      accord: "العزف في الوقت نفسه", accordAide: "النوتات والأصوات بداخله تبدأ معًا: وتر.",
      durees: { "0.25": "¼ نبضة", "0.5": "½ نبضة", 1: "نبضة واحدة", 2: "نبضتان", 3: "3 نبضات", 4: "4 نبضات", 8: "8 نبضات" },
    },
    atelier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Jim" },
      avancer: "امشِ",
      avancerAide: "يمشي Jim مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى طاولة العمل",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["برغي مرتخٍ هنا", "vis"], ["دائرة قصيرة أمامك", "court_circuit"]],
      actions: {
        visser: { label: "شدّ البرغي", tooltip: "يشدّ البرغي المرتخي في مربع Jim." },
      },
    },
    convoi: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم المجموعة" },
      avancer: "امشِ",
      avancerAide: "يمشي T-Fox مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى الملجأ",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["صديق هنا", "ami"], ["حاجز أمامك", "barricade"]],
      actions: {
        aider: { label: "ساعد الصديق", tooltip: "يساعد الصديق الواقف في مربع T-Fox." },
      },
    },
    mira: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Mira شكلًا" },
      avancer: "امشِ",
      avancerAide: "تمشي Mira مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى القلم",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["نموذج هنا", "modele"], ["عائق أمامك", "obstacle"]],
      actions: {
        peindre: { label: "لوّن المربع", tooltip: "يلوّن المربع الذي تقف عليه Mira." },
      },
    },
    coffre: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Matheo" },
      avancer: "امشِ",
      avancerAide: "يمشي Matheo مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى الخزنة",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["رقم هنا", "chiffre"], ["رقم زوجي", "pair"], ["رقم فردي", "impair"], ["رقم 5 أو أكبر", "grand"], ["اكتمل المجموع", "assez"]],
      actions: {
        noter: { label: "دوّن الرقم", tooltip: "يضيف رقم هذا المربع إلى المجموع (مرة واحدة فقط)." },
      },
    },
    detecteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Anna" },
      avancer: "تصفّح",
      avancerAide: "تنتقل Anna إلى الرسالة التالية.",
      jusqua: "كرّر حتى نهاية الموجز",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["بلا مصدر", "sans_source"], ["منتشرة كثيرًا", "tres_partage"]],
      actions: {
        signaler: { label: "بلّغ عن الرسالة", tooltip: "يبلّغ أن الرسالة في مربع Anna كاذبة." },
      },
    },
    cuisine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "اكتب وصفة" },
      avancer: "امشِ",
      avancerAide: "يمشي Goki مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى الطاولة",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["طعام صحي هنا", "sain"], ["وجبة سريعة هنا", "malbouffe"]],
      actions: {
        prendre: { label: "خذ الطعام", tooltip: "يضع الطعام الموجود في مربع Goki على الصينية." },
      },
    },
    labyrinthe: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم John-Bot" },
      avancer: "تدحرج",
      avancerAide: "يتدحرج John-Bot مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى المخرج",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"]],
      actions: {  },
    },
    usine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Jim" },
      avancer: "تقدّم",
      avancerAide: "يتقدّم السير.",
      jusqua: "كرّر حتى نهاية السير",
      conditions: [["قطعة حمراء", "rouge"], ["قطعة كبيرة", "grande"], ["قطعة مكسورة", "casse"]],
      actions: {
        garder: { label: "أبقِ القطعة", tooltip: "يرسل القطعة إلى صندوق «أبقِ»." },
        rejeter: { label: "استبعد القطعة", tooltip: "يرسل القطعة إلى صندوق المرفوضات." },
      },
      start: "%1 لكل قطعة",
      startHelp: "تعمل الكتل أدناه مرة واحدة لكل قطعة تصل إلى Jim.",
    },
    defense: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Farah" },
      avancer: "تحرّك",
      avancerAide: "تتحرك Farah.",
      jusqua: "كرّر حتى نهاية المباراة",
      conditions: [["لاعب في مساري", "ennemi_ici"], ["لاعب في الأعلى", "ennemi_haut"], ["لاعب في الأسفل", "ennemi_bas"], ["نفدت الكرات", "balles_vides"]],
      actions: {
        monter: { label: "اصعد", tooltip: "تنتقل Farah إلى المسار الأعلى." },
        descendre: { label: "انزل", tooltip: "تنتقل Farah إلى المسار الأسفل." },
        tirer: { label: "سدّد", tooltip: "تسدّد نحو أقرب لاعب في مسار Farah (مرة واحدة في الدور)." },
        recharger: { label: "أعد التعبئة", tooltip: "يملأ كرات Farah من جديد (يُحسب تسديدة الدور)." },
      },
      start: "%1 في كل دور",
      startHelp: "تعمل الكتل أدناه مرة واحدة في كل دور من المباراة.",
    },
    metier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Maya" },
      avancer: "انسج",
      avancerAide: "تنسج Maya.",
      jusqua: "كرّر حتى يكتمل النسيج",
      conditions: [["الخيط ملوّن", "colore"], ["الجار الأيسر ملوّن", "colore_gauche"], ["الجار الأيمن ملوّن", "colore_droite"]],
      actions: {
        colorer: { label: "لوّن الخيط", tooltip: "سيكون الخيط ملوّنًا في الصف التالي." },
        decolorer: { label: "أزل لون الخيط", tooltip: "لن يكون الخيط ملوّنًا في الصف التالي." },
      },
      start: "%1 لكل خيط",
      startHelp: "تعمل الكتل أدناه لكل خيط في الصف وفي كل جيل.",
    },
    course: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Ronney" },
      avancer: "اركض",
      avancerAide: "يركض Ronney مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى الهدف",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["خطر أمامك", "danger_devant"]],
      actions: {
        attendre: { label: "انتظر", tooltip: "يبقى Ronney ساكنًا لخطوة واحدة (تتقدم Atalanta)." },
      },
    },
    semaine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Goki يومًا" },
      avancer: "تابع",
      avancerAide: "يستمر اليوم.",
      jusqua: "كرّر حتى نهاية الأسبوع",
      conditions: [["طاقة منخفضة", "energie_basse"], ["طاقة مرتفعة", "energie_haute"], ["اليوم الأخير", "dernier_jour"]],
      actions: {
        manger: { label: "كُل", tooltip: "يأكل Goki: +2 طاقة. يستهلك إحدى خانات اليوم الثلاث." },
        dormir: { label: "نَم", tooltip: "يرتاح Goki: +3 طاقة. يستهلك خانة واحدة." },
        sport: { label: "مارس الرياضة", tooltip: "يمارس Goki الرياضة: −4 طاقة، +1 لياقة. يحتاج إلى 4 طاقة على الأقل. يستهلك خانة واحدة." },
      },
      start: "%1 كل يوم",
      startHelp: "تعمل الكتل أدناه مرة واحدة في اليوم.",
    },
    circuit: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "برمجة اللوحة" },
      avancer: "تابع",
      avancerAide: "تستمر الدورة.",
      jusqua: "كرّر حتى تنتهي الدورات",
      conditions: [["الزر مضغوط", "bouton_appuye"], ["الجو مظلم", "il_fait_nuit"], ["الصمام مضاء", "led_allumee"]],
      actions: {
        allumer_led: { label: "أضئ الصمام", tooltip: "يوصل التيار إلى الصمام: يبقى مضاءً حتى تطفئه." },
        eteindre_led: { label: "أطفئ الصمام", tooltip: "يقطع التيار عن الصمام." },
        sonner: { label: "شغّل الجرس", tooltip: "يرنّ الجرس في هذه الدورة فقط." },
      },
    },
    jumeaux: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم التوأمين" },
      avancer: "اركض",
      avancerAide: "يركض البطل مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى يصل كلاهما إلى الهدف",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["أنا Ronney", "moi_ronney"], ["أنا Farah", "moi_farah"], ["أنا على لوحة", "plaque_ici"], ["صديقي عند الهدف", "ami_au_but"], ["صديقي على لوحة", "ami_sur_plaque"]],
      actions: {
        attendre: { label: "انتظر", tooltip: "يبقى البطل ساكنًا في هذا الدور." },
      },
      start: "%1 في كل دور",
      startHelp: "تعمل الكتل أدناه في كل دور، أولًا لـRonney ثم لـFarah.",
    },
    chanteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم John-Bot أغنية" },
      avancer: "تدحرج",
      avancerAide: "يتدحرج John-Bot مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى المسرح",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["مربع ذهبي هنا", "doree"], ["عائق أمامك", "obstacle"]],
      actions: {  },
    },
    monnaie: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Lina" },
      avancer: "امشِ",
      avancerAide: "تمشي Lina مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى المنضدة",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["قطعة نقدية هنا", "piece"], ["القطعة لا تتجاوز السعر", "rentre"], ["قطعة صغيرة هنا", "centimes"], ["المبلغ مضبوط", "paye"]],
      actions: { prendre: { label: "خذ القطعة", tooltip: "يضيف القطعة النقدية أو الورقة التي في هذا المربع إلى ما تدفعه Lina." } },
    },
    aimants: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Ferro" },
      avancer: "تقدّم",
      avancerAide: "يتقدّم Ferro مربعًا واحدًا.",
      jusqua: "كرّر حتى المحطة",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["حديد أو فولاذ هنا", "metal"], ["مغناطيس أمامك", "aimant"], ["قطب معاكس أمامك", "oppose"]],
      actions: {
        attirer: { label: "اجذب الشيء", tooltip: "يجذب المغناطيس الشيء الموجود في مربع Ferro إذا كان من الحديد أو الفولاذ." },
        retourner: { label: "اقلب المغناطيس", tooltip: "يغيّر القطب المتجه إلى الأمام: يصير الشمال جنوبًا، والجنوب شمالًا." },
      },
    },
    squelettes: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "ركّب" },
      avancer: "تابع",
      avancerAide: "ينتقل إلى العظمة التالية.",
      jusqua: "كرّر حتى يكتمل الهيكل",
      conditions: [],
      actions: {
        crane: { label: "ضع الجمجمة", tooltip: "الجمجمة تحمي الدماغ." },
        vertebre: { label: "ضع فقرة", tooltip: "الفقرات، الواحدة خلف الأخرى، تكوّن العمود الفقري، وذيل كثير من الحيوانات." },
        cote: { label: "ضع الأضلاع", tooltip: "الأضلاع تحمي القلب والرئتين. عند السمكة هي أشواك رفيعة." },
        bras: { label: "ضع ذراعًا (قائمة أمامية)", tooltip: "طرف أمامي: ذراع عند الإنسان والقرد، وقائمة أمامية عند السلحفاة." },
        jambe: { label: "ضع ساقًا (قائمة خلفية)", tooltip: "طرف خلفي: ساق عند الإنسان والقرد، وقائمة خلفية عند السلحفاة." },
        nageoire: { label: "ضع زعنفة", tooltip: "السمكة تسبح بالزعانف، لا بالأرجل." },
        carapace: { label: "ضع الدرع", tooltip: "السلحفاة: درع ملتحم بالأضلاع والعمود الفقري. السلطعون: درع صلب هو هيكله، من الخارج." },
        pince: { label: "ضع كلّابة", tooltip: "كلّابتا السلطعون جزء من هيكله الخارجي." },
        patte: { label: "ضع رجلًا مفصلية", tooltip: "للسلطعون ثماني أرجل مفصلية مغطاة بغلاف صلب." },
      },
    },
    prehistoire: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Oka" },
      avancer: "امشِ",
      avancerAide: "يمشي Oka مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى الكهف",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["صوّان هنا", "silex"], ["حطب هنا", "bois"], ["توت هنا", "baies"], ["موقد هنا", "foyer"], ["جدار للرسم هنا", "paroi"]],
      actions: {
        ramasser: { label: "التقط", tooltip: "يلتقط ما في مربع Oka: صوّانًا أو حطبًا أو توتًا." },
        allumer: { label: "أشعل النار", tooltip: "في الموقد: يضرب Oka الصوّان بحجر، فيشعل الشرر الحطب (تحترق قطعة واحدة)." },
        peindre: { label: "ارسم على الجدار", tooltip: "يرسم حيوانًا على جدار الكهف بتراب ملوّن." },
      },
    },
    donjon: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "علّم Tilo" },
      avancer: "تقدّم",
      avancerAide: "يتقدّم Tilo مربعًا واحدًا إلى الأمام.",
      jusqua: "كرّر حتى البوابة",
      conditions: [["طريق أمامك", "devant"], ["طريق على اليسار", "gauche"], ["طريق على اليمين", "droite"], ["وحش أمامك", "monstre"], ["باب مقفل أمامك", "porte"], ["صندوق هنا", "coffre"], ["رافعة هنا", "levier"]],
      actions: {
        ouvrir: { label: "افتح", tooltip: "يفتح الصندوق الذي في مربع Tilo (فيه مفتاح مخبّأ)، أو الباب الذي أمامه بمفتاح." },
        frapper: { label: "لوّح بالسيف", tooltip: "يلمس Tilo الوحش الذي أمامه بسيفه الخشبي، فيهرب الوحش." },
        activer: { label: "اسحب الرافعة", tooltip: "على رافعة: ترفع كل الشبكات الحديدية في القلعة." },
      },
    },
  },
  // textes de chaque jeu (titre, libellés des blocs, noms des fonctions JavaScript, messages)
  jeux: {
    crabe: {
      titre: "السلطعون المبرمج",
      accroche: "قُد السلطعون عبر الشعاب المرجانية إلى شقائق النعمان البحرية، والتقط الأصداف في طريقك.",
      notions: ["التسلسل", "الحلقات", "الشروط"],
      page: {
        eyebrow: "السلطعون المبرمج · مهمة برمجة",
        headline: "برمج السلطعون",
        intro: "ضع كتل تحت العلم الأخضر، ثم شغّل برنامجك: السلطعون ينفّذ أوامرك واحدًا تلو الآخر.",
        canvasLabel: "الشعاب المرجانية: السلطعون وطريقه وشقائق النعمان البحرية",
      },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "pickUpShell();" },
        arrivee: "isHome()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", coquillage: "shellHere()" },
      },
      messages: {
        running: "السلطعون ينفّذ برنامجك…",
        reset: "عاد السلطعون إلى نقطة البداية.",
        win: "أحسنت، وصل السلطعون إلى بيته!",
        crash: "آخ! اصطدم السلطعون بالمرجان. انظر أين كان عندما توقّف.",
        actionfail: "لا توجد صدفة لالتقاطها في هذا المربع.",
        short: "توقّف السلطعون قبل أن يصل إلى شقائق النعمان. هناك كتل ناقصة، أو أنها ليست بالترتيب الصحيح.",
        targets: (left) => `وصل السلطعون إلى بيته، لكن بقيت ${countAr(left, ["صدفة واحدة", "صدفتان", "صدفات", "صدفة"])} دون التقاط.`,
      },
    },
    labo: {
      titre: "مختبر الكتل",
      accroche: "جرّب كتل Blockly الرسمية واحدة تلو الأخرى: الحلقات والمنطق والأعداد والمتغيرات والإجراءات والقوائم.",
      notions: ["حلقات", "منطق", "متغيرات", "إجراءات"],
      page: {
        eyebrow: "مختبر الكتل · منصة التجربة",
        headline: "جرّب الكتل",
        intro: "كل مستوى يقدّم كتلة رسمية واحدة. اسحبها إلى برنامجك ثم شغّله.",
        canvasLabel: "الشعاب التجريبية: السلطعون وطريقه وشقائق النعمان البحرية",
      },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "pickUpShell();" },
        arrivee: "isHome()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", coquillage: "shellHere()" },
      },
      messages: {
        running: "السلطعون ينفّذ برنامجك…",
        reset: "عاد السلطعون إلى نقطة البداية.",
        win: "أحسنت، وصل السلطعون إلى بيته!",
        crash: "آخ! اصطدم السلطعون بالمرجان. انظر أين كان عندما توقّف.",
        actionfail: "لا توجد صدفة لالتقاطها في هذا المربع.",
        short: "توقّف السلطعون قبل أن يصل إلى شقائق النعمان. هناك كتل ناقصة، أو أنها ليست بالترتيب الصحيح.",
        targets: (left) => `وصل السلطعون إلى بيته، لكن بقيت ${countAr(left, ["صدفة واحدة", "صدفتان", "صدفات", "صدفة"])} دون التقاط.`,
      },
    },
    dragon: {
      titre: "التنين الصغير",
      accroche: "طِر بالتنين الصغير عائدًا إلى عشه، وأشعل كل الفوانيس بأنفاسه النارية.",
      notions: ["التسلسل", "الحلقات", "الشروط", "الفعل أمامه"],
      page: {
        eyebrow: "التنين الصغير · مهمة برمجة",
        headline: "برمج التنين",
        intro: "ضع كتل تحت العلم الأخضر: التنين يطير ويستدير وينفث النار ليشعل الفوانيس قبل أن يعود طائرًا إلى عشه.",
        canvasLabel: "سماء التنين: الجبال والفوانيس وعشه",
      },
      code: {
        appels: { avancer: "fly();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", souffler: "breatheFire();" },
        arrivee: "atNest()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", lanterne: "lanternAhead()" },
      },
      messages: {
        running: "التنين ينفّذ برنامجك…",
        reset: "عاد التنين إلى نقطة البداية.",
        win: "أحسنت، عاد التنين إلى عشه!",
        crash: "آخ! اصطدم التنين بشيء ما. لا يستطيع الطيران عبر الجبال أو الفوانيس.",
        actionfail: "نفث التنين النار في الفراغ: لا يوجد فانوس أمامه مباشرة.",
        short: "توقّف التنين قبل أن يصل إلى عشه. هناك كتل ناقصة، أو أنها ليست بالترتيب الصحيح.",
        targets: (left) => `عاد التنين إلى عشه، لكن بقي ${countAr(left, ["فانوس واحد", "فانوسان", "فوانيس", "فانوسًا"])} دون إضاءة.`,
      },
    },
    football: {
      titre: "كرة القدم",
      accroche: "راوغ المدافعين، ومرّر الكرة إلى زملائك، وسجّل هدفًا بالتسديد نحو المرمى.",
      notions: ["التسلسل", "الحلقات المتداخلة", "الشروط", "الرؤية البعيدة"],
      page: {
        eyebrow: "كرة القدم · مهمة برمجة",
        headline: "برمج اللاعب",
        intro: "ضع كتل تحت العلم الأخضر: اللاعب يراوغ ويستدير ويمرّر ويسدّد عندما يرى المرمى.",
        canvasLabel: "الملعب: اللاعب والمدافعون والزملاء والمرمى",
      },
      code: {
        appels: { avancer: "dribble();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", passer: "passBall();", tirer: "shoot();" },
        arrivee: "goalScored()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", but: "goalInSight()", coequipier: "teammateInSight()" },
      },
      messages: {
        running: "اللاعب ينفّذ برنامجك…",
        reset: "عاد اللاعب إلى نقطة ضربة البداية.",
        win: "جووول! هدف رائع! أحسنت اللعب!",
        crash: "آخ! اصطدم اللاعب بمدافع أو خرج من الملعب.",
        actionfail: "ضاعت! الكرة تسير بخط مستقيم: يجب أن يكون الزميل أو المرمى أمامه على خط مستقيم دون أي عائق.",
        short: "انتهت المباراة، لكن اللاعب لم يسجّل. هناك كتل ناقصة، أو أنها ليست بالترتيب الصحيح.",
        targets: (left) => `هدف! لكن بقي ${countAr(left, ["زميل واحد", "زميلان", "زملاء", "زميلًا"])} دون تمريرة.`,
      },
    },
    espace: {
      titre: "مهمة الفضاء",
      accroche: "قُد المركبة الصغيرة بين الكويكبات لتصل إلى الروبوت، واجمع البلّورات وتجنّب الألغام.",
      notions: ["التسلسل", "الحلقات", "الشروط", "تصحيح الأخطاء"],
      page: {
        eyebrow: "مهمة الفضاء · مهمة برمجة",
        headline: "برمج المركبة",
        intro: "ركّب الكتل تحت العلم الأخضر: تطير المركبة الصغيرة وتستدير وتجمع البلّورات لتصل إلى الروبوت الذي ينتظرها، دون أن تلمس كويكبًا أو لغمًا.",
        canvasLabel: "الفضاء: المركبة والكويكبات والألغام والبلّورات والروبوت",
      },
      code: {
        appels: { avancer: "flyForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "collectCrystal();" },
        arrivee: "isDocked()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", cristal: "crystalHere()", mine: "mineAhead()" },
      },
      messages: {
        running: "المركبة تنفّذ برنامجك…",
        reset: "عادت المركبة إلى نقطة البداية.",
        win: "أحسنت، تم إنقاذ الروبوت!",
        crash: "بوم! اصطدمت المركبة بكويكب أو بلغم. انظر أين كانت عندما توقّفت.",
        actionfail: "لا توجد بلّورة لجمعها في هذا المربع.",
        short: "توقّفت المركبة قبل أن تصل إلى الروبوت. هناك كتل ناقصة، أو أنها ليست بالترتيب الصحيح.",
        targets: (left) => `تم إنقاذ الروبوت، لكن بقيت ${countAr(left, ["بلّورة واحدة", "بلّورتان", "بلّورات", "بلّورة"])} دون جمع.`,
      },
    },
    musique: {
      titre: "استوديو الموسيقى",
      accroche: "ألّف موسيقى بالكتل: نغمات وطبول وآلات موسيقية، وعدة مسارات تعزف معًا.",
      notions: ["التسلسل", "الحلقات", "المسارات المتوازية"],
      page: {
        eyebrow: "استوديو الموسيقى · مهمة برمجة",
        headline: "ألّف موسيقاك",
        intro: "كل كتلة تعزف نغمة أو صوتًا، واحدًا بعد الآخر. عدة كتل «العلم الأخضر» تعزف في الوقت نفسه، مثل الموسيقيين في الفرقة.",
        canvasLabel: "النوتة الموسيقية: صف لكل مسار، ولون لكل نغمة",
      },
      code: { quand: "whenFlagClicked", note: "playNote", son: "playSound", silence: "rest", instrument: "setInstrument", tempo: "sorea", transposer: "naql", volume: "sawt", accord: "maan", effet: "sawt" },
      messages: {
        model: "استمع إلى النموذج",
        modelPlaying: "استمع جيدًا إلى النموذج…",
        running: "موسيقاك تُعزف…",
        reset: "توقّفت الموسيقى.",
        win: "أحسنت، هذا بالضبط هو المطلوب!",
        winLibre: "تأليف جميل!",
        vide: "موسيقاك فارغة: أضف كتل تحت العلم الأخضر.",
        tropDeBlocs: (max) => `يمكنك استخدام ${countAr(max, KUTAL_GHAYR_MARFU)} على الأكثر. ابحث عمّا يتكرر!`,
        tropLong: "موسيقاك طويلة جدًا: استخدم تكرارات أقل.",
        court: (manque) => `يجب أن تدوم موسيقاك 8 نبضات على الأقل: بقي ${countAr(manque, NABADAT)}.`,
        pistes: (attendues, jouees) => `يجب أن يعزف في الوقت نفسه ${countAr(attendues, ["مسار واحد", "مساران", "مسارات", "مسارًا"])}، وموسيقاك فيها ${countAr(jouees, ["مسار واحد", "مساران", "مسارات", "مسارًا"])}. أضف كتلة «عند النقر على العلم الأخضر».`,
        note: (i, attendu, joue) => `النغمة ${ordinalAr(i)} يجب أن تكون ${attendu}، وموسيقاك تعزف ${joue}.`,
        manque: (i, attendu) => `هناك شيء ناقص: النغمة ${ordinalAr(i)} يجب أن تكون ${attendu}.`,
        enTrop: (i) => `توجد نغمات زائدة ابتداءً من النغمة ${ordinalAr(i)}.`,
        instrument: (nom) => `النغمات صحيحة، لكن يجب أن يُعزف هذا المسار بآلة: ${nom}.`,
        unePiste: "أحد المسارات لا يطابق النموذج. ",
        silenceNom: "صمت",
        pendant: (nom, duree) => `${nom} (${duree})`,
        vide2: "ستظهر موسيقاك هنا",
        piste: (i) => `${i}`,
        pasDeSon: "الصوت غير متاح على هذا الجهاز، لكن النوتة الموسيقية ما زالت معروضة.",
      },
    },
    studio: {
      titre: "الاستوديو الحرّ",
      accroche: "ألّف ما تشاء: كل النوتات والطبول والآلات والسرعة ومستوى الصوت والأوتار هنا.",
      notions: ["إبداع حرّ", "تسلسلات", "بالتوازي"],
      page: {
        eyebrow: "الاستوديو الحرّ · إبداع",
        headline: "ألّف بحرّية",
        intro: "لا توجد مهمة هنا: ركّب الكتل كما تشاء. عدّة كتل «العلم الأخضر» تعزف معًا، و«العزف في الوقت نفسه» يصنع الأوتار.",
        canvasLabel: "النوتة: سطر لكل مسار، ولون لكل نوتة",
      },
      messages: { libreJoue: "تم العزف! غيّر مقطوعتك واعزفها من جديد." },
    },
    atelier: {
      titre: "ورشة Jim",
      accroche: "ساعد Jim على إصلاح الآلة: شدّ كل برغي مرتخٍ واحذر أخطاء Buggster.",
      notions: ["التسلسل", "تصحيح الأخطاء", "الدوال"],
      page: {
        eyebrow: "ورشة Jim · مهمة برمجة",
        headline: "برمج Jim",
        intro: "ضع الكتل تحت العلم الأخضر: يمشي Jim بجانب الآلة ويشدّ البراغي المرتخية ثم يصل إلى طاولة العمل. أفسد Buggster بعض البرامج: ابحث عن الخطأ وأصلحه.",
        canvasLabel: "الورشة: Jim والبراغي المرتخية والدوائر القصيرة وطاولة العمل",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", visser: "tightenScrew();" },
        arrivee: "atWorkbench()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", vis: "looseScrewHere()", court_circuit: "shortCircuitAhead()" },
      },
      messages: {
        running: "Jim ينفّذ برنامجك…",
        reset: "Jim عاد إلى نقطة البداية.",
        win: "أحسنت، تم إصلاح الآلة!",
        crash: "آه! اصطدم Jim بجدار أو بدائرة قصيرة وضعها Buggster.",
        actionfail: "لا يوجد برغي مرتخٍ في هذا المربع.",
        short: "توقف Jim قبل أن يصل إلى طاولة العمل. هناك كتل ناقصة أو أنها ليست بالترتيب الصحيح.",
        targets: (left) => `وصل Jim إلى طاولة العمل، لكن ${countAr(left, ["بقي برغي واحد مرتخيًا", "بقي برغيان مرتخيان", "براغٍ مرتخية", "برغيًا مرتخيًا"])}.`,
      },
    },
    convoi: {
      titre: "القافلة",
      accroche: "قُد أصدقاءك إلى الملجأ: لا يترك T-Fox أحدًا خلفه، حتى لو سدّ Lord Me First الطريق.",
      notions: ["الحلقات", "الشروط", "المتغيرات"],
      page: {
        eyebrow: "القافلة · مهمة برمجة",
        headline: "برمج T-Fox",
        intro: "ضع الكتل تحت العلم الأخضر: يمشي T-Fox ويدور ويساعد كل صديق تأخر، ثم يصل إلى الملجأ. يجب ألا يبقى أحد خلفنا!",
        canvasLabel: "الخريطة: T-Fox والأصدقاء الذين يحتاجون إلى مساعدة وحواجز Lord Me First والملجأ",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", aider: "helpFriend();" },
        arrivee: "atShelter()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", ami: "friendHere()", barricade: "barricadeAhead()" },
      },
      messages: {
        running: "T-Fox ينفّذ برنامجك…",
        reset: "T-Fox عاد إلى نقطة البداية.",
        win: "أحسنت، لم يبقَ أحد خلفنا!",
        crash: "آه! اصطدم T-Fox بجدار أو بحاجز وضعه Lord Me First.",
        actionfail: "لا يوجد صديق لمساعدته في هذا المربع.",
        short: "توقف T-Fox قبل أن يصل إلى الملجأ. هناك كتل ناقصة أو أنها ليست بالترتيب الصحيح.",
        targets: (left) => `وصل T-Fox إلى الملجأ، لكن ${countAr(left, ["بقي صديق واحد", "بقي صديقان", "أصدقاء", "صديقًا"])} خلفه. لا تترك أحدًا!`,
      },
    },
    mira: {
      titre: "ورشة Mira",
      accroche: "ارسم مع سلحفاة Mira: لوّن النموذج مربعًا بعد مربع بأقل عدد من الكتل.",
      notions: ["الحلقات", "الدوال", "التخطيط"],
      page: {
        eyebrow: "ورشة Mira · مهمة برمجة",
        headline: "برمج Mira",
        intro: "ضع الكتل تحت العلم الأخضر: تمشي Mira وتلوّن مربعات النموذج المنقّط ثم تنتهي عند القلم. تندفع Atalanta دون تفكير: خطّط قبل أن تشغّل واستعمل كتلًا قليلة!",
        canvasLabel: "لوحة الرسم: Mira والنموذج المنقّط والمربعات الملوّنة والقلم",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", peindre: "paintSquare();" },
        arrivee: "atPencil()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", modele: "modelHere()", obstacle: "obstacleAhead()" },
      },
      messages: {
        running: "Mira تنفّذ برنامجك…",
        reset: "Mira عادت إلى نقطة البداية.",
        win: "أحسنت، اكتمل الرسم!",
        crash: "آه! اصطدمت Mira بجدار أو بعائق.",
        actionfail: "هذا المربع ليس من النموذج: لا شيء للتلوين هنا.",
        short: "توقفت Mira قبل أن تصل إلى القلم. هناك كتل ناقصة أو أنها ليست بالترتيب الصحيح.",
        targets: (left) => `وصلت Mira إلى القلم، لكن ${countAr(left, ["بقي مربع واحد", "بقي مربعان", "مربعات", "مربعًا"])} من النموذج دون تلوين.`,
      },
    },
    coffre: {
      titre: "خزنة الأرقام",
      accroche: "دوّن الأرقام التي تصادفها وافتح الخزنة: يجب أن يكون المجموع هو الرمز تمامًا.",
      notions: ["الحساب", "الشروط", "المنطق"],
      page: {
        eyebrow: "خزنة الأرقام · مهمة برمجة",
        headline: "برمج Matheo",
        intro: "ضع الكتل تحت العلم الأخضر: يمشي Matheo ويدوّن الأرقام ويصل إلى الخزنة. لا تُفتح الخزنة إلا إذا كان مجموع الأرقام المدوّنة هو الرمز تمامًا. تسد جدران الحماية الخاصة بـ 404-Evil Hacker بعض الممرات.",
        canvasLabel: "ممر الخزنة: Matheo والأرقام وجدران الحماية والخزنة مع مجموعها ورمزها",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", noter: "noteDigit();" },
        arrivee: "atVault()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", chiffre: "digitHere()", pair: "isEven()", impair: "isOdd()", grand: "isFiveOrMore()", assez: "totalReached()" },
      },
      messages: {
        running: "Matheo ينفّذ برنامجك…",
        reset: "Matheo عاد إلى نقطة البداية.",
        win: "أحسنت، فُتحت الخزنة!",
        crash: "آه! اصطدم Matheo بجدار أو بجدار حماية.",
        actionfail: "لا شيء لتدوينه هنا: لا يوجد رقم أو أنك دوّنته من قبل.",
        short: "بقيت الخزنة مغلقة. يجب أن يصل Matheo إليها ومجموعه يساوي الرمز تمامًا.",
        targets: (left) => `بقيت الخزنة مغلقة: المتبقي ${left}.`,
      },
    },
    detecteur: {
      titre: "الكاشف",
      accroche: "تصفّح الموجز وبلّغ فقط عن الرسائل الكاذبة: تحقّق من العلامات قبل أن تتصرف.",
      notions: ["المنطق", "الشروط", "الحلقات"],
      page: {
        eyebrow: "الكاشف · مهمة برمجة",
        headline: "برمج Anna",
        intro: "ضع الكتل تحت العلم الأخضر: تتصفح Anna الرسائل وتبلّغ عن الكاذبة. علامة «؟» تعني بلا مصدر، والسهم يعني منتشرة كثيرًا. احذر: التبليغ عن رسالة صحيحة خطأ!",
        canvasLabel: "الموجز: Anna والرسائل بعلاماتها ونهاية الموجز",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", signaler: "flagMessage();" },
        arrivee: "atEndOfFeed()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", sans_source: "noSource()", tres_partage: "widelyShared()" },
      },
      messages: {
        running: "Anna تنفّذ برنامجك…",
        reset: "Anna عادت إلى نقطة البداية.",
        win: "أحسنت، تم التبليغ عن كل الرسائل الكاذبة!",
        crash: "آه! اصطدمت Anna بجدار أو بشاشة Mr. Brain Thief.",
        actionfail: "لا يجب التبليغ عن هذه الرسالة: لقد بلّغت عن رسالة صحيحة!",
        short: "توقفت Anna قبل نهاية الموجز. هناك كتل ناقصة أو أنها ليست بالترتيب الصحيح.",
        targets: (left) => `وصلت Anna إلى النهاية، لكن أفلتت ${countAr(left, ["رسالة كاذبة واحدة", "رسالتان كاذبتان", "رسائل كاذبة", "رسالة كاذبة"])}.`,
      },
    },
    cuisine: {
      titre: "مطبخ Goki",
      accroche: "املأ الصينية بطعام صحي واترك الوجبات السريعة وأحضر كل شيء إلى الطاولة.",
      notions: ["المتغيرات", "الدوال", "الشروط"],
      page: {
        eyebrow: "مطبخ Goki · مهمة برمجة",
        headline: "برمج Goki",
        intro: "ضع الكتل تحت العلم الأخضر: يمشي Goki في المطبخ ويأخذ الطعام الصحي (التفاح الأخضر) ويترك الوجبات السريعة ويحضر كل شيء إلى الطاولة.",
        canvasLabel: "المطبخ: Goki والطعام الصحي والوجبات السريعة والطاولة",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", prendre: "takeFood();" },
        arrivee: "atTable()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", sain: "healthyHere()", malbouffe: "junkHere()" },
      },
      messages: {
        running: "Goki ينفّذ برنامجك…",
        reset: "Goki عاد إلى نقطة البداية.",
        win: "أحسنت، الصينية متوازنة!",
        crash: "آه! اصطدم Goki بجدار.",
        actionfail: "هذا ليس طعامًا صحيًا: يجب ألا يأخذه Goki!",
        short: "توقف Goki قبل أن يصل إلى الطاولة. هناك كتل ناقصة أو أنها ليست بالترتيب الصحيح.",
        targets: (left) => `الطاولة جاهزة، لكن ينقص الصينية ${countAr(left, ["طعام صحي واحد", "طعامان صحيان", "أطعمة صحية", "طعامًا صحيًا"])}.`,
      },
    },
    labyrinthe: {
      titre: "الروبوت الأعمى",
      accroche: "لا يرى John-Bot الخريطة، ويعيد Dex تشغيل اللعبة باستمرار: اكتب برنامجًا واحدًا يخرج من كل متاهة.",
      notions: ["الخوارزميات", "الشروط", "الحلقات"],
      page: {
        eyebrow: "الروبوت الأعمى · مهمة برمجة",
        headline: "برمج John-Bot",
        intro: "ضع الكتل تحت العلم الأخضر: يتدحرج John-Bot في المتاهة حتى المخرج. لكن بعد كل محاولة يعيد Dex تشغيل اللعبة بمتاهات أخرى: يجب أن يعمل برنامجك في جميعها، لذلك اكتب قواعد لا مسارًا.",
        canvasLabel: "المتاهة: John-Bot والجدران وبوابة المخرج",
      },
      code: {
        appels: { avancer: "roll();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();" },
        arrivee: "atExit()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()" },
      },
      messages: {
        running: "John-Bot ينفّذ برنامجك…",
        reset: "عاد John-Bot إلى نقطة البداية.",
        win: "أحسنت، John-Bot يخرج من كل متاهة!",
        crash: "آخ! اصطدم John-Bot بجدار.",
        actionfail: "—",
        short: "توقف John-Bot قبل المخرج. هناك كتل ناقصة أو ليست بالترتيب الصحيح. وربما غيّر Dex المتاهة أيضًا!",
        targets: (left) => `وصل John-Bot إلى المخرج، لكن بقي ${left}.`,
      },
    },
    usine: {
      titre: "سير الفرز",
      accroche: "تتدحرج القطع نحو Jim: اكتب القاعدة التي تُبقي الجيدة وتستبعد الباقي، مهما دسّ Buggster.",
      notions: ["الشروط", "المنطق", "المتغيرات"],
      page: {
        eyebrow: "سير الفرز · مهمة برمجة",
        headline: "برمج Jim",
        intro: "يعمل برنامجك مرة واحدة لكل قطعة تصل إلى Jim. انظر إلى القطعة (حمراء؟ كبيرة؟ مكسورة؟) وقرّر: تُبقيها أم تستبعدها. الفرز الخاطئ يوقف السير!",
        canvasLabel: "السير: القطع وJim وBuggster والصندوقان",
      },
      code: {
        appels: { garder: "keepPiece();", rejeter: "rejectPiece();" },
        arrivee: "atEndOfBelt()",
        conditions: { rouge: "isRed()", grande: "isBig()", casse: "isBroken()" },
      },
      messages: {
        running: "السير يعمل…",
        reset: "عاد السير إلى البداية.",
        win: "أحسنت، كل قطعة في الصندوق الصحيح!",
        crash: "آخ! حدث خطأ على السير.",
        actionfail: "هذه القطعة فُرزت من قبل: قرار واحد لكل قطعة.",
        short: "توقف السير قبل النهاية.",
        erreur: "عفوًا! وقعت قطعة في الصندوق الخطأ وتوقف السير.",
        oubli: "مرّت قطعة دون أن تُفرز. يجب إبقاء كل قطعة أو استبعادها.",
        targets: (left) => `بقي ${left} من القطع.`,
      },
    },
    defense: {
      titre: "دفاع Farah",
      accroche: "يتقدم لاعبو LaZYY ببطء لكن بثبات نحو المرمى: اكتب القاعدة التي تجعل Farah تتصرف في كل دور.",
      notions: ["الأحداث", "الشروط", "الأولويات"],
      page: {
        eyebrow: "دفاع Farah · مهمة برمجة",
        headline: "برمج Farah",
        intro: "يعمل برنامجك مرة واحدة في كل دور: أولًا يقترب لاعبو LaZYY من المرمى بعمود واحد، ثم تتصرف Farah. يمكنها الانتقال إلى مسار أعلى أو أسفل وتسديدة واحدة في كل دور نحو أقرب لاعب في مسارها. إذا وصل لاعب إلى المرمى فقد خسرت!",
        canvasLabel: "الملعب: المسارات وFarah ولاعبو LaZYY والمرمى",
      },
      code: {
        appels: { monter: "moveUp();", descendre: "moveDown();", tirer: "shoot();", recharger: "reload();" },
        arrivee: "matchOver()",
        conditions: { ennemi_ici: "playerInLane()", ennemi_haut: "playerAbove()", ennemi_bas: "playerBelow()", balles_vides: "outOfBalls()" },
      },
      messages: {
        running: "المباراة جارية…",
        reset: "عاد الملعب إلى البداية.",
        win: "أحسنت، لم يسجّل أحد!",
        crash: "آخ! اصطدمت Farah بحافة الملعب.",
        actionfail: "لا شيء لتسديده في هذا المسار، أو الكرة ليست جاهزة: تسديدة واحدة في الدور.",
        short: "توقفت المباراة مبكرًا.",
        but: "هدف! وصل أحد لاعبي LaZYY إلى المرمى.",
        sansballe: "نفدت الكرات! أعد التعبئة قبل التسديد.",
        targets: (left) => `بقي ${left}.`,
      },
    },
    metier: {
      titre: "نول Maya",
      accroche: "انسج نسيجًا خيطًا بعد خيط: اعثر على القاعدة التي تعيد إنتاج نموذج Divi.",
      notions: ["الأنماط", "المنطق", "القواعد"],
      page: {
        eyebrow: "نول Maya · مهمة برمجة",
        headline: "برمج Maya",
        intro: "يعمل برنامجك لكل خيط في الصف وفي كل جيل: ينظر كل خيط إلى الصف الأعلى (إلى نفسه وجاريه) ويقرر هل سيكون ملوّنًا في الصف التالي. بلا إجراء يحتفظ الخيط بلونه، وآخر إجراء هو الذي يُعتمد. انسج النموذج الذهبي المنقّط تمامًا، وإلا فاز تقليد Divi!",
        canvasLabel: "النول: الصفوف المنسوجة والنموذج الذهبي وMaya وDivi",
      },
      code: {
        appels: { colorer: "colorThread();", decolorer: "uncolorThread();" },
        arrivee: "tapestryDone()",
        conditions: { colore: "isColored()", colore_gauche: "leftIsColored()", colore_droite: "rightIsColored()" },
      },
      messages: {
        running: "Maya تنسج…",
        reset: "عاد النول إلى البداية.",
        win: "أحسنت، النسيج يطابق النموذج!",
        crash: "—",
        actionfail: "—",
        short: "النسيج ليس النموذج: الخيوط الخاطئة حمراء والناقصة محاطة بالأحمر.",
        targets: (left) => `بقي ${left}.`,
      },
    },
    course: {
      titre: "السباق مع Atalanta",
      accroche: "اعبر الملعب دون أن يُمسك بك: Atalanta سريعة، فكل شيء في التوقيت.",
      notions: ["التوقيت", "الشروط", "الحلقات"],
      page: {
        eyebrow: "السباق مع Atalanta · مهمة برمجة",
        headline: "برمج Ronney",
        intro: "يعبر Ronney الملعب حتى الهدف. تتبع Atalanta دورية (تُظهر الأرقام الحمراء مكانها في كل خطوة: 0 هو الآن) وتتقدم خطوة كلما تحرك Ronney أو انعطف أو انتظر. إذا وصلا إلى المربع نفسه أو تبادلا المربعين فقد أُمسك Ronney!",
        canvasLabel: "الملعب: Ronney ودورية Atalanta المرقّمة والهدف",
      },
      code: {
        appels: { avancer: "run();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attendre: "wait();" },
        arrivee: "atGoal()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", danger_devant: "dangerAhead()" },
      },
      messages: {
        running: "Ronney في طريقه…",
        reset: "عاد Ronney إلى نقطة البداية.",
        win: "أحسنت، وصل Ronney إلى الهدف!",
        crash: "آخ! اصطدم Ronney بجدار.",
        actionfail: "—",
        short: "توقف Ronney قبل الهدف. هناك كتل ناقصة أو ليست بالترتيب الصحيح.",
        pris: "أُمسك به! أمسكت Atalanta بـRonney: وصلا إلى المربع نفسه أو تبادلا المربعين.",
        targets: (left) => `بقي ${left}.`,
      },
    },
    semaine: {
      titre: "أسبوع Goki",
      accroche: "نظّم أيام Goki: الأكل والنوم والرياضة بالطاقة المناسبة، بينما يحاول Dex إبقاءه مستيقظًا للّعب.",
      notions: ["المتغيرات", "الشروط", "الروتين"],
      page: {
        eyebrow: "أسبوع Goki · مهمة برمجة",
        headline: "برمج Goki",
        intro: "برنامجك هو يوم Goki المعتاد: يعمل مرة في اليوم، والمتغيرات تتذكر الأشياء من يوم إلى آخر. كل صباح تنقص طاقة Goki. يستطيع القيام بثلاثة أنشطة في اليوم كحد أقصى: الأكل (+2 طاقة) أو النوم (+3) أو الرياضة (−4 طاقة، +1 لياقة). حقّق هدف اللياقة دون أن تنفد الطاقة!",
        canvasLabel: "Goki ومقياسا الطاقة واللياقة وأيام الأسبوع وخانات اليوم الثلاث",
      },
      code: {
        appels: { manger: "eat();", dormir: "sleep();", sport: "exercise();" },
        arrivee: "weekOver()",
        conditions: { energie_basse: "lowEnergy()", energie_haute: "highEnergy()", dernier_jour: "lastDay()" },
      },
      messages: {
        running: "بدأ الأسبوع…",
        reset: "عاد الأسبوع إلى البداية.",
        win: "أحسنت، كان أسبوع Goki رائعًا!",
        crash: "آخ! حدث خطأ ما.",
        actionfail: "لا وقت لديك اليوم: ثلاثة أنشطة فقط في اليوم.",
        short: "انتهى الأسبوع لكن الهدف لم يتحقق: يحتاج Goki إلى مزيد من اللياقة أو نفدت طاقته.",
        epuise: "Goki منهك: بدأ يومًا بلا طاقة أو أراد ممارسة الرياضة بأقل من 4 طاقة.",
        courbature: "آلام عضلية! الرياضة يومين متتاليين كثيرة جدًا.",
        targets: (left) => `بقي ${left}.`,
      },
    },
    circuit: {
      titre: "الدارة",
      accroche: "برمج لوحة إلكترونية صغيرة: صمام مضيء (LED) وجرس وزر ومستشعر ضوء، تمامًا كما في Arduino.",
      notions: ["الإلكترونيات", "الشروط", "دورة loop()"],
      page: {
        eyebrow: "الدارة · مهمة برمجة",
        headline: "برمج اللوحة",
        intro: "برنامجك هو الدالة loop() في اللوحة: تعمل في كل دورة وباستمرار. يحتفظ الصمام بحالته من دورة إلى أخرى (يبقى مضاءً حتى تطفئه)، أما الجرس فيرنّ فقط في الدورة التي تأمره فيها. في كل دورة قد يكون الزر مضغوطًا ويخبرنا المستشعر هل الجو مظلم. تحت الدارة يُظهر الشريط بالخطوط ما يجب أن تفعله اللوحة، وبالتعبئة ما تفعله فعلًا.",
        canvasLabel: "لوحة إلكترونية فيها صمام مضيء وجرس وزر ومستشعر ضوء وشريط الدورات",
      },
      code: {
        appels: {"allumer_led": "ashIl();", "eteindre_led": "atfi();", "sonner": "jaras();"},
        arrivee: "intahatAddawrat()",
        conditions: {"bouton_appuye": "zirMadghut()", "il_fait_nuit": "muzlim()", "led_allumee": "sammamMudi()"},
      },
      messages: {
        running: "تبدأ اللوحة العمل…",
        reset: "عادت اللوحة إلى البداية.",
        win: "أحسنت، دارتك تفعل بالضبط ما يلزم!",
        crash: "عذرًا! حدث خطأ ما.",
        short: "لم تنته الدورات بعد.",
        faux: "هذه الدورة لا تطابق المطلوب: انظر إلى الخانة الحمراء في الشريط.",
        targets: (left) => `المتبقي: ${left}.`,
      },
    },
    circuits: {
      titre: "مختبر الدارات",
      accroche: "محاكي حقيقي: ضع القطع وارسم الأسلاك وشاهد التيار يجري. احذر من احتراق الصمامات المضيئة!",
      notions: ["الإلكترونيات", "قانون أوم", "المحاكاة"],
      page: {
        eyebrow: "مختبر الدارات · مهمة",
        headline: "ركّب الدارة",
        intro: "أضف القطع بالأزرار وحرّكها وأدرها، ثم ارسم أسلاكًا بين أطرافها بسحب إصبعك أو الفأرة من نقطة إلى أخرى. تعمل المحاكاة مباشرة: يدل لون السلك على جهده (أزرق: 0 فولت، برتقالي: جهد البطارية) وتدل النقاط البيضاء على التيار. المس قطعة لقياسها أو تغيير قيمتها أو فتح مفتاح. الصمام المضيء بلا مقاومة يحترق!",
        canvasLabel: "شاشة القياس: جهد وتيار القطعة المختارة",
      },
      messages: {
        zone: "دارتك",
        moins: "قيمة أصغر",
        plus: "قيمة أكبر",
        zoneLabel: "منطقة تركيب الدارة",
        pivoter: "أدِر",
        supprimer: "احذف",
        fil: "سلك",
        ouvrir: "افتح",
        fermer: "أغلق",
        composants: { pile: "بطارية", resistance: "مقاومة", led: "صمام مضيء", ampoule: "مصباح", interrupteur: "مفتاح", buzzer: "جرس", condensateur: "مكثف" },
        ajouter: (n) => `إضافة: ${n}`,
        composantsNb: "القطع",
        win: "أحسنت، دارتك تفعل بالضبط ما يلزم!",
        winTexte: (n, best, parfait) => parfait ? `نجحت بـ ${countAr(n, ["قطعة واحدة", "قطعتين", "قطع", "قطعة"])}، وهذا هو الحد الأدنى!` : `نجحت بـ ${countAr(n, ["قطعة واحدة", "قطعتين", "قطع", "قطعة"])}. يمكن فعلها بـ ${best}: هل تجد الطريقة؟`,
        libre: "ورشة حرة: جرّب ما تشاء!",
        pret: "أضف قطعًا ثم صلها بالأسلاك.",
        reset: "عادت الدارة إلى البداية.",
        tientBon: "تعمل! أبقها هكذا لحظة…",
        causes: {
        surcharge: "قصر دارة! البطارية محمّلة فوق طاقتها: التيار لا يلقى أي قطعة.",
        grille: "احترقت قطعة: تيار زائد. أضف مقاومة أو غيّر قيمتها ثم ابدأ من جديد.",
        exige: "تنقص قطعة مطلوبة في التعليمات.",
        allume: "ليس بعد: انظر إلى ما هو مضاء وما هو مطفأ.",
        fond: "المصباحان يضيئان بضعف شديد: يتقاسمان التيار.",
        courant: "التيار ليس في المجال الصحيح: غيّر قيمة المقاومة.",
        sonne: "الجرس لا يرنّ: يحتاج إلى تيار.",
        },
        leds: ["أحمر", "أصفر", "أخضر", "أزرق"],
        mesure: "المس قطعة لقياس جهدها وتيارها.",
        tension: "الجهد",
        courant: "التيار",
        puissance: "القدرة",
        vueReelle: "عرض واقعي",
        vueSchema: "عرض تخطيطي",
      },
    },
    jumeaux: {
      titre: "التوأمان",
      accroche: "ينفّذ Ronney وFarah البرنامج نفسه الواحد بعد الآخر: اجعلهما يتعاونان لفتح الأبواب.",
      notions: ["التعاون", "الشروط", "الانتظار"],
      page: {
        eyebrow: "التوأمان · مهمة برمجة",
        headline: "برمج التوأمين",
        intro: "يتبع Ronney وFarah البرنامج نفسه: في كل دور ينفّذه Ronney كاملًا ثم Farah. على كليهما الوصول إلى دائرة ذهبية. تفتح اللوحة الباب الذي بلونها ما دام أحدهما واقفًا عليها، لذلك عليهما العمل معًا! وإذا لم يتحرك أحد خلال دور كامل فقد علقا.",
        canvasLabel: "الخريطة: Ronney وFarah واللوحات والأبواب والهدفان",
      },
      code: {
        appels: { avancer: "run();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attendre: "wait();" },
        arrivee: "bothAtGoal()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", moi_ronney: "iAmRonney()", moi_farah: "iAmFarah()", plaque_ici: "onPlate()", ami_au_but: "friendAtGoal()", ami_sur_plaque: "friendOnPlate()" },
      },
      messages: {
        running: "التوأمان في طريقهما…",
        reset: "عاد التوأمان إلى البداية.",
        win: "أحسنت، وصل كلاهما إلى هدفه!",
        crash: "آخ! اصطدم بطل بجدار أو بباب مغلق.",
        actionfail: "—",
        short: "توقف التوأمان قبل هدفيهما. هناك كتل ناقصة أو ليست بالترتيب الصحيح.",
        bloque: "علقا! لم يتحرك أحد خلال دور كامل: أحدهما ينتظر الآخر إلى الأبد.",
        targets: (left) => `بقي ${left}.`,
      },
    },
    chanteur: {
      titre: "الروبوت المغنّي",
      accroche: "اعبر المسرح واعزف اللحن بدقة بكتل الصوت: تقلّد Divi الأصوات، ونغمة خاطئة واحدة تجعلها تفوز.",
      notions: ["الصوت", "الحلقات", "الشروط"],
      page: {
        eyebrow: "الروبوت المغنّي · مهمة برمجة",
        headline: "برمج John-Bot",
        intro: "يعبر John-Bot المسرح إلى Divi. وفي الطريق عليه أن يعزف اللحن المعروض في الأعلى (اضغط «استمع إلى النموذج») بكتل الصوت. الأصوات الصحيحة بالترتيب الصحيح، وإلا فازت تقليدات Divi!",
        canvasLabel: "المسرح: John-Bot والمربعات الذهبية وDivi واللحن المطلوب",
      },
      code: {
        appels: { avancer: "roll();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();" },
        arrivee: "atStage()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", doree: "goldenSquare()", obstacle: "obstacleAhead()" },
      },
      messages: {
        running: "John-Bot على المسرح…",
        reset: "عاد John-Bot إلى نقطة البداية.",
        win: "أحسنت، اللحن مثالي!",
        crash: "آخ! اصطدم John-Bot بجدار.",
        actionfail: "—",
        short: "توقف John-Bot قبل المسرح. هناك كتل ناقصة أو ليست بالترتيب الصحيح.",
        faussenote: "لحن خاطئ! وصل John-Bot إلى المسرح لكن Divi سمعت صوتًا خاطئًا أو ناقصًا.",
        targets: (left) => `بقي ${left}.`,
      },
    },
    monnaie: {
      titre: "دكان Lina",
      accroche: "ادفع السعر بالضبط بالقطع النقدية والأوراق، باليورو أو بعملة أخرى، واكتشف أجزاء العملة الصغيرة.",
      notions: ["النقود", "الحساب", "الشروط"],
      page: {
        eyebrow: "دكان Lina · مهمة برمجة",
        headline: "برمج Lina",
        intro: "ضع الكتل تحت العلم الأخضر: تجمع Lina القطع النقدية في شارع السوق، ويجب أن تصل إلى المنضدة ومعها السعر بالضبط. كل عملة تنقسم إلى قطع أصغر: 1 درهم = 100 فلس، 1 يورو = 100 سنت، 1 دولار = 100 سنت، و1 بيتكوين = 100 مليون ساتوشي. اختر عملتك في أعلى الرسم.",
        canvasLabel: "شارع السوق: Lina والقطع النقدية والأوراق، والمنضدة مع المبلغ المدفوع والسعر",
      },
      messages: {
        running: "Lina تنفّذ برنامجك…",
        reset: "عادت Lina إلى نقطة البداية.",
        win: "أحسنت، المبلغ مضبوط تمامًا!",
        crash: "آخ! اصطدمت Lina بجدار.",
        actionfail: "لا توجد قطعة نقدية لأخذها في هذا المربع.",
        short: "توقفت Lina قبل المنضدة. هناك كتل ناقصة أو ليست بالترتيب الصحيح.",
        targets: (left) => `المتبقي: ${left}.`,
        trop: "مال كثير! يريد البائع السعر بالضبط: أخذت Lina قطعة زائدة.",
        pasassez: "المال لا يكفي: تنقص قطع لدفع السعر.",
        unite: "هنا لا ندفع إلا بقطع صغيرة، قيمتها أقل من وحدة واحدة (أقل من 1 درهم، 1 € …).",
      },
      etiquettes: { prix: "السعر:", monnaie: "العملة" },
      devises: {
        EUR: { nom: "يورو (€)", court: "سنت" },
        USD: { nom: "دولار ($)", court: "¢" },
        GBP: { nom: "جنيه إسترليني (£)", court: "p" },
        INR: { nom: "روبية (₹)", court: "بيسة" },
        RUB: { nom: "روبل (₽)", court: "كوبيك" },
        AED: { nom: "درهم (د.إ)", court: "فلس" },
        BTC: { nom: "بيتكوين (₿)", court: "sat" },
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
      titre: "الروبوت المغناطيسي",
      accroche: "يجذب Ferro الحديد والفولاذ، لكن لا يجذب الألومنيوم ولا الخشب. واحذر الأقطاب: الشمال والجنوب يتجاذبان، والقطبان المتشابهان يتنافران.",
      notions: ["المغانط", "الشروط", "المنطق"],
      page: {
        eyebrow: "الروبوت المغناطيسي · مهمة برمجة",
        headline: "برمج Ferro",
        intro: "ضع الكتل تحت العلم الأخضر: بمغناطيسه يجمع Ferro الأشياء المصنوعة من الحديد أو الفولاذ (مسامير ومشابك ورق)، ثم يصل إلى محطته. المغناطيس لا يجذب الألومنيوم ولا الخشب ولا البلاستيك. لكل مغناطيس قطبان، شمالي (أحمر) وجنوبي (أزرق): القطبان المتشابهان يتنافران، والقطبان المختلفان يتجاذبان ويلتصقان.",
        canvasLabel: "طريق Ferro: الأشياء، والمغانط الموضوعة بأقطابها، ومحطة الشحن",
      },
      messages: {
        running: "Ferro ينفّذ برنامجك…",
        reset: "عاد Ferro إلى نقطة البداية.",
        win: "أحسنت، فرز Ferro كل شيء ووصل إلى محطته!",
        crash: "آخ! اصطدم Ferro بجدار.",
        actionfail: "المغناطيس لا يجذب شيئًا هنا: إنه يجذب الحديد والفولاذ فقط، لا الألومنيوم ولا الخشب ولا البلاستيك.",
        short: "توقف Ferro قبل محطته. هناك كتل ناقصة أو ليست بالترتيب الصحيح.",
        targets: (left) => `وصل Ferro إلى محطته، لكن بقي على الطريق ${countAr(left, ["شيء حديدي واحد", "شيئان حديديان", "أشياء حديدية", "شيئًا حديديًا"])}.`,
        colle: "طق! التصق المغناطيسان: القطبان المختلفان يتجاذبان. اقلب مغناطيسك قبل أن تتقدّم.",
      },
      poles: { N: "ش", S: "ج" },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attirer: "attract();", retourner: "flipMagnet();" },
        arrivee: "atStation()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", metal: "ironHere()", aimant: "magnetAhead()", oppose: "oppositePoleAhead()" },
      },
    },
    squelettes: {
      titre: "متحف الهياكل العظمية",
      accroche: "أعد بناء هيكل إنسان وسمكة وقرد وسلحفاة وسلطعون: لكل واحد منها خصائصه.",
      notions: ["الجسم", "التسلسل", "الحلقات"],
      page: {
        eyebrow: "متحف الهياكل العظمية · مهمة برمجة",
        headline: "ركّب الهيكل العظمي",
        intro: "ضع العظام بالترتيب، من الرأس إلى الذيل: الأماكن الفارغة منقّطة. الفقرات تكوّن العمود الفقري. للسمكة زعانف وأشواك، وذيل القرد مصنوع من فقرات، وأضلاع السلحفاة ملتحمة بدرعها… أما السلطعون فليس له أي عظم: هيكله من الخارج!",
        canvasLabel: "واجهة المتحف: الهيكل الذي يُعاد بناؤه عظمةً بعد عظمة",
      },
      messages: {
        running: "العظام تأخذ أماكنها…",
        reset: "الواجهة فارغة من جديد.",
        win: "أحسنت، اكتمل الهيكل العظمي!",
        crash: "—",
        actionfail: "—",
        short: "الهيكل لم يكتمل: تنقص بعض العظام.",
        targets: (left) => `ما زال ينقص: ${left}.`,
        mauvais: "هذه ليست العظمة المناسبة لهذا المكان. انظر إلى المكان المنقّط والعظمة الحمراء.",
        entrop: "عظمة زائدة: ليس لهذا الحيوان عظمة أخرى هنا.",
        exo: "ليس في داخل السلطعون أي عظم! هيكله من الخارج: إنه درعه الصلب (هيكل خارجي).",
      },
      animaux: { humain: "الإنسان", poisson: "السمكة", singe: "القرد", chimpanze: "الشمبانزي", tortue: "السلحفاة", crabe: "السلطعون" },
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
      titre: "قبيلة Oka",
      accroche: "عش في العصر الحجري مع Oka: اجمع الصوّان وأشعل النار وارسم على الكهف واستعدّ للشتاء.",
      notions: ["ما قبل التاريخ", "التسلسل", "المتغيرات"],
      page: {
        eyebrow: "قبيلة Oka · مهمة برمجة",
        headline: "برمج Oka",
        intro: "منذ زمن بعيد جدًا، في العصر الحجري، لم يكن هناك معدن ولا دكاكين. ضع الكتل تحت العلم الأخضر: يجمع Oka الصوّان والحطب، ويشعل النار بضرب الصوّان بحجر (فيشعل الشرر الحطب)، ويرسم الحيوانات على جدران الكهف، ويقطف التوت دون أن يلمس الفطر السام، ثم يعود إلى الكهف.",
        canvasLabel: "أرض Oka: الصوّان والحطب والتوت والفطر والمواقد والجدران والكهف",
      },
      messages: {
        running: "Oka ينفّذ برنامجك…",
        reset: "عاد Oka إلى نقطة البداية.",
        win: "أحسنت، القبيلة فخورة بـOka!",
        crash: "آخ! اصطدم Oka بصخرة.",
        actionfail: "لا شيء لتفعله هنا. لإشعال النار يجب أن تكون في موقد ومعك صوّان وحطب.",
        short: "توقف Oka قبل الكهف. هناك كتل ناقصة أو ليست بالترتيب الصحيح.",
        targets: (left) => `وصل Oka إلى الكهف، لكن بقي في الطريق ما يجب فعله: ${left}.`,
        poison: "قف! هذا الفطر سام: لا نلتقطه. اقطف التوت فقط.",
        lourd: "ثقيل جدًا! لا يستطيع Oka حمل أكثر من 3 قطع من الحطب: عُدّها.",
        froid: "الحطب لا يكفي للشتاء: يجب إحضار 3 قطع إلى الكهف.",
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
      titre: "قلعة Tilo",
      accroche: "استكشف قلعة قديمة مع الثعلب Tilo: افتح الصناديق، واعثر على المفاتيح، واطرد الوحوش، واسحب الرافعات.",
      notions: ["مغامرة", "شروط", "دوال"],
      page: {
        eyebrow: "قلعة Tilo · مهمة برمجة",
        headline: "برمج Tilo",
        intro: "Tilo ثعلب صغير مستكشف يزور قلعة قديمة. ضع الكتل تحت العلم الأخضر: يفتح Tilo الصناديق (في كل صندوق مفتاح مخبّأ)، ويفتح الأبواب بهذه المفاتيح، ويطرد وحوش الطحلب بسيفه الخشبي، ويسحب الرافعات التي ترفع الشبكات الحديدية، ثم يخرج من البوابة.",
        canvasLabel: "القلعة: Tilo والصناديق والأبواب والوحوش والرافعة والشبكات والبوابة",
      },
      messages: {
        running: "Tilo ينفّذ برنامجك…",
        reset: "عاد Tilo إلى نقطة البداية.",
        win: "أحسنت، خرج Tilo من القلعة!",
        crash: "آه! اصطدم Tilo بجدار أو باب مقفل أو شبكة حديدية.",
        actionfail: "لا شيء لفعله هنا: انظر إلى ما في مربع Tilo أو أمامه مباشرة.",
        short: "توقّف Tilo قبل البوابة. تنقص بعض الكتل، أو أنها ليست بالترتيب الصحيح.",
        targets: (left) => `وصل Tilo إلى البوابة، لكن ${left === 1 ? "بقي صندوق مغلق" : left === 2 ? "بقي صندوقان مغلقان" : `بقيت صناديق مغلقة: ${left}`}.`,
        monstre: "أوه! داس Tilo على وحش. المسه بالسيف أولًا.",
        sanscle: "هذا الباب مقفل وليس مع Tilo مفتاح: افتح صندوقًا أولًا.",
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
        titre: "الخطوات الأولى",
        consigne: "يريد السلطعون العودة إلى بيته عند شقائق النعمان البحرية. اسحب كتلة «تقدّم» تحت الكتلة الصفراء عدد المرات اللازم، ثم انقر على «تشغيل».",
      },
      "02-le-virage": {
        titre: "المنعطف",
        consigne: "الطريق ينعطف! السلطعون يستدير في مكانه. انتبه: يساره ويمينه يعتمدان على الجهة التي ينظر إليها.",
      },
      "03-zigzag": {
        titre: "متعرّج",
        consigne: "طريق على شكل درج. كم كتلة تحتاج لتصل إلى الأسفل؟",
      },
      "04-repeter": {
        titre: "التكرار",
        consigne: "هذا الطريق طويل جدًا ولديك 3 كتل فقط. كتلة «كرّر» البرتقالية تنفّذ ما بداخلها عدة مرات.",
      },
      "05-l-escalier": {
        titre: "الدرج",
        consigne: "هل لاحظت نمطًا في مستوى «متعرّج»؟ ضعه داخل «كرّر»: 7 كتل تكفي لهذا الدرج الكبير.",
      },
      "06-les-coquillages": {
        titre: "الأصداف",
        consigne: "التقط كل الأصداف قبل الدخول إلى شقائق النعمان. ابحث عمّا يتكرر!",
      },
      "07-le-tourbillon": {
        titre: "الدوّامة",
        consigne: "على السلطعون أن يقرّر بنفسه. «كرّر حتى البيت» تستمر حتى يصل، و«إذا … وإلا» تجعله يختار: يتقدّم إذا كان هناك طريق أمامه، ويستدير في غير ذلك.",
      },
      "08-le-labyrinthe": {
        titre: "المتاهة",
        consigne: "هذه المرة ينعطف الطريق في الاتجاهين. ينظر السلطعون إلى الأمام، ثم إلى اليسار، قبل أن يختار. نصيحة: يمكنك وضع «إذا» داخل «إذا» أخرى.",
      },
      "09-la-chasse-aux-tresors": {
        titre: "البحث عن الكنز",
        consigne: "عادت الدوّامة، ومعها أصداف مخبّأة. في كل مربع، يجب أن يتحقق السلطعون هل توجد صدفة تحت مخالبه.",
      },
      "10-le-programme-deraille": {
        titre: "البرنامج الذي خرج عن مساره",
        consigne: "برنامج السلطعون موجود بالفعل لكنه يفشل في منتصف الطريق: يحاول التقاط صدفة في مكان لا توجد فيه صدفة. شغّله واعثر على الخطوة الناقصة في الحلقة ثم أصلحها.",
      },
      "11-le-compteur": {
        titre: "العدّاد",
        consigne: "جزءا الطريق متساويان في الطول. أنشئ متغيّرًا n وأعطه هذا الطول مرة واحدة، ثم استعمل n في كتلتَي «كرّر».",
      },
      "12-le-sac-a-coquillages": {
        titre: "كيس الأصداف",
        consigne: "عُدّ الأصداف في متغيّر: ابدأ من 0 وأضف 1 عند كل صدفة تلتقطها وواصل السير ما دام الكيس فيه أقل من 3. شقائق النعمان بعد آخر صدفة مباشرة.",
      },
      "13-le-geste-oublie": {
        titre: "الحركة المنسية",
        consigne: "يستدعي البرنامج الدالة «pick_step» ثلاث مرات، لكن السلطعون يصل دون كل أصدافه. افتح الدالة وابحث عمّا ينقص وأصلحه.",
      },
    },
    labo: {
      "01-tant-que": {
        titre: "اكرّر حتى",
        consigne: "اسحب كتلة «اكرّر حتى» وصِل بها اختبار «عند الهدف» وضع «تقدّم» بداخلها. يمشي السلطعون حتى يصل إلى بيته.",
      },
      "02-si-sinon": {
        titre: "إذا، وإلا",
        consigne: "الطريق متعرّج. داخل حلقة «اكرّر حتى» مع «عند الهدف» استعمل «إذا كان الطريق أمامك فتقدّم، وإلا فاستدر يمينًا».",
      },
      "03-repeter-n": {
        titre: "كرّر n مرة",
        consigne: "استعمل الكتلة الرسمية «كرر مرات»: عُدّ المربعات حتى شقائق النعمان واكتب العدد.",
      },
      "04-sinon-si": {
        titre: "وإلا إذا",
        consigne: "ينقسم الطريق عند كل منعطف. استعمل «إذا … وإلا إذا … وإلا»: تقدّم إن كان الطريق مفتوحًا، وإلا فاذهب يسارًا إن أمكن، وإلا فيمينًا.",
      },
      "05-non": {
        titre: "ليس",
        consigne: "كرّر ما دام السلطعون ليس عند الهدف: صِل «ليس» بكتلة «اكرّر طالما» وصِل اختبار «عند الهدف» بكتلة «ليس».",
      },
      "06-et": {
        titre: "و",
        consigne: "التقط الأصداف عند التقاطعات فقط، حيث يكون اليسار واليمين مفتوحين معًا. اجمع الاختبارين بكتلة «و».",
      },
      "07-ou": {
        titre: "أو",
        consigne: "تختبئ الأصداف حيث توجد كوّة جانبية، على اليسار أو على اليمين. اجمع الاختبارين بكتلة «أو».",
      },
      "08-calcul": {
        titre: "عملية حسابية",
        consigne: "تبعد شقائق النعمان 6 مربعات. صِل عملية حسابية (مثل 2 × 3) بكتلة «كرر مرات».",
      },
      "09-variable": {
        titre: "متغيّر",
        consigne: "أنشئ متغيّرًا n وأعطه القيمة 6، ثم كرّر «تقدّم» n مرة: خذ كتلة «n» لاستعمال قيمته.",
      },
      "10-changer": {
        titre: "تغيير متغيّر",
        consigne: "يبدأ المتغيّر الجديد من 0. استعمل «غير n بـ» لرفعه إلى 6، ثم كرّر «تقدّم» n مرة.",
      },
      "11-comparer": {
        titre: "مقارنة",
        consigne: "اجعل n يساوي 0 وكرّر ما دام n < 5: تقدّم وأضف 1 إلى n في كل دورة.",
      },
      "12-procedure": {
        titre: "إجراء",
        consigne: "الطريق درج مكوّن من الحركات الأربع نفسها. عرّف إجراءً بهذه الحركات ثم استدعِه ثلاث مرات.",
      },
      "13-parametre": {
        titre: "معامل",
        consigne: "عرّف إجراءً بمعامل n يتقدّم n مربعًا (زر ⚙ يضيف n). استدعِه بالقيمة 3، ثم انعطف يمينًا، ثم استدعِه بالقيمة 2.",
      },
      "14-liste": {
        titre: "قائمة",
        consigne: "ضع القائمة [3, 2] في متغيّر. تقدّم بعدد مربعات يساوي عنصرها الأول، ثم انعطف يمينًا، ثم تقدّم بعدد عنصرها الثاني.",
      },
      "15-longueur": {
        titre: "طول قائمة",
        consigne: "ضع قائمة من 3 عناصر في متغيّر، ثم كرّر «تقدّم» بعدد مرات يساوي طول القائمة.",
      },
    },
    dragon: {
      "01-premier-envol": {
        titre: "الطيران الأول",
        consigne: "التنين الصغير يطير عائدًا إلى عشه. اسحب كتلة «طِر» تحت الكتلة الصفراء عدد المرات اللازم، ثم انقر على «تشغيل».",
      },
      "02-premiere-lanterne": {
        titre: "الفانوس الأول",
        consigne: "فانوس ينتظر أن يُضاء. التنين ينفث النار إلى الأمام مباشرة: أدِره نحو الفانوس قبل أن ينفث.",
      },
      "03-l-allee-des-lanternes": {
        titre: "ممر الفوانيس",
        consigne: "ثلاثة فوانيس، والحركات نفسها دائمًا. اكتشف النمط وضعه داخل «كرّر».",
      },
      "04-le-tour-de-la-montagne": {
        titre: "حول الجبل",
        consigne: "يطير التنين حول الجبل دون أن يعرف كم مربعًا عليه أن يطير. «كرّر حتى العش» و«إذا … وإلا» تجعلانه يقرّر بنفسه.",
      },
      "05-lanternes-cachees": {
        titre: "الفوانيس المخبّأة",
        consigne: "بعض الفوانيس مختبئة على يسار الطريق، لكن ليس في كل مكان. في كل مربع، ينظر التنين إلى اليسار ولا ينفث النار إلا إذا رأى فانوسًا.",
      },
      "06-la-grande-tournee": {
        titre: "الجولة الكبرى",
        consigne: "حول الجبل مرة أخرى، مع فانوس عند كل زاوية. يجب أن يشعل التنين كل فانوس يجده أمامه قبل أن يستدير.",
      },
      "07-la-torche-capricieuse": {
        titre: "الشعلة المتقلّبة",
        consigne: "ينفث التنين النار في كل مربع حتى حيث لا يوجد فانوس! شغّل البرنامج ثم أصلحه ليُطلق النار فقط عندما يكون هناك فانوس.",
      },
      "08-la-recette-du-dragon": {
        titre: "وصفة التنين",
        consigne: "ثلاثة فوانيس معلّقة فوق الطريق. اكتب دالة من أربع حركات تُشعل فانوسًا (طِر، انعطف يسارًا، انفث النار، انعطف يمينًا) ثم استدعها ثلاث مرات.",
      },
    },
    football: {
      "01-coup-d-envoi": {
        titre: "ضربة البداية",
        consigne: "لا يستطيع اللاعب أن يمشي إلى داخل المرمى: يجب أن يسدّد عندما يكون المرمى أمامه مباشرة. راوغ حتى الزاوية، واستدر نحو المرمى، ثم سدّد!",
      },
      "02-le-contournement": {
        titre: "منعطف بعد منعطف",
        consigne: "الطريق ينعطف مرتين: استدر يمينًا ثم يسارًا قبل أن تسدّد نحو المرمى. انتبه: اليمين واليسار يعتمدان على الاتجاه الذي ينظر إليه اللاعب.",
      },
      "03-la-course": {
        titre: "الركض الطويل",
        consigne: "ركضة طويلة على طول الخط الجانبي! بدل أن تكدّس الكتلة نفسها مرارًا، استخدم «كرّر»، ثم استدر وسدّد.",
      },
      "04-le-une-deux": {
        titre: "التمريرة المزدوجة",
        consigne: "زميل ينتظر الكرة. التمريرة تسير بخط مستقيم، إلى أي مسافة لازمة: مرّر إليه، ثم اذهب وسجّل.",
      },
      "05-le-slalom": {
        titre: "التعرّج بين المدافعين",
        consigne: "المدافعون في كل مكان! الطريق يتكرر: اكتشف النمط وضعه داخل «كرّر». 6 كتل على الأكثر.",
      },
      "06-l-echauffement": {
        titre: "الإحماء",
        consigne: "ثلاث درجات طويلة. حتى مع «كرّر» واحدة يبقى البرنامج طويلًا جدًا: ضع «كرّر» داخل «كرّر» أخرى. 7 كتل على الأكثر.",
      },
      "07-voir-le-but": {
        titre: "العين على المرمى",
        consigne: "اللاعب لا يعرف الطريق. في كل خطوة ينظر: إذا رأى المرمى سدّد، وإلا تقدّم، أو استدار إذا كان الطريق مسدودًا.",
      },
      "08-la-passe-decisive": {
        titre: "التمريرة الحاسمة",
        consigne: "زملاء ينتظرون في أعلى الملعب، لكن ليس في كل مكان! انظر إلى الأعلى في كل مربع: مرّر فقط إذا كان هناك زميل. ثم تابع وسدّد.",
      },
      "09-la-grande-finale": {
        titre: "النهائي الكبير",
        consigne: "زميلان والمرمى، دون أن تعرف أين هم. قبل كل خطوة: مرّر إذا رأيت زميلًا، وسدّد إذا رأيت المرمى، وإلا تقدّم أو استدر.",
      },
      "10-le-tir-manque": {
        titre: "التسديدة الضائعة",
        consigne: "يراوغ اللاعب بشكل متعرّج لكنه يسدّد مبكرًا جدًا فتتجه الكرة مباشرة نحو مدافع. شغّل البرنامج واعثر على الخطأ في الحلقة ثم أصلحه.",
      },
      "11-le-compteur-de-passes": {
        titre: "عدّاد التمريرات",
        consigne: "ثلاثة زملاء يحيطون باللاعب. عُدّ التمريرات في متغيّر: كرّر ما دام أقل من 3 (مرّر، انعطف يمينًا، أضف 1) ثم سدّد نحو المرمى.",
      },
    },
    espace: {
      "01-decollage": {
        titre: "الإقلاع",
        consigne: "تريد المركبة الصغيرة أن تصل إلى الروبوت الذي ينتظرها عند محطتها. اسحب كتلة «طِر» تحت الكتلة الصفراء بقدر ما يلزم، ثم اضغط «تشغيل».",
      },
      "02-virage-serre": {
        titre: "منعطف حادّ",
        consigne: "الطريق ينعطف بين الكويكبات! تستدير المركبة في مكانها. انتبه: يمينها ويسارها يعتمدان على الاتجاه الذي تنظر إليه.",
      },
      "03-demi-tour": {
        titre: "الدوران للخلف",
        consigne: "منعطفان متتاليان يعيدان المركبة في الاتجاه المعاكس. خطّط للطريق كله قبل أن تبني برنامجك.",
      },
      "04-ligne-droite": {
        titre: "خطّ مستقيم",
        consigne: "الروبوت بعيد! بدل أن تكدّس الكتلة نفسها مرارًا، استخدم «كرّر».",
      },
      "05-escalier-d-asteroides": {
        titre: "درج الكويكبات",
        consigne: "الحركة الصغيرة نفسها تعود مرارًا، مثل الدرج. اكتشف النمط وضعه داخل حلقة.",
      },
      "06-premiers-cristaux": {
        titre: "أولى البلّورات",
        consigne: "تطفو بلّورات على الطريق. توقّف عند كل واحدة واستخدم «اجمع البلّورة» قبل أن تتابع. ابحث عن النمط!",
      },
      "07-le-tourbillon-spatial": {
        titre: "دوّامة الفضاء",
        consigne: "لا حاجة لعدّ المربعات: كرّر «إذا كان طريق أمامك فطِر، وإلا فاستدر يمينًا» حتى تلتحم المركبة.",
      },
      "08-champ-de-mines": {
        titre: "حقل الألغام",
        consigne: "أحيانًا يسدّ كويكب المنعطف وأحيانًا لغم، ولا يجب أن تستدير إلى الجهة نفسها دائمًا. جرّب «لغم أمامك».",
      },
      "09-la-ceinture-de-cristaux": {
        titre: "حزام البلّورات",
        consigne: "بلّورات وكويكبات وألغام في وقت واحد! اجمع كل ما تعرفه: اجمع وطِر واستدر إلى الجهة الصحيحة.",
      },
      "10-navigation-en-panne": {
        titre: "عطل في الملاحة",
        consigne: "في حاسوب المركبة خطأ برمجي: برنامجه موجود بالفعل لكن المركبة تتحطّم في النهاية. شغّله وانظر أين يحدث الخلل ثم أصلح الكتل. زر «البرنامج الأصلي» يعيده كما كان.",
      },
      "11-le-grand-slalom": {
        titre: "التعرّج الكبير",
        consigne: "للمسار ثلاثة أجزاء مستقيمة بأطوال مختلفة. اكتب دالة بمعامل n تطير n مربعًا، ثم استدعها بالقيم 4 و2 و3 (انعطف يمينًا بين الاستدعاءات).",
      },
    },
    studio: {
      "01-studio": {
        titre: "الاستوديو الحرّ",
        consigne: "دورك الآن! كل كتل الموسيقى هنا. جرّب السرعة ومستوى الصوت والأوتار، أو انقل النوتات لتغيير حدّتها.",
      },
    },
    musique: {
      "01-premieres-notes": {
        titre: "النغمات الأولى",
        consigne: "اسحب كتلة «اعزف النغمة» تحت العلم الأخضر واختر النغمة من القائمة. اعزف دو، ري، مي، ثم انقر على «تشغيل» لتستمع.",
      },
      "02-au-clair-de-la-lune": {
        titre: "في ضوء القمر (Au clair de la lune)",
        consigne: "أغنية فرنسية مشهورة! بعض النغمات تدوم مدة أطول: غيّر مدتها في الكتلة. انقر على «استمع إلى النموذج» لتسمعها.",
      },
      "03-le-rythme": {
        titre: "الإيقاع",
        consigne: "حان وقت الطبول: بوم، تشاك، بوم، تشاك… أربع مرات. لديك 3 كتل فقط: استخدم «كرّر».",
      },
      "04-frere-jacques": {
        titre: "الأخ جاك (Frère Jacques)",
        consigne: "في هذه الأغنية، يُعزف كل جزء مرتين. اكتشف الأجزاء وضع كل واحد منها داخل «كرّر». لا تنسَ: صول تدوم نبضتين.",
      },
      "05-en-meme-temps": {
        titre: "في الوقت نفسه",
        consigne: "مساران يُعزفان معًا: اللحن والطبول. أضف كتلة ثانية «عند النقر على العلم الأخضر»: كل ما تحتها يبدأ في الوقت نفسه مع الأولى.",
      },
      "06-le-groupe": {
        titre: "الفرقة",
        consigne: "ثلاثة موسيقيين: البيانو يعزف اللحن، والباص يعزف دو ثم صول منخفضة (4 نبضات لكل منهما)، والطبول تحافظ على الإيقاع. كتلة «الآلة» تختار من يعزف المسار.",
      },
      "07-studio-libre": {
        titre: "الاستوديو الحر",
        consigne: "حان دورك لتؤلّف! كل الكتل هنا. اصنع قطعة موسيقية طولها 8 نبضات على الأقل، بعدد المسارات الذي تريده.",
      },
    },
    atelier: {
      "01-une-vis-desserree": {
        titre: "برغي مرتخٍ",
        consigne: "يجب أن يصل Jim إلى طاولة العمل، لكن برغيًا مرتخيًا في الطريق. امشِ إليه واسحب «شدّ البرغي» ثم تابع.",
      },
      "02-la-chaine-de-montage": {
        titre: "خط التجميع",
        consigne: "أربعة براغٍ واحدًا بعد الآخر. لا تكتب الكتل نفسها أربع مرات: ضعها داخل «كرّر».",
      },
      "03-la-vis-trop-tot": {
        titre: "مبكرًا جدًا",
        consigne: "هذا البرنامج مكتوب مسبقًا، لكن Jim يشدّ البرغي مبكرًا جدًا. شغّله وانظر أين يقف Jim ثم صحّح الكتل. زر «البرنامج الأصلي» يعيده.",
      },
      "04-la-boucle-trop-courte": {
        titre: "الحلقة القصيرة",
        consigne: "يدور Jim في حلقته دورة أقل من اللازم. ابحث عن الرقم الخاطئ وصحّحه.",
      },
      "05-le-mauvais-virage": {
        titre: "المنعطف الخاطئ",
        consigne: "يدور Jim في الاتجاه الخطأ عند المنعطف ويصطدم بالجدار. أي كتلة يجب تغييرها؟",
      },
      "06-la-condition-a-l-envers": {
        titre: "الشرط المقلوب",
        consigne: "يجب أن يشدّ هذا البرنامج كل برغي يصادفه ويتبع الممر، لكن أحد الاختبارات مقلوب. شغّله وراقب ما يفعله Jim.",
      },
      "07-la-vis-oubliee": {
        titre: "البرغي المنسي",
        consigne: "يجب أن تمشي الدالة «tighten_screw» وتشدّ برغيًا ثم تتابع، لكن ينقصها كتلة بداخلها. أصلحها مرة واحدة فتُصلَح الاستدعاءات الثلاثة.",
      },
      "08-le-grand-atelier": {
        titre: "الورشة الكبيرة",
        consigne: "براغٍ في كل مكان وممر بمنعطفات ودائرة قصيرة وضعها Buggster. استعمل «كرّر حتى طاولة العمل» و«إذا كان هنا برغي مرتخٍ» واختيار الاتجاه.",
      },
    },
    convoi: {
      "01-un-ami-en-retard": {
        titre: "صديق متأخر",
        consigne: "صديق عالق في الطريق. امشِ إليه واسحب «ساعد الصديق» ثم قُد الجميع إلى الملجأ.",
      },
      "02-deux-amis": {
        titre: "صديقان",
        consigne: "صديقان وحركة واحدة: امشِ وساعد وامشِ. ضعها داخل «كرّر».",
      },
      "03-la-barricade": {
        titre: "الحاجز",
        consigne: "سدّ Lord Me First الممر بحاجز. خذ الطريق الجانبي وساعد صديقك ثم اصل إلى الملجأ. اليسار واليمين يعتمدان على اتجاه نظر T-Fox.",
      },
      "04-l-escalier-des-amis": {
        titre: "الدرج",
        consigne: "صديق على كل درجة! ابحث عن الحركة التي تتكرر (امشِ، ساعد، در يمينًا، امشِ، در يسارًا) وكرّرها.",
      },
      "05-un-oeil-sur-les-amis": {
        titre: "عين على الأصدقاء",
        consigne: "لا تعرف مسبقًا أين الأصدقاء. كرّر «إذا كان هنا صديق فساعده» وامشِ حتى الملجأ.",
      },
      "06-le-labyrinthe-de-lord": {
        titre: "متاهة Lord",
        consigne: "تدخل القافلة من اليمين ويجب أن تتبع الممر المتعرج. اجمع «كرّر حتى الملجأ» و«إذا كان هنا صديق» واختيار الاتجاه.",
      },
      "07-le-compte-est-bon": {
        titre: "عدّ المجموعة",
        consigne: "احتفظ بمتغير «group» يعدّ الأصدقاء الذين ساعدتهم: ابدأ من 0 وأضف 1 في كل مرة وتوقف عندما يصبح في المجموعة 3.",
      },
      "08-la-fonction-du-convoi": {
        titre: "دالة القافلة",
        consigne: "اكتب دالة «join_friend» (امشِ، ساعد، امشِ) ثم استدعها لكل صديق وانته عند الملجأ.",
      },
    },
    mira: {
      "01-le-premier-trait": {
        titre: "الخط الأول",
        consigne: "قلم Mira يلوّن المربع الذي تقف عليه. امشِ إلى المربع المنقّط ولوّنه بـ «لوّن المربع» ثم اصل إلى القلم.",
      },
      "02-la-ligne": {
        titre: "الخط",
        consigne: "خمسة مربعات متتالية للتلوين. كرّر «امشِ، لوّن» بدل كتابتها خمس مرات.",
      },
      "03-l-escalier": {
        titre: "الدرج",
        consigne: "ارسم الدرج: امشِ، لوّن، در يمينًا، امشِ، لوّن، در يسارًا. هذه الحركة تتكرر! تندفع Atalanta، لذلك لديك 9 كتل فقط.",
      },
      "04-le-carre": {
        titre: "المربع",
        consigne: "ارسم إطار مربع: أربعة أضلاع. ابحث عمّا يتكرر وضعه داخل «كرّر».",
      },
      "05-le-grand-cadre": {
        titre: "الإطار الكبير",
        consigne: "مربع أكبر: كل ضلع فيه ثلاثة مربعات للتلوين. ضع «كرّر» داخل «كرّر» آخر.",
      },
      "06-trois-carres": {
        titre: "ثلاثة مربعات",
        consigne: "اكتب دالة «draw_square» تلوّن مربعًا صغيرًا ثم استدعها ثلاث مرات على طول الصف.",
      },
      "07-le-carre-qui-deborde": {
        titre: "المربع الذي يتجاوز",
        consigne: "مربع Mira لا يُغلق: تنسى أن تدور وتصطدم بالجدار. أضف الكتلة الناقصة.",
      },
    },
    coffre: {
      "01-le-premier-code": {
        titre: "الرمز الأول",
        consigne: "تحتاج الخزنة إلى الرمز 7. امشِ على الأرقام ودوّن كل رقم بـ «دوّن الرقم» (2 + 5) ثم اصل إلى الخزنة.",
      },
      "02-additionner": {
        titre: "الجمع",
        consigne: "تحتاج الخزنة إلى 15. كل الأرقام في الطريق: كرّر «امشِ، دوّن».",
      },
      "03-sauter-les-pairs": {
        titre: "تجاوز الأرقام الزوجية",
        consigne: "الأرقام الفردية فقط تُحسب: 1 + 3 + 5 + 7 = 16. استعمل «إذا كان الرقم فرديًا».",
      },
      "04-le-bon-total": {
        titre: "المجموع الصحيح",
        consigne: "توقف بمجرد أن يكفي المجموع: كرّر حتى «اكتمل المجموع» (الرمز 9) ثم اصعد إلى الخزنة.",
      },
      "05-impair-et-grand": {
        titre: "فردي وكبير",
        consigne: "الرمز 21 يتكون من الأرقام الفردية والتي هي 5 أو أكبر معًا. اجمع اختبارين بـ «و».",
      },
      "06-le-grand-coffre": {
        titre: "الخزنة الكبيرة",
        consigne: "ممر متعرج وجدار حماية وأرقام في كل مكان: دوّنها كلها (الرمز 20) واتبع الممر.",
      },
      "07-le-code-faux": {
        titre: "الرمز الخاطئ",
        consigne: "يجمع البرنامج الأرقام الزوجية، لكن الخزنة تريد الفردية (الرمز 16). ابحث عن الاختبار الخاطئ وصحّحه.",
      },
    },
    detecteur: {
      "01-le-premier-faux": {
        titre: "أول رسالة كاذبة",
        consigne: "رسالة عليها «؟» وسهم: إنها كاذبة. تصفّح حتى تصل إليها واسحب «بلّغ عن الرسالة».",
      },
      "02-le-fil": {
        titre: "الموجز",
        consigne: "تظهر رسالة كاذبة كل رسالتين. كرّر «تصفّح، بلّغ، تصفّح».",
      },
      "03-tout-n-est-pas-faux": {
        titre: "ليس كل شيء كاذبًا",
        consigne: "الرسالة بلا مصدر أو المنتشرة كثيرًا ليست بالضرورة كاذبة: بلّغ فقط عن التي تجمع الاثنين. استعمل «و».",
      },
      "04-ou-bien-ou-bien": {
        titre: "علامة واحدة تكفي",
        consigne: "هذه المرة تكفي علامة مشبوهة واحدة: بلا مصدر أو منتشرة كثيرًا. استعمل «أو».",
      },
      "05-sans-source-mais-calme": {
        titre: "بلا مصدر لكن هادئة",
        consigne: "بلّغ عن الرسائل التي لا مصدر لها لكنها ليست منتشرة كثيرًا. استعمل «و» مع «ليس».",
      },
      "06-le-grand-fil": {
        titre: "الموجز الكبير",
        consigne: "موجز طويل متعرج. بلّغ عن الرسائل بلا مصدر والمنتشرة كثيرًا وتابع اتباع الطريق.",
      },
      "07-le-filtre-troue": {
        titre: "المرشّح المثقوب",
        consigne: "يبلّغ المرشّح عن رسائل كثيرة جدًا: يستعمل «أو» حيث تقول القاعدة «و». صحّحه.",
      },
    },
    cuisine: {
      "01-le-premier-fruit": {
        titre: "أول ثمرة",
        consigne: "على Goki أن يحضر تفاحة صحية إلى الطاولة. امشِ إليها واسحب «خذ الطعام» ثم تابع.",
      },
      "02-le-panier": {
        titre: "السلة",
        consigne: "ثلاث تفاحات على مسافات متساوية. كرّر «امشِ، خذ، امشِ».",
      },
      "03-pas-de-malbouffe": {
        titre: "لا وجبات سريعة",
        consigne: "الطعام الصحي والوجبات السريعة مختلطان. خذ الطعام الصحي فقط: «إذا كان هنا طعام صحي فخذه».",
      },
      "04-les-portions": {
        titre: "الحصص",
        consigne: "تتسع الصينية لثلاث حصص. عُدّها بمتغير «portions»: ابدأ من 0 وأضف 1 كلما أخذ Goki طعامًا وتوقف عند 3.",
      },
      "05-la-recette": {
        titre: "الوصفة",
        consigne: "اكتب وصفة: دالة «pick_food» (امشِ، خذ، در يمينًا، امشِ، خذ، در يسارًا). ثم استدعها ثلاث مرات.",
      },
      "06-le-marche": {
        titre: "السوق",
        consigne: "سوق طويل متعرج فيه وجبات سريعة في الطريق. خذ الطعام الصحي فقط واتبع الطريق.",
      },
      "07-le-plat-incomplet": {
        titre: "الطبق الناقص",
        consigne: "يأخذ Goki الوجبات السريعة ويترك الطعام الصحي: الاختبار خاطئ. صحّحه.",
      },
    },
    labyrinthe: {
      "01-deux-couloirs": {
        titre: "ممران",
        consigne: "يعيد Dex تشغيل اللعبة بممر آخر. لا تعدّ المربعات: تدحرج ما دام الطريق خاليًا، وانعطف يمينًا عندما لا يكون كذلك.",
      },
      "02-droite-ou-gauche": {
        titre: "يمينًا أو يسارًا",
        consigne: "صارت الممرات تنعطف في الاتجاهين. عندما يكون الطريق أمامك مسدودًا، انظر إلى يسارك: هل هناك طريق؟",
      },
      "03-la-main-sur-le-mur": {
        titre: "يد على الجدار",
        consigne: "في المتاهات الحقيقية طرق مسدودة. الحيلة: أبقِ يدك على الجدار الأيمن. إن وُجد طريق على يمينك فاسلكه، وإلا فتابع مستقيمًا، وإلا فانعطف يسارًا.",
      },
      "04-les-grands-labyrinthes": {
        titre: "متاهات ضخمة",
        consigne: "جعل Dex المتاهات أكبر، لكن القاعدة نفسها. يكفي برنامج قصير!",
      },
      "05-le-defi-du-jour": {
        titre: "تحدي اليوم",
        consigne: "كل يوم يبني Dex متاهات جديدة. يجب أن يخرج برنامجك من جميعها. عد غدًا: سيكون عليه أن يعمل مجددًا!",
      },
      "06-le-robot-qui-tourne": {
        titre: "الروبوت الذي يدور في حلقة",
        consigne: "في بعض المتاهات يدور John-Bot في حلقة. ابحث عن الخطأ: القاعدة تنظر إلى جهة لكنها تنعطف إلى الأخرى. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
      "partage": {
        titre: "متاهة صديق",
        consigne: "رسم أحدهم هذه المتاهة من أجلك. اكتب برنامجًا يخرج منها بأقل عدد ممكن من الكتل!",
      },
    },
    usine: {
      "01-tout-garder": {
        titre: "أبقِ كل شيء",
        consigne: "يعمل برنامج Jim مرة لكل قطعة. هذه القطع كلها جيدة: أبقِها جميعًا.",
      },
      "02-les-pieces-cassees": {
        titre: "القطع المكسورة",
        consigne: "دسّ Buggster قطعًا مكسورة على السير. استبعد المكسورة وأبقِ الباقي.",
      },
      "03-rouge-ou-grande": {
        titre: "حمراء أو كبيرة",
        consigne: "قاعدة اليوم: أبقِ القطعة إن كانت حمراء أو كبيرة، واستبعد الباقي. اجمع الشرطين بكتلة «أو».",
      },
      "04-rouge-et-intacte": {
        titre: "حمراء وسليمة",
        consigne: "قاعدة جديدة: أبقِ القطعة فقط إن كانت حمراء وغير مكسورة. استعمل «و» و«ليس».",
      },
      "05-les-trois-premieres": {
        titre: "الثلاث الأولى",
        consigne: "نحتاج ثلاث قطع فقط: أبقِ أول ثلاث قطع غير مكسورة ثم استبعد كل ما بعدها. عُدَّ بمتغيّر: يحتفظ بقيمته من قطعة إلى أخرى.",
      },
      "06-le-tri-de-buggster": {
        titre: "فرز Buggster",
        consigne: "غيّر Buggster القاعدة: تُستبعد قطع جيدة! يجب أن تكون القاعدة «حمراء أو كبيرة». ابحث عن الخطأ. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
    },
    defense: {
      "01-un-seul-couloir": {
        titre: "مسار واحد",
        consigne: "يصل اللاعبون في مسار Farah. التسديد في الفراغ خطأ: سدّد فقط حين يكون في مسارك لاعب.",
      },
      "02-haut-et-bas": {
        titre: "إلى الأعلى والأسفل",
        consigne: "الآن يأتي لاعبون من المسارات الأخرى. اتجه نحوهم («لاعب في الأعلى»، «لاعب في الأسفل») ثم سدّد.",
      },
      "03-tout-le-terrain": {
        titre: "الملعب كله",
        consigne: "يصل لاعبون في عدة مسارات معًا. شرطان «إذا» متتاليان يجعلان Farah تذهب وتجيء! افعل شيئًا واحدًا في الدور: سدّد، وإلا فتحرّك.",
      },
      "04-les-balles": {
        titre: "الكرات",
        consigne: "لدى Farah ثلاث كرات فقط. عندما تنفد عليها إعادة التعبئة (تستغرق الدور كله). تحقق قبل أن تسدّد.",
      },
      "05-le-plan-de-lazyy": {
        titre: "خطة LaZYY",
        consigne: "برنامج LaZYY ينجح في الأيام السهلة لكن ليس اليوم: Farah تذهب وتجيء حين يكون اللاعبون على الجانبين. أصلحه. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
      "06-le-grand-match": {
        titre: "المباراة الكبرى",
        consigne: "لاعبون سريعون ولاعبون نعسانون (z z z) وثلاثة مسارات وثلاث كرات فقط. اجمع كل ما تعلمته!",
      },
    },
    metier: {
      "01-un-fil-colore": {
        titre: "خيط ملوّن",
        consigne: "خيط واحد ملوّن. اجعل اللون يسافر نحو اليمين: يصبح الخيط ملوّنًا حين يكون جاره الأيسر ملوّنًا.",
      },
      "02-dans-les-deux-sens": {
        titre: "في الاتجاهين",
        consigne: "الآن ينتشر اللون في الاتجاهين، إلى اليسار وإلى اليمين. اجمع شرطين.",
      },
      "03-le-fil-qui-s-eteint": {
        titre: "الخيط الذي ينطفئ",
        consigne: "في نموذج Divi ينطفئ الخيط الملوّن لكنه يلوّن جاريه. على الخيط الملوّن أن يفقد لونه، بينما الخيط المجاور لخيط ملوّن يتلوّن. آخر إجراء هو المعتمد: انتبه إلى الترتيب!",
      },
      "04-le-triangle-de-divi": {
        titre: "مثلث Divi",
        consigne: "نمط مشهور: يكون الخيط ملوّنًا إذا كان واحد فقط من جاريه ملوّنًا. تكفي كتلتا «إذا / وإلا» متداخلتان.",
      },
      "05-la-copie-ratee": {
        titre: "النسخة الفاشلة",
        consigne: "يُفترض أن ينسج هذا البرنامج مثلث Divi لكنه يلوّن أكثر من اللازم. ابحث عن الخطأ. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
      "06-le-tissage-chaotique": {
        titre: "النسيج الفوضوي",
        consigne: "أصعب نمط. سيكون الخيط ملوّنًا إذا تحقق واحد فقط من الاثنين: جاره الأيسر ملوّن؛ الخيط نفسه أو جاره الأيمن ملوّن. استعمل الكتل الرسمية «إذا» و«أو» والشرط.",
      },
    },
    course: {
      "01-le-feu-rouge": {
        titre: "الضوء الأحمر",
        consigne: "تعبر Atalanta الممر في منتصفه. تُظهر الأرقام الحمراء متى تكون على كل مربع (0 = الآن). لا تصطدم بها: انتظر اللحظة المناسبة.",
      },
      "02-le-bon-moment": {
        titre: "اللحظة المناسبة",
        consigne: "تغيّر Atalanta إيقاعها في كل مرة (عدة دوريات متتابعة). لا تعدّ الخطوات: اسأل «خطر أمامك؟» وانتظر عند الحاجة فقط.",
      },
      "03-le-virage": {
        titre: "المنعطف",
        consigne: "الفكرة نفسها، مع منعطف في الممر. تحقق من الخطر أولًا ثم تابع الممر.",
      },
      "04-deux-passages": {
        titre: "معبران",
        consigne: "صارت Atalanta تعبر في مكانين، واحدًا بعد الآخر. يكفي برنامج قصير واحد لكل إيقاع!",
      },
      "05-le-feu-vert": {
        titre: "الضوء الأخضر",
        consigne: "يفعل Ronney عكس المطلوب: يركض حين يكون هناك خطر! أصلح البرنامج. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
    },
    semaine: {
      "01-une-journee-normale": {
        titre: "يوم عادي",
        consigne: "تنقص طاقة Goki كل يوم. بلا أكل ولا نوم يُنهَك في اليوم الثالث. امنحه روتينًا يوميًا!",
      },
      "02-du-sport": {
        titre: "الرياضة",
        consigne: "يريد Goki أن يصبح لائقًا: الرياضة في 3 أيام من 4. الترتيب مهم: الرياضة تحتاج إلى طاقة، فكُل ونَم أولًا.",
      },
      "03-garder-de-l-energie": {
        titre: "توفير الطاقة",
        consigne: "أسبوع كامل من الرياضة! لكن كل يوم سيُنهك Goki. مارس الرياضة فقط في الأيام التي تكون طاقته فيها مرتفعة.",
      },
      "04-un-jour-sur-deux": {
        titre: "يوم بعد يوم",
        consigne: "أمر الطبيب: لا رياضة يومين متتاليين (آلام عضلية!). على Goki أن يتذكر هل مارس الرياضة أمس: استعمل متغيرًا.",
      },
      "05-le-planning-oublie": {
        titre: "الجدول المنسي",
        consigne: "جدول Goki يمارس الرياضة مرة واحدة ثم ينسى إعادة ضبط ذاكرته. ابحث عن الخطأ. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
    },
    circuit: {
      "01-la-premiere-led": {
        titre: "الصمام الأول",
        consigne: "صمام مضيء موصول باللوحة. أضئه، ويجب أن يبقى مضاءً طوال الدورات الأربع. يتكرر البرنامج في كل دورة.",
      },
      "02-le-clignotant": {
        titre: "الوميض",
        consigne: "يجب أن يومض الصمام: مضاء، مطفأ، مضاء… يحتفظ بحالته من دورة إلى أخرى. استعمل «الصمام مضاء» لتعرف حالته.",
      },
      "03-le-bouton": {
        titre: "الزر",
        consigne: "يجب أن يكون الصمام مضاءً فقط ما دام الزر مضغوطًا. عند إفلاته عليك إطفاؤه: لن ينطفئ وحده!",
      },
      "04-la-veilleuse-et-l-alarme": {
        titre: "مصباح الليل والإنذار",
        consigne: "يضيء الصمام عندما يكون الجو مظلمًا، ويرنّ الجرس عند الضغط على الزر. مخرجان وشرطان.",
      },
      "05-la-lampe-de-lecture": {
        titre: "مصباح القراءة",
        consigne: "يضيء المصباح فقط إذا كان الجو مظلمًا والزر مضغوطًا معًا. اجمع شرطين بـ«و».",
      },
    },
    circuits: {
      "01-allume-l-ampoule": {
        titre: "أضئ المصباح",
        consigne: "بطارية 3 فولت موجودة. ضع مصباحًا وصله بالبطارية بالأسلاك: سلك من + إلى المصباح وآخر من المصباح إلى −.",
      },
      "02-l-interrupteur": {
        titre: "المفتاح",
        consigne: "أضف مفتاحًا إلى الدارة لإضاءة المصباح وإطفائه. المسه لفتحه أو إغلاقه.",
      },
      "03-proteger-la-led": {
        titre: "احمِ الصمام المضيء",
        consigne: "يضيء الصمام بتيار قليل (نحو 15 ميلي أمبير). على بطارية 9 فولت يحترق وحده! أضف مقاومة لتحديد التيار واختر قيمتها.",
      },
      "04-deux-led": {
        titre: "صمامان مضيئان",
        consigne: "أضئ صمامين ببطارية 9 فولت ومقاومة واحدة فقط. على التسلسل أو التوازي، الأمر لك!",
      },
      "05-en-parallele": {
        titre: "على التوازي",
        consigne: "أضئ مصباحين بكامل القدرة. وضعهما واحدًا بعد الآخر يجعلهما خافتين: امنح كلًّا منهما طريقه الخاص.",
      },
      "06-l-alarme": {
        titre: "الإنذار",
        consigne: "اجعل الجرس يرنّ، لكن فقط عندما تقرر أنت: أضف مفتاحًا.",
      },
      "07-atelier-libre": {
        titre: "ورشة حرة",
        consigne: "كل شيء مسموح: بطارية ومقاومات وصمامات ومصابيح ومفاتيح وجرس ومكثفات. شاهد مكثفًا يُشحن عبر مقاومة!",
      },
    },
    jumeaux: {
      "01-deux-couloirs": {
        titre: "ممران",
        consigne: "يتبع Ronney وFarah البرنامج نفسه في كل دور. يسير كل منهما في ممره: يتقدمان فقط ما دام الطريق خاليًا.",
      },
      "02-la-porte": {
        titre: "الباب",
        consigne: "يسدّ بابٌ طريق Ronney. يبقى مفتوحًا فقط ما دام أحدهما واقفًا على اللوحة التي بلونه. على Farah أن تبقى على اللوحة حتى يصل Ronney إلى الهدف. استعمل «أنا على لوحة» و«صديقي عند الهدف».",
      },
      "03-la-plaque-oubliee": {
        titre: "اللوحة المنسية",
        consigne: "تغادر Farah اللوحة مبكرًا جدًا فيُغلق الباب أمام Ronney. ابحث عن الخطأ. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
      "04-la-chaine": {
        titre: "السلسلة",
        consigne: "لوحتان وبابان: لوحة Ronney تفتح باب Farah، ولوحة Farah تفتح باب Ronney. على Ronney الانتظار على لوحته حتى تقف Farah على لوحتها، وعلى Farah الانتظار حتى يصل Ronney إلى الهدف. ستحتاج إلى «أنا Ronney».",
      },
    },
    chanteur: {
      "01-do-re-mi": {
        titre: "ثلاث نغمات",
        consigne: "اعزف نغمات النموذج الثلاث أثناء عبور المسرح: نغمة على كل مربع ثم تابع التدحرج.",
      },
      "02-quatre-fois": {
        titre: "أربع مرات",
        consigne: "النغمة نفسها أربع مرات. لا تكتبها أربع مرات: استعمل حلقة.",
      },
      "03-deux-notes": {
        titre: "نغمتان",
        consigne: "نغمتان مرة بعد مرة. ضع النغمتين داخل الحلقة.",
      },
      "04-la-couleur-des-notes": {
        titre: "لون النغمات",
        consigne: "تعزف المربعات الذهبية أول نغمة في النموذج، وباقي المربعات النغمة الثانية. انظر إلى المربع قبل أن تعزف.",
      },
      "05-le-sonar": {
        titre: "السونار",
        consigne: "يصدر John-Bot صفيرًا كلما سدّ جدار الطريق ثم ينعطف يمينًا. استعمل كتلة المؤثر الصوتي.",
      },
      "06-la-fausse-note": {
        titre: "النغمة الخاطئة",
        consigne: "بدّلت Divi النغمات في برنامج John-Bot: المربعات الذهبية والعادية معكوسة. ابحث عن الخطأ. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
    },
    monnaie: {
      "01-cent-centimes": {
        titre: "مئة فلس",
        consigne: "قطعتان من فئة 50 فلسًا تساويان درهمًا واحدًا (وقطعتان من 50 سنتًا تساويان يورو واحدًا). خذ القطعتين بـ «خذ القطعة»، ثم اذهب إلى المنضدة.",
      },
      "02-cinq-pieces": { titre: "خمس قطع", consigne: "خمس قطع من فئة 20 فلسًا: كم يساوي ذلك؟ خذها كلها بـ «كرّر»، ثم اذهب إلى المنضدة." },
      "03-pas-trop": { titre: "ولا قطعة زائدة", consigne: "كل القطع معًا أكثر من السعر. لا تأخذ قطعة إلا إذا كانت لا تتجاوز السعر: استعمل «إذا القطعة لا تتجاوز السعر»." },
      "04-le-compte-est-bon": { titre: "المبلغ مضبوط", consigne: "اجمع القطع حتى يصبح المبلغ مضبوطًا («اكرّر حتى» مع «المبلغ مضبوط»)، ثم امشِ إلى المنضدة." },
      "05-que-des-centimes": {
        titre: "قطع صغيرة فقط",
        consigne: "هذا البائع لا يقبل إلا القطع الصغيرة، التي قيمتها أقل من وحدة واحدة: الفلوس. خذ القطعة فقط إذا كانت صغيرة وكانت لا تتجاوز السعر.",
      },
      "06-trop-de-pieces": {
        titre: "قطع كثيرة جدًا",
        consigne: "برنامج Lina يأخذ كل القطع، والبائع يرفض: هذا كثير! ابحث عن الخطأ لتدفع السعر بالضبط. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
      "07-la-grande-rue": {
        titre: "الشارع الكبير",
        consigne: "الشارع ينعطف. كرّر حتى المنضدة: خذ القطعة إذا كانت لا تتجاوز السعر، وتقدّم إذا كان الطريق مفتوحًا، وإلا فاستدر يمينًا.",
      },
    },
    aimants: {
      "01-le-premier-clou": { titre: "المسمار الأول", consigne: "مسمار من الحديد ملقى على الطريق. تقدّم إليه واستعمل «اجذب الشيء»، ثم اصل إلى المحطة." },
      "02-les-trombones": { titre: "مشابك الورق", consigne: "أربعة مشابك من الفولاذ، الواحد بعد الآخر. الفولاذ يُجذب مثل الحديد. استعمل «كرّر»." },
      "03-pas-tout-est-en-fer": {
        titre: "ليس كل شيء من الحديد",
        consigne: "العلبة من الألومنيوم، واللوح من الخشب، والغطاء من البلاستيك: المغناطيس لا يجذبها! اجذب الحديد والفولاذ فقط بـ «إذا حديد أو فولاذ هنا».",
      },
      "04-repousser": {
        titre: "التنافر",
        consigne: "على الطريق مغناطيس قطبه الجنوبي نحو Ferro. مغناطيس Ferro يُظهر قطبه الشمالي: الشمال والجنوب يتجاذبان، وسيلتصقان! اقلب مغناطيسك أولًا، لأن القطبين المتشابهين يتنافران.",
      },
      "05-nord-ou-sud": {
        titre: "شمال أم جنوب؟",
        consigne: "مغانط شمالية وجنوبية متتالية. قبل كل خطوة انظر: إذا كان القطب الذي أمامك معاكسًا لقطبك فاقلب مغناطيسك. هكذا يُدفع كل مغناطيس بعيدًا.",
      },
      "06-le-grand-tri": { titre: "الفرز الكبير", consigne: "أشياء ومغانط مختلطة! كرّر حتى المحطة: اجذب الحديد، واقلب المغناطيس إذا كان أمامك قطب معاكس، ثم تقدّم." },
      "07-l-aimant-a-l-envers": {
        titre: "المغناطيس المقلوب",
        consigne: "يلتصق Ferro بأول مغناطيس فورًا: برنامجه ينظر إلى القطب متأخرًا. ابحث عن الخطأ. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
    },
    squelettes: {
      "01-l-humain": { titre: "الإنسان", consigne: "ضع العظام من الرأس إلى القدمين: الجمجمة، وثلاث فقرات للعمود الفقري، والأضلاع، ثم الذراعين والساقين." },
      "02-le-poisson": {
        titre: "السمكة",
        consigne: "ليس للسمكة ذراعان ولا ساقان: لها زعانف. بعد الجمجمة وزعنفة، يتناوب في عمودها الفقري ست مرات فقرة وأشواك. وينتهي الذيل بزعنفة. استعمل «كرّر».",
      },
      "03-le-singe": { titre: "القرد", consigne: "يشبه القرد الإنسان، لكن ذراعيه أطول. وذيله؟ إنه مصنوع من فقرات: ست فقرات أخرى في آخر العمود الفقري!" },
      "04-la-tortue": {
        titre: "السلحفاة",
        consigne: "ليس للسلحفاة أضلاع منفصلة: إنها ملتحمة بدرعها مع العمود الفقري. ضع الجمجمة، وفقرتين للعنق، والدرع، والقوائم الأربع، ثم ثلاث فقرات للذيل.",
      },
      "05-le-crabe": { titre: "السلطعون", consigne: "ليس في داخل السلطعون أي عظم: هيكله من الخارج، إنه درعه الصلب. ضع الدرع، والكلّابتين، ثم أرجله الثماني المفصلية." },
      "06-le-chimpanze": {
        titre: "الشمبانزي",
        consigne: "هذا البرنامج يبني قردًا… لكن الشمبانزي من القردة العليا: ليس له ذيل! ابحث عن الخطأ. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
    },
    prehistoire: {
      "01-le-premier-silex": { titre: "الصوّان الأول", consigne: "الصوّان حجر صلب جدًا: بتشذيبه تصنع القبيلة أدوات حادة. امشِ إلى الصوّان والتقطه، ثم عد إلى الكهف." },
      "02-le-fagot": { titre: "حزمة الحطب", consigne: "أربع قطع من الحطب للنار، الواحدة بعد الأخرى. استعمل «كرّر»." },
      "03-le-feu": { titre: "النار", consigne: "لإشعال النار تحتاج إلى صوّان وحطب. التقطهما، ثم استعمل «أشعل النار» في الموقد." },
      "04-la-grotte-peinte": {
        titre: "الكهف المرسوم",
        consigne: "كان الناس في ما قبل التاريخ يرسمون الحيوانات على جدران الكهوف بتراب ملوّن. ارسم على الجدران الثلاثة: الحركة تتكرر.",
      },
      "05-la-cueillette": { titre: "قطف التوت", consigne: "على الطريق توت وفطر. احذر، هذا الفطر سام! التقط التوت فقط، بـ «إذا توت هنا»." },
      "06-l-hiver": {
        titre: "الشتاء",
        consigne: "الشتاء قادم: أحضر 3 قطع من الحطب إلى الكهف. لا يستطيع Oka حمل أكثر من ذلك، والحطب ليس في المكان نفسه أبدًا. عُدّه بمتغيّر: التقط فقط إذا كان هنا حطب وكنت تحمل أقل من 3.",
      },
      "07-le-feu-qui-ne-prend-pas": {
        titre: "النار التي لا تشتعل",
        consigne: "النار لا تشتعل: هناك شيء ناقص. شغّل البرنامج، وانظر إلى ما يحمله Oka، ثم صحّحه. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
    },
    donjon: {
      "01-le-premier-coffre": {
        titre: "الصندوق الأول",
        consigne: "في كل صندوق مفتاح مخبّأ. اذهب إلى الصندوق وافتحه، ثم استعمل «افتح» مرة أخرى أمام الباب: المفتاح يفتحه. بعد ذلك، انطلق نحو البوابة.",
      },
      "02-l-epee-de-bois": {
        titre: "السيف الخشبي",
        consigne: "ثلاثة وحوش من الطحلب تسدّ الممر. لا تدُس عليها: المسها بالسيف أولًا («لوّح بالسيف» يصيب المربع الذي أمام Tilo). الحركة تتكرّر.",
      },
      "03-le-levier": { titre: "الرافعة", consigne: "شبكة حديدية تسدّ الطريق إلى البوابة. اسحب الرافعة لترفعها، ثم اسلك الطريق الصحيح." },
      "04-la-salle-aux-tresors": { titre: "قاعة الكنوز", consigne: "هناك صناديق، لكن ليس على كل بلاطة! تقدّم مربعًا مربعًا ولا تفتح إلا إذا كان هناك صندوق: استعمل «إذا»." },
      "05-le-couloir-des-surprises": {
        titre: "ممر المفاجآت",
        consigne: "يتغيّر الممر في كل محاولة: الصناديق والأبواب والوحوش ليست أبدًا في المكان نفسه. يجب أن يعمل برنامج واحد في كل مكان: في كل خطوة، انظر ما هناك وتصرّف.",
      },
      "06-le-geste-du-gardien": { titre: "حركة الحارس", consigne: "ثلاث قاعات متشابهة: وحش وصندوق وباب. علّم Tilo الحركة مرة واحدة فقط (دالة)، ثم استدعها ثلاث مرات." },
      "07-le-donjon-a-l-envers": {
        titre: "القلعة المقلوبة",
        consigne: "في هذا البرنامج خطآن: يدوس Tilo على الوحش، ثم يستدير في الاتجاه الخطأ. جدهما وصحّحهما. اضغط «البرنامج الأصلي» لاسترجاعه.",
      },
    },
  },
  // parcours
  parcours: {
    "premiers-pas": {
      titre: "الخطوات الأولى",
      description: "للبداية: أعطِ الأوامر بالترتيب، ثم كرّرها. السلطعون والموسيقى والتنين وكرة القدم يتناوبون.",
    },
    "decider-seul": {
      titre: "اتخاذ القرارات",
      description: "البطل لا يعرف الطريق مسبقًا: ينظر حوله ويختار. حلقات حتى الوصول، وشروط.",
    },
    "le-grand-voyage": {
      titre: "الرحلة الكبرى",
      description: "المسار الكامل، من الأوامر الأولى إلى المسارات التي تُعزف في الوقت نفسه. كل فكرة مرة واحدة، بالترتيب الصحيح.",
    },
    "les-super-pouvoirs": {
      titre: "القوى الخارقة للبرمجة",
      description: "فكرتان قويتان: تذكّر قيمة في متغيّر، وجمع الحركات في دالة لإعادة استعمالها. يتناوب السلطعون والتنين وكرة القدم والفضاء، وفي النهاية خطأ أخير تصلحه.",
    },
    "la-chasse-aux-bugs": {
      titre: "مطاردة الأخطاء",
      description: "كل برنامج مكتوب بالفعل لكنه يحتوي على خطأ. شغّله وحدّد أين يحدث الخلل وأصلح الكتل. يتناوب السلطعون والتنين وكرة القدم والفضاء.",
    },
    "l-equipe-techeroes": {
      titre: "فريق TecHeroes",
      description: "ستة أبطال وست أفكار: قيادة الأصدقاء والرسم والجمع وكشف الرسائل الكاذبة والطبخ والإصلاح. طريق عبر العوالم الجديدة ينتهي بخطأ يجب إصلاحه.",
    },
    "nouvelles-facons-de-coder": {
      titre: "طرق جديدة للبرمجة",
      description: "ليس المشي فقط: الفرز على سير، والتفاعل في كل دور، والتذكّر من يوم إلى آخر، ونسج الأنماط، ومشاركة برنامج بين بطلين، وعزف الموسيقى. تسعة عوالم وتسع طرق للتفكير.",
    },
    "les-sciences": {
      titre: "العلوم بالكتل",
      description: "القطع النقدية وأجزاؤها، والمغانط، وهياكل الحيوانات العظمية، والحياة في العصر الحجري: اكتشف العالم وأنت تبرمج.",
    },
  },
  // liens extérieurs de l'accueil
  liens: {
  },
};

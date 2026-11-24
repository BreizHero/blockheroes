// Russe (Русский). Chaque langue autre que le français est un fichier comme celui-ci (src/langues/<code>.js),
// avec exactement la même structure : copier ce fichier pour ajouter une langue, puis traduire les textes.
// Les clés (noms à gauche, identifiants de niveaux, valeurs comme "devant" dans les conditions) ne se traduisent pas.

// Порядковое числительное: ordinalRu(3) → "3-я", ordinalRu(3, "й") → "3-й".
const ordinalRu = (n, fin = "я") => `${n}-${fin}`;

// Русское множественное число: plural(n, "звезда", "звезды", "звёзд").
const plural = (n, one, few, many) => {
  if (!Number.isInteger(n)) return few;
  const m10 = Math.abs(n) % 10, m100 = Math.abs(n) % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

export default {
  code: "ru",
  nom: "Русский",
  direction: "ltr",
  // interface commune (accueil, boutons, messages)
  ui: {
    ready: "Собери блоки, а потом нажми «Запустить».",
    empty: "Прикрепи блоки под блок «когда нажат зелёный флажок».",
    stopped: "Программа остановлена. Измени блоки и попробуй ещё раз.",
    run: "Запустить",
    stop: "Стоп",
    reset: "Начать заново",
    back: "← Все игры",
    program: "Твоя программа",
    blocks: "блоки",
    levels: "Уровни",
    stage: "Игровое поле",
    codeSummary: "Посмотреть мой код на JavaScript",
    codeHelp: "Каждый блок — это одна строчка настоящего кода. Вот как его написал бы программист.",
    pythonSummary: "Посмотреть мой код на Python",
    pythonHelp: "Та же программа, написанная на Python: отступы (пробелы в начале строки) показывают, какие блоки находятся внутри цикла или условия.",
    winDialog: "Уровень пройден",
    stay: "Остаться здесь",
    next: "Следующий уровень",
    starsLabel: (n) => `${n} ${plural(n, "звезда", "звезды", "звёзд")} из 3`,
    levelLabel: (i, title, done) => `Уровень ${i}: ${title}${done ? ", пройден" : ""}`,
    boucle: "Программа ходит по кругу: она никогда не дойдёт до конца.",
    levelNum: (i, n) => `Уровень ${i} из ${n}`,
    winTitle: (last) => (last ? "Все уровни пройдены!" : "Молодец!"),
    winText: (n, best, perfect) => perfect
      ? `Идеальная программа: ${n} ${plural(n, "блок", "блока", "блоков")}, самое короткое решение.`
      : `Решено за ${n} ${plural(n, "блок", "блока", "блоков")}. А можно и за ${best} ${plural(best, "блок", "блока", "блоков")}: догадаешься как?`,
    emptyCode: "// Твоя программа пока пустая.\n",
    emptyPython: "# Твоя программа пока пустая.\n",
    departBtn: "Исходная программа",
    departRestored: "Программа с ошибкой снова на месте. Запусти её и найди, что не так.",
    homeEyebrow: "Учимся программировать блоками",
    homeIntro: "Выбери своего героя. В каждой игре ты собираешь блоки и даёшь ему команды: идти, поворачивать, повторять, решать.",
    play: "Играть",
    continue: "Продолжить",
    progress: (d, n) => `Пройдено уровней: ${d} / ${n}`,
    cardLabel: (title, d, n) => `${title}: пройдено уровней ${d} из ${n}`,
    language: "Язык",
    parcoursSection: "Пройди маршрут",
    parcoursIntro: "Уровни из разных миров, в правильном порядке.",
    universSection: "Все миры",
    parcoursEyebrow: "Маршрут",
    parcoursProgress: (d, n) => `Пройдено шагов: ${d} / ${n}`,
    parcoursLabel: (titre, i, n) => `Маршрут «${titre}» · шаг ${i} из ${n}`,
    backParcours: "← Маршрут",
    nextStep: "Следующий шаг",
    winParcours: "Маршрут пройден, молодец!",
    stepDone: "пройдено",
    start: "Начать",
    notions: { sequence: "последовательность", orientation: "повороты", duree: "длительность нот", boucle: "цикл", motif: "повторяющийся узор", action: "действия", condition: "условие", imbrication: "вложенные условия", parallele: "одновременно", etat: "инструменты", creation: "свободное творчество", debogage: "отладка", variable: "переменная", fonction: "функция", logique: "логика", calcul: "арифметика", algorithme: "алгоритм", evenement: "событие", son: "звук" },
    creer: {
      carte: { titre: "Построй лабиринт", accroche: "Нарисуй свой лабиринт, реши его блоками и поделись с другом.", bouton: "Создать" },
      titre: "Построй лабиринт",
      intro: "Нарисуй лабиринт, а потом реши его сам с помощью блоков. Если твоя программа выберется, ты получишь ссылку: друг сможет сыграть в твой лабиринт!",
      grilleLabel: "Редактор лабиринта: нажимай или води, чтобы рисовать",
      outils: { mur: "Стена", chemin: "Путь", depart: "Старт", sortie: "Выход" },
      vider: "Стереть всё",
      taille: "Размер", directionTitre: "Направление старта", max: "Лимит блоков (0 = без лимита)", blocsTitre: "Доступные блоки",
      blocsNoms: { avancer: "Катиться", gauche: "Повернуть налево", droite: "Повернуть направо", repeter: "Повторять", jusqua: "Повторять до выхода", si: "Если", sinon: "Если / иначе" },
      aleatoire: "Случайный лабиринт", murs: "Всё стенами",
      tester: "Проверить мой лабиринт",
      retour: "← Назад в редактор",
      erreurs: { taille: "Этот лабиринт недопустим.", departSortie: "Поставь ровно один старт и один выход.", chemin: "До выхода нельзя добраться от старта: проложи путь!", outils: "Оставь хотя бы блок «катиться»." },
      partage: { titre: (n) => `Твой лабиринт проходится блоками: ${n}!`, texte: "Поделись этой ссылкой: друг попробует превзойти твоё число блоков.", lien: "Ссылка на твой лабиринт", copier: "Скопировать ссылку", copie: "Скопировано!" },
      invalide: "Эта ссылка не ведёт на допустимый лабиринт.",
    },
    son: { actif: "Звук включён", coupe: "Звук выключен" },
    versionTest: "Тестовая версия",
    lire: "Прочитать вслух",
    mode: { titre: "Режим показа", images: "Картинки", mixte: "Картинки и слова", mots: "Слова" },
    credits: { titre: "Авторство и лицензии", intro: "BlockHeroes использует материалы, созданные другими людьми. Здесь указано, что это, кто их сделал и на какой лицензии они используются.", lien: "Авторство", par: "Автор", licence: "Лицензия", fichiers: "Использованные файлы", usages: { voix: "Голоса для чтения вслух (режим картинок), созданные с помощью Piper: французский голос по базе SIWIS (Эдинбургский университет), немецкий голос Торстена Мюллера, английский голос по LJ Speech Кита Ито.", editeur: "Редактор блоков (код без изменений).", police: "Шрифт интерфейса.", sons: "Звуковые образцы для музыкальной студии: пианино, ксилофон, ударные, треугольник и коровий колокольчик (обрезаны, нормализованы и преобразованы в MP3).", guitare: "Образцы гитары для музыкальной студии (обрезаны, нормализованы и преобразованы в MP3).", bruitages: "Звуки животных и природы для свободной студии (обрезаны, нормализованы и преобразованы в MP3). Автор и лицензия каждого звука указаны ниже.", personnages: "Изображения героев и злодеев в играх, используются с разрешения techeroes gGmbH (все права защищены)." } },
    profils: { joueur: "Игрок", invite: "Гость", nouveau: "+ Новый игрок…", prenom: "Имя игрока?", effacer: "Удалить этого игрока", confirmeInvite: () => `Стереть прогресс гостя?`, confirmeSupprimer: (nom) => `Удалить игрока «${nom}» и его прогресс?` },
    ecouter: "Послушать образец",
    sonCode: { note: "playNote", bruitage: "playSound" },
  },
  // libellés de tous les blocs : communs, puis vocabulaire de chaque jeu (blocs maison et blocs officiels de Blockly)
  blocs: {
    communs: {
      start: "когда нажат %1", flag: "зелёный флажок", startHelp: "Здесь начинается программа.",
      left: "повернуть налево ↺", leftHelp: "Поворачивает на четверть круга влево.",
      right: "повернуть направо ↻", rightHelp: "Поворачивает на четверть круга вправо.",
      repeat: "повторить %1 раз %2 %3", repeatHelp: "Выполняет блоки внутри столько раз.",
      untilHelp: "Выполняет блоки внутри, пока герой не доберётся до дома.",
      if: "если %1 то %2 %3", ifHelp: "Выполняет блоки внутри, только если условие верно.",
      ifElse: "если %1 то %2 %3 иначе %4 %5", ifElseHelp: "Выбирает между двумя наборами блоков в зависимости от условия.",
      atGoal: "у цели", conditionHelp: "Проверка «да или нет» про героя и карту, которую вставляют в «если» или цикл.",
      jouerNote: "сыграй ноту %1", jouerNoteAide: "Играет ноту гаммы.",
      notes: { do: "до", re: "ре", mi: "ми", fa: "фа", sol: "соль", la: "ля", si: "си", do2: "высокое до" },
      bruitage: "сыграй звук %1", bruitageAide: "Играет короткий звуковой эффект.",
      bruits: { bip: "писк", succes: "успех", erreur: "ошибка", piece: "монета", sifflet: "свисток" },
    },
    crabe: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить краба" },
      avancer: "шаг вперёд",
      avancerAide: "Краб делает шаг вперёд на одну клетку.",
      jusqua: "повторять, пока не дома",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь ракушка", "coquillage"]],
      actions: { ramasser: { label: "подобрать ракушку", tooltip: "Подбирает ракушку на клетке, где стоит краб." } },
    },
    labo: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить краба" },
      avancer: "шаг вперёд",
      avancerAide: "Краб делает шаг вперёд на одну клетку.",
      jusqua: "повторять, пока не дома",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь ракушка", "coquillage"]],
      actions: { ramasser: { label: "подобрать ракушку", tooltip: "Подбирает ракушку на клетке, где стоит краб." } },
    },
    dragon: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить дракона" },
      avancer: "лететь",
      avancerAide: "Дракон пролетает одну клетку прямо вперёд.",
      jusqua: "повторять до гнезда",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["фонарик впереди", "lanterne"]],
      actions: { souffler: { label: "дохнуть огнём", tooltip: "Зажигает фонарик прямо перед драконом." } },
    },
    football: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "новая комбинация" },
      avancer: "вести мяч",
      avancerAide: "Игрок продвигается с мячом на одну клетку вперёд.",
      jusqua: "повторять до гола",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["ворота видно", "but"], ["партнёра видно", "coequipier"]],
      actions: {
        passer: { label: "отдать пас", tooltip: "Отдаёт пас партнёру прямо впереди, и тот возвращает мяч." },
        tirer: { label: "ударить по воротам", tooltip: "Бьёт прямо вперёд: получится, если ворота на одной линии и ничего не мешает." },
      },
    },
    espace: {
      // libellés des blocs officiels de Blockly (clés Blockly.Msg) propres à ce jeu
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить корабль" },
      avancer: "лететь вперёд",
      avancerAide: "Корабль летит на одну клетку вперёд.",
      jusqua: "повторять, пока не пристыкуемся",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь кристалл", "cristal"], ["впереди мина", "mine"]],
      actions: { ramasser: { label: "собрать кристалл", tooltip: "Собирает кристалл на клетке, где стоит корабль." } },
    },
    musique: {
      note: "сыграть ноту %1 длительностью %2", noteAide: "Играет ноту на выбранном инструменте.",
      son: "сыграть %1 длительностью %2", sonAide: "Играет звук барабана.",
      silence: "пауза %1", silenceAide: "Ничего не играет столько времени.",
      instrument: "инструмент %1", instrumentAide: "Выбирает инструмент для следующих нот этой дорожки.",
      notes: { sol_grave: "низкое соль", la_grave: "низкое ля", si_grave: "низкое си", do: "до", re: "ре", mi: "ми", fa: "фа", sol: "соль", la: "ля", si: "си", do_aigu: "высокое до" },
      sons: { boum: "бум (большой барабан)", tchak: "тчак (малый барабан)", tss: "тсс (хай-хэт)", clap: "хлоп", triangle: "треугольник", cloche: "коровий колокольчик" },
      instruments: { piano: "пианино", synthe: "синтезатор", xylophone: "ксилофон", basse: "бас", guitare: "гитара" },
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "создать мотив", UNNAMED_KEY: "моя мелодия" },
      effet: "сыграть звук %1", effetAide: "Играет звук животного или природы. Он звучит целиком — столько, сколько длится запись.", effets: { chat: "кошка (мяу)", chien: "собака (гав)", coq: "петух (кукареку)", mouton: "овца (бе)", cheval: "лошадь (ржание)", cochon: "свинья (хрю)", oiseau: "птица (чирик)", grenouille: "лягушки (ква)", loup: "волк (вой)", pluie: "дождь", vent: "ветер", vagues: "море (волны)", orage: "гроза (гром)", feu: "огонь (треск)", ruisseau: "ручей", pet: "пук (пук!)" },
      tempo: "темп %1", tempoAide: "Меняет темп следующих нот.", tempos: { lent: "медленный", normal: "обычный", rapide: "быстрый", tres_rapide: "очень быстрый" },
      transposer: "сдвинуть ноты на %1 полутонов", transposerAide: "Поднимает (+) или опускает (−) все следующие ноты: 12 полутонов — это одна октава.",
      volume: "громкость %1", volumeAide: "Меняет громкость следующих нот.", volumes: { doux: "тихо", normal: "обычная", fort: "громко" },
      accord: "играть одновременно", accordAide: "Ноты и звуки внутри начинаются вместе: это аккорд.",
      durees: { "0.25": "¼ доли", "0.5": "½ доли", 1: "1 доля", 2: "2 доли", 3: "3 доли", 4: "4 доли", 8: "8 долей" },
    },
    atelier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Джима" },
      avancer: "идти",
      avancerAide: "Джим делает шаг на одну клетку вперёд.",
      jusqua: "повторять до верстака",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь ослабший винт", "vis"], ["впереди короткое замыкание", "court_circuit"]],
      actions: {
        visser: { label: "затянуть винт", tooltip: "Затягивает ослабший винт на клетке Джима." },
      },
    },
    convoi: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить группу" },
      avancer: "идти",
      avancerAide: "T-Fox делает шаг на одну клетку вперёд.",
      jusqua: "повторять до убежища",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь друг", "ami"], ["впереди баррикада", "barricade"]],
      actions: {
        aider: { label: "помочь другу", tooltip: "Помогает другу, который стоит на клетке T-Fox." },
      },
    },
    mira: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Миру фигуре" },
      avancer: "идти",
      avancerAide: "Мира делает шаг на одну клетку вперёд.",
      jusqua: "повторять до карандаша",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь образец", "modele"], ["впереди препятствие", "obstacle"]],
      actions: {
        peindre: { label: "закрасить клетку", tooltip: "Закрашивает клетку, на которой стоит Мира." },
      },
    },
    coffre: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Матео" },
      avancer: "идти",
      avancerAide: "Матео делает шаг на одну клетку вперёд.",
      jusqua: "повторять до сейфа",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь цифра", "chiffre"], ["чётная цифра", "pair"], ["нечётная цифра", "impair"], ["цифра 5 или больше", "grand"], ["сумма достигнута", "assez"]],
      actions: {
        noter: { label: "записать цифру", tooltip: "Прибавляет цифру этой клетки к сумме (только один раз)." },
      },
    },
    detecteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Анну" },
      avancer: "листать",
      avancerAide: "Анна переходит к следующему сообщению.",
      jusqua: "повторять до конца ленты",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["без источника", "sans_source"], ["широко распространено", "tres_partage"]],
      actions: {
        signaler: { label: "пометить сообщение", tooltip: "Помечает сообщение на клетке Анны как ложное." },
      },
    },
    cuisine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "написать рецепт" },
      avancer: "идти",
      avancerAide: "Гоки делает шаг на одну клетку вперёд.",
      jusqua: "повторять до стола",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь полезная еда", "sain"], ["здесь вредная еда", "malbouffe"]],
      actions: {
        prendre: { label: "взять еду", tooltip: "Кладёт еду с клетки Гоки на поднос." },
      },
    },
    labyrinthe: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить John-Bot" },
      avancer: "катиться",
      avancerAide: "John-Bot катится на одну клетку вперёд.",
      jusqua: "повторять до выхода",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"]],
      actions: {  },
    },
    usine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Джима" },
      avancer: "двигаться",
      avancerAide: "Лента двигается дальше.",
      jusqua: "повторять до конца ленты",
      conditions: [["красная деталь", "rouge"], ["большая деталь", "grande"], ["сломанная деталь", "casse"]],
      actions: {
        garder: { label: "оставить деталь", tooltip: "Отправляет деталь в ящик «оставить»." },
        rejeter: { label: "отбраковать деталь", tooltip: "Отправляет деталь в ящик брака." },
      },
      start: "%1 для каждой детали",
      startHelp: "Блоки ниже выполняются один раз для каждой детали, которая доехала до Джима.",
    },
    defense: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Farah" },
      avancer: "двигаться",
      avancerAide: "Farah двигается.",
      jusqua: "повторять до конца матча",
      conditions: [["игрок на моей дорожке", "ennemi_ici"], ["игрок выше", "ennemi_haut"], ["игрок ниже", "ennemi_bas"], ["мячи кончились", "balles_vides"]],
      actions: {
        monter: { label: "подняться", tooltip: "Farah переходит на дорожку выше." },
        descendre: { label: "спуститься", tooltip: "Farah переходит на дорожку ниже." },
        tirer: { label: "ударить", tooltip: "Бьёт по ближайшему игроку на дорожке Farah (один раз за ход)." },
        recharger: { label: "перезарядить", tooltip: "Пополняет мячи Farah (считается ударом этого хода)." },
      },
      start: "%1 на каждом ходу",
      startHelp: "Блоки ниже выполняются один раз на каждом ходу матча.",
    },
    metier: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Maya" },
      avancer: "ткать",
      avancerAide: "Maya ткёт.",
      jusqua: "повторять до конца гобелена",
      conditions: [["нить окрашена", "colore"], ["левый сосед окрашен", "colore_gauche"], ["правый сосед окрашен", "colore_droite"]],
      actions: {
        colorer: { label: "окрасить нить", tooltip: "В следующем ряду нить будет окрашена." },
        decolorer: { label: "убрать цвет нити", tooltip: "В следующем ряду нить не будет окрашена." },
      },
      start: "%1 для каждой нити",
      startHelp: "Блоки ниже выполняются для каждой нити ряда на каждом поколении.",
    },
    course: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Ronney" },
      avancer: "бежать",
      avancerAide: "Ronney бежит на одну клетку вперёд.",
      jusqua: "повторять до цели",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["опасность впереди", "danger_devant"]],
      actions: {
        attendre: { label: "ждать", tooltip: "Ronney стоит на месте один шаг (Аталанта идёт дальше)." },
      },
    },
    semaine: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Гоки дню" },
      avancer: "дальше",
      avancerAide: "День продолжается.",
      jusqua: "повторять до конца недели",
      conditions: [["мало энергии", "energie_basse"], ["много энергии", "energie_haute"], ["последний день", "dernier_jour"]],
      actions: {
        manger: { label: "поесть", tooltip: "Гоки ест: +2 энергии. Занимает один из 3 слотов дня." },
        dormir: { label: "поспать", tooltip: "Гоки отдыхает: +3 энергии. Занимает один слот." },
        sport: { label: "заняться спортом", tooltip: "Гоки занимается спортом: −4 энергии, +1 к форме. Нужно минимум 4 энергии. Занимает один слот." },
      },
      start: "%1 каждый день",
      startHelp: "Блоки ниже выполняются один раз в день.",
    },
    circuit: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "запрограммировать плату" },
      avancer: "продолжить",
      avancerAide: "Цикл продолжается.",
      jusqua: "повторять до конца циклов",
      conditions: [["кнопка нажата", "bouton_appuye"], ["темно", "il_fait_nuit"], ["светодиод горит", "led_allumee"]],
      actions: {
        allumer_led: { label: "включить светодиод", tooltip: "Подаёт ток на светодиод: он горит, пока его не выключат." },
        eteindre_led: { label: "выключить светодиод", tooltip: "Отключает ток от светодиода." },
        sonner: { label: "включить зуммер", tooltip: "Зуммер звучит только в этом цикле." },
      },
    },
    jumeaux: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить близнецов" },
      avancer: "бежать",
      avancerAide: "Герой бежит на одну клетку вперёд.",
      jusqua: "повторять, пока оба не у цели",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["я Ronney", "moi_ronney"], ["я Farah", "moi_farah"], ["я на плите", "plaque_ici"], ["мой друг у цели", "ami_au_but"], ["мой друг на плите", "ami_sur_plaque"]],
      actions: {
        attendre: { label: "ждать", tooltip: "Герой остаётся на месте на этом ходу." },
      },
      start: "%1 на каждом ходу",
      startHelp: "Блоки ниже выполняются на каждом ходу, сначала для Ronney, потом для Farah.",
    },
    chanteur: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить John-Bot песне" },
      avancer: "катиться",
      avancerAide: "John-Bot катится на одну клетку вперёд.",
      jusqua: "повторять до сцены",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь золотая клетка", "doree"], ["препятствие впереди", "obstacle"]],
      actions: {  },
    },
    monnaie: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Лину" },
      avancer: "идти",
      avancerAide: "Лина делает шаг на одну клетку вперёд.",
      jusqua: "повторять до прилавка",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь монета", "piece"], ["монета не больше цены", "rentre"], ["здесь мелкая монета", "centimes"], ["сумма точная", "paye"]],
      actions: { prendre: { label: "взять монету", tooltip: "Добавляет монету или купюру с этой клетки к тому, что платит Лина." } },
    },
    aimants: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Ферро" },
      avancer: "ехать вперёд",
      avancerAide: "Ферро проезжает одну клетку вперёд.",
      jusqua: "повторять до станции",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь железо или сталь", "metal"], ["впереди магнит", "aimant"], ["впереди противоположный полюс", "oppose"]],
      actions: {
        attirer: { label: "притянуть предмет", tooltip: "Магнит притягивает предмет на клетке Ферро, если он из железа или стали." },
        retourner: { label: "перевернуть магнит", tooltip: "Меняет полюс, повёрнутый вперёд: север становится югом, юг — севером." },
      },
    },
    squelettes: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "собрать" },
      avancer: "дальше",
      avancerAide: "Переход к следующей кости.",
      jusqua: "повторять, пока скелет не готов",
      conditions: [],
      actions: {
        crane: { label: "поставить череп", tooltip: "Череп защищает мозг." },
        vertebre: { label: "поставить позвонок", tooltip: "Позвонки, один за другим, образуют позвоночник, а у многих животных и хвост." },
        cote: { label: "поставить рёбра", tooltip: "Рёбра защищают сердце и лёгкие. У рыбы это тонкие косточки." },
        bras: { label: "поставить руку (переднюю лапу)", tooltip: "Передняя конечность: рука у человека и обезьяны, передняя лапа у черепахи." },
        jambe: { label: "поставить ногу (заднюю лапу)", tooltip: "Задняя конечность: нога у человека и обезьяны, задняя лапа у черепахи." },
        nageoire: { label: "поставить плавник", tooltip: "Рыба плавает плавниками, а не лапами." },
        carapace: { label: "поставить панцирь", tooltip: "Черепаха: панцирь сросся с рёбрами и позвоночником. Краб: твёрдый панцирь — это его скелет, снаружи." },
        pince: { label: "поставить клешню", tooltip: "Две клешни краба — часть его наружного скелета." },
        patte: { label: "поставить членистую ногу", tooltip: "У краба восемь членистых ног, покрытых твёрдым панцирем." },
      },
    },
    prehistoire: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Оку" },
      avancer: "идти",
      avancerAide: "Ока делает шаг на одну клетку вперёд.",
      jusqua: "повторять до пещеры",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["здесь кремень", "silex"], ["здесь дрова", "bois"], ["здесь ягоды", "baies"], ["здесь очаг", "foyer"], ["здесь стена для рисунка", "paroi"]],
      actions: {
        ramasser: { label: "подобрать", tooltip: "Подбирает то, что лежит на клетке Оки: кремень, дрова или ягоды." },
        allumer: { label: "развести огонь", tooltip: "У очага: Ока ударяет кремнем о камень, и искры поджигают дрова (одно полено сгорает)." },
        peindre: { label: "нарисовать на стене", tooltip: "Рисует животное на стене пещеры цветной землёй." },
      },
    },
    donjon: {
      officiels: { PROCEDURES_DEFNORETURN_TITLE: "научить Тило" },
      avancer: "вперёд",
      avancerAide: "Тило делает шаг на одну клетку вперёд.",
      jusqua: "повторять до портала",
      conditions: [["путь впереди", "devant"], ["путь слева", "gauche"], ["путь справа", "droite"], ["впереди монстр", "monstre"], ["впереди запертая дверь", "porte"], ["здесь сундук", "coffre"], ["здесь рычаг", "levier"]],
      actions: {
        ouvrir: { label: "открыть", tooltip: "Открывает сундук на клетке Тило (в нём спрятан ключ) или ключом дверь перед ним." },
        frapper: { label: "взмахнуть мечом", tooltip: "Тило касается монстра перед собой деревянным мечом, и монстр убегает." },
        activer: { label: "потянуть рычаг", tooltip: "На рычаге: поднимает все решётки в подземелье." },
      },
    },
  },
  // textes de chaque jeu (titre, libellés des blocs, noms des fonctions JavaScript, messages)
  jeux: {
    crabe: {
      titre: "Краб-программист",
      accroche: "Проведи краба через риф к его актинии и собери по дороге ракушки.",
      notions: ["последовательности", "циклы", "условия"],
      page: {
        eyebrow: "Краб-программист · Задание по программированию",
        headline: "Запрограммируй краба",
        intro: "Поставь блоки под зелёный флажок и запусти программу: краб выполнит твои команды одну за другой.",
        canvasLabel: "Риф: краб, его дорожка и его актиния",
      },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "pickUpShell();" },
        arrivee: "isHome()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", coquillage: "shellHere()" },
      },
      messages: {
        running: "Краб выполняет твою программу…",
        reset: "Краб вернулся на старт.",
        win: "Молодец, краб добрался до дома!",
        crash: "Ой! Краб врезался в коралл. Посмотри, где он остановился.",
        actionfail: "На этой клетке нет ракушки.",
        short: "Краб остановился, не дойдя до актинии. Каких-то блоков не хватает или они стоят не по порядку.",
        targets: (left) => `Краб дома, но осталось собрать ещё ${left} ${plural(left, "ракушку", "ракушки", "ракушек")}.`,
      },
    },
    labo: {
      titre: "Лаборатория блоков",
      accroche: "Попробуй официальные блоки Blockly по одному: циклы, логика, числа, переменные, процедуры и списки.",
      notions: ["циклы", "логика", "переменные", "процедуры"],
      page: {
        eyebrow: "Лаборатория блоков · Испытания",
        headline: "Попробуй блоки",
        intro: "Каждый уровень знакомит с одним официальным блоком. Перетащи его в программу и запусти.",
        canvasLabel: "Испытательный риф: краб, его путь и его актиния",
      },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "pickUpShell();" },
        arrivee: "isHome()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", coquillage: "shellHere()" },
      },
      messages: {
        running: "Краб выполняет твою программу…",
        reset: "Краб вернулся на старт.",
        win: "Молодец, краб добрался до дома!",
        crash: "Ой! Краб врезался в коралл. Посмотри, где он остановился.",
        actionfail: "На этой клетке нет ракушки.",
        short: "Краб остановился, не дойдя до актинии. Каких-то блоков не хватает или они стоят не по порядку.",
        targets: (left) => `Краб дома, но осталось собрать ещё ${left} ${plural(left, "ракушку", "ракушки", "ракушек")}.`,
      },
    },
    dragon: {
      titre: "Маленький дракон",
      accroche: "Помоги маленькому дракону долететь до гнезда и зажги все фонарики его огненным дыханием.",
      notions: ["последовательности", "циклы", "условия", "действие впереди"],
      page: {
        eyebrow: "Маленький дракон · Задание по программированию",
        headline: "Запрограммируй дракона",
        intro: "Поставь блоки под зелёный флажок: дракон летит, поворачивает и дышит огнём, чтобы зажечь фонарики, а потом возвращается в гнездо.",
        canvasLabel: "Небо дракона: горы, фонарики и его гнездо",
      },
      code: {
        appels: { avancer: "fly();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", souffler: "breatheFire();" },
        arrivee: "atNest()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", lanterne: "lanternAhead()" },
      },
      messages: {
        running: "Дракон выполняет твою программу…",
        reset: "Дракон вернулся на старт.",
        win: "Молодец, дракон вернулся в гнездо!",
        crash: "Ой! Дракон во что-то врезался. Он не может пролетать сквозь горы и фонарики.",
        actionfail: "Дракон дохнул огнём в пустоту: прямо перед ним нет фонарика.",
        short: "Дракон остановился, не долетев до гнезда. Каких-то блоков не хватает или они стоят не по порядку.",
        targets: (left) => `Дракон дома, но осталось зажечь ещё ${left} ${plural(left, "фонарик", "фонарика", "фонариков")}.`,
      },
    },
    football: {
      titre: "Футбол",
      accroche: "Обведи защитников, отдай пас партнёрам и забей гол точным ударом.",
      notions: ["последовательности", "вложенные циклы", "условия", "видеть далеко"],
      page: {
        eyebrow: "Футбол · Задание по программированию",
        headline: "Запрограммируй игрока",
        intro: "Поставь блоки под зелёный флажок: игрок ведёт мяч, поворачивает, пасует и бьёт, когда видит ворота.",
        canvasLabel: "Поле: игрок, защитники, партнёры по команде и ворота",
      },
      code: {
        appels: { avancer: "dribble();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", passer: "passBall();", tirer: "shoot();" },
        arrivee: "goalScored()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", but: "goalInSight()", coequipier: "teammateInSight()" },
      },
      messages: {
        running: "Игрок выполняет твою программу…",
        reset: "Игрок вернулся в центр поля.",
        win: "ГО-О-ОЛ! Отличная игра!",
        crash: "Ой! Игрок столкнулся с защитником или выбежал за поле.",
        actionfail: "Мимо! Мяч летит прямо: партнёр или ворота должны быть впереди на одной линии, и ничего не должно мешать.",
        short: "Матч закончился, а игрок так и не забил. Каких-то блоков не хватает или они стоят не по порядку.",
        targets: (left) => `Гол! Но ${left} ${plural(left, "партнёр", "партнёра", "партнёров")} по команде ${plural(left, "остался", "остались", "остались")} без паса.`,
      },
    },
    espace: {
      titre: "Космическая миссия",
      accroche: "Проведи маленький корабль между астероидами к роботу, собирая кристаллы и обходя мины.",
      notions: ["последовательности", "циклы", "условия", "отладка"],
      page: {
        eyebrow: "Космическая миссия · Задание по программированию",
        headline: "Запрограммируй корабль",
        intro: "Собери блоки под зелёным флажком: маленький корабль летит, поворачивает и собирает кристаллы, чтобы добраться до ждущего робота, не задев ни астероид, ни мину.",
        canvasLabel: "Космос: корабль, астероиды, мины, кристаллы и робот",
      },
      code: {
        appels: { avancer: "flyForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", ramasser: "collectCrystal();" },
        arrivee: "isDocked()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", cristal: "crystalHere()", mine: "mineAhead()" },
      },
      messages: {
        running: "Корабль выполняет твою программу…",
        reset: "Корабль вернулся на старт.",
        win: "Молодец, робот спасён!",
        crash: "Бах! Корабль врезался в астероид или мину. Посмотри, где он остановился.",
        actionfail: "На этой клетке нет кристалла.",
        short: "Корабль остановился, не долетев до робота. Каких-то блоков не хватает или они стоят не по порядку.",
        targets: (left) => `Робот спасён, но осталось собрать ещё ${left} ${plural(left, "кристалл", "кристалла", "кристаллов")}.`,
      },
    },
    musique: {
      titre: "Музыкальная студия",
      accroche: "Сочиняй музыку блоками: ноты, барабаны, инструменты и несколько дорожек, которые звучат вместе.",
      notions: ["последовательности", "циклы", "параллельные дорожки"],
      page: {
        eyebrow: "Музыкальная студия · Задание по программированию",
        headline: "Сочини свою музыку",
        intro: "Каждый блок играет ноту или звук, один за другим. Несколько блоков «зелёный флажок» звучат одновременно, как музыканты в группе.",
        canvasLabel: "Партитура: одна строка на дорожку, один цвет на ноту",
      },
      code: { quand: "whenFlagClicked", note: "playNote", son: "playSound", silence: "rest", instrument: "setInstrument", tempo: "temp", transposer: "sdvinut", volume: "gromkost", accord: "vmeste", effet: "zvuk" },
      messages: {
        model: "Послушать образец",
        modelPlaying: "Внимательно послушай образец…",
        running: "Твоя музыка играет…",
        reset: "Музыка остановлена.",
        win: "Молодец, именно так!",
        winLibre: "Прекрасная мелодия!",
        vide: "Твоя музыка пока пустая: добавь блоки под зелёный флажок.",
        tropDeBlocs: (max) => `Можно использовать не больше ${max} ${plural(max, "блока", "блоков", "блоков")}. Найди, что повторяется!`,
        tropLong: "Твоя музыка слишком длинная: используй поменьше повторов.",
        court: (manque) => `Музыка должна длиться хотя бы 8 долей: осталось добавить ${manque} ${plural(manque, "долю", "доли", "долей")}.`,
        pistes: (attendues, jouees) => `Нужно, чтобы одновременно звучали ${attendues} ${plural(attendues, "дорожка", "дорожки", "дорожек")}, а у тебя их ${jouees}. Добавь блок «когда нажат зелёный флажок».`,
        note: (i, attendu, joue) => `${ordinalRu(i)} нота должна быть ${attendu}, а у тебя звучит ${joue}.`,
        manque: (i, attendu) => `Чего-то не хватает: ${ordinalRu(i)} нота должна быть ${attendu}.`,
        enTrop: (i) => `Начиная с ${ordinalRu(i, "й")} ноты идут лишние ноты.`,
        instrument: (nom) => `Ноты верные, но эта дорожка должна звучать на инструменте: ${nom}.`,
        unePiste: "Одна из дорожек не совпадает. ",
        silenceNom: "пауза",
        pendant: (nom, duree) => `${nom} (${duree})`,
        vide2: "Здесь появится твоя музыка",
        piste: (i) => `${i}`,
        pasDeSon: "На этом устройстве нет звука, но партитуру всё равно видно.",
      },
    },
    studio: {
      titre: "Свободная студия",
      accroche: "Сочиняй что хочешь: все ноты, ударные, инструменты, темп, громкость и аккорды здесь.",
      notions: ["свободное творчество", "последовательности", "параллельно"],
      page: {
        eyebrow: "Свободная студия · Творчество",
        headline: "Сочиняй свободно",
        intro: "Здесь нет задания: собирай блоки как хочешь. Несколько блоков «зелёный флажок» играют одновременно, а «играть одновременно» делает аккорды.",
        canvasLabel: "Партитура: одна строка на дорожку, один цвет на ноту",
      },
      messages: { libreJoue: "Сыграно! Измени мелодию и сыграй снова." },
    },
    atelier: {
      titre: "Мастерская Джима",
      accroche: "Помоги Джиму починить машину: затяни каждый ослабший винт и берегись багов Баггстера.",
      notions: ["последовательности", "отладка", "функции"],
      page: {
        eyebrow: "Мастерская Джима · Задание по программированию",
        headline: "Запрограммируй Джима",
        intro: "Собери блоки под зелёным флажком: Джим идёт вдоль машины, затягивает ослабшие винты и доходит до верстака. Баггстер испортил некоторые программы: найди ошибку и исправь её.",
        canvasLabel: "Мастерская: Джим, ослабшие винты, короткие замыкания и верстак",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", visser: "tightenScrew();" },
        arrivee: "atWorkbench()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", vis: "looseScrewHere()", court_circuit: "shortCircuitAhead()" },
      },
      messages: {
        running: "Джим выполняет твою программу…",
        reset: "Джим снова на старте.",
        win: "Молодец, машина починена!",
        crash: "Ой! Джим врезался в стену или в короткое замыкание Баггстера.",
        actionfail: "На этой клетке нет ослабшего винта.",
        short: "Джим остановился, не дойдя до верстака. Не хватает блоков, или они стоят не в том порядке.",
        targets: (left) => `Джим у верстака, но ещё ${left} ${plural(left, "винт остался ослабшим", "винта остались ослабшими", "винтов остались ослабшими")}.`,
      },
    },
    convoi: {
      titre: "Караван",
      accroche: "Приведи друзей в убежище: T-Fox никого не бросает, даже когда Лорд Я-Первый преграждает путь.",
      notions: ["циклы", "условия", "переменные"],
      page: {
        eyebrow: "Караван · Задание по программированию",
        headline: "Запрограммируй T-Fox",
        intro: "Собери блоки под зелёным флажком: T-Fox идёт, поворачивает и помогает каждому отставшему другу, а потом доходит до убежища. Никто не должен остаться позади!",
        canvasLabel: "Карта: T-Fox, друзья, которым нужна помощь, баррикады Лорда Я-Первого и убежище",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", aider: "helpFriend();" },
        arrivee: "atShelter()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", ami: "friendHere()", barricade: "barricadeAhead()" },
      },
      messages: {
        running: "T-Fox выполняет твою программу…",
        reset: "T-Fox снова на старте.",
        win: "Молодец, никто не остался позади!",
        crash: "Ой! T-Fox врезался в стену или в баррикаду Лорда Я-Первого.",
        actionfail: "На этой клетке нет друга, которому можно помочь.",
        short: "T-Fox остановился, не дойдя до убежища. Не хватает блоков, или они стоят не в том порядке.",
        targets: (left) => `T-Fox дошёл до убежища, но ${plural(left, "остался", "остались", "остались")} позади ещё ${left} ${plural(left, "друг", "друга", "друзей")}. Не бросай никого!`,
      },
    },
    mira: {
      titre: "Мастерская Миры",
      accroche: "Рисуй с черепашкой Миры: закрашивай образец клетку за клеткой, используя как можно меньше блоков.",
      notions: ["циклы", "функции", "планирование"],
      page: {
        eyebrow: "Мастерская Миры · Задание по программированию",
        headline: "Запрограммируй Миру",
        intro: "Собери блоки под зелёным флажком: Мира идёт и закрашивает клетки пунктирного образца, а потом заканчивает у карандаша. Аталанта несётся, не думая: составь план до запуска и используй мало блоков!",
        canvasLabel: "Доска для рисования: Мира, пунктирный образец, закрашенные клетки и карандаш",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", peindre: "paintSquare();" },
        arrivee: "atPencil()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", modele: "modelHere()", obstacle: "obstacleAhead()" },
      },
      messages: {
        running: "Мира выполняет твою программу…",
        reset: "Мира снова на старте.",
        win: "Молодец, рисунок готов!",
        crash: "Ой! Мира врезалась в стену или в препятствие.",
        actionfail: "Эта клетка не входит в образец: здесь нечего закрашивать.",
        short: "Мира остановилась, не дойдя до карандаша. Не хватает блоков, или они стоят не в том порядке.",
        targets: (left) => `Мира дошла до карандаша, но ${left} ${plural(left, "клетка образца осталась незакрашенной", "клетки образца остались незакрашенными", "клеток образца остались незакрашенными")}.`,
      },
    },
    coffre: {
      titre: "Сейф с цифрами",
      accroche: "Записывай цифры, которые встречаешь, и открой сейф: сумма должна быть в точности равна коду.",
      notions: ["арифметика", "условия", "логика"],
      page: {
        eyebrow: "Сейф с цифрами · Задание по программированию",
        headline: "Запрограммируй Матео",
        intro: "Собери блоки под зелёным флажком: Матео идёт, записывает цифры и доходит до сейфа. Сейф откроется, только если сумма записанных цифр в точности равна коду. Брандмауэры 404-Evil Hacker преграждают некоторые проходы.",
        canvasLabel: "Коридор к сейфу: Матео, цифры, брандмауэры и сейф с суммой и кодом",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", noter: "noteDigit();" },
        arrivee: "atVault()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", chiffre: "digitHere()", pair: "isEven()", impair: "isOdd()", grand: "isFiveOrMore()", assez: "totalReached()" },
      },
      messages: {
        running: "Матео выполняет твою программу…",
        reset: "Матео снова на старте.",
        win: "Молодец, сейф открыт!",
        crash: "Ой! Матео врезался в стену или в брандмауэр.",
        actionfail: "Здесь нечего записывать: нет цифры, или она уже записана.",
        short: "Сейф остался закрытым. Матео должен дойти до него с суммой, в точности равной коду.",
        targets: (left) => `Сейф остался закрытым: осталось ещё ${left}.`,
      },
    },
    detecteur: {
      titre: "Детектор",
      accroche: "Листай ленту и помечай только ложные сообщения: проверяй признаки, прежде чем действовать.",
      notions: ["логика", "условия", "циклы"],
      page: {
        eyebrow: "Детектор · Задание по программированию",
        headline: "Запрограммируй Анну",
        intro: "Собери блоки под зелёным флажком: Анна листает сообщения и помечает ложные. «?» означает «без источника», стрелка — «широко распространено». Осторожно: пометить правдивое сообщение — ошибка!",
        canvasLabel: "Лента: Анна, сообщения с их признаками и конец ленты",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", signaler: "flagMessage();" },
        arrivee: "atEndOfFeed()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", sans_source: "noSource()", tres_partage: "widelyShared()" },
      },
      messages: {
        running: "Анна выполняет твою программу…",
        reset: "Анна снова на старте.",
        win: "Молодец, все ложные сообщения помечены!",
        crash: "Ой! Анна врезалась в стену или в экран Мистера Вора Мозгов.",
        actionfail: "Это сообщение нельзя помечать: оно правдивое!",
        short: "Анна остановилась, не дойдя до конца ленты. Не хватает блоков, или они стоят не в том порядке.",
        targets: (left) => `Анна дошла до конца, но ${left} ${plural(left, "ложное сообщение проскочило", "ложных сообщения проскочили", "ложных сообщений проскочило")}.`,
      },
    },
    cuisine: {
      titre: "Кухня Гоки",
      accroche: "Наполни поднос полезной едой, оставь вредную и неси всё на стол.",
      notions: ["переменные", "функции", "условия"],
      page: {
        eyebrow: "Кухня Гоки · Задание по программированию",
        headline: "Запрограммируй Гоки",
        intro: "Собери блоки под зелёным флажком: Гоки идёт по кухне, берёт полезную еду (зелёные яблоки), оставляет вредную и несёт всё на стол.",
        canvasLabel: "Кухня: Гоки, полезная еда, вредная еда и стол",
      },
      code: {
        appels: { avancer: "walk();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", prendre: "takeFood();" },
        arrivee: "atTable()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", sain: "healthyHere()", malbouffe: "junkHere()" },
      },
      messages: {
        running: "Гоки выполняет твою программу…",
        reset: "Гоки снова на старте.",
        win: "Молодец, поднос сбалансирован!",
        crash: "Ой! Гоки врезался в стену.",
        actionfail: "Это не полезная еда: Гоки не должен её брать!",
        short: "Гоки остановился, не дойдя до стола. Не хватает блоков, или они стоят не в том порядке.",
        targets: (left) => `Стол накрыт, но на подносе ${plural(left, "не хватает", "не хватает", "не хватает")} ещё ${left} ${plural(left, "полезного продукта", "полезных продуктов", "полезных продуктов")}.`,
      },
    },
    labyrinthe: {
      titre: "Слепой робот",
      accroche: "John-Bot не видит карту, а Dex постоянно перезапускает игру: напиши одну программу, которая выведет из любого лабиринта.",
      notions: ["алгоритмы", "условия", "циклы"],
      page: {
        eyebrow: "Слепой робот · Задание по программированию",
        headline: "Запрограммируй John-Bot",
        intro: "Поставь блоки под зелёный флажок: John-Bot катится по лабиринту к выходу. Но после каждого запуска Dex перезапускает игру с другими лабиринтами: твоя программа должна работать во всех, поэтому пиши правила, а не маршрут.",
        canvasLabel: "Лабиринт: John-Bot, стены и портал выхода",
      },
      code: {
        appels: { avancer: "roll();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();" },
        arrivee: "atExit()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()" },
      },
      messages: {
        running: "John-Bot выполняет твою программу…",
        reset: "John-Bot снова в начале.",
        win: "Отлично, John-Bot выбирается из любого лабиринта!",
        crash: "Ой! John-Bot врезался в стену.",
        actionfail: "—",
        short: "John-Bot остановился, не дойдя до выхода. Не хватает блоков, или они стоят не в том порядке. Возможно, Dex ещё и поменял лабиринт!",
        targets: (left) => `John-Bot у выхода, но осталось ещё: ${left}.`,
      },
    },
    usine: {
      titre: "Сортировочная лента",
      accroche: "Детали едут к Джиму: напиши правило, которое оставляет хорошие и отбраковывает остальные, что бы ни подсунул Баггстер.",
      notions: ["условия", "логика", "переменные"],
      page: {
        eyebrow: "Сортировочная лента · Задание по программированию",
        headline: "Запрограммируй Джима",
        intro: "Твоя программа выполняется один раз для каждой детали, которая доехала до Джима. Посмотри на деталь (красная? большая? сломанная?) и реши: оставить или отбраковать. Ошибка в сортировке останавливает ленту!",
        canvasLabel: "Лента: детали, Джим, Баггстер и два ящика",
      },
      code: {
        appels: { garder: "keepPiece();", rejeter: "rejectPiece();" },
        arrivee: "atEndOfBelt()",
        conditions: { rouge: "isRed()", grande: "isBig()", casse: "isBroken()" },
      },
      messages: {
        running: "Лента движется…",
        reset: "Лента снова в начале.",
        win: "Отлично, каждая деталь лежит в нужном ящике!",
        crash: "Ой! На ленте что-то пошло не так.",
        actionfail: "Эта деталь уже отсортирована: одно решение на деталь.",
        short: "Лента остановилась, не дойдя до конца.",
        erreur: "Ой! Деталь попала не в тот ящик, и лента остановилась.",
        oubli: "Деталь проехала несортированной. Каждую деталь нужно оставить или отбраковать.",
        targets: (left) => `Осталось деталей: ${left}.`,
      },
    },
    defense: {
      titre: "Защита Farah",
      accroche: "Игроки LaZYY медленно, но верно идут к воротам: напиши правило, по которому Farah реагирует на каждом ходу.",
      notions: ["события", "условия", "приоритеты"],
      page: {
        eyebrow: "Защита Farah · Задание по программированию",
        headline: "Запрограммируй Farah",
        intro: "Твоя программа выполняется один раз на каждом ходу: сначала игроки LaZYY приближаются к воротам на одну колонку, потом реагирует Farah. Она может перейти на дорожку выше или ниже и сделать один удар за ход по ближайшему игроку на своей дорожке. Если игрок дойдёт до ворот, это проигрыш!",
        canvasLabel: "Поле: дорожки, Farah, игроки LaZYY и ворота",
      },
      code: {
        appels: { monter: "moveUp();", descendre: "moveDown();", tirer: "shoot();", recharger: "reload();" },
        arrivee: "matchOver()",
        conditions: { ennemi_ici: "playerInLane()", ennemi_haut: "playerAbove()", ennemi_bas: "playerBelow()", balles_vides: "outOfBalls()" },
      },
      messages: {
        running: "Матч идёт…",
        reset: "Поле снова в начале.",
        win: "Отлично, никто не забил!",
        crash: "Ой! Farah врезалась в край поля.",
        actionfail: "На этой дорожке не в кого бить, или мяч не готов: один удар за ход.",
        short: "Матч остановился слишком рано.",
        but: "Гол! Игрок LaZYY добрался до ворот.",
        sansballe: "Мячи кончились! Перезаряди перед ударом.",
        targets: (left) => `Осталось: ${left}.`,
      },
    },
    metier: {
      titre: "Ткацкий станок Maya",
      accroche: "Выткай гобелен нить за нитью: найди правило, которое повторит образец Divi.",
      notions: ["узоры", "логика", "правила"],
      page: {
        eyebrow: "Ткацкий станок Maya · Задание по программированию",
        headline: "Запрограммируй Maya",
        intro: "Твоя программа выполняется для каждой нити ряда на каждом поколении: каждая нить смотрит на ряд выше (на себя и двух соседей) и решает, будет ли она окрашена в следующем ряду. Без действия нить сохраняет цвет, а последнее действие побеждает. Выткай точно золотой пунктирный образец, иначе победит подделка Divi!",
        canvasLabel: "Станок: сотканные ряды, золотой образец, Maya и Divi",
      },
      code: {
        appels: { colorer: "colorThread();", decolorer: "uncolorThread();" },
        arrivee: "tapestryDone()",
        conditions: { colore: "isColored()", colore_gauche: "leftIsColored()", colore_droite: "rightIsColored()" },
      },
      messages: {
        running: "Maya ткёт…",
        reset: "Станок снова в начале.",
        win: "Отлично, гобелен совпадает с образцом!",
        crash: "—",
        actionfail: "—",
        short: "Гобелен не совпадает с образцом: неверные нити красные, пропущенные обведены красным.",
        targets: (left) => `Осталось: ${left}.`,
      },
    },
    course: {
      titre: "Гонка с Аталантой",
      accroche: "Пересеки стадион, не попавшись: Аталанта быстрая, поэтому всё решает выбор момента.",
      notions: ["тайминг", "условия", "циклы"],
      page: {
        eyebrow: "Гонка с Аталантой · Задание по программированию",
        headline: "Запрограммируй Ronney",
        intro: "Ronney пересекает стадион до цели. Аталанта идёт по маршруту (красные цифры показывают, где она на каждом шаге: 0 — сейчас) и делает шаг каждый раз, когда Ronney идёт, поворачивает или ждёт. Если они окажутся на одной клетке или поменяются клетками, Ronney пойман!",
        canvasLabel: "Стадион: Ronney, пронумерованный маршрут Аталанты и цель",
      },
      code: {
        appels: { avancer: "run();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attendre: "wait();" },
        arrivee: "atGoal()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", danger_devant: "dangerAhead()" },
      },
      messages: {
        running: "Ronney отправился в путь…",
        reset: "Ronney снова в начале.",
        win: "Отлично, Ronney добежал до цели!",
        crash: "Ой! Ronney врезался в стену.",
        actionfail: "—",
        short: "Ronney остановился, не дойдя до цели. Не хватает блоков, или они стоят не в том порядке.",
        pris: "Поймали! Аталанта поймала Ronney: они оказались на одной клетке или поменялись клетками.",
        targets: (left) => `Осталось: ${left}.`,
      },
    },
    semaine: {
      titre: "Неделя Гоки",
      accroche: "Спланируй дни Гоки: есть, спать и заниматься спортом с нужной энергией, пока Dex пытается не дать ему уснуть за играми.",
      notions: ["переменные", "условия", "режим дня"],
      page: {
        eyebrow: "Неделя Гоки · Задание по программированию",
        headline: "Запрограммируй Гоки",
        intro: "Твоя программа — обычный день Гоки: она выполняется раз в день, а переменные помнят всё от одного дня к другому. Каждое утро Гоки теряет энергию. Он может сделать до 3 дел в день: поесть (+2 энергии), поспать (+3) или позаниматься спортом (−4 энергии, +1 к форме). Достигни цели по форме, не растратив всю энергию!",
        canvasLabel: "Гоки, шкалы энергии и формы, дни недели и три слота дня",
      },
      code: {
        appels: { manger: "eat();", dormir: "sleep();", sport: "exercise();" },
        arrivee: "weekOver()",
        conditions: { energie_basse: "lowEnergy()", energie_haute: "highEnergy()", dernier_jour: "lastDay()" },
      },
      messages: {
        running: "Неделя началась…",
        reset: "Неделя снова в начале.",
        win: "Отлично, у Гоки была прекрасная неделя!",
        crash: "Ой! Что-то пошло не так.",
        actionfail: "На сегодня времени больше нет: только 3 дела в день.",
        short: "Неделя закончилась, но цель не достигнута: Гоки не хватает формы, или у него не осталось энергии.",
        epuise: "Гоки выбился из сил: он начал день без энергии или решил заняться спортом, имея меньше 4.",
        courbature: "Болят мышцы! Заниматься спортом два дня подряд — слишком много.",
        targets: (left) => `Осталось: ${left}.`,
      },
    },
    circuit: {
      titre: "Схема",
      accroche: "Запрограммируй маленькую электронную плату: светодиод, зуммер, кнопка и датчик света — как в Arduino.",
      notions: ["электроника", "условия", "цикл loop()"],
      page: {
        eyebrow: "Схема · Задание по программированию",
        headline: "Запрограммируй плату",
        intro: "Твоя программа — это функция loop() платы: она выполняется в каждом цикле, снова и снова. Светодиод помнит своё состояние от цикла к циклу (горит, пока его не выключат); зуммер звучит только в том цикле, где ты его включил. В каждом цикле кнопка может быть нажата, а датчик сообщает, темно ли. Под схемой полоса показывает контуром, что должна делать плата, а закрашенным — что она делает.",
        canvasLabel: "Электронная плата со светодиодом, зуммером, кнопкой, датчиком света и полосой циклов",
      },
      code: {
        appels: {"allumer_led": "svetodiodVkl();", "eteindre_led": "svetodiodVykl();", "sonner": "zummer();"},
        arrivee: "cikly_zakoncheny()",
        conditions: {"bouton_appuye": "knopkaNazhata()", "il_fait_nuit": "temno()", "led_allumee": "svetodiodGorit()"},
      },
      messages: {
        running: "Плата запускается…",
        reset: "Плата вернулась к началу.",
        win: "Отлично, твоя схема делает именно то, что нужно!",
        crash: "Ой! Что-то пошло не так.",
        short: "Циклы ещё не закончились.",
        faux: "Этот цикл не совпадает с заданием: посмотри на красную клетку в полосе.",
        targets: (left) => `Осталось: ${left}.`,
      },
    },
    circuits: {
      titre: "Лаборатория схем",
      accroche: "Настоящий симулятор: ставь детали, тяни провода и смотри, как течёт ток. Берегись: светодиоды перегорают!",
      notions: ["электроника", "закон Ома", "симуляция"],
      page: {
        eyebrow: "Лаборатория схем · Задание",
        headline: "Собери схему",
        intro: "Добавляй детали кнопками, двигай и поворачивай их, а потом тяни провода между их выводами, проводя пальцем или мышью от одной точки к другой. Симуляция идёт в реальном времени: цвет провода показывает его напряжение (синий — 0 В, оранжевый — напряжение батарейки), а белые точки — ток. Коснись детали, чтобы измерить её, изменить значение или разомкнуть выключатель. Светодиод без резистора перегорает!",
        canvasLabel: "Экран измерений: напряжение и ток выбранной детали",
      },
      messages: {
        zone: "Твоя схема",
        moins: "Меньшее значение",
        plus: "Большее значение",
        zoneLabel: "Область сборки схемы",
        pivoter: "Повернуть",
        supprimer: "Удалить",
        fil: "Провод",
        ouvrir: "Разомкнуть",
        fermer: "Замкнуть",
        composants: { pile: "Батарейка", resistance: "Резистор", led: "Светодиод", ampoule: "Лампочка", interrupteur: "Выключатель", buzzer: "Зуммер", condensateur: "Конденсатор" },
        ajouter: (n) => `Добавить: ${n}`,
        composantsNb: "Детали",
        win: "Отлично, твоя схема делает именно то, что нужно!",
        winTexte: (n, best, parfait) => parfait ? `Готово! Деталей: ${n} — это минимум!` : `Готово, деталей: ${n}. Можно обойтись ${best}: сможешь найти как?`,
        libre: "Свободная мастерская: пробуй что угодно!",
        pret: "Добавь детали и соедини их проводами.",
        reset: "Схема вернулась к началу.",
        tientBon: "Работает! Подержи ещё немного…",
        causes: {
        surcharge: "Короткое замыкание! Батарейка перегружена: ток не встречает ни одной детали.",
        grille: "Деталь перегорела: слишком большой ток. Добавь резистор или измени его значение и начни заново.",
        exige: "Не хватает детали, названной в задании.",
        allume: "Пока не то: посмотри, что горит, а что нет.",
        fond: "Лампочки светят слишком слабо: они делят ток.",
        courant: "Ток не в нужных пределах: измени значение резистора.",
        sonne: "Зуммер не звучит: ему нужен ток.",
        },
        leds: ["красный", "жёлтый", "зелёный", "синий"],
        mesure: "Коснись детали, чтобы измерить её напряжение и ток.",
        tension: "Напряжение",
        courant: "Ток",
        puissance: "Мощность",
        vueReelle: "Реалистичный вид",
        vueSchema: "Схематичный вид",
      },
    },
    jumeaux: {
      titre: "Близнецы",
      accroche: "Ronney и Farah выполняют одну и ту же программу по очереди: заставь их сотрудничать, чтобы открыть двери.",
      notions: ["сотрудничество", "условия", "ожидание"],
      page: {
        eyebrow: "Близнецы · Задание по программированию",
        headline: "Запрограммируй близнецов",
        intro: "Ronney и Farah выполняют одну программу: на каждом ходу сначала Ronney выполняет её целиком, потом Farah. Оба должны дойти до золотого круга. Плита держит открытой дверь того же цвета, пока на ней кто-то стоит, так что им нужно работать вместе! Если за целый ход никто не двигался, они застряли.",
        canvasLabel: "Карта: Ronney, Farah, плиты, двери и две цели",
      },
      code: {
        appels: { avancer: "run();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attendre: "wait();" },
        arrivee: "bothAtGoal()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", moi_ronney: "iAmRonney()", moi_farah: "iAmFarah()", plaque_ici: "onPlate()", ami_au_but: "friendAtGoal()", ami_sur_plaque: "friendOnPlate()" },
      },
      messages: {
        running: "Близнецы отправились в путь…",
        reset: "Близнецы снова в начале.",
        win: "Отлично, оба дошли до цели!",
        crash: "Ой! Герой врезался в стену или закрытую дверь.",
        actionfail: "—",
        short: "Близнецы остановились, не дойдя до целей. Не хватает блоков, или они стоят не в том порядке.",
        bloque: "Застряли! За целый ход никто не двигался: кто-то вечно ждёт другого.",
        targets: (left) => `Осталось: ${left}.`,
      },
    },
    chanteur: {
      titre: "Поющий робот",
      accroche: "Пройди сцену и сыграй точную мелодию звуковыми блоками: Divi подражает голосам, и одна фальшивая нота даёт ей победу.",
      notions: ["звук", "циклы", "условия"],
      page: {
        eyebrow: "Поющий робот · Задание по программированию",
        headline: "Запрограммируй John-Bot",
        intro: "John-Bot идёт через сцену к Divi. По пути он должен сыграть мелодию, показанную сверху (нажми «Послушать образец»), звуковыми блоками. Нужные звуки в нужном порядке, иначе победит подражание Divi!",
        canvasLabel: "Сцена: John-Bot, золотые клетки, Divi и мелодия, которую нужно сыграть",
      },
      code: {
        appels: { avancer: "roll();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();" },
        arrivee: "atStage()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", doree: "goldenSquare()", obstacle: "obstacleAhead()" },
      },
      messages: {
        running: "John-Bot на сцене…",
        reset: "John-Bot снова в начале.",
        win: "Отлично, мелодия безупречна!",
        crash: "Ой! John-Bot врезался в стену.",
        actionfail: "—",
        short: "John-Bot остановился, не дойдя до сцены. Не хватает блоков, или они стоят не в том порядке.",
        faussenote: "Неверная мелодия! John-Bot на сцене, но Divi услышала неверный или пропущенный звук.",
        targets: (left) => `Осталось: ${left}.`,
      },
    },
    monnaie: {
      titre: "Лавка Лины",
      accroche: "Плати точную цену монетами и купюрами, в евро или другой валюте, и узнай, что такое копейки и центы.",
      notions: ["деньги", "арифметика", "условия"],
      page: {
        eyebrow: "Лавка Лины · Задание по программированию",
        headline: "Запрограммируй Лину",
        intro: "Собери блоки под зелёным флажком: Лина собирает монеты на рыночной улице и должна прийти к прилавку ровно с нужной суммой. Каждая валюта делится на монеты помельче: 1 рубль = 100 копеек, 1 евро = 100 центов, 1 рупия = 100 пайс, а 1 биткоин = 100 миллионов сатоши. Выбери валюту вверху картинки.",
        canvasLabel: "Рыночная улица: Лина, монеты и купюры и прилавок с уплаченной суммой и ценой",
      },
      messages: {
        running: "Лина выполняет твою программу…",
        reset: "Лина снова на старте.",
        win: "Отлично, сумма точная!",
        crash: "Ой! Лина врезалась в стену.",
        actionfail: "На этой клетке нет монеты.",
        short: "Лина остановилась, не дойдя до прилавка. Не хватает блоков, или они стоят не в том порядке.",
        targets: (left) => `Осталось: ${left}.`,
        trop: "Слишком много денег! Продавцу нужна точная цена: Лина взяла лишнюю монету.",
        pasassez: "Не хватает денег: чтобы заплатить, нужны ещё монеты.",
        unite: "Здесь платят только мелкими монетами — дешевле одной единицы (меньше 1 ₽, 1 € …).",
      },
      etiquettes: { prix: "Цена:", monnaie: "Валюта" },
      devises: {
        EUR: { nom: "евро (€)", court: "ц." },
        USD: { nom: "доллар ($)", court: "¢" },
        GBP: { nom: "фунт стерлингов (£)", court: "п." },
        INR: { nom: "рупия (₹)", court: "пайс" },
        RUB: { nom: "рубль (₽)", court: "коп." },
        AED: { nom: "дирхам (AED)", court: "филс" },
        BTC: { nom: "биткоин (₿)", court: "sat" },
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
      titre: "Робот-магнит",
      accroche: "Ферро притягивает железо и сталь, но не алюминий и не дерево. И осторожно с полюсами: север и юг притягиваются, одинаковые полюса отталкиваются.",
      notions: ["магниты", "условия", "логика"],
      page: {
        eyebrow: "Робот-магнит · Задание по программированию",
        headline: "Запрограммируй Ферро",
        intro: "Собери блоки под зелёным флажком: магнитом Ферро собирает предметы из железа и стали (гвозди, скрепки), а потом едет к своей станции. Магнит не притягивает алюминий, дерево и пластик. У каждого магнита два полюса, северный (красный) и южный (синий): одинаковые полюса отталкиваются, противоположные притягиваются и слипаются.",
        canvasLabel: "Путь Ферро: предметы, лежащие магниты с их полюсом и зарядная станция",
      },
      messages: {
        running: "Ферро выполняет твою программу…",
        reset: "Ферро снова на старте.",
        win: "Отлично, Ферро всё рассортировал и доехал до станции!",
        crash: "Ой! Ферро врезался в стену.",
        actionfail: "Магнит здесь ничего не притягивает: он притягивает только железо и сталь, а не алюминий, дерево или пластик.",
        short: "Ферро остановился, не доехав до станции. Не хватает блоков, или они стоят не в том порядке.",
        targets: (left) => `Ферро на станции, но ещё ${left} ${plural(left, "железный предмет остался", "железных предмета остались", "железных предметов остались")} лежать.`,
        colle: "Щёлк! Магниты слиплись: противоположные полюса притягиваются. Переверни магнит, прежде чем ехать дальше.",
      },
      poles: { N: "С", S: "Ю" },
      code: {
        appels: { avancer: "moveForward();", tourner_gauche: "turnLeft();", tourner_droite: "turnRight();", attirer: "attract();", retourner: "flipMagnet();" },
        arrivee: "atStation()",
        conditions: { devant: "pathAhead()", gauche: "pathLeft()", droite: "pathRight()", metal: "ironHere()", aimant: "magnetAhead()", oppose: "oppositePoleAhead()" },
      },
    },
    squelettes: {
      titre: "Музей скелетов",
      accroche: "Собери скелет человека, рыбы, обезьяны, черепахи и краба: у каждого свои особенности.",
      notions: ["тело", "последовательности", "циклы"],
      page: {
        eyebrow: "Музей скелетов · Задание по программированию",
        headline: "Собери скелет",
        intro: "Ставь кости по порядку, от головы к хвосту: пустые места показаны пунктиром. Позвонки образуют позвоночник. У рыбы плавники и косточки, хвост обезьяны состоит из позвонков, рёбра черепахи срослись с панцирем… а у краба вообще нет костей: его скелет снаружи!",
        canvasLabel: "Витрина музея: скелет, который собирают кость за костью",
      },
      messages: {
        running: "Кости встают на место…",
        reset: "Витрина снова пуста.",
        win: "Отлично, скелет собран!",
        crash: "—",
        actionfail: "—",
        short: "Скелет не закончен: не хватает костей.",
        targets: (left) => `Не хватает ещё: ${left}.`,
        mauvais: "Здесь должна быть другая кость. Посмотри на место с пунктиром и на красную кость.",
        entrop: "Лишняя кость: у этого животного здесь больше ничего нет.",
        exo: "У краба нет костей внутри! Его скелет снаружи — это его твёрдый панцирь (наружный скелет).",
      },
      animaux: { humain: "Человек", poisson: "Рыба", singe: "Обезьяна", chimpanze: "Шимпанзе", tortue: "Черепаха", crabe: "Краб" },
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
      titre: "Племя Оки",
      accroche: "Поживи в каменном веке вместе с Окой: собирай кремни, разводи огонь, расписывай пещеру и готовься к зиме.",
      notions: ["первобытность", "последовательности", "переменные"],
      page: {
        eyebrow: "Племя Оки · Задание по программированию",
        headline: "Запрограммируй Оку",
        intro: "Очень давно, в каменном веке, не было ни металла, ни магазинов. Собери блоки под зелёным флажком: Ока собирает кремни и дрова, разводит огонь, ударяя кремнем о камень (искры поджигают дрова), рисует животных на стенах пещеры, собирает ягоды, не трогая ядовитые грибы, а потом возвращается в пещеру.",
        canvasLabel: "Земля Оки: кремни, дрова, ягоды, грибы, очаги, стены и пещера",
      },
      messages: {
        running: "Ока выполняет твою программу…",
        reset: "Ока снова на старте.",
        win: "Отлично, племя гордится Окой!",
        crash: "Ой! Ока врезался в скалу.",
        actionfail: "Здесь нечего делать. Чтобы развести огонь, нужно стоять у очага, имея кремень и дрова.",
        short: "Ока остановился, не дойдя до пещеры. Не хватает блоков, или они стоят не в том порядке.",
        targets: (left) => `Ока у пещеры, но по пути осталось сделать ещё: ${left}.`,
        poison: "Стоп! Этот гриб ядовитый: его не собирают. Собирай только ягоды.",
        lourd: "Слишком тяжело! Ока может нести только 3 полена: считай их.",
        froid: "Не хватит дров на зиму: нужно принести в пещеру 3 полена.",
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
      titre: "Подземелье Тило",
      accroche: "Исследуй старое подземелье вместе с лисёнком Тило: открывай сундуки, находи ключи, прогоняй монстров и тяни рычаги.",
      notions: ["приключение", "условия", "функции"],
      page: {
        eyebrow: "Подземелье Тило · Задание по программированию",
        headline: "Запрограммируй Тило",
        intro: "Тило, юный лисёнок-исследователь, отправился в старое подземелье. Собери блоки под зелёным флажком: Тило открывает сундуки (в каждом спрятан ключ), открывает этими ключами двери, прогоняет моховых монстров деревянным мечом, тянет рычаги, которые поднимают решётки, и выходит через портал.",
        canvasLabel: "Подземелье: Тило, сундуки, двери, монстры, рычаг, решётки и портал",
      },
      messages: {
        running: "Тило выполняет твою программу…",
        reset: "Тило вернулся на старт.",
        win: "Отлично, Тило выбрался из подземелья!",
        crash: "Ой! Тило врезался в стену, запертую дверь или решётку.",
        actionfail: "Здесь нечего делать: посмотри, что лежит на клетке Тило или прямо перед ним.",
        short: "Тило остановился, не дойдя до портала. Не хватает блоков, или они стоят не в том порядке.",
        targets: (left) => `Тило у портала, но ${left % 10 === 1 && left % 100 !== 11 ? `${left} сундук остался закрытым` : `закрытых сундуков осталось: ${left}`}.`,
        monstre: "Ой! Тило наступил на монстра. Сначала коснись его мечом.",
        sanscle: "Эта дверь заперта, а у Тило нет ключа: сначала открой сундук.",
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
        titre: "Первые шаги",
        consigne: "Краб хочет вернуться домой, к своей актинии. Перетащи блок «шаг вперёд» под жёлтый блок столько раз, сколько нужно, и нажми «Запустить».",
      },
      "02-le-virage": {
        titre: "Поворот",
        consigne: "Дорожка поворачивает! Краб поворачивается на месте. Осторожно: где у него лево и право, зависит от того, куда он смотрит.",
      },
      "03-zigzag": {
        titre: "Зигзаг",
        consigne: "Дорожка-лесенка. Сколько блоков нужно, чтобы спуститься вниз?",
      },
      "04-repeter": {
        titre: "Повторяй",
        consigne: "Эта дорожка очень длинная, а блоков у тебя всего 3. Оранжевый блок «повторить» выполняет то, что внутри, несколько раз.",
      },
      "05-l-escalier": {
        titre: "Лестница",
        consigne: "Заметил узор на уровне «Зигзаг»? Положи его внутрь блока «повторить»: для этой большой лестницы хватит 7 блоков.",
      },
      "06-les-coquillages": {
        titre: "Ракушки",
        consigne: "Собери все ракушки, прежде чем зайти в актинию. Найди, что повторяется!",
      },
      "07-le-tourbillon": {
        titre: "Водоворот",
        consigne: "Краб должен решать сам. «Повторять, пока не дома» работает, пока он не доберётся, а «если … иначе» помогает выбрать: идти вперёд, если впереди путь, а иначе повернуть.",
      },
      "08-le-labyrinthe": {
        titre: "Лабиринт",
        consigne: "Теперь дорожка поворачивает в обе стороны. Краб смотрит вперёд, потом налево, и только потом выбирает. Подсказка: блок «если» можно положить внутрь другого.",
      },
      "09-la-chasse-aux-tresors": {
        titre: "Охота за сокровищами",
        consigne: "Водоворот вернулся, а в нём спрятаны ракушки. На каждой клетке краб должен проверить, нет ли ракушки у него под клешнями.",
      },
      "10-le-programme-deraille": {
        titre: "Программа сбилась",
        consigne: "Программа краба уже готова, но по пути ломается: она пытается подобрать ракушку там, где её нет. Запусти её, найди недостающий шаг в цикле и исправь.",
      },
      "11-le-compteur": {
        titre: "Счётчик",
        consigne: "Обе части пути одинаковой длины. Создай переменную n, один раз задай ей эту длину и используй n в обоих блоках «повторить».",
      },
      "12-le-sac-a-coquillages": {
        titre: "Мешок ракушек",
        consigne: "Считай ракушки в переменной: начни с 0, прибавляй 1 за каждую подобранную и иди, пока в мешке меньше 3. Актиния сразу за последней ракушкой.",
      },
      "13-le-geste-oublie": {
        titre: "Забытое движение",
        consigne: "Программа вызывает функцию «pick_step» три раза, но краб приходит без всех ракушек. Открой функцию, найди, чего не хватает, и исправь.",
      },
    },
    labo: {
      "01-tant-que": {
        titre: "Повторять, пока не",
        consigne: "Перетащи блок «повторять, пока не», вставь в него проверку «у цели» и положи внутрь «шаг вперёд». Краб идёт, пока не окажется дома.",
      },
      "02-si-sinon": {
        titre: "Если, иначе",
        consigne: "Путь извилист. В цикле «повторять, пока не» с проверкой «у цели» используй «если путь впереди — шаг вперёд, иначе — повернуть направо».",
      },
      "03-repeter-n": {
        titre: "Повторить n раз",
        consigne: "Возьми официальный блок «повторить раз»: сосчитай клетки до актинии и введи число.",
      },
      "04-sinon-si": {
        titre: "Иначе если",
        consigne: "На каждом повороте путь разветвляется. Используй «если … иначе если … иначе»: вперёд, если свободно, иначе налево, если можно, иначе направо.",
      },
      "05-non": {
        titre: "Не",
        consigne: "Повторяй, пока краб НЕ у цели: вставь «не» в блок «повторять, пока», а проверку «у цели» — в «не».",
      },
      "06-et": {
        titre: "И",
        consigne: "Подбирай ракушки только на перекрёстках, где свободно и слева, И справа. Соедини две проверки через «и».",
      },
      "07-ou": {
        titre: "Или",
        consigne: "Ракушки прячутся там, где сбоку есть ниша — слева ИЛИ справа. Соедини две проверки через «или».",
      },
      "08-calcul": {
        titre: "Вычисление",
        consigne: "До актинии 6 клеток. Вставь вычисление (например, 2 × 3) в «повторить раз».",
      },
      "09-variable": {
        titre: "Переменная",
        consigne: "Создай переменную n со значением 6, затем повтори «шаг вперёд» n раз: возьми блок «n», чтобы использовать её значение.",
      },
      "10-changer": {
        titre: "Изменить переменную",
        consigne: "Новая переменная равна 0. Доведи её до 6 блоком «увеличить n на», затем повтори «шаг вперёд» n раз.",
      },
      "11-comparer": {
        titre: "Сравнение",
        consigne: "Поставь n в 0 и повторяй, пока n < 5: иди вперёд и каждый раз прибавляй 1 к n.",
      },
      "12-procedure": {
        titre: "Процедура",
        consigne: "Путь — лестница из одних и тех же четырёх движений. Определи процедуру с этими движениями и вызови её три раза.",
      },
      "13-parametre": {
        titre: "Параметр",
        consigne: "Определи процедуру с параметром n, которая идёт вперёд на n клеток (кнопка ⚙ добавляет n). Вызови её с 3, поверни направо, вызови с 2.",
      },
      "14-liste": {
        titre: "Список",
        consigne: "Положи список [3, 2] в переменную. Пройди вперёд столько клеток, сколько в первом элементе, поверни направо, затем столько, сколько во втором.",
      },
      "15-longueur": {
        titre: "Длина списка",
        consigne: "Положи в переменную список из 3 элементов и повтори «шаг вперёд» столько раз, какова длина списка.",
      },
    },
    dragon: {
      "01-premier-envol": {
        titre: "Первый полёт",
        consigne: "Маленький дракон летит домой, в гнездо. Перетащи блок «лететь» под жёлтый блок столько раз, сколько нужно, и нажми «Запустить».",
      },
      "02-premiere-lanterne": {
        titre: "Первый фонарик",
        consigne: "Фонарик ждёт, когда его зажгут. Дракон дышит огнём прямо перед собой: поверни его к фонарику, прежде чем дохнуть.",
      },
      "03-l-allee-des-lanternes": {
        titre: "Аллея фонариков",
        consigne: "Три фонарика и всё время одни и те же движения. Найди узор и положи его внутрь блока «повторить».",
      },
      "04-le-tour-de-la-montagne": {
        titre: "Вокруг горы",
        consigne: "Дракон облетает гору и не знает, сколько клеток лететь. Блоки «повторять до гнезда» и «если … иначе» помогут ему решать самому.",
      },
      "05-lanternes-cachees": {
        titre: "Спрятанные фонарики",
        consigne: "Некоторые фонарики спрятались слева от дорожки, но не везде. На каждой клетке дракон смотрит налево и дышит огнём, только если видит фонарик.",
      },
      "06-la-grande-tournee": {
        titre: "Большой облёт",
        consigne: "Снова вокруг горы, а на каждом углу фонарик. Дракон должен зажечь каждый фонарик перед собой, прежде чем повернуть.",
      },
      "07-la-torche-capricieuse": {
        titre: "Капризный факел",
        consigne: "Дракон выдыхает огонь на каждой клетке, даже там, где нет фонаря! Запусти программу и исправь её так, чтобы дракон дышал огнём, только если есть фонарь.",
      },
      "08-la-recette-du-dragon": {
        titre: "Рецепт дракона",
        consigne: "Над дорогой висят три фонаря. Напиши функцию из четырёх движений, зажигающих один фонарь (лететь, налево, дохнуть огнём, направо), и вызови её три раза.",
      },
    },
    football: {
      "01-coup-d-envoi": {
        titre: "Начало матча",
        consigne: "Игрок не может зайти в ворота: он должен ударить, когда ворота прямо перед ним. Веди мяч до угла, повернись к воротам и бей!",
      },
      "02-le-contournement": {
        titre: "Поворот за поворотом",
        consigne: "Путь поворачивает дважды: сначала направо, потом налево, и только потом удар по воротам. Осторожно: где лево и право, зависит от того, куда смотрит игрок.",
      },
      "03-la-course": {
        titre: "Рывок",
        consigne: "Длинный забег вдоль боковой линии! Вместо того чтобы снова и снова ставить один и тот же блок, используй «повторить», потом поверни и бей.",
      },
      "04-le-une-deux": {
        titre: "Стеночка",
        consigne: "Партнёр ждёт мяч. Пас летит по прямой так далеко, как нужно: отдай ему пас, а потом иди забивать.",
      },
      "05-le-slalom": {
        titre: "Слалом",
        consigne: "Кругом защитники! Путь повторяется: найди узор и положи его внутрь блока «повторить». Не больше 6 блоков.",
      },
      "06-l-echauffement": {
        titre: "Разминка",
        consigne: "Три длинные ступеньки. Даже с одним «повторить» получается слишком длинно: положи «повторить» внутрь другого «повторить». Не больше 7 блоков.",
      },
      "07-voir-le-but": {
        titre: "Видеть ворота",
        consigne: "Игрок не знает дороги. На каждом шаге он смотрит: если видит ворота — бьёт, иначе идёт вперёд или поворачивает, если путь закрыт.",
      },
      "08-la-passe-decisive": {
        titre: "Решающая передача",
        consigne: "Партнёры ждут наверху поля, но не везде! На каждой клетке смотри вверх: передавай, только если там есть партнёр. Потом беги дальше и бей по воротам.",
      },
      "09-la-grande-finale": {
        titre: "Большой финал",
        consigne: "Два партнёра и ворота, и неизвестно, где они. Перед каждым шагом: пас, если видишь партнёра, удар, если видишь ворота, а иначе вперёд или поворот.",
      },
      "10-le-tir-manque": {
        titre: "Неудачный удар",
        consigne: "Игрок обводит защитников зигзагом, но бьёт слишком рано, и мяч летит прямо в защитника. Запусти программу, найди ошибку в цикле и исправь её.",
      },
      "11-le-compteur-de-passes": {
        titre: "Счётчик передач",
        consigne: "Три партнёра окружают игрока. Считай передачи в переменной: повторяй, пока она меньше 3 (передать, повернуть направо, прибавить 1), затем бей по воротам.",
      },
    },
    espace: {
      "01-decollage": {
        titre: "Взлёт",
        consigne: "Маленький корабль хочет долететь до робота, который ждёт его у причала. Перетащи блок «лететь вперёд» под жёлтый блок столько раз, сколько нужно, и нажми «Запустить».",
      },
      "02-virage-serre": {
        titre: "Крутой поворот",
        consigne: "Путь поворачивает между астероидами! Корабль поворачивает на месте. Осторожно: где у него лево и право, зависит от того, куда он смотрит.",
      },
      "03-demi-tour": {
        titre: "Разворот",
        consigne: "Два поворота подряд разворачивают корабль в обратную сторону. Продумай весь путь, прежде чем собирать программу.",
      },
      "04-ligne-droite": {
        titre: "Прямая линия",
        consigne: "Робот далеко! Вместо того чтобы снова и снова ставить один и тот же блок, используй «повторить».",
      },
      "05-escalier-d-asteroides": {
        titre: "Лестница из астероидов",
        consigne: "Одно и то же небольшое движение повторяется снова и снова, как ступеньки лестницы. Найди узор и помести его в цикл.",
      },
      "06-premiers-cristaux": {
        titre: "Первые кристаллы",
        consigne: "На пути парят кристаллы. Остановись на каждом и используй «собрать кристалл», прежде чем лететь дальше. Найди узор!",
      },
      "07-le-tourbillon-spatial": {
        titre: "Космический вихрь",
        consigne: "Считать клетки не нужно: повторяй «если путь впереди — лететь вперёд, иначе повернуть направо», пока корабль не пристыкуется.",
      },
      "08-champ-de-mines": {
        titre: "Минное поле",
        consigne: "Где-то поворот перекрывает астероид, где-то мина, и поворачивать нужно не всегда в одну сторону. Проверь «впереди мина».",
      },
      "09-la-ceinture-de-cristaux": {
        titre: "Пояс кристаллов",
        consigne: "Кристаллы, астероиды и мины — всё сразу! Используй всё, что умеешь: собирай, лети, поворачивай в нужную сторону.",
      },
      "10-navigation-en-panne": {
        titre: "Сбой навигации",
        consigne: "В бортовом компьютере ошибка: его программа уже готова, но корабль в конце концов разбивается. Запусти её, посмотри, где всё идёт не так, и исправь блоки. Кнопка «Исходная программа» вернёт её обратно.",
      },
      "11-le-grand-slalom": {
        titre: "Большой слалом",
        consigne: "В маршруте три прямых участка разной длины. Напиши функцию с параметром n, летящую на n клеток, и вызови её с 4, 2 и 3 (между вызовами поворачивай направо).",
      },
    },
    studio: {
      "01-studio": {
        titre: "Свободная студия",
        consigne: "Твой ход! Здесь все музыкальные блоки. Попробуй темп, громкость, аккорды или сдвинь ноты, чтобы изменить высоту.",
      },
    },
    musique: {
      "01-premieres-notes": {
        titre: "Первые ноты",
        consigne: "Перетащи блок «сыграть ноту» под зелёный флажок и выбери ноту из списка. Сыграй до, ре, ми, а потом нажми «Запустить», чтобы послушать.",
      },
      "02-au-clair-de-la-lune": {
        titre: "Au clair de la lune",
        consigne: "Знаменитая французская песенка! Некоторые ноты звучат дольше: измени их длительность в блоке. Нажми «Послушать образец», чтобы её услышать.",
      },
      "03-le-rythme": {
        titre: "Ритм",
        consigne: "Время барабанов: бум, тчак, бум, тчак… четыре раза. У тебя всего 3 блока: используй «повторить».",
      },
      "04-frere-jacques": {
        titre: "Братец Яков",
        consigne: "В этой песне каждая часть звучит два раза. Найди их и положи каждую внутрь блока «повторить». Не забудь: соль длится 2 доли.",
      },
      "05-en-meme-temps": {
        titre: "Одновременно",
        consigne: "Две дорожки звучат вместе: мелодия и барабаны. Добавь второй блок «когда нажат зелёный флажок»: всё, что под ним, начнёт играть одновременно с первым.",
      },
      "06-le-groupe": {
        titre: "Группа",
        consigne: "Три музыканта: пианино играет мелодию, бас играет до, а потом низкое соль (по 4 доли), а барабаны держат ритм. Блок «инструмент» выбирает, кто играет дорожку.",
      },
      "07-studio-libre": {
        titre: "Свободная студия",
        consigne: "Теперь сочиняй сам! Здесь есть все блоки. Сделай музыку длиной хотя бы 8 долей, с любым количеством дорожек.",
      },
    },
    atelier: {
      "01-une-vis-desserree": {
        titre: "Ослабший винт",
        consigne: "Джим должен дойти до верстака, но по пути ослаб винт. Дойди до него, перетащи «затянуть винт» и иди дальше.",
      },
      "02-la-chaine-de-montage": {
        titre: "Сборочный конвейер",
        consigne: "Четыре винта, один за другим. Не пиши одни и те же блоки четыре раза: поставь их в «повторить».",
      },
      "03-la-vis-trop-tot": {
        titre: "Слишком рано",
        consigne: "Эта программа уже написана, но Джим затягивает винт слишком рано. Запусти её, посмотри, где стоит Джим, и исправь блоки. Кнопка «Исходная программа» вернёт её.",
      },
      "04-la-boucle-trop-courte": {
        titre: "Слишком короткий цикл",
        consigne: "Джим делает на один круг цикла меньше. Найди, какое число неверно, и исправь его.",
      },
      "05-le-mauvais-virage": {
        titre: "Неверный поворот",
        consigne: "Джим поворачивает не в ту сторону на изгибе и врезается в стену. Какой блок нужно заменить?",
      },
      "06-la-condition-a-l-envers": {
        titre: "Условие наоборот",
        consigne: "Эта программа должна затягивать каждый встреченный винт и идти по коридору, но одна проверка перевёрнута. Запусти её и посмотри, что делает Джим.",
      },
      "07-la-vis-oubliee": {
        titre: "Забытый винт",
        consigne: "Функция «tighten_screw» должна пройти шаг, затянуть винт и пойти дальше, но внутри не хватает блока. Исправь её один раз — и исправятся все три вызова.",
      },
      "08-le-grand-atelier": {
        titre: "Большая мастерская",
        consigne: "Винты повсюду, коридор с поворотами и короткое замыкание Баггстера. Используй «повторять до верстака», «если здесь ослабший винт» и выбор направления.",
      },
    },
    convoi: {
      "01-un-ami-en-retard": {
        titre: "Отставший друг",
        consigne: "Друг застрял на пути. Дойди до него, перетащи «помочь другу», а потом проведи всех в убежище.",
      },
      "02-deux-amis": {
        titre: "Двое друзей",
        consigne: "Двое друзей, одно и то же движение: идти, помочь, идти. Поставь его в «повторить».",
      },
      "03-la-barricade": {
        titre: "Баррикада",
        consigne: "Лорд Я-Первый перегородил коридор баррикадой. Иди в обход, помоги другу и доберись до убежища. Лево и право зависят от того, куда смотрит T-Fox.",
      },
      "04-l-escalier-des-amis": {
        titre: "Лестница",
        consigne: "На каждой ступени друг! Найди повторяющееся движение (идти, помочь, повернуть направо, идти, повернуть налево) и повтори его.",
      },
      "05-un-oeil-sur-les-amis": {
        titre: "Присмотр за друзьями",
        consigne: "Ты заранее не знаешь, где друзья. Повторяй «если здесь друг, помочь ему» и иди до убежища.",
      },
      "06-le-labyrinthe-de-lord": {
        titre: "Лабиринт Лорда",
        consigne: "Караван входит справа и должен идти по извилистому коридору. Объедини «повторять до убежища», «если здесь друг» и выбор направления.",
      },
      "07-le-compte-est-bon": {
        titre: "Считаем группу",
        consigne: "Заведи переменную «group», которая считает друзей, получивших помощь: начни с 0, прибавляй 1 каждый раз и остановись, когда в группе 3.",
      },
      "08-la-fonction-du-convoi": {
        titre: "Функция каравана",
        consigne: "Напиши функцию «join_friend» (идти, помочь, идти), вызови её для каждого друга и закончи в убежище.",
      },
    },
    mira: {
      "01-le-premier-trait": {
        titre: "Первый штрих",
        consigne: "Карандаш Миры закрашивает клетку, на которой она стоит. Дойди до пунктирной клетки, закрась её «закрасить клетку» и доберись до карандаша.",
      },
      "02-la-ligne": {
        titre: "Линия",
        consigne: "Пять клеток подряд нужно закрасить. Повтори «идти, закрасить», вместо того чтобы писать это пять раз.",
      },
      "03-l-escalier": {
        titre: "Лестница",
        consigne: "Нарисуй лестницу: идти, закрасить, повернуть направо, идти, закрасить, повернуть налево. Это движение повторяется! Аталанта несётся, поэтому у тебя всего 9 блоков.",
      },
      "04-le-carre": {
        titre: "Квадрат",
        consigne: "Нарисуй контур квадрата: четыре стороны. Найди, что повторяется, и поставь это в «повторить».",
      },
      "05-le-grand-cadre": {
        titre: "Большая рамка",
        consigne: "Квадрат побольше: на каждой стороне три клетки. Поставь один «повторить» внутрь другого.",
      },
      "06-trois-carres": {
        titre: "Три квадрата",
        consigne: "Напиши функцию «draw_square», которая закрашивает маленький квадрат, и вызови её три раза вдоль ряда.",
      },
      "07-le-carre-qui-deborde": {
        titre: "Квадрат, который вылезает",
        consigne: "Квадрат Миры не замыкается: она забывает повернуть и врезается в стену. Добавь недостающий блок.",
      },
    },
    coffre: {
      "01-le-premier-code": {
        titre: "Первый код",
        consigne: "Сейфу нужен код 7. Иди по цифрам, записывай каждую блоком «записать цифру» (2 + 5) и доберись до сейфа.",
      },
      "02-additionner": {
        titre: "Сложение",
        consigne: "Сейфу нужно 15. Все цифры лежат на пути: повторяй «идти, записать».",
      },
      "03-sauter-les-pairs": {
        titre: "Пропустить чётные",
        consigne: "Считаются только нечётные цифры: 1 + 3 + 5 + 7 = 16. Используй «если нечётная цифра».",
      },
      "04-le-bon-total": {
        titre: "Нужная сумма",
        consigne: "Остановись, как только суммы хватит: повторяй до «сумма достигнута» (код 9), а потом ступи на сейф.",
      },
      "05-impair-et-grand": {
        titre: "Нечётные и большие",
        consigne: "Код 21 состоит из цифр, которые нечётные И не меньше 5. Объедини две проверки через «и».",
      },
      "06-le-grand-coffre": {
        titre: "Большой сейф",
        consigne: "Извилистый коридор, брандмауэр и цифры повсюду: запиши их все (код 20) и иди по коридору.",
      },
      "07-le-code-faux": {
        titre: "Неверный код",
        consigne: "Программа складывает чётные цифры, а сейфу нужны нечётные (код 16). Найди неверную проверку и исправь её.",
      },
    },
    detecteur: {
      "01-le-premier-faux": {
        titre: "Первая фальшивка",
        consigne: "У одного сообщения есть «?» и стрелка: это фальшивка. Долистай до него и перетащи «пометить сообщение».",
      },
      "02-le-fil": {
        titre: "Лента",
        consigne: "Фальшивка встречается через сообщение. Повторяй «листать, пометить, листать».",
      },
      "03-tout-n-est-pas-faux": {
        titre: "Не всё ложь",
        consigne: "Сообщение без источника или широко распространённое не обязательно ложно: помечай только те, где ОБА признака. Используй «и».",
      },
      "04-ou-bien-ou-bien": {
        titre: "Достаточно одного признака",
        consigne: "На этот раз хватит любого подозрительного признака: без источника ИЛИ широко распространено. Используй «или».",
      },
      "05-sans-source-mais-calme": {
        titre: "Без источника, но спокойно",
        consigne: "Помечай сообщения без источника, которые НЕ широко распространены. Используй «и» вместе с «не».",
      },
      "06-le-grand-fil": {
        titre: "Большая лента",
        consigne: "Длинная извилистая лента. Помечай сообщения без источника И широко распространённые и продолжай идти по пути.",
      },
      "07-le-filtre-troue": {
        titre: "Дырявый фильтр",
        consigne: "Фильтр помечает слишком много сообщений: он использует «или» там, где в правиле «и». Исправь его.",
      },
    },
    cuisine: {
      "01-le-premier-fruit": {
        titre: "Первый фрукт",
        consigne: "Гоки должен отнести на стол полезное яблоко. Дойди до него, перетащи «взять еду» и иди дальше.",
      },
      "02-le-panier": {
        titre: "Корзина",
        consigne: "Три яблока на равном расстоянии. Повторяй «идти, взять, идти».",
      },
      "03-pas-de-malbouffe": {
        titre: "Без вредной еды",
        consigne: "Полезная и вредная еда перемешаны. Бери только полезную: «если здесь полезная еда, взять её».",
      },
      "04-les-portions": {
        titre: "Порции",
        consigne: "На подносе помещаются 3 порции. Посчитай их переменной «portions»: начни с 0, прибавляй 1 каждый раз, когда Гоки берёт еду, и остановись на 3.",
      },
      "05-la-recette": {
        titre: "Рецепт",
        consigne: "Напиши рецепт: функцию «pick_food» (идти, взять, повернуть направо, идти, взять, повернуть налево). Потом вызови её три раза.",
      },
      "06-le-marche": {
        titre: "Рынок",
        consigne: "Длинный извилистый рынок с вредной едой на пути. Бери только полезную еду и иди по пути.",
      },
      "07-le-plat-incomplet": {
        titre: "Неполное блюдо",
        consigne: "Гоки берёт вредную еду и оставляет полезную: проверка неверна. Исправь её.",
      },
    },
    labyrinthe: {
      "01-deux-couloirs": {
        titre: "Два коридора",
        consigne: "Dex перезапускает игру с другим коридором. Не считай клетки: катись, пока путь свободен, и поворачивай направо, когда он закрыт.",
      },
      "02-droite-ou-gauche": {
        titre: "Направо или налево",
        consigne: "Теперь коридоры поворачивают в обе стороны. Когда путь впереди закрыт, посмотри налево: там есть проход?",
      },
      "03-la-main-sur-le-mur": {
        titre: "Рука на стене",
        consigne: "В настоящих лабиринтах бывают тупики. Хитрость: держи руку на правой стене. Если справа есть проход, иди в него; иначе иди прямо; иначе поверни налево.",
      },
      "04-les-grands-labyrinthes": {
        titre: "Огромные лабиринты",
        consigne: "Dex сделал лабиринты больше, но правило то же. Хватит короткой программы!",
      },
      "05-le-defi-du-jour": {
        titre: "Задача дня",
        consigne: "Каждый день Dex строит новые лабиринты. Твоя программа должна выйти из всех. Приходи завтра: она должна сработать снова!",
      },
      "06-le-robot-qui-tourne": {
        titre: "Робот ходит по кругу",
        consigne: "В некоторых лабиринтах John-Bot ходит по кругу. Найди ошибку: правило смотрит в одну сторону, а поворачивает в другую. Нажми «Исходная программа», чтобы вернуть её.",
      },
      "partage": {
        titre: "Лабиринт друга",
        consigne: "Кто-то нарисовал этот лабиринт для тебя. Напиши программу, которая выберется из него, используя как можно меньше блоков!",
      },
    },
    usine: {
      "01-tout-garder": {
        titre: "Оставить всё",
        consigne: "Программа Джима выполняется один раз для каждой детали. Все эти детали хорошие: оставь их все.",
      },
      "02-les-pieces-cassees": {
        titre: "Сломанные детали",
        consigne: "Баггстер подсунул на ленту сломанные детали. Отбракуй сломанные, остальные оставь.",
      },
      "03-rouge-ou-grande": {
        titre: "Красная или большая",
        consigne: "Правило дня: оставляй деталь, если она красная ИЛИ большая, остальные отбраковывай. Объедини два условия блоком «или».",
      },
      "04-rouge-et-intacte": {
        titre: "Красная и целая",
        consigne: "Новое правило: оставляй деталь, только если она красная И не сломана. Используй «и» и «не».",
      },
      "05-les-trois-premieres": {
        titre: "Первые три",
        consigne: "Нужны всего три детали: оставь первые три несломанные, а всё остальное отбракуй. Считай с помощью переменной: она сохраняет значение от детали к детали.",
      },
      "06-le-tri-de-buggster": {
        titre: "Сортировка Баггстера",
        consigne: "Баггстер изменил правило: хорошие детали отбраковываются! Правило должно быть «красная ИЛИ большая». Найди ошибку. Нажми «Исходная программа», чтобы вернуть её.",
      },
    },
    defense: {
      "01-un-seul-couloir": {
        titre: "Одна дорожка",
        consigne: "Игроки приходят на дорожку Farah. Бить в пустоту — ошибка: бей, только когда на твоей дорожке есть игрок.",
      },
      "02-haut-et-bas": {
        titre: "Вверх и вниз",
        consigne: "Теперь игроки идут и по другим дорожкам. Иди к ним («игрок выше», «игрок ниже»), потом бей.",
      },
      "03-tout-le-terrain": {
        titre: "Всё поле",
        consigne: "Игроки приходят сразу по нескольким дорожкам. Два «если» подряд заставляют Farah метаться туда-сюда! Делай одно дело за ход: бей, а иначе двигайся.",
      },
      "04-les-balles": {
        titre: "Мячи",
        consigne: "У Farah всего 3 мяча. Когда они кончаются, нужно перезарядить (это занимает весь ход). Проверяй перед ударом.",
      },
      "05-le-plan-de-lazyy": {
        titre: "План LaZYY",
        consigne: "Программа LaZYY работает в лёгкие дни, но не сегодня: Farah мечется, когда игроки с обеих сторон. Исправь это. Нажми «Исходная программа», чтобы вернуть её.",
      },
      "06-le-grand-match": {
        titre: "Большой матч",
        consigne: "Быстрые игроки, сонные игроки (z z z), три дорожки и всего 3 мяча. Объедини всё, чему научился!",
      },
    },
    metier: {
      "01-un-fil-colore": {
        titre: "Окрашенная нить",
        consigne: "Одна нить окрашена. Пусти цвет вправо: нить окрашивается, когда окрашен её левый сосед.",
      },
      "02-dans-les-deux-sens": {
        titre: "В обе стороны",
        consigne: "Теперь цвет распространяется в обе стороны, влево и вправо. Объедини два условия.",
      },
      "03-le-fil-qui-s-eteint": {
        titre: "Гаснущая нить",
        consigne: "В образце Divi окрашенная нить гаснет, но окрашивает соседей. Окрашенная нить должна потерять цвет, а нить рядом с окрашенной окрашивается. Последнее действие побеждает: следи за порядком!",
      },
      "04-le-triangle-de-divi": {
        titre: "Треугольник Divi",
        consigne: "Знаменитый узор: нить окрашена, если окрашен ровно один из двух её соседей. Хватит двух вложенных блоков «если / иначе».",
      },
      "05-la-copie-ratee": {
        titre: "Неудачная копия",
        consigne: "Эта программа должна ткать треугольник Divi, но красит слишком много. Найди ошибку. Нажми «Исходная программа», чтобы вернуть её.",
      },
      "06-le-tissage-chaotique": {
        titre: "Хаотичная ткань",
        consigne: "Самый трудный узор. Нить будет окрашена, если верно ровно одно из двух: её левый сосед окрашен; сама нить или её правый сосед окрашены. Используй официальные блоки «если», «или» и условие.",
      },
    },
    course: {
      "01-le-feu-rouge": {
        titre: "Красный свет",
        consigne: "Аталанта пересекает коридор посередине. Красные цифры показывают, когда она на какой клетке (0 — сейчас). Не беги ей навстречу: дождись нужного момента.",
      },
      "02-le-bon-moment": {
        titre: "Нужный момент",
        consigne: "Аталанта каждый раз меняет ритм (несколько маршрутов подряд). Не считай шаги: спроси «опасность впереди?» и жди только при необходимости.",
      },
      "03-le-virage": {
        titre: "Поворот",
        consigne: "Та же идея, но с поворотом в коридоре. Сначала проверь опасность, потом иди по коридору.",
      },
      "04-deux-passages": {
        titre: "Два перехода",
        consigne: "Теперь Аталанта пересекает коридор в двух местах по очереди. Одной короткой программы хватит для любого ритма!",
      },
      "05-le-feu-vert": {
        titre: "Зелёный свет",
        consigne: "Ronney делает наоборот: бежит, когда есть опасность! Исправь программу. Нажми «Исходная программа», чтобы вернуть её.",
      },
    },
    semaine: {
      "01-une-journee-normale": {
        titre: "Обычный день",
        consigne: "Гоки теряет энергию каждый день. Без еды и сна он выбьется из сил к 3-му дню. Дай ему ежедневный режим!",
      },
      "02-du-sport": {
        titre: "Спорт",
        consigne: "Гоки хочет быть в форме: спорт в 3 дня из 4. Порядок важен: для спорта нужна энергия, поэтому сначала поешь и поспи.",
      },
      "03-garder-de-l-energie": {
        titre: "Беречь энергию",
        consigne: "Целая неделя спорта! Но каждый день вымотал бы Гоки. Занимайся спортом только в дни, когда энергии много.",
      },
      "04-un-jour-sur-deux": {
        titre: "Через день",
        consigne: "Предписание врача: не заниматься спортом два дня подряд (болят мышцы!). Гоки должен помнить, занимался ли он вчера: используй переменную.",
      },
      "05-le-planning-oublie": {
        titre: "Забытый план",
        consigne: "План Гоки один раз занимается спортом, а потом забывает сбросить память. Найди ошибку. Нажми «Исходная программа», чтобы вернуть его.",
      },
    },
    circuit: {
      "01-la-premiere-led": {
        titre: "Первый светодиод",
        consigne: "К плате подключён светодиод. Включи его — он должен гореть все 4 цикла. Программа повторяется в каждом цикле.",
      },
      "02-le-clignotant": {
        titre: "Мигалка",
        consigne: "Светодиод должен мигать: горит, гаснет, горит… Он помнит состояние от цикла к циклу. Блок «светодиод горит» подскажет, в каком он состоянии.",
      },
      "03-le-bouton": {
        titre: "Кнопка",
        consigne: "Светодиод должен гореть, только пока нажата кнопка. Когда её отпустили, его нужно выключить: сам он не погаснет!",
      },
      "04-la-veilleuse-et-l-alarme": {
        titre: "Ночник и сигнализация",
        consigne: "Светодиод загорается, когда темно, а зуммер звучит, когда нажата кнопка. Два выхода, два условия.",
      },
      "05-la-lampe-de-lecture": {
        titre: "Лампа для чтения",
        consigne: "Лампа горит, только если темно И нажата кнопка. Соедини два условия через «и».",
      },
    },
    circuits: {
      "01-allume-l-ampoule": {
        titre: "Зажги лампочку",
        consigne: "Батарейка на 3 В уже есть. Поставь лампочку и соедини её с батарейкой проводами: один провод от + к лампочке, другой от лампочки к −.",
      },
      "02-l-interrupteur": {
        titre: "Выключатель",
        consigne: "Добавь в схему выключатель, чтобы включать и выключать лампочку. Коснись его, чтобы разомкнуть или замкнуть.",
      },
      "03-proteger-la-led": {
        titre: "Защити светодиод",
        consigne: "Светодиод горит при небольшом токе (около 15 мА). От батарейки на 9 В он перегорает сам! Добавь резистор, чтобы ограничить ток, и выбери его значение.",
      },
      "04-deux-led": {
        titre: "Два светодиода",
        consigne: "Зажги два светодиода от батарейки на 9 В с одним резистором. Последовательно или параллельно — решай сам!",
      },
      "05-en-parallele": {
        titre: "Параллельно",
        consigne: "Зажги две лампочки на полную мощность. Если поставить их одну за другой, они светят слабо: дай каждой свой путь.",
      },
      "06-l-alarme": {
        titre: "Сигнализация",
        consigne: "Заставь зуммер звучать, но только когда ты решишь: добавь выключатель.",
      },
      "07-atelier-libre": {
        titre: "Свободная мастерская",
        consigne: "Можно всё: батарейка, резисторы, светодиоды, лампочки, выключатели, зуммер и конденсаторы. Посмотри, как конденсатор заряжается через резистор!",
      },
    },
    jumeaux: {
      "01-deux-couloirs": {
        titre: "Два коридора",
        consigne: "Ronney и Farah выполняют одну программу на каждом ходу. Каждый идёт по своему коридору: они продвигаются, только пока путь свободен.",
      },
      "02-la-porte": {
        titre: "Дверь",
        consigne: "Дверь преграждает путь Ronney. Она открыта, только пока кто-то стоит на плите того же цвета. Farah должна оставаться на плите, пока Ronney не дойдёт до цели. Используй «я на плите» и «мой друг у цели».",
      },
      "03-la-plaque-oubliee": {
        titre: "Забытая плита",
        consigne: "Farah слишком рано уходит с плиты, и дверь закрывается перед Ronney. Найди ошибку. Нажми «Исходная программа», чтобы вернуть её.",
      },
      "04-la-chaine": {
        titre: "Цепочка",
        consigne: "Две плиты, две двери: плита Ronney открывает дверь Farah, а плита Farah — дверь Ronney. Ronney должен ждать на своей плите, пока Farah не встанет на свою, а Farah — пока Ronney не дойдёт до цели. Тебе понадобится «я Ronney».",
      },
    },
    chanteur: {
      "01-do-re-mi": {
        titre: "Три ноты",
        consigne: "Сыграй три ноты образца, пересекая сцену: по одной ноте на каждой клетке, потом катись дальше.",
      },
      "02-quatre-fois": {
        titre: "Четыре раза",
        consigne: "Одна и та же нота четыре раза. Не пиши её четыре раза: используй цикл.",
      },
      "03-deux-notes": {
        titre: "Две ноты",
        consigne: "Две ноты снова и снова. Положи обе ноты внутрь цикла.",
      },
      "04-la-couleur-des-notes": {
        titre: "Цвет нот",
        consigne: "Золотые клетки играют первую ноту образца, остальные — вторую. Посмотри на клетку, прежде чем играть.",
      },
      "05-le-sonar": {
        titre: "Сонар",
        consigne: "John-Bot пищит каждый раз, когда стена преграждает путь, а затем поворачивает направо. Используй блок звукового эффекта.",
      },
      "06-la-fausse-note": {
        titre: "Фальшивая нота",
        consigne: "Divi поменяла ноты в программе John-Bot: золотые и обычные клетки перепутаны. Найди ошибку. Нажми «Исходная программа», чтобы вернуть её.",
      },
    },
    monnaie: {
      "01-cent-centimes": {
        titre: "Сто копеек",
        consigne: "Две монеты по 50 копеек — это 1 рубль (а две монеты по 50 центов — 1 евро). Возьми обе монеты блоком «взять монету», а потом иди к прилавку.",
      },
      "02-cinq-pieces": { titre: "Пять монет", consigne: "Пять монет по 20 копеек — сколько это? Возьми их все с помощью «повторить», а потом иди к прилавку." },
      "03-pas-trop": {
        titre: "Ни одной лишней монеты",
        consigne: "Все монеты вместе — больше цены. Бери монету, только если она не больше цены: используй «если монета не больше цены».",
      },
      "04-le-compte-est-bon": { titre: "Сумма точная", consigne: "Собирай монеты, пока сумма не станет точной («повторять, пока не» с «сумма точная»), а потом иди к прилавку." },
      "05-que-des-centimes": {
        titre: "Только мелочь",
        consigne: "Этот продавец берёт только мелкие монеты — дешевле одной единицы, то есть копейки. Бери монету, только если она мелкая И не больше цены.",
      },
      "06-trop-de-pieces": {
        titre: "Слишком много монет",
        consigne: "Программа Лины берёт все монеты, и продавец отказывается: это слишком много! Найди ошибку, чтобы заплатить ровно цену. Нажми «Исходная программа», чтобы вернуть её.",
      },
      "07-la-grande-rue": {
        titre: "Главная улица",
        consigne: "Улица поворачивает. Повторяй до прилавка: бери монету, если она не больше цены, иди вперёд, если путь свободен, иначе поворачивай направо.",
      },
    },
    aimants: {
      "01-le-premier-clou": { titre: "Первый гвоздь", consigne: "На пути лежит железный гвоздь. Доедь до него, используй «притянуть предмет», а потом доедь до станции." },
      "02-les-trombones": { titre: "Скрепки", consigne: "Четыре стальные скрепки, одна за другой. Сталь притягивается так же, как железо. Используй «повторить»." },
      "03-pas-tout-est-en-fer": {
        titre: "Не всё из железа",
        consigne: "Банка из алюминия, доска из дерева, крышка из пластика: магнит их не притягивает! Притягивай только железо и сталь с помощью «если здесь железо или сталь».",
      },
      "04-repousser": {
        titre: "Оттолкнуть",
        consigne: "На пути лежит магнит, повёрнутый к Ферро южным полюсом. Магнит Ферро показывает северный полюс: север и юг притягиваются, они слипнутся! Сначала переверни свой магнит: одинаковые полюса отталкиваются.",
      },
      "05-nord-ou-sud": {
        titre: "Север или юг?",
        consigne: "Северные и южные магниты идут друг за другом. Перед каждым шагом смотри: если впереди противоположный полюс, переверни свой магнит. Так каждый магнит оттолкнётся.",
      },
      "06-le-grand-tri": {
        titre: "Большая сортировка",
        consigne: "Предметы и магниты вперемешку! Повторяй до станции: притягивай железо, переворачивай магнит, если впереди противоположный полюс, а потом езжай вперёд.",
      },
      "07-l-aimant-a-l-envers": {
        titre: "Магнит наоборот",
        consigne: "Ферро сразу прилипает к первому магниту: его программа проверяет полюс слишком поздно. Найди ошибку. Нажми «Исходная программа», чтобы вернуть её.",
      },
    },
    squelettes: {
      "01-l-humain": { titre: "Человек", consigne: "Ставь кости от головы до ног: череп, три позвонка для позвоночника, рёбра, потом две руки и две ноги." },
      "02-le-poisson": {
        titre: "Рыба",
        consigne: "У рыбы нет ни рук, ни ног: у неё плавники. После черепа и плавника её позвоночник шесть раз чередует позвонок и косточки. Хвост заканчивается плавником. Используй «повторить».",
      },
      "03-le-singe": {
        titre: "Обезьяна",
        consigne: "Обезьяна похожа на человека, только руки длиннее. А хвост? Он состоит из позвонков: ещё шесть в конце позвоночника!",
      },
      "04-la-tortue": {
        titre: "Черепаха",
        consigne: "У черепахи нет отдельных рёбер: они срослись с панцирем вместе с позвоночником. Поставь череп, два шейных позвонка, панцирь, четыре лапы, а потом три позвонка для хвоста.",
      },
      "05-le-crabe": {
        titre: "Краб",
        consigne: "У краба нет костей внутри: его скелет снаружи, это его твёрдый панцирь. Поставь панцирь, две клешни, а потом восемь членистых ног.",
      },
      "06-le-chimpanze": {
        titre: "Шимпанзе",
        consigne: "Эта программа собирает обезьяну… но шимпанзе — человекообразная обезьяна, у неё нет хвоста! Найди ошибку. Нажми «Исходная программа», чтобы вернуть её.",
      },
    },
    prehistoire: {
      "01-le-premier-silex": {
        titre: "Первый кремень",
        consigne: "Кремень — очень твёрдый камень: обкалывая его, племя делает острые орудия. Дойди до кремня, подбери его, а потом вернись в пещеру.",
      },
      "02-le-fagot": { titre: "Вязанка дров", consigne: "Четыре полена для костра, одно за другим. Используй «повторить»." },
      "03-le-feu": { titre: "Огонь", consigne: "Чтобы развести огонь, нужны кремень и дрова. Подбери их, а потом используй «развести огонь» у очага." },
      "04-la-grotte-peinte": {
        titre: "Расписная пещера",
        consigne: "Первобытные люди рисовали животных на стенах пещер цветной землёй. Распиши три стены: движение повторяется.",
      },
      "05-la-cueillette": { titre: "Сбор ягод", consigne: "На пути ягоды и грибы. Осторожно, эти грибы ядовитые! Собирай только ягоды с помощью «если здесь ягоды»." },
      "06-l-hiver": {
        titre: "Зима",
        consigne: "Наступает зима: принеси в пещеру 3 полена. Больше Ока унести не может, а дрова лежат каждый раз в разных местах. Считай их переменной: подбирай, только если здесь дрова И у тебя меньше 3.",
      },
      "07-le-feu-qui-ne-prend-pas": {
        titre: "Огонь не разгорается",
        consigne: "Огонь не разводится: чего-то не хватает. Запусти программу, посмотри, что несёт Ока, и исправь её. Нажми «Исходная программа», чтобы вернуть её.",
      },
    },
    donjon: {
      "01-le-premier-coffre": {
        titre: "Первый сундук",
        consigne: "В каждом сундуке спрятан ключ. Встань на сундук и открой его, потом снова используй «открыть» перед дверью: ключ её отопрёт. А затем — к порталу.",
      },
      "02-l-epee-de-bois": {
        titre: "Деревянный меч",
        consigne: "Три моховых монстра загородили коридор. Не наступай на них: сначала коснись их мечом («взмахнуть мечом» действует на клетку перед Тило). Движение повторяется.",
      },
      "03-le-levier": { titre: "Рычаг", consigne: "Решётка закрывает путь к порталу. Потяни рычаг, чтобы поднять её, а потом выбери правильную дорогу." },
      "04-la-salle-aux-tresors": {
        titre: "Сокровищница",
        consigne: "Сундуки есть, но не на каждой плитке! Иди клетка за клеткой и открывай, только если там сундук: используй «если».",
      },
      "05-le-couloir-des-surprises": {
        titre: "Коридор сюрпризов",
        consigne: "Коридор меняется при каждой попытке: сундуки, двери и монстры всегда в разных местах. Одна программа должна работать везде: на каждом шаге смотри, что там, и действуй.",
      },
      "06-le-geste-du-gardien": {
        titre: "Приём стража",
        consigne: "Три одинаковые комнаты: монстр, сундук, дверь. Научи Тило приёму только один раз (функция), а потом вызови его трижды.",
      },
      "07-le-donjon-a-l-envers": {
        titre: "Подземелье наоборот",
        consigne: "В этой программе две ошибки: Тило наступает на монстра, а потом поворачивает не в ту сторону. Найди их и исправь. Нажми «Исходная программа», чтобы вернуть её.",
      },
    },
  },
  // parcours
  parcours: {
    "premiers-pas": {
      titre: "Первые шаги",
      description: "Для начала: давай команды по порядку, а потом повторяй их. Краб, музыка, дракон и футбол по очереди.",
    },
    "decider-seul": {
      titre: "Принимаем решения",
      description: "Герой не знает дорогу заранее: он смотрит вокруг и выбирает. Циклы до финиша и условия.",
    },
    "le-grand-voyage": {
      titre: "Большое путешествие",
      description: "Весь путь, от первых команд до дорожек, которые звучат одновременно. Каждая идея по разу, в правильном порядке.",
    },
    "les-super-pouvoirs": {
      titre: "Суперсилы кода",
      description: "Две мощные идеи: запомнить значение в переменной и собрать движения в функцию, чтобы использовать их снова. Краб, дракон, футбол и космос сменяют друг друга, а в конце — ещё один баг для исправления.",
    },
    "la-chasse-aux-bugs": {
      titre: "Охота на ошибки",
      description: "Каждая программа уже написана, но в ней есть ошибка. Запусти её, найди, где всё идёт не так, и исправь блоки. Краб, дракон, футбол и космос сменяют друг друга.",
    },
    "l-equipe-techeroes": {
      titre: "Команда TecHeroes",
      description: "Шесть героев, шесть идей: вести друзей, рисовать, складывать, находить фальшивки, готовить и чинить. Путь через новые миры, в конце — ошибка, которую нужно исправить.",
    },
    "nouvelles-facons-de-coder": {
      titre: "Новые способы программировать",
      description: "Не только ходить: сортировать на ленте, реагировать на каждом ходу, помнить от дня ко дню, ткать узоры, делить программу между двумя героями и играть музыку. Девять миров — девять способов мыслить.",
    },
    "les-sciences": { titre: "Наука в блоках", description: "Монеты и копейки, магниты, скелеты животных и жизнь в каменном веке: открывай мир, пока программируешь." },
  },
  // liens extérieurs de l'accueil
  liens: {
  },
};

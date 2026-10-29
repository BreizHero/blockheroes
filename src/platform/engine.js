// Moteur commun à tous les jeux BlockHeroes : un héros se déplace sur une grille
// et exécute un programme de blocs. Chaque jeu fournit ses « règles » (rules.js) :
// caractères de la carte, actions spéciales et conditions en plus.
// Aucune dépendance (ni Blockly, ni navigateur) : testé avec `npm test`.

export const DIRECTIONS = { est: 0, sud: 1, ouest: 2, nord: 3 };
const DX = [1, 0, -1, 0];
const DY = [0, 1, 0, -1];

/**
 * Transforme le JSON d'un niveau en objet prêt à jouer.
 * rules.chars = { start, goal, target } ; rules.isBlocked(ch) dit si une case est infranchissable.
 */
export function parseLevel(data, id, rules) {
  const sansGrille = rules.chars.start === null; // jeu sans héros sur une grille (métier à tisser…) : pas de départ ni d'arrivée
  const map = data.carte ?? (sansGrille ? ["."] : null);
  if (!Array.isArray(map) || !map.length) throw new Error(`Niveau ${id} : « carte » manquante`);
  const level = {
    id,
    map,
    rows: map.length,
    cols: map[0].length,
    dir: DIRECTIONS[data.direction ?? "est"],
    tools: data.blocs.map((b) => (typeof b === "string" ? b : b.type)), // types de blocs de la palette
    toolEntries: data.blocs, // entrées complètes (texte ou { type, fields, extraState… })
    best: data.meilleur,
    max: data.max ?? null,
    depart: data.depart ?? null, // programme bogué de départ (niveaux de débogage)
    params: data.parametres ?? {}, // réglages propres au niveau, lus par les règles du jeu (ex. code d'un coffre)
    maxSteps: data.maxPas ?? 400, // pas d'animation au plus (au-delà : boucle infinie)
    variants: [], // autres scénarios (« variantes ») sur lesquels le même programme doit aussi gagner
    targets: [],
    start: null,
    goal: null,
  };
  if (level.dir === undefined) throw new Error(`Niveau ${id} : direction inconnue « ${data.direction} »`);
  const { start, goal, target } = rules.chars;
  const targets = data.cibles ?? target; // « cibles » : caractères de la carte qui sont des objectifs dans ce niveau
  map.forEach((row, y) => {
    if (row.length !== level.cols) throw new Error(`Niveau ${id} : la ligne ${y + 1} de la carte n’a pas la bonne longueur`);
    [...row].forEach((ch, x) => {
      if (ch === start) level.start = { x, y };
      if (ch === goal) level.goal = { x, y };
      if (targets.includes(ch)) level.targets.push(`${x},${y}`);
    });
  });
  if (sansGrille) level.start = level.goal = { x: 0, y: 0 };
  if (!level.start) throw new Error(`Niveau ${id} : pas de départ « ${start} » sur la carte`);
  if (!level.goal) throw new Error(`Niveau ${id} : pas d’arrivée « ${goal} » sur la carte`);
  // variantes : mêmes blocs, autre carte ou autres réglages (champs du niveau à remplacer : carte, direction, cibles, parametres)
  const { variantes: ecrites, genere, ...base } = data;
  const variantes = [...(ecrites ?? []), ...(genere ? rules.generer(genere) : [])]; // « genere » : variantes fabriquées par le jeu (labyrinthes…)
  if (!variantes.length) return level;
  level.variants = variantes.map((v, i) => parseLevel({ ...base, ...v }, `${id}#${i + 2}`, rules));
  return level;
}

const MAX_TICKS = 20000; // instructions exécutées au plus (boucle infinie sans mouvement)
const MAX_DEPTH = 40; // appels de procédures imbriqués au plus (récursion infinie)

/** Visite chaque nœud (instruction ou expression, ayant un « type ») d'un programme. */
export function walkNodes(node, fn) {
  if (Array.isArray(node)) { node.forEach((n) => walkNodes(n, fn)); return; }
  if (!node || typeof node !== "object") return;
  if (typeof node.type === "string") fn(node);
  for (const [k, v] of Object.entries(node)) if (k !== "id" && v && typeof v === "object") walkNodes(v, fn);
}

export function makeHelpers(level, rules) {
  const passable = (x, y) => y >= 0 && y < level.rows && x >= 0 && x < level.cols && !rules.isBlocked(level.map[y][x]);
  return { passable };
}

/**
 * Exécute un programme (tableau de nœuds) sur un niveau.
 * Nœuds communs : avancer, tourner_gauche, tourner_droite,
 *   repeter (n, body), jusqua (body), si (cond, body), si_sinon (cond, body, else).
 * Les autres types sont des actions du jeu (rules.actions).
 * Conditions communes : devant, gauche, droite (case libre) ; les autres viennent de rules.conditions.
 *
 * Renvoie { trace, outcome, left } :
 *   outcome : win | targets | short | crash | actionfail | boucle
 *   left    : objectifs restants (coquillages, lanternes…)
 */
export function simulate(level, program, rules, { maxSteps = level.maxSteps } = {}) {
  // case libre ? rules.isBlocked(caractère, x, y, état) : l'état permet des cases qui s'ouvrent et se ferment (portes à plaque)
  const passable = (x, y) => y >= 0 && y < level.rows && x >= 0 && x < level.cols && !rules.isBlocked(level.map[y][x], x, y, s);
  const s = { x: level.start.x, y: level.start.y, dir: level.dir, ang: level.dir * 90, targets: new Set(level.targets), sons: [] }; // sons : notes et bruitages joués, dans l'ordre
  rules.init?.(s, level); // état propre au jeu (ennemis, cellules, réserves…)
  const trace = [];
  const fail = (reason) => { const e = new Error(reason); e.reason = reason; throw e; };
  const push = (kind, node, extra) => {
    if (kind === "move" || kind === "turn" || kind === "action") rules.afterStep?.(s, api, kind); // le monde réagit (ronde d'un méchant…)
    trace.push({ kind, id: node.id, x: s.x, y: s.y, ang: s.ang, snap: rules.snap?.(s, level), ...extra });
    if (trace.length > maxSteps) fail("boucle");
    if (s.over) fail(s.over); // le jeu a mis fin à la partie (attrapé, base détruite…)
  };
  // arrivée : être sur la case d'arrivée, sauf si le jeu définit autre chose (football : avoir marqué)
  const atGoal = () => (rules.atGoal ? rules.atGoal(s, level) : s.x === level.goal.x && s.y === level.goal.y);
  const cellAt = (d) => ({ x: s.x + DX[d], y: s.y + DY[d] });
  const api = {
    level,
    here: () => `${s.x},${s.y}`,
    ahead: () => { const c = cellAt(s.dir); return `${c.x},${c.y}`; },
    push: (kind, node, extra) => push(kind, node, extra),
    fail: (node) => { push("actionfail", node); fail("actionfail"); },
    tick: (extra) => push("tick", {}, extra), // le monde avance d'un temps (jeux « par tours »)
  };
  const cond = (c) => {
    if (c === "arrivee") return atGoal();
    if (c === "devant" || c === "gauche" || c === "droite") {
      const d = c === "devant" ? s.dir : c === "gauche" ? (s.dir + 3) % 4 : (s.dir + 1) % 4;
      const n = cellAt(d);
      return passable(n.x, n.y);
    }
    const test = rules.conditions?.[c];
    if (!test) throw new Error(`Condition inconnue : ${c}`);
    return test(s, api);
  };
  // blocs officiels de Blockly : variables, procédures, valeurs (nombres, logique, listes)
  const vars = new Map();
  let locals = null; // paramètres de la procédure en cours
  let ticks = 0;
  let depth = 0;
  const procs = new Map();
  for (const n of program) if (n.type === "procedures_defnoreturn") procs.set(n.name, n);
  const getVar = (name) => (locals?.has(name) ? locals.get(name) : vars.get(name) ?? 0);
  const setVar = (name, v) => (locals?.has(name) ? locals : vars).set(name, v);
  const num = (x) => Number(val(x)) || 0;
  const val = (e) => {
    if (e === null || typeof e !== "object") return e ?? null; // valeur directe (bloc ombre) ou prise vide
    switch (e.type) {
      case "math_number": case "logic_boolean": return e.value;
      case "variables_get": return getVar(e.name);
      case "condition_jeu": return cond(e.cond);
      case "logic_negate": return !val(e.a);
      case "logic_operation": return e.op === "AND" ? !!val(e.a) && !!val(e.b) : !!val(e.a) || !!val(e.b);
      case "logic_compare": {
        const a = val(e.a), b = val(e.b);
        return { EQ: a === b, NEQ: a !== b, LT: a < b, LTE: a <= b, GT: a > b, GTE: a >= b }[e.op];
      }
      case "math_arithmetic": {
        const a = num(e.a), b = num(e.b);
        return { ADD: a + b, MINUS: a - b, MULTIPLY: a * b, DIVIDE: a / b, POWER: a ** b }[e.op];
      }
      case "lists_create_with": return e.items.map(val);
      case "lists_length": return (val(e.list) ?? []).length;
      case "lists_getIndex": {
        const list = val(e.list) ?? [];
        const i = { FIRST: 0, LAST: list.length - 1, FROM_START: num(e.at) - 1, FROM_END: list.length - num(e.at) }[e.where];
        if (i === undefined) throw new Error(`Position de liste non gérée : ${e.where}`);
        return list[i] ?? null;
      }
      default: throw new Error(`Valeur inconnue : ${e.type}`);
    }
  };
  const run = (nodes = []) => { for (const n of nodes) exec(n); };
  const exec = (n) => {
    if (++ticks > MAX_TICKS) fail("boucle");
    switch (n.type) {
      case "procedures_defnoreturn": break; // déclarée au départ
      case "controls_repeat_ext": for (let i = 0, k = Math.floor(num(n.times)); i < k; i++) { ticks++; run(n.body); } break;
      case "controls_whileUntil":
        while (!!val(n.cond) === (n.mode === "WHILE")) {
          if (++ticks > MAX_TICKS) fail("boucle");
          run(n.body);
        }
        break;
      case "controls_if": {
        const branch = n.ifs.find((b) => val(b.cond));
        run(branch ? branch.body : n.else ?? []);
        break;
      }
      case "variables_set": setVar(n.name, val(n.value)); push("think", n); break;
      case "math_change": setVar(n.name, num({ type: "variables_get", name: n.name }) + num(n.delta)); push("think", n); break;
      case "procedures_callnoreturn": {
        const def = procs.get(n.name);
        if (!def) throw new Error(`Procédure inconnue : ${n.name}`);
        if (++depth > MAX_DEPTH) fail("boucle");
        const args = n.args.map(val);
        const saved = locals;
        locals = new Map(def.params.map((p, i) => [p, args[i] ?? 0]));
        push("think", n);
        run(def.body);
        locals = saved;
        depth--;
        break;
      }
      case "avancer": {
        const c = cellAt(s.dir);
        if (!passable(c.x, c.y)) { push("crash", n); fail("crash"); }
        s.x = c.x; s.y = c.y; push("move", n); break;
      }
      case "tourner_gauche": s.dir = (s.dir + 3) % 4; s.ang -= 90; push("turn", n); break;
      case "tourner_droite": s.dir = (s.dir + 1) % 4; s.ang += 90; push("turn", n); break;
      case "repeter": for (let i = 0; i < n.n; i++) run(n.body); break;
      case "jusqua":
        while (!atGoal()) {
          const before = trace.length;
          run(n.body);
          if (trace.length === before) fail("boucle");
        }
        break;
      case "jouer_note": s.sons.push(n.note); push("son", n, { note: n.note }); break; // blocs de son communs à tous les jeux
      case "bruitage": s.sons.push(`*${n.bruit}`); push("son", n, { bruit: n.bruit }); break;
      case "si": if (cond(n.cond)) run(n.body); break;
      case "si_sinon": run(cond(n.cond) ? n.body : n.else); break;
      default: {
        const action = rules.actions?.[n.type];
        if (!action) throw new Error(`Bloc inconnu : ${n.type}`);
        action(s, api, n);
      }
    }
  };
  let outcome;
  try {
    if (rules.play) {
      // jeu « par tours » : rules.play(s, api, executer) fait avancer le monde d'un tour (en exécutant le programme une ou plusieurs fois) ; vrai quand c'est fini
      let tours = 0;
      while (!rules.play(s, api, () => run(program))) if (++tours >= (rules.maxRounds ?? 60)) fail("boucle");
    } else run(program);
    // verdict : une issue propre au jeu quand le héros est arrivé mais que ce n'est pas gagné (fausse note…)
    outcome = atGoal() ? rules.verdict?.(s, level) ?? (s.targets.size ? "targets" : "win") : "short";
  } catch (e) {
    if (!e.reason) throw e;
    outcome = e.reason;
  }
  return { trace, outcome, left: s.targets.size };
}

/**
 * Joue le niveau puis ses variantes (autres cartes sur lesquelles le même programme doit aussi gagner) ;
 * s'arrête à la première qui échoue. Renvoie { outcome, left, trace, runs: [{ level, result }] }.
 */
export function simulateAll(level, program, rules, opts) {
  const runs = [];
  for (const lv of [level, ...level.variants]) {
    const result = simulate(lv, program, rules, opts ?? {});
    runs.push({ level: lv, result });
    if (result.outcome !== "win") break;
  }
  const last = runs[runs.length - 1].result;
  return { outcome: last.outcome, left: last.left, trace: runs[0].result.trace, runs };
}

/** Nombre de blocs d'un programme (étoiles et limite de blocs). Les valeurs directes (blocs ombres) ne comptent pas. */
export function countNodes(program = []) {
  let n = 0;
  walkNodes(program, () => n++);
  return n;
}

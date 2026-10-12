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
  const map = data.carte;
  if (!Array.isArray(map) || !map.length) throw new Error(`Niveau ${id} : « carte » manquante`);
  const level = {
    id,
    map,
    rows: map.length,
    cols: map[0].length,
    dir: DIRECTIONS[data.direction ?? "est"],
    tools: data.blocs,
    best: data.meilleur,
    max: data.max ?? null,
    depart: data.depart ?? null, // programme bogué de départ (niveaux de débogage)
    targets: [],
    start: null,
    goal: null,
  };
  if (level.dir === undefined) throw new Error(`Niveau ${id} : direction inconnue « ${data.direction} »`);
  const { start, goal, target } = rules.chars;
  map.forEach((row, y) => {
    if (row.length !== level.cols) throw new Error(`Niveau ${id} : la ligne ${y + 1} de la carte n’a pas la bonne longueur`);
    [...row].forEach((ch, x) => {
      if (ch === start) level.start = { x, y };
      if (ch === goal) level.goal = { x, y };
      if (ch === target) level.targets.push(`${x},${y}`);
    });
  });
  if (!level.start) throw new Error(`Niveau ${id} : pas de départ « ${start} » sur la carte`);
  if (!level.goal) throw new Error(`Niveau ${id} : pas d’arrivée « ${goal} » sur la carte`);
  return level;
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
export function simulate(level, program, rules, { maxSteps = 400 } = {}) {
  const { passable } = makeHelpers(level, rules);
  const s = { x: level.start.x, y: level.start.y, dir: level.dir, ang: level.dir * 90, targets: new Set(level.targets) };
  const trace = [];
  const fail = (reason) => { const e = new Error(reason); e.reason = reason; throw e; };
  const push = (kind, node, extra) => {
    trace.push({ kind, id: node.id, x: s.x, y: s.y, ang: s.ang, ...extra });
    if (trace.length > maxSteps) fail("boucle");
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
  };
  const cond = (c) => {
    if (c === "devant" || c === "gauche" || c === "droite") {
      const d = c === "devant" ? s.dir : c === "gauche" ? (s.dir + 3) % 4 : (s.dir + 1) % 4;
      const n = cellAt(d);
      return passable(n.x, n.y);
    }
    const test = rules.conditions?.[c];
    if (!test) throw new Error(`Condition inconnue : ${c}`);
    return test(s, api);
  };
  const run = (nodes = []) => { for (const n of nodes) exec(n); };
  const exec = (n) => {
    switch (n.type) {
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
    run(program);
    outcome = atGoal() ? (s.targets.size ? "targets" : "win") : "short";
  } catch (e) {
    if (!e.reason) throw e;
    outcome = e.reason;
  }
  return { trace, outcome, left: s.targets.size };
}

/** Nombre de blocs d'un programme (étoiles et limite de blocs). */
export function countNodes(program = []) {
  let n = 0;
  for (const node of program) n += 1 + countNodes(node.body) + countNodes(node.else);
  return n;
}

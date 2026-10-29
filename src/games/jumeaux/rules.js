// Règles des jumeaux (sans navigateur : utilisées aussi par les tests).
// Deux héros, Ronney (« R ») et Farah (« F »), exécutent le MÊME programme, à tour de rôle : à chaque tour, Ronney fait tout le
// programme, puis Farah. Ils doivent atteindre chacun une case d'arrivée « G ». Une plaque (« p », « q ») ouvre sa porte (« D » pour
// « p », « E » pour « q ») tant que quelqu'un se tient dessus : il faut donc se coordonner. Si plus personne ne bouge pendant un tour, ils sont bloqués.

import { DIRECTIONS } from "../../platform/engine.js";

const PORTES = { D: "p", E: "q" }; // porte → plaque qui l'ouvre
const PLAQUES = "pq";

/** Enregistre la position du héros qui joue dans la liste des deux héros. */
const sync = (s) => { s.agents[s.agent] = { x: s.x, y: s.y, dir: s.dir, ang: s.ang }; };
const charger = (s, k) => { sync(s); const a = s.agents[k]; Object.assign(s, { agent: k, x: a.x, y: a.y, dir: a.dir, ang: a.ang }); };
const sur = (s, plaque) => { sync(s); return s.agents.some((a) => s.level.map[a.y][a.x] === plaque); };
const caseDe = (s, a) => s.level.map[a.y][a.x];

export const rules = {
  chars: { start: "R", goal: "G", target: "" },
  isBlocked: (ch, x, y, s) => ch === "#" || (ch in PORTES && !(s && sur(s, PORTES[ch]))),
  init(s, level) {
    let ami = null;
    level.map.forEach((row, y) => [...row].forEach((c, x) => { if (c === "F") ami = { x, y }; }));
    const d1 = DIRECTIONS[level.params.direction ?? "est"];
    Object.assign(s, { level, agent: 0, agents: [{ x: s.x, y: s.y, dir: s.dir, ang: s.ang }, { x: ami.x, y: ami.y, dir: d1, ang: d1 * 90 }] });
  },
  snap(s) {
    sync(s);
    return { agents: s.agents.map((a) => ({ ...a })), ouvertes: { D: sur(s, "p"), E: sur(s, "q") } };
  },
  atGoal: (s) => { sync(s); return s.agents.every((a) => caseDe(s, a) === "G"); },
  maxRounds: 40,
  play(s, api, run) {
    sync(s);
    const avant = JSON.stringify(s.agents.map((a) => [a.x, a.y, a.ang]));
    for (const k of [0, 1]) { charger(s, k); run(); }
    sync(s);
    const apres = JSON.stringify(s.agents.map((a) => [a.x, a.y, a.ang]));
    const fini = s.agents.every((a) => caseDe(s, a) === "G");
    if (!fini && avant === apres) s.over = "bloque"; // un tour entier sans que personne bouge
    api.tick();
    return fini;
  },
  actions: {
    attendre(s, api, node) { api.push("action", node, { key: "attendre" }); },
  },
  conditions: {
    moi_ronney: (s) => s.agent === 0,
    moi_farah: (s) => s.agent === 1,
    plaque_ici: (s) => PLAQUES.includes(caseDe(s, { x: s.x, y: s.y })),
    ami_au_but: (s) => { sync(s); return caseDe(s, s.agents[1 - s.agent]) === "G"; },
    ami_sur_plaque: (s) => { sync(s); return PLAQUES.includes(caseDe(s, s.agents[1 - s.agent])); },
  },
};

// Constructeurs de nœuds pour les blocs officiels de Blockly, partagés par les solutions des jeux
// (format de src/platform/program.js : un nombre ou un booléen direct pour un bloc ombre).
export const cond = (c) => ({ type: "condition_jeu", cond: c });
export const repeter = (times, body) => ({ type: "controls_repeat_ext", times, body });
export const tantQue = (c, body) => ({ type: "controls_whileUntil", mode: "WHILE", cond: c, body });
export const compare = (op, a, b) => ({ type: "logic_compare", op, a, b });
export const poser = (name, value) => ({ type: "variables_set", name, value });
export const lire = (name) => ({ type: "variables_get", name });
export const changer = (name, delta) => ({ type: "math_change", name, delta });
export const definir = (name, params, body) => ({ type: "procedures_defnoreturn", name, params, body });
export const appeler = (name, args = []) => ({ type: "procedures_callnoreturn", name, args });

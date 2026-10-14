// Une solution la plus courte par niveau du labo (blocs officiels de Blockly). Clé = nom du fichier sans .json.
// Valeurs : un nombre ou un booléen direct pour un bloc ombre ; un { type, … } pour un vrai bloc.

const A = { type: "avancer" };
const G = { type: "tourner_gauche" };
const D = { type: "tourner_droite" };
const R = { type: "ramasser" };
const cond = (cond) => ({ type: "condition_jeu", cond });
const jusqua = (c, body) => ({ type: "controls_whileUntil", mode: "UNTIL", cond: c, body });
const tantQue = (c, body) => ({ type: "controls_whileUntil", mode: "WHILE", cond: c, body });
const si = (ifs, els) => ({ type: "controls_if", ifs, else: els });
const repeter = (times, body) => ({ type: "controls_repeat_ext", times, body });
const non = (a) => ({ type: "logic_negate", a });
const et = (a, b) => ({ type: "logic_operation", op: "AND", a, b });
const ou = (a, b) => ({ type: "logic_operation", op: "OR", a, b });
const calcul = (op, a, b) => ({ type: "math_arithmetic", op, a, b });
const compare = (op, a, b) => ({ type: "logic_compare", op, a, b });
const poser = (name, value) => ({ type: "variables_set", name, value });
const lire = (name) => ({ type: "variables_get", name });
const changer = (name, delta) => ({ type: "math_change", name, delta });
const definir = (name, params, body) => ({ type: "procedures_defnoreturn", name, params, body });
const appeler = (name, args = []) => ({ type: "procedures_callnoreturn", name, args });
const liste = (...items) => ({ type: "lists_create_with", items });
const element = (list, at) => ({ type: "lists_getIndex", where: "FROM_START", list, at });
const longueur = (list) => ({ type: "lists_length", list });

export const SOLUTIONS = {
  "01-tant-que": [jusqua(cond("arrivee"), [A])],
  "02-si-sinon": [jusqua(cond("arrivee"), [si([{ cond: cond("devant"), body: [A] }], [D])])],
  "03-repeter-n": [repeter(7, [A])],
  "04-sinon-si": [jusqua(cond("arrivee"), [si([{ cond: cond("devant"), body: [A] }, { cond: cond("gauche"), body: [G] }], [D])])],
  "05-non": [tantQue(non(cond("arrivee")), [A])],
  "06-et": [jusqua(cond("arrivee"), [si([{ cond: et(cond("gauche"), cond("droite")), body: [R] }]), A])],
  "07-ou": [jusqua(cond("arrivee"), [si([{ cond: ou(cond("gauche"), cond("droite")), body: [R] }]), A])],
  "08-calcul": [repeter(calcul("MULTIPLY", 2, 3), [A])],
  "09-variable": [poser("n", 6), repeter(lire("n"), [A])],
  "10-changer": [changer("n", 6), repeter(lire("n"), [A])],
  "11-comparer": [poser("n", 0), tantQue(compare("LT", lire("n"), 5), [A, changer("n", 1)])],
  "12-procedure": [definir("escalier", [], [A, D, A, G]), appeler("escalier"), appeler("escalier"), appeler("escalier")],
  "13-parametre": [definir("avancer_n", ["n"], [repeter(lire("n"), [A])]), appeler("avancer_n", [3]), D, appeler("avancer_n", [2])],
  "14-liste": [poser("xs", liste(3, 2)), repeter(element(lire("xs"), 1), [A]), D, repeter(element(lire("xs"), 2), [A])],
  "15-longueur": [poser("xs", liste(1, 2, 3)), repeter(longueur(lire("xs")), [A])],
};

// Traduit un programme en JavaScript lisible, affiché à l'élève (« Voir mon code »).
// Les noms de fonctions viennent du jeu (partie « jeux » de src/langues/<code>.js, clé « code »).

const SYMBOLES = { ADD: "+", MINUS: "-", MULTIPLY: "*", DIVIDE: "/", POWER: "**", EQ: "===", NEQ: "!==", LT: "<", LTE: "<=", GT: ">", GTE: ">=", AND: "&&", OR: "||" };
const BINAIRES = ["math_arithmetic", "logic_compare", "logic_operation"];
const identifiant = (nom) => String(nom).replace(/\W+/g, "_");

/** Valeur (blocs officiels) : nombre, variable, comparaison, liste… */
function valeur(e, code) {
  if (e === null || e === undefined) return "null";
  if (typeof e !== "object") return String(e);
  const v = (x) => valeur(x, code);
  const p = (x) => (x && BINAIRES.includes(x.type) ? `(${v(x)})` : v(x));
  switch (e.type) {
    case "math_number": case "logic_boolean": return String(e.value);
    case "variables_get": return identifiant(e.name);
    case "condition_jeu": return e.cond === "arrivee" ? code.arrivee : code.conditions[e.cond];
    case "logic_negate": return `!${p(e.a)}`;
    case "math_arithmetic": case "logic_compare": case "logic_operation": return `${p(e.a)} ${SYMBOLES[e.op]} ${p(e.b)}`;
    case "lists_create_with": return `[${e.items.map(v).join(", ")}]`;
    case "lists_length": return `${p(e.list)}.length`;
    case "lists_getIndex": {
      const l = p(e.list);
      return { FIRST: `${l}[0]`, LAST: `${l}.at(-1)`, FROM_START: `${l}[${typeof e.at === "number" ? e.at - 1 : `${p(e.at)} - 1`}]`, FROM_END: `${l}.at(-${p(e.at)})` }[e.where] ?? `${l}[?]`;
    }
    default: return "?";
  }
}

export function programToJs(program, code, depth = 0) {
  const pad = "  ".repeat(depth);
  let out = "";
  for (const n of program) {
    const inner = (nodes) => programToJs(nodes ?? [], code, depth + 1);
    const v = "ijk"[depth % 3];
    switch (n.type) {
      case "repeter": out += `${pad}for (let ${v} = 0; ${v} < ${n.n}; ${v}++) {\n${inner(n.body)}${pad}}\n`; break;
      case "jusqua": out += `${pad}while (!${code.arrivee}) {\n${inner(n.body)}${pad}}\n`; break;
      case "si": out += `${pad}if (${code.conditions[n.cond]}) {\n${inner(n.body)}${pad}}\n`; break;
      case "si_sinon": out += `${pad}if (${code.conditions[n.cond]}) {\n${inner(n.body)}${pad}} else {\n${inner(n.else)}${pad}}\n`; break;
      case "controls_repeat_ext": out += `${pad}for (let ${v} = 0; ${v} < ${valeur(n.times, code)}; ${v}++) {\n${inner(n.body)}${pad}}\n`; break;
      case "controls_whileUntil": {
        const c = valeur(n.cond, code);
        const nonC = n.cond && BINAIRES.includes(n.cond.type) ? `!(${c})` : `!${c}`;
        out += `${pad}while (${n.mode === "WHILE" ? c : nonC}) {\n${inner(n.body)}${pad}}\n`;
        break;
      }
      case "controls_if":
        out += n.ifs.map((b, i) => `${pad}${i ? "} else " : ""}if (${valeur(b.cond, code)}) {\n${inner(b.body)}`).join("");
        out += n.else ? `${pad}} else {\n${inner(n.else)}${pad}}\n` : `${pad}}\n`;
        break;
      case "variables_set": out += `${pad}${identifiant(n.name)} = ${valeur(n.value, code)};\n`; break;
      case "math_change": out += `${pad}${identifiant(n.name)} += ${valeur(n.delta, code)};\n`; break;
      case "procedures_defnoreturn": out += `${pad}function ${identifiant(n.name)}(${n.params.map(identifiant).join(", ")}) {\n${inner(n.body)}${pad}}\n`; break;
      case "procedures_callnoreturn": out += `${pad}${identifiant(n.name)}(${n.args.map((a) => valeur(a, code)).join(", ")});\n`; break;
      case "jouer_note": out += `${pad}${code.communs.note}("${n.note}");\n`; break;
      case "bruitage": out += `${pad}${code.communs.bruitage}("${n.bruit}");\n`; break;
      default: { // bloc de jeu : avec un état (« interrupteur("ouvert") »), avec des branches (« enParallele(() => { … }, () => { … }) »)
        const appel = code.appels[n.type];
        if (n.body) out += `${pad}${appel.replace(/\(\);?$/, "")}(() => {\n${inner(n.body)}${pad}}${n.else ? `, () => {\n${inner(n.else)}${pad}}` : ""});\n`;
        else if (n.etat !== undefined) out += `${pad}${appel.replace(/\(\)/, `("${n.etat}")`)}\n`;
        else out += `${pad}${appel}\n`;
      }
    }
  }
  return out;
}

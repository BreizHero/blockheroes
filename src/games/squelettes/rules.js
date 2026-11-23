// Règles du muséum des squelettes (sans navigateur : utilisées aussi par les tests).
// Jeu sans grille : le programme pose les os d'un animal, dans l'ordre, de la tête vers la queue (parametres.os).
// Chaque animal a ses particularités : le poisson a des nageoires et des arêtes mais pas de membres, la queue du singe
// est faite de vertèbres, les côtes de la tortue sont soudées à sa carapace, et le crabe n'a aucun os à l'intérieur :
// son squelette est à l'extérieur (exosquelette, parametres.exosquelette).
// Un os à la mauvaise place, un os en trop, ou un os interne pour le crabe : perdu (issue « mauvais », « entrop », « exo »).

export const OS = ["crane", "vertebre", "cote", "bras", "jambe", "nageoire", "carapace", "pince", "patte"];
export const INTERNES = ["crane", "vertebre", "cote", "bras", "jambe", "nageoire"];

function poser(type) {
  return (s, api, node) => {
    const { os, exosquelette } = api.level.params;
    if (exosquelette && INTERNES.includes(type)) s.over = "exo";
    else if (s.poses.length >= os.length) s.over = "entrop";
    else if (os[s.poses.length] !== type) s.over = "mauvais";
    if (s.over) s.faux = type;
    else s.poses.push(type);
    api.push("action", node, { key: String(s.poses.length) });
  };
}

export const rules = {
  chars: { start: null, goal: null, target: "" }, // pas de grille de déplacement
  isBlocked: () => false,
  init(s) { Object.assign(s, { poses: [], faux: null }); },
  snap: (s) => ({ poses: s.poses.slice(), faux: s.faux }),
  atGoal: (s, level) => s.poses.length === level.params.os.length,
  actions: Object.fromEntries(OS.map((type) => [type, poser(type)])),
};

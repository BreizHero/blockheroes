const A = { type: "avancer" };
const attendre = { type: "attendre" };
const si = (c, body) => ({ type: "si", cond: c, body });
const siSinon = (c, body, otherwise) => ({ type: "si_sinon", cond: c, body, else: otherwise });

// Le même programme est exécuté par Ronney puis par Farah, à chaque tour.
const avance = si("devant", [A]);
const attendreLAmiAuBut = siSinon("ami_au_but", [A], [attendre]);
export const SOLUTIONS = {
  "01-deux-couloirs": [avance],
  "02-la-porte": [siSinon("plaque_ici", [attendreLAmiAuBut], [avance])],
  "03-la-plaque-oubliee": [siSinon("plaque_ici", [attendreLAmiAuBut], [avance])],
  "04-la-chaine": [siSinon("plaque_ici", [siSinon("moi_ronney", [siSinon("ami_sur_plaque", [A], [attendre])], [attendreLAmiAuBut])], [avance])],
};

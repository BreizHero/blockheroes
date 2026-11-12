// Solution de référence du studio libre : une composition qui utilise tous les blocs (vitesse, décalage, volume, accord).
const N = (note, duree = 1) => ({ type: "note", note, duree: String(duree) });
const S = (son, duree = 1) => ({ type: "son", son, duree: String(duree) });
const rep = (n, body) => ({ type: "repeter", n, body });

const appel = (name) => ({ type: "procedures_callnoreturn", name });

/** Fonctions définies par la solution (blocs « créer le motif ») : { niveau : { nom : programme } }. */
export const FONCTIONS = {
  "01-studio": { refrain: [{ type: "instrument", instrument: "guitare" }, N("do", 0.5), N("mi", 0.5), N("sol", 1), S("triangle", 1), S("cloche", 1)] },
};

export const SOLUTIONS = {
  "01-studio": [
    [
      { type: "tempo", tempo: "rapide" }, { type: "volume", volume: "doux" },
      rep(2, [N("do", 0.5), N("mi", 0.5), N("sol", 0.5), N("do_aigu", 0.5)]),
      { type: "volume", volume: "fort" }, { type: "transposer", demi: "12" }, N("do", 2),
      { type: "transposer", demi: "0" }, { type: "accord", body: [N("do", 2), N("mi", 2), N("sol", 2)] },
    ],
    [{ type: "instrument", instrument: "basse" }, N("do", 4), N("sol_grave", 4)],
    [rep(4, [S("boum"), S("tchak")])],
    [appel("refrain"), appel("refrain")],
  ],
};

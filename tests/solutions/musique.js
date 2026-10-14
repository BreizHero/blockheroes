// Solutions de référence du studio musique : une liste de pistes par niveau.
const N = (note, duree = 1) => ({ type: "note", note, duree: String(duree) });
const S = (son, duree = 1) => ({ type: "son", son, duree: String(duree) });
const rep = (n, body) => ({ type: "controls_repeat_ext", times: n, body });
const instrument = (i) => ({ type: "instrument", instrument: i });
const batterie = [rep(4, [S("boum"), S("tchak")])];

export const SOLUTIONS = {
  "01-premieres-notes": [[N("do"), N("re"), N("mi")]],
  "02-au-clair-de-la-lune": [[N("do"), N("do"), N("do"), N("re"), N("mi", 2), N("re", 2), N("do"), N("mi"), N("re"), N("re"), N("do", 4)]],
  "03-le-rythme": [batterie],
  "04-frere-jacques": [[rep(2, [N("do"), N("re"), N("mi"), N("do")]), rep(2, [N("mi"), N("fa"), N("sol", 2)])]],
  "05-en-meme-temps": [[rep(2, [N("do"), N("re"), N("mi"), N("do")])], batterie],
  "06-le-groupe": [[N("do"), N("do"), N("do"), N("re"), N("mi", 2), N("re", 2)], [instrument("basse"), N("do", 4), N("sol_grave", 4)], batterie],
  "07-studio-libre": [[rep(2, [N("do"), N("mi"), N("sol"), N("do_aigu")])], batterie],
};

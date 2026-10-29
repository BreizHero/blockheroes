// Règles du robot chanteur (sans navigateur : utilisées aussi par les tests).
// John-Bot traverse la scène et doit JOUER la mélodie du niveau (parametres.sons : notes « do »… et bruitages « *bip »…) avec
// les blocs de son communs à la plateforme (jouer_note, bruitage). Divi imite les voix : une seule fausse note et c'est raté.
// Sur la carte : « R » départ, « S » scène (arrivée), « o » case dorée, « # » mur.

const memes = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

export const rules = {
  chars: { start: "R", goal: "S", target: "" },
  isBlocked: (ch) => ch === "#",
  snap: (s) => ({ jouees: s.sons.slice() }),
  /** Sur la scène mais pas la bonne mélodie : la fausse note de Divi. */
  verdict: (s, level) => (level.params.sons && !memes(s.sons, level.params.sons) ? "faussenote" : null),
  conditions: {
    doree: (s, api) => api.level.map[s.y][s.x] === "o",
    obstacle: (s, api) => {
      const [x, y] = api.ahead().split(",").map(Number);
      return (api.level.map[y]?.[x] ?? "#") === "#";
    },
  },
};

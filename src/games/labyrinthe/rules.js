// Règles du labyrinthe de John-Bot (sans navigateur : utilisées aussi par les tests).
// Le robot ne voit pas la carte : il part de « R » et doit rejoindre la sortie « S ».
// Dex relance sans cesse la partie : le même programme doit réussir sur plusieurs labyrinthes (variantes).

// graine → nombres pseudo-aléatoires reproductibles (mulberry32)
export function hasard(graine) {
  let h = 1779033703;
  for (const c of String(graine)) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Labyrinthe parfait (un seul chemin entre deux cases) de largeur × hauteur cases, en lignes de texte. */
export function labyrinthe(largeur, hauteur, alea) {
  const W = 2 * largeur + 1, H = 2 * hauteur + 1;
  const g = Array.from({ length: H }, () => Array(W).fill("#"));
  const vu = new Set(["0,0"]);
  const pile = [[0, 0]];
  g[1][1] = ".";
  while (pile.length) {
    const [x, y] = pile[pile.length - 1];
    const voisins = [[1, 0], [-1, 0], [0, 1], [0, -1]]
      .map(([dx, dy]) => [x + dx, y + dy, dx, dy])
      .filter(([nx, ny]) => nx >= 0 && ny >= 0 && nx < largeur && ny < hauteur && !vu.has(`${nx},${ny}`));
    if (!voisins.length) { pile.pop(); continue; }
    const [nx, ny, dx, dy] = voisins[Math.floor(alea() * voisins.length)];
    g[2 * y + 1 + dy][2 * x + 1 + dx] = ".";
    g[2 * ny + 1][2 * nx + 1] = ".";
    vu.add(`${nx},${ny}`);
    pile.push([nx, ny]);
  }
  g[1][1] = "R";
  g[H - 2][W - 2] = "S";
  return g.map((r) => r.join(""));
}

export const rules = {
  chars: { start: "R", goal: "S", target: "" },
  isBlocked: (ch) => ch === "#",
  /**
   * « genere » d'un niveau : { nombre, largeur, hauteur, graine } → autant de variantes.
   * graine « jour » : les labyrinthes changent chaque jour (défi du jour).
   */
  generer({ nombre = 3, largeur = 5, hauteur = 4, graine = "0" }) {
    const g = graine === "jour" ? new Date().toISOString().slice(0, 10) : graine;
    return Array.from({ length: nombre }, (_, i) => ({ carte: labyrinthe(largeur, hauteur, hasard(`${g}/${i}`)) }));
  },
};

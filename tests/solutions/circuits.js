// Solutions de référence du labo des circuits : les composants et les fils que le joueur ajoute (le circuit de départ est dans le niveau).
// La pile du départ est en (3,5)-(3,8) : borne + en haut. Les composants verticaux (rot 1) vont de (x,5) à (x,8).
const c = (id, type, x, y, rot, v) => ({ id, type, x, y, rot, ...(v === undefined ? {} : { v }) });
let n = 0;
const w = (a, b) => ({ id: `s${++n}`, a, b });

export const SOLUTIONS = {
  "01-allume-l-ampoule": { composants: [c("c1", "ampoule", 8, 5, 1)], fils: [w([3, 5], [8, 5]), w([8, 8], [3, 8])] },
  "02-l-interrupteur": { composants: [c("c1", "interrupteur", 6, 5, 0), c("c2", "ampoule", 11, 5, 1)], fils: [w([3, 5], [6, 5]), w([9, 5], [11, 5]), w([11, 8], [3, 8])] },
  "03-proteger-la-led": { composants: [c("c1", "resistance", 6, 5, 0, 5), c("c2", "led", 11, 5, 1, 0)], fils: [w([3, 5], [6, 5]), w([9, 5], [11, 5]), w([11, 8], [3, 8])] },
  "04-deux-led": { composants: [c("c1", "resistance", 6, 5, 0, 4), c("c2", "led", 11, 5, 1, 0), c("c3", "led", 11, 8, 1, 0)], fils: [w([3, 5], [6, 5]), w([9, 5], [11, 5]), w([11, 11], [3, 11]), w([3, 11], [3, 8])] },
  "05-en-parallele": { composants: [c("c1", "ampoule", 8, 5, 1), c("c2", "ampoule", 12, 5, 1)], fils: [w([3, 5], [8, 5]), w([8, 5], [12, 5]), w([3, 8], [8, 8]), w([8, 8], [12, 8])] },
  "06-l-alarme": { composants: [c("c1", "interrupteur", 6, 5, 0), c("c2", "buzzer", 11, 5, 1)], fils: [w([3, 5], [6, 5]), w([9, 5], [11, 5]), w([11, 8], [3, 8])] },
  "07-atelier-libre": { composants: [], fils: [] },
};

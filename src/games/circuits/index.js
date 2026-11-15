// Jeu « Labo des circuits » : un simulateur de circuits électriques (comme EveryCircuit). On place des composants, on les relie
// avec des fils, et la simulation tourne en direct : la tension colore les fils, le courant les parcourt, les LED s'allument,
// les composants peuvent griller. Ce n'est pas un jeu à blocs : il a son moteur (engine.js), son dessin (dessin.js) et son écran (mount.js).
import { parseLevel, creerSimulation } from "./engine.js";
import { dessinerCircuit } from "./dessin.js";
import { mountCircuits } from "./mount.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort().map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", "")));

// circuit de l'aperçu de l'accueil : pile 9 V, résistance 470 Ω, LED rouge
const c = (id, type, x, y, rot, v) => ({ id, type, x, y, rot, ...(v === undefined ? {} : { v }) });
const demo = {
  composants: [c("p", "pile", 4, 4, 1, 4), c("r", "resistance", 10, 4, 0, 5), c("l", "led", 16, 4, 1, 0), c("s", "interrupteur", 10, 12, 2, undefined)],
  fils: [{ id: "1", a: [4, 4], b: [10, 4] }, { id: "2", a: [13, 4], b: [16, 4] }, { id: "3", a: [16, 7], b: [16, 12] }, { id: "4", a: [16, 12], b: [13, 12] }, { id: "5", a: [10, 12], b: [4, 12] }, { id: "6", a: [4, 12], b: [4, 7] }],
};

export default {
  id: "circuits",
  ordre: 23,
  levels,
  mount: mountCircuits,
  /** Aperçu de l'accueil : le circuit qui tourne. */
  preview(canvas) {
    const ctx = canvas.getContext("2d");
    const sim = creerSimulation(demo);
    let dernier = performance.now();
    return () => {
      const now = performance.now();
      sim.avancer(Math.min(0.05, (now - dernier) / 1000)); dernier = now;
      const w = canvas.clientWidth || 320, h = canvas.clientHeight || 180, dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dessinerCircuit(ctx, demo, sim.etat, { largeur: w, hauteur: h, t: now / 1000, grille: false });
    };
  },
};

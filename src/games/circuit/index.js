// Jeu « Circuit » : un petit montage électronique (LED, buzzer, bouton, capteur de lumière) que l'on programme comme la boucle loop() d'une carte Arduino.
// Jeu par tours : le programme est exécuté à chaque cycle.
import { parseLevel } from "../../platform/engine.js";
import { rules } from "./rules.js";
import { createRenderer } from "./renderer.js";

const files = import.meta.glob("./levels/*.json", { eager: true, import: "default" });
const levels = Object.keys(files).sort()
  .map((p) => parseLevel(files[p], p.split("/").pop().replace(".json", ""), rules));

export default {
  id: "circuit",
  ordre: 21,
  rules,
  levels,
  createRenderer,
};

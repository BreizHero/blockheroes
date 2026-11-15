// Règles du jeu « Circuit » (sans navigateur : utilisées aussi par les tests).
// Le programme est la fonction loop() d'une carte électronique : il est exécuté à chaque cycle. Une LED et un buzzer sont
// branchés dessus ; un bouton et un capteur de lumière donnent leur valeur à chaque cycle.
// La LED garde son état d'un cycle à l'autre (comme une vraie broche), le buzzer ne sonne que pendant le cycle où on le commande.
// Niveau : parametres = { duree (nombre de cycles), bouton?: "0110…", nuit?: "0011…", led?: "1010…", buzzer?: "0100…" } :
// bouton et nuit disent, cycle par cycle, si le bouton est appuyé / s'il fait nuit ; led et buzzer sont ce qu'on doit obtenir
// à la fin de chaque cycle (« 1 » allumé, « 0 » éteint). Dès qu'un cycle ne correspond pas, c'est raté.

const lit = (p, cle, t) => (p[cle] ?? "")[t] === "1";

export const rules = {
  chars: { start: null, goal: null, target: "" },
  isBlocked: () => false,
  init(s) {
    Object.assign(s, { t: 0, led: false, buzzer: false, histoLed: "", histoBuzzer: "", fini: false, ok: true });
  },
  snap: (s, level) => {
    const p = level.params;
    const t = Math.min(s.t, p.duree - 1);
    return { t: s.t, led: s.led, buzzer: s.buzzer, bouton: lit(p, "bouton", t), nuit: lit(p, "nuit", t), histoLed: s.histoLed, histoBuzzer: s.histoBuzzer, fini: s.fini, ok: s.ok };
  },
  atGoal: (s) => s.fini && s.ok,
  actions: {
    allumer_led(s, api, node) { s.led = true; api.push("action", node, { key: "led" }); },
    eteindre_led(s, api, node) { s.led = false; api.push("action", node, { key: "led" }); },
    sonner(s, api, node) { s.buzzer = true; api.push("action", node, { key: "buzzer" }); },
  },
  conditions: {
    bouton_appuye: (s, api) => lit(api.level.params, "bouton", s.t),
    il_fait_nuit: (s, api) => lit(api.level.params, "nuit", s.t),
    led_allumee: (s) => s.led,
  },
};

// jeu « par tours » : un tour = un cycle de loop() ; la valeur de la LED et du buzzer est relevée à la fin
rules.play = (s, api, run) => {
  const p = api.level.params;
  s.buzzer = false;
  api.tick(); // le cycle commence : le bouton et le capteur ont leur valeur
  run();
  s.histoLed += s.led ? "1" : "0";
  s.histoBuzzer += s.buzzer ? "1" : "0";
  const ligne = (obtenu, attendu) => attendu === undefined || obtenu[s.t] === attendu[s.t];
  const juste = ligne(s.histoLed, p.led) && ligne(s.histoBuzzer, p.buzzer);
  s.t++;
  if (!juste) s.over = "faux";
  if (s.t >= p.duree) s.fini = true;
  api.tick(); // le cycle est fini : on voit le résultat
  return s.fini;
};

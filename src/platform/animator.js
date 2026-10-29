// Rejoue pas à pas la trace du moteur, en interpolant la position du héros.
// L'état affiché (view) est lu par le renderer du jeu.
//   view.targets : objectifs restants (coquillages, lanternes éteintes…)
//   view.used    : cases où une action a déjà eu lieu (chiffre noté, case peinte…)
//   view.total   : total noté (coffre aux chiffres)
//   view.effect  : action en cours { kind, p } (p de 0 à 1), pour dessiner un souffle de feu, etc.
//   view.snap    : état du monde au pas en cours (rules.snap), view.prev celui du pas d'avant, view.p l'avancement du pas (0 à 1) :
//                  les jeux « par tours » (défense, colonie…) dessinent d'après ces trois champs
// Plusieurs scénarios (voir simulateAll) : un pas « scene » les sépare ; onScene(niveau) prévient le dessin du changement de carte.

const DURATIONS = { move: 0.38, turn: 0.26, action: 0.45, crash: 0.4, actionfail: 0.35, think: 0.22, tick: 0.5, scene: 0.7, son: 0.45 };

export function createAnimator({ onStep = () => {}, onFinish = () => {}, onScene = () => {}, speed = 1 } = {}) {
  const view = { x: 0, y: 0, ang: 0, targets: new Set(), used: new Set(), total: 0, bump: 0, flash: 0, walk: 0, done: false, effect: null, snap: null, prev: null, p: 0 };
  const state = { running: false, steps: [], i: 0, t: 0, from: null, result: null, scene: null };

  function reset(level) {
    state.running = false;
    Object.assign(view, { x: level.start.x, y: level.start.y, ang: level.dir * 90, targets: new Set(level.targets), used: new Set(), total: 0, bump: 0, flash: 0, done: false, effect: null, snap: null, prev: null, p: 0 });
    if (state.scene !== level) { state.scene = level; onScene(level); }
  }

  function play(level, result) {
    reset(level);
    // un seul scénario : sa trace ; plusieurs : toutes les traces, séparées par un pas « scene »
    let steps = result.runs?.length > 1 ? result.runs.flatMap((r) => [{ kind: "scene", level: r.level, x: r.level.start.x, y: r.level.start.y, ang: r.level.dir * 90 }, ...r.result.trace]) : result.trace;
    if (result.outcome === "boucle") steps = steps.slice(0, 150); // une boucle infinie : on en montre assez pour la reconnaître
    // longs parcours (labyrinthes) : on accélère pour que l'animation dure une dizaine de secondes au plus
    const boost = Math.min(16, Math.max(1, steps.reduce((t, st) => t + (DURATIONS[st.kind] ?? 0.3), 0) / 12));
    Object.assign(state, { steps, i: 0, t: 0, result, running: true, boost, from: { x: view.x, y: view.y, ang: view.ang } });
  }

  function resetScene(level) {
    Object.assign(view, { x: level.start.x, y: level.start.y, ang: level.dir * 90, targets: new Set(level.targets), used: new Set(), total: 0, bump: 0, flash: 0, effect: null, snap: null, prev: null });
    state.scene = level; onScene(level);
  }

  function stop() { state.running = false; view.effect = null; }

  function update(dt) {
    if (!state.running) return;
    const st = state.steps[state.i];
    if (!st) { state.running = false; onFinish(state.result); return; }
    if (state.t === 0) {
      onStep(st);
      if (st.kind === "scene") {
        resetScene(st.level);
        state.from = { x: view.x, y: view.y, ang: view.ang };
      } else { view.prev = view.snap; if (st.snap) view.snap = st.snap; }
    }
    state.t += dt * speed * (state.boost ?? 1);
    const p = Math.min(1, state.t / DURATIONS[st.kind]);
    const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const from = state.from;
    view.effect = null;
    view.p = e;
    if (st.kind === "move") { view.x = from.x + (st.x - from.x) * e; view.y = from.y + (st.y - from.y) * e; view.walk += dt; }
    else if (st.kind === "turn") view.ang = from.ang + (st.ang - from.ang) * e;
    else if (st.kind === "crash") { view.bump = Math.sin(p * Math.PI) * 0.9; view.flash = p > 0.4 ? 1 : 0; }
    else if (st.kind === "action") { view.effect = { kind: "action", p, key: st.key }; if (p >= 1) { view.targets.delete(st.key); view.used.add(st.key); if (st.total !== undefined) view.total = st.total; } }
    else if (st.kind === "son") view.effect = { kind: "son", p, note: st.note, bruit: st.bruit };
    else if (st.kind === "actionfail") { view.effect = { kind: "actionfail", p }; view.bump = Math.sin(p * Math.PI * 4) * 0.15; }
    if (p >= 1) {
      Object.assign(view, { x: st.x, y: st.y, ang: st.ang, bump: 0, effect: null });
      state.from = { x: st.x, y: st.y, ang: st.ang };
      state.i++; state.t = 0;
    }
  }

  return { view, reset, play, stop, update, get running() { return state.running; } };
}

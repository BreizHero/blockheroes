// Moteur du studio musique : transforme les blocs en partition (pistes de notes et de sons),
// puis compare la partition à l'objectif du niveau. Sans navigateur : testé avec `npm test`.

// Notes proposées, de la plus grave à la plus aiguë (numéro MIDI pour le synthétiseur).
export const NOTES = {
  sol_grave: 55, la_grave: 57, si_grave: 59,
  do: 60, re: 62, mi: 64, fa: 65, sol: 67, la: 69, si: 71, do_aigu: 72,
};
export const SONS = ["boum", "tchak", "tss", "clap"];
export const INSTRUMENTS = ["piano", "synthe", "xylophone", "basse"];
export const DUREES = ["0.5", "1", "2", "4"];
const MAX_EVENEMENTS = 600;

/** JSON d'un niveau -> objet prêt à jouer. */
export function parseLevel(data, id) {
  const pistes = data.objectif?.pistes?.map((p) => ({
    instrument: p.instrument ?? null,
    notes: p.notes.map(lireJeton),
  })) ?? null;
  return {
    id,
    tools: data.blocs,
    toolEntries: data.blocs,
    best: data.meilleur ?? null,
    max: data.max ?? null,
    libre: !!data.objectif?.libre,
    dureeMin: data.objectif?.dureeMin ?? 0,
    pistes,
  };
}

// "do:1" -> { son: "do", dur: 1 } ; "-:2" -> silence de 2 temps
function lireJeton(jeton) {
  const [son, dur = "1"] = jeton.split(":");
  if (son !== "-" && !(son in NOTES) && !SONS.includes(son)) throw new Error(`son inconnu « ${son} »`);
  return { son, dur: Number(dur) };
}

/**
 * Programme -> partition.
 * pistes : une liste de programmes (un par bloc « quand le drapeau vert est cliqué »), joués en même temps.
 * Chaque événement : { t, dur, kind: "note" | "son", son, midi?, instrument, id }
 */
export function compile(pistes) {
  let total = 0;
  const out = pistes.map((programme) => {
    const piste = { events: [], fin: 0 };
    let t = 0;
    let instrument = "piano";
    const run = (nodes) => {
      for (const n of nodes) {
        if (total > MAX_EVENEMENTS) return;
        switch (n.type) {
          case "note":
            piste.events.push({ t, dur: Number(n.duree), kind: "note", son: n.note, midi: NOTES[n.note], instrument, id: n.id });
            t += Number(n.duree); total++; break;
          case "son":
            piste.events.push({ t, dur: Number(n.duree), kind: "son", son: n.son, instrument: "batterie", id: n.id });
            t += Number(n.duree); total++; break;
          case "silence": t += Number(n.duree); break;
          case "instrument": instrument = n.instrument; break;
          case "controls_repeat_ext": for (let i = 0; i < n.times; i++) run(n.body ?? []); break;
        }
      }
    };
    run(programme);
    piste.fin = t;
    return piste;
  });
  return { pistes: out, duree: Math.max(0, ...out.map((p) => p.fin)), tropLong: total > MAX_EVENEMENTS };
}

/** Une piste sous forme de jetons comparables : silences compris, silences de fin ignorés. */
export function jetons(piste) {
  const res = [];
  let t = 0;
  for (const e of piste.events) {
    if (e.t > t) res.push({ son: "-", dur: e.t - t });
    res.push({ son: e.son, dur: e.dur });
    t = e.t + e.dur;
  }
  return res;
}

/** Partition attendue par le niveau, au même format que compile() (pour « Écouter le modèle »). */
export function modele(level) {
  if (!level.pistes) return { pistes: [], duree: 0 };
  return compile(level.pistes.map((p) => [
    ...(p.instrument ? [{ type: "instrument", instrument: p.instrument }] : []),
    ...p.notes.map((j) => (j.son === "-" ? { type: "silence", duree: j.dur }
      : j.son in NOTES ? { type: "note", note: j.son, duree: j.dur } : { type: "son", son: j.son, duree: j.dur })),
  ]));
}

const pareil = (a, b) => a.son === b.son && a.dur === b.dur;

/** Écart entre une piste jouée et une piste attendue : null si identiques. */
function ecart(jouee, attendue) {
  const j = jetons(jouee);
  for (let i = 0; i < attendue.notes.length; i++) {
    if (!j[i] || !pareil(j[i], attendue.notes[i])) return { kind: "note", index: i, attendu: attendue.notes[i], joue: j[i] ?? null };
  }
  if (j.length > attendue.notes.length) return { kind: "tropLong", index: attendue.notes.length, joue: j[attendue.notes.length] };
  if (attendue.instrument && jouee.events.some((e) => e.kind === "note" && e.instrument !== attendue.instrument)) {
    return { kind: "instrument", attendu: attendue.instrument };
  }
  return null;
}

/**
 * Vérifie la partition par rapport au niveau.
 * Résultat : { outcome: "win" | "vide" | "court" | "pistes" | "faux", ... }
 */
export function check(level, partition) {
  const pleines = partition.pistes.filter((p) => p.events.length);
  if (!pleines.length) return { outcome: "vide" };
  if (level.libre) {
    return partition.duree >= level.dureeMin ? { outcome: "win" } : { outcome: "court", manque: level.dureeMin - partition.duree };
  }
  if (pleines.length < level.pistes.length) return { outcome: "pistes", attendues: level.pistes.length, jouees: pleines.length };
  // chaque piste attendue doit correspondre à une piste jouée différente
  const libres = new Set(pleines.keys());
  let meilleurEcart = null;
  for (const [k, attendue] of level.pistes.entries()) {
    let trouvee = null;
    for (const i of libres) {
      const e = ecart(pleines[i], attendue);
      if (!e) { trouvee = i; break; }
      // l'erreur la plus « avancée » est la plus utile à montrer
      if (!meilleurEcart || (e.index ?? 0) > (meilleurEcart.index ?? 0)) meilleurEcart = { ...e, piste: k };
    }
    if (trouvee === null) return { outcome: "faux", ...meilleurEcart, plusieurs: level.pistes.length > 1 };
    libres.delete(trouvee);
    meilleurEcart = null;
  }
  return { outcome: "win" };
}

export function countNodes(pistes) {
  const n = (p) => p.reduce((s, x) => s + 1 + n(x.body ?? []), 0);
  return pistes.reduce((s, p) => s + n(p), 0);
}

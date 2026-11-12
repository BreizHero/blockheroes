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
// studio libre : plus de durées, de vitesses, de volumes, et le décalage des notes en demi-tons (12 = une octave)
export const SONS_LIBRES = [...SONS, "triangle", "cloche"]; // + triangle et cloche à vache
// bruitages du studio libre (animaux et nature) : fichiers « effet-<nom>.mp3 » de src/games/musique/samples
export const TEMPS = 60 / 110; // durée d'un temps en secondes (110 battements par minute)
// durée réelle de chaque fichier, en secondes (un bruitage joue en entier : ce n'est pas une note)
export const DUREES_EFFETS = { chat: 1.692, chien: 1.692, coq: 3.096, mouton: 0.648, cheval: 2.484, cochon: 0.864, oiseau: 1.296, grenouille: 3.056, loup: 3.6, pluie: 3.056, vent: 3.056, vagues: 3.552, orage: 3.552, feu: 3.056, ruisseau: 3.056, pet: 1.692 };
export const EFFETS = ["chat", "chien", "coq", "mouton", "cheval", "cochon", "oiseau", "grenouille", "loup", "pluie", "vent", "vagues", "orage", "feu", "ruisseau", "pet"];
export const INSTRUMENTS_LIBRES = [...INSTRUMENTS, "guitare"];
export const DUREES_LIBRES = ["0.25", "0.5", "1", "2", "3", "4", "8"];
export const TEMPOS = { lent: 1.5, normal: 1, rapide: 0.75, tres_rapide: 0.5 }; // facteur appliqué aux durées
export const VOLUMES = { doux: 0.5, normal: 1, fort: 1.5 };
export const DEMI_TONS = ["-12", "-7", "-5", "-2", "-1", "0", "1", "2", "5", "7", "12"];
const MAX_EVENEMENTS = 600;
const MAX_EVENEMENTS_LIBRE = 3000;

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
    libre: !!(data.objectif?.libre || data.objectif?.bac),
    bac: !!data.objectif?.bac, // studio libre : on joue ce qu'on veut, sans objectif ni victoire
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
 * fonctions : { nom : programme } des blocs « créer le motif » (studio libre), appelées par « procedures_callnoreturn ».
 * Chaque événement : { t, dur, kind: "note" | "son", son, midi?, instrument, id }
 */
export function compile(pistes, libre = false, fonctions = {}) {
  const max = libre ? MAX_EVENEMENTS_LIBRE : MAX_EVENEMENTS;
  let total = 0;
  const out = pistes.map((programme) => {
    const piste = { events: [], fin: 0 };
    let t = 0;
    let instrument = "piano";
    let facteur = 1; // vitesse : multiplie les durées
    let decalage = 0; // demi-tons ajoutés aux notes
    let volume = 1;
    let profondeur = 0; // appels de fonctions imbriqués (une fonction peut s'appeler elle-même : on s'arrête)
    // `accord` : dans « jouer en même temps », les notes et sons démarrent tous à l'instant `t0`
    const run = (nodes, accord = null) => {
      for (const n of nodes) {
        if (total > max) return;
        const dur = Number(n.duree) * facteur;
        const place = (e) => {
          const debut = accord ? accord.t0 : t;
          const d = e.dur ?? dur; // un bruitage impose sa propre durée
          piste.events.push({ t: debut, ...e, dur: d, ...(volume !== 1 ? { vol: volume } : {}), id: n.id });
          if (accord) accord.fin = Math.max(accord.fin, debut + d); else t += d;
          total++;
        };
        switch (n.type) {
          case "note": place({ kind: "note", son: n.note, midi: NOTES[n.note] + decalage, instrument }); break;
          case "son": place({ kind: "son", son: n.son, instrument: "batterie" }); break;
          // bruitage : fichier joué en entier, sa durée ne dépend ni de la vitesse ni du décalage des notes
          case "effet": place({ kind: "son", son: n.effet, instrument: "effets", dur: (DUREES_EFFETS[n.effet] ?? 1) / TEMPS }); break;
          case "silence": if (!accord) t += dur; break;
          case "instrument": instrument = n.instrument; break;
          case "tempo": facteur = TEMPOS[n.tempo] ?? 1; break;
          case "transposer": decalage = Number(n.demi) || 0; break;
          case "volume": volume = VOLUMES[n.volume] ?? 1; break;
          case "accord": {
            const a = { t0: t, fin: t };
            run(n.body ?? [], a);
            t = a.fin;
            break;
          }
          case "repeter": for (let i = 0; i < n.n; i++) run(n.body ?? [], accord); break;
          case "procedures_callnoreturn":
            if (profondeur < 12) { profondeur++; run(fonctions[n.name] ?? [], accord); profondeur--; }
            break;
        }
      }
    };
    run(programme);
    piste.fin = t;
    return piste;
  });
  return { pistes: out, duree: Math.max(0, ...out.map((p) => p.fin)), tropLong: total > max };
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
  if (level.bac) return { outcome: "win" }; // studio libre : tout ce qui joue est réussi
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

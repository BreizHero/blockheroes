// Son de la plateforme : tout est fabriqué par le navigateur (Web Audio), aucun fichier son (hors ligne, sans droits d'auteur).
// Un seul « audio » partagé par les jeux : retour sonore automatique (pas, action, échec, victoire) et blocs de son
// (jouer_note, bruitage). Bouton muet global (page d'accueil), choix gardé dans le navigateur. Les tests n'ont pas de son :
// sans AudioContext, tout est silencieux.

const CLE = "blockheroes-son";
const NOTES = { do: 261.63, re: 293.66, mi: 329.63, fa: 349.23, sol: 392, la: 440, si: 493.88, do2: 523.25 };
export const NOMS_NOTES = Object.keys(NOTES);
export const NOMS_BRUITS = ["bip", "succes", "erreur", "piece", "sifflet"];
const GAMME_PAS = [0, 2, 4, 7, 9]; // les pas montent sur une gamme pentatonique : jamais de fausse note

let ctx = null;
let sortie = null;
let muet = (() => { try { return localStorage.getItem(CLE) === "muet"; } catch { return false; } })();
const ecouteurs = new Set();

function contexte() {
  if (muet) return null;
  if (!ctx) {
    const AC = globalThis.AudioContext ?? globalThis.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    sortie = ctx.createDynamicsCompressor();
    const g = ctx.createGain(); g.gain.value = 0.5;
    sortie.connect(g); g.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

/** Un son : oscillateur avec enveloppe (forme, fréquence de départ → d'arrivée, durée, volume). */
function ton(forme, f0, f1, duree, volume = 0.3, debut = 0) {
  const c = contexte();
  if (!c) return;
  const t = c.currentTime + debut;
  const o = c.createOscillator(), g = c.createGain();
  o.type = forme;
  o.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + duree);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(volume, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
  o.connect(g); g.connect(sortie);
  o.start(t); o.stop(t + duree + 0.05);
}

const BRUITS = {
  bip: () => ton("square", 880, 880, 0.09, 0.12),
  succes: () => { ton("triangle", 523.25, 523.25, 0.12, 0.25); ton("triangle", 783.99, 783.99, 0.22, 0.25, 0.11); },
  erreur: () => { ton("sawtooth", 180, 90, 0.32, 0.18); },
  piece: () => { ton("sine", 988, 988, 0.08, 0.22); ton("sine", 1319, 1319, 0.3, 0.22, 0.07); },
  sifflet: () => { ton("sine", 2000, 2700, 0.32, 0.12); ton("sine", 2010, 2710, 0.32, 0.06); },
};

export const audio = {
  get muet() { return muet; },
  /** Coupe ou remet le son ; l'état est gardé pour la prochaine visite. */
  regler(valeur) {
    muet = !!valeur;
    try { localStorage.setItem(CLE, muet ? "muet" : "actif"); } catch { /* stockage indisponible */ }
    ecouteurs.forEach((f) => f(muet));
  },
  quandChange(f) { ecouteurs.add(f); return () => ecouteurs.delete(f); },

  /** Une note de la gamme (do … do2), de la durée donnée en secondes. */
  note(nom, duree = 0.4) {
    const f = NOTES[nom];
    if (!f || !contexte()) return;
    ton("triangle", f, f, duree, 0.3);
    ton("sine", f * 2, f * 2, duree * 0.6, 0.08);
  },
  bruit(nom) { if (contexte()) BRUITS[nom]?.(); },

  /** Retour sonore automatique d'un pas de la trace du moteur (voir animator.js) ; `i` : rang du pas, pour faire monter les pas. */
  pas(st, i = 0) {
    if (!contexte()) return;
    switch (st.kind) {
      case "move": { const n = GAMME_PAS[i % GAMME_PAS.length] + 12 * (Math.floor(i / GAMME_PAS.length) % 2); ton("triangle", 261.63 * 2 ** (n / 12), 261.63 * 2 ** (n / 12), 0.1, 0.16); break; }
      case "turn": ton("sine", 330, 400, 0.06, 0.1); break;
      case "action": ton("sine", 660, 990, 0.18, 0.18); break;
      case "tick": ton("sine", 520, 520, 0.04, 0.05); break;
      case "crash": case "actionfail": BRUITS.erreur(); break;
      case "son": if (st.note) this.note(st.note); else this.bruit(st.bruit); break;
      default:
    }
  },
  /** Fin d'un programme : petite fanfare si c'est gagné, sinon un son grave. */
  fin(gagne) {
    if (!contexte()) return;
    if (gagne) [523.25, 659.25, 783.99, 1046.5].forEach((f, k) => ton("triangle", f, f, 0.2, 0.22, k * 0.11));
    else ton("sawtooth", 200, 120, 0.3, 0.14);
  },
  /** Joue une suite de sons (« do », « *bip »…) à intervalle régulier : écouter le modèle d'un niveau. */
  ecouter(sons, pas = 0.5) {
    if (!contexte()) return;
    sons.forEach((s, k) => setTimeout(() => (s.startsWith("*") ? this.bruit(s.slice(1)) : this.note(s, pas * 0.9)), k * pas * 1000));
  },
};

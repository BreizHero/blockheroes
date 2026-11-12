// Sons du studio musique (Web Audio). Le piano, le xylophone et la batterie sont de vrais échantillons
// (src/games/musique/samples/*.mp3, extraits de la VCSL, licence CC0 : voir src/platform/credits.js) ;
// le synthé et la basse sont fabriqués par le navigateur. Tant qu'un échantillon n'est pas chargé (ou si le
// chargement échoue), l'instrument est joué par le synthé : ça marche donc toujours, hors ligne comme en ligne.

const freq = (midi) => 440 * 2 ** ((midi - 69) / 12);

// Fichiers : « <instrument>-<note><octave>.mp3 » (notes tonales, joueuses à la bonne hauteur par changement de
// vitesse de lecture) ou « <son>.mp3 » (batterie). Vite renvoie leurs adresses (en données dans la version hors ligne).
const FICHIERS = import.meta.glob("./samples/*.mp3", { eager: true, query: "?url", import: "default" });
const SEMITONS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const BANQUE = {}; // instrument -> [{ cle, midi }]
for (const chemin of Object.keys(FICHIERS)) {
  const cle = chemin.match(/\/([^/]+)\.mp3$/)[1];
  const m = cle.match(/^(.+)-([A-G])(s?)(\d)$/); // « s » = dièse : guitare-Fs4 = fa dièse 4
  if (m) (BANQUE[m[1]] ??= []).push({ cle, midi: 12 * (Number(m[4]) + 1) + SEMITONS[m[2]] + (m[3] ? 1 : 0) });
}
const NIVEAU = { piano: 0.6, xylophone: 0.55, guitare: 0.6, boum: 0.9, tchak: 0.8, tss: 0.7, clap: 0.8, triangle: 0.7, cloche: 0.8 }; // volume de chaque échantillon
const RELACHEMENT = { piano: 0.18, xylophone: 0.3, guitare: 0.15 }; // extinction après la fin de la note (secondes)

export function createSynth() {
  let ctx = null;
  let master = null;
  let bus = null;
  let bruit = null;
  const tampons = {}; // cle -> AudioBuffer décodé
  let chargement = false;

  /** Décode les échantillons (une seule fois). En cas d'échec, les instruments restent joués par le synthé. */
  function charger() {
    if (chargement || !ctx) return;
    chargement = true;
    for (const [chemin, url] of Object.entries(FICHIERS)) {
      const cle = chemin.match(/\/([^/]+)\.mp3$/)[1];
      fetch(url).then((r) => r.arrayBuffer()).then((a) => ctx.decodeAudioData(a)).then((b) => { tampons[cle] = b; }).catch(() => {});
    }
  }

  /** Joue l'échantillon le plus proche de la note, accordé par la vitesse de lecture ; faux si indisponible. */
  function echantillon(instrument, midi, t, fin) {
    const liste = BANQUE[instrument];
    if (!liste) return false;
    const proche = liste.reduce((a, b) => (Math.abs(b.midi - midi) < Math.abs(a.midi - midi) ? b : a));
    const tampon = tampons[proche.cle];
    if (!tampon) return false;
    const src = ctx.createBufferSource();
    src.buffer = tampon; src.playbackRate.value = 2 ** ((midi - proche.midi) / 12);
    const g = ctx.createGain(); g.connect(bus);
    const niveau = NIVEAU[instrument], rel = RELACHEMENT[instrument];
    g.gain.setValueAtTime(niveau, t);
    g.gain.setValueAtTime(niveau, Math.max(t, fin - 0.02));
    g.gain.exponentialRampToValueAtTime(0.0001, fin + rel);
    src.connect(g); src.start(t); src.stop(fin + rel + 0.05);
    return true;
  }

  /** Joue un bruitage (animal, nature) pendant `dur` secondes au plus, plus aigu ou grave de `demi` demi-tons. */
  function effet(nom, t, fin, demi = 0) {
    const tampon = tampons[`effet-${nom}`];
    if (!tampon) return;
    const src = ctx.createBufferSource();
    src.buffer = tampon; src.playbackRate.value = 2 ** (demi / 12);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.9, t);
    g.gain.setValueAtTime(0.9, Math.max(t, fin - 0.05));
    g.gain.linearRampToValueAtTime(0.0001, fin + 0.15); // coupé en douceur à la fin des temps demandés
    g.connect(bus); src.connect(g); src.start(t); src.stop(fin + 0.2);
  }

  /** Joue un coup de batterie échantillonné ; faux si indisponible. */
  function coup(nom, t) {
    const tampon = tampons[nom];
    if (!tampon) return false;
    const src = ctx.createBufferSource(); src.buffer = tampon;
    const g = ctx.createGain(); g.gain.value = NIVEAU[nom] ?? 0.8; g.connect(bus);
    src.connect(g); src.start(t);
    return true;
  }

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createDynamicsCompressor();
      master.connect(ctx.destination);
      bruit = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = bruit.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  // enveloppe : montée rapide, puis descente vers `sustain`, puis extinction à `fin`
  function env(g, t, { pic = 0.3, attaque = 0.008, declin = 0.25, sustain = 0.12, fin }) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(pic, t + attaque);
    g.gain.exponentialRampToValueAtTime(Math.max(sustain, 0.0001), t + attaque + declin);
    g.gain.setValueAtTime(Math.max(sustain, 0.0001), Math.max(fin - 0.04, t + attaque + declin));
    g.gain.exponentialRampToValueAtTime(0.0001, fin + 0.08);
  }

  function osc(type, f, t, fin, dest, detune = 0) {
    const o = ctx.createOscillator();
    o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune;
    o.connect(dest); o.start(t); o.stop(fin + 0.2);
    return o;
  }

  function source(t, duree) {
    const s = ctx.createBufferSource();
    s.buffer = bruit; s.start(t); s.stop(t + duree);
    return s;
  }

  const INSTRUMENTS = {
    piano(midi, t, fin) {
      if (echantillon("piano", midi, t, fin)) return;
      const g = ctx.createGain(); g.connect(bus);
      env(g, t, { pic: 0.32, declin: 0.35, sustain: 0.06, fin });
      osc("triangle", freq(midi), t, fin, g);
      const g2 = ctx.createGain(); g2.gain.value = 0.25; g2.connect(g);
      osc("sine", freq(midi) * 2, t, fin, g2);
    },
    synthe(midi, t, fin) {
      const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 2200; f.Q.value = 4; f.connect(bus);
      const g = ctx.createGain(); g.connect(f);
      env(g, t, { pic: 0.16, attaque: 0.02, declin: 0.1, sustain: 0.12, fin });
      osc("sawtooth", freq(midi), t, fin, g, -7);
      osc("sawtooth", freq(midi), t, fin, g, 7);
    },
    xylophone(midi, t, fin) {
      if (echantillon("xylophone", midi, t, fin)) return;
      const g = ctx.createGain(); g.connect(bus);
      env(g, t, { pic: 0.4, attaque: 0.003, declin: 0.3, sustain: 0.0001, fin: Math.min(fin, t + 0.35) });
      osc("sine", freq(midi) * 2, t, fin, g);
      const g2 = ctx.createGain(); g2.gain.value = 0.15; g2.connect(g);
      osc("sine", freq(midi) * 8, t, fin, g2);
    },
    guitare(midi, t, fin) {
      if (echantillon("guitare", midi, t, fin)) return;
      const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1800; f.connect(bus);
      const g = ctx.createGain(); g.connect(f);
      env(g, t, { pic: 0.3, attaque: 0.004, declin: 0.5, sustain: 0.02, fin });
      osc("sawtooth", freq(midi), t, fin, g);
    },
    basse(midi, t, fin) {
      const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 700; f.connect(bus);
      const g = ctx.createGain(); g.connect(f);
      env(g, t, { pic: 0.45, attaque: 0.01, declin: 0.2, sustain: 0.28, fin });
      osc("triangle", freq(midi - 12), t, fin, g);
      osc("square", freq(midi - 24), t, fin, g);
    },
  };

  const BATTERIE = {
    boum(t) {
      if (coup("boum", t)) return;
      const g = ctx.createGain(); g.connect(bus);
      g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
      const o = osc("sine", 150, t, t + 0.4, g);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    },
    tchak(t) {
      if (coup("tchak", t)) return;
      const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1800; f.Q.value = 0.8; f.connect(bus);
      const g = ctx.createGain(); g.connect(f);
      g.gain.setValueAtTime(0.7, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      source(t, 0.22).connect(g);
      const g2 = ctx.createGain(); g2.connect(bus);
      g2.gain.setValueAtTime(0.25, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
      osc("triangle", 190, t, t + 0.1, g2);
    },
    tss(t) {
      if (coup("tss", t)) return;
      const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 7000; f.connect(bus);
      const g = ctx.createGain(); g.connect(f);
      g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      source(t, 0.08).connect(g);
    },
    clap(t) {
      if (coup("clap", t)) return;
      const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1200; f.Q.value = 1.2; f.connect(bus);
      const g = ctx.createGain(); g.connect(f);
      g.gain.setValueAtTime(0.0001, t);
      for (const dt of [0, 0.012, 0.024]) { g.gain.setValueAtTime(0.6, t + dt); g.gain.exponentialRampToValueAtTime(0.05, t + dt + 0.01); }
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      source(t, 0.2).connect(g);
    },
  };

  BATTERIE.triangle = (t) => {
    if (coup("triangle", t)) return;
    const g = ctx.createGain(); g.connect(bus);
    g.gain.setValueAtTime(0.4, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
    osc("sine", 3520, t, t + 1.2, g); osc("sine", 5280, t, t + 1.2, g);
  };
  BATTERIE.cloche = (t) => {
    if (coup("cloche", t)) return;
    const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 800; f.Q.value = 1.5; f.connect(bus);
    const g = ctx.createGain(); g.connect(f);
    g.gain.setValueAtTime(0.6, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    osc("square", 540, t, t + 0.35, g); osc("square", 800, t, t + 0.35, g);
  };

  return {
    /** Prépare le son (contexte audio et décodage des échantillons) avant le premier clic sur Exécuter. */
    preparer() { if (ensure()) charger(); },
    /** Échantillons chargés et décodés (pour vérifier le chargement). */
    echantillons: () => Object.keys(tampons).sort(),
    /** Joue une partition ; renvoie l'heure de départ (secondes, horloge audio) ou null sans son. */
    play(partition, beat) {
      if (!ensure()) return null;
      charger();
      this.stop();
      bus = ctx.createGain(); bus.gain.value = 0.7; bus.connect(master);
      const t0 = ctx.currentTime + 0.08;
      for (const piste of partition.pistes) for (const e of piste.events) {
        const t = t0 + e.t * beat;
        // volume propre à l'événement (bloc « volume ») : un gain intermédiaire entre l'instrument et la sortie
        const sortie = bus;
        if (e.vol && e.vol !== 1) { bus = ctx.createGain(); bus.gain.value = e.vol; bus.connect(sortie); }
        if (e.kind === "son" && e.instrument === "effets") effet(e.son, t, t + e.dur * beat, e.demi);
        else if (e.kind === "son") BATTERIE[e.son]?.(t);
        else INSTRUMENTS[e.instrument]?.(e.midi, t, t + e.dur * beat * 0.92);
        bus = sortie;
      }
      return t0;
    },
    stop() {
      if (!bus) return;
      const b = bus; bus = null;
      try { b.gain.setTargetAtTime(0, ctx.currentTime, 0.02); setTimeout(() => b.disconnect(), 200); } catch { /* déjà arrêté */ }
    },
    /** Heure actuelle de l'horloge audio, ou null si le son n'a jamais démarré. */
    now: () => ctx?.currentTime ?? null,
  };
}

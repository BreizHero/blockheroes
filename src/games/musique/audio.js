// Synthétiseur du studio musique : tous les sons sont fabriqués par le navigateur (Web Audio),
// aucun fichier son. Ça marche donc hors ligne et sans droits d'auteur sur des échantillons.

const freq = (midi) => 440 * 2 ** ((midi - 69) / 12);

export function createSynth() {
  let ctx = null;
  let master = null;
  let bus = null;
  let bruit = null;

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
      const g = ctx.createGain(); g.connect(bus);
      env(g, t, { pic: 0.4, attaque: 0.003, declin: 0.3, sustain: 0.0001, fin: Math.min(fin, t + 0.35) });
      osc("sine", freq(midi) * 2, t, fin, g);
      const g2 = ctx.createGain(); g2.gain.value = 0.15; g2.connect(g);
      osc("sine", freq(midi) * 8, t, fin, g2);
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
      const g = ctx.createGain(); g.connect(bus);
      g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
      const o = osc("sine", 150, t, t + 0.4, g);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    },
    tchak(t) {
      const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1800; f.Q.value = 0.8; f.connect(bus);
      const g = ctx.createGain(); g.connect(f);
      g.gain.setValueAtTime(0.7, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      source(t, 0.22).connect(g);
      const g2 = ctx.createGain(); g2.connect(bus);
      g2.gain.setValueAtTime(0.25, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
      osc("triangle", 190, t, t + 0.1, g2);
    },
    tss(t) {
      const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 7000; f.connect(bus);
      const g = ctx.createGain(); g.connect(f);
      g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      source(t, 0.08).connect(g);
    },
    clap(t) {
      const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1200; f.Q.value = 1.2; f.connect(bus);
      const g = ctx.createGain(); g.connect(f);
      g.gain.setValueAtTime(0.0001, t);
      for (const dt of [0, 0.012, 0.024]) { g.gain.setValueAtTime(0.6, t + dt); g.gain.exponentialRampToValueAtTime(0.05, t + dt + 0.01); }
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      source(t, 0.2).connect(g);
    },
  };

  return {
    /** Joue une partition ; renvoie l'heure de départ (secondes, horloge audio) ou null sans son. */
    play(partition, beat) {
      if (!ensure()) return null;
      this.stop();
      bus = ctx.createGain(); bus.gain.value = 0.7; bus.connect(master);
      const t0 = ctx.currentTime + 0.08;
      for (const piste of partition.pistes) for (const e of piste.events) {
        const t = t0 + e.t * beat;
        if (e.kind === "son") BATTERIE[e.son]?.(t);
        else INSTRUMENTS[e.instrument]?.(e.midi, t, t + e.dur * beat * 0.92);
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

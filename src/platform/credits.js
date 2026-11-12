// Contenus créés par d'autres personnes et utilisés dans BlockHeroes : ils sont listés ici, avec leur auteur
// et leur licence, et affichés par la page « Crédits » (#credits, voir credits-page.js).
// Règle : tout nouvel élément tiers (son, image, police, bibliothèque) s'ajoute ici ; tests/credits.test.js
// vérifie que chaque échantillon sonore du studio musique y figure avec sa source.
// `usage` désigne un texte de la partie « ui.credits.usages » des fichiers de langue.

/* Échantillons du studio musique : fichier du dépôt -> fichier d'origine (extrait, normalisé, converti en MP3). */
const VCSL = "Chordophones/Zithers/Upright Piano, Yamaha/Sustains/Upright1_Sus_";
const XYLO = "Idiophones/Struck Idiophones/Xylophone/Medium Mallets/Xylo_Medium_";
const ECHANTILLONS_VCSL = {
  "piano-C4.mp3": `${VCSL}C4_vl2_rr1.wav`,
  "piano-G4.mp3": `${VCSL}G4_vl2_rr1.wav`,
  "piano-C5.mp3": `${VCSL}C5_vl2_rr1.wav`,
  "xylo-C4.mp3": `${XYLO}C4_ff_01_far.wav`,
  "xylo-G4.mp3": `${XYLO}G4_ff_01_far.wav`,
  "xylo-C5.mp3": `${XYLO}C5_ff_01_far.wav`,
  "boum.mp3": "Membranophones/Struck Membranophones/Bass Drum 1/BDrumNew_hit_v5_rr1_Sum.wav",
  "tchak.mp3": "Membranophones/Struck Membranophones/Snare Drum, Modern 1/Snare2_HitSN_v5_rr1_Mid.wav",
  "tss.mp3": "Idiophones/Struck Idiophones/Hi-Hat Cymbal/HiHat_HitC_v3_rr1_Mid.wav",
  "clap.mp3": "Idiophones/Struck Idiophones/Claps/Clap_rr1.wav",
  "triangle.mp3": "Idiophones/Struck Idiophones/Triangles/Triangle1_Hit_v1_rr1_Mid.wav",
  "cloche.mp3": "Idiophones/Struck Idiophones/Cowbells/Cowbell1_Hit_v3_rr1_Mid.wav",
};
const ECHANTILLONS_GUITARE = {
  "guitare-C4.mp3": "notes/c4_mf_rr1.wav",
  "guitare-Fs4.mp3": "notes/gb4_mf_rr1.wav",
  "guitare-C5.mp3": "notes/c5_mf_rr1.wav",
};
/** Tous les échantillons : fichier du dépôt -> fichier d'origine (tests/credits.test.js vérifie qu'aucun n'est oublié). */
export const ECHANTILLONS = { ...ECHANTILLONS_VCSL, ...ECHANTILLONS_GUITARE };

export const CREDITS = [
  { id: "blockly", nom: "Blockly", version: "10.4.3", auteur: "Google", licence: "Apache License 2.0", url: "https://developers.google.com/blockly", usage: "editeur" },
  { id: "inter", nom: "Inter", version: "5.1.0 (Fontsource)", auteur: "Rasmus Andersson", licence: "SIL Open Font License 1.1", url: "https://rsms.me/inter/", usage: "police" },
  { id: "jetbrains-mono", nom: "JetBrains Mono", version: "5.1.1 (Fontsource)", auteur: "JetBrains", licence: "SIL Open Font License 1.1", url: "https://www.jetbrains.com/lp/mono/", usage: "police" },
  {
    id: "vcsl", nom: "Versilian Community Sample Library (VCSL)", auteur: "Versilian Studios LLC", licence: "CC0 1.0 (domaine public)",
    url: "https://github.com/sgossner/VCSL", usage: "sons", fichiers: ECHANTILLONS_VCSL,
  },
  {
    id: "emilyguitar", nom: "Emilyguitar (Karoryfer Samples)", auteur: "D. Smolken, Karoryfer Samples", licence: "CC0 1.0 (domaine public)",
    url: "https://github.com/sfzinstruments/karoryfer.emilyguitar", usage: "guitare", fichiers: ECHANTILLONS_GUITARE,
  },
  { id: "techeroes", nom: "TecHeroes", auteur: "techeroes gGmbH", licence: "©", url: "https://techeroes.de", usage: "personnages" },
];

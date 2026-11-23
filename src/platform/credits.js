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
const ECHANTILLONS_BRUITAGES = {
  "effet-chat.mp3": "Meow of a Siamese cat - freemaster2.wav — freemaster2 — CC0 — https://commons.wikimedia.org/wiki/File:Meow_of_a_Siamese_cat_-_freemaster2.wav",
  "effet-chien.mp3": "Woof 2 (Gravity Sound).wav — Gravity Sound — CC BY 4.0 — https://commons.wikimedia.org/wiki/File:Woof_2_(Gravity_Sound).wav",
  "effet-coq.mp3": "Small rooster crowing.ogg — alys — Public domain — https://commons.wikimedia.org/wiki/File:Small_rooster_crowing.ogg",
  "effet-mouton.mp3": "Sheep bleat.ogg — Eviatar Bach — CC0 — https://commons.wikimedia.org/wiki/File:Sheep_bleat.ogg",
  "effet-cheval.mp3": "Wiehern.ogg — Hü. — Public domain — https://commons.wikimedia.org/wiki/File:Wiehern.ogg",
  "effet-cochon.mp3": "Pig grunt - Erdie.ogg — erdie — CC BY 3.0 — https://commons.wikimedia.org/wiki/File:Pig_grunt_-_Erdie.ogg",
  "effet-oiseau.mp3": "Bird chirp 2 (Gravity Sound).mp3 — Gravity Sound — CC BY 4.0 — https://commons.wikimedia.org/wiki/File:Bird_chirp_2_(Gravity_Sound).mp3",
  "effet-grenouille.mp3": "Night Chorus of Frogs and Toads in Niger Delta.ogg — ElemePodcast — CC BY 4.0 — https://commons.wikimedia.org/wiki/File:Night_Chorus_of_Frogs_and_Toads_in_Niger_Delta.ogg",
  "effet-loup.mp3": "Wolf howls.ogg — unknown author — Public domain — https://commons.wikimedia.org/wiki/File:Wolf_howls.ogg",
  "effet-pluie.mp3": "Rain (1).ogg — ezwa — Public domain — https://commons.wikimedia.org/wiki/File:Rain_(1).ogg",
  "effet-vent.mp3": "Wind rustling (Gravity Sound).mp3 — Gravity Sound — CC BY 4.0 — https://commons.wikimedia.org/wiki/File:Wind_rustling_(Gravity_Sound).mp3",
  "effet-vagues.mp3": "Ambient Noise.ogg — L. Ginzkey — CC BY 2.5 — https://commons.wikimedia.org/wiki/File:Ambient_Noise.ogg",
  "effet-orage.mp3": "Rain and thunder (1).ogg — ezwa — Public domain — https://commons.wikimedia.org/wiki/File:Rain_and_thunder_(1).ogg",
  "effet-feu.mp3": "WWS Fireoftheforge.ogg — Work With Sounds / La Fonderie — CC BY 4.0 — https://commons.wikimedia.org/wiki/File:WWS_Fireoftheforge.ogg",
  "effet-ruisseau.mp3": "Hemlock stream.ogg — Dirtslayer — Public domain — https://commons.wikimedia.org/wiki/File:Hemlock_stream.ogg",
  "effet-pet.mp3": "Wet fart tummy rumbles.ogg — natalie — Public domain — https://commons.wikimedia.org/wiki/File:Wet_fart_tummy_rumbles.ogg",
};
/** Tous les échantillons : fichier du dépôt -> fichier d'origine (tests/credits.test.js vérifie qu'aucun n'est oublié). */
export const ECHANTILLONS = { ...ECHANTILLONS_VCSL, ...ECHANTILLONS_GUITARE, ...ECHANTILLONS_BRUITAGES };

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
  {
    // bruitages du studio libre : un auteur et une licence par fichier, indiqués sur chaque ligne (titre — auteur — licence — page)
    id: "bruitages", nom: "Animal and nature sounds", auteur: "Wikimedia Commons contributors", licence: "CC0, Public domain, CC BY 2.5 / 3.0 / 4.0",
    url: "https://commons.wikimedia.org", usage: "bruitages", fichiers: ECHANTILLONS_BRUITAGES,
  },
  { id: "voix-fr", nom: "Voix française (Piper, siwis-medium)", auteur: "Base SIWIS, université d’Édimbourg", licence: "CC BY 4.0", url: "https://datashare.is.ed.ac.uk/handle/10283/2353", usage: "voix" },
  { id: "voix-de", nom: "Voix allemande (Piper, thorsten-medium)", auteur: "Thorsten Müller (Thorsten-Voice)", licence: "CC0 1.0 (domaine public)", url: "https://github.com/thorstenMueller/Thorsten-Voice", usage: "voix" },
  { id: "voix-en", nom: "Voix anglaise (Piper, ljspeech-medium)", auteur: "Keith Ito (LJ Speech)", licence: "Domaine public", url: "https://keithito.com/LJ-Speech-Dataset/", usage: "voix" },
  { id: "techeroes", nom: "TecHeroes", auteur: "techeroes gGmbH", licence: "©", url: "https://techeroes.de", usage: "personnages" },
];

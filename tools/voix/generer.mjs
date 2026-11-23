// Génère les fichiers audio (Gemini TTS) : node tools/voix/generer.mjs <langue> [voix]
// Clé d'API : ~/.gemini-key-<langue> (un compte par voix), sinon ~/.gemini-key. Jamais dans le dépôt.
// Reprend là où il s'est arrêté (les fichiers existants sont gardés) ; 1 requête toutes les 21 s (palier gratuit : 3 par minute).
import { readFileSync, existsSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { spawnSync } from "node:child_process";
import { phrases } from "./phrases.mjs";

const MODELE = "gemini-3.8-flash-tts";
const [code, voix = "Leda"] = process.argv.slice(2);
if (!code) { console.error("usage : node tools/voix/generer.mjs <langue> [voix]"); process.exit(1); }
const cle = ["-" + code, ""].map((s) => `${homedir()}/.gemini-key${s}`).find(existsSync);
if (!cle) { console.error("clé introuvable"); process.exit(1); }
const KEY = readFileSync(cle, "utf8").trim();
// Aucune consigne de style : la voix la lirait à haute voix au début du fichier. On envoie seulement la phrase.
const STYLE = "";

// La prononciation d'un mot mal lu s'écrit seulement dans le texte envoyé (le nom du fichier vient du texte d'origine).
const PRONONCIATION = {}; // { code: [[/mot/g, "prononciation"]] } si une voix lit mal un mot
const corriger = (t) => (PRONONCIATION[code] ?? []).reduce((s, [re, par]) => s.replace(re, par), t);

const dossier = new URL(`../../src/voix/${code}/`, import.meta.url).pathname;
mkdirSync(dossier, { recursive: true });
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

async function synthese(texte) {
  const corps = { contents: [{ parts: [{ text: STYLE + corriger(texte) }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voix } } } } };
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODELE}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": KEY }, body: JSON.stringify(corps) });
  if (!r.ok) return { erreur: r.status };
  const j = await r.json();
  const d = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData?.data;
  if (!d) return { erreur: "vide" };
  let pcm = Buffer.from(d, "base64");
  if (pcm.subarray(0, 4).toString() === "RIFF") pcm = pcm.subarray(44); // réponse en WAV : on retire l'en-tête (sinon un clic au début)
  return { pcm };
}

const liste = (await phrases(code)).filter((p) => !existsSync(dossier + p.fichier));
console.log(`${code} (${voix}) : ${liste.length} phrases à générer`);
for (const [i, p] of liste.entries()) {
  for (let essai = 0; essai < 6; essai++) {
    const r = await synthese(p.texte);
    if (r.pcm) {
      const tmp = dossier + p.fichier + ".pcm";
      // la voix finit par une brève rafale de bruit (dernières ~0,1 s) : on coupe 0,3 s et on adoucit la fin
      const pcm = r.pcm.subarray(0, Math.max(0, r.pcm.length - 14400)); // 24 kHz, 16 bits : 48 000 octets par seconde
      writeFileSync(tmp, pcm);
      const fin = Math.max(0, pcm.length / 48000 - 0.08);
      const f = spawnSync("ffmpeg", ["-loglevel", "quiet", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", tmp, "-af", `afade=t=out:st=${fin.toFixed(3)}:d=0.08`, "-b:a", "32k", dossier + p.fichier]);
      rmSync(tmp);
      if (f.status === 0) console.log(`${i + 1}/${liste.length} ok ${p.fichier}`);
      break;
    }
    console.log(`erreur ${r.erreur}, nouvel essai dans 60 s`);
    await attendre(60000);
  }
  await attendre(21000);
}
console.log("terminé");

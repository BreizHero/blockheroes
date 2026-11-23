// Nom du fichier audio d'une phrase : empreinte du texte (FNV-1a), identique dans le navigateur, le générateur et les tests.
export function empreinte(texte) {
  let h = 0x811c9dc5;
  for (const c of String(texte).normalize("NFC")) {
    h ^= c.codePointAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

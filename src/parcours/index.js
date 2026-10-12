// Parcours proposés sur l'accueil, dans l'ordre des noms de fichiers.
// Un parcours : { titre, description, etapes: [{ jeu, niveau, notion }] } — voir README, section Parcours.
const files = import.meta.glob("./*.json", { eager: true, import: "default" });
export const PARCOURS = Object.keys(files).sort()
  .map((p) => ({ id: p.slice(2, -5).replace(/^\d+-/, ""), ...files[p] }));

// Les jeux sont découverts automatiquement : tout dossier src/games/<id>/index.js (sauf ceux commençant par _).
// L'ordre d'affichage sur l'accueil suit le champ « ordre » exporté par chaque jeu (puis l'id en cas d'égalité).
const modules = import.meta.glob(["./*/index.js", "!./_*/index.js"], { eager: true, import: "default" });

export const GAMES = Object.values(modules)
  .sort((a, b) => (a.ordre ?? 1000) - (b.ordre ?? 1000) || a.id.localeCompare(b.id));

// Liens vers des activités extérieures, affichés après les jeux sur l'accueil (s'ouvrent dans un nouvel onglet,
// demandent internet). Music Lab appartient à Code.org : on ne fait qu'y renvoyer.
// Ses textes sont dans src/langues/<code>.js (partie « liens »).
export const LIENS = [
  {
    id: "music-lab",
    url: "https://code.org/music",
  },
];

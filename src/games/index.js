// Liste des jeux de la plateforme, dans l'ordre d'affichage sur l'accueil.
// Pour ajouter un jeu : créer son dossier dans src/games/ (voir README), puis l'ajouter ici.
import crabe from "./crabe/index.js";
import dragon from "./dragon/index.js";
import football from "./football/index.js";
import musique from "./musique/index.js";

export const GAMES = [crabe, dragon, football, musique];

// Liens vers des activités extérieures, affichés après les jeux sur l'accueil (s'ouvrent dans un nouvel onglet,
// demandent internet). Music Lab appartient à Code.org : on ne fait qu'y renvoyer.
// Ses textes sont dans src/langues/<code>.js (partie « liens »).
export const LIENS = [
  {
    id: "music-lab",
    url: "https://code.org/music",
  },
];

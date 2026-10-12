// Textes communs de l'interface : ils sont dans src/langues/<code>.js, partie « ui ».
// Les textes propres à un jeu (héros, échecs…) sont dans la partie « jeux » du même fichier.
import { paquet, LANGUE_PAR_DEFAUT } from "../i18n.js";
import { PAQUETS } from "../../langues/index.js";

/** Textes de l'interface dans la langue courante (avec repli sur l'anglais). */
export const messages = () => ({ ...PAQUETS[LANGUE_PAR_DEFAUT].ui, ...paquet()?.ui });

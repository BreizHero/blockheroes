// Page autonome BlockHeroes : l'accueil (#), un jeu par adresse (#crabe, #dragon…),
// un parcours (#parcours/premiers-pas) et ses étapes (#parcours/premiers-pas/3).
// La langue se choisit avec les boutons en haut de page, ou par l'adresse : index.html?lang=en#dragon
import "./platform/styles/page.css";
import { GAMES, LIENS } from "./games/index.js";
import { PARCOURS } from "./parcours/index.js";
import { mountParcours, etapesDu } from "./platform/parcours.js";
import { mountHome } from "./platform/home.js";
import { mountGame } from "./platform/mount-game.js";
import { mountCreer } from "./platform/creer.js";
import { mountCredits } from "./platform/credits-page.js";
import { decoder, niveauPartage } from "./platform/partage.js";
import { LANGUES, getLang, setLang, appliquerALaPage, texteParcours, textesDu } from "./platform/i18n.js";
import { messages } from "./platform/ui/messages.js";
import { audio } from "./platform/audio.js";
import { joueurs } from "./platform/storage.js";
import { MODES, mode, reglerMode, appliquerAuCorps } from "./platform/mode.js";

const root = document.getElementById("app");
const choixLangue = document.getElementById("langue");
const credit = document.getElementById("credit");
let current = null;

function route({ garderNiveau = false } = {}) {
  appliquerAuCorps();
  const niveau = garderNiveau ? current?.levelIndex : undefined;
  current?.destroy();
  const [id, pid, etape] = location.hash.slice(1).split("/");
  const accueil = () => { location.hash = ""; };
  const game = GAMES.find((g) => g.id === id);
  const parcours = id === "parcours" && PARCOURS.find((p) => p.id === pid);
  if (parcours && etape !== undefined) {
    // une étape : le jeu de l'étape, au bon niveau, avec l'en-tête du parcours
    const etapes = etapesDu(parcours, GAMES);
    const i = Math.min(Math.max(0, Number(etape) || 0), etapes.length - 1);
    const e = etapes[i];
    const M = messages();
    current = (e.game.mount ?? mountGame)(root, e.game, {
      startLevel: e.index,
      parcours: {
        label: M.parcoursLabel(texteParcours(parcours, "titre"), i + 1, etapes.length),
        retour: () => { location.hash = `parcours/${pid}`; },
        suivant: i + 1 < etapes.length ? () => { location.hash = `parcours/${pid}/${i + 1}`; } : null,
      },
    });
    document.title = `${texteParcours(parcours, "titre")} · BlockHeroes`;
  } else if (id === "credits") {
    // contenus tiers utilisés, avec auteur et licence (platform/credits.js)
    current = mountCredits(root, { onHome: accueil });
    document.title = `${messages().credits.titre} · BlockHeroes`;
  } else if (id === "creer") {
    // « Crée ton niveau » : un labyrinthe dessiné par l'élève (voir platform/creer.js)
    current = mountCreer(root, GAMES.find((g) => g.id === "labyrinthe"), { onHome: accueil });
    document.title = `${messages().creer.titre} · BlockHeroes`;
  } else if (id === "partage") {
    // le labyrinthe d'un ami, d'après le code dans l'adresse (#partage/<code>)
    const labyrinthe = GAMES.find((g) => g.id === "labyrinthe");
    const partage = decoder(pid);
    if (partage) {
      current = mountGame(root, { ...labyrinthe, levels: [niveauPartage(labyrinthe, partage, pid)] }, { onHome: accueil, storageKey: "blockheroes-partage" });
    } else {
      const M = messages();
      root.innerHTML = `<section class="bh-home"><header class="bh-home-head"><p class="bh-eyebrow"><a class="bh-back" href="#"></a></p><h1></h1></header></section>`;
      root.querySelector("a").textContent = M.back;
      root.querySelector("h1").textContent = M.creer.invalide;
      current = { destroy() { root.innerHTML = ""; } };
    }
    document.title = "BlockHeroes";
  } else if (parcours) {
    current = mountParcours(root, parcours, GAMES, { linkTo: (n) => `#parcours/${pid}/${n}`, onHome: accueil });
    document.title = `${texteParcours(parcours, "titre")} · BlockHeroes`;
  } else {
    current = game
      ? (game.mount ?? mountGame)(root, game, { startLevel: niveau, onHome: accueil })
      : mountHome(root, GAMES, undefined, { liens: LIENS, parcours: PARCOURS, creer: "#creer" });
    document.title = game ? `${textesDu(game).titre} · BlockHeroes` : "BlockHeroes";
  }
  // page de jeu : toute l'interface tient dans la fenêtre, sans défilement (voir page.css)
  document.body.classList.toggle("jeu", !!root.querySelector(".bh-mission") || id === "creer");
  // Accessible depuis la console du navigateur (ex. blockheroes.loadLevel(3)) pour tester ou démontrer.
  window.blockheroes = current;
  window.scrollTo(0, 0);
}

/** Choix du joueur : plusieurs élèves partagent l'ordinateur, chacun garde sa progression (voir storage.js). */
function afficherJoueurs(M) {
  const P = M.profils;
  const choix = document.createElement("select");
  choix.className = "joueur";
  choix.setAttribute("aria-label", P.joueur);
  choix.title = P.joueur;
  const option = (valeur, texte, choisie) => { const o = document.createElement("option"); o.value = valeur; o.textContent = texte; o.selected = choisie; choix.append(o); };
  const actif = joueurs.actif();
  option("", P.invite, actif === "");
  for (const j of joueurs.liste()) option(j.id, j.nom, j.id === actif);
  option("+", P.nouveau, false);
  choix.addEventListener("change", () => {
    if (choix.value === "+") {
      const id = joueurs.creer(prompt(P.prenom) ?? "");
      if (id) joueurs.choisir(id);
    } else {
      joueurs.choisir(choix.value);
    }
    afficherLangues();
    route();
  });
  const effacer = document.createElement("button");
  effacer.type = "button"; effacer.className = "icone";
  effacer.title = effacer.ariaLabel = P.effacer;
  effacer.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  effacer.addEventListener("click", () => {
    const id = joueurs.actif();
    if (!confirm(id ? P.confirmeSupprimer(joueurs.nomDe(id)) : P.confirmeInvite())) return;
    if (id) joueurs.supprimer(id); else joueurs.effacer("");
    afficherLangues();
    route();
  });
  choixLangue.append(choix, effacer);
}

/** Mode d'affichage : images seules, images et mots, ou mots (voir platform/mode.js). Change le mode et remonte le jeu en cours. */
function afficherMode(M) {
  const ICONES = {
    images: '<rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="10.5" r="1.8" fill="currentColor"/><path d="M4 17l5-4.5 3.5 3L16 11l4 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    mixte: '<rect x="2" y="4" width="11" height="10" rx="2.4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="8" r="1.3" fill="currentColor"/><path d="M3.5 12.2l3-2.6 2 1.6 2.2-2.4 2 3.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><text x="12" y="21" font-size="10" font-weight="800" fill="currentColor" font-family="Inter, sans-serif">Aa</text>',
    mots: '<text x="3" y="17" font-size="14" font-weight="800" fill="currentColor" font-family="Inter, sans-serif">Aa</text>',
  };
  const groupe = document.createElement("span");
  groupe.className = "mode"; groupe.setAttribute("role", "group"); groupe.setAttribute("aria-label", M.mode.titre);
  for (const m of MODES) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "icone";
    b.title = M.mode[m]; b.setAttribute("aria-label", M.mode[m]); b.setAttribute("aria-pressed", String(mode() === m));
    b.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${ICONES[m]}</svg>`;
    b.addEventListener("click", () => { if (mode() === m) return; reglerMode(m); afficherLangues(); route({ garderNiveau: true }); });
    groupe.append(b);
  }
  choixLangue.append(groupe);
}

function afficherLangues() {
  const M = messages();
  appliquerALaPage();
  choixLangue.setAttribute("aria-label", M.language);
  choixLangue.textContent = "";
  const retour = document.createElement("button");
  retour.type = "button"; retour.className = "retour"; retour.textContent = M.back;
  retour.hidden = !location.hash.slice(1);
  retour.addEventListener("click", () => { location.hash = ""; });
  choixLangue.append(retour);
  // version de test (branche dev, voir .gitlab-ci.yml) : badge pour ne pas la confondre avec le site principal
  if (import.meta.env.VITE_VERSION_TEST) {
    const badge = document.createElement("span");
    badge.className = "test"; badge.textContent = `${M.versionTest} · dev · ${import.meta.env.VITE_COMMIT || "?"}`; // numéro du commit construit (voir .gitlab-ci.yml)
    choixLangue.append(badge);
  }
  // bouton muet : le son (retour des pas, blocs de son) est coupé ou remis pour tous les jeux
  const son = document.createElement("button");
  son.type = "button"; son.className = "son";
  const majSon = () => {
    son.setAttribute("aria-pressed", String(!audio.muet));
    son.setAttribute("aria-label", audio.muet ? M.son.coupe : M.son.actif);
    son.title = audio.muet ? M.son.coupe : M.son.actif;
    son.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${audio.muet ? '<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' : '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}</svg>`;
  };
  son.addEventListener("click", () => { audio.regler(!audio.muet); majSon(); });
  majSon();
  choixLangue.append(son);
  afficherMode(M);
  afficherJoueurs(M);
  const choix = document.createElement("select");
  choix.setAttribute("aria-label", M.language);
  for (const [code, nom] of Object.entries(LANGUES)) {
    const o = document.createElement("option");
    o.value = code; o.lang = code;
    o.textContent = nom; // chaque langue écrite dans sa propre langue
    o.selected = code === getLang();
    choix.append(o);
  }
  choix.addEventListener("change", () => {
    const code = choix.value;
    if (code === getLang()) return;
    setLang(code);
    // si la langue est dans l'adresse (?lang=fr), la mettre à jour pour qu'un rechargement la garde
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) { url.searchParams.set("lang", code); history.replaceState(null, "", url); }
    afficherLangues();
    route({ garderNiveau: true }); // le jeu est remonté dans la nouvelle langue, au même niveau, avec le même programme
  });
  choixLangue.append(choix);
  credit.textContent = ""; // afficherLangues est rappelée à chaque changement de langue, de joueur ou de mode
  const lienCredits = document.createElement("a");
  lienCredits.href = "#credits"; lienCredits.textContent = M.credits.lien;
  credit.append(lienCredits);
}

window.addEventListener("hashchange", () => { const r = choixLangue.querySelector(".retour"); if (r) r.hidden = !location.hash.slice(1); route(); });
afficherLangues();
route();

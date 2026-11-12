// Page « Crédits » (#credits) : la liste des contenus tiers de credits.js, avec auteur, licence et lien.
import "./styles/game.css";
import { messages } from "./ui/messages.js";
import { CREDITS } from "./credits.js";

export function mountCredits(root, { onHome } = {}) {
  const M = messages();
  const C = M.credits;
  root.innerHTML = `
    <section class="bh-home bh-credits">
      <header class="bh-home-head">
        <p class="bh-eyebrow"><a class="bh-back" data-ref="retour" href="#"></a></p>
        <h1 data-ref="titre"></h1>
        <p data-ref="intro"></p>
      </header>
      <ul class="bh-credits-liste" data-ref="liste"></ul>
    </section>`;
  const $ = Object.fromEntries([...root.querySelectorAll("[data-ref]")].map((e) => [e.dataset.ref, e]));
  $.retour.textContent = M.back;
  $.retour.addEventListener("click", (e) => { e.preventDefault(); onHome?.(); });
  $.titre.textContent = C.titre;
  $.intro.textContent = C.intro;
  for (const c of CREDITS) {
    const li = document.createElement("li");
    li.className = "bh-credit-carte";
    const h = document.createElement("h2");
    h.textContent = c.version ? `${c.nom} ${c.version}` : c.nom;
    const qui = document.createElement("p");
    qui.className = "bh-credit-qui";
    qui.textContent = `${C.par} ${c.auteur} · ${C.licence} : ${c.licence}`;
    const usage = document.createElement("p");
    usage.textContent = C.usages[c.usage];
    const lien = document.createElement("a");
    lien.href = c.url; lien.target = "_blank"; lien.rel = "noopener noreferrer"; lien.textContent = c.url.replace(/^https?:\/\//, "");
    li.append(h, qui, usage, lien);
    if (c.fichiers) {
      const d = document.createElement("details");
      const r = document.createElement("summary"); r.textContent = `${C.fichiers} (${Object.keys(c.fichiers).length})`;
      const ul = document.createElement("ul");
      for (const [local, source] of Object.entries(c.fichiers)) {
        const f = document.createElement("li");
        f.textContent = `${local} ← ${source}`;
        ul.append(f);
      }
      d.append(r, ul);
      li.append(d);
    }
    $.liste.append(li);
  }
  return { destroy() { root.innerHTML = ""; } };
}

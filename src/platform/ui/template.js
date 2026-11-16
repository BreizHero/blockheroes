// Structure HTML commune à tous les jeux. Les éléments sont retrouvés par data-ref (pas d'id global),
// ce qui permet d'intégrer un jeu dans n'importe quelle page, même plusieurs fois.

const ICON_RESET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// même drapeau vert que le bloc « quand le drapeau est cliqué » (blocks.js), cerné de vert foncé pour rester lisible sur le bouton
const ICON_FLAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3v18" stroke="#0b3d12" stroke-width="2.8" stroke-linecap="round"/><path d="M6 4c4-2 7 2 13 0v9c-6 2-9-2-13 0z" fill="#4cbf56" stroke="#0b3d12" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const ICON_VOIX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>';

export const gameTemplate = (M) => `
<article class="bh-mission">
  <header class="bh-head">
    <div class="bh-head-text">
      <p class="bh-eyebrow"><a class="bh-back" data-ref="back" href="#" hidden>${M.back}</a><span data-ref="eyebrow"></span></p>
      <h1 data-ref="headline"></h1>
      <p data-ref="intro"></p>
    </div>
    <div class="bh-level-box">
      <strong data-ref="levelNum"></strong>
      <nav class="bh-levels" data-ref="levels" aria-label="${M.levels}"></nav>
    </div>
  </header>

  <div class="bh-topbar">
    <h2 data-ref="levelTitle"></h2>
    <p data-ref="levelText"></p>
    <button type="button" class="bh-btn bh-lire" data-ref="lire" aria-label="${M.lire}" title="${M.lire}" hidden>${ICON_VOIX}<span>${M.lire}</span></button>
  </div>

  <div class="bh-layout">
    <section class="bh-stage" aria-label="${M.stage}">
      <div class="bh-grid-card">
        <canvas data-ref="stage" role="img"></canvas>
      </div>
      <p class="bh-feedback" data-ref="feedback" role="status"></p>
      <div class="bh-controls">
        <button class="bh-btn" data-ref="depart" hidden>${M.departBtn}</button>
        <button class="bh-btn" data-ref="ecouter" hidden>${M.ecouter}</button>
        <button class="bh-btn" data-ref="reset">${ICON_RESET}<span>${M.reset}</span></button>
        <button class="bh-btn go" data-ref="run">${ICON_FLAG}<span>${M.run}</span></button>
      </div>
    </section>

    <section class="bh-program" aria-label="${M.program}">
      <div class="bh-program-title">
        <h3>${M.program}</h3>
        <p class="bh-budget" data-ref="budget"></p>
      </div>
      <div class="bh-blockly" data-ref="blockly"></div>
      <details class="bh-code" data-ref="codeBox" hidden>
        <summary>${M.codeSummary}</summary>
        <p>${M.codeHelp}</p>
        <pre data-ref="code"></pre>
      </details>
      <details class="bh-code" data-ref="pyBox" hidden>
        <summary>${M.pythonSummary}</summary>
        <p>${M.pythonHelp}</p>
        <pre data-ref="py"></pre>
      </details>
    </section>
  </div>
</article>

<div class="bh-modal" data-ref="modal" hidden>
  <div class="bh-card" role="dialog" aria-modal="true" aria-label="${M.winDialog}">
    <div class="bh-stars" data-ref="stars"></div>
    <h2 data-ref="modalTitle"></h2>
    <p data-ref="modalText"></p>
    <pre data-ref="modalCode" hidden></pre>
    <div class="bh-controls">
      <button class="bh-btn" data-ref="stay">${M.stay}</button>
      <button class="bh-btn primary" data-ref="next">${M.next}</button>
    </div>
  </div>
</div>
`;

export function collectRefs(root) {
  const refs = {};
  root.querySelectorAll("[data-ref]").forEach((el) => { refs[el.dataset.ref] = el; });
  return refs;
}

export const STAR = (on) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="${on ? "#ffcb2e" : "#13233d"}" stroke="${on ? "#ffe28b" : "#2a4a66"}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

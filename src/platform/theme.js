// Habillage de Blockly : uniquement l'API officielle de thèmes, la bibliothèque n'est pas modifiée.
// Les couleurs reprennent les jetons de src/styles/game.css.

export function createTheme(Blockly) {
  return Blockly.Theme.defineTheme("crabe-neon", {
    base: Blockly.Themes.Classic,
    blockStyles: {
      event_blocks: { colourPrimary: "#ffcb2e", colourSecondary: "#ffe28b", colourTertiary: "#d9a400", hat: "cap" },
      motion_blocks: { colourPrimary: "#2dd4bf", colourSecondary: "#7af3f1", colourTertiary: "#119e8e" },
      looks_blocks: { colourPrimary: "#f472b6", colourSecondary: "#f9a8d4", colourTertiary: "#c2408a" },
      sound_blocks: { colourPrimary: "#a78bfa", colourSecondary: "#c4b5fd", colourTertiary: "#7c5cd6" },
      logic_blocks: { colourPrimary: "#38bdf8", colourSecondary: "#8ad8fb", colourTertiary: "#1e8fc4" },
      loop_blocks: { colourPrimary: "#ff9f43", colourSecondary: "#ffc285", colourTertiary: "#d9771c" },
      math_blocks: { colourPrimary: "#818cf8", colourSecondary: "#b4bbfb", colourTertiary: "#5a63d6" },
      list_blocks: { colourPrimary: "#34d399", colourSecondary: "#7de9c1", colourTertiary: "#1f9f73" },
      variable_blocks: { colourPrimary: "#fb7185", colourSecondary: "#fda4b0", colourTertiary: "#d44a60" },
      variable_dynamic_blocks: { colourPrimary: "#fb7185", colourSecondary: "#fda4b0", colourTertiary: "#d44a60" },
      procedure_blocks: { colourPrimary: "#c084fc", colourSecondary: "#dab4fd", colourTertiary: "#9b5ad6" },
      text_blocks: { colourPrimary: "#fbbf24", colourSecondary: "#fcd679", colourTertiary: "#d19a0c" },
      control_blocks: { colourPrimary: "#ff9f43", colourSecondary: "#ffc285", colourTertiary: "#d9771c" },
    },
    componentStyles: {
      workspaceBackgroundColour: "#040d1f",
      flyoutBackgroundColour: "#0a1a33",
      flyoutOpacity: 1,
      toolboxBackgroundColour: "#0a1a33",
      toolboxForegroundColour: "#effcff",
      scrollbarColour: "#1f4a63",
      scrollbarOpacity: 0.9,
      insertionMarkerColour: "#12f3ff",
      insertionMarkerOpacity: 0.4,
      cursorColour: "#12f3ff",
      selectedGlowColour: "#12f3ff",
    },
    fontStyle: { family: "Inter, system-ui, sans-serif", weight: "800", size: 12 },
  });
}

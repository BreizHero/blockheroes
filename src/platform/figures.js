// Images de personnages pour les dessins sur canvas (héros et méchants de TecHeroes), debout, fond transparent.

/** Charge une image (ou null hors navigateur). Prête quand ready(img) est vrai. */
export function loadImage(url) {
  if (!url || typeof Image === "undefined") return null;
  const img = new Image();
  img.src = url;
  return img;
}
export const ready = (img) => !!img && img.complete && img.naturalWidth > 0;

/** Dessine l'image par ses pieds (x, bas), de la hauteur donnée ; retournée si flip. Renvoie faux si pas encore chargée. */
export function drawFigure(ctx, img, x, bas, hauteur, flip = false) {
  if (!ready(img)) return false;
  const w = (img.naturalWidth / img.naturalHeight) * hauteur;
  ctx.save();
  ctx.translate(x, bas);
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(img, -w / 2, -hauteur, w, hauteur);
  ctx.restore();
  return true;
}

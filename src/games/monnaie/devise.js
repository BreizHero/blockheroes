// Monnaies de la boutique. Les montants des niveaux sont en centièmes (la plus petite pièce) : seul l'affichage change.
// Chaque monnaie se divise : 1 euro = 100 centimes, 1 roupie = 100 paise… et 1 bitcoin = 100 000 000 satoshis.
// Pour le bitcoin, les montants (petits) s'affichent donc en satoshis (sat). Choix gardé dans le navigateur.

export const DEVISES = ["EUR", "USD", "GBP", "INR", "RUB", "AED", "BTC"];
export const PAR_DEFAUT = "EUR";
const RATIO = { BTC: 100000000 }; // les autres : 100
const CLE = "blockheroes-devise";

let courante = PAR_DEFAUT;
try { const d = localStorage.getItem(CLE); if (DEVISES.includes(d)) courante = d; } catch { /* sans stockage : euro */ }

export const devise = () => courante;
export function choisirDevise(code) {
  if (!DEVISES.includes(code)) return;
  courante = code;
  try { localStorage.setItem(CLE, code); } catch { /* sans stockage */ }
}
export const ratio = (code = courante) => RATIO[code] ?? 100;

// chiffres latins partout (l'arabe affiche aussi les nombres de la carte en chiffres latins)
const locale = (lang) => `${lang}-u-nu-latn`;
const nombre = (n, lang, decimales = 0) => new Intl.NumberFormat(locale(lang), { minimumFractionDigits: decimales, maximumFractionDigits: decimales }).format(n);

/** Symbole de la monnaie (€, $, £, ₹, ₽, د.إ, ₿). */
export function symbole(code = courante, lang = "en") {
  if (code === "BTC") return "₿";
  const part = new Intl.NumberFormat(locale(lang), { style: "currency", currency: code, currencyDisplay: "narrowSymbol" }).formatToParts(1).find((p) => p.type === "currency");
  return part?.value ?? code;
}

/** Montant en centièmes écrit avec la monnaie : « 1,70 € », « $1.70 », « 170 sat ». */
export function montant(v, lang, sousCourt, code = courante) {
  if (code === "BTC") return `${nombre(v, lang)} ${sousCourt}`;
  return new Intl.NumberFormat(locale(lang), { style: "currency", currency: code, currencyDisplay: "narrowSymbol" }).format(v / ratio(code));
}

/** Étiquette d'une pièce ou d'un billet : en unités si c'est un nombre entier d'unités (« 2 € »), sinon en centièmes (« 50 c »). */
export function etiquette(v, lang, sousCourt, code = courante) {
  if (code !== "BTC" && v % ratio(code) === 0) {
    return new Intl.NumberFormat(locale(lang), { style: "currency", currency: code, currencyDisplay: "narrowSymbol", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v / ratio(code));
  }
  return `${nombre(v, lang)} ${sousCourt}`;
}

/** La subdivision : « 1 € = 100 c », « 1 ₿ = 100 000 000 sat ». */
export const subdivision = (lang, sousCourt, code = courante) => `1 ${symbole(code, lang)} = ${nombre(ratio(code), lang)} ${sousCourt}`;

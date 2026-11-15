const fil = (type, etat) => (etat ? { type, etat } : { type });
const ampoule = fil("ampoule"), led = fil("led"), resistance = fil("resistance"), buzzer = fil("buzzer");
const inter = (etat) => fil("interrupteur", etat);
const para = (body, otherwise) => ({ type: "parallele", body, else: otherwise });

// Le circuit : les composants posés sous la pile, en série ; « en parallèle » a deux branches (body et else).
export const SOLUTIONS = {
  "01-allume-l-ampoule": [ampoule],
  "02-l-interrupteur": [inter("ouvert"), ampoule],
  "03-proteger-la-led": [resistance, led],
  "04-deux-ampoules": [ampoule, ampoule],
  "05-en-parallele": [para([ampoule], [ampoule])],
  "06-chacun-son-interrupteur": [para([inter("ferme"), ampoule], [inter("ouvert"), buzzer])],
  "07-le-circuit-en-panne": [inter("ferme"), resistance, led],
};

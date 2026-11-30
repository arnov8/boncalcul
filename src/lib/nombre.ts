/**
 * Lit un nombre saisi à la française : « 3,5 », « 250 000 », « 1,75 ».
 * (parseFloat("3,5") vaut 3 : sur un téléphone français, le clavier décimal propose la virgule.)
 * Renvoie NaN pour une saisie vide ou invalide, comme parseFloat.
 */
export function parseNombre(v: string | number): number {
  if (typeof v === "number") return v;
  return parseFloat(v.replace(/[\s  ]/g, "").replace(",", "."));
}

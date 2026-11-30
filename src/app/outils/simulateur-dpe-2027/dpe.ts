/**
 * Recalcul indicatif de l'étiquette DPE (logements, France métropolitaine).
 * Sources lues le 29/11/2026 :
 * - Arrêté du 31 mars 2021 relatif au DPE des bâtiments à usage d'habitation en France métropolitaine
 *   (Légifrance JORFTEXT000043353335), annexe 3 (facteurs de conversion : 1,9 pour l'électricité depuis le
 *   01/01/2026, 1 pour les autres énergies) et annexe 5 (seuils des classes, petites surfaces, altitude),
 *   version issue de l'arrêté du 25 mars 2024 (en vigueur le 01/07/2024).
 * - Arrêté du 19 août 2026 (JORFTEXT000054747079) : électricité 1,9 → 1,7 au 01/01/2027.
 * - Arrêté du 11 juin 2026 : ne modifie pas les seuils des classes.
 */

export type Classe = "A" | "B" | "C" | "D" | "E" | "F" | "G";
export const CLASSES: Classe[] = ["A", "B", "C", "D", "E", "F", "G"];

/** Facteur de conversion de l'électricité selon la période. Les autres énergies : 1. */
export const COEFFICIENTS = [
  { valeur: 2.3, periode: "DPE réalisés jusqu'au 31/12/2025" },
  { valeur: 1.9, periode: "DPE réalisés en 2026" },
  { valeur: 1.7, periode: "à partir du 1er janvier 2027" },
] as const;

/** Seuils [CEP_a, EGES_a, CEP_b, EGES_b, …, CEP_f, EGES_f] — annexe 5, § 1.2.2.1 (S_REF ≤ 40 m², < 800 m). */
const PETITES_SURFACES: Record<number, number[]> = {
  8: [146, 11, 186, 16, 386, 44, 505, 68, 622, 90, 739, 122],
  9: [134, 11, 174, 16, 355, 42, 464, 65, 574, 87, 685, 118],
  10: [124, 10, 164, 15, 329, 40, 428, 62, 533, 84, 640, 115],
  11: [117, 10, 157, 15, 311, 39, 403, 61, 503, 82, 607, 113],
  12: [112, 9, 152, 14, 296, 38, 381, 59, 478, 81, 578, 111],
  13: [108, 9, 148, 14, 283, 37, 363, 58, 456, 79, 554, 110],
  14: [104, 9, 144, 14, 273, 37, 348, 58, 437, 78, 532, 108],
  15: [100, 8, 140, 13, 263, 36, 333, 56, 421, 76, 514, 107],
  16: [97, 8, 137, 13, 255, 35, 325, 55, 412, 76, 504, 106],
  17: [95, 8, 135, 13, 248, 35, 318, 55, 404, 75, 496, 105],
  18: [92, 8, 132, 13, 241, 34, 311, 54, 397, 75, 489, 105],
  19: [90, 8, 130, 13, 235, 34, 305, 54, 390, 74, 482, 105],
  20: [88, 8, 128, 13, 230, 34, 300, 54, 385, 74, 476, 104],
  21: [87, 8, 127, 13, 225, 33, 295, 53, 380, 74, 471, 104],
  22: [85, 7, 125, 12, 221, 33, 291, 53, 375, 73, 466, 103],
  23: [84, 7, 124, 12, 217, 33, 287, 53, 371, 73, 462, 103],
  24: [82, 7, 122, 12, 214, 33, 284, 53, 367, 73, 458, 103],
  25: [81, 7, 121, 12, 210, 32, 280, 52, 363, 73, 454, 103],
  26: [80, 7, 120, 12, 207, 32, 277, 52, 360, 72, 451, 103],
  27: [79, 7, 119, 12, 204, 32, 274, 52, 357, 72, 447, 102],
  28: [78, 7, 118, 12, 202, 32, 272, 52, 354, 72, 444, 102],
  29: [77, 7, 117, 12, 199, 32, 269, 52, 351, 72, 442, 102],
  30: [76, 7, 116, 12, 197, 32, 267, 52, 349, 72, 439, 102],
  31: [76, 7, 116, 12, 195, 31, 265, 51, 346, 72, 437, 102],
  32: [75, 7, 115, 12, 193, 31, 263, 51, 344, 71, 434, 101],
  33: [74, 7, 114, 12, 191, 31, 261, 51, 342, 71, 432, 101],
  34: [74, 7, 114, 12, 189, 31, 259, 51, 340, 71, 430, 101],
  35: [73, 7, 113, 12, 188, 31, 258, 51, 338, 71, 428, 101],
  36: [72, 7, 112, 12, 186, 31, 256, 51, 337, 71, 427, 101],
  37: [72, 7, 112, 12, 185, 31, 255, 51, 335, 71, 425, 101],
  38: [71, 7, 111, 12, 183, 31, 253, 51, 333, 71, 423, 101],
  39: [71, 7, 111, 12, 182, 31, 252, 51, 332, 71, 422, 101],
  40: [70, 6, 110, 11, 180, 30, 250, 50, 330, 70, 420, 100],
};

/** Altitude ≥ 800 m en zone H1b, H1c ou H2d : seuils E et F [CEP_e, EGES_e, CEP_f, EGES_f] — § 1.2.2.2. */
const ALTITUDE_PETITES_SURFACES: Record<number, number[]> = {
  8: [682, 100, 819, 132], 9: [634, 97, 765, 128], 10: [593, 94, 720, 125], 11: [563, 92, 687, 123],
  12: [538, 91, 658, 121], 13: [516, 89, 634, 120], 14: [497, 88, 612, 118], 15: [481, 86, 594, 117],
  16: [472, 86, 584, 116], 17: [464, 85, 576, 115], 18: [457, 85, 569, 115], 19: [450, 84, 562, 115],
  20: [445, 84, 556, 114], 21: [440, 84, 551, 114], 22: [435, 83, 546, 113], 23: [431, 83, 542, 113],
  24: [427, 83, 538, 113], 25: [423, 83, 534, 113], 26: [420, 82, 531, 113], 27: [417, 82, 527, 112],
  28: [414, 82, 524, 112], 29: [411, 82, 522, 112], 30: [409, 82, 519, 112], 31: [406, 82, 517, 112],
  32: [404, 81, 514, 111], 33: [402, 81, 512, 111], 34: [400, 81, 510, 111], 35: [398, 81, 508, 111],
  36: [397, 81, 507, 111], 37: [395, 81, 505, 111], 38: [393, 81, 503, 111], 39: [392, 81, 502, 111],
  40: [390, 80, 500, 110],
};

/** Plus de 40 m² : § 1.2.1.1 ; au-dessus de 800 m (H1b, H1c, H2d) : E = 390 / 80, F = 500 / 110 (§ 1.2.1.2). */
const GRANDES_SURFACES = [70, 6, 110, 11, 180, 30, 250, 50, 330, 70, 420, 100];
const GRANDES_SURFACES_ALTITUDE_EF = [390, 80, 500, 110];

function interpoler(table: Record<number, number[]>, surface: number): number[] {
  const s = Math.max(8, Math.min(40, surface));
  const bas = Math.floor(s);
  const haut = Math.ceil(s);
  if (bas === haut) return table[bas];
  const t = s - bas;
  return table[bas].map((v, i) => v + (table[haut][i] - v) * t);
}

export interface Seuils {
  cep: number[]; // a … f
  eges: number[]; // a … f
}

/** Seuils applicables selon la surface de référence et l'altitude (annexe 5, interpolation linéaire entre deux lignes). */
export function seuils(surface: number, altitude: boolean): Seuils {
  const v = surface > 40 ? [...GRANDES_SURFACES] : interpoler(PETITES_SURFACES, surface);
  if (altitude) {
    const ef = surface > 40 ? GRANDES_SURFACES_ALTITUDE_EF : interpoler(ALTITUDE_PETITES_SURFACES, surface);
    v[8] = ef[0];
    v[9] = ef[1];
    v[10] = ef[2];
    v[11] = ef[3];
  }
  return { cep: [v[0], v[2], v[4], v[6], v[8], v[10]], eges: [v[1], v[3], v[5], v[7], v[9], v[11]] };
}

/** Classe d'un indicateur : première classe dont le seuil est strictement supérieur à la valeur. */
function classeDe(valeur: number, limites: number[]): Classe {
  const i = limites.findIndex((l) => valeur < l);
  return i === -1 ? "G" : CLASSES[i];
}

const pire = (a: Classe, b: Classe): Classe => (CLASSES.indexOf(a) >= CLASSES.indexOf(b) ? a : b);

export interface EntreeDpe {
  surface: number; // m² de surface de référence
  electricite: number; // kWh d'énergie finale par an
  autresEnergies: number; // kWh d'énergie finale par an (gaz, fioul, bois, réseau de chaleur…)
  emissions: number; // kg éq. CO2 par an
  altitude: boolean;
}

export interface ResultatDpe {
  coefficient: number;
  cepBrut: number;
  cep: number; // arrondi à l'entier inférieur
  eges: number; // arrondi à l'entier inférieur
  classeEnergie: Classe;
  classeClimat: Classe;
  etiquette: Classe;
}

export function calculerEtiquette(e: EntreeDpe, coefficient: number): ResultatDpe {
  const s = seuils(e.surface, e.altitude);
  const cepBrut = (e.electricite * coefficient + e.autresEnergies) / e.surface;
  const cep = Math.floor(cepBrut + 1e-9);
  const eges = Math.floor(e.emissions / e.surface + 1e-9);
  // La classe « climat » ne dépend que des émissions ; l'étiquette DPE retient la pire des deux (double seuil).
  const classeEnergie = classeDe(cep, s.cep);
  const classeClimat = classeDe(eges, s.eges);
  return { coefficient, cepBrut, cep, eges, classeEnergie, classeClimat, etiquette: pire(classeEnergie, classeClimat) };
}

/** Calendrier de décence énergétique en métropole (location) : classe minimale exigée. */
export const CALENDRIER = [
  { date: "1er janvier 2025", interdit: "G" as Classe },
  { date: "1er janvier 2028", interdit: "F" as Classe },
  { date: "1er janvier 2034", interdit: "E" as Classe },
];

export function echeanceLocation(c: Classe): string | null {
  return CALENDRIER.find((x) => x.interdit === c)?.date ?? null;
}

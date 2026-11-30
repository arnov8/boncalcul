/**
 * Grilles du taux par défaut (« taux neutre ») du prélèvement à la source,
 * en vigueur à compter du 1er mai 2026 — BOFiP BOI-BAREME-000037 (version du 06/07/2026),
 * art. 204 H du CGI. Lues le 29/11/2026 :
 * https://bofip.impots.gouv.fr/bofip/11255-PGP.html/identifiant=BOI-BAREME-000037-20260706
 *
 * Chaque grille : `bornes[i]` = base mensuelle à partir de laquelle (« supérieure ou égale à »)
 * s'applique `TAUX[i + 1]`. En dessous de `bornes[0]`, le taux est de 0 %.
 */

export type Zone = "metropole" | "antilles-reunion" | "guyane-mayotte";

/** Taux en %, communs aux trois grilles. */
export const TAUX = [0, 0.5, 1.3, 2.1, 2.9, 3.5, 4.1, 5.3, 7.5, 9.9, 11.9, 13.8, 15.8, 17.9, 20, 24, 28, 33, 38, 43];

export const GRILLES: Record<Zone, { label: string; court: string; bornes: number[] }> = {
  metropole: {
    label: "Métropole ou hors de France",
    court: "Métropole",
    bornes: [1635, 1698, 1807, 1928, 2060, 2170, 2315, 2738, 3135, 3571, 4019, 4690, 5624, 7037, 8789, 12200, 16523, 25937, 55558],
  },
  "antilles-reunion": {
    label: "Guadeloupe, Martinique ou La Réunion",
    court: "Guadeloupe, Martinique, La Réunion",
    bornes: [1875, 1989, 2191, 2392, 2642, 2786, 2881, 3170, 3920, 5016, 5697, 6599, 7907, 8789, 9989, 13738, 18253, 27858, 60893],
  },
  "guyane-mayotte": {
    label: "Guyane ou Mayotte",
    court: "Guyane, Mayotte",
    bornes: [2008, 2170, 2420, 2728, 2833, 2930, 3026, 3362, 4639, 6005, 6772, 7858, 8644, 9577, 11115, 14953, 19020, 30482, 64341],
  },
};

/**
 * Abattement « contrats courts » (CDD ou contrat de mission de 2 mois au plus, 2 premiers mois) :
 * moitié du SMIC mensuel net imposable. 766 € pour les versements à compter du 1er juin 2026
 * (SMIC net imposable 1 531,12 €) — BOI-BAREME-000037 § 30.
 */
export const ABATTEMENT_CONTRAT_COURT = 766;
export const ABATTEMENT_CONTRAT_COURT_DEPUIS = "1er juin 2026";

/** Rang de la tranche (0 à 19) pour une base mensuelle : bornes « supérieure ou égale à ». */
export function rangTranche(base: number, bornes: number[]): number {
  let i = 0;
  while (i < bornes.length && base >= bornes[i]) i++;
  return i;
}

/** Taux par défaut (en %) applicable à une base mensuelle. */
export function tauxParDefaut(base: number, bornes: number[]): number {
  return TAUX[rangTranche(base, bornes)];
}

const arrondiCentime = (n: number) => Math.round(n * 100 + Number.EPSILON) / 100;

/**
 * Retenue avec le taux par défaut. Contrat court : l'abattement est retiré de l'assiette, puis
 * l'assiette réduite est comparée à la grille mensuelle et le taux lui est appliqué (BOI-IR-PAS-20-20-30-10 § 270).
 */
export function retenueTauxParDefaut(base: number, bornes: number[], contratCourt = false, abattement = ABATTEMENT_CONTRAT_COURT) {
  const assiette = Math.max(0, contratCourt ? base - abattement : base);
  const rang = rangTranche(assiette, bornes);
  const taux = TAUX[rang];
  return {
    assiette,
    rang,
    taux,
    retenue: arrondiCentime((assiette * taux) / 100),
    /** début de la tranche (0 pour la première) et début de la suivante (null pour la dernière) */
    debutTranche: rang === 0 ? 0 : bornes[rang - 1],
    trancheSuivante: rang < bornes.length ? bornes[rang] : null,
    tauxSuivant: rang < bornes.length ? TAUX[rang + 1] : null,
  };
}

/**
 * Complément à verser soi-même quand on a opté pour le taux par défaut (CGI, art. 204 H, IV-2 ;
 * BOI-IR-PAS-20-20-30-20 § 100-110) : taux propre × assiette SANS abattement − retenue effectuée,
 * arrondi à l'euro le plus proche ; rien à verser en dessous de 5 €.
 */
export function complementTauxParDefaut(base: number, tauxPropre: number, retenueEffectuee: number) {
  const exact = (base * tauxPropre) / 100 - retenueEffectuee;
  if (exact <= 0) return { exact: 0, arrondi: 0, aVerser: 0 };
  const arrondi = Math.floor(exact + 0.5);
  return { exact: arrondiCentime(exact), arrondi, aVerser: arrondi < 5 ? 0 : arrondi };
}

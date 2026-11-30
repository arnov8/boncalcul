/**
 * Congés payés : jours acquis et indemnité (règle du dixième / maintien de salaire). Fonctions pures.
 *
 * Règles lues le 29/11/2026 :
 *  - service-public.gouv.fr F2258 (vérifié le 30/04/2026) : 2,5 jours ouvrables par mois de travail effectif (30 par an) ;
 *    arrêt maladie non professionnelle : 2 jours ouvrables par mois, 24 au plus sur la période de référence
 *    (1er juin N-1 – 31 mai N) ; nombre non entier porté à l'entier supérieur ; report de 15 mois des congés non pris
 *    pour cause de maladie, à compter de l'information donnée par l'employeur après la reprise ;
 *  - F18260 : périodes assimilées à du travail effectif (congés payés, maternité, paternité, adoption, arrêts maladie,
 *    accident du travail…) ; F37482 : accident du travail et maladie professionnelle = 2,5 jours par mois sans limite de
 *    durée depuis le 24/04/2024 ; maladie non professionnelle comptée à 80 % dans l'assiette du dixième ;
 *  - F33359 : indemnité = la plus favorable entre 1/10e de la rémunération brute de la période de référence et le
 *    maintien du salaire ; exemple officiel : 24 000 € sur la période, 2 semaines de congés → 960 € au dixième
 *    (12/30 ou 10/25), 952,38 € en maintien (horaire réel, 21 jours ouvrés) → 960 € versés ;
 *  - Code du travail (code.travail.gouv.fr) L3141-3, L3141-5-1, L3141-7, L3141-19-1, L3141-24 (indemnité proportionnelle
 *    à la durée du congé dû), L3141-28 (indemnité compensatrice à la rupture du contrat) ; F2931 : CDD, au moins 10 %
 *    de la rémunération totale brute.
 */

export const CP = {
  joursParMois: 2.5,
  joursParMoisMaladie: 2,
  plafondMaladie: 24,
  plafondTotal: 30,
  partMaladieDixieme: 0.8,
  /** moyennes mensuelles : 6 jours ouvrables ou 5 jours ouvrés × 52 semaines ÷ 12 */
  joursOuvrablesParMois: 26,
  joursOuvresParMois: (5 * 52) / 12,
  reportMois: 15,
} as const;

export type Unite = "ouvrables" | "ouvres";

const borne = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Jours ouvrables acquis sur la période de référence. */
export function joursAcquis(moisTravail: number, moisMaladie: number) {
  const travail = borne(Math.round(moisTravail), 0, 12);
  const maladie = borne(Math.round(moisMaladie), 0, 12 - travail);
  const parTravail = CP.joursParMois * travail;
  const parMaladie = Math.min(CP.joursParMoisMaladie * maladie, CP.plafondMaladie);
  const exact = Math.min(parTravail + parMaladie, CP.plafondTotal);
  return { travail, maladie, parTravail, parMaladie, exact, total: Math.ceil(exact) };
}

export interface EntreesCP {
  salaireMensuel: number;
  /** primes et variables brutes de la période à ajouter (hors primes annuelles exclues) */
  primes: number;
  moisTravail: number;
  moisMaladie: number;
  /** jours de congé indemnisés (posés, ou non pris en fin de contrat), dans l'unité choisie */
  jours: number;
  unite: Unite;
  /** jours travaillés du mois pour le maintien ; null = moyenne (26 ouvrables ou 21,67 ouvrés) */
  joursDuMois: number | null;
}

export function calculerIndemniteCP(e: EntreesCP) {
  const acq = joursAcquis(e.moisTravail, e.moisMaladie);
  const salaire = borne(e.salaireMensuel, 0, 1_000_000);
  const primes = borne(e.primes, 0, 10_000_000);
  // Jours acquis exprimés dans l'unité de décompte (30 jours ouvrables = 25 jours ouvrés)
  const acquisUnite = e.unite === "ouvrables" ? acq.total : (acq.total * 5) / 6;
  const jours = borne(e.jours, 0, Math.max(acquisUnite, 0));
  const depasse = e.jours > acquisUnite + 1e-9;

  const assiette = salaire * acq.travail + CP.partMaladieDixieme * salaire * acq.maladie + primes;
  const dixiemeAnnuel = assiette / 10;
  const dixieme = acquisUnite > 0 ? (dixiemeAnnuel * jours) / acquisUnite : 0;

  const moyenne = e.unite === "ouvrables" ? CP.joursOuvrablesParMois : CP.joursOuvresParMois;
  const joursDuMois = e.joursDuMois && e.joursDuMois > 0 ? borne(e.joursDuMois, 1, 31) : moyenne;
  const maintien = (salaire * jours) / joursDuMois;

  const methode: "dixieme" | "maintien" = dixieme >= maintien ? "dixieme" : "maintien";
  return {
    acquis: acq,
    acquisUnite,
    jours,
    depasse,
    assiette: r2(assiette),
    dixiemeAnnuel: r2(dixiemeAnnuel),
    dixieme: r2(dixieme),
    joursDuMois,
    maintien: r2(maintien),
    methode,
    indemnite: r2(Math.max(dixieme, maintien)),
  };
}

/** Date limite d'un report de 15 mois (date à date) à partir de l'information donnée par l'employeur. */
export function finReport(iso: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [a, m, j] = iso.split("-").map(Number);
  const d = new Date(Date.UTC(a, m - 1, j));
  if (d.getUTCMonth() !== m - 1 || a < 2000 || a > 2100) return null;
  const dernier = new Date(Date.UTC(a, m - 1 + CP.reportMois + 1, 0)).getUTCDate();
  return new Date(Date.UTC(a, m - 1 + CP.reportMois, Math.min(j, dernier))).toISOString().slice(0, 10);
}

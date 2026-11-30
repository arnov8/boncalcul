/**
 * Indemnités journalières (IJ) maladie d'un salarié + complément légal de l'employeur.
 * Fonctions pures : le SMIC est passé en paramètre (le composant le lit dans src/lib/smic.ts, jamais en dur).
 *
 * Règles lues le 29/11/2026 sur service-public.gouv.fr :
 *  - F2022 / F3053 (vérifié le 01/06/2026) : IJ = 50 % du salaire journalier de base = 3 derniers salaires bruts ÷ 91,25 ;
 *    salaire retenu plafonné à 1,4 fois le Smic en vigueur le dernier jour du mois qui précède l'arrêt (IJ maximale
 *    42,97 € en 2026) ; carence de 3 jours, sauf reprise de moins de 48 h entre deux arrêts ou arrêts successifs pour
 *    une même ALD ; IJ dues pour chaque jour calendaire ; conditions : 150 heures sur 3 mois ou cotisations sur
 *    1 015 fois le Smic horaire sur 6 mois ; complément employeur : 1 an d'ancienneté, carence de 7 jours, 90 % puis
 *    2/3 de la rémunération brute, IJ déduites, durées de 30 à 90 jours par taux selon l'ancienneté ;
 *  - F2971 : CSG 6,2 % et CRDS 0,5 % sur 100 % des IJ brutes.
 */

export const IJ = {
  taux: 0.5,
  diviseur: 91.25,
  plafondSmic: 1.4,
  carence: 3,
  csg: 0.062,
  crds: 0.005,
  carenceEmployeur: 7,
  tauxEmployeur1: 0.9,
  tauxEmployeur2: 2 / 3,
  heures3Mois: 150,
  smicFois6Mois: 1015,
  /** bornes de saisie */
  joursMax: 360,
} as const;

/** Jours indemnisés à chaque taux (90 %, puis 2/3) selon l'ancienneté en années entières (tableau F2022). */
export function joursParTaux(anciennete: number): number {
  if (anciennete < 1) return 0;
  if (anciennete <= 5) return 30;
  if (anciennete <= 10) return 40;
  if (anciennete <= 15) return 50;
  if (anciennete <= 20) return 60;
  if (anciennete <= 25) return 70;
  if (anciennete <= 30) return 80;
  return 90;
}

/** Dernier jour du mois qui précède la date (AAAA-MM-JJ). */
export function finMoisPrecedent(iso: string): string {
  const [a, m] = iso.split("-").map(Number);
  return new Date(Date.UTC(a, m - 1, 0)).toISOString().slice(0, 10);
}

/** Premier jour de la période de 6 mois civils qui précède le mois de l'arrêt. */
export function debutPeriode6Mois(iso: string): string {
  const [a, m] = iso.split("-").map(Number);
  return new Date(Date.UTC(a, m - 7, 1)).toISOString().slice(0, 10);
}

const r2 = (n: number) => Math.round(n * 100) / 100;

export interface EntreesIJ {
  /** moyenne des 3 derniers salaires bruts mensuels */
  salaireBrutMensuel: number;
  /** SMIC mensuel brut en vigueur le dernier jour du mois précédant l'arrêt */
  smicMensuel: number;
  /** durée de l'arrêt en jours calendaires */
  jours: number;
  /** pas de carence (reprise < 48 h entre deux arrêts, arrêts successifs pour une même ALD) */
  sansCarence: boolean;
  /** ancienneté dans l'entreprise, en années entières */
  anciennete: number;
  /** conditions du complément employeur remplies (certificat sous 48 h, soins en France / EEE, etc.) */
  conditionsComplement: boolean;
}

export function calculerIJ(e: EntreesIJ) {
  const brut = Math.min(Math.max(e.salaireBrutMensuel, 0), 1_000_000);
  const jours = Math.min(Math.max(Math.round(e.jours), 1), IJ.joursMax);
  const plafondMensuel = IJ.plafondSmic * e.smicMensuel;
  const salaireRetenu = Math.min(brut, plafondMensuel);
  const sjb = (salaireRetenu * 3) / IJ.diviseur;
  const ij = r2(sjb * IJ.taux);
  const ijMax = r2(((plafondMensuel * 3) / IJ.diviseur) * IJ.taux);

  const carence = e.sansCarence ? 0 : IJ.carence;
  const joursIJ = Math.max(0, jours - carence);
  const totalBrut = r2(ij * joursIJ);
  const prelevements = r2(totalBrut * (IJ.csg + IJ.crds));
  const totalNet = r2(totalBrut - prelevements);

  // Complément employeur (jours calendaires d'arrêt, à partir du 8e jour)
  const brutJour = (brut * 3) / IJ.diviseur;
  const n = e.conditionsComplement ? joursParTaux(Math.floor(e.anciennete)) : 0;
  const joursEmployeur = Math.max(0, jours - IJ.carenceEmployeur);
  const jours90 = Math.min(joursEmployeur, n);
  const jours23 = Math.min(Math.max(0, joursEmployeur - n), n);
  const comp90 = r2(Math.max(0, IJ.tauxEmployeur1 * brutJour - ij));
  const comp23 = r2(Math.max(0, IJ.tauxEmployeur2 * brutJour - ij));
  const complement = r2(comp90 * jours90 + comp23 * jours23);

  return {
    jours,
    plafondMensuel: r2(plafondMensuel),
    plafonne: brut > plafondMensuel,
    salaireRetenu: r2(salaireRetenu),
    sjb: r2(sjb),
    ij,
    ijMax,
    carence,
    joursIJ,
    totalBrut,
    prelevements,
    totalNet,
    brutJour: r2(brutJour),
    droitComplement: n > 0,
    joursParTaux: n,
    jours90,
    jours23,
    comp90,
    comp23,
    complement,
    /** IJ brutes + complément brut */
    totalPercu: r2(totalBrut + complement),
    /** salaire brut qui aurait été perçu sur la même période (jours calendaires) */
    salaireNormal: r2(brutJour * jours),
  };
}

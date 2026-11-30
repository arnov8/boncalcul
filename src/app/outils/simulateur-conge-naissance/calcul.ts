/**
 * Congé supplémentaire de naissance — salarié du secteur privé (v1).
 * Fonctions pures, sans dépendance (testables avec node).
 *
 * Règles lues le 29/11/2026 :
 *  - service-public.gouv.fr F39685 (vérifié le 03/06/2026) : congé ouvert depuis le 1er juillet 2026 pour les enfants nés
 *    (ou arrivés au foyer) à partir du 1er janvier 2026, 1 ou 2 mois, fractionnable en 2 périodes d'un mois non
 *    consécutives ; prévenance de l'employeur 1 mois avant (15 jours si le congé suit immédiatement le congé de paternité
 *    ou d'adoption et débute dans le mois qui suit la naissance) ; 70 % du salaire net le 1er mois, 60 % le 2e ;
 *    enfants nés du 1er janvier au 30 juin 2026 (ou prématurés attendus à partir du 1er janvier 2026) : congé entre le
 *    1er juillet 2026 et le 31 mars 2027 ; à partir du 1er juillet 2026 : dans les 9 mois suivant la naissance.
 *  - ameli.fr « Congé supplémentaire de naissance » et « … : vos indemnités journalières » (27/08/2026) : congé calculé
 *    de date à date (début le 15 juillet → dernier jour le 14 août) ; congé d'une traite : le 1er mois doit débuter au
 *    plus tard le dernier jour du 9e mois ; congé fractionné : c'est le 2e mois qui doit débuter au plus tard ce jour-là ;
 *    salaire net plafonné à 3 163,95 € (plafond de la Sécurité sociale 2026 de 4 005 € brut) ; indemnité journalière
 *    maximale 72,81 € (1er mois) et 62,41 € (2e mois) ; salaires de référence = revenus nets des 3 derniers mois civils.
 */

export const CSN = {
  debutDispositif: "2026-07-01",
  naissancesDepuis: "2026-01-01",
  finTransitoire: "2026-06-30",
  limiteTransitoire: "2027-03-31",
  tauxMois1: 0.7,
  tauxMois2: 0.6,
  /** plafond de la Sécurité sociale 2026, converti en net par l'Assurance maladie */
  plafondNetMensuel: 3163.95,
  pmssBrut: 4005,
  ijMaxMois1: 72.81,
  ijMaxMois2: 62.41,
  anneePlafond: 2026,
} as const;

export type Duree = "1" | "2" | "2f";
export type CongePrecedent = "paternite" | "maternite" | "adoption";

/* ---------- Dates (chaînes AAAA-MM-JJ, calcul en UTC) ---------- */

export function parseISO(s: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [a, m, j] = s.split("-").map(Number);
  if (a < 1900 || a > 2100) return null;
  const d = new Date(Date.UTC(a, m - 1, j));
  return d.getUTCMonth() === m - 1 && d.getUTCDate() === j ? d : null;
}

export const toISO = (d: Date) => d.toISOString().slice(0, 10);

export function addDays(iso: string, n: number): string {
  const d = parseISO(iso)!;
  d.setUTCDate(d.getUTCDate() + n);
  return toISO(d);
}

/** Ajoute n mois « de date à date » ; le 31 janvier + 1 mois donne le 28 (ou 29) février. */
export function addMonths(iso: string, n: number): string {
  const d = parseISO(iso)!;
  const a = d.getUTCFullYear();
  const m = d.getUTCMonth() + n;
  const dernier = new Date(Date.UTC(a, m + 1, 0)).getUTCDate();
  return toISO(new Date(Date.UTC(a, m, Math.min(d.getUTCDate(), dernier))));
}

/** Nombre de jours calendaires de a à b inclus. */
export function joursInclus(a: string, b: string): number {
  return Math.round((parseISO(b)!.getTime() - parseISO(a)!.getTime()) / 864e5) + 1;
}

const maxISO = (a: string, b: string) => (a > b ? a : b);
const arrondi2 = (n: number) => Math.round(n * 100) / 100;

/* ---------- Calcul ---------- */

export interface EntreesCSN {
  /** date de naissance (réelle ou prévue) ou d'arrivée au foyer */
  naissance: string;
  /** né avant le 1er janvier 2026 alors que la naissance était prévue à partir de cette date */
  prematureAttendu2026: boolean;
  congePrecedent: CongePrecedent;
  /** dernier jour du congé de maternité, de paternité ou d'adoption */
  finCongePrecedent: string;
  /** "" = au plus tôt */
  debut: string;
  /** congé fractionné : début du 2e mois ("" = un mois après la fin du 1er) */
  debut2: string;
  duree: Duree;
  /** salaire net mensuel moyen des 3 derniers mois civils */
  salaireNet: number;
}

export interface PeriodeCSN {
  rang: 1 | 2;
  debut: string;
  fin: string;
  jours: number;
  taux: number;
  ij: number;
  montant: number;
}

export interface ResultatCSN {
  ok: true;
  transitoire: boolean;
  premierJourPossible: string;
  /** date à laquelle le dernier mois de congé doit avoir commencé au plus tard */
  dateLimiteDebut: string;
  periodes: PeriodeCSN[];
  prevenance: { delai: "1 mois" | "15 jours"; dateLimite: string };
  alertes: string[];
  salairePlafonne: number;
  plafonne: boolean;
  totalIndemnite: number;
  salaireNetPerdu: number;
  perte: number;
  tauxMaintien: number;
}

export type SortieCSN = ResultatCSN | { ok: false; erreur: string };

export function calculerCongeNaissance(e: EntreesCSN): SortieCSN {
  const naissance = parseISO(e.naissance) ? e.naissance : "";
  if (!naissance) return { ok: false, erreur: "Indiquez la date de naissance (réelle ou prévue)." };
  if (naissance < "2025-01-01" || naissance > "2030-12-31") {
    return { ok: false, erreur: "Indiquez une date de naissance comprise entre 2025 et 2030." };
  }
  if (naissance < CSN.naissancesDepuis && !(e.prematureAttendu2026 && e.congePrecedent !== "adoption")) {
    return {
      ok: false,
      erreur:
        "Le congé supplémentaire de naissance concerne les enfants nés ou arrivés au foyer à partir du 1er janvier 2026 (ou nés prématurément alors que la naissance était prévue à partir de cette date).",
    };
  }
  const fin = parseISO(e.finCongePrecedent) ? e.finCongePrecedent : "";
  if (!fin) return { ok: false, erreur: "Indiquez la date de fin de votre congé de maternité, de paternité ou d'adoption." };
  if (fin < naissance || fin > addMonths(naissance, 24)) {
    return { ok: false, erreur: "La fin du congé précédent doit se situer après la naissance (et dans les 2 ans qui suivent)." };
  }

  const transitoire = naissance <= CSN.finTransitoire;
  const premierJourPossible = maxISO(CSN.debutDispositif, addDays(fin, 1));
  const dateLimiteDebut = transitoire ? CSN.limiteTransitoire : addDays(addMonths(naissance, 9), -1);

  const debut1 = parseISO(e.debut) ? e.debut : premierJourPossible;
  const fin1 = addDays(addMonths(debut1, 1), -1);
  const periodes: { rang: 1 | 2; debut: string; fin: string }[] = [{ rang: 1, debut: debut1, fin: fin1 }];
  const alertes: string[] = [];

  if (e.duree === "2") {
    const d2 = addMonths(debut1, 1);
    periodes.push({ rang: 2, debut: d2, fin: addDays(addMonths(d2, 1), -1) });
  } else if (e.duree === "2f") {
    const d2 = parseISO(e.debut2) ? e.debut2 : addMonths(addDays(fin1, 1), 1);
    periodes.push({ rang: 2, debut: d2, fin: addDays(addMonths(d2, 1), -1) });
    if (d2 <= addDays(fin1, 1)) {
      alertes.push(
        "En congé fractionné, les deux mois ne peuvent pas se suivre : le 2e mois doit commencer après une reprise du travail. Sinon, choisissez « 2 mois d'affilée ».",
      );
    }
  }

  if (debut1 < premierJourPossible) {
    alertes.push(
      debut1 < CSN.debutDispositif
        ? "Le congé ne peut pas commencer avant le 1er juillet 2026."
        : "Le congé ne peut commencer qu'après la fin de votre congé de maternité, de paternité ou d'adoption.",
    );
  }
  const dernierDebut = periodes[periodes.length - 1].debut;
  if (dernierDebut > dateLimiteDebut) {
    alertes.push(
      e.duree === "2f"
        ? "Votre 2e mois commence trop tard : en congé fractionné, il doit débuter au plus tard à la date limite indiquée."
        : "Votre congé commence trop tard : il doit débuter au plus tard à la date limite indiquée.",
    );
  }

  // Prévenance : 1 mois ; 15 jours si le congé suit immédiatement le congé de paternité ou d'adoption
  // et débute au cours du mois qui suit la naissance (ou l'arrivée au foyer).
  const reduit =
    e.congePrecedent !== "maternite" && debut1 === addDays(fin, 1) && debut1 < addMonths(naissance, 1);
  const prevenance = reduit
    ? { delai: "15 jours" as const, dateLimite: addDays(debut1, -15) }
    : { delai: "1 mois" as const, dateLimite: addMonths(debut1, -1) };

  const salaire = Math.max(0, e.salaireNet);
  const salairePlafonne = Math.min(salaire, CSN.plafondNetMensuel);
  const detail: PeriodeCSN[] = periodes.map((p) => {
    const taux = p.rang === 1 ? CSN.tauxMois1 : CSN.tauxMois2;
    const max = p.rang === 1 ? CSN.ijMaxMois1 : CSN.ijMaxMois2;
    const ij = arrondi2(Math.min((salairePlafonne * 3) / 91.25 * taux, max));
    const jours = joursInclus(p.debut, p.fin);
    return { ...p, jours, taux, ij, montant: arrondi2(ij * jours) };
  });

  const totalIndemnite = arrondi2(detail.reduce((s, p) => s + p.montant, 0));
  const salaireNetPerdu = arrondi2(salaire * detail.length);
  const perte = arrondi2(Math.max(0, salaireNetPerdu - totalIndemnite));

  return {
    ok: true,
    transitoire,
    premierJourPossible,
    dateLimiteDebut,
    periodes: detail,
    prevenance,
    alertes,
    salairePlafonne,
    plafonne: salaire > CSN.plafondNetMensuel,
    totalIndemnite,
    salaireNetPerdu,
    perte,
    tauxMaintien: salaireNetPerdu > 0 ? totalIndemnite / salaireNetPerdu : 0,
  };
}

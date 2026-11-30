/**
 * Intérêts du Livret A, du LDDS et du LEP par quinzaines (fichier sans dépendance).
 *
 * Règles lues le 29/11/2026 sur service-public.gouv.fr (F2365, F2368, F2367, vérifiées le 01/08/2026) :
 * - intérêts calculés par quinzaines entières (du 1er au 15, du 16 à la fin du mois) ;
 * - dépôt jusqu'au 15 → valeur le 16 du même mois ; dépôt à partir du 16 → valeur le 1er du mois suivant ;
 * - retrait jusqu'au 15 → intérêts arrêtés au dernier jour du mois précédent ; retrait à partir du 16 → arrêtés au 15 ;
 * - au 31 décembre, les intérêts de l'année s'ajoutent au capital ;
 * - plafonds : Livret A 22 950 €, LDDS 12 000 €, LEP 10 000 € (dépassement possible par les seuls intérêts).
 * Taux : Banque de France (communiqués du 15/01/2025 et du 16/07/2025, annexe « Cadre juridique » du rapport 2025 sur
 * l'épargne réglementée) et service-public.gouv.fr (actualité A15818 du 15/07/2026, tableau des anciens taux du LEP).
 * Le taux du LDDS est identique à celui du Livret A depuis 2003 (Banque de France).
 */

export type Livret = "livret-a" | "ldds" | "lep";

export interface PeriodeTaux {
  /** premier jour d'application (AAAA-MM-JJ) */
  debut: string;
  taux: number;
}

const TAUX_LIVRET_A: PeriodeTaux[] = [
  { debut: "2023-08-01", taux: 3 },
  { debut: "2025-02-01", taux: 2.4 },
  { debut: "2025-08-01", taux: 1.7 },
  { debut: "2026-02-01", taux: 1.5 },
  { debut: "2026-08-01", taux: 1.7 }, // fixé jusqu'au 31/01/2027
];

const TAUX_LEP: PeriodeTaux[] = [
  { debut: "2024-08-01", taux: 4 },
  { debut: "2025-02-01", taux: 3.5 },
  { debut: "2025-08-01", taux: 2.7 },
  { debut: "2026-02-01", taux: 2.5 },
  { debut: "2026-08-01", taux: 2.5 }, // maintenu jusqu'au 31/01/2027
];

export const LIVRETS: Record<Livret, { nom: string; plafond: number; taux: PeriodeTaux[] }> = {
  "livret-a": { nom: "Livret A", plafond: 22950, taux: TAUX_LIVRET_A },
  ldds: { nom: "LDDS", plafond: 12000, taux: TAUX_LIVRET_A },
  lep: { nom: "LEP", plafond: 10000, taux: TAUX_LEP },
};

/** Années que le calculateur sait traiter (tous les taux sont connus). */
export const ANNEE_MIN = 2025;
export const ANNEE_MAX = 2026;
export const MAX_MOUVEMENTS = 30;

export interface Mouvement {
  /** AAAA-MM-JJ */
  date: string;
  type: "depot" | "retrait";
  montant: number;
}

export interface LigneQuinzaine {
  annee: number;
  mois: number; // 1 à 12
  moitie: 1 | 2;
  soldeProductif: number;
  taux: number;
  interets: number;
}

export interface BilanAnnee {
  annee: number;
  interets: number;
  soldeFinal: number;
  tauxMoyen: number;
}

export interface ResultatLivret {
  ok: boolean;
  erreur?: string;
  quinzaines: LigneQuinzaine[];
  annees: BilanAnnee[];
  totalInterets: number;
  soldeFinal: number;
  avertissements: string[];
}

const arrondi2 = (n: number) => Math.round(n * 100) / 100;

export function tauxAu(livret: Livret, annee: number, mois: number, jour: number): number {
  const iso = `${annee}-${String(mois).padStart(2, "0")}-${String(jour).padStart(2, "0")}`;
  let t = NaN;
  for (const p of LIVRETS[livret].taux) if (p.debut <= iso) t = p.taux;
  return t;
}

/** Index de quinzaine depuis le 1er janvier de l'année de départ (0 = 1er au 15 janvier). */
export function indexQuinzaine(anneeDepart: number, annee: number, mois: number, moitie: 1 | 2): number {
  return (annee - anneeDepart) * 24 + (mois - 1) * 2 + (moitie - 1);
}

function decoupe(iso: string): { a: number; m: number; j: number } | null {
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!r) return null;
  const a = Number(r[1]);
  const m = Number(r[2]);
  const j = Number(r[3]);
  const d = new Date(Date.UTC(a, m - 1, j));
  if (d.getUTCFullYear() !== a || d.getUTCMonth() !== m - 1 || d.getUTCDate() !== j) return null;
  return { a, m, j };
}

/** 1re quinzaine qui produit des intérêts pour un dépôt (valeur le 16 ou le 1er du mois suivant). */
export function quinzaineDepot(anneeDepart: number, iso: string): number {
  const d = decoupe(iso)!;
  return d.j <= 15 ? indexQuinzaine(anneeDepart, d.a, d.m, 2) : indexQuinzaine(anneeDepart, d.a, d.m, 1) + 2;
}

/** 1re quinzaine qui ne produit plus d'intérêts pour un retrait. */
export function quinzaineRetrait(anneeDepart: number, iso: string): number {
  const d = decoupe(iso)!;
  return d.j <= 15 ? indexQuinzaine(anneeDepart, d.a, d.m, 1) : indexQuinzaine(anneeDepart, d.a, d.m, 2);
}

export function calculerLivret(
  livret: Livret,
  anneeDebut: number,
  anneeFin: number,
  soldeInitial: number,
  mouvements: Mouvement[],
): ResultatLivret {
  const vide: ResultatLivret = { ok: false, quinzaines: [], annees: [], totalInterets: 0, soldeFinal: 0, avertissements: [] };
  const conf = LIVRETS[livret];
  if (!(anneeDebut >= ANNEE_MIN && anneeFin <= ANNEE_MAX && anneeDebut <= anneeFin)) {
    return { ...vide, erreur: `Le calcul couvre les années ${ANNEE_MIN} à ${ANNEE_MAX}, pour lesquelles tous les taux sont connus.` };
  }
  if (!(soldeInitial >= 0 && soldeInitial <= 1_000_000)) {
    return { ...vide, erreur: "Indiquez un solde de départ entre 0 et 1 000 000 €." };
  }
  if (mouvements.length > MAX_MOUVEMENTS) return { ...vide, erreur: `${MAX_MOUVEMENTS} mouvements au maximum.` };

  const mvts = mouvements.map((m, i) => ({ ...m, i }));
  for (const m of mvts) {
    const d = decoupe(m.date);
    if (!d) return { ...vide, erreur: `Mouvement n° ${m.i + 1} : date invalide.` };
    if (d.a < anneeDebut || d.a > anneeFin) {
      return { ...vide, erreur: `Mouvement n° ${m.i + 1} : la date doit être comprise entre le 1er janvier ${anneeDebut} et le 31 décembre ${anneeFin}.` };
    }
    if (!(m.montant > 0 && m.montant <= 1_000_000)) return { ...vide, erreur: `Mouvement n° ${m.i + 1} : montant invalide.` };
  }
  // ordre chronologique (stable pour les mouvements du même jour)
  mvts.sort((x, y) => (x.date < y.date ? -1 : x.date > y.date ? 1 : x.i - y.i));

  const nbQ = (anneeFin - anneeDebut + 1) * 24;
  // variation du solde productif au début de chaque quinzaine
  const delta = new Array<number>(nbQ + 1).fill(0);
  delta[0] += soldeInitial;

  const avertissements: string[] = [];
  const annees: BilanAnnee[] = [];
  const quinzaines: LigneQuinzaine[] = [];
  let solde = soldeInitial; // solde réel (pour le plafond et les retraits)
  let k = 0;
  let productif = 0;
  let total = 0;

  for (let annee = anneeDebut; annee <= anneeFin; annee++) {
    // mouvements de l'année : contrôle du solde réel et dates de valeur
    for (; k < mvts.length && mvts[k].date.slice(0, 4) === String(annee); k++) {
      const m = mvts[k];
      if (m.type === "depot") {
        if (solde + m.montant > conf.plafond + 1e-9) {
          return {
            ...vide,
            erreur: `Mouvement n° ${m.i + 1} : ce dépôt porterait le solde à plus de ${conf.plafond.toLocaleString("fr-FR")} €, plafond du ${conf.nom} (seuls les intérêts peuvent le dépasser).`,
          };
        }
        solde += m.montant;
        delta[quinzaineDepot(anneeDebut, m.date)] += m.montant;
      } else {
        if (m.montant > solde + 1e-9) {
          return { ...vide, erreur: `Mouvement n° ${m.i + 1} : le retrait dépasse le solde du livret à cette date.` };
        }
        solde -= m.montant;
        delta[quinzaineRetrait(anneeDebut, m.date)] -= m.montant;
      }
    }

    let interetsAnnee = 0;
    let sommeTaux = 0;
    for (let mois = 1; mois <= 12; mois++) {
      for (const moitie of [1, 2] as const) {
        const q = indexQuinzaine(anneeDebut, annee, mois, moitie);
        productif += delta[q];
        const taux = tauxAu(livret, annee, mois, moitie === 1 ? 1 : 16);
        const interets = (Math.max(productif, 0) * taux) / 100 / 24;
        interetsAnnee += interets;
        sommeTaux += taux;
        quinzaines.push({ annee, mois, moitie, soldeProductif: productif, taux, interets });
      }
    }
    const credites = arrondi2(interetsAnnee);
    total += credites;
    solde += credites;
    // les intérêts capitalisés au 31 décembre produisent à leur tour à partir du 1er janvier
    delta[indexQuinzaine(anneeDebut, annee + 1, 1, 1)] += credites;
    if (solde > conf.plafond) {
      avertissements.push(
        `Au 31 décembre ${annee}, les intérêts portent le solde au-delà du plafond de ${conf.plafond.toLocaleString("fr-FR")} € : c'est autorisé, mais aucun nouveau dépôt n'est possible tant que le solde reste au-dessus.`,
      );
    }
    annees.push({ annee, interets: credites, soldeFinal: arrondi2(solde), tauxMoyen: sommeTaux / 24 });
  }

  return { ok: true, quinzaines, annees, totalInterets: arrondi2(total), soldeFinal: arrondi2(solde), avertissements };
}

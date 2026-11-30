/**
 * Âge de départ à la retraite (régime général) : âge légal, trimestres requis, taux plein et décote.
 * Fonctions pures, sans date « du jour » implicite (elle est passée en paramètre).
 *
 * Données par génération : ../simulateur-retraite/generations.ts (source unique du site).
 * Règles lues le 29/11/2026 sur service-public.gouv.fr :
 *  - F35063 / F21552 : taux plein à 67 ans quel que soit le nombre de trimestres ; avant 67 ans, taux de 50 % réduit de
 *    0,625 point par trimestre manquant, dans la limite de 20 trimestres ;
 *  - F19666 : trimestres manquants = le plus petit des deux nombres (trimestres jusqu'aux 67 ans, trimestres manquants
 *    pour la durée requise), arrondi au chiffre supérieur, 20 au maximum ; exemple officiel : né le 1er juillet 1964,
 *    départ à 63 ans avec 159 trimestres → 16 et 11 → 11 trimestres → taux de 43,125 %.
 */
import { AGE_TAUX_PLEIN_AUTO_MOIS, generationParDate, type Generation } from "../simulateur-retraite/generations";

export const TAUX_PLEIN = 50;
export const DECOTE_PAR_TRIMESTRE = 0.625;
export const DECOTE_MAX_TRIMESTRES = 20;
export const NAISSANCE_MIN = "1958-01-01";
export const NAISSANCE_MAX = "2010-12-31";

/* ---------- Dates (AAAA-MM-JJ, UTC) ---------- */

function parseISO(s: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [a, m, j] = s.split("-").map(Number);
  const d = new Date(Date.UTC(a, m - 1, j));
  return d.getUTCMonth() === m - 1 && d.getUTCDate() === j ? d : null;
}

export const dateValide = (s: string) => parseISO(s) !== null;

export function addMonths(iso: string, n: number): string {
  const d = parseISO(iso)!;
  const a = d.getUTCFullYear();
  const m = d.getUTCMonth() + n;
  const dernier = new Date(Date.UTC(a, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(a, m, Math.min(d.getUTCDate(), dernier))).toISOString().slice(0, 10);
}

/** Nombre de mois entiers écoulés de a à b (0 si b ≤ a). */
export function moisEntre(a: string, b: string): number {
  const da = parseISO(a)!;
  const db = parseISO(b)!;
  if (db <= da) return 0;
  let m = (db.getUTCFullYear() - da.getUTCFullYear()) * 12 + db.getUTCMonth() - da.getUTCMonth();
  if (addMonths(a, m) > b) m -= 1;
  return Math.max(0, m);
}

export function formatAgeMois(mois: number): string {
  const ans = Math.floor(mois / 12);
  const m = mois % 12;
  return m ? `${ans} ans et ${m} mois` : `${ans} ans`;
}

/* ---------- Décote ---------- */

export function trimestresDecote(ageDepartMois: number, trimestresAuDepart: number, trimestresRequis: number) {
  const jusqua67 = Math.max(0, Math.ceil((AGE_TAUX_PLEIN_AUTO_MOIS - ageDepartMois) / 3));
  const pourDuree = Math.max(0, trimestresRequis - trimestresAuDepart);
  const retenus = Math.min(jusqua67, pourDuree, DECOTE_MAX_TRIMESTRES);
  return { jusqua67, pourDuree, retenus, taux: TAUX_PLEIN - DECOTE_PAR_TRIMESTRE * retenus };
}

/* ---------- Calcul complet ---------- */

export interface EntreesRetraite {
  naissance: string;
  /** trimestres validés tous régimes à la date du jour (relevé de carrière) */
  trimestresAujourdhui: number;
  /** âge de départ envisagé en mois ; null = âge légal */
  ageDepartMois: number | null;
  /** l'assuré continue de valider 4 trimestres par an jusqu'au départ */
  continuer: boolean;
  /** date du jour (AAAA-MM-JJ), lue côté navigateur ; "" tant qu'elle n'est pas connue */
  aujourdhui: string;
}

export interface ResultatRetraite {
  ok: true;
  generation: Generation;
  dateAgeLegal: string;
  date67: string;
  ageDepartMois: number;
  dateDepart: string;
  projection: boolean;
  trimestresAuDepart: number;
  avantAgeLegal: boolean;
  decote: ReturnType<typeof trimestresDecote>;
  /** baisse de la pension de base due à la décote, en % (1,25 % par trimestre) */
  baissePension: number;
  /** âge auquel le taux plein est atteint en continuant à travailler (null si date du jour inconnue) */
  ageTauxPleinMois: number | null;
  dateTauxPlein: string | null;
}

export type SortieRetraite = ResultatRetraite | { ok: false; erreur: string };

export function calculerAgeDepart(e: EntreesRetraite): SortieRetraite {
  if (!dateValide(e.naissance) || e.naissance < NAISSANCE_MIN || e.naissance > NAISSANCE_MAX) {
    return {
      ok: false,
      erreur: "Indiquez une date de naissance entre le 1er janvier 1958 et le 31 décembre 2010.",
    };
  }
  const generation = generationParDate(e.naissance)!;
  const tAuj = Math.min(Math.max(Math.round(e.trimestresAujourdhui), 0), 240);
  const ageDepartMois = Math.min(
    Math.max(e.ageDepartMois ?? generation.ageLegalMois, 55 * 12),
    70 * 12,
  );
  const dateDepart = addMonths(e.naissance, ageDepartMois);
  const aujourdhui = dateValide(e.aujourdhui) ? e.aujourdhui : "";

  // Projection : un trimestre par période de 3 mois jusqu'au départ (4 par an au maximum)
  const projection = e.continuer && aujourdhui !== "" && dateDepart > aujourdhui;
  const trimestresAuDepart = projection ? tAuj + Math.floor(moisEntre(aujourdhui, dateDepart) / 3) : tAuj;

  const decote = trimestresDecote(ageDepartMois, trimestresAuDepart, generation.trimestresRequis);

  // Âge du taux plein : durée requise atteinte (en continuant) ou 67 ans, jamais avant l'âge légal
  let ageTauxPleinMois: number | null = null;
  if (tAuj >= generation.trimestresRequis) {
    ageTauxPleinMois = generation.ageLegalMois;
  } else if (!e.continuer) {
    ageTauxPleinMois = AGE_TAUX_PLEIN_AUTO_MOIS;
  } else if (aujourdhui) {
    const dateDuree = addMonths(aujourdhui, (generation.trimestresRequis - tAuj) * 3);
    let ageDuree = moisEntre(e.naissance, dateDuree);
    if (addMonths(e.naissance, ageDuree) < dateDuree) ageDuree += 1; // mois entamé : arrondi au mois supérieur
    ageTauxPleinMois = Math.min(Math.max(ageDuree, generation.ageLegalMois), AGE_TAUX_PLEIN_AUTO_MOIS);
  }

  return {
    ok: true,
    generation,
    dateAgeLegal: addMonths(e.naissance, generation.ageLegalMois),
    date67: addMonths(e.naissance, AGE_TAUX_PLEIN_AUTO_MOIS),
    ageDepartMois,
    dateDepart,
    projection,
    trimestresAuDepart,
    avantAgeLegal: ageDepartMois < generation.ageLegalMois,
    decote,
    baissePension: (decote.retenus * DECOTE_PAR_TRIMESTRE * 100) / TAUX_PLEIN,
    ageTauxPleinMois,
    dateTauxPlein: ageTauxPleinMois === null ? null : addMonths(e.naissance, ageTauxPleinMois),
  };
}

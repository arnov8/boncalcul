/**
 * Location meublée non professionnelle (LMNP) : micro-BIC ou régime réel.
 * Sources lues le 29/11/2026 :
 * - BOFiP ACTU-2025-00127 (19/08/2026) : revenus 2026, seuil 83 600 € et abattement 50 %, sauf meublés de
 *   tourisme non classés (15 000 €, 30 %) ; impots.gouv.fr, FAQ LMNP (03/2026) et page « Location meublée » :
 *   revenus 2025, 77 700 € / 50 % (longue durée, tourisme classé, chambres d'hôtes), 15 000 € / 30 % (non classé),
 *   abattement minimum de 305 € ; déficits imputables sur les seuls revenus LMNP des 10 années suivantes.
 * - BOFiP BOI-BIC-AMT-20-40-10-20 et BOI-BIC-CHAMP-40-20 : amortissement déductible dans la limite des loyers
 *   diminués des autres charges afférentes aux biens (CGI, art. 39 C, II), excédent reportable ; terrain non amortissable.
 * - service-public.gouv.fr F2329 (30/06/2026) et brochure IR 2026 : prélèvements sociaux des revenus du patrimoine
 *   (location meublée non professionnelle) = 18,6 % (CSG 10,6 %, CRDS 0,5 %, solidarité 7,5 %), dès les revenus 2025.
 */

export type TypeLocation = "longue-duree" | "tourisme-classe" | "tourisme-non-classe";
export type Annee = 2025 | 2026;

export const TYPES: { id: TypeLocation; label: string; detail: string }[] = [
  { id: "longue-duree", label: "Location meublée classique", detail: "bail d'habitation, étudiant, mobilité…" },
  { id: "tourisme-classe", label: "Meublé de tourisme classé", detail: "ou chambre d'hôtes" },
  { id: "tourisme-non-classe", label: "Meublé de tourisme non classé", detail: "location de courte durée sans classement" },
];

export function regleMicro(annee: Annee, type: TypeLocation): { seuil: number; abattement: number } {
  if (type === "tourisme-non-classe") return { seuil: 15000, abattement: 0.3 };
  return { seuil: annee === 2026 ? 83600 : 77700, abattement: 0.5 };
}

export const ABATTEMENT_MINIMUM = 305;
export const TAUX_PS = 0.186;
export const SEUIL_LMP = 23000;

export interface EntreeLmnp {
  annee: Annee;
  type: TypeLocation;
  recettes: number;
  chargesBien: number; // intérêts, taxe foncière, assurance, copropriété, entretien, gestion…
  fraisActivite: number; // comptabilité, honoraires juridiques… (non retenus pour la limite de l'amortissement)
  prixLogement: number;
  partTerrain: number; // 0 à 1
  dureeBati: number; // années
  mobilier: number;
  dureeMobilier: number; // années
  tmi: number; // 0 à 0,45
}

export interface ResultatRegime {
  imposable: number;
  impot: number;
  prelevements: number;
  total: number;
}

export interface ResultatLmnp {
  micro: ResultatRegime & { eligible: boolean; seuil: number; abattementTaux: number; abattement: number };
  reel: ResultatRegime & {
    amortissementAnnuel: number;
    amortissementDeduit: number;
    amortissementReporte: number;
    deficit: number;
    limiteAmortissement: number;
  };
  meilleur: "micro" | "reel" | "egal";
  ecart: number;
}

const r2 = (n: number) => Math.round(n * 100) / 100;

function imposer(base: number, tmi: number): ResultatRegime {
  const imposable = Math.max(0, base);
  const impot = r2(imposable * tmi);
  const prelevements = r2(imposable * TAUX_PS);
  return { imposable: r2(imposable), impot, prelevements, total: r2(impot + prelevements) };
}

export function comparer(e: EntreeLmnp): ResultatLmnp {
  const { seuil, abattement: abattementTaux } = regleMicro(e.annee, e.type);
  const abattement = e.recettes <= ABATTEMENT_MINIMUM ? e.recettes : Math.max(e.recettes * abattementTaux, ABATTEMENT_MINIMUM);
  const micro = {
    ...imposer(e.recettes - abattement, e.tmi),
    eligible: e.recettes <= seuil,
    seuil,
    abattementTaux,
    abattement: r2(abattement),
  };

  const amortissementAnnuel =
    (e.dureeBati > 0 ? (e.prixLogement * (1 - e.partTerrain)) / e.dureeBati : 0) +
    (e.dureeMobilier > 0 ? e.mobilier / e.dureeMobilier : 0);
  // CGI art. 39 C, II : amortissement admis dans la limite des loyers diminués des autres charges afférentes aux biens
  const limiteAmortissement = Math.max(0, e.recettes - e.chargesBien);
  const amortissementDeduit = Math.min(amortissementAnnuel, limiteAmortissement);
  const resultatReel = e.recettes - e.chargesBien - e.fraisActivite - amortissementDeduit;
  const reel = {
    ...imposer(resultatReel, e.tmi),
    amortissementAnnuel: r2(amortissementAnnuel),
    amortissementDeduit: r2(amortissementDeduit),
    amortissementReporte: r2(amortissementAnnuel - amortissementDeduit),
    deficit: r2(Math.max(0, -resultatReel)),
    limiteAmortissement: r2(limiteAmortissement),
  };

  const ecart = r2(micro.total - reel.total);
  const meilleur = Math.abs(ecart) < 0.5 ? "egal" : ecart > 0 ? "reel" : "micro";
  return { micro, reel, meilleur, ecart };
}

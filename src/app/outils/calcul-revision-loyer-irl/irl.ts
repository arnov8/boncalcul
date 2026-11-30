/**
 * Indice de référence des loyers (IRL) publié par l'Insee — table datée.
 * Source : Insee, Banque de données macro-économiques (séries 001515333 métropole,
 * 010760507 Corse, 010760509 départements et régions d'outre-mer, et leurs variations
 * annuelles 001515334, 010760508, 010760510), relevé le 29/11/2026 ; valeurs recoupées
 * avec service-public.gouv.fr (fiche F1311) pour les six derniers trimestres.
 * À compléter à chaque publication trimestrielle (mi-janvier, mi-avril, mi-juillet, mi-octobre).
 */

export type ZoneIrl = "metropole" | "corse" | "outremer";

export interface IrlTrimestre {
  annee: number;
  trimestre: 1 | 2 | 3 | 4;
  /** valeur de l'indice par zone */
  valeur: Record<ZoneIrl, number>;
  /** variation annuelle publiée par l'Insee, en % */
  variation: Record<ZoneIrl, number>;
  /** date de parution au Journal officiel (AAAA-MM-JJ) */
  jo: string;
}

const t = (
  annee: number,
  trimestre: 1 | 2 | 3 | 4,
  metropole: number,
  corse: number,
  outremer: number,
  vMetro: number,
  vCorse: number,
  vOutremer: number,
  jo: string,
): IrlTrimestre => ({
  annee,
  trimestre,
  valeur: { metropole, corse, outremer },
  variation: { metropole: vMetro, corse: vCorse, outremer: vOutremer },
  jo,
});

/** Du plus récent au plus ancien. */
export const IRL: IrlTrimestre[] = [
  t(2026, 3, 148.06, 143.8, 145.21, 1.57, 1.57, 1.57, "2026-10-16"),
  t(2026, 2, 148.37, 146.22, 146.94, 1.15, 1.15, 1.15, "2026-07-12"),
  t(2026, 1, 146.6, 142.38, 143.78, 0.78, 0.78, 0.78, "2026-04-16"),
  t(2025, 4, 145.78, 141.59, 142.98, 0.79, 0.79, 0.79, "2026-01-16"),
  t(2025, 3, 145.77, 141.58, 142.97, 0.87, 0.87, 0.87, "2025-10-17"),
  t(2025, 2, 146.68, 144.56, 145.27, 1.04, 1.04, 1.04, "2025-07-13"),
  t(2025, 1, 145.47, 141.28, 142.67, 1.4, 1.4, 1.4, "2025-04-16"),
  t(2024, 4, 144.64, 140.48, 141.86, 1.82, 1.82, 1.82, "2025-01-16"),
  t(2024, 3, 144.51, 140.36, 141.74, 2.47, 2.47, 2.47, "2024-10-16"),
  t(2024, 2, 145.17, 143.07, 143.77, 3.26, 3.26, 3.26, "2024-07-18"),
  t(2024, 1, 143.46, 139.33, 140.7, 3.5, 2.0, 2.5, "2024-06-01"),
  t(2023, 4, 142.06, 137.97, 139.32, 3.5, 2.0, 2.49, "2024-01-18"),
  t(2023, 3, 141.03, 136.98, 138.33, 3.49, 2.0, 2.5, "2023-10-14"),
];

/** Dernière publication intégrée : IRL du 3e trimestre 2026, publié par l'Insee le 15/10/2026 (JO du 16/10/2026). */
export const IRL_DERNIERE_PUBLICATION = "2026-10-15";

export const ZONES_IRL: { id: ZoneIrl; label: string; detail: string }[] = [
  { id: "metropole", label: "Métropole", detail: "France continentale" },
  { id: "corse", label: "Corse", detail: "Collectivité de Corse" },
  {
    id: "outremer",
    label: "Outre-mer",
    detail: "Guadeloupe, Guyane, Martinique, La Réunion, Mayotte",
  },
];

export function libelleTrimestre(trimestre: number, annee?: number): string {
  const ordinal = trimestre === 1 ? "1er" : `${trimestre}e`;
  return annee ? `${ordinal} trimestre ${annee}` : `${ordinal} trimestre`;
}

export function trouverIrl(annee: number, trimestre: number): IrlTrimestre | undefined {
  return IRL.find((i) => i.annee === annee && i.trimestre === trimestre);
}

/** Années pour lesquelles une révision est calculable (indice de l'année ET de l'année précédente publiés). */
export function anneesRevisables(trimestre: number): number[] {
  return IRL.filter((i) => i.trimestre === trimestre && trouverIrl(i.annee - 1, trimestre)).map((i) => i.annee);
}

export interface ResultatRevision {
  ancienIndice: number;
  nouvelIndice: number;
  nouveauLoyer: number;
  hausseMensuelle: number;
  hausseAnnuelle: number;
  variationPct: number;
}

/**
 * Loyer révisé maximum = loyer actuel × IRL du trimestre de référence de l'année /
 * IRL du même trimestre de l'année précédente, arrondi au centime le plus proche
 * (loi du 6 juillet 1989, art. 17-1 ; service-public.gouv.fr F1311).
 */
export function reviserLoyer(
  loyer: number,
  zone: ZoneIrl,
  trimestre: number,
  annee: number,
): ResultatRevision | null {
  const nouvel = trouverIrl(annee, trimestre);
  const ancien = trouverIrl(annee - 1, trimestre);
  if (!nouvel || !ancien || !(loyer > 0)) return null;
  const nouvelIndice = nouvel.valeur[zone];
  const ancienIndice = ancien.valeur[zone];
  const nouveauLoyer = Math.round(((loyer * nouvelIndice) / ancienIndice) * 100) / 100;
  const hausseMensuelle = Math.round((nouveauLoyer - loyer) * 100) / 100;
  return {
    ancienIndice,
    nouvelIndice,
    nouveauLoyer,
    hausseMensuelle,
    hausseAnnuelle: Math.round(hausseMensuelle * 12 * 100) / 100,
    variationPct: (nouvelIndice / ancienIndice - 1) * 100,
  };
}

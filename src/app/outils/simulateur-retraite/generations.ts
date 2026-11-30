/**
 * Âge légal de départ et durée d'assurance requise pour le taux plein, selon la date de naissance.
 * Source UNIQUE du site (simulateur retraite + calcul de l'âge de départ).
 *
 * Articles L161-17-2 et L161-17-3 du code de la sécurité sociale, modifiés par la LFSS 2026
 * (loi n° 2025-1403 du 30 décembre 2025, suspension de la réforme de 2023), pour les pensions prenant effet
 * à compter du 1er septembre 2026. Tableau relu le 29/11/2026 sur service-public.gouv.fr F35063, F21552, F19666
 * (trimestres) et F14043 (âges, vérifié le 14/08/2026), cohérent avec l'actualité A18825.
 */
export interface Generation {
  /** premier jour de naissance concerné (AAAA-MM-JJ) */
  du: string;
  /** dernier jour de naissance concerné, null = sans limite */
  au: string | null;
  /** âge légal de départ, en mois */
  ageLegalMois: number;
  /** trimestres requis pour le taux plein */
  trimestresRequis: number;
}

export const GENERATIONS: Generation[] = [
  { du: "1958-01-01", au: "1960-12-31", ageLegalMois: 62 * 12, trimestresRequis: 167 },
  { du: "1961-01-01", au: "1961-08-31", ageLegalMois: 62 * 12, trimestresRequis: 168 },
  { du: "1961-09-01", au: "1961-12-31", ageLegalMois: 62 * 12 + 3, trimestresRequis: 169 },
  { du: "1962-01-01", au: "1962-12-31", ageLegalMois: 62 * 12 + 6, trimestresRequis: 169 },
  { du: "1963-01-01", au: "1965-03-31", ageLegalMois: 62 * 12 + 9, trimestresRequis: 170 },
  { du: "1965-04-01", au: "1965-12-31", ageLegalMois: 63 * 12, trimestresRequis: 171 },
  { du: "1966-01-01", au: "1966-12-31", ageLegalMois: 63 * 12 + 3, trimestresRequis: 172 },
  { du: "1967-01-01", au: "1967-12-31", ageLegalMois: 63 * 12 + 6, trimestresRequis: 172 },
  { du: "1968-01-01", au: "1968-12-31", ageLegalMois: 63 * 12 + 9, trimestresRequis: 172 },
  { du: "1969-01-01", au: null, ageLegalMois: 64 * 12, trimestresRequis: 172 },
];

/** Âge d'obtention automatique du taux plein (F35063). */
export const AGE_TAUX_PLEIN_AUTO_MOIS = 67 * 12;

/** Génération correspondant à une date de naissance (AAAA-MM-JJ) ; undefined avant 1958. */
export function generationParDate(naissance: string): Generation | undefined {
  return GENERATIONS.find((g) => naissance >= g.du && (g.au === null || naissance <= g.au));
}

/**
 * Version par année de naissance utilisée par le simulateur retraite (l'année est estimée à partir de l'âge) :
 * on retient la génération du 31 décembre de l'année (septembre-décembre 1961, avril-décembre 1965).
 */
export function parametresGeneration(anneeNaissance: number): { ageLegal: number; trimestresRequis: number } {
  const g = (anneeNaissance > 1960 && generationParDate(`${anneeNaissance}-12-31`)) || GENERATIONS[0];
  return { ageLegal: g.ageLegalMois / 12, trimestresRequis: g.trimestresRequis };
}

/**
 * Franchise en base de TVA (art. 293 B et 293 D du CGI) — seuils 2026.
 * Sources lues le 29/11/2026 :
 *  - entreprendre.service-public.gouv.fr F21746 (vérifié le 01/01/2026) : 85 000 € / 93 500 € (ventes, hébergement),
 *    37 500 € / 41 250 € (services, libéral hors avocat), seuils 2026 inchangés, seuil unique de 25 000 € abandonné,
 *    prorata la 1re année ;
 *  - BOFiP BOI-TVA-DECLA-40-10-10 (01/07/2026) § 130, 160, 285 à 295 : activité mixte (chiffre d'affaires total ≤ 85 000 € ET
 *    services ≤ 37 500 €), ajustement des plafonds au nombre de jours d'activité / 365 l'année de création, règle de la
 *    2e année ;
 *  - BOFiP BOI-TVA-DECLA-40-10-20 (01/07/2026) § 100 à 170 : TVA due dès la date du dépassement du seuil majoré ;
 *  - Légifrance, art. 293 B du CGI (version du 01/03/2025) : colonnes « chiffre d'affaires national total » et « chiffre
 *    d'affaires afférent aux prestations de services autres que les ventes à consommer sur place et l'hébergement ».
 */

export type Activite = "vente" | "services" | "mixte";
export type Categorie = "total" | "services";

export const SEUILS: Record<Categorie, { base: number; majore: number; label: string }> = {
  total: { base: 85_000, majore: 93_500, label: "Chiffre d'affaires total" },
  services: { base: 37_500, majore: 41_250, label: "Prestations de services" },
};

/** Catégories contrôlées selon l'activité. */
export function categories(activite: Activite): Categorie[] {
  return activite === "vente" ? ["total"] : activite === "services" ? ["services"] : ["total", "services"];
}

/** Jours d'activité du début (inclus) au 31 décembre (inclus) : 12 juin → 203 jours (année non bissextile). */
export function joursRestants(debut: Date): number {
  const y = debut.getUTCFullYear();
  return Math.round((Date.UTC(y, 11, 31) - Date.UTC(y, debut.getUTCMonth(), debut.getUTCDate())) / 864e5) + 1;
}

/** Plafond ajusté « à proportion de l'année restant à courir » (règle pratique : jours / 365), arrondi à l'euro. */
export function ajuste(plafond: number, jours: number): number {
  return Math.round((plafond * jours) / 365);
}

/** CA par catégorie : `total` = toutes activités, `services` = prestations de services hors hébergement. */
export type CA = { total: number; services: number };

export type Statut =
  | "franchise" // franchise applicable, aucun seuil dépassé
  | "franchise-sortie-1er-janvier" // franchise jusqu'au 31/12, TVA au 1er janvier suivant
  | "tva-depuis-depassement" // seuil majoré dépassé : TVA due dès la date du dépassement
  | "pas-de-franchise"; // seuil de l'année précédente dépassé : TVA due depuis le 1er janvier

export type Controle = { cat: Categorie; ca: number; base: number; majore: number };

export type Evaluation = {
  /** situation pour l'année en cours */
  statut: Statut;
  /** contrôle de l'année précédente (absent l'année de création) */
  anneePrecedente?: { controles: Controle[]; ajustement: number | null; depasseBase: boolean; depasseMajore: boolean };
  /** contrôle de l'année en cours */
  anneeEnCours: { controles: Controle[]; ajustement: number | null };
  /** franchise applicable l'année suivante si le chiffre d'affaires final reste celui saisi */
  franchiseAnneeSuivante: boolean;
  /** marges restantes avant les seuils (franchise en cours uniquement) */
  margeMajore: number | null;
  margeBase: number | null;
};

const montant = (ca: CA, cat: Categorie) => (cat === "total" ? ca.total : ca.services);

/**
 * @param debut début d'activité : null si avant le 1er janvier de l'année précédente ; sinon année (N-1 ou N) et jours
 *              d'activité de cette année-là.
 */
export function evaluer(activite: Activite, debut: { annee: "precedente" | "en-cours"; jours: number } | null, caPrec: CA, caN: CA): Evaluation {
  const cats = categories(activite);

  // Année de création = année en cours : plafonds ajustés, seuil majoré pour l'année, seuil de base pour l'année suivante
  if (debut?.annee === "en-cours") {
    const j = debut.jours;
    const controles = cats.map((cat) => ({ cat, ca: montant(caN, cat), base: ajuste(SEUILS[cat].base, j), majore: ajuste(SEUILS[cat].majore, j) }));
    const depasseMajore = controles.some((c) => c.ca > c.majore);
    const depasseBase = controles.some((c) => c.ca > c.base);
    return {
      statut: depasseMajore ? "tva-depuis-depassement" : depasseBase ? "franchise-sortie-1er-janvier" : "franchise",
      anneeEnCours: { controles, ajustement: j },
      franchiseAnneeSuivante: !depasseBase,
      margeMajore: depasseMajore ? null : Math.min(...controles.map((c) => c.majore - c.ca)),
      margeBase: depasseBase ? null : Math.min(...controles.map((c) => c.base - c.ca)),
    };
  }

  // Année précédente : plafonds de base (ajustés si elle était l'année de création)
  const jPrec = debut?.annee === "precedente" ? debut.jours : null;
  const ctrlPrec = cats.map((cat) => ({
    cat,
    ca: montant(caPrec, cat),
    base: jPrec ? ajuste(SEUILS[cat].base, jPrec) : SEUILS[cat].base,
    majore: jPrec ? ajuste(SEUILS[cat].majore, jPrec) : SEUILS[cat].majore,
  }));
  const precDepasseBase = ctrlPrec.some((c) => c.ca > c.base);
  const precDepasseMajore = ctrlPrec.some((c) => c.ca > c.majore);
  const anneePrecedente = { controles: ctrlPrec, ajustement: jPrec, depasseBase: precDepasseBase, depasseMajore: precDepasseMajore };

  // Année en cours : plafonds non ajustés
  const controles = cats.map((cat) => ({ cat, ca: montant(caN, cat), base: SEUILS[cat].base, majore: SEUILS[cat].majore }));
  const depasseMajore = controles.some((c) => c.ca > c.majore);
  const depasseBase = controles.some((c) => c.ca > c.base);

  if (precDepasseBase) {
    return {
      statut: "pas-de-franchise",
      anneePrecedente,
      anneeEnCours: { controles, ajustement: null },
      // retour de plein droit à la franchise si le CA de l'année reste sous le seuil de base (BOI-TVA-DECLA-40-10-20 § 110)
      franchiseAnneeSuivante: !depasseBase,
      margeMajore: null,
      margeBase: null,
    };
  }

  return {
    statut: depasseMajore ? "tva-depuis-depassement" : depasseBase ? "franchise-sortie-1er-janvier" : "franchise",
    anneePrecedente,
    anneeEnCours: { controles, ajustement: null },
    franchiseAnneeSuivante: !depasseBase,
    margeMajore: depasseMajore ? null : Math.min(...controles.map((c) => c.majore - c.ca)),
    margeBase: depasseBase ? null : Math.min(...controles.map((c) => c.base - c.ca)),
  };
}

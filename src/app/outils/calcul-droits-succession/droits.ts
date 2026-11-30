/**
 * Droits de succession et de donation — barèmes et abattements en vigueur au 29/11/2026.
 * Sources lues : service-public.gouv.fr F35794 (vérifié le 19/08/2026), F14198, F14203 (13/05/2026),
 * F10203 ; impots.gouv.fr ; BOFiP BOI-ENR-DMTG-10-50-50 (rappel fiscal, art. 784 CGI) et
 * BOI-ENR-DMTG-20-20-20 (art. 790 G, 790 A bis) ; Légifrance, art. 790 A bis du CGI.
 */

export type Mode = "succession" | "donation";

export type Lien =
  | "conjoint"
  | "enfant"
  | "ascendant"
  | "petit-enfant"
  | "arriere-petit-enfant"
  | "representation-enfant"
  | "frere-soeur"
  | "neveu"
  | "representation-frere"
  | "parent-4e-degre"
  | "non-parent";

export interface Tranche {
  jusqua: number; // borne haute (Infinity pour la dernière)
  taux: number;
}

/** Ligne directe (art. 777 CGI) : enfants, ascendants, petits-enfants… */
export const BAREME_LIGNE_DIRECTE: Tranche[] = [
  { jusqua: 8072, taux: 0.05 },
  { jusqua: 12109, taux: 0.1 },
  { jusqua: 15932, taux: 0.15 },
  { jusqua: 552324, taux: 0.2 },
  { jusqua: 902838, taux: 0.3 },
  { jusqua: 1805677, taux: 0.4 },
  { jusqua: Infinity, taux: 0.45 },
];

/** Donations entre époux ou partenaires de Pacs. */
export const BAREME_EPOUX: Tranche[] = [
  { jusqua: 8072, taux: 0.05 },
  { jusqua: 15932, taux: 0.1 },
  { jusqua: 31865, taux: 0.15 },
  { jusqua: 552324, taux: 0.2 },
  { jusqua: 902838, taux: 0.3 },
  { jusqua: 1805677, taux: 0.4 },
  { jusqua: Infinity, taux: 0.45 },
];

export const BAREME_FRERES_SOEURS: Tranche[] = [
  { jusqua: 24430, taux: 0.35 },
  { jusqua: Infinity, taux: 0.45 },
];

export const BAREME_55: Tranche[] = [{ jusqua: Infinity, taux: 0.55 }];
export const BAREME_60: Tranche[] = [{ jusqua: Infinity, taux: 0.6 }];

export const ABATTEMENT_HANDICAP = 159325;
export const ABATTEMENT_DEFAUT_SUCCESSION = 1594; // à défaut d'autre abattement
export const DON_FAMILIAL_ARGENT = 31865; // art. 790 G
export const DON_LOGEMENT_PLAFOND = 100000; // art. 790 A bis, par donateur et par donataire (300 000 € par donataire)

interface RegleLien {
  label: string;
  abattement: number;
  bareme: Tranche[];
  /** abattement partagé entre plusieurs bénéficiaires (représentation) */
  partage?: boolean;
  exonere?: boolean;
}

export function regle(mode: Mode, lien: Lien): RegleLien {
  if (mode === "succession") {
    switch (lien) {
      case "conjoint":
        return { label: "Époux ou partenaire de Pacs", abattement: 0, bareme: BAREME_LIGNE_DIRECTE, exonere: true };
      case "enfant":
        return { label: "Enfant", abattement: 100000, bareme: BAREME_LIGNE_DIRECTE };
      case "ascendant":
        return { label: "Parent, grand-parent", abattement: 100000, bareme: BAREME_LIGNE_DIRECTE };
      case "petit-enfant":
        return { label: "Petit-enfant (son parent est vivant)", abattement: ABATTEMENT_DEFAUT_SUCCESSION, bareme: BAREME_LIGNE_DIRECTE };
      case "arriere-petit-enfant":
        return { label: "Arrière-petit-enfant (parent et grand-parent vivants)", abattement: ABATTEMENT_DEFAUT_SUCCESSION, bareme: BAREME_LIGNE_DIRECTE };
      case "representation-enfant":
        return { label: "Petit-enfant ou arrière-petit-enfant venant à la place d'un enfant du défunt", abattement: 100000, bareme: BAREME_LIGNE_DIRECTE, partage: true };
      case "frere-soeur":
        return { label: "Frère ou sœur", abattement: 15932, bareme: BAREME_FRERES_SOEURS };
      case "neveu":
        return { label: "Neveu ou nièce", abattement: 7967, bareme: BAREME_55 };
      case "representation-frere":
        return { label: "Neveu ou nièce venant à la place de son parent (frère ou sœur du défunt)", abattement: 15932, bareme: BAREME_FRERES_SOEURS, partage: true };
      case "parent-4e-degre":
        return { label: "Autre parent jusqu'au 4e degré (cousin germain…)", abattement: ABATTEMENT_DEFAUT_SUCCESSION, bareme: BAREME_55 };
      case "non-parent":
        return { label: "Parent au-delà du 4e degré ou non-parent", abattement: ABATTEMENT_DEFAUT_SUCCESSION, bareme: BAREME_60 };
    }
  }
  switch (lien) {
    case "conjoint":
      return { label: "Époux ou partenaire de Pacs", abattement: 80724, bareme: BAREME_EPOUX };
    case "enfant":
      return { label: "Enfant", abattement: 100000, bareme: BAREME_LIGNE_DIRECTE };
    case "ascendant":
      return { label: "Parent, grand-parent", abattement: 100000, bareme: BAREME_LIGNE_DIRECTE };
    case "petit-enfant":
      return { label: "Petit-enfant", abattement: 31865, bareme: BAREME_LIGNE_DIRECTE };
    case "arriere-petit-enfant":
      return { label: "Arrière-petit-enfant", abattement: 5310, bareme: BAREME_LIGNE_DIRECTE };
    case "representation-enfant":
      return { label: "Petit-enfant recevant à la place de son parent", abattement: 100000, bareme: BAREME_LIGNE_DIRECTE, partage: true };
    case "frere-soeur":
      return { label: "Frère ou sœur", abattement: 15932, bareme: BAREME_FRERES_SOEURS };
    case "neveu":
      return { label: "Neveu ou nièce", abattement: 7967, bareme: BAREME_55 };
    case "representation-frere":
      return { label: "Neveu ou nièce recevant à la place de son parent", abattement: 15932, bareme: BAREME_FRERES_SOEURS, partage: true };
    case "parent-4e-degre":
      return { label: "Autre parent jusqu'au 4e degré (cousin germain…)", abattement: 0, bareme: BAREME_55 };
    case "non-parent":
      return { label: "Parent au-delà du 4e degré ou non-parent", abattement: 0, bareme: BAREME_60 };
  }
}

export const LIENS: Record<Mode, Lien[]> = {
  succession: [
    "conjoint",
    "enfant",
    "ascendant",
    "petit-enfant",
    "representation-enfant",
    "arriere-petit-enfant",
    "frere-soeur",
    "neveu",
    "representation-frere",
    "parent-4e-degre",
    "non-parent",
  ],
  donation: [
    "enfant",
    "petit-enfant",
    "arriere-petit-enfant",
    "conjoint",
    "ascendant",
    "frere-soeur",
    "neveu",
    "parent-4e-degre",
    "non-parent",
  ],
};

/** Liens ouvrant droit aux exonérations de dons de sommes d'argent (790 G, 790 A bis). */
export function eligibleDonArgent(lien: Lien): boolean {
  return ["enfant", "petit-enfant", "arriere-petit-enfant", "representation-enfant", "neveu"].includes(lien);
}

export interface LigneTranche {
  de: number;
  a: number;
  taux: number;
  base: number;
  droits: number;
}

/** Droits du barème sur une base, en commençant après « dejaTaxe » (tranches déjà utilisées par des donations rappelées). */
export function appliquerBareme(bareme: Tranche[], base: number, dejaTaxe = 0): { total: number; lignes: LigneTranche[] } {
  const lignes: LigneTranche[] = [];
  let total = 0;
  let bas = 0;
  const debut = dejaTaxe;
  const fin = dejaTaxe + base;
  for (const t of bareme) {
    const haut = t.jusqua;
    const assiette = Math.max(0, Math.min(fin, haut) - Math.max(debut, bas));
    if (assiette > 0) {
      const droits = assiette * t.taux;
      lignes.push({ de: Math.max(debut, bas), a: Math.min(fin, haut), taux: t.taux, base: assiette, droits });
      total += droits;
    }
    bas = haut;
    if (bas >= fin) break;
  }
  return { total, lignes };
}

export interface Entree {
  mode: Mode;
  lien: Lien;
  montant: number;
  handicap: boolean;
  /** donations taxables reçues de la même personne depuis moins de 15 ans (valeur au jour de la donation) */
  donationsAnterieures: number;
  /** nombre de bénéficiaires se partageant l'abattement en cas de représentation */
  nbRepresentants: number;
  /** succession, frère ou sœur remplissant les 3 conditions d'exonération */
  frereExonere: boolean;
  /** donation : exonération des dons familiaux de sommes d'argent (art. 790 G) */
  donFamilial: boolean;
  /** donation : exonération des dons pour un logement neuf ou des travaux de rénovation énergétique (art. 790 A bis) */
  donLogement: boolean;
}

export interface Resultat {
  exonereTotal: boolean;
  exonerations: { label: string; montant: number }[];
  abattementLien: number;
  abattementHandicap: number;
  abattementDejaUtilise: number;
  abattementApplique: number;
  baseTaxable: number;
  tranchesDejaUtilisees: number;
  droits: number;
  lignes: LigneTranche[];
  netRecu: number;
  tauxMoyen: number;
}

export function calculerDroits(e: Entree): Resultat {
  const r = regle(e.mode, e.lien);
  const montant = Math.max(0, e.montant);
  const vide = (exonereTotal: boolean, exonerations: Resultat["exonerations"] = []): Resultat => ({
    exonereTotal,
    exonerations,
    abattementLien: 0,
    abattementHandicap: 0,
    abattementDejaUtilise: 0,
    abattementApplique: 0,
    baseTaxable: 0,
    tranchesDejaUtilisees: 0,
    droits: 0,
    lignes: [],
    netRecu: montant,
    tauxMoyen: 0,
  });

  if (e.mode === "succession" && (r.exonere || (e.lien === "frere-soeur" && e.frereExonere))) return vide(true);

  // Exonérations propres aux dons de sommes d'argent (donation seulement)
  const exonerations: Resultat["exonerations"] = [];
  let reste = montant;
  if (e.mode === "donation" && eligibleDonArgent(e.lien)) {
    if (e.donLogement) {
      const x = Math.min(reste, DON_LOGEMENT_PLAFOND);
      if (x > 0) exonerations.push({ label: "Don pour un logement neuf ou une rénovation énergétique (art. 790 A bis)", montant: x });
      reste -= x;
    }
    if (e.donFamilial) {
      const x = Math.min(reste, DON_FAMILIAL_ARGENT);
      if (x > 0) exonerations.push({ label: "Don familial de somme d'argent (art. 790 G)", montant: x });
      reste -= x;
    }
  }

  const n = r.partage ? Math.max(1, Math.floor(e.nbRepresentants)) : 1;
  const abattementLien = r.abattement / n;
  const abattementHandicap = e.handicap ? ABATTEMENT_HANDICAP : 0;
  const abattementTotal = abattementLien + abattementHandicap;

  // Rappel fiscal (art. 784 CGI) : abattement déjà consommé et tranches basses déjà utilisées
  const anterieur = Math.max(0, e.donationsAnterieures);
  const abattementDejaUtilise = Math.min(anterieur, abattementTotal);
  const tranchesDejaUtilisees = Math.max(0, anterieur - abattementTotal);
  const abattementDisponible = abattementTotal - abattementDejaUtilise;

  const abattementApplique = Math.min(reste, abattementDisponible);
  const baseTaxable = Math.max(0, reste - abattementApplique);
  const { total, lignes } = appliquerBareme(r.bareme, baseTaxable, tranchesDejaUtilisees);
  const droits = Math.round(total * 100) / 100;

  return {
    exonereTotal: false,
    exonerations,
    abattementLien,
    abattementHandicap,
    abattementDejaUtilise,
    abattementApplique,
    baseTaxable,
    tranchesDejaUtilisees,
    droits,
    lignes,
    netRecu: montant - droits,
    tauxMoyen: montant > 0 ? (droits / montant) * 100 : 0,
  };
}

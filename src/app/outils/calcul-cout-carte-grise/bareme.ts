/**
 * Barèmes et calcul du coût du certificat d'immatriculation (carte grise) — 2026.
 * Fichier sans dépendance : importé par la page (tableau des régions) et par le calculateur.
 *
 * Sources lues le 29/11/2026 :
 * - service-public.gouv.fr F19211 (taxe fixe 11 €, redevance d'acheminement 2,76 €), vérifié le 08/09/2026
 * - service-public.gouv.fr A18021 (tarif du cheval fiscal par région en 2026), publié le 26/02/2026
 * - BOFiP BOI-AIS-MOB-10-20-30 (demi-tarif des véhicules de 10 ans et plus, non cumulable ; CIBS L. 421-45 à L. 421-49)
 * - service-public.gouv.fr F35947 (malus CO2 2026 et barèmes antérieurs pour l'import, décote), vérifié le 21/02/2026
 * - service-public.gouv.fr F35950 (malus masse 2026, réductions hybrides, plafond commun), vérifié le 01/03/2026
 * - service-public.gouv.fr F35951 (réduction famille nombreuse : 20 g/km et 200 kg par enfant, par remboursement)
 */

export type RegionId =
  | "auvergne-rhone-alpes"
  | "bourgogne-franche-comte"
  | "bretagne"
  | "centre-val-de-loire"
  | "corse"
  | "grand-est"
  | "hauts-de-france"
  | "ile-de-france"
  | "normandie"
  | "nouvelle-aquitaine"
  | "occitanie"
  | "pays-de-la-loire"
  | "provence-alpes-cote-d-azur"
  | "guadeloupe"
  | "guyane"
  | "martinique"
  | "la-reunion"
  | "mayotte";

export interface Region {
  id: RegionId;
  nom: string;
  /** tarif du cheval fiscal en euros, en vigueur au 29/11/2026 */
  tarif: number;
  /** réduction régionale pour un véhicule 100 % électrique ou à hydrogène (0 = aucune, 0,5 = moitié) */
  reductionVehiculePropre: number;
  note?: string;
}

/** Tarifs 2026 (service-public.gouv.fr, actualité A18021 du 26/02/2026). */
export const REGIONS: Region[] = [
  { id: "auvergne-rhone-alpes", nom: "Auvergne-Rhône-Alpes", tarif: 43, reductionVehiculePropre: 0 },
  { id: "bourgogne-franche-comte", nom: "Bourgogne-Franche-Comté", tarif: 60, reductionVehiculePropre: 0 },
  { id: "bretagne", nom: "Bretagne", tarif: 60, reductionVehiculePropre: 0 },
  { id: "centre-val-de-loire", nom: "Centre-Val de Loire", tarif: 60, reductionVehiculePropre: 0 },
  { id: "corse", nom: "Corse", tarif: 53, reductionVehiculePropre: 0 },
  { id: "grand-est", nom: "Grand Est", tarif: 60, reductionVehiculePropre: 0 },
  {
    id: "hauts-de-france",
    nom: "Hauts-de-France",
    tarif: 43,
    reductionVehiculePropre: 0.5,
    note: "43 € depuis le 1er avril 2026 (42 € avant) ; électrique et hydrogène : moitié prix depuis le 1er avril 2026",
  },
  {
    id: "ile-de-france",
    nom: "Île-de-France",
    tarif: 68.95,
    reductionVehiculePropre: 0,
    note: "54,95 € + majoration de 14 € depuis le 1er mars 2026 (financement des transports franciliens)",
  },
  { id: "normandie", nom: "Normandie", tarif: 60, reductionVehiculePropre: 0 },
  { id: "nouvelle-aquitaine", nom: "Nouvelle-Aquitaine", tarif: 58, reductionVehiculePropre: 0, note: "58 € depuis le 1er mars 2026" },
  { id: "occitanie", nom: "Occitanie", tarif: 59.5, reductionVehiculePropre: 0 },
  { id: "pays-de-la-loire", nom: "Pays de la Loire", tarif: 51, reductionVehiculePropre: 0 },
  { id: "provence-alpes-cote-d-azur", nom: "Provence-Alpes-Côte d'Azur", tarif: 60, reductionVehiculePropre: 0 },
  { id: "guadeloupe", nom: "Guadeloupe", tarif: 41, reductionVehiculePropre: 0 },
  { id: "guyane", nom: "Guyane", tarif: 42.5, reductionVehiculePropre: 0 },
  { id: "martinique", nom: "Martinique", tarif: 53, reductionVehiculePropre: 0 },
  { id: "la-reunion", nom: "La Réunion", tarif: 60, reductionVehiculePropre: 0 },
  { id: "mayotte", nom: "Mayotte", tarif: 30, reductionVehiculePropre: 0 },
];

/** Taxe fixe (Y4) et redevance d'acheminement (Y5) — service-public.gouv.fr F19211. */
export const TAXE_FIXE = 11;
export const REDEVANCE_ACHEMINEMENT = 2.76;

export interface BaremeCO2 {
  id: string;
  libelle: string;
  /** premier taux (g/km WLTP) taxé */
  seuil: number;
  /** montant maximal, dû au-delà du dernier taux du tableau */
  plafond: number;
  montants: number[];
}

/**
 * Malus CO2 (véhicule réceptionné UE, norme WLTP) — tableaux de service-public.gouv.fr F35947.
 * Le barème appliqué est celui de la date de 1re immatriculation (en France ou à l'étranger).
 */
export const BAREMES_CO2: BaremeCO2[] = [
  {
    id: "2021",
    libelle: "1re immatriculation en 2021",
    seuil: 133,
    plafond: 30_000,
    /** montant pour 133 g, 134 g… jusqu'à 218 g ; au-delà : plafond */
    montants: [
      50, 75, 100, 125, 150, 170, 190, 210, 230, 240, 260, 280,
      310, 330, 360, 400, 450, 540, 650, 740, 818, 898, 983, 1_074,
      1_172, 1_276, 1_386, 1_504, 1_629, 1_761, 1_901, 2_049, 2_205, 2_370, 2_544, 2_726,
      2_918, 3_119, 3_331, 3_552, 3_784, 4_026, 4_279, 4_543, 4_818, 5_105, 5_404, 5_715,
      6_039, 6_375, 6_724, 7_086, 7_462, 7_851, 8_254, 8_671, 9_103, 9_550, 10_011, 10_488,
      10_980, 11_488, 12_012, 12_552, 13_109, 13_682, 14_273, 14_881, 15_506, 16_149, 16_810, 17_490,
      18_188, 18_905, 19_641, 20_396, 21_171, 21_966, 22_781, 23_616, 24_472, 25_349, 26_247, 27_166,
      28_107, 29_070,
    ],
  },
  {
    id: "2022",
    libelle: "1re immatriculation en 2022",
    seuil: 128,
    plafond: 40_000,
    /** montant pour 128 g, 129 g… jusqu'à 223 g ; au-delà : plafond */
    montants: [
      50, 75, 100, 125, 150, 170, 190, 210, 230, 240, 260, 280,
      310, 330, 360, 400, 450, 540, 650, 740, 818, 898, 983, 1_074,
      1_172, 1_276, 1_386, 1_504, 1_629, 1_761, 1_901, 2_049, 2_205, 2_370, 2_544, 2_726,
      2_918, 3_119, 3_331, 3_552, 3_784, 4_026, 4_279, 4_543, 4_818, 5_105, 5_404, 5_715,
      6_039, 6_375, 6_724, 7_086, 7_462, 7_851, 8_254, 8_671, 9_103, 9_550, 10_011, 10_488,
      10_980, 11_488, 12_012, 12_552, 13_109, 13_682, 14_273, 14_881, 15_506, 16_149, 16_810, 17_490,
      18_188, 18_905, 19_641, 20_396, 21_171, 21_966, 22_781, 23_616, 24_472, 25_349, 26_247, 27_166,
      28_107, 29_070, 30_056, 31_063, 32_094, 33_147, 34_224, 35_324, 36_447, 37_595, 38_767, 39_964,
    ],
  },
  {
    id: "2023",
    libelle: "1re immatriculation en 2023",
    seuil: 123,
    plafond: 50_000,
    /** montant pour 123 g, 124 g… jusqu'à 225 g ; au-delà : plafond */
    montants: [
      50, 75, 100, 125, 150, 170, 190, 210, 230, 240, 260, 280,
      310, 330, 360, 400, 450, 540, 650, 740, 818, 898, 983, 1_074,
      1_172, 1_276, 1_386, 1_504, 1_629, 1_761, 1_901, 2_049, 2_205, 2_370, 2_544, 2_726,
      2_918, 3_119, 3_331, 3_552, 3_784, 4_026, 4_279, 4_543, 4_818, 5_105, 5_404, 5_715,
      6_039, 6_375, 6_724, 7_086, 7_462, 7_851, 8_254, 8_671, 9_103, 9_550, 10_011, 10_488,
      10_980, 11_488, 12_012, 12_552, 13_109, 13_682, 14_273, 14_881, 15_506, 16_149, 16_810, 17_490,
      18_188, 18_905, 19_641, 20_396, 21_171, 21_966, 22_781, 23_616, 24_472, 25_349, 26_247, 27_166,
      28_107, 29_070, 30_056, 31_063, 32_094, 33_147, 34_224, 35_324, 36_447, 37_595, 38_767, 39_964,
      41_185, 42_431, 43_703, 45_000, 46_323, 47_672, 49_047,
    ],
  },
  {
    id: "2024",
    libelle: "1re immatriculation du 1er janvier 2024 au 28 février 2025",
    seuil: 118,
    plafond: 60_000,
    /** montant pour 118 g, 119 g… jusqu'à 193 g ; au-delà : plafond */
    montants: [
      50, 75, 100, 125, 150, 170, 190, 210, 230, 240, 260, 280,
      310, 330, 360, 400, 450, 540, 650, 740, 818, 898, 983, 1_074,
      1_172, 1_276, 1_386, 1_504, 1_629, 1_761, 1_901, 2_049, 2_205, 2_370, 2_544, 2_726,
      2_918, 3_119, 3_331, 3_552, 3_784, 4_026, 4_279, 4_543, 4_818, 5_105, 5_404, 5_715,
      6_126, 6_537, 7_248, 7_959, 8_770, 9_681, 10_692, 11_803, 13_014, 14_325, 15_736, 17_247,
      18_858, 20_569, 22_380, 24_291, 26_302, 28_413, 30_624, 32_935, 35_346, 37_857, 40_468, 43_179,
      45_990, 48_901, 51_912, 55_023,
    ],
  },
  {
    id: "2025",
    libelle: "1re immatriculation du 1er mars au 31 décembre 2025",
    seuil: 113,
    plafond: 70_000,
    /** montant pour 113 g, 114 g… jusqu'à 192 g ; au-delà : plafond */
    montants: [
      50, 75, 100, 125, 150, 170, 190, 210, 230, 240, 260, 280,
      310, 330, 360, 400, 450, 540, 650, 740, 818, 898, 983, 1_074,
      1_172, 1_276, 1_386, 1_504, 1_629, 1_761, 1_901, 2_049, 2_205, 2_370, 2_544, 2_726,
      2_918, 3_119, 3_331, 3_552, 3_784, 4_026, 4_279, 4_543, 4_818, 5_105, 5_404, 5_715,
      6_126, 6_537, 7_248, 7_959, 8_770, 9_681, 10_692, 11_803, 13_014, 14_325, 15_736, 17_247,
      18_858, 20_569, 22_380, 24_291, 26_302, 28_413, 30_624, 32_935, 35_346, 37_857, 40_468, 43_179,
      45_990, 48_901, 51_912, 55_023, 58_134, 61_245, 64_356, 67_467,
    ],
  },
  {
    id: "2026",
    libelle: "1re immatriculation en 2026",
    seuil: 108,
    plafond: 80_000,
    /** montant pour 108 g, 109 g… jusqu'à 191 g ; au-delà : plafond */
    montants: [
      50, 75, 100, 125, 150, 170, 190, 210, 230, 240, 260, 280,
      310, 330, 360, 400, 450, 540, 650, 740, 818, 898, 983, 1_074,
      1_172, 1_276, 1_386, 1_504, 1_629, 1_761, 1_901, 2_049, 2_205, 2_370, 2_544, 2_726,
      2_918, 3_119, 3_331, 3_552, 3_784, 4_026, 4_279, 4_543, 4_818, 5_105, 5_404, 5_715,
      6_126, 6_537, 7_248, 7_959, 8_770, 9_681, 10_692, 11_803, 13_014, 14_325, 15_736, 17_247,
      18_858, 20_569, 22_380, 24_291, 26_302, 28_413, 30_624, 32_935, 35_346, 37_857, 40_468, 43_179,
      45_990, 48_901, 51_912, 55_023, 58_134, 61_245, 64_356, 67_467, 70_578, 73_689, 76_800, 79_911,
    ],
  },
];

/** Malus masse : tranches en kg (bornes incluses) et tarif marginal en €/kg — F35950. */
export interface TrancheMasse {
  de: number;
  a: number | null;
  tarif: number;
}
export const BAREMES_MASSE: Record<"2022" | "2024" | "2026", TrancheMasse[]> = {
  // 2022 et 2023
  "2022": [{ de: 1800, a: null, tarif: 10 }],
  // 2024 et 2025
  "2024": [
    { de: 1600, a: 1799, tarif: 10 },
    { de: 1800, a: 1899, tarif: 15 },
    { de: 1900, a: 1999, tarif: 20 },
    { de: 2000, a: 2099, tarif: 25 },
    { de: 2100, a: null, tarif: 30 },
  ],
  "2026": [
    { de: 1500, a: 1699, tarif: 10 },
    { de: 1700, a: 1799, tarif: 15 },
    { de: 1800, a: 1899, tarif: 20 },
    { de: 1900, a: 1999, tarif: 25 },
    { de: 2000, a: null, tarif: 30 },
  ],
};

/** Coefficient forfaitaire de décote selon l'ancienneté en mois (import, transformation) — F35947 / F35950. */
const DECOTE: [number, number][] = [
  [3, 3], [6, 6], [9, 9], [12, 12], [18, 16], [24, 20], [36, 28], [48, 33], [60, 38], [72, 43],
  [84, 48], [96, 53], [108, 58], [120, 64], [132, 70], [144, 76], [156, 82], [168, 88], [180, 94],
];

export function coefficientDecote(mois: number): number {
  if (mois < 1) return 0;
  for (const [max, pct] of DECOTE) if (mois <= max) return pct;
  return 100;
}

export type Situation = "neuf" | "occasion-france" | "import";
export type Energie =
  | "thermique"
  | "micro-hybride"
  | "hybride"
  | "hybride-rechargeable"
  | "e85"
  | "electrique";

export interface EntreeCarteGrise {
  region: RegionId;
  /** puissance fiscale (case P.6) */
  cv: number;
  situation: Situation;
  energie: Energie;
  /** taux de CO2 WLTP en g/km (case V.7) */
  co2: number;
  /** masse en ordre de marche en kg (case G) */
  masse: number;
  /** date de 1re immatriculation (AAAA-MM-JJ), en France ou à l'étranger — occasion et import */
  datePremiereImmat?: string;
  /** date de la demande (AAAA-MM-JJ) */
  dateDemande: string;
  /** carte mobilité inclusion « invalidité » (ou carte d'invalidité militaire) du titulaire ou d'un enfant à charge */
  cmiInvalidite: boolean;
  /** nombre d'enfants à charge (réduction famille nombreuse à partir de 3) */
  enfants: number;
}

export interface LigneMalus {
  tarif: number;
  decotePct: number;
  montant: number;
}

export interface ResultatCarteGrise {
  ok: boolean;
  erreur?: string;
  region: Region;
  tarifCheval: number;
  demiTarif: "aucun" | "10-ans" | "vehicule-propre";
  /** Île-de-France, véhicule de 10 ans et plus : montant si la majoration de 14 € n'est pas réduite de moitié */
  taxeRegionaleSiMajorationEntiere?: number | null;
  taxeRegionale: number;
  taxeFixe: number;
  redevance: number;
  co2Retenu: number | null;
  masseRetenue: number | null;
  malusCO2: LigneMalus | null;
  malusMasse: LigneMalus | null;
  plafondAtteint: boolean;
  plafond: number | null;
  bareme: string | null;
  total: number;
  remboursementFamille: number;
  avertissements: string[];
}

const arrondi2 = (n: number) => Math.round(n * 100) / 100;

function parseDate(iso: string | undefined): Date | null {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const d = new Date(`${iso}T12:00:00Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Nombre de mois révolus entre deux dates (ex. 1er octobre 2025 → 1er juillet 2026 = 9). */
export function moisRevolus(debut: Date, fin: Date): number {
  let m = (fin.getUTCFullYear() - debut.getUTCFullYear()) * 12 + (fin.getUTCMonth() - debut.getUTCMonth());
  if (fin.getUTCDate() < debut.getUTCDate()) m -= 1;
  return m;
}

/** Barème CO2 applicable à une date de 1re immatriculation, ou null si non repris ici. */
export function baremeCO2Pour(date: Date): BaremeCO2 | null {
  const y = date.getUTCFullYear();
  const iso = date.toISOString().slice(0, 10);
  if (y === 2021) return BAREMES_CO2[0];
  if (y === 2022) return BAREMES_CO2[1];
  if (y === 2023) return BAREMES_CO2[2];
  if (y === 2024 || (y === 2025 && iso < "2025-03-01")) return BAREMES_CO2[3];
  if (y === 2025) return BAREMES_CO2[4];
  if (y === 2026) return BAREMES_CO2[5];
  return null;
}

export function malusCO2Brut(co2: number, b: BaremeCO2): number {
  if (co2 < b.seuil) return 0;
  const i = Math.floor(co2) - b.seuil;
  return i < b.montants.length ? b.montants[i] : b.plafond;
}

export function malusMasseBrut(masse: number, tranches: TrancheMasse[]): number {
  const m = Math.floor(masse);
  let total = 0;
  for (const t of tranches) {
    if (m < t.de) break;
    const haut = t.a === null ? m : Math.min(m, t.a);
    total += (haut - t.de + 1) * t.tarif;
  }
  return total;
}

function baremeMassePour(date: Date): TrancheMasse[] | null {
  const y = date.getUTCFullYear();
  if (y < 2022) return null; // la taxe sur la masse n'a pas de barème avant 2022
  if (y <= 2023) return BAREMES_MASSE["2022"];
  if (y <= 2025) return BAREMES_MASSE["2024"];
  if (y === 2026) return BAREMES_MASSE["2026"];
  return null;
}

/** Masse retenue après les réductions 2026 pour motorisation hybride (F35950). */
export function masseApresReductions(masse: number, energie: Energie): number {
  if (energie === "micro-hybride" || energie === "hybride") return masse - 100;
  if (energie === "hybride-rechargeable") return masse - Math.min(200, masse * 0.15);
  return masse;
}

/** CO2 retenu : abattement de 40 % pour le superéthanol E85 si le taux ne dépasse pas 250 g/km (F35947). */
export function co2Retenu(co2: number, energie: Energie): number {
  if (energie === "e85" && co2 <= 250) return Math.floor(co2 * 0.6);
  return co2;
}

export function calculerCarteGrise(e: EntreeCarteGrise): ResultatCarteGrise {
  const region = REGIONS.find((r) => r.id === e.region) ?? REGIONS[0];
  const avertissements: string[] = [];
  const base: ResultatCarteGrise = {
    ok: false,
    region,
    tarifCheval: region.tarif,
    demiTarif: "aucun",
    taxeRegionaleSiMajorationEntiere: null,
    taxeRegionale: 0,
    taxeFixe: TAXE_FIXE,
    redevance: REDEVANCE_ACHEMINEMENT,
    co2Retenu: null,
    masseRetenue: null,
    malusCO2: null,
    malusMasse: null,
    plafondAtteint: false,
    plafond: null,
    bareme: null,
    total: 0,
    remboursementFamille: 0,
    avertissements,
  };

  const demande = parseDate(e.dateDemande);
  if (!demande) return { ...base, erreur: "Date de demande invalide." };
  if (demande.getUTCFullYear() !== 2026) {
    return {
      ...base,
      erreur:
        "Ce calculateur applique les barèmes de 2026. Les barèmes 2027 (tarifs régionaux et malus) ne sont pas intégrés tant qu'ils ne sont pas publiés au Journal officiel.",
    };
  }
  if (!(e.cv >= 1 && e.cv <= 100)) return { ...base, erreur: "Indiquez une puissance fiscale entre 1 et 100 CV." };

  const premiere = e.situation === "neuf" ? demande : parseDate(e.datePremiereImmat);
  if (!premiere) return { ...base, erreur: "Indiquez la date de 1re immatriculation (case B de la carte grise)." };
  if (premiere.getTime() > demande.getTime()) {
    return { ...base, erreur: "La date de 1re immatriculation ne peut pas être postérieure à aujourd'hui." };
  }

  // --- Taxe régionale (CIBS L. 421-42 à L. 421-49) ---
  const propre = e.energie === "electrique";
  const dixAns = new Date(premiere.getTime());
  dixAns.setUTCFullYear(dixAns.getUTCFullYear() + 10);
  let tarif = region.tarif;
  let demiTarif: ResultatCarteGrise["demiTarif"] = "aucun";
  if (propre && region.reductionVehiculePropre > 0) {
    tarif = region.tarif * (1 - region.reductionVehiculePropre);
    demiTarif = "vehicule-propre";
  } else if (e.situation !== "neuf" && dixAns.getTime() <= demande.getTime()) {
    // demi-tarif des véhicules de 10 ans et plus, non cumulable avec un autre demi-tarif
    tarif = region.tarif / 2;
    demiTarif = "10-ans";
  }
  const taxeRegionale = arrondi2(tarif * e.cv);
  // Île-de-France : l'application du demi-tarif à la majoration de 14 €/CV n'est pas confirmée
  // par une source officielle lue → on affiche aussi le montant si la majoration est due en entier.
  const taxeRegionaleSiMajorationEntiere =
    region.id === "ile-de-france" && demiTarif === "10-ans" ? arrondi2((54.95 / 2 + 14) * e.cv) : null;

  // --- Malus (uniquement à la 1re immatriculation en France) ---
  let malusCO2: LigneMalus | null = null;
  let malusMasse: LigneMalus | null = null;
  let plafondAtteint = false;
  let plafond: number | null = null;
  let bareme: string | null = null;
  let co2R: number | null = null;
  let masseR: number | null = null;
  let remboursementFamille = 0;

  if (e.situation !== "occasion-france") {
    const exonere = propre || e.cmiInvalidite;
    const decotePct = e.situation === "import" ? coefficientDecote(moisRevolus(premiere, demande)) : 0;
    const anterieur2015 = premiere.toISOString().slice(0, 10) < "2015-01-01";
    if (exonere) {
      malusCO2 = { tarif: 0, decotePct, montant: 0 };
      malusMasse = { tarif: 0, decotePct, montant: 0 };
    } else if (anterieur2015) {
      malusCO2 = { tarif: 0, decotePct: 100, montant: 0 };
      malusMasse = { tarif: 0, decotePct: 100, montant: 0 };
      avertissements.push("1re immatriculation antérieure au 1er janvier 2015 : malus nul.");
    } else {
      const bCO2 = baremeCO2Pour(premiere);
      if (!bCO2) {
        return {
          ...base,
          erreur:
            "Pour une 1re immatriculation à l'étranger entre 2015 et 2020, les barèmes de malus applicables ne sont pas repris ici : utilisez le simulateur officiel de service-public.gouv.fr.",
        };
      }
      bareme = bCO2.libelle;
      plafond = bCO2.plafond;
      if (!(e.co2 >= 0 && e.co2 <= 1000)) return { ...base, erreur: "Indiquez un taux de CO2 entre 0 et 1 000 g/km." };
      if (!(e.masse >= 300 && e.masse <= 10000)) return { ...base, erreur: "Indiquez une masse entre 300 et 10 000 kg." };

      co2R = co2Retenu(e.co2, e.energie);
      const tarifCO2 = malusCO2Brut(co2R, bCO2);

      const bMasse = baremeMassePour(premiere);
      const hybride = e.energie === "micro-hybride" || e.energie === "hybride" || e.energie === "hybride-rechargeable";
      let tarifMasse: number | null = 0;
      if (bMasse && hybride && premiere.getUTCFullYear() < 2026) {
        tarifMasse = null;
        avertissements.push(
          "Malus masse d'un hybride immatriculé à l'étranger avant 2026 : les réductions applicables dépendent de l'année et ne sont pas calculées ici.",
        );
      } else if (bMasse) {
        masseR = Math.max(0, masseApresReductions(e.masse, e.energie));
        tarifMasse = malusMasseBrut(masseR, bMasse);
      }

      // Plafond commun : malus CO2 + malus masse ≤ montant maximal du malus CO2
      let tMasse = tarifMasse ?? 0;
      if (tarifCO2 + tMasse > bCO2.plafond) {
        tMasse = Math.max(0, bCO2.plafond - tarifCO2);
        plafondAtteint = true;
      }
      const k = 1 - decotePct / 100;
      malusCO2 = { tarif: tarifCO2, decotePct, montant: arrondi2(tarifCO2 * k) };
      malusMasse = tarifMasse === null ? null : { tarif: tMasse, decotePct, montant: arrondi2(tMasse * k) };

      // Famille de 3 enfants ou plus : 20 g/km et 200 kg par enfant, remboursés après coup (F35951)
      if (e.enfants >= 3) {
        const n = Math.floor(e.enfants);
        const co2Fam = Math.max(0, co2R - 20 * n);
        const tCO2Fam = malusCO2Brut(co2Fam, bCO2);
        let tMasseFam = 0;
        if (bMasse && tarifMasse !== null && masseR !== null) {
          tMasseFam = malusMasseBrut(Math.max(0, masseR - 200 * n), bMasse);
        }
        if (tCO2Fam + tMasseFam > bCO2.plafond) tMasseFam = Math.max(0, bCO2.plafond - tCO2Fam);
        const payeFam = (tCO2Fam + tMasseFam) * k;
        const paye = malusCO2.montant + (malusMasse?.montant ?? 0);
        remboursementFamille = Math.max(0, arrondi2(paye - payeFam));
      }
    }
  }

  const total = arrondi2(
    taxeRegionale + TAXE_FIXE + REDEVANCE_ACHEMINEMENT + (malusCO2?.montant ?? 0) + (malusMasse?.montant ?? 0),
  );

  return {
    ...base,
    ok: true,
    tarifCheval: tarif,
    demiTarif,
    taxeRegionaleSiMajorationEntiere,
    taxeRegionale,
    co2Retenu: co2R,
    masseRetenue: masseR,
    malusCO2,
    malusMasse,
    plafondAtteint,
    plafond,
    bareme,
    total,
    remboursementFamille,
  };
}

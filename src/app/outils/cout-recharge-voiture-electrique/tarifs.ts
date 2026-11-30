/**
 * Coût de la recharge d'une voiture électrique — tarifs et calcul (fichier sans dépendance).
 *
 * Sources lues le 29/11/2026 :
 * - CRE, délibération n° 2026-147 du 15 juillet 2026, annexe B1 : tarifs réglementés (tarif Bleu résidentiel,
 *   France métropolitaine continentale), prix de l'énergie HORS TAXES au 01/08/2026, en c€/kWh.
 * - CRE, communiqué du 16 juillet 2026 : accise sur l'électricité ramenée à 30,62 €/MWh au 1er août 2026
 *   (puissance souscrite ≤ 36 kVA).
 * - BOFiP BOI-RES-TVA-000209 : taux normal de TVA de 20 % (l'abonnement y est aussi soumis depuis le 1er août 2025).
 * Le prix TTC du kWh est calculé ici : (prix HT + accise) × 1,20. La CTA ne porte que sur l'abonnement : elle n'entre
 * pas dans le coût d'un kWh supplémentaire.
 */

export const ACCISE_CENTIMES = 3.062; // 30,62 €/MWh
export const TVA = 0.2;

/** Prix HT de l'énergie en c€/kWh, tarif Bleu résidentiel au 01/08/2026 (CRE, délibération 2026-147, annexe B1). */
export const PRIX_HT = {
  baseJusqua6kVA: 13.61,
  baseDes9kVA: 13.48,
  hcHeuresPleines: 14.79,
  hcHeuresCreuses: 10.18,
  tempo: {
    bleu: { hc: 8.24, hp: 10.72 },
    blanc: { hc: 9.74, hp: 12.95 },
    rouge: { hc: 10.4, hp: 57.73 },
  },
} as const;

/** Nombre de jours par couleur (CRE, annexe B1 : 22 rouges, 43 blancs, le reste en bleu). */
export const JOURS_TEMPO = { bleu: 300, blanc: 43, rouge: 22 } as const;

/** Prix TTC en €/kWh à partir d'un prix HT en c€/kWh. */
export function ttc(htCentimes: number): number {
  return ((htCentimes + ACCISE_CENTIMES) * (1 + TVA)) / 100;
}

export type Option = "base6" | "base9" | "hc" | "tempo" | "autre";

export interface EntreeRecharge {
  /** consommation en kWh/100 km */
  conso: number;
  kmAn: number;
  /** répartition en % (domicile = 100 − public − rapide) */
  partPublic: number;
  partRapide: number;
  option: Option;
  /** part de la recharge à domicile faite en heures creuses (options HC et Tempo), en % */
  partHeuresCreuses: number;
  /** Tempo : ne pas recharger les jours rouges */
  eviterRouges: boolean;
  /** option « autre » : prix TTC saisi en €/kWh */
  prixAutre: number;
  prixPublic: number;
  prixRapide: number;
  /** pertes de recharge en % de l'énergie consommée */
  pertes: number;
  /** comparaison thermique (facultative) */
  consoThermique: number;
  prixCarburant: number;
}

export interface ResultatRecharge {
  ok: boolean;
  erreur?: string;
  partDomicile: number;
  prixDomicile: number;
  kWhAchetes: number;
  coutDomicile: number;
  coutPublic: number;
  coutRapide: number;
  coutAn: number;
  cout100: number;
  prixMoyen: number;
  thermiqueAn: number | null;
  thermique100: number | null;
  economieAn: number | null;
}

/** Prix moyen TTC du kWh rechargé à domicile selon l'option tarifaire. */
export function prixDomicile(e: Pick<EntreeRecharge, "option" | "partHeuresCreuses" | "eviterRouges" | "prixAutre">): number {
  const hc = Math.min(Math.max(e.partHeuresCreuses, 0), 100) / 100;
  switch (e.option) {
    case "base6":
      return ttc(PRIX_HT.baseJusqua6kVA);
    case "base9":
      return ttc(PRIX_HT.baseDes9kVA);
    case "hc":
      return hc * ttc(PRIX_HT.hcHeuresCreuses) + (1 - hc) * ttc(PRIX_HT.hcHeuresPleines);
    case "tempo": {
      const j = e.eviterRouges ? { ...JOURS_TEMPO, rouge: 0 } : JOURS_TEMPO;
      const total = j.bleu + j.blanc + j.rouge;
      const moy = (p: "hc" | "hp") =>
        (j.bleu * ttc(PRIX_HT.tempo.bleu[p]) + j.blanc * ttc(PRIX_HT.tempo.blanc[p]) + j.rouge * ttc(PRIX_HT.tempo.rouge[p])) / total;
      return hc * moy("hc") + (1 - hc) * moy("hp");
    }
    case "autre":
      return e.prixAutre;
  }
}

export function calculerRecharge(e: EntreeRecharge): ResultatRecharge {
  const vide: ResultatRecharge = {
    ok: false,
    partDomicile: 0,
    prixDomicile: 0,
    kWhAchetes: 0,
    coutDomicile: 0,
    coutPublic: 0,
    coutRapide: 0,
    coutAn: 0,
    cout100: 0,
    prixMoyen: 0,
    thermiqueAn: null,
    thermique100: null,
    economieAn: null,
  };
  if (!(e.conso >= 5 && e.conso <= 60)) return { ...vide, erreur: "Indiquez une consommation entre 5 et 60 kWh/100 km." };
  if (!(e.kmAn >= 100 && e.kmAn <= 200000)) return { ...vide, erreur: "Indiquez un kilométrage annuel entre 100 et 200 000 km." };
  if (!(e.partPublic >= 0 && e.partRapide >= 0 && e.partPublic + e.partRapide <= 100)) {
    return { ...vide, erreur: "Les parts « borne publique » et « borne rapide » doivent être positives et ne pas dépasser 100 % à elles deux." };
  }
  if (!(e.pertes >= 0 && e.pertes <= 30)) return { ...vide, erreur: "Indiquez des pertes de recharge entre 0 et 30 %." };
  const pDom = prixDomicile(e);
  if (!(pDom >= 0 && pDom <= 2) || !(e.prixPublic >= 0 && e.prixPublic <= 2) || !(e.prixRapide >= 0 && e.prixRapide <= 2)) {
    return { ...vide, erreur: "Indiquez des prix du kWh entre 0 et 2 €." };
  }

  const partDomicile = 100 - e.partPublic - e.partRapide;
  const kWhAchetes = ((e.conso * e.kmAn) / 100) * (1 + e.pertes / 100);
  const coutDomicile = kWhAchetes * (partDomicile / 100) * pDom;
  const coutPublic = kWhAchetes * (e.partPublic / 100) * e.prixPublic;
  const coutRapide = kWhAchetes * (e.partRapide / 100) * e.prixRapide;
  const coutAn = coutDomicile + coutPublic + coutRapide;
  const cout100 = (coutAn / e.kmAn) * 100;

  let thermiqueAn: number | null = null;
  let thermique100: number | null = null;
  let economieAn: number | null = null;
  if (e.consoThermique > 0 && e.consoThermique <= 30 && e.prixCarburant > 0 && e.prixCarburant <= 5) {
    thermique100 = e.consoThermique * e.prixCarburant;
    thermiqueAn = (thermique100 * e.kmAn) / 100;
    economieAn = thermiqueAn - coutAn;
  }

  return {
    ok: true,
    partDomicile,
    prixDomicile: pDom,
    kWhAchetes,
    coutDomicile,
    coutPublic,
    coutRapide,
    coutAn,
    cout100,
    prixMoyen: kWhAchetes > 0 ? coutAn / kWhAchetes : 0,
    thermiqueAn,
    thermique100,
    economieAn,
  };
}

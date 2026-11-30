import { calculerImpot } from "../simulateur-impot-revenu/SimulateurImpot";

/**
 * PFU (« flat tax ») ou option globale pour le barème — revenus perçus en 2026.
 * Sources lues le 29/11/2026 :
 *  - service-public F2329 (vérifié le 30/06/2026) : prélèvements sociaux 18,6 % sur les revenus de placements 2026
 *    (CSG 10,6 %, CRDS 0,5 %, prélèvement de solidarité 7,5 %) ; 17,2 % pour l'assurance vie, le PEL, le CEL et le PEP ;
 *    CSG déductible de 6,8 % seulement en cas d'option pour le barème ;
 *  - service-public F21618 : plus-values mobilières 31,4 % (12,8 % + 18,6 %), option pour le barème possible ;
 *  - impots.gouv.fr (aide du simulateur 2026, capitaux mobiliers ; « Mes valeurs mobilières ouvrent-elles droit à
 *    abattement ? ») : PFU 12,8 % sur le brut ; option globale (case 2OP) pour l'ensemble des revenus de capitaux
 *    mobiliers et des plus-values ; abattement de 40 % sur les dividendes en cas d'option, pas pour les prélèvements sociaux.
 */
export const PFU_IR = 0.128;
export const PS_2026 = 0.186;
export const CSG_DEDUCTIBLE = 0.068;
export const ABATTEMENT_DIVIDENDES = 0.4;

export type Situation = Parameters<typeof calculerImpot>[1];

export type Entrees = {
  dividendes: number; // bruts, éligibles à l'abattement de 40 %
  interets: number; // produits de placement à revenu fixe soumis à 18,6 %
  plusValues: number; // plus-values nettes de cession de valeurs mobilières (sans abattement pour durée de détention)
} & (
  | { mode: "revenu"; revenu: number; situation: Situation; enfants: number; parentIsole: boolean }
  | { mode: "tmi"; tmi: number } // en %, 0, 11, 30, 41 ou 45
);

export function comparer(e: Entrees) {
  const brut = e.dividendes + e.interets + e.plusValues;
  const ps = PS_2026 * brut;

  // Option PFU : 12,8 % du montant brut, sans abattement ni CSG déductible
  const pfuIr = PFU_IR * brut;

  // Option barème : dividendes après abattement de 40 %, puis déduction de la CSG déductible (6,8 % du brut)
  const abattement = ABATTEMENT_DIVIDENDES * e.dividendes;
  const csgDeductible = CSG_DEDUCTIBLE * brut;
  const ajoutRevenu = Math.max(0, brut - abattement - csgDeductible);

  let baremeIr: number;
  let tmiAvant: number;
  let tmiApres: number;
  let impotAvant = 0;
  let impotApres = 0;
  if (e.mode === "revenu") {
    const avant = calculerImpot(e.revenu, e.situation, e.enfants, e.parentIsole);
    const apres = calculerImpot(e.revenu + ajoutRevenu, e.situation, e.enfants, e.parentIsole);
    // impôt après décote, avant le seuil de recouvrement de 61 € (qui porte sur l'impôt total du foyer)
    impotAvant = avant.impotCalcule;
    impotApres = apres.impotCalcule;
    baremeIr = Math.max(0, impotApres - impotAvant);
    tmiAvant = avant.tmi;
    tmiApres = apres.tmi;
  } else {
    baremeIr = (e.tmi / 100) * ajoutRevenu;
    tmiAvant = e.tmi;
    tmiApres = e.tmi;
  }

  const pfuTotal = pfuIr + ps;
  const baremeTotal = baremeIr + ps;
  const ecart = Math.abs(pfuTotal - baremeTotal);
  const meilleur: "pfu" | "bareme" | "egal" = ecart < 0.5 ? "egal" : pfuTotal < baremeTotal ? "pfu" : "bareme";

  return {
    brut,
    ps,
    pfu: { ir: pfuIr, total: pfuTotal },
    bareme: { abattement, csgDeductible, ajoutRevenu, ir: baremeIr, total: baremeTotal, impotAvant, impotApres },
    tmiAvant,
    tmiApres,
    ecart,
    meilleur,
  };
}

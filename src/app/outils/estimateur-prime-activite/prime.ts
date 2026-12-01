/**
 * Estimation de la prime d'activité (CAF / MSA) — fichier sans dépendance.
 *
 * Montants et règles lus le 01/12/2026 sur service-public.gouv.fr :
 * - fiche F2882 « Prime d'activité » (vérifiée le 01/12/2026, revalorisation du décret n° 2026-222
 *   du 30 mars 2026, en vigueur depuis le 1er avril 2026) ;
 * - fiche F19778 « Revenu de solidarité active (RSA) » pour les pourcentages du forfait logement.
 *
 * Formule officielle (F2882) :
 *   prime = (montant forfaitaire éventuellement majoré + 59,85 % des revenus professionnels
 *            + bonifications individuelles) − ressources prises en compte du foyer.
 * Les ressources prises en compte comprennent les revenus d'activité eux-mêmes et, le cas échéant,
 * le forfait logement. Pour un foyer dont les seuls revenus sont des salaires, cela revient à :
 *   prime = montant forfaitaire − 40,15 % des salaires + bonifications − forfait logement.
 *
 * ATTENTION : au 1er avril 2026, le taux appliqué aux revenus professionnels est passé de 61 % à
 * 59,85 %, le montant forfaitaire de base a été porté à 638,28 € et la bonification maximale à 240,63 €.
 */

/** Montant forfaitaire de base, personne seule sans enfant (F2882, depuis le 01/04/2026). */
export const MONTANT_FORFAITAIRE_BASE = 638.28;
/** Fraction des revenus professionnels ajoutée au calcul (F2882). */
export const TAUX_REVENUS = 0.5985;
/** Montant sous lequel la prime n'est pas versée (F2882). */
export const MONTANT_MINI = 15;

/** Bonification individuelle (F2882), par membre du foyer exerçant une activité. */
export const BONIF_SEUIL = 738.09; // due si le salaire mensuel moyen dépasse ce montant
export const BONIF_PLAFOND = 1726.38; // salaire à partir duquel la bonification est maximale
export const BONIF_MAX = 240.63; // montant maximal de la bonification

/**
 * Majoration pour parent isolé (F2882) : le montant forfaitaire majoré vaut 128,412 % du montant
 * forfaitaire de base, augmenté de 42,804 % de ce montant par enfant à charge.
 */
export const COEF_ISOLE = 1.28412;
export const COEF_ISOLE_ENFANT = 0.42804;

/**
 * Forfait logement : pourcentages du montant forfaitaire (identiques au RSA, F19778) selon la taille
 * du foyer. Appliqués au montant forfaitaire de la prime d'activité, ils donnent :
 *   1 personne  : 12 %   de 638,28 €  = 76,59 €
 *   2 personnes : 16 %   de 957,42 €  = 153,19 €
 *   3 pers. et + : 16,5 % de 1 148,90 € = 189,57 €
 */
const FORFAIT_LOGEMENT = [
  0.12 * 638.28, // 1 personne
  0.16 * 957.42, // 2 personnes
  0.165 * 1148.9, // 3 personnes et plus
];

const arrondi2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Montant forfaitaire du foyer (hors parent isolé).
 * Barème RSA/prime d'activité : +50 % pour la 2e personne, +30 % pour la 3e et les suivantes, cette
 * majoration étant portée à 40 % à partir de la 3e personne supplémentaire lorsque le foyer compte
 * plus de deux enfants à charge. Reproduit les montants publiés (couple 957,42 € ; couple + 2 enfants
 * 1 340,39 € ; par enfant supplémentaire 255,31 €).
 */
export function montantForfaitaireFoyer(couple: boolean, enfants: number): number {
  const personnesSupp = (couple ? 1 : 0) + enfants;
  const plusDeDeuxEnfants = enfants > 2;
  let coef = 1;
  for (let i = 1; i <= personnesSupp; i++) {
    if (i === 1) coef += 0.5;
    else if (i === 2) coef += 0.3;
    else coef += plusDeDeuxEnfants ? 0.4 : 0.3;
  }
  return arrondi2(MONTANT_FORFAITAIRE_BASE * coef);
}

/** Montant forfaitaire majoré d'un parent isolé (ou d'une personne enceinte et seule). */
export function montantForfaitaireIsole(enfants: number): number {
  return arrondi2(MONTANT_FORFAITAIRE_BASE * (COEF_ISOLE + COEF_ISOLE_ENFANT * enfants));
}

/** Bonification individuelle pour un salaire mensuel moyen donné (interpolation linéaire indicative). */
export function bonification(salaireMensuel: number): number {
  if (salaireMensuel <= BONIF_SEUIL) return 0;
  if (salaireMensuel >= BONIF_PLAFOND) return BONIF_MAX;
  return arrondi2(((salaireMensuel - BONIF_SEUIL) / (BONIF_PLAFOND - BONIF_SEUIL)) * BONIF_MAX);
}

/** Forfait logement du foyer selon le nombre de personnes. */
export function forfaitLogement(nbPersonnes: number): number {
  const i = Math.min(Math.max(nbPersonnes, 1), 3) - 1;
  return arrondi2(FORFAIT_LOGEMENT[i]);
}

export interface EntreePrime {
  couple: boolean;
  parentIsole: boolean;
  salaire: number; // salaire net mensuel du demandeur
  salaireConjoint: number; // salaire net mensuel du conjoint (0 si personne seule)
  enfants: number; // nombre d'enfants à charge
  aideLogement: boolean; // aide au logement, propriétaire ou hébergé gratuitement
}

export interface ResultatPrime {
  ok: boolean;
  erreur?: string;
  prime: number; // prime d'activité mensuelle estimée (0 si non versée)
  versee: boolean;
  montantForfaitaire: number;
  partRevenus: number; // 59,85 % des revenus d'activité
  bonifications: number;
  ressources: number; // revenus d'activité pris en compte
  forfait: number; // forfait logement déduit
  nbPersonnes: number;
}

const MAX_SALAIRE = 20000;
const MAX_ENFANTS = 10;

export function estimerPrime(e: EntreePrime): ResultatPrime {
  const vide: ResultatPrime = {
    ok: false,
    prime: 0,
    versee: false,
    montantForfaitaire: 0,
    partRevenus: 0,
    bonifications: 0,
    ressources: 0,
    forfait: 0,
    nbPersonnes: 0,
  };

  const enfants = Math.round(e.enfants);
  if (!(enfants >= 0 && enfants <= MAX_ENFANTS)) {
    return { ...vide, erreur: `Indiquez un nombre d'enfants entre 0 et ${MAX_ENFANTS}.` };
  }
  const salaire = e.salaire;
  const salaireConjoint = e.couple ? e.salaireConjoint : 0;
  if (!(salaire >= 0 && salaire <= MAX_SALAIRE) || !(salaireConjoint >= 0 && salaireConjoint <= MAX_SALAIRE)) {
    return { ...vide, erreur: "Indiquez des salaires mensuels valides (0 à 20 000 €)." };
  }

  const revenus = salaire + salaireConjoint;
  if (revenus <= 0) {
    return {
      ...vide,
      erreur:
        "La prime d'activité suppose des revenus professionnels : indiquez au moins un salaire mensuel supérieur à 0.",
    };
  }

  const nbPersonnes = 1 + (e.couple ? 1 : 0) + enfants;
  const parentIsole = e.parentIsole && !e.couple;
  const montantForfaitaire = parentIsole
    ? montantForfaitaireIsole(enfants)
    : montantForfaitaireFoyer(e.couple, enfants);

  const partRevenus = arrondi2(TAUX_REVENUS * revenus);
  const bonifications = arrondi2(bonification(salaire) + (e.couple ? bonification(salaireConjoint) : 0));
  const forfait = e.aideLogement ? forfaitLogement(nbPersonnes) : 0;

  // prime = (MF + 59,85 % revenus + bonifications) − ressources (revenus d'activité) − forfait logement
  const brut = montantForfaitaire + partRevenus + bonifications - revenus - forfait;
  const prime = brut >= MONTANT_MINI ? arrondi2(brut) : 0;

  return {
    ok: true,
    prime,
    versee: prime > 0,
    montantForfaitaire,
    partRevenus,
    bonifications,
    ressources: arrondi2(revenus),
    forfait,
    nbPersonnes,
  };
}

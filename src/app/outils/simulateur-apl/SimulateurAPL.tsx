"use client";

import { useState, useMemo } from "react";

function formatEuro(n: number): string {
  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

type Situation = "celibataire" | "couple" | "couple-avec-enfants";
type Zone = "zone-1" | "zone-2" | "zone-3";
type TypeLogement = "location" | "colocation" | "foyer";

// Barème location en métropole au 1er octobre 2026 (arrêté du 27 septembre 2019 modifié par
// l'arrêté du 28 septembre 2026 : +1,15 %) et formule des art. D823-16 et D823-17 du CCH :
// aide = L + C − Pp − minoration forfaitaire, avec Pp = P0 + Tp × (R − R0)
const PLAFONDS_LOYER: Record<Zone, { seul: number; couple: number; avecUnePac: number; parPacSupp: number }> = {
  "zone-1": { seul: 336.97, couple: 406.4, avecUnePac: 459.32, parPacSupp: 66.65 },
  "zone-2": { seul: 293.68, couple: 359.47, avecUnePac: 404.49, parPacSupp: 58.88 },
  "zone-3": { seul: 275.25, couple: 333.67, avecUnePac: 374.13, parPacSupp: 53.62 },
};
const COEF_COLOCATION = 0.75; // plafonds fixés à 75 % en colocation (art. 16)

const CHARGE_BASE = 61.29; // forfait charges isolé ou couple sans personne à charge (art. 9)
const CHARGE_PAR_PERSONNE = 13.9; // par personne à charge
const SEUIL_NON_VERSEMENT = 10; // allocations de logement (ALS, ALF) ; 0 € pour l'APL (art. 12)
const PLANCHER_PARTICIPATION = 40.01; // participation minimale P0 (art. 13)
const TAUX_P0 = 0.085; // P0 = max(8,5 % × (L + C), 40,01 €)
const MINORATION_FORFAITAIRE = 5; // art. 11

// Loyer de référence LR (art. 14)
const LOYER_REFERENCE = { seul: 293.68, couple: 359.47, avecUnePac: 404.49, parPacSupp: 58.88 };
// Taux TF en % selon le nombre de personnes à charge (art. 14)
const TF_PAC = [2.7, 2.38, 2.01, 1.85, 1.79, 1.73];
// Abattement forfaitaire R0 annuel (art. 15)
const R0_PAC = [8947, 9148, 9498, 9851, 10202, 10554];

function getPlafondLoyer(zone: Zone, couple: boolean, pac: number): number {
  const p = PLAFONDS_LOYER[zone];
  if (pac === 0) return couple ? p.couple : p.seul;
  return p.avecUnePac + (pac - 1) * p.parPacSupp;
}

function getChargesForfaitaires(pac: number): number {
  return CHARGE_BASE + pac * CHARGE_PAR_PERSONNE;
}

function getLoyerReference(couple: boolean, pac: number): number {
  if (pac === 0) return couple ? LOYER_REFERENCE.couple : LOYER_REFERENCE.seul;
  return LOYER_REFERENCE.avecUnePac + (pac - 1) * LOYER_REFERENCE.parPacSupp;
}

function getTF(couple: boolean, pac: number): number {
  if (pac === 0) return couple ? 3.15 : 2.83;
  if (pac <= 6) return TF_PAC[pac - 1];
  return TF_PAC[5] - 0.06 * (pac - 6);
}

function getR0(couple: boolean, pac: number): number {
  if (pac === 0) return couple ? 7501 : 5235;
  if (pac <= 6) return R0_PAC[pac - 1];
  return R0_PAC[5] + 346 * (pac - 6);
}

function getTL(loyerEligible: number, loyerReference: number): number {
  // RL = L / LR en %, arrondi à deux décimales ; TL en %, arrondi à la troisième décimale
  const rl = Math.round((loyerEligible / loyerReference) * 10000) / 100;
  let tl = 0;
  if (rl >= 75) tl = 0.45 * 0.3 + 0.68 * ((rl - 75) / 100);
  else if (rl >= 45) tl = 0.45 * ((rl - 45) / 100);
  return Math.round(tl * 1000) / 1000;
}

export default function SimulateurAPL() {
  const [situation, setSituation] = useState<Situation>("celibataire");
  const [enfants, setEnfants] = useState<string>("0");
  const [loyer, setLoyer] = useState<string>("600");
  const [zone, setZone] = useState<Zone>("zone-2");
  const [revenus, setRevenus] = useState<string>("1500");
  const [typeLogement, setTypeLogement] = useState<TypeLogement>("location");

  const loyerNum = parseFloat(loyer.replace(/\s/g, "").replace(",", ".")) || 0;
  const revenusNum = parseFloat(revenus.replace(/\s/g, "").replace(",", ".")) || 0;
  const enfantsNum = Math.min(10, Math.max(0, parseInt(enfants.replace(/\s/g, ""), 10) || 0));

  const result = useMemo(() => {
    if (loyerNum <= 0 || revenusNum < 0) return null;

    const couple = situation !== "celibataire";
    const pac = situation === "couple-avec-enfants" ? enfantsNum : 0;

    const plafond =
      getPlafondLoyer(zone, couple, pac) * (typeLogement === "colocation" ? COEF_COLOCATION : 1);
    const loyerPrisEnCompte = Math.min(loyerNum, plafond);
    const chargesForfaitaires = getChargesForfaitaires(pac);
    const loyerReference = loyerPrisEnCompte + chargesForfaitaires;

    // Participation personnelle : Pp = P0 + Tp × (R − R0), R = ressources annuelles arrondies à la centaine supérieure
    const ressources = Math.ceil((revenusNum * 12) / 100) * 100;
    const p0 = Math.max(TAUX_P0 * loyerReference, PLANCHER_PARTICIPATION);
    const tp = (getTF(couple, pac) + getTL(loyerPrisEnCompte, getLoyerReference(couple, pac))) / 100;
    const participationPersonnelle = p0 + tp * Math.max(0, ressources - getR0(couple, pac));

    let apl = loyerReference - participationPersonnelle - MINORATION_FORFAITAIRE;
    apl = Math.max(0, Math.min(apl, loyerNum));

    // Seuil de non-versement
    if (apl < SEUIL_NON_VERSEMENT) {
      apl = 0;
    }

    const economieAnnuelle = apl * 12;

    return {
      plafond,
      loyerPrisEnCompte,
      chargesForfaitaires,
      loyerReference,
      participationPersonnelle,
      apl,
      economieAnnuelle,
    };
  }, [loyerNum, revenusNum, enfantsNum, zone, situation, typeLogement]);

  return (
    <div className="space-y-8">
      {/* --------------- Formulaire --------------- */}
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          Simulateur APL (Aide Personnalisée au Logement)
        </h2>

        {/* Situation */}
        <div className="mb-5">
          <label
            htmlFor="situation"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Situation familiale
          </label>
          <select
            id="situation"
            value={situation}
            onChange={(e) => setSituation(e.target.value as Situation)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
          >
            <option value="celibataire">Célibataire</option>
            <option value="couple">Couple sans enfant</option>
            <option value="couple-avec-enfants">Couple avec enfant(s)</option>
          </select>
        </div>

        {/* Nombre d'enfants */}
        {(situation === "couple-avec-enfants") && (
          <div className="mb-5">
            <label
              htmlFor="enfants"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Nombre d&apos;enfants à charge
            </label>
            <div className="relative">
              <input
                id="enfants"
                type="number"
                inputMode="numeric"
                min="0"
                max="10"
                value={enfants}
                onChange={(e) => setEnfants(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="Ex : 2"
              />
            </div>
          </div>
        )}

        {/* Loyer mensuel */}
        <div className="mb-5">
          <label
            htmlFor="loyer"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Loyer mensuel hors charges
          </label>
          <div className="relative">
            <input
              id="loyer"
              type="text"
              inputMode="decimal"
              value={loyer}
              onChange={(e) => setLoyer(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition pr-10"
              placeholder="Ex : 600"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
              &euro;
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Montant du loyer hors charges, tel qu&apos;indiqué sur votre bail.
          </p>
        </div>

        {/* Zone */}
        <div className="mb-5">
          <label
            htmlFor="zone"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Zone géographique
          </label>
          <select
            id="zone"
            value={zone}
            onChange={(e) => setZone(e.target.value as Zone)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
          >
            <option value="zone-1">Zone 1 — Paris et communes limitrophes</option>
            <option value="zone-2">Zone 2 — Agglomérations de plus de 100 000 habitants</option>
            <option value="zone-3">Zone 3 — Reste de la France</option>
          </select>
        </div>

        {/* Revenus */}
        <div className="mb-5">
          <label
            htmlFor="revenus"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Revenus mensuels nets du foyer
          </label>
          <div className="relative">
            <input
              id="revenus"
              type="text"
              inputMode="decimal"
              value={revenus}
              onChange={(e) => setRevenus(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition pr-10"
              placeholder="Ex : 1500"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
              &euro;
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Total des revenus nets mensuels de l&apos;ensemble du foyer (salaires, allocations, etc.).
          </p>
        </div>

        {/* Type de logement */}
        <div className="mb-5">
          <label
            htmlFor="typeLogement"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Type de logement
          </label>
          <select
            id="typeLogement"
            value={typeLogement}
            onChange={(e) => setTypeLogement(e.target.value as TypeLogement)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
          >
            <option value="location">Location</option>
            <option value="colocation">Colocation</option>
            <option value="foyer">Foyer (résidence, FJT, CROUS...)</option>
          </select>
        </div>
      </div>

      {/* --------------- Resultats --------------- */}
      {result && (
        <div className="panel p-6 md:p-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Résultat de la simulation
          </h3>

          {/* Montant principal */}
          <div className="bg-blue-600 text-white rounded-xl p-5 mb-6 text-center">
            <p className="text-sm opacity-90 mb-1">Estimation APL mensuelle</p>
            <p className="text-3xl font-bold">
              {result.apl > 0 ? (
                <>{formatEuro(result.apl)}&nbsp;&euro; / mois</>
              ) : (
                "Pas d\u0027APL estimée"
              )}
            </p>
          </div>

          {/* Detail du calcul */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Loyer pris en compte
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {formatEuro(result.loyerPrisEnCompte)}&nbsp;&euro;
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Plafond zone : {formatEuro(result.plafond)} &euro;
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Charges forfaitaires
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {formatEuro(result.chargesForfaitaires)}&nbsp;&euro;
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Participation personnelle
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {formatEuro(result.participationPersonnelle)}&nbsp;&euro;
              </p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-1">
                Montant APL
              </p>
              <p className="text-2xl font-bold text-blue-700">
                {formatEuro(result.apl)}&nbsp;&euro;
              </p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center sm:col-span-2">
              <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-1">
                Économie annuelle estimée
              </p>
              <p className="text-2xl font-bold text-blue-700">
                {formatEuro(result.economieAnnuelle)}&nbsp;&euro;
              </p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="text-sm text-amber-800">
              <span className="font-semibold">Estimation indicative :</span>{" "}
              ce simulateur applique la formule et le barème location en vigueur au 1er octobre 2026 (métropole), sans la dégressivité appliquée aux loyers très élevés ni les règles propres aux foyers et aux étudiants.
              Le montant réel de votre APL peut varier en fonction de votre situation
              exacte. Pour une simulation officielle, rendez-vous sur{" "}
              <a
                href="https://www.caf.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-medium text-amber-900 hover:text-amber-700"
              >
                caf.fr
              </a>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

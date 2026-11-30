"use client";

import { useState, useMemo } from "react";
import ShareResult from "@/components/ShareResult";

type Situation = "celibataire" | "marie" | "veuf";

// Barème 2026 (revenus 2025) — loi n° 2026-103 du 19 février 2026 de finances pour 2026
const TRANCHES = [
  { min: 0, max: 11600, taux: 0 },
  { min: 11601, max: 29579, taux: 0.11 },
  { min: 29580, max: 84577, taux: 0.30 },
  { min: 84578, max: 181917, taux: 0.41 },
  { min: 181918, max: Infinity, taux: 0.45 },
];

const TRANCHES_LABELS = [
  "0 - 11 600 €",
  "11 601 - 29 579 €",
  "29 580 - 84 577 €",
  "84 578 - 181 917 €",
  "Plus de 181 917 €",
];

function formatEuro(n: number): string {
  return n.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatPercent(n: number): string {
  return n.toLocaleString("fr-FR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

function calculerImpotParTranche(quotient: number) {
  const details: { tranche: string; taux: number; base: number; impot: number }[] = [];
  let impotTotal = 0;
  let tmi = 0;

  for (let i = 0; i < TRANCHES.length; i++) {
    const { min, max, taux } = TRANCHES[i];
    if (quotient < min) {
      details.push({
        tranche: TRANCHES_LABELS[i],
        taux: taux * 100,
        base: 0,
        impot: 0,
      });
      continue;
    }

    const plafond = Math.min(quotient, max);
    const base = plafond - min + (i === 0 ? 0 : 1);
    const impotTranche = base * taux;

    if (base > 0 && taux > 0) {
      tmi = taux * 100;
    }

    details.push({
      tranche: TRANCHES_LABELS[i],
      taux: taux * 100,
      base: Math.max(0, base),
      impot: Math.max(0, impotTranche),
    });

    impotTotal += Math.max(0, impotTranche);
  }

  return { details, impotTotal, tmi };
}

// Paramètres 2026 (revenus 2025) — art. 197 du CGI, loi de finances 2026 ; service-public F1419, F34328, F2705
const PLAFOND_DEMI_PART = 1807; // avantage maximal par demi-part au-delà des parts de base
const PLAFOND_PARENT_ISOLE = 4262; // avantage maximal pour la part du 1er enfant d'un parent isolé (case T)
const DECOTE = { seul: { seuil: 1982, forfait: 897 }, couple: { seuil: 3277, forfait: 1483 }, taux: 0.4525 };
const SEUIL_RECOUVREMENT = 61; // impôt non mis en recouvrement en dessous de 61 €

function calculerParts(situation: Situation, enfants: number, parentIsole: boolean): number {
  // Veuf(ve) avec au moins un enfant à charge : même nombre de parts qu'un couple (art. 194 CGI)
  let parts = situation === "marie" || (situation === "veuf" && enfants >= 1) ? 2 : 1;
  if (enfants >= 1) parts += 0.5;
  if (enfants >= 2) parts += 0.5;
  if (enfants >= 3) parts += enfants - 2; // 1 part par enfant à partir du 3e
  // Parent isolé (case T) : demi-part supplémentaire
  if (situation === "celibataire" && enfants >= 1 && parentIsole) parts += 0.5;
  return parts;
}

function impotBareme(revenu: number, parts: number): number {
  return calculerImpotParTranche(revenu / parts).impotTotal * parts;
}

/** Impôt 2026 : barème → plafonnement du quotient familial → décote → seuil de recouvrement. */
export function calculerImpot(revenu: number, situation: Situation, enfants: number, parentIsole: boolean) {
  const parts = calculerParts(situation, enfants, parentIsole);
  const quotient = parts > 0 ? revenu / parts : 0;
  const { details, impotTotal: impotParPart, tmi } = calculerImpotParTranche(quotient);
  const impotAvecQF = impotParPart * parts;

  // Plafonnement : l'avantage dû aux demi-parts au-delà de 1 part (2 pour un couple) est limité
  const partsBase = situation === "marie" ? 2 : 1;
  const demiParts = Math.max(0, Math.round((parts - partsBase) * 2));
  let plafond = demiParts * PLAFOND_DEMI_PART;
  if (situation === "celibataire" && enfants >= 1 && parentIsole) {
    // la part du 1er enfant (2 demi-parts) est plafonnée globalement à 4 262 €
    plafond = PLAFOND_PARENT_ISOLE + Math.max(0, demiParts - 2) * PLAFOND_DEMI_PART;
  }
  const impotReference = impotBareme(revenu, partsBase);
  const plafonnement = Math.max(0, impotReference - impotAvecQF - plafond);
  const impotBrut = impotAvecQF + plafonnement;

  // Décote (imposition commune pour un couple marié ou pacsé)
  const d = situation === "marie" ? DECOTE.couple : DECOTE.seul;
  const decote = impotBrut > 0 && impotBrut <= d.seuil ? Math.min(impotBrut, Math.max(0, d.forfait - DECOTE.taux * impotBrut)) : 0;

  const impotCalcule = Math.max(0, impotBrut - decote);
  const nonRecouvre = impotCalcule > 0 && impotCalcule < SEUIL_RECOUVREMENT;
  const impotNet = nonRecouvre ? 0 : Math.round(impotCalcule);

  return {
    parts,
    quotient,
    details,
    tmi,
    impotAvecQF: Math.round(impotAvecQF),
    plafonnement: Math.round(plafonnement),
    impotBrut: Math.round(impotBrut),
    decote: Math.round(decote),
    impotCalcule: Math.round(impotCalcule),
    nonRecouvre,
    impotNet,
  };
}

export default function SimulateurImpot() {
  const [revenu, setRevenu] = useState<string>("35000");
  const [situation, setSituation] = useState<Situation>("celibataire");
  const [enfants, setEnfants] = useState<number>(0);
  const [parentIsole, setParentIsole] = useState<boolean>(true);

  const revenuNum = parseFloat(revenu.replace(/\s/g, "").replace(",", ".")) || 0;

  const result = useMemo(() => {
    const r = calculerImpot(revenuNum, situation, enfants, parentIsole);
    const impotTotal = r.impotNet;
    const tauxMoyen = revenuNum > 0 ? (impotTotal / revenuNum) * 100 : 0;
    const revenuNetAnnuel = revenuNum - impotTotal;
    return { ...r, impotTotal, tauxMoyen, revenuNetAnnuel, revenuNetMensuel: revenuNetAnnuel / 12 };
  }, [revenuNum, situation, enfants, parentIsole]);
  const parts = result.parts;
  const showParentIsole = situation === "celibataire" && enfants >= 1;

  return (
    <div className="space-y-8">
      {/* --------------- Formulaire --------------- */}
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          Simulateur d&apos;impôt sur le revenu
        </h2>

        {/* Revenu net imposable */}
        <div className="mb-5">
          <label
            htmlFor="revenu"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Revenu net imposable annuel
          </label>
          <div className="relative">
            <input
              id="revenu"
              type="text"
              inputMode="decimal"
              value={revenu}
              onChange={(e) => setRevenu(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition pr-10"
              placeholder="Ex : 35000"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
              &euro;
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Montant figurant sur votre avis d&apos;imposition ou fiche de paie
            (revenu après abattement de 10 %).
          </p>
        </div>

        {/* Situation familiale */}
        <div className="mb-5">
          <span className="block text-sm font-medium text-gray-700 mb-2">
            Situation familiale
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {([
              { value: "celibataire" as Situation, label: "Célibataire" },
              { value: "marie" as Situation, label: "Marié / Pacsé" },
              { value: "veuf" as Situation, label: "Veuf(ve)" },
            ]).map((s) => (
              <button
                key={s.value}
                onClick={() => setSituation(s.value)}
                className={`rounded-lg py-3 text-sm font-semibold transition ${
                  situation === s.value
                    ? "bg-blue-600 text-white shadow"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Nombre d'enfants */}
        <div className="mb-5">
          <label
            htmlFor="enfants"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nombre d&apos;enfants à charge
          </label>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setEnfants(Math.max(0, enfants - 1))}
              className="w-12 h-12 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-xl font-bold transition"
              aria-label="Retirer un enfant"
            >
              -
            </button>
            <span className="text-2xl font-bold text-gray-900 w-12 text-center">
              {enfants}
            </span>
            <button
              onClick={() => setEnfants(enfants + 1)}
              className="w-12 h-12 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-xl font-bold transition"
              aria-label="Ajouter un enfant"
            >
              +
            </button>
          </div>
        </div>

        {showParentIsole && (
          <label className="mb-5 flex items-start gap-3 rounded-xl border border-[var(--line-strong)] bg-white p-4 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4"
              checked={parentIsole}
              onChange={(e) => setParentIsole(e.target.checked)}
            />
            <span>
              <span className="font-semibold text-gray-800">Je vis seul(e) avec mes enfants (case T)</span>
              <span className="block text-gray-500">
                Parent isolé : demi-part supplémentaire. À décocher si vous vivez en couple sans être marié(e) ou pacsé(e).
              </span>
            </span>
          </label>
        )}

        {/* Parts fiscales */}
        <div className="bg-blue-50 rounded-xl p-4">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Nombre de parts fiscales :</span>{" "}
            <span className="text-lg font-bold">{parts}</span>
            <span className="text-blue-600 ml-2">
              (quotient familial : {formatEuro(result.quotient)} &euro;)
            </span>
          </p>
        </div>
      </div>

      {/* --------------- Resultats --------------- */}
      <div className="panel p-6 md:p-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          Résultat de la simulation
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
              Impôt sur le revenu
            </p>
            <p className="text-2xl font-bold text-gray-900">
              {formatEuro(result.impotTotal)}&nbsp;&euro;
            </p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
              Revenu net mensuel après impôt
            </p>
            <p className="text-2xl font-bold text-gray-900">
              {formatEuro(result.revenuNetMensuel)}&nbsp;&euro;
            </p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-1">
              Taux marginal (TMI)
            </p>
            <p className="text-2xl font-bold text-blue-700">
              {formatPercent(result.tmi)}&nbsp;%
            </p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-1">
              Taux moyen d&apos;imposition
            </p>
            <p className="text-2xl font-bold text-blue-700">
              {formatPercent(result.tauxMoyen)}&nbsp;%
            </p>
          </div>
        </div>

        {/* Summary card */}
        <div className="bg-blue-600 text-white rounded-xl p-5">
          <p className="text-sm opacity-90 mb-1">
            Revenu net imposable : {formatEuro(revenuNum)} &euro; / an
            &mdash; {parts} part{parts > 1 ? "s" : ""} fiscale{parts > 1 ? "s" : ""}
          </p>
          <p className="text-2xl font-bold">
            Impôt : {formatEuro(result.impotTotal)} &euro; / an soit{" "}
            {formatEuro(result.impotTotal / 12)} &euro; / mois
          </p>
        </div>
        {result.nonRecouvre && (
          <p className="mt-4 text-sm text-gray-600">
            L&apos;impôt calculé ({formatEuro(result.impotCalcule)} €) est inférieur à 61 € : il n&apos;est pas mis en
            recouvrement.
          </p>
        )}
        <p className="mt-4 text-xs leading-relaxed text-gray-500">
          Barème 2026 (revenus 2025), plafonnement du quotient familial et décote inclus. Réductions et crédits d&apos;impôt
          (dons, emploi à domicile, garde d&apos;enfants…) non pris en compte. Cas particuliers (veuf avec enfants, pensions
          alimentaires, revenus exceptionnels) : résultat indicatif.
        </p>
      </div>

      {revenuNum > 0 && (
        <ShareResult
          toolName="Simulateur impôt sur le revenu"
          result={`Impôt : ${formatEuro(result.impotTotal)} € / an`}
          details={`Revenu : ${formatEuro(revenuNum)} € | ${parts} part${parts > 1 ? "s" : ""} | TMI : ${formatPercent(result.tmi)} % | Taux moyen : ${formatPercent(result.tauxMoyen)} %`}
          toolSlug="simulateur-impot-revenu"
        />
      )}

      {/* --------------- Detail par tranche --------------- */}
      <div className="panel p-6 md:p-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          Détail du calcul par tranche
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Calcul effectué sur le quotient familial ({formatEuro(result.quotient)} &euro;),
          puis multiplié par {parts} part{parts > 1 ? "s" : ""}.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-gray-600 whitespace-nowrap">
                  Tranche
                </th>
                <th className="text-right py-3 px-2 font-semibold text-gray-600 whitespace-nowrap">
                  Taux
                </th>
                <th className="text-right py-3 px-2 font-semibold text-gray-600 whitespace-nowrap">
                  Assiette
                </th>
                <th className="text-right py-3 px-2 font-semibold text-gray-600 whitespace-nowrap">
                  Impôt
                </th>
              </tr>
            </thead>
            <tbody>
              {result.details.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-gray-100 transition ${
                    row.base > 0 && row.taux > 0
                      ? "bg-blue-50/50"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <td className="py-3 px-2 font-medium text-gray-800 whitespace-nowrap">
                    {row.tranche}
                  </td>
                  <td className="py-3 px-2 text-right text-gray-700 whitespace-nowrap">
                    {row.taux} %
                  </td>
                  <td className="py-3 px-2 text-right text-gray-700 whitespace-nowrap">
                    {formatEuro(row.base)}&nbsp;&euro;
                  </td>
                  <td className="py-3 px-2 text-right text-blue-600 font-semibold whitespace-nowrap">
                    {formatEuro(row.impot)}&nbsp;&euro;
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-gray-300">
                <td
                  colSpan={3}
                  className="py-3 px-2 font-bold text-gray-800 text-right whitespace-nowrap"
                >
                  Impôt par part :
                </td>
                <td className="py-3 px-2 text-right font-bold text-blue-700 whitespace-nowrap">
                  {formatEuro(
                    result.details.reduce((sum, r) => sum + r.impot, 0)
                  )}
                  &nbsp;&euro;
                </td>
              </tr>
              <tr>
                <td colSpan={3} className="py-3 px-2 font-semibold text-gray-800 text-right whitespace-nowrap">
                  × {parts} part{parts > 1 ? "s" : ""} = impôt selon le barème :
                </td>
                <td className="py-3 px-2 text-right font-semibold text-gray-800 whitespace-nowrap">
                  {formatEuro(result.impotAvecQF)}&nbsp;&euro;
                </td>
              </tr>
              {result.plafonnement > 0 && (
                <tr>
                  <td colSpan={3} className="py-3 px-2 text-gray-700 text-right">
                    + plafonnement du quotient familial (avantage limité à {formatEuro(1807)} € par demi-part)
                  </td>
                  <td className="py-3 px-2 text-right text-gray-800 whitespace-nowrap">
                    +{formatEuro(result.plafonnement)}&nbsp;&euro;
                  </td>
                </tr>
              )}
              {result.decote > 0 && (
                <tr>
                  <td colSpan={3} className="py-3 px-2 text-gray-700 text-right">
                    − décote (impôt brut inférieur à {situation === "marie" ? "3 277" : "1 982"} €)
                  </td>
                  <td className="py-3 px-2 text-right text-gray-800 whitespace-nowrap">
                    −{formatEuro(result.decote)}&nbsp;&euro;
                  </td>
                </tr>
              )}
              <tr className="border-t-2 border-gray-300">
                <td colSpan={3} className="py-3 px-2 font-bold text-gray-800 text-right whitespace-nowrap">
                  Impôt net :
                </td>
                <td className="py-3 px-2 text-right font-bold text-blue-700 text-lg whitespace-nowrap">
                  {formatEuro(result.impotTotal)}&nbsp;&euro;
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

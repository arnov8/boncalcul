"use client";

import { useState, useMemo } from "react";
import ShareResult from "@/components/ShareResult";

type Statut = "non-cadre" | "cadre";

// Paramètres 2026 (URSSAF, Agirc-Arrco)
// SMIC mensuel brut au 1er janvier 2026 (12,02 €/h) : c'est la valeur retenue toute l'année 2026
// pour la réduction générale dégressive unique (RGDU), dans la limite de 3 SMIC.
const SMIC_MENSUEL_1ER_JANVIER_2026 = 1823.03;
const PASS_MENSUEL = 4005; // plafond mensuel de la Sécurité sociale 2026
// RGDU, entreprise de 50 salariés et plus : T min 0,0200, T delta 0,3821, P 1,75
const RGDU_TMIN = 0.02;
const RGDU_TDELTA = 0.3821;
const RGDU_P = 1.75;

function formatEuro(n: number): string {
  return n.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatPct(n: number): string {
  return n.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatTaux(n: number): string {
  return n.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 3,
  });
}

interface ChargeDetail {
  label: string;
  taux: number;
  montant: number;
}

/** Coût employeur 2026 (fonction pure, réutilisée par l'infographie). */
export function calculerCoutSalarie(brut: number, statut: Statut) {
    if (brut <= 0) return null;

    const trancheA = Math.min(brut, PASS_MENSUEL); // tranche 1 (jusqu'au plafond)
    const trancheB = Math.max(Math.min(brut, 8 * PASS_MENSUEL) - PASS_MENSUEL, 0); // tranche 2

    const charges: ChargeDetail[] = [];
    const add = (label: string, taux: number, base: number) =>
      charges.push({ label, taux, montant: base * (taux / 100) });

    // Taux de droit commun 2026 (les taux réduits maladie 7 % et allocations
    // familiales 3,45 % ne concernent plus que certains employeurs depuis 2026)
    add("Sécurité sociale maladie", 13, brut);
    add("Vieillesse plafonnée", 8.55, trancheA);
    add("Vieillesse déplafonnée", 2.11, brut);
    add("Allocations familiales", 5.25, brut);
    // Taux AT/MP : variable selon l'entreprise (notifié par la Carsat), hypothèse
    add("Accidents du travail", 1.5, brut);
    add("FNAL (50 salariés et plus)", 0.5, brut);
    add("Chômage", 4.0, brut);
    add("AGS (garantie des salaires)", 0.25, brut);
    add("Retraite complémentaire Agirc-Arrco (T1)", 4.72, trancheA);
    add("CEG (T1)", 1.29, trancheA);
    if (trancheB > 0) {
      add("Retraite complémentaire Agirc-Arrco (T2)", 12.95, trancheB);
      add("CEG (T2)", 1.62, trancheB);
      add("CET", 0.21, trancheA + trancheB);
    }

    // Cadre : prévoyance obligatoire (1,50 % sur la tranche 1) et Apec
    const prevoyanceCadre = statut === "cadre" ? trancheA * 0.015 : 0;
    if (statut === "cadre") {
      add("Prévoyance cadre", 1.5, trancheA);
      add("Apec", 0.036, Math.min(brut, 4 * PASS_MENSUEL));
    }

    // Mutuelle (forfait) et forfait social de 8 % sur les contributions patronales
    // de mutuelle et de prévoyance (entreprises de 11 salariés et plus)
    const MUTUELLE_EMPLOYEUR = 50;
    charges.push({
      label: "Mutuelle (part employeur)",
      taux: 0,
      montant: MUTUELLE_EMPLOYEUR,
    });
    charges.push({
      label: "Forfait social sur mutuelle et prévoyance (8 %)",
      taux: 0,
      montant: (MUTUELLE_EMPLOYEUR + prevoyanceCadre) * 0.08,
    });

    add("Contribution solidarité autonomie (CSA)", 0.3, brut);
    add("Contribution au dialogue social", 0.016, brut);
    add("Formation professionnelle (11 salariés et plus)", 1.0, brut);
    add("Taxe d\u2019apprentissage", 0.68, brut);
    add("Effort de construction (PEEC, 50 salariés et plus)", 0.45, brut);

    // Réduction générale dégressive unique (RGDU), salaires inférieurs à 3 SMIC
    if (brut < 3 * SMIC_MENSUEL_1ER_JANVIER_2026) {
      const coefficient = Math.min(
        RGDU_TMIN +
          RGDU_TDELTA *
            Math.pow(0.5 * ((3 * SMIC_MENSUEL_1ER_JANVIER_2026) / brut - 1), RGDU_P),
        RGDU_TMIN + RGDU_TDELTA,
      );
      charges.push({
        label: "Réduction générale dégressive (RGDU)",
        taux: -coefficient * 100,
        montant: -coefficient * brut,
      });
    }

    const totalCharges = charges.reduce((sum, c) => sum + c.montant, 0);
    const coutTotal = brut + totalCharges;
    const ratio = brut > 0 ? coutTotal / brut : 0;

    return { brut, charges, totalCharges, coutTotal, ratio };
}

export default function CoutSalarie() {
  const [statut, setStatut] = useState<Statut>("non-cadre");
  const [salaireBrut, setSalaireBrut] = useState<string>("2 500");

  const parseInput = (val: string) =>
    parseFloat(val.replace(/\s/g, "").replace(",", ".")) || 0;

  const resultats = useMemo(() => calculerCoutSalarie(parseInput(salaireBrut), statut), [salaireBrut, statut]);

  return (
    <div className="space-y-8">
      {/* --------------- Formulaire --------------- */}
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          Calculateur du coût d&apos;un salarié pour l&apos;employeur
        </h2>

        {/* Toggle statut */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Statut du salarié
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setStatut("non-cadre")}
              className={`flex-1 rounded-lg py-3 text-sm font-semibold transition ${
                statut === "non-cadre"
                  ? "bg-blue-600 text-white shadow"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Non-cadre
            </button>
            <button
              onClick={() => setStatut("cadre")}
              className={`flex-1 rounded-lg py-3 text-sm font-semibold transition ${
                statut === "cadre"
                  ? "bg-blue-600 text-white shadow"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Cadre
            </button>
          </div>
        </div>

        {/* Salaire brut */}
        <div className="mb-5">
          <label
            htmlFor="salaire-brut"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Salaire brut mensuel (&euro;)
          </label>
          <input
            id="salaire-brut"
            type="text"
            inputMode="decimal"
            value={salaireBrut}
            onChange={(e) => setSalaireBrut(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="Ex : 2 500"
          />
        </div>
      </div>

      {/* --------------- Resultats --------------- */}
      {resultats && (
        <>
          <div className="panel p-6 md:p-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Résultat</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Salaire brut mensuel
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatEuro(resultats.brut)}&nbsp;&euro;
                </p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 text-center">
                <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-1">
                  Total charges patronales
                </p>
                <p className="text-2xl font-bold text-blue-700">
                  {formatEuro(resultats.totalCharges)}&nbsp;&euro;
                </p>
              </div>
            </div>

            {/* Summary card */}
            <div className="bg-blue-600 text-white rounded-xl p-5 mb-6">
              <p className="text-sm opacity-90 mb-1">
                Coût total employeur (&laquo;&nbsp;super brut&nbsp;&raquo;)
              </p>
              <p className="text-2xl font-bold">
                {formatEuro(resultats.coutTotal)}&nbsp;&euro; / mois
              </p>
              <p className="text-sm opacity-90 mt-2">
                Ratio coût / brut : x{formatPct(resultats.ratio)}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Coût annuel employeur
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatEuro(resultats.coutTotal * 12)}&nbsp;&euro;
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Charges annuelles
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatEuro(resultats.totalCharges * 12)}&nbsp;&euro;
                </p>
              </div>
            </div>
          </div>

          <ShareResult
            toolName="Coût salarié employeur"
            result={`Coût total : ${formatEuro(resultats.coutTotal)} € / mois`}
            details={`Brut : ${formatEuro(resultats.brut)} € | Charges patronales : ${formatEuro(resultats.totalCharges)} € | Ratio : x${formatPct(resultats.ratio)} | Statut : ${statut}`}
            toolSlug="cout-salarie-employeur"
          />

          {/* --------------- Detail des charges --------------- */}
          <div className="panel p-6 md:p-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Détail des charges patronales
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2 font-semibold text-gray-600">
                      Charge
                    </th>
                    <th className="text-right py-3 px-2 font-semibold text-gray-600">
                      Taux
                    </th>
                    <th className="text-right py-3 px-2 font-semibold text-gray-600">
                      Montant
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {resultats.charges.map((c, i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >
                      <td className="py-3 px-2 font-medium text-gray-800">
                        {c.label}
                      </td>
                      <td className="py-3 px-2 text-right text-gray-700">
                        {c.taux !== 0 ? `${formatTaux(c.taux)} %` : "Forfait"}
                      </td>
                      <td className="py-3 px-2 text-right text-blue-600 font-semibold">
                        {formatEuro(c.montant)}&nbsp;&euro;
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-gray-300">
                    <td className="py-3 px-2 font-bold text-gray-900">
                      Total charges patronales
                    </td>
                    <td className="py-3 px-2"></td>
                    <td className="py-3 px-2 text-right font-bold text-blue-700">
                      {formatEuro(resultats.totalCharges)}&nbsp;&euro;
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

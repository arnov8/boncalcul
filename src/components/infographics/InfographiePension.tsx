"use client";

import Infographic from "@/components/Infographic";
import { BAREME, MINIMUM_VITAL } from "@/app/outils/calcul-pension-alimentaire/CalculPension";

// Même barème que le calculateur (justice.fr, barème indicatif), une seule source.
const fmt = (n: number, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (n: number) => `${n.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} %`;

export default function InfographiePension() {
  const exempleParEnfant = (2500 - MINIMUM_VITAL) * (BAREME.classique[2] / 100);
  return (
    <Infographic
      title="Pension alimentaire : barème indicatif du ministère de la Justice"
      sourceUrl="https://www.boncalcul.fr/outils/calcul-pension-alimentaire"
      sourceLabel="BonCalcul.fr - Calcul pension alimentaire"
    >
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm">
          <caption className="mb-2 text-xs text-gray-500">Part du revenu (après minimum vital) versée par enfant, selon le mode de résidence</caption>
          <thead>
            <tr className="bg-gray-50">
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600 border-b">Enfants</th>
              <th className="px-3 py-2 text-center text-xs font-semibold text-gray-600 border-b">Droit de visite réduit</th>
              <th className="px-3 py-2 text-center text-xs font-semibold text-gray-600 border-b">Droit de visite classique</th>
              <th className="px-3 py-2 text-center text-xs font-semibold text-gray-600 border-b">Résidence alternée</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <tr key={n} className="border-b border-gray-100">
                <td className="px-3 py-2 font-medium text-gray-700">
                  {n} enfant{n > 1 ? "s" : ""}
                </td>
                <td className="px-3 py-2 text-center font-semibold text-gray-800">{pct(BAREME.reduite[n])}</td>
                <td className="px-3 py-2 text-center font-semibold text-brand-2">{pct(BAREME.classique[n])}</td>
                <td className="px-3 py-2 text-center font-semibold text-gray-800">{pct(BAREME.alternee[n])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-blue-50 rounded-xl p-5 border border-blue-200 mb-6 text-center">
        <p className="text-sm font-semibold text-blue-700 mb-1">Formule</p>
        <p className="text-xs text-blue-600 font-mono">Pension par enfant = (revenu − minimum vital) × taux</p>
        <p className="text-xs text-gray-500 mt-1">
          Minimum vital = RSA pour une personne seule : {fmt(MINIMUM_VITAL)} € depuis le 1er avril 2026
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 text-center">
        <p className="text-sm font-semibold text-gray-700 mb-2">Exemple : revenu de 2 500 €, 2 enfants, droit de visite classique</p>
        <p className="text-xs text-gray-600 mb-2">
          (2 500 − {fmt(MINIMUM_VITAL)}) × {pct(BAREME.classique[2])} = <strong>{fmt(exempleParEnfant)} € par enfant</strong>
        </p>
        <p className="text-lg font-bold text-gray-900">Total : {fmt(exempleParEnfant * 2)} € par mois</p>
      </div>
    </Infographic>
  );
}

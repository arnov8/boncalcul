"use client";

import Infographic from "@/components/Infographic";

export default function InfographieChomage() {
  return (
    <Infographic
      title="Allocation chômage (ARE) : comment est-elle calculée ?"
      sourceUrl="https://www.boncalcul.fr/outils/simulateur-chomage-are"
      sourceLabel="BonCalcul.fr - Simulateur chômage ARE"
    >
      {/* Formule */}
      <div className="bg-blue-50 rounded-xl p-5 border border-blue-200 mb-6 text-center">
        <p className="text-sm font-semibold text-blue-700 mb-2">Deux méthodes de calcul, la plus favorable est retenue</p>
        <div className="grid md:grid-cols-2 gap-3">
          <div className="bg-white rounded-lg p-4 border border-blue-100">
            <p className="text-xs text-gray-500 mb-1">Méthode 1</p>
            <p className="text-sm font-bold text-blue-700">40,4 % du SJR + 13,18 € par jour</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-blue-100">
            <p className="text-xs text-gray-500 mb-1">Méthode 2</p>
            <p className="text-sm font-bold text-blue-700">57 % du SJR</p>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">SJR = Salaire Journalier de Référence</p>
      </div>

      {/* Durée d'indemnisation */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-gray-700 mb-3 text-center">Durée d&apos;indemnisation : 75 % de la durée travaillée, plafonnée selon l&apos;âge</p>
        <div className="space-y-3">
          {[
            { mois: "12 mois travaillés", duree: "274 jours (≈ 9 mois)", pct: 33, color: "bg-blue-300" },
            { mois: "24 mois travaillés, moins de 55 ans", duree: "548 jours (≈ 18 mois, maximum)", pct: 67, color: "bg-blue-500" },
            { mois: "57 ans et plus (36 mois de référence)", duree: "jusqu'à 822 jours (≈ 27 mois)", pct: 100, color: "bg-brand" },
          ].map((row) => (
            <div key={row.mois}>
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span className="font-medium">{row.mois}</span>
                <span className="font-semibold">{row.duree}</span>
              </div>
              <div className="h-7 rounded-lg overflow-hidden bg-gray-200">
                <div className={`${row.color} h-full rounded-lg flex items-center px-3`} style={{ width: `${row.pct}%` }}>
                  <span className="text-xs font-bold text-white">{row.duree}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Example */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
        <p className="text-sm font-semibold text-gray-700 mb-2 text-center">Exemple : salaire brut 2 500 € par mois pendant 24 mois</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="bg-white rounded-lg px-4 py-2 border border-gray-200 text-center">
            <p className="text-xs text-gray-500">SJR</p>
            <p className="text-lg font-bold text-gray-700">82,19 €</p>
          </div>
          <span className="text-xl text-gray-400">&#8594;</span>
          <div className="bg-green-50 rounded-lg px-4 py-2 border border-green-200 text-center">
            <p className="text-xs text-green-600">ARE journalière</p>
            <p className="text-lg font-bold text-green-700">46,85 €</p>
          </div>
          <span className="text-xl text-gray-400">&#8594;</span>
          <div className="bg-green-50 rounded-lg px-4 py-2 border border-green-200 text-center">
            <p className="text-xs text-green-600">ARE mensuelle</p>
            <p className="text-lg font-bold text-green-700">1 405 €</p>
          </div>
        </div>
      </div>
    </Infographic>
  );
}

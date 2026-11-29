"use client";

import Infographic from "@/components/Infographic";

// SMIC horaire brut au 1er janvier de chaque année (métropole), puis montant en vigueur passé par la page
// (lib/smic.ts). 151,67 h/mois.
const historique = [
  { annee: "2022", horaire: 10.57 },
  { annee: "2023", horaire: 11.27 },
  { annee: "2024", horaire: 11.65 },
  { annee: "2025", horaire: 11.88 },
  { annee: "2026", horaire: 12.02 },
];

const fmt = (n: number, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

export default function InfographieSmic({
  horaire,
  mensuel,
  mensuelNet,
  depuis,
}: {
  horaire: number;
  mensuel: number;
  mensuelNet: number;
  depuis: string;
}) {
  const barres = [...historique.map((h) => ({ label: h.annee, mensuel: h.horaire * 151.67 })), { label: "Actuel", mensuel }];
  const max = Math.max(...barres.map((b) => b.mensuel));
  const min = 1500;

  return (
    <Infographic
      title="SMIC : montants en vigueur et évolution"
      sourceUrl="https://www.boncalcul.fr/outils/simulateur-smic"
      sourceLabel="BonCalcul.fr - Simulateur SMIC"
    >
      <p className="mb-4 text-center text-sm text-gray-600">Montants bruts en vigueur {depuis} (35 h par semaine)</p>
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <p className="text-xs text-blue-600 font-medium">Horaire brut</p>
          <p className="text-xl font-bold text-blue-700">{fmt(horaire, 2)} €</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <p className="text-xs text-blue-600 font-medium">Mensuel brut</p>
          <p className="text-xl font-bold text-blue-700">{fmt(mensuel, 2)} €</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <p className="text-xs text-blue-600 font-medium">Annuel brut</p>
          <p className="text-xl font-bold text-blue-700">{fmt(mensuel * 12)} €</p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-6 text-center">
        <p className="text-sm text-gray-700">
          SMIC net mensuel indicatif : <strong>{fmt(mensuelNet, 2)} €</strong> (service-public.fr, avant mutuelle et
          prélèvement à la source)
        </p>
      </div>

      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-700 mb-3 text-center">SMIC mensuel brut au 1er janvier, puis aujourd&apos;hui</p>
        <div className="flex items-end justify-center gap-2 h-40">
          {barres.map((b) => {
            const pct = ((b.mensuel - min) / (max - min)) * 100;
            return (
              <div key={b.label} className="flex flex-col items-center" style={{ width: "15%" }}>
                <span className="text-[10px] font-bold text-gray-700 mb-1">{fmt(b.mensuel)}</span>
                <div className={`w-full rounded-t-lg ${b.label === "Actuel" ? "bg-brand" : "bg-blue-300"}`} style={{ height: `${Math.max(pct, 8)}%` }} />
                <span className="text-[10px] text-gray-500 mt-1">{b.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Infographic>
  );
}

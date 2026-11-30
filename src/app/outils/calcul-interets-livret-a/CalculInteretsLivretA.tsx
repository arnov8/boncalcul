"use client";

import { useMemo, useRef, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import { LIVRETS, MAX_MOUVEMENTS, calculerLivret, type Livret } from "./livret";

const eur = (n: number) =>
  `${n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
const pct = (n: number) => `${n.toLocaleString("fr-FR", { maximumFractionDigits: 3 })} %`;
const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

const champ =
  "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white";
const etiquette = "block text-sm font-medium text-gray-700 mb-1";

type Periode = "2026" | "2025" | "2025-2026";
const PERIODES: { value: Periode; label: string; debut: number; fin: number }[] = [
  { value: "2026", label: "Année 2026", debut: 2026, fin: 2026 },
  { value: "2025", label: "Année 2025", debut: 2025, fin: 2025 },
  { value: "2025-2026", label: "2025 et 2026", debut: 2025, fin: 2026 },
];

interface LigneSaisie {
  id: number;
  date: string;
  type: "depot" | "retrait";
  montant: string;
}

export default function CalculInteretsLivretA() {
  const [livret, setLivret] = useState<Livret>("livret-a");
  const [periode, setPeriode] = useState<Periode>("2026");
  const [solde, setSolde] = useState("5000");
  const [lignes, setLignes] = useState<LigneSaisie[]>([
    { id: 1, date: "2026-03-10", type: "depot", montant: "1500" },
    { id: 2, date: "2026-09-20", type: "retrait", montant: "400" },
  ]);
  const prochainId = useRef(3);

  const p = PERIODES.find((x) => x.value === periode)!;

  const r = useMemo(
    () =>
      calculerLivret(
        livret,
        p.debut,
        p.fin,
        parseNombre(solde || "0"),
        lignes.map((l) => ({ date: l.date, type: l.type, montant: parseNombre(l.montant) })),
      ),
    [livret, p, solde, lignes],
  );

  const maj = (id: number, modif: Partial<LigneSaisie>) =>
    setLignes((ls) => ls.map((l) => (l.id === id ? { ...l, ...modif } : l)));
  const ajouter = () => {
    if (lignes.length >= MAX_MOUVEMENTS) return;
    const id = prochainId.current++;
    setLignes((ls) => [...ls, { id, date: `${p.fin}-06-01`, type: "depot", montant: "100" }]);
  };

  // cumul mensuel pour le tableau détaillé
  const parMois = useMemo(() => {
    const m: { cle: string; libelle: string; q1: number; q2: number; taux: string; productif: number }[] = [];
    for (let i = 0; i + 1 < r.quinzaines.length; i += 2) {
      const a = r.quinzaines[i];
      const b = r.quinzaines[i + 1];
      m.push({
        cle: `${a.annee}-${a.mois}`,
        libelle: `${MOIS[a.mois - 1]} ${a.annee}`,
        q1: a.interets,
        q2: b.interets,
        taux: a.taux === b.taux ? pct(a.taux) : `${pct(a.taux)} / ${pct(b.taux)}`,
        productif: b.soldeProductif,
      });
    }
    return m;
  }, [r.quinzaines]);

  const conf = LIVRETS[livret];

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Calculer les intérêts de votre livret</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label htmlFor="la-livret" className={etiquette}>Livret</label>
            <select id="la-livret" value={livret} onChange={(e) => setLivret(e.target.value as Livret)} className={champ}>
              <option value="livret-a">Livret A (plafond 22 950 €)</option>
              <option value="ldds">LDDS (plafond 12 000 €)</option>
              <option value="lep">LEP (plafond 10 000 €)</option>
            </select>
          </div>
          <div>
            <label htmlFor="la-periode" className={etiquette}>Période</label>
            <select id="la-periode" value={periode} onChange={(e) => setPeriode(e.target.value as Periode)} className={champ}>
              {PERIODES.map((x) => (
                <option key={x.value} value={x.value}>{x.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="la-solde" className={etiquette}>Solde au 1er janvier {p.debut} (€)</label>
            <input id="la-solde" type="text" inputMode="decimal" value={solde} onChange={(e) => setSolde(e.target.value)} className={champ} />
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3">
            Versements et retraits ({lignes.length}/{MAX_MOUVEMENTS})
          </legend>
          <div className="space-y-3">
            {lignes.map((l, i) => (
              <div key={l.id} className="grid grid-cols-2 sm:grid-cols-[2rem_1fr_1fr_1fr_auto] gap-2 items-end">
                <span className="hidden sm:block text-sm text-gray-400 pb-3">{i + 1}.</span>
                <div>
                  <label htmlFor={`la-date-${l.id}`} className="block text-xs text-gray-500 mb-1">Date</label>
                  <input
                    id={`la-date-${l.id}`}
                    type="date"
                    min={`${p.debut}-01-01`}
                    max={`${p.fin}-12-31`}
                    value={l.date}
                    onChange={(e) => maj(l.id, { date: e.target.value })}
                    className={champ}
                  />
                </div>
                <div>
                  <label htmlFor={`la-type-${l.id}`} className="block text-xs text-gray-500 mb-1">Opération</label>
                  <select id={`la-type-${l.id}`} value={l.type} onChange={(e) => maj(l.id, { type: e.target.value as "depot" | "retrait" })} className={champ}>
                    <option value="depot">Versement</option>
                    <option value="retrait">Retrait</option>
                  </select>
                </div>
                <div>
                  <label htmlFor={`la-montant-${l.id}`} className="block text-xs text-gray-500 mb-1">Montant (€)</label>
                  <input id={`la-montant-${l.id}`} type="text" inputMode="decimal" value={l.montant} onChange={(e) => maj(l.id, { montant: e.target.value })} className={champ} />
                </div>
                <button
                  type="button"
                  onClick={() => setLignes((ls) => ls.filter((x) => x.id !== l.id))}
                  className="rounded-lg px-3 py-2.5 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200"
                  aria-label={`Supprimer le mouvement ${i + 1}`}
                >
                  Supprimer
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={ajouter}
            disabled={lignes.length >= MAX_MOUVEMENTS}
            className="mt-4 rounded-lg px-4 py-2.5 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            Ajouter un mouvement
          </button>
        </fieldset>
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Résultat</h3>
        {!r.ok ? (
          <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">{r.erreur}</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-600 text-white rounded-xl p-4">
                <p className="text-sm opacity-90">Intérêts {p.debut === p.fin ? `${p.debut}` : `${p.debut}-${p.fin}`}</p>
                <p className="text-2xl font-bold mt-1">{eur(r.totalInterets)}</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <p className="text-sm text-gray-500">Solde au 31 décembre {p.fin}, intérêts compris</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{eur(r.soldeFinal)}</p>
              </div>
            </div>

            <table className="w-full text-sm mb-6">
              <thead>
                <tr className="bg-gray-50 text-gray-600">
                  <th className="text-left py-2 px-3 font-medium">Année</th>
                  <th className="text-right py-2 px-3 font-medium">Taux moyen</th>
                  <th className="text-right py-2 px-3 font-medium">Intérêts au 31/12</th>
                  <th className="text-right py-2 px-3 font-medium">Solde au 31/12</th>
                </tr>
              </thead>
              <tbody>
                {r.annees.map((a) => (
                  <tr key={a.annee} className="border-b border-gray-100">
                    <td className="py-2 px-3">{a.annee}</td>
                    <td className="py-2 px-3 text-right">{pct(Math.round(a.tauxMoyen * 1000) / 1000)}</td>
                    <td className="py-2 px-3 text-right font-semibold">{eur(a.interets)}</td>
                    <td className="py-2 px-3 text-right">{eur(a.soldeFinal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {r.avertissements.map((a) => (
              <p key={a} className="text-sm text-amber-800 mb-3">{a}</p>
            ))}

            <details className="mb-6">
              <summary className="cursor-pointer text-blue-600 font-medium">Détail par quinzaine</summary>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-gray-600">
                      <th className="text-left py-2 px-2 font-medium">Mois</th>
                      <th className="text-right py-2 px-2 font-medium">Taux</th>
                      <th className="text-right py-2 px-2 font-medium whitespace-nowrap">1er-15</th>
                      <th className="text-right py-2 px-2 font-medium whitespace-nowrap">16-fin</th>
                      <th className="text-right py-2 px-2 font-medium whitespace-nowrap">Solde productif (16-fin)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {parMois.map((m) => (
                      <tr key={m.cle} className="border-b border-gray-100">
                        <td className="py-1.5 px-2 whitespace-nowrap">{m.libelle}</td>
                        <td className="py-1.5 px-2 text-right whitespace-nowrap">{m.taux}</td>
                        <td className="py-1.5 px-2 text-right whitespace-nowrap">{eur(m.q1)}</td>
                        <td className="py-1.5 px-2 text-right whitespace-nowrap">{eur(m.q2)}</td>
                        <td className="py-1.5 px-2 text-right whitespace-nowrap">{eur(m.productif)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

            <ShareResult
              toolName={`Intérêts ${conf.nom}`}
              result={eur(r.totalInterets)}
              details={`Solde au 31/12/${p.fin} : ${eur(r.soldeFinal)} (${lignes.length} mouvement${lignes.length > 1 ? "s" : ""})`}
              toolSlug="calcul-interets-livret-a"
            />
          </>
        )}
        <p className="mt-6 text-xs text-gray-500 leading-relaxed">
          Calcul indicatif selon la règle officielle des quinzaines, avec les taux réglementés en vigueur sur la période.
          Les intérêts sont arrondis au centime une fois par an, au 31 décembre ; votre banque peut arrondir
          différemment, à quelques centimes près. Clôture en cours d&apos;année non prise en compte.
        </p>
      </div>
    </div>
  );
}

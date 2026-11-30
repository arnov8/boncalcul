"use client";

import { useMemo, useState, type ReactNode } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import { comparer, type Situation } from "./calcul";

const MAX = 10_000_000;
const TMIS = [0, 11, 30, 41, 45];

const eur = (n: number) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const eur0 = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 0 });
const pct = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** Vide → 0 ; invalide ou hors bornes → null. */
function montant(v: string): number | null {
  if (v.trim() === "") return 0;
  const n = parseNombre(v);
  return Number.isFinite(n) && n >= 0 && n <= MAX ? n : null;
}

function Bouton({ actif, onClick, children }: { actif: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={actif}
      onClick={onClick}
      className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
        actif ? "bg-blue-600 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      {children}
    </button>
  );
}

function Champ({
  id,
  label,
  aide,
  value,
  onChange,
  invalide,
}: {
  id: string;
  label: string;
  aide?: ReactNode;
  value: string;
  onChange: (v: string) => void;
  invalide: boolean;
}) {
  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-10 text-lg outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          placeholder="0"
          aria-invalid={invalide}
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 font-medium text-gray-400">€</span>
      </div>
      {aide && <p className="mt-1 text-xs text-gray-500">{aide}</p>}
      {invalide && <p className="mt-1 text-sm text-red-600">Montant invalide (entre 0 et {eur0(MAX)} €).</p>}
    </div>
  );
}

export default function SimulateurFlatTax() {
  const [dividendes, setDividendes] = useState("5000");
  const [interets, setInterets] = useState("");
  const [plusValues, setPlusValues] = useState("");
  const [mode, setMode] = useState<"revenu" | "tmi">("revenu");
  const [revenu, setRevenu] = useState("35000");
  const [situation, setSituation] = useState<Situation>("celibataire");
  const [enfants, setEnfants] = useState(0);
  const [parentIsole, setParentIsole] = useState(true);
  const [tmi, setTmi] = useState(30);

  const d = montant(dividendes);
  const i = montant(interets);
  const p = montant(plusValues);
  const rev = montant(revenu);
  const saisieOk = d !== null && i !== null && p !== null && (mode === "tmi" || rev !== null);

  const r = useMemo(() => {
    if (!saisieOk || d === null || i === null || p === null) return null;
    if (d + i + p <= 0) return null;
    return mode === "revenu"
      ? comparer({ mode, revenu: rev ?? 0, situation, enfants, parentIsole: situation === "celibataire" && enfants >= 1 && parentIsole, dividendes: d, interets: i, plusValues: p })
      : comparer({ mode, tmi, dividendes: d, interets: i, plusValues: p });
  }, [saisieOk, d, i, p, mode, rev, situation, enfants, parentIsole, tmi]);

  const verdict =
    r === null
      ? ""
      : r.meilleur === "egal"
        ? "Les deux options reviennent au même."
        : r.meilleur === "pfu"
          ? `Le prélèvement forfaitaire unique est plus avantageux : ${eur(r.ecart)} € de moins.`
          : `L'option pour le barème est plus avantageuse : ${eur(r.ecart)} € de moins.`;

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="mb-6 text-xl font-bold text-gray-800">Vos revenus de placement de l&apos;année</h2>

        <Champ
          id="ft-div"
          label="Dividendes bruts"
          aide="Actions et parts sociales de sociétés soumises à l'impôt sur les sociétés (France, Union européenne ou État lié par une convention d'assistance) : ceux qui ouvrent droit à l'abattement de 40 %."
          value={dividendes}
          onChange={setDividendes}
          invalide={d === null}
        />
        <Champ
          id="ft-int"
          label="Intérêts et produits de placement à revenu fixe"
          aide="Comptes à terme, livrets bancaires fiscalisés, obligations, prêts participatifs… Hors PEL, CEL et assurance vie (voir les limites)."
          value={interets}
          onChange={setInterets}
          invalide={i === null}
        />
        <Champ
          id="ft-pv"
          label="Plus-values nettes sur valeurs mobilières"
          aide="Gains de cession d'actions, d'obligations ou de fonds sur compte-titres, après déduction des moins-values. Hors PEA et épargne salariale."
          value={plusValues}
          onChange={setPlusValues}
          invalide={p === null}
        />

        <div className="mb-5">
          <span className="mb-2 block text-sm font-medium text-gray-700">Taux marginal du foyer</span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Bouton actif={mode === "revenu"} onClick={() => setMode("revenu")}>
              Le calculer avec mon revenu
            </Bouton>
            <Bouton actif={mode === "tmi"} onClick={() => setMode("tmi")}>
              Je connais ma tranche
            </Bouton>
          </div>
        </div>

        {mode === "tmi" ? (
          <div>
            <span className="mb-2 block text-sm font-medium text-gray-700">Tranche marginale d&apos;imposition (TMI)</span>
            <div className="grid grid-cols-5 gap-2">
              {TMIS.map((t) => (
                <Bouton key={t} actif={tmi === t} onClick={() => setTmi(t)}>
                  {t}&nbsp;%
                </Bouton>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-500">
              Calcul simplifié : les revenus de placement sont taxés à ce taux, sans changement de tranche ni effet de la décote.
            </p>
          </div>
        ) : (
          <>
            <Champ
              id="ft-rev"
              label="Revenu net imposable du foyer, hors placements"
              aide="Salaires après l'abattement de 10 %, pensions, revenus fonciers nets… (montant « revenu net imposable » de votre dernier avis, sans les revenus ci-dessus)."
              value={revenu}
              onChange={setRevenu}
              invalide={rev === null}
            />
            <div className="mb-5">
              <span className="mb-2 block text-sm font-medium text-gray-700">Situation familiale</span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {([
                  ["celibataire", "Célibataire, divorcé(e)"],
                  ["marie", "Marié(e) / pacsé(e)"],
                  ["veuf", "Veuf(ve)"],
                ] as [Situation, string][]).map(([v, l]) => (
                  <Bouton key={v} actif={situation === v} onClick={() => setSituation(v)}>
                    {l}
                  </Bouton>
                ))}
              </div>
            </div>
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium text-gray-700">Enfants à charge</span>
              <button
                type="button"
                onClick={() => setEnfants(Math.max(0, enfants - 1))}
                className="h-10 w-10 rounded-lg bg-gray-100 text-xl font-bold text-gray-700 transition hover:bg-gray-200"
                aria-label="Retirer un enfant"
              >
                −
              </button>
              <span className="w-8 text-center text-xl font-bold text-gray-900" aria-live="polite">
                {enfants}
              </span>
              <button
                type="button"
                onClick={() => setEnfants(Math.min(10, enfants + 1))}
                className="h-10 w-10 rounded-lg bg-gray-100 text-xl font-bold text-gray-700 transition hover:bg-gray-200"
                aria-label="Ajouter un enfant"
              >
                +
              </button>
            </div>
            {situation === "celibataire" && enfants >= 1 && (
              <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--line-strong)] bg-white p-4 text-sm text-gray-700">
                <input type="checkbox" className="mt-0.5 h-4 w-4" checked={parentIsole} onChange={(e) => setParentIsole(e.target.checked)} />
                <span>
                  <span className="font-semibold text-gray-800">Je vis seul(e) avec mes enfants (case T)</span>
                  <span className="block text-gray-500">Demi-part supplémentaire de parent isolé.</span>
                </span>
              </label>
            )}
          </>
        )}
      </div>

      {r === null ? (
        <div className="panel p-6 text-sm text-gray-600 md:p-8">
          {saisieOk ? "Saisissez au moins un montant de dividendes, d'intérêts ou de plus-values." : "Corrigez les montants signalés."}
        </div>
      ) : (
        <div className="panel p-6 md:p-8" aria-live="polite">
          <div
            className={`mb-6 rounded-xl p-5 text-center ${r.meilleur === "bareme" ? "bg-green-600 text-white" : "bg-blue-600 text-white"}`}
          >
            <p className="text-sm opacity-90">Sur {eur(r.brut)} € de revenus de placement</p>
            <p className="text-xl font-bold sm:text-2xl">{verdict}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-2 py-3 text-left font-semibold text-gray-600"></th>
                  <th className="whitespace-nowrap px-2 py-3 text-right font-semibold text-gray-600">PFU (flat tax)</th>
                  <th className="whitespace-nowrap px-2 py-3 text-right font-semibold text-gray-600">Option barème</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-b border-gray-100">
                  <td className="px-2 py-2">Impôt sur le revenu</td>
                  <td className="whitespace-nowrap px-2 py-2 text-right">{eur(r.pfu.ir)} €</td>
                  <td className="whitespace-nowrap px-2 py-2 text-right">{eur(r.bareme.ir)} €</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="px-2 py-2">Prélèvements sociaux (18,6 %)</td>
                  <td className="whitespace-nowrap px-2 py-2 text-right">{eur(r.ps)} €</td>
                  <td className="whitespace-nowrap px-2 py-2 text-right">{eur(r.ps)} €</td>
                </tr>
                <tr className="border-b border-gray-200 font-bold text-gray-900">
                  <td className="px-2 py-2">Total</td>
                  <td className={`whitespace-nowrap px-2 py-2 text-right ${r.meilleur === "pfu" ? "text-blue-700" : ""}`}>{eur(r.pfu.total)} €</td>
                  <td className={`whitespace-nowrap px-2 py-2 text-right ${r.meilleur === "bareme" ? "text-green-700" : ""}`}>{eur(r.bareme.total)} €</td>
                </tr>
                <tr>
                  <td className="px-2 py-2 text-gray-500">Taux global</td>
                  <td className="whitespace-nowrap px-2 py-2 text-right text-gray-500">{pct((r.pfu.total / r.brut) * 100)} %</td>
                  <td className="whitespace-nowrap px-2 py-2 text-right text-gray-500">{pct((r.bareme.total / r.brut) * 100)} %</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-2 rounded-xl bg-gray-50 p-5 text-sm text-gray-700">
            <h3 className="mb-1 font-semibold text-gray-800">Détail de l&apos;option pour le barème</h3>
            <p>Revenus bruts : {eur(r.brut)} €</p>
            {r.bareme.abattement > 0 && <p>− abattement de 40 % sur les dividendes : {eur(r.bareme.abattement)} €</p>}
            <p>− CSG déductible (6,8 % du brut) : {eur(r.bareme.csgDeductible)} €</p>
            <p className="font-semibold">= revenu ajouté au barème : {eur(r.bareme.ajoutRevenu)} €</p>
            {mode === "revenu" ? (
              <p>
                Impôt du foyer : {eur0(r.bareme.impotAvant)} € sans ces revenus, {eur0(r.bareme.impotApres)} € avec (décote et
                quotient familial compris) ; tranche marginale {r.tmiAvant} %{r.tmiApres !== r.tmiAvant ? ` → ${r.tmiApres} %` : ""}.
              </p>
            ) : (
              <p>
                Impôt : {eur(r.bareme.ajoutRevenu)} € × {r.tmiApres} % = {eur(r.bareme.ir)} €
              </p>
            )}
            <p className="text-gray-500">
              PFU : {eur(r.brut)} € × 12,8 % = {eur(r.pfu.ir)} €, sans abattement ni CSG déductible.
            </p>
            {mode === "revenu" && r.tmiApres !== r.tmiAvant && (
              <p className="text-amber-700">Ces revenus font passer le foyer dans la tranche supérieure : une partie est taxée à {r.tmiApres} %.</p>
            )}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-gray-500">
            Résultat indicatif. Revenus perçus en 2026 : prélèvements sociaux de 18,6 %, PFU de 12,8 %. Faute de barème
            publié pour les revenus 2026, l&apos;impôt au barème est calculé avec le barème 2026 (revenus 2025). L&apos;option
            vaut pour tous les revenus de capitaux mobiliers et plus-values du foyer de l&apos;année. Non pris en compte : assurance
            vie, PEL et CEL (17,2 % de prélèvements sociaux), abattement pour durée de détention des titres achetés avant 2018,
            frais et déficits déductibles, réductions et crédits d&apos;impôt, contributions sur les hauts revenus. Pour les
            plus-values, la CSG déductible s&apos;impute en pratique sur les revenus de l&apos;année du paiement des prélèvements
            sociaux.
          </p>
        </div>
      )}

      {r && (
        <ShareResult
          toolName="Flat tax ou barème"
          result={r.meilleur === "egal" ? "PFU = barème" : `${r.meilleur === "pfu" ? "PFU" : "Barème"} : ${eur(r.ecart)} € d'économie`}
          details={`Placements : ${eur(r.brut)} € | PFU : ${eur(r.pfu.total)} € | Barème : ${eur(r.bareme.total)} € | TMI : ${r.tmiApres} %`}
          toolSlug="simulateur-flat-tax-ou-bareme"
        />
      )}
    </div>
  );
}

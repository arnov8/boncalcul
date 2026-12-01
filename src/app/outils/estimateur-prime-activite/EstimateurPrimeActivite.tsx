"use client";

import { useMemo, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import { estimerPrime } from "./prime";

const eur = (n: number) =>
  `${n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;

const champ =
  "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white";
const etiquette = "block text-sm font-medium text-gray-700 mb-1";

export default function EstimateurPrimeActivite() {
  const [couple, setCouple] = useState(false);
  const [parentIsole, setParentIsole] = useState(false);
  const [salaire, setSalaire] = useState("1300");
  const [salaireConjoint, setSalaireConjoint] = useState("0");
  const [enfants, setEnfants] = useState("0");
  const [aideLogement, setAideLogement] = useState(false);

  const r = useMemo(
    () =>
      estimerPrime({
        couple,
        parentIsole,
        salaire: parseNombre(salaire || "0"),
        salaireConjoint: parseNombre(salaireConjoint || "0"),
        enfants: parseNombre(enfants || "0"),
        aideLogement,
      }),
    [couple, parentIsole, salaire, salaireConjoint, enfants, aideLogement],
  );

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Estimer votre prime d&apos;activité</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          <div>
            <label htmlFor="pa-situation" className={etiquette}>Situation familiale</label>
            <select
              id="pa-situation"
              value={couple ? "couple" : "seul"}
              onChange={(e) => {
                const c = e.target.value === "couple";
                setCouple(c);
                if (c) setParentIsole(false);
              }}
              className={champ}
            >
              <option value="seul">Personne seule</option>
              <option value="couple">En couple (marié, pacsé ou en concubinage)</option>
            </select>
          </div>
          <div>
            <label htmlFor="pa-enfants" className={etiquette}>Nombre d&apos;enfants à charge</label>
            <select id="pa-enfants" value={enfants} onChange={(e) => setEnfants(e.target.value)} className={champ}>
              {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={String(n)}>{n}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          <div>
            <label htmlFor="pa-salaire" className={etiquette}>Votre salaire net mensuel (€)</label>
            <input
              id="pa-salaire"
              type="text"
              inputMode="decimal"
              value={salaire}
              onChange={(e) => setSalaire(e.target.value)}
              className={champ}
            />
          </div>
          {couple && (
            <div>
              <label htmlFor="pa-salaire-conjoint" className={etiquette}>Salaire net mensuel du conjoint (€)</label>
              <input
                id="pa-salaire-conjoint"
                type="text"
                inputMode="decimal"
                value={salaireConjoint}
                onChange={(e) => setSalaireConjoint(e.target.value)}
                className={champ}
              />
            </div>
          )}
        </div>

        <div className="space-y-3">
          <label className="flex items-start gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={aideLogement}
              onChange={(e) => setAideLogement(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span>
              Vous percevez une aide au logement, êtes propriétaire sans prêt en cours, ou êtes hébergé gratuitement
              <span className="text-gray-500"> (un forfait logement est alors déduit de vos ressources)</span>
            </span>
          </label>
          {!couple && (
            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={parentIsole}
                onChange={(e) => setParentIsole(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span>
                Vous êtes parent isolé (vous vivez seul avec vos enfants) ou enceinte et seule
                <span className="text-gray-500"> (montant forfaitaire majoré)</span>
              </span>
            </label>
          )}
        </div>
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Résultat indicatif</h3>
        {!r.ok ? (
          <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">{r.erreur}</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className={`${r.versee ? "bg-blue-600" : "bg-gray-600"} text-white rounded-xl p-4`}>
                <p className="text-sm opacity-90">Prime d&apos;activité mensuelle estimée</p>
                <p className="text-2xl font-bold mt-1">{r.versee ? eur(r.prime) : "0 €"}</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <p className="text-sm text-gray-500">Montant forfaitaire du foyer</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{eur(r.montantForfaitaire)}</p>
              </div>
            </div>

            {!r.versee && (
              <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900 mb-6">
                Avec ces revenus, la prime estimée est inférieure à 15 € : elle ne serait pas versée. Le droit dépend
                aussi des autres ressources du foyer, que cet outil ne prend pas en compte.
              </p>
            )}

            <table className="w-full text-sm mb-6">
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-2 px-3 text-gray-700">Montant forfaitaire{r.nbPersonnes > 1 ? " (foyer)" : ""}</td>
                  <td className="py-2 px-3 text-right font-medium">{eur(r.montantForfaitaire)}</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 px-3 text-gray-700">+ 59,85 % des revenus d&apos;activité</td>
                  <td className="py-2 px-3 text-right font-medium">{eur(r.partRevenus)}</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 px-3 text-gray-700">+ Bonifications individuelles</td>
                  <td className="py-2 px-3 text-right font-medium">{eur(r.bonifications)}</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 px-3 text-gray-700">− Revenus d&apos;activité pris en compte</td>
                  <td className="py-2 px-3 text-right font-medium">− {eur(r.ressources)}</td>
                </tr>
                {r.forfait > 0 && (
                  <tr className="border-b border-gray-100">
                    <td className="py-2 px-3 text-gray-700">− Forfait logement</td>
                    <td className="py-2 px-3 text-right font-medium">− {eur(r.forfait)}</td>
                  </tr>
                )}
                <tr className="border-t-2 border-gray-200">
                  <td className="py-2 px-3 font-semibold text-gray-900">Prime d&apos;activité estimée</td>
                  <td className="py-2 px-3 text-right font-bold text-blue-700">{r.versee ? eur(r.prime) : "0 €"}</td>
                </tr>
              </tbody>
            </table>

            <ShareResult
              toolName="Estimateur de prime d'activité"
              result={r.versee ? `${eur(r.prime)} / mois` : "Prime non versée"}
              details={`${couple ? "Couple" : "Personne seule"}${parentIsole && !couple ? " (parent isolé)" : ""}, ${enfants} enfant${Number(enfants) > 1 ? "s" : ""}`}
              toolSlug="estimateur-prime-activite"
            />
          </>
        )}
        <p className="mt-6 text-xs text-gray-500 leading-relaxed">
          Estimation indicative fondée sur la formule officielle et les montants en vigueur depuis le 1er avril 2026.
          Elle suppose que vos seuls revenus sont des salaires : les autres ressources du foyer (RSA, allocations
          chômage, pensions, revenus du capital, prestations familiales, etc.) sont également prises en compte par la CAF
          et réduisent la prime. La bonification individuelle est estimée par interpolation entre les seuils officiels.
          Seule la CAF ou la MSA calcule le montant exact. Faites une simulation officielle sur{" "}
          <a href="https://www.mesdroitssociaux.gouv.fr" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
            mesdroitssociaux.gouv.fr
          </a>{" "}
          ou{" "}
          <a href="https://www.caf.fr" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
            caf.fr
          </a>
          .
        </p>
      </div>
    </div>
  );
}

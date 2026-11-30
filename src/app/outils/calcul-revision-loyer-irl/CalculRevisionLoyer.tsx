"use client";

import { useMemo, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import {
  ZONES_IRL,
  anneesRevisables,
  libelleTrimestre,
  reviserLoyer,
  type ZoneIrl,
} from "./irl";

type TypeBail = "vide" | "meuble" | "mobilite";
type ClasseDpe = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "inconnue";

const LOYER_MAX = 100000;

function eur(n: number): string {
  return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
}

function indice(n: number): string {
  return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function pct(n: number): string {
  return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " %";
}

const choix = (actif: boolean) =>
  `rounded-lg px-3 py-3 text-sm font-semibold transition ${
    actif ? "bg-blue-600 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
  }`;

export default function CalculRevisionLoyer() {
  const [loyer, setLoyer] = useState("750");
  const [zone, setZone] = useState<ZoneIrl>("metropole");
  const [trimestre, setTrimestre] = useState<1 | 2 | 3 | 4>(3);
  const [annee, setAnnee] = useState<number>(2026);
  const [typeBail, setTypeBail] = useState<TypeBail>("vide");
  const [clause, setClause] = useState(true);
  const [classe, setClasse] = useState<ClasseDpe>("D");
  const [bailRecent, setBailRecent] = useState(true);

  const annees = useMemo(() => anneesRevisables(trimestre), [trimestre]);
  const anneeRetenue = annees.includes(annee) ? annee : annees[0];

  const loyerNum = parseNombre(loyer);
  const loyerValide = Number.isFinite(loyerNum) && loyerNum > 0 && loyerNum <= LOYER_MAX;

  const dateGel = zone === "outremer" ? "1er juillet 2024" : "24 août 2022";
  const passoire = classe === "F" || classe === "G";
  const gel = passoire && bailRecent;
  const revisionInterdite = typeBail === "mobilite" || !clause || gel;

  const resultat = useMemo(
    () => (loyerValide && anneeRetenue ? reviserLoyer(loyerNum, zone, trimestre, anneeRetenue) : null),
    [loyerValide, loyerNum, zone, trimestre, anneeRetenue],
  );

  const motifBlocage =
    typeBail === "mobilite"
      ? "Le loyer d'un bail mobilité ne peut pas être révisé en cours de bail."
      : !clause
        ? "Sans clause de révision dans le bail, le loyer ne peut pas être révisé."
        : gel
          ? `Logement classé ${classe} : la révision est interdite pour un bail signé, renouvelé ou tacitement reconduit depuis le ${dateGel}${zone === "outremer" ? " en Guadeloupe, Guyane, Martinique, à La Réunion et à Mayotte" : " en métropole"}. Le loyer reste à ${loyerValide ? eur(loyerNum) : "son montant actuel"}.`
          : null;

  const zoneLabel = ZONES_IRL.find((z) => z.id === zone)?.label ?? "";

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Calculer le loyer révisé</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="loyer" className="block text-sm font-medium text-gray-700 mb-1">
              Loyer mensuel actuel, hors charges
            </label>
            <div className="relative">
              <input
                id="loyer"
                type="text"
                inputMode="decimal"
                value={loyer}
                onChange={(e) => setLoyer(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-10 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="Ex. : 750"
                aria-invalid={!loyerValide}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">€</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              S&apos;il y a un complément de loyer, ajoutez-le : la révision porte sur le total.
            </p>
            {!loyerValide && loyer.trim() !== "" && (
              <p className="text-xs text-red-600 mt-1">Saisissez un loyer entre 1 et 100 000 €.</p>
            )}
          </div>

          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">Situation du logement</span>
            <div className="grid grid-cols-3 gap-2">
              {ZONES_IRL.map((z) => (
                <button key={z.id} type="button" onClick={() => setZone(z.id)} className={choix(zone === z.id)} aria-pressed={zone === z.id}>
                  {z.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">{ZONES_IRL.find((z) => z.id === zone)?.detail} : l&apos;Insee publie un indice propre.</p>
          </div>

          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">Trimestre de référence prévu au bail</span>
            <div className="grid grid-cols-4 gap-2">
              {([1, 2, 3, 4] as const).map((q) => (
                <button key={q} type="button" onClick={() => setTrimestre(q)} className={choix(trimestre === q)} aria-pressed={trimestre === q}>
                  T{q}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Si le bail ne le précise pas : le dernier IRL publié à la date de signature.
            </p>
          </div>

          <div>
            <label htmlFor="annee" className="block text-sm font-medium text-gray-700 mb-1">
              Indice de la révision
            </label>
            <select
              id="annee"
              value={anneeRetenue}
              onChange={(e) => setAnnee(Number(e.target.value))}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {annees.map((a) => (
                <option key={a} value={a}>
                  {libelleTrimestre(trimestre, a)} (comparé au {libelleTrimestre(trimestre, a - 1)})
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">Le plus récent est proposé par défaut.</p>
          </div>

          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">Type de bail</span>
            <div className="grid grid-cols-3 gap-2">
              {([
                { v: "vide", l: "Vide" },
                { v: "meuble", l: "Meublé" },
                { v: "mobilite", l: "Bail mobilité" },
              ] as { v: TypeBail; l: string }[]).map((b) => (
                <button key={b.v} type="button" onClick={() => setTypeBail(b.v)} className={choix(typeBail === b.v)} aria-pressed={typeBail === b.v}>
                  {b.l}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="classe" className="block text-sm font-medium text-gray-700 mb-1">
              Classe énergie du DPE
            </label>
            <select
              id="classe"
              value={classe}
              onChange={(e) => setClasse(e.target.value as ClasseDpe)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {(["A", "B", "C", "D", "E", "F", "G"] as const).map((c) => (
                <option key={c} value={c}>
                  Classe {c}
                </option>
              ))}
              <option value="inconnue">Je ne sais pas</option>
            </select>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <label className="flex items-start gap-3 rounded-xl border border-[var(--line-strong)] bg-white p-4 text-sm text-gray-700 cursor-pointer">
            <input type="checkbox" className="mt-0.5 h-4 w-4" checked={clause} onChange={(e) => setClause(e.target.checked)} />
            <span>
              <span className="font-semibold text-gray-800">Le bail contient une clause de révision annuelle</span>
              <span className="block text-gray-500">Sans cette clause, aucune révision n&apos;est possible.</span>
            </span>
          </label>
          {passoire && (
            <label className="flex items-start gap-3 rounded-xl border border-[var(--line-strong)] bg-white p-4 text-sm text-gray-700 cursor-pointer">
              <input type="checkbox" className="mt-0.5 h-4 w-4" checked={bailRecent} onChange={(e) => setBailRecent(e.target.checked)} />
              <span>
                <span className="font-semibold text-gray-800">
                  Bail signé, renouvelé ou tacitement reconduit depuis le {dateGel}
                </span>
                <span className="block text-gray-500">
                  Date du gel des loyers des logements F et G {zone === "outremer" ? "dans les cinq départements d'outre-mer" : "en métropole (Corse comprise)"}.
                </span>
              </span>
            </label>
          )}
        </div>
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Résultat</h3>

        {!resultat ? (
          <p className="text-sm text-gray-600">Saisissez le loyer actuel pour obtenir le loyer révisé.</p>
        ) : revisionInterdite ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
            <p className="font-semibold text-amber-900">Pas de révision possible</p>
            <p className="text-sm text-amber-900 mt-1">{motifBlocage}</p>
            {gel && (
              <p className="text-sm text-amber-800 mt-2">
                Sans ce gel, le maximum aurait été de {eur(resultat.nouveauLoyer)} (+{eur(resultat.hausseMensuelle)} par mois).
              </p>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-600 text-white rounded-xl p-4 text-center sm:col-span-1">
                <p className="text-xs font-medium uppercase tracking-wide opacity-90 mb-1">Loyer révisé maximum</p>
                <p className="text-2xl font-bold">{eur(resultat.nouveauLoyer)}</p>
                <p className="text-xs opacity-90">par mois, hors charges</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Hausse mensuelle</p>
                <p className="text-2xl font-bold text-gray-900">+{eur(resultat.hausseMensuelle)}</p>
                <p className="text-xs text-gray-500">soit +{eur(resultat.hausseAnnuelle)} sur un an</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Variation de l&apos;IRL</p>
                <p className="text-2xl font-bold text-gray-900">+{pct(resultat.variationPct)}</p>
                <p className="text-xs text-gray-500">{zoneLabel}</p>
              </div>
            </div>

            {classe === "inconnue" && (
              <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                Vérifiez la classe du DPE : si le logement est classé F ou G, la révision est interdite pour les baux
                signés, renouvelés ou reconduits depuis le {dateGel}.
              </p>
            )}
            {classe === "E" && (
              <p className="mb-4 text-sm text-gray-600">
                Classe E : la révision reste permise, mais un logement E ne pourra plus être loué à partir de 2034.
              </p>
            )}
          </>
        )}

        {resultat && (
          <div className="mt-2 rounded-xl bg-gray-50 p-4 text-sm text-gray-700">
            <p className="font-semibold text-gray-800 mb-1">Détail du calcul</p>
            <p>
              {loyerValide ? eur(loyerNum) : ""} × {indice(resultat.nouvelIndice)} ({libelleTrimestre(trimestre, anneeRetenue)}) ÷{" "}
              {indice(resultat.ancienIndice)} ({libelleTrimestre(trimestre, (anneeRetenue ?? 0) - 1)}) ={" "}
              <strong>{eur(resultat.nouveauLoyer)}</strong>, arrondi au centime le plus proche.
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Indices IRL {zoneLabel.toLowerCase()} publiés par l&apos;Insee. Le résultat est un plafond : le
              propriétaire peut demander moins, ou rien. La révision n&apos;est pas automatique ni rétroactive ; elle
              doit être demandée dans l&apos;année qui suit la date prévue au bail. Calcul indicatif : logements
              sociaux, conventionnés Anah et loi de 1948 obéissent à d&apos;autres règles.
            </p>
          </div>
        )}
      </div>

      {resultat && !revisionInterdite && (
        <ShareResult
          toolName="Révision de loyer (IRL)"
          result={`Loyer révisé maximum : ${eur(resultat.nouveauLoyer)} / mois`}
          details={`Loyer actuel : ${eur(loyerNum)} | IRL ${libelleTrimestre(trimestre, anneeRetenue)} ${zoneLabel} : ${indice(resultat.nouvelIndice)} / ${indice(resultat.ancienIndice)} | +${pct(resultat.variationPct)}`}
          toolSlug="calcul-revision-loyer-irl"
        />
      )}
    </div>
  );
}

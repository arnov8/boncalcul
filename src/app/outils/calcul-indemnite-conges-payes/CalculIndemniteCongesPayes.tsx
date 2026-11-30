"use client";

import { useMemo, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import { CP, calculerIndemniteCP, finReport, type Unite } from "./calcul";

const champ =
  "w-full rounded-lg border border-gray-300 px-4 py-3 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white";

const fmtEur = (n: number) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const fmtJours = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });

function fmtDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`)
    .toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .replace(/^1 /, "1er ");
}

type Mode = "conges" | "fin";

function Compteur({
  id,
  label,
  aide,
  value,
  max,
  onChange,
}: {
  id: string;
  label: string;
  aide: string;
  value: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div>
      <span id={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </span>
      <div className="flex items-center gap-3" role="group" aria-labelledby={id}>
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          disabled={value <= 0}
          className="w-11 h-11 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-xl font-bold transition disabled:opacity-40"
          aria-label={`${label} : un de moins`}
        >
          −
        </button>
        <span className="text-2xl font-bold text-gray-900 w-10 text-center" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="w-11 h-11 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-xl font-bold transition disabled:opacity-40"
          aria-label={`${label} : un de plus`}
        >
          +
        </button>
        <span className="text-sm text-gray-500">mois</span>
      </div>
      <p className="text-xs text-gray-500 mt-1">{aide}</p>
    </div>
  );
}

export default function CalculIndemniteCongesPayes() {
  const [moisTravail, setMoisTravail] = useState(12);
  const [moisMaladie, setMoisMaladie] = useState(0);
  const [salaire, setSalaire] = useState("2000");
  const [primes, setPrimes] = useState("0");
  const [unite, setUnite] = useState<Unite>("ouvrables");
  const [jours, setJours] = useState("12");
  const [joursMois, setJoursMois] = useState("");
  const [mode, setMode] = useState<Mode>("conges");
  const [dateInfo, setDateInfo] = useState("");

  const salaireNum = Math.min(Math.max(parseNombre(salaire) || 0, 0), 1_000_000);
  const primesNum = Math.min(Math.max(parseNombre(primes) || 0, 0), 10_000_000);
  const joursNum = Math.min(Math.max(parseNombre(jours) || 0, 0), 60);
  const joursMoisNum = joursMois.trim() === "" ? null : Math.min(Math.max(parseNombre(joursMois) || 0, 0), 31);

  const r = useMemo(
    () =>
      calculerIndemniteCP({
        salaireMensuel: salaireNum,
        primes: primesNum,
        moisTravail,
        moisMaladie,
        jours: joursNum,
        unite,
        joursDuMois: joursMoisNum,
      }),
    [salaireNum, primesNum, moisTravail, moisMaladie, joursNum, unite, joursMoisNum],
  );
  const report = finReport(dateInfo);
  const uniteLabel = unite === "ouvrables" ? "jours ouvrables" : "jours ouvrés";

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-1">1. Vos jours acquis</h2>
        <p className="text-sm text-gray-500 mb-6">
          Sur la période de référence, en principe du 1er juin de l&apos;année précédente au 31 mai.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          <Compteur
            id="cp-travail"
            label="Mois de travail effectif"
            aide="Congés payés, congé de maternité ou de paternité, arrêt pour accident du travail ou maladie professionnelle compris."
            value={moisTravail}
            max={12 - moisMaladie}
            onChange={setMoisTravail}
          />
          <Compteur
            id="cp-maladie"
            label="Mois d'arrêt maladie non professionnelle"
            aide="2 jours ouvrables par mois, 24 au plus sur la période."
            value={moisMaladie}
            max={12 - moisTravail}
            onChange={setMoisMaladie}
          />
        </div>

        <div className="mt-6 bg-blue-50 rounded-xl p-4 text-sm text-blue-900">
          <p>
            <span className="font-semibold">{r.acquis.total} jours ouvrables acquis</span>
            {unite === "ouvres" && <> (soit {fmtJours(r.acquisUnite)} jours ouvrés)</>} :{" "}
            {fmtJours(r.acquis.parTravail)} au titre du travail ({r.acquis.travail} × 2,5)
            {r.acquis.maladie > 0 && <> + {fmtJours(r.acquis.parMaladie)} au titre de la maladie ({r.acquis.maladie} × 2)</>}
            {r.acquis.exact !== r.acquis.total && <>, arrondi à l&apos;entier supérieur</>}.
          </p>
        </div>
      </div>

      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">2. Votre indemnité</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {(
            [
              { value: "conges", label: "Je pars en congés" },
              { value: "fin", label: "Mon contrat se termine" },
            ] as { value: Mode; label: string }[]
          ).map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setMode(m.value)}
              aria-pressed={mode === m.value}
              className={`rounded-lg py-3 text-sm font-semibold transition ${
                mode === m.value ? "bg-blue-600 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cp-salaire" className="block text-sm font-medium text-gray-700 mb-1">
              Salaire brut mensuel habituel
            </label>
            <div className="relative">
              <input
                id="cp-salaire"
                type="text"
                inputMode="decimal"
                value={salaire}
                onChange={(e) => setSalaire(e.target.value)}
                className={`${champ} pr-10`}
                placeholder="Ex : 2000"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">€</span>
            </div>
          </div>

          <div>
            <label htmlFor="cp-primes" className="block text-sm font-medium text-gray-700 mb-1">
              Primes et variables brutes de la période
            </label>
            <div className="relative">
              <input
                id="cp-primes"
                type="text"
                inputMode="decimal"
                value={primes}
                onChange={(e) => setPrimes(e.target.value)}
                className={`${champ} pr-10`}
                placeholder="Ex : 0"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">€</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Heures supplémentaires, commissions, prime d&apos;ancienneté… (pas la prime de fin d&apos;année ni
              l&apos;intéressement).
            </p>
          </div>

          <div>
            <span className="block text-sm font-medium text-gray-700 mb-1">Décompte de l&apos;entreprise</span>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { value: "ouvrables", label: "Jours ouvrables", aide: "lun.–sam." },
                  { value: "ouvres", label: "Jours ouvrés", aide: "lun.–ven." },
                ] as { value: Unite; label: string; aide: string }[]
              ).map((u) => (
                <button
                  key={u.value}
                  type="button"
                  onClick={() => {
                    if (u.value === unite) return;
                    // 1 semaine = 6 jours ouvrables = 5 jours ouvrés
                    const n = parseNombre(jours) || 0;
                    setJours(String(Math.round(u.value === "ouvres" ? (n * 5) / 6 : (n * 6) / 5)));
                    setUnite(u.value);
                  }}
                  aria-pressed={unite === u.value}
                  className={`rounded-lg py-2.5 text-sm transition ${
                    unite === u.value ? "bg-blue-600 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <span className="block font-semibold">{u.label}</span>
                  <span className={`block text-xs ${unite === u.value ? "text-blue-100" : "text-gray-500"}`}>{u.aide}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="cp-jours" className="block text-sm font-medium text-gray-700 mb-1">
              {mode === "conges" ? "Jours de congé posés" : "Jours acquis non pris"} ({uniteLabel})
            </label>
            <input
              id="cp-jours"
              type="text"
              inputMode="decimal"
              value={jours}
              onChange={(e) => setJours(e.target.value)}
              className={champ}
              placeholder={unite === "ouvrables" ? "Ex : 12" : "Ex : 10"}
            />
            <p className="text-xs text-gray-500 mt-1">
              Une semaine de congé = {unite === "ouvrables" ? "6 jours ouvrables" : "5 jours ouvrés"}.
            </p>
          </div>

          <div>
            <label htmlFor="cp-jours-mois" className="block text-sm font-medium text-gray-700 mb-1">
              {unite === "ouvrables" ? "Jours ouvrables" : "Jours ouvrés"} dans le mois du congé (facultatif)
            </label>
            <input
              id="cp-jours-mois"
              type="text"
              inputMode="decimal"
              value={joursMois}
              onChange={(e) => setJoursMois(e.target.value)}
              className={champ}
              placeholder={`Moyenne : ${fmtJours(unite === "ouvrables" ? CP.joursOuvrablesParMois : CP.joursOuvresParMois)}`}
            />
            <p className="text-xs text-gray-500 mt-1">Pour le maintien de salaire ; laissé vide, la moyenne mensuelle.</p>
          </div>
        </div>
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          {mode === "conges" ? "Indemnité de congés payés" : "Indemnité compensatrice de congés payés"}
        </h3>

        <div className="bg-blue-600 text-white rounded-xl p-5 text-center mb-6">
          <p className="text-sm opacity-90 mb-1">
            Montant brut pour {fmtJours(r.jours)} {uniteLabel}
          </p>
          <p className="text-3xl sm:text-4xl font-bold">{fmtEur(r.indemnite)}</p>
          <p className="text-sm opacity-90 mt-1">
            méthode la plus favorable : {r.methode === "dixieme" ? "règle du dixième" : "maintien de salaire"}
          </p>
        </div>

        {r.depasse && (
          <p className="mb-6 rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">
            Vous indiquez plus de jours que ceux acquis sur cette période ({fmtJours(r.acquisUnite)} {uniteLabel}) : le calcul
            est limité aux jours acquis. Des jours d&apos;une période antérieure se calculent sur leur propre période de
            référence.
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`rounded-xl p-4 ${r.methode === "dixieme" ? "bg-blue-50 ring-2 ring-blue-200" : "bg-gray-50"}`}>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Règle du dixième</p>
            <p className="text-xl font-bold text-gray-900">{fmtEur(r.dixieme)}</p>
            <p className="text-xs text-gray-600 mt-2 leading-relaxed">
              Rémunération de la période : {fmtEur(r.assiette)}
              {r.acquis.maladie > 0 && <> (dont les mois de maladie comptés à 80 %)</>}. Dixième :{" "}
              {fmtEur(r.dixiemeAnnuel)} pour {fmtJours(r.acquisUnite)} {uniteLabel}, × {fmtJours(r.jours)} ÷{" "}
              {fmtJours(r.acquisUnite)}.
            </p>
          </div>
          <div className={`rounded-xl p-4 ${r.methode === "maintien" ? "bg-blue-50 ring-2 ring-blue-200" : "bg-gray-50"}`}>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Maintien de salaire</p>
            <p className="text-xl font-bold text-gray-900">{fmtEur(r.maintien)}</p>
            <p className="text-xs text-gray-600 mt-2 leading-relaxed">
              {fmtEur(salaireNum)} × {fmtJours(r.jours)} ÷ {fmtJours(r.joursDuMois)} {uniteLabel} dans le mois
              {joursMoisNum === null ? " (moyenne)" : ""}.
            </p>
          </div>
        </div>

        {mode === "fin" && (
          <p className="mt-4 text-sm text-gray-600">
            À la rupture du contrat (démission, licenciement, fin de CDD…), les jours acquis et non pris sont payés selon
            les mêmes règles. En CDD, cette indemnité vaut au moins 10 % de la rémunération totale brute perçue pendant le
            contrat ; elle n&apos;est pas due si le CDD se poursuit en CDI, les congés étant alors conservés.
          </p>
        )}

        <p className="mt-4 text-xs leading-relaxed text-gray-500">
          Estimation indicative selon le Code du travail. L&apos;employeur peut retenir l&apos;horaire réel du mois pour le
          maintien de salaire. Les jours supplémentaires (enfants à charge, fractionnement) ne sont pas comptés ici ; une
          convention collective peut en accorder d&apos;autres (ancienneté, âge, handicap) ou fixer une autre période de
          référence.
        </p>
      </div>

      <div className="panel p-6 md:p-8">
        <h3 className="text-lg font-bold text-gray-800 mb-2">Congés non pris à cause d&apos;un arrêt maladie</h3>
        <p className="text-sm text-gray-600 mb-4">
          Ils sont reportés pendant 15 mois à compter du jour où votre employeur vous informe, après votre reprise, du
          nombre de jours restants et de la date limite pour les prendre.
        </p>
        <div className="sm:w-1/2">
          <label htmlFor="cp-info" className="block text-sm font-medium text-gray-700 mb-1">
            Date de cette information
          </label>
          <input
            id="cp-info"
            type="date"
            value={dateInfo}
            onChange={(e) => setDateInfo(e.target.value)}
            className={champ}
          />
        </div>
        {report && (
          <p className="mt-4 rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
            Vos congés reportés sont à prendre au plus tard le <strong>{fmtDate(report)}</strong>, sauf accord collectif
            prévoyant une période plus longue. Passé ce délai, ils sont perdus.
          </p>
        )}
      </div>

      {salaireNum > 0 && r.jours > 0 && (
        <ShareResult
          toolName={mode === "conges" ? "Calcul de l'indemnité de congés payés" : "Calcul de l'indemnité compensatrice de congés payés"}
          result={`${fmtEur(r.indemnite)} brut pour ${fmtJours(r.jours)} ${uniteLabel}`}
          details={`Dixième : ${fmtEur(r.dixieme)} | Maintien : ${fmtEur(r.maintien)} | ${r.acquis.total} jours ouvrables acquis`}
          toolSlug="calcul-indemnite-conges-payes"
        />
      )}
    </div>
  );
}

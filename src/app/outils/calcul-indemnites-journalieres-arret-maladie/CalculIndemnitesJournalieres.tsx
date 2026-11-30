"use client";

import { useEffect, useMemo, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import { smicEnVigueur, SMIC_PERIODES } from "@/lib/smic";
import { IJ, calculerIJ, debutPeriode6Mois, finMoisPrecedent } from "./calcul";

const champ =
  "w-full rounded-lg border border-gray-300 px-4 py-3 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white";

const fmtEur = (n: number) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

function fmtDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`)
    .toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .replace(/^1 /, "1er ");
}

/** Bornes : le tableau SMIC du site commence au 1er janvier 2026 (plafond = SMIC de la veille du mois). */
const DATE_MIN = "2026-02-01";
const DATE_MAX = "2027-12-31";
const dateOk = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && s >= DATE_MIN && s <= DATE_MAX && !Number.isNaN(Date.parse(s));

export default function CalculIndemnitesJournalieres() {
  const [dateArret, setDateArret] = useState("");
  const [salaire, setSalaire] = useState("2000");
  const [jours, setJours] = useState("15");
  const [sansCarence, setSansCarence] = useState(false);
  const [anciennete, setAnciennete] = useState("3");
  const [conditions, setConditions] = useState(true);

  // Date du jour lue dans le navigateur, après montage
  useEffect(() => {
    const t = new Date();
    const iso = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())).toISOString().slice(0, 10);
    setDateArret((d) => d || (iso < DATE_MIN ? DATE_MIN : iso > DATE_MAX ? DATE_MAX : iso));
  }, []);

  const dateValide = dateOk(dateArret);
  // SMIC en vigueur le dernier jour du mois qui précède l'arrêt (src/lib/smic.ts)
  const veille = dateValide ? finMoisPrecedent(dateArret) : "";
  const smic = smicEnVigueur(veille ? new Date(`${veille}T12:00:00Z`) : new Date(`${DATE_MIN}T12:00:00Z`));
  const dernierSmicConnu = smic === SMIC_PERIODES[SMIC_PERIODES.length - 1];
  const debut6 = dateValide ? debutPeriode6Mois(dateArret) : "";
  const smicPeriode = debut6 && debut6 >= SMIC_PERIODES[0].debut ? smicEnVigueur(new Date(`${debut6}T12:00:00Z`)) : null;

  const salaireNum = Math.min(Math.max(parseNombre(salaire) || 0, 0), 1_000_000);
  const joursNum = Math.min(Math.max(Math.round(parseNombre(jours) || 1), 1), IJ.joursMax);
  const ancienneteNum = Math.min(Math.max(Math.floor(parseNombre(anciennete) || 0), 0), 60);

  const r = useMemo(
    () =>
      calculerIJ({
        salaireBrutMensuel: salaireNum,
        smicMensuel: smic.mensuel,
        jours: joursNum,
        sansCarence,
        anciennete: ancienneteNum,
        conditionsComplement: conditions,
      }),
    [salaireNum, smic.mensuel, joursNum, sansCarence, ancienneteNum, conditions],
  );

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Votre arrêt maladie</h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="ij-date" className="block text-sm font-medium text-gray-700 mb-1">
              Premier jour de l&apos;arrêt
            </label>
            <input
              id="ij-date"
              type="date"
              min={DATE_MIN}
              max={DATE_MAX}
              value={dateArret}
              onChange={(e) => setDateArret(e.target.value)}
              className={champ}
            />
            <p className="text-xs text-gray-500 mt-1">Sert à retenir le bon Smic pour le plafond.</p>
          </div>

          <div>
            <label htmlFor="ij-jours" className="block text-sm font-medium text-gray-700 mb-1">
              Durée de l&apos;arrêt (jours calendaires)
            </label>
            <input
              id="ij-jours"
              type="text"
              inputMode="numeric"
              value={jours}
              onChange={(e) => setJours(e.target.value)}
              className={champ}
              placeholder="Ex : 15"
            />
            <p className="text-xs text-gray-500 mt-1">Week-ends compris, de 1 à {IJ.joursMax} jours.</p>
          </div>

          <div>
            <label htmlFor="ij-salaire" className="block text-sm font-medium text-gray-700 mb-1">
              Salaire brut mensuel (moyenne des 3 derniers mois)
            </label>
            <div className="relative">
              <input
                id="ij-salaire"
                type="text"
                inputMode="decimal"
                value={salaire}
                onChange={(e) => setSalaire(e.target.value)}
                className={`${champ} pr-10`}
                placeholder="Ex : 2000"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">€</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">Primes et heures supplémentaires comprises.</p>
          </div>

          <div>
            <label htmlFor="ij-anciennete" className="block text-sm font-medium text-gray-700 mb-1">
              Ancienneté dans l&apos;entreprise (années)
            </label>
            <input
              id="ij-anciennete"
              type="text"
              inputMode="numeric"
              value={anciennete}
              onChange={(e) => setAnciennete(e.target.value)}
              className={champ}
              placeholder="Ex : 3"
            />
            <p className="text-xs text-gray-500 mt-1">Au moins 1 an pour le complément de l&apos;employeur.</p>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <label className="flex items-start gap-3 rounded-xl border border-[var(--line-strong)] bg-white p-4 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4"
              checked={sansCarence}
              onChange={(e) => setSansCarence(e.target.checked)}
            />
            <span>
              <span className="font-semibold text-gray-800">Pas de délai de carence</span>
              <span className="block text-gray-500">
                Reprise du travail de moins de 48 heures entre deux arrêts, ou nouvel arrêt pour la même affection de longue
                durée (ALD).
              </span>
            </span>
          </label>
          <label className="flex items-start gap-3 rounded-xl border border-[var(--line-strong)] bg-white p-4 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4"
              checked={conditions}
              onChange={(e) => setConditions(e.target.checked)}
            />
            <span>
              <span className="font-semibold text-gray-800">Je remplis les conditions du complément employeur</span>
              <span className="block text-gray-500">
                Arrêt transmis à l&apos;employeur sous 48 heures, soins en France ou dans l&apos;Espace économique européen,
                ni travailleur à domicile, ni salarié saisonnier, intermittent ou temporaire.
              </span>
            </span>
          </label>
        </div>
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Vos indemnités</h3>

        {dateArret === "" ? (
          <p className="text-sm text-gray-500">Calcul en cours…</p>
        ) : !dateValide ? (
          <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">
            Indiquez une date de début d&apos;arrêt entre le 1er février 2026 et le 31 décembre 2027.
          </p>
        ) : (
          <>
            <div className="bg-blue-600 text-white rounded-xl p-5 text-center mb-6">
              <p className="text-sm opacity-90 mb-1">Indemnité journalière de la Sécurité sociale</p>
              <p className="text-3xl sm:text-4xl font-bold">{fmtEur(r.ij)} brut / jour</p>
              <p className="text-sm opacity-90 mt-1">
                {r.joursIJ} jour{r.joursIJ > 1 ? "s" : ""} indemnisé{r.joursIJ > 1 ? "s" : ""} sur {r.jours} :{" "}
                {fmtEur(r.totalBrut)} brut, environ {fmtEur(r.totalNet)} net
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-700">
                      Salaire retenu par mois
                      <span className="block text-xs text-gray-500">
                        plafond : 1,4 × Smic de {fmtEur(smic.mensuel)} = {fmtEur(r.plafondMensuel)}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right text-gray-900 whitespace-nowrap">{fmtEur(r.salaireRetenu)}</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-700">
                      Salaire journalier de base
                      <span className="block text-xs text-gray-500">3 mois de salaire ÷ 91,25</span>
                    </td>
                    <td className="py-3 px-2 text-right text-gray-900 whitespace-nowrap">{fmtEur(r.sjb)}</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-700">
                      Indemnité journalière (50 %)
                      <span className="block text-xs text-gray-500">maximum {fmtEur(r.ijMax)} pour cet arrêt</span>
                    </td>
                    <td className="py-3 px-2 text-right font-semibold text-gray-900 whitespace-nowrap">{fmtEur(r.ij)}</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-700">Délai de carence</td>
                    <td className="py-3 px-2 text-right text-gray-900 whitespace-nowrap">
                      {r.carence} jour{r.carence > 1 ? "s" : ""}
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-700">
                      Total brut ({r.joursIJ} × {fmtEur(r.ij)})
                    </td>
                    <td className="py-3 px-2 text-right text-gray-900 whitespace-nowrap">{fmtEur(r.totalBrut)}</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-700">CSG (6,2 %) et CRDS (0,5 %)</td>
                    <td className="py-3 px-2 text-right text-gray-900 whitespace-nowrap">−{fmtEur(r.prelevements)}</td>
                  </tr>
                  <tr className="border-t-2 border-gray-300">
                    <td className="py-3 px-2 font-bold text-gray-800">IJ nettes estimées (avant impôt)</td>
                    <td className="py-3 px-2 text-right font-bold text-blue-700 whitespace-nowrap">{fmtEur(r.totalNet)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="font-semibold text-gray-800 mt-8 mb-3">Complément légal de l&apos;employeur</h4>
            {!r.droitComplement ? (
              <p className="text-sm text-gray-600">
                {conditions
                  ? "Pas de complément légal avec moins d'un an d'ancienneté. Votre convention collective peut prévoir mieux."
                  : "Conditions non remplies : pas de complément légal. Votre convention collective peut prévoir mieux."}
              </p>
            ) : r.jours <= IJ.carenceEmployeur ? (
              <p className="text-sm text-gray-600">
                Rien à percevoir de l&apos;employeur au titre de la loi : son délai de carence est de 7 jours, le complément
                commence au 8e jour d&apos;arrêt.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-2 text-gray-700">
                        {r.jours90} jour{r.jours90 > 1 ? "s" : ""} à 90 % (à partir du 8e jour)
                        <span className="block text-xs text-gray-500">
                          90 % de {fmtEur(r.brutJour)} − IJ de {fmtEur(r.ij)} = {fmtEur(r.comp90)} par jour
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right text-gray-900 whitespace-nowrap">{fmtEur(r.comp90 * r.jours90)}</td>
                    </tr>
                    {r.jours23 > 0 && (
                      <tr className="border-b border-gray-100">
                        <td className="py-3 px-2 text-gray-700">
                          {r.jours23} jour{r.jours23 > 1 ? "s" : ""} aux 2/3
                          <span className="block text-xs text-gray-500">
                            2/3 de {fmtEur(r.brutJour)} − IJ de {fmtEur(r.ij)} = {fmtEur(r.comp23)} par jour
                          </span>
                        </td>
                        <td className="py-3 px-2 text-right text-gray-900 whitespace-nowrap">{fmtEur(r.comp23 * r.jours23)}</td>
                      </tr>
                    )}
                    <tr className="border-t-2 border-gray-300">
                      <td className="py-3 px-2 font-bold text-gray-800">
                        Complément brut de l&apos;employeur
                        <span className="block text-xs font-normal text-gray-500">
                          {r.joursParTaux} jours à chaque taux au maximum avec {ancienneteNum} an{ancienneteNum > 1 ? "s" : ""}{" "}
                          d&apos;ancienneté
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right font-bold text-blue-700 whitespace-nowrap">{fmtEur(r.complement)}</td>
                    </tr>
                  </tbody>
                </table>
                <p className="mt-3 text-sm text-gray-600">
                  Sur la période, vous percevriez {fmtEur(r.totalPercu)} brut (IJ et complément) au lieu d&apos;environ{" "}
                  {fmtEur(r.salaireNormal)} de salaire brut.
                </p>
              </div>
            )}

            <div className="mt-6 rounded-xl bg-gray-50 p-4 text-sm text-gray-600 space-y-2">
              <p>
                <span className="font-semibold text-gray-800">Pour avoir droit aux IJ</span> (arrêt de 6 mois au plus) :
                avoir travaillé au moins {IJ.heures3Mois} heures sur les 3 mois civils précédant l&apos;arrêt, ou avoir cotisé
                sur au moins {IJ.smicFois6Mois.toLocaleString("fr-FR")} fois le Smic horaire sur les 6 mois civils précédents
                {smicPeriode
                  ? ` (${fmtEur(IJ.smicFois6Mois * smicPeriode.horaire)} pour un arrêt débutant en ${new Date(`${dateArret}T12:00:00Z`).toLocaleDateString("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" })})`
                  : ""}
                .
              </p>
              {r.jours > 180 && (
                <p>
                  Au-delà de 6 mois d&apos;arrêt, d&apos;autres conditions s&apos;appliquent : 12 mois d&apos;affiliation et
                  600 heures de travail sur les 12 mois précédents, ou des cotisations sur au moins 2 030 fois le Smic
                  horaire sur cette période.
                </p>
              )}
              {dernierSmicConnu && veille >= "2027-01-01" && (
                <p>
                  Plafond calculé avec le dernier Smic publié ({fmtEur(smic.horaire)} de l&apos;heure depuis le {smic.texte}) ;
                  une revalorisation d&apos;ici là le relèverait.
                </p>
              )}
            </div>
          </>
        )}

        <p className="mt-4 text-xs leading-relaxed text-gray-500">
          Estimation indicative pour un salarié du régime général payé au mois. L&apos;Assurance maladie calcule le montant
          exact à partir des salaires déclarés par l&apos;employeur ; la prévoyance ou la convention collective peuvent
          ajouter un complément plus favorable.
        </p>
      </div>

      {dateValide && salaireNum > 0 && (
        <ShareResult
          toolName="Calcul des indemnités journalières maladie"
          result={`IJ : ${fmtEur(r.ij)} brut par jour, ${fmtEur(r.totalBrut)} pour ${r.jours} jours d'arrêt`}
          details={`Salaire : ${fmtEur(salaireNum)} brut | Carence : ${r.carence} j | Complément employeur : ${fmtEur(r.complement)}`}
          toolSlug="calcul-indemnites-journalieres-arret-maladie"
        />
      )}
    </div>
  );
}

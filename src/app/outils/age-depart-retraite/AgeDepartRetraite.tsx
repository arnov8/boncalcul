"use client";

import { useEffect, useMemo, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import { AGE_TAUX_PLEIN_AUTO_MOIS, generationParDate } from "../simulateur-retraite/generations";
import {
  DECOTE_PAR_TRIMESTRE,
  NAISSANCE_MAX,
  NAISSANCE_MIN,
  calculerAgeDepart,
  dateValide,
  formatAgeMois,
} from "./calcul";

const champ =
  "w-full rounded-lg border border-gray-300 px-4 py-3 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white";

function fmtDate(iso: string | null) {
  if (!iso || !dateValide(iso)) return "—";
  return new Date(`${iso}T12:00:00Z`)
    .toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .replace(/^1 /, "1er ");
}

const fmtTaux = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 3 }) + " %";

function dureeTrimestres(t: number) {
  const ans = Math.floor(t / 4);
  const mois = (t % 4) * 3;
  return mois ? `${ans} ans et ${mois} mois` : `${ans} ans`;
}

export default function AgeDepartRetraite() {
  const [aujourdhui, setAujourdhui] = useState("");
  const [naissance, setNaissance] = useState("1966-06-15");
  const [trimestres, setTrimestres] = useState("150");
  const [ageChoisi, setAgeChoisi] = useState<number | null>(null);
  const [continuer, setContinuer] = useState(true);
  const [debutJeune, setDebutJeune] = useState(false);

  // Date du jour lue dans le navigateur après montage (projection des trimestres)
  useEffect(() => {
    const t = new Date();
    setAujourdhui(new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())).toISOString().slice(0, 10));
  }, []);

  const generation = dateValide(naissance) ? generationParDate(naissance) : undefined;
  const ageLegal = generation?.ageLegalMois ?? 64 * 12;
  // Âges proposés : de l'âge légal à 67 ans, de trimestre en trimestre
  const ages: number[] = [];
  for (let m = ageLegal; m <= AGE_TAUX_PLEIN_AUTO_MOIS; m += 3) ages.push(m);
  const ageDepart = ageChoisi !== null && ageChoisi >= ageLegal ? ageChoisi : ageLegal;

  const trimestresNum = Math.min(Math.max(Math.round(parseNombre(trimestres) || 0), 0), 240);

  const r = useMemo(
    () =>
      calculerAgeDepart({
        naissance,
        trimestresAujourdhui: trimestresNum,
        ageDepartMois: ageDepart,
        continuer,
        aujourdhui,
      }),
    [naissance, trimestresNum, ageDepart, continuer, aujourdhui],
  );

  const enAttente = continuer && aujourdhui === "";

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Votre âge de départ</h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="ret-naissance" className="block text-sm font-medium text-gray-700 mb-1">
              Date de naissance
            </label>
            <input
              id="ret-naissance"
              type="date"
              min={NAISSANCE_MIN}
              max={NAISSANCE_MAX}
              value={naissance}
              onChange={(e) => setNaissance(e.target.value)}
              className={champ}
            />
          </div>

          <div>
            <label htmlFor="ret-trimestres" className="block text-sm font-medium text-gray-700 mb-1">
              Trimestres déjà validés (tous régimes)
            </label>
            <input
              id="ret-trimestres"
              type="text"
              inputMode="numeric"
              value={trimestres}
              onChange={(e) => setTrimestres(e.target.value)}
              className={champ}
              placeholder="Ex : 150"
            />
            <p className="text-xs text-gray-500 mt-1">Chiffre de votre relevé de carrière sur info-retraite.fr.</p>
          </div>

          <div>
            <label htmlFor="ret-age" className="block text-sm font-medium text-gray-700 mb-1">
              Âge de départ envisagé
            </label>
            <select
              id="ret-age"
              value={ageDepart}
              onChange={(e) => setAgeChoisi(Number(e.target.value))}
              className={champ}
            >
              {ages.map((m) => (
                <option key={m} value={m}>
                  {formatAgeMois(m)}
                  {m === ageLegal ? " (âge légal)" : m === AGE_TAUX_PLEIN_AUTO_MOIS ? " (taux plein automatique)" : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3 sm:pt-6">
            <label className="flex items-start gap-3 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4"
                checked={continuer}
                onChange={(e) => setContinuer(e.target.checked)}
              />
              <span>Je continue à travailler jusqu&apos;au départ (4 trimestres par an)</span>
            </label>
            <label className="flex items-start gap-3 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4"
                checked={debutJeune}
                onChange={(e) => setDebutJeune(e.target.checked)}
              />
              <span>J&apos;ai commencé à travailler avant 21 ans</span>
            </label>
          </div>
        </div>
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Résultat</h3>

        {!r.ok ? (
          <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">{r.erreur}</p>
        ) : (
          <>
            <div className="bg-blue-600 text-white rounded-xl p-5 text-center mb-6">
              <p className="text-sm opacity-90 mb-1">Âge légal de départ</p>
              <p className="text-3xl sm:text-4xl font-bold">{formatAgeMois(r.generation.ageLegalMois)}</p>
              <p className="text-sm opacity-90 mt-1">soit à partir du {fmtDate(r.dateAgeLegal)}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Trimestres requis</p>
                <p className="text-xl font-bold text-gray-900">{r.generation.trimestresRequis}</p>
                <p className="text-xs text-gray-500">{dureeTrimestres(r.generation.trimestresRequis)} d&apos;assurance</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Taux plein automatique</p>
                <p className="text-xl font-bold text-gray-900">67 ans</p>
                <p className="text-xs text-gray-500">le {fmtDate(r.date67)}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-1">Taux plein estimé</p>
                <p className="text-xl font-bold text-blue-800">
                  {r.ageTauxPleinMois === null ? "…" : formatAgeMois(r.ageTauxPleinMois)}
                </p>
                <p className="text-xs text-blue-700">{r.dateTauxPlein ? `le ${fmtDate(r.dateTauxPlein)}` : ""}</p>
              </div>
            </div>

            <h4 className="font-semibold text-gray-800 mb-3">
              Si vous partez à {formatAgeMois(r.ageDepartMois)}, le {fmtDate(r.dateDepart)}
            </h4>
            {enAttente ? (
              <p className="text-sm text-gray-500">Calcul en cours…</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-2 text-gray-700">
                        Trimestres au départ
                        {r.projection && (
                          <span className="block text-xs text-gray-500">
                            {trimestresNum} aujourd&apos;hui + {r.trimestresAuDepart - trimestresNum} d&apos;ici au départ
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-2 text-right font-semibold text-gray-900">{r.trimestresAuDepart}</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-2 text-gray-700">Trimestres manquants pour la durée requise</td>
                      <td className="py-3 px-2 text-right text-gray-900">{r.decote.pourDuree}</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-2 text-gray-700">Trimestres restant jusqu&apos;aux 67 ans</td>
                      <td className="py-3 px-2 text-right text-gray-900">{r.decote.jusqua67}</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 px-2 text-gray-700">
                        Trimestres de décote retenus
                        <span className="block text-xs text-gray-500">le plus petit des deux, 20 au maximum</span>
                      </td>
                      <td className="py-3 px-2 text-right font-semibold text-gray-900">{r.decote.retenus}</td>
                    </tr>
                    <tr className="border-t-2 border-gray-300">
                      <td className="py-3 px-2 font-bold text-gray-800">
                        Taux de la pension de base
                        <span className="block text-xs font-normal text-gray-500">
                          50 % − {DECOTE_PAR_TRIMESTRE.toLocaleString("fr-FR")} point × {r.decote.retenus}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right font-bold text-blue-700 text-lg whitespace-nowrap">
                        {fmtTaux(r.decote.taux)}
                      </td>
                    </tr>
                  </tbody>
                </table>
                <p className="mt-3 text-sm text-gray-600">
                  {r.decote.retenus === 0
                    ? "Pas de décote : votre pension de base serait calculée au taux plein de 50 %."
                    : `La décote réduit votre pension de base de ${r.baissePension.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} % par rapport au taux plein.`}
                </p>
              </div>
            )}

            {r.avantAgeLegal && (
              <p className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">
                Cet âge est inférieur à l&apos;âge légal : un départ n&apos;est possible que dans un dispositif de départ
                anticipé.
              </p>
            )}

            {debutJeune && (
              <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
                <p className="font-semibold mb-1">Carrière longue : à vérifier auprès de votre caisse</p>
                <p>
                  Un départ avant {formatAgeMois(r.generation.ageLegalMois)} est possible si vous avez commencé à travailler
                  avant 16, 18, 20 ou 21 ans et justifiez de 5 trimestres en tout début de carrière (4 si vous êtes né entre
                  le 1er octobre et le 31 décembre), ainsi que d&apos;un nombre minimal de trimestres cotisés, tous régimes
                  confondus. Ces conditions dépendent de votre année de naissance et ont été assouplies pendant la
                  suspension de la réforme pour les générations 1964 à 1968. Seul le service « Obtenir mon âge de départ à
                  la retraite » de lassuranceretraite.fr dit si vous y avez droit.
                </p>
              </div>
            )}
          </>
        )}

        <p className="mt-4 text-xs leading-relaxed text-gray-500">
          Estimation indicative pour le régime général (salariés du privé), selon la loi en vigueur au 29 novembre 2026 :
          réforme de 2023 suspendue par la loi de financement de la Sécurité sociale pour 2026, pour les retraites prenant
          effet depuis le 1er septembre 2026. La projection suppose 4 trimestres validés par an ; la retraite
          complémentaire Agirc-Arrco a ses propres règles. Votre relevé de carrière fait foi.
        </p>
      </div>

      {r.ok && (
        <ShareResult
          toolName="Âge de départ à la retraite"
          result={`Âge légal : ${formatAgeMois(r.generation.ageLegalMois)} (${r.generation.trimestresRequis} trimestres requis)`}
          details={`Départ à ${formatAgeMois(r.ageDepartMois)} : taux de ${fmtTaux(r.decote.taux)} | Taux plein automatique à 67 ans`}
          toolSlug="age-depart-retraite"
        />
      )}
    </div>
  );
}

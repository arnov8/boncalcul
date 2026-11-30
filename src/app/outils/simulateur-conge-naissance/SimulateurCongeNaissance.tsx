"use client";

import { useEffect, useMemo, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import {
  CSN,
  addDays,
  addMonths,
  calculerCongeNaissance,
  parseISO,
  toISO,
  type CongePrecedent,
  type Duree,
} from "./calcul";

const fmtEur = (n: number) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

function fmtDate(iso: string) {
  const d = parseISO(iso);
  if (!d) return "—";
  return d
    .toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .replace(/^1 /, "1er ");
}

const pct = (n: number) => (n * 100).toLocaleString("fr-FR", { maximumFractionDigits: 0 }) + " %";

const champ =
  "w-full rounded-lg border border-gray-300 px-4 py-3 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white";

const DUREES: { value: Duree; label: string; aide: string }[] = [
  { value: "1", label: "1 mois", aide: "indemnisé à 70 %" },
  { value: "2", label: "2 mois d'affilée", aide: "70 % puis 60 %" },
  { value: "2f", label: "2 × 1 mois", aide: "fractionné, avec reprise entre les deux" },
];

const CONGES: { value: CongePrecedent; label: string }[] = [
  { value: "paternite", label: "Paternité et accueil de l'enfant" },
  { value: "maternite", label: "Maternité" },
  { value: "adoption", label: "Adoption" },
];

/** Défaut du congé de paternité pris dès la naissance : 3 jours de congé de naissance + 25 jours (F3156). */
const JOURS_PATERNITE_DEFAUT = 28;

export default function SimulateurCongeNaissance() {
  const [aujourdhui, setAujourdhui] = useState("");
  const [naissance, setNaissance] = useState("");
  const [premature, setPremature] = useState(false);
  const [congePrecedent, setCongePrecedent] = useState<CongePrecedent>("paternite");
  const [finConge, setFinConge] = useState("");
  const [debut, setDebut] = useState("");
  const [debut2, setDebut2] = useState("");
  const [duree, setDuree] = useState<Duree>("2");
  const [salaire, setSalaire] = useState("2200");

  // Date du jour lue dans le navigateur, après montage (pas de date « serveur » dans le HTML)
  useEffect(() => {
    const t = new Date();
    const iso = toISO(new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())));
    setAujourdhui(iso);
    setNaissance((n) => n || iso);
  }, []);

  const salaireNum = Math.min(Math.max(parseNombre(salaire) || 0, 0), 100000);
  const naissanceOk = parseISO(naissance) ? naissance : "";
  const finDefaut =
    naissanceOk && congePrecedent === "paternite" ? addDays(naissanceOk, JOURS_PATERNITE_DEFAUT) : "";
  const finEffective = parseISO(finConge) ? finConge : finDefaut;
  const afficherPremature = naissanceOk >= "2025-01-01" && naissanceOk < CSN.naissancesDepuis && congePrecedent !== "adoption";

  const { r, debutDecale } = useMemo(() => {
    const entrees = {
      naissance: naissanceOk,
      prematureAttendu2026: premature,
      congePrecedent,
      finCongePrecedent: finEffective,
      debut,
      debut2,
      duree,
      salaireNet: salaireNum,
    };
    const brut = calculerCongeNaissance(entrees);
    // Début laissé vide et délai de prévenance déjà dépassé : on propose le premier jour encore possible (1 mois)
    if (brut.ok && debut === "" && aujourdhui && brut.prevenance.dateLimite < aujourdhui) {
      const propose = addMonths(aujourdhui, 1);
      const debutPossible = propose > brut.premierJourPossible ? propose : brut.premierJourPossible;
      return { r: calculerCongeNaissance({ ...entrees, debut: debutPossible }), debutDecale: true };
    }
    return { r: brut, debutDecale: false };
  }, [naissanceOk, premature, congePrecedent, finEffective, debut, debut2, duree, salaireNum, aujourdhui]);

  const prevenanceDepassee = r.ok && aujourdhui !== "" && r.prevenance.dateLimite < aujourdhui;

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-1">Votre situation</h2>
        <p className="text-sm text-gray-500 mb-6">
          Version salarié du secteur privé. Les dates se calculent de date à date, comme le fait l&apos;Assurance maladie.
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="csn-naissance" className="block text-sm font-medium text-gray-700 mb-1">
              Date de naissance (réelle ou prévue)
            </label>
            <input
              id="csn-naissance"
              type="date"
              min="2025-01-01"
              max="2030-12-31"
              value={naissance}
              onChange={(e) => setNaissance(e.target.value)}
              className={champ}
            />
            <p className="text-xs text-gray-500 mt-1">En cas d&apos;adoption : date d&apos;arrivée de l&apos;enfant au foyer.</p>
          </div>

          <div>
            <label htmlFor="csn-salaire" className="block text-sm font-medium text-gray-700 mb-1">
              Salaire net mensuel (moyenne des 3 derniers mois)
            </label>
            <div className="relative">
              <input
                id="csn-salaire"
                type="text"
                inputMode="decimal"
                value={salaire}
                onChange={(e) => setSalaire(e.target.value)}
                className={`${champ} pr-10`}
                placeholder="Ex : 2200"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">€</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">Net avant impôt, tel qu&apos;il figure sur vos fiches de paie.</p>
          </div>
        </div>

        {afficherPremature && (
          <label className="mt-5 flex items-start gap-3 rounded-xl border border-[var(--line-strong)] bg-white p-4 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4"
              checked={premature}
              onChange={(e) => setPremature(e.target.checked)}
            />
            <span>
              <span className="font-semibold text-gray-800">Naissance prématurée</span>
              <span className="block text-gray-500">
                L&apos;enfant est né en 2025 alors que la naissance était prévue à partir du 1er janvier 2026.
              </span>
            </span>
          </label>
        )}

        <div className="mt-6">
          <span className="block text-sm font-medium text-gray-700 mb-2">Congé pris juste avant</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {CONGES.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => setCongePrecedent(c.value)}
                aria-pressed={congePrecedent === c.value}
                className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${
                  congePrecedent === c.value ? "bg-blue-600 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 mt-5">
          <div>
            <label htmlFor="csn-fin" className="block text-sm font-medium text-gray-700 mb-1">
              Dernier jour de ce congé
            </label>
            <input
              id="csn-fin"
              type="date"
              value={finConge}
              onChange={(e) => setFinConge(e.target.value)}
              className={champ}
            />
            <p className="text-xs text-gray-500 mt-1">
              {congePrecedent === "paternite"
                ? finDefaut && !finConge
                  ? `Laissé vide : ${fmtDate(finDefaut)}, soit les 3 jours de congé de naissance et les 25 jours de congé de paternité pris dès la naissance.`
                  : "Le congé de paternité (25 jours, 32 pour des naissances multiples) suit les 3 jours de congé de naissance."
                : "Le congé supplémentaire ne peut commencer qu'après la fin complète de ce congé."}
            </p>
          </div>

          <div>
            <label htmlFor="csn-debut" className="block text-sm font-medium text-gray-700 mb-1">
              Début souhaité du congé de naissance
            </label>
            <input
              id="csn-debut"
              type="date"
              value={debut}
              onChange={(e) => setDebut(e.target.value)}
              className={champ}
            />
            <p className="text-xs text-gray-500 mt-1">Laissé vide : le lendemain de la fin du congé précédent.</p>
          </div>
        </div>

        <div className="mt-6">
          <span className="block text-sm font-medium text-gray-700 mb-2">Durée choisie</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {DUREES.map((d) => (
              <button
                key={d.value}
                type="button"
                onClick={() => setDuree(d.value)}
                aria-pressed={duree === d.value}
                className={`rounded-lg px-3 py-3 text-sm transition text-left sm:text-center ${
                  duree === d.value ? "bg-blue-600 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <span className="block font-semibold">{d.label}</span>
                <span className={`block text-xs ${duree === d.value ? "text-blue-100" : "text-gray-500"}`}>{d.aide}</span>
              </button>
            ))}
          </div>
        </div>

        {duree === "2f" && (
          <div className="mt-5 sm:w-1/2">
            <label htmlFor="csn-debut2" className="block text-sm font-medium text-gray-700 mb-1">
              Début du 2e mois
            </label>
            <input
              id="csn-debut2"
              type="date"
              value={debut2}
              onChange={(e) => setDebut2(e.target.value)}
              className={champ}
            />
            <p className="text-xs text-gray-500 mt-1">Laissé vide : un mois après la fin du 1er mois.</p>
          </div>
        )}
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Votre congé de naissance</h3>

        {!r.ok ? (
          <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">{r.erreur}</p>
        ) : (
          <>
            <div className="bg-blue-600 text-white rounded-xl p-5 text-center mb-6">
              <p className="text-sm opacity-90 mb-1">Indemnité estimée versée par la CPAM</p>
              <p className="text-3xl sm:text-4xl font-bold">{fmtEur(r.totalIndemnite)}</p>
              <p className="text-sm opacity-90 mt-1">
                pour {r.periodes.length} mois de congé, soit {pct(r.tauxMaintien)} de votre salaire net
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Au plus tôt</p>
                <p className="font-bold text-gray-900">{fmtDate(r.premierJourPossible)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  {duree === "2f" ? "2e mois commencé au plus tard le" : "Congé commencé au plus tard le"}
                </p>
                <p className="font-bold text-gray-900">{fmtDate(r.dateLimiteDebut)}</p>
              </div>
              <div className={`rounded-xl p-4 ${prevenanceDepassee ? "bg-amber-50" : "bg-blue-50"}`}>
                <p className={`text-xs font-medium uppercase tracking-wide mb-1 ${prevenanceDepassee ? "text-amber-700" : "text-blue-600"}`}>
                  Prévenir l&apos;employeur au plus tard le
                </p>
                <p className={`font-bold ${prevenanceDepassee ? "text-amber-900" : "text-blue-800"}`}>
                  {fmtDate(r.prevenance.dateLimite)}
                </p>
                <p className={`text-xs mt-1 ${prevenanceDepassee ? "text-amber-800" : "text-blue-700"}`}>
                  délai de {r.prevenance.delai}
                  {prevenanceDepassee ? " : date passée, décalez le début du congé" : ""}
                </p>
              </div>
            </div>

            {debutDecale && (
              <p className="mb-6 rounded-xl bg-blue-50 border border-blue-200 p-3 text-sm text-blue-900">
                Début proposé le {fmtDate(r.periodes[0].debut)} : vous devez prévenir votre employeur 1 mois à l&apos;avance,
                le congé ne peut donc plus commencer plus tôt. Choisissez une autre date si vous le souhaitez.
              </p>
            )}

            {r.alertes.length > 0 && (
              <ul className="mb-6 space-y-2">
                {r.alertes.map((a) => (
                  <li key={a} className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">
                    {a}
                  </li>
                ))}
              </ul>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-600">
                    <th className="text-left py-3 px-2 font-semibold">Période</th>
                    <th className="text-right py-3 px-2 font-semibold">Jours</th>
                    <th className="text-right py-3 px-2 font-semibold whitespace-nowrap">Indemnité / jour</th>
                    <th className="text-right py-3 px-2 font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {r.periodes.map((p) => (
                    <tr key={p.rang} className="border-b border-gray-100">
                      <td className="py-3 px-2 text-gray-800">
                        <span className="font-medium">{p.rang === 1 ? "1er mois" : "2e mois"}</span> ({pct(p.taux)})
                        <span className="block text-xs text-gray-500">
                          du {fmtDate(p.debut)} au {fmtDate(p.fin)}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right text-gray-700">{p.jours}</td>
                      <td className="py-3 px-2 text-right text-gray-700 whitespace-nowrap">{fmtEur(p.ij)}</td>
                      <td className="py-3 px-2 text-right font-semibold text-blue-700 whitespace-nowrap">{fmtEur(p.montant)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={3} className="py-3 px-2 text-right text-gray-700">
                      Salaire net non perçu ({r.periodes.length} × {fmtEur(salaireNum)})
                    </td>
                    <td className="py-3 px-2 text-right text-gray-800 whitespace-nowrap">{fmtEur(r.salaireNetPerdu)}</td>
                  </tr>
                  <tr className="border-t-2 border-gray-300">
                    <td colSpan={3} className="py-3 px-2 text-right font-bold text-gray-800">Perte de revenu estimée</td>
                    <td className="py-3 px-2 text-right font-bold text-gray-900 whitespace-nowrap">−{fmtEur(r.perte)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 rounded-xl bg-gray-50 p-4 text-sm text-gray-600 space-y-2">
              <p>
                <span className="font-semibold text-gray-800">Détail du calcul :</span> indemnité journalière = salaire net
                {r.plafonne ? ` plafonné à ${fmtEur(CSN.plafondNetMensuel)}` : ""} × 3 ÷ 91,25 × 70 % le 1er mois (60 % le 2e),
                dans la limite de {fmtEur(CSN.ijMaxMois1)} puis {fmtEur(CSN.ijMaxMois2)} par jour ; chaque mois est payé pour
                tous ses jours calendaires.
              </p>
              {r.transitoire && (
                <p>
                  Enfant né (ou attendu) entre le 1er janvier et le 30 juin 2026 : régime transitoire, le congé se prend à partir
                  du 1er juillet 2026 et doit avoir débuté au plus tard le 31 mars 2027.
                </p>
              )}
              {r.plafonne && (
                <p>
                  Votre salaire dépasse le plafond retenu par l&apos;Assurance maladie ({fmtEur(CSN.plafondNetMensuel)} net,
                  soit le plafond de la Sécurité sociale {CSN.anneePlafond} de {fmtEur(CSN.pmssBrut)} brut) : l&apos;indemnité
                  est calculée sur ce plafond.
                </p>
              )}
            </div>
          </>
        )}

        <p className="mt-4 text-xs leading-relaxed text-gray-500">
          Estimation indicative, établie avec les règles et plafonds {CSN.anneePlafond} publiés par l&apos;Assurance maladie (le
          plafond est revalorisé chaque 1er janvier). Le montant exact est calculé par votre CPAM (ou la MSA) à partir des
          salaires transmis par votre employeur.
        </p>
      </div>

      {r.ok && salaireNum > 0 && (
        <ShareResult
          toolName="Simulateur congé de naissance"
          result={`Indemnité estimée : ${fmtEur(r.totalIndemnite)} pour ${r.periodes.length} mois`}
          details={`Du ${fmtDate(r.periodes[0].debut)} | Prévenir l'employeur au plus tard le ${fmtDate(r.prevenance.dateLimite)} | Perte de revenu : ${fmtEur(r.perte)}`}
          toolSlug="simulateur-conge-naissance"
        />
      )}
    </div>
  );
}

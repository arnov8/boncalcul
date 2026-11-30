"use client";

import { useMemo, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import {
  ABATTEMENT_HANDICAP,
  DON_FAMILIAL_ARGENT,
  DON_LOGEMENT_PLAFOND,
  LIENS,
  calculerDroits,
  eligibleDonArgent,
  regle,
  type Lien,
  type Mode,
} from "./droits";

const MAX = 1_000_000_000;

function eur(n: number, dec = false): string {
  return (
    n.toLocaleString("fr-FR", { minimumFractionDigits: dec ? 2 : 0, maximumFractionDigits: dec ? 2 : 0 }) + " €"
  );
}
const pct = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + " %";

function lire(v: string): number | null {
  if (v.trim() === "") return 0;
  const n = parseNombre(v);
  return Number.isFinite(n) && n >= 0 && n <= MAX ? n : null;
}

function Champ({
  id,
  label,
  value,
  onChange,
  aide,
  erreur,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  aide?: string;
  erreur?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-10 text-lg focus:ring-2 focus:ring-blue-500 outline-none"
          aria-invalid={erreur}
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">€</span>
      </div>
      {aide && <p className="text-xs text-gray-500 mt-1">{aide}</p>}
      {erreur && <p className="text-xs text-red-600 mt-1">Montant invalide (0 à 1 milliard d&apos;euros).</p>}
    </div>
  );
}

function Case({
  checked,
  onChange,
  titre,
  texte,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  titre: string;
  texte: string;
}) {
  return (
    <label className="flex items-start gap-3 rounded-xl border border-[var(--line-strong)] bg-white p-4 text-sm text-gray-700 cursor-pointer">
      <input type="checkbox" className="mt-0.5 h-4 w-4" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>
        <span className="font-semibold text-gray-800">{titre}</span>
        <span className="block text-gray-500">{texte}</span>
      </span>
    </label>
  );
}

export default function CalculDroitsSuccession() {
  const [mode, setMode] = useState<Mode>("succession");
  const [lien, setLien] = useState<Lien>("enfant");
  const [montant, setMontant] = useState("250000");
  const [anterieur, setAnterieur] = useState("");
  const [handicap, setHandicap] = useState(false);
  const [nbRep, setNbRep] = useState("2");
  const [frereExonere, setFrereExonere] = useState(false);
  const [donFamilial, setDonFamilial] = useState(false);
  const [donLogement, setDonLogement] = useState(false);

  const liens = LIENS[mode];
  const lienRetenu = liens.includes(lien) ? lien : liens[0];
  const r = regle(mode, lienRetenu);
  const montantNum = lire(montant);
  const anterieurNum = lire(anterieur);
  const nbRepNum = Math.floor(parseNombre(nbRep));
  const nbRepOk = !r.partage || (Number.isFinite(nbRepNum) && nbRepNum >= 1 && nbRepNum <= 50);
  const valide = montantNum !== null && montantNum > 0 && anterieurNum !== null && nbRepOk;
  const argent = mode === "donation" && eligibleDonArgent(lienRetenu);

  const res = useMemo(
    () =>
      valide
        ? calculerDroits({
            mode,
            lien: lienRetenu,
            montant: montantNum ?? 0,
            handicap,
            donationsAnterieures: anterieurNum ?? 0,
            nbRepresentants: r.partage ? nbRepNum : 1,
            frereExonere,
            donFamilial: argent && donFamilial,
            donLogement: argent && donLogement,
          })
        : null,
    [valide, mode, lienRetenu, montantNum, handicap, anterieurNum, r.partage, nbRepNum, frereExonere, argent, donFamilial, donLogement],
  );

  const quoi = mode === "succession" ? "succession" : "donation";

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <div className="tabs mb-6" role="tablist" aria-label="Type de transmission">
          {(["succession", "donation"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              className="tab"
              onClick={() => setMode(m)}
            >
              {m === "succession" ? "Héritage (succession)" : "Donation de son vivant"}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label htmlFor="lien" className="block text-sm font-medium text-gray-700 mb-1">
              {mode === "succession" ? "Votre lien avec le défunt" : "Lien du bénéficiaire avec le donateur"}
            </label>
            <select
              id="lien"
              value={lienRetenu}
              onChange={(e) => setLien(e.target.value as Lien)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {liens.map((l) => (
                <option key={l} value={l}>
                  {regle(mode, l).label}
                </option>
              ))}
            </select>
          </div>

          <Champ
            id="montant"
            label={mode === "succession" ? "Votre part nette dans la succession" : "Montant de la donation"}
            value={montant}
            onChange={setMontant}
            aide={
              mode === "succession"
                ? "Biens reçus moins votre part des dettes et frais déductibles, hors assurance vie."
                : "Valeur du bien ou de la somme donnée par cette personne."
            }
            erreur={montantNum === null}
          />
          <Champ
            id="anterieur"
            label={`Donations déjà reçues de ${mode === "succession" ? "cette personne" : "ce donateur"} depuis moins de 15 ans`}
            value={anterieur}
            onChange={setAnterieur}
            aide="Valeur au jour de chaque donation. N'ajoutez pas les dons de sommes d'argent exonérés et déclarés."
            erreur={anterieurNum === null}
          />

          {r.partage && (
            <div>
              <label htmlFor="nbrep" className="block text-sm font-medium text-gray-700 mb-1">
                Nombre de bénéficiaires venant à la place de ce parent
              </label>
              <input
                id="nbrep"
                type="text"
                inputMode="numeric"
                value={nbRep}
                onChange={(e) => setNbRep(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 outline-none"
                aria-invalid={!nbRepOk}
              />
              <p className="text-xs text-gray-500 mt-1">
                L&apos;abattement de {eur(r.abattement)} est partagé à parts égales entre eux.
              </p>
              {!nbRepOk && <p className="text-xs text-red-600 mt-1">Entre 1 et 50.</p>}
            </div>
          )}
        </div>

        <div className="mt-6 space-y-3">
          <Case
            checked={handicap}
            onChange={setHandicap}
            titre={`Le bénéficiaire est en situation de handicap (abattement de ${eur(ABATTEMENT_HANDICAP)})`}
            texte="Infirmité physique ou mentale l'empêchant de travailler dans des conditions normales de rentabilité ; cumulable avec l'abattement lié au lien de parenté."
          />
          {mode === "succession" && lienRetenu === "frere-soeur" && (
            <Case
              checked={frereExonere}
              onChange={setFrereExonere}
              titre="Je remplis les 3 conditions d'exonération"
              texte="Domicilié avec le défunt pendant les 5 ans avant le décès ; célibataire, veuf, divorcé ou séparé de corps ; plus de 50 ans ou infirmité empêchant de travailler."
            />
          )}
          {argent && (
            <>
              <Case
                checked={donFamilial}
                onChange={setDonFamilial}
                titre={`Don familial de somme d'argent : ${eur(DON_FAMILIAL_ARGENT)} exonérés en plus`}
                texte="Donateur de moins de 80 ans, bénéficiaire majeur (ou émancipé), don par chèque, virement, mandat ou espèces, déclaré dans le mois. Neveu ou nièce : seulement si le donateur n'a pas de descendant. Une fois tous les 15 ans."
              />
              <Case
                checked={donLogement}
                onChange={setDonLogement}
                titre={`Don pour un logement neuf ou une rénovation énergétique : jusqu'à ${eur(DON_LOGEMENT_PLAFOND)} exonérés`}
                texte="Sommes versées jusqu'au 31 décembre 2026 et utilisées dans les 6 mois pour acheter un logement neuf ou en VEFA, ou financer des travaux éligibles à MaPrimeRénov' dans sa résidence principale ; logement occupé ou loué comme résidence principale pendant 5 ans. Neveu ou nièce : à défaut de descendant. Plafond de 300 000 € par bénéficiaire, tous donateurs confondus."
              />
            </>
          )}
        </div>
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Résultat</h3>
        {!res ? (
          <p className="text-sm text-gray-600">Indiquez le montant reçu pour obtenir l&apos;estimation.</p>
        ) : res.exonereTotal ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="font-semibold text-emerald-900">Aucun droit de succession à payer</p>
            <p className="text-sm text-emerald-900 mt-1">
              {lienRetenu === "conjoint"
                ? "L'époux ou le partenaire de Pacs survivant est exonéré de droits de succession."
                : "Le frère ou la sœur qui remplit les 3 conditions est exonéré ; il faut pouvoir le justifier."}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-600 text-white rounded-xl p-4 text-center">
                <p className="text-xs font-medium uppercase tracking-wide opacity-90 mb-1">Droits de {quoi}</p>
                <p className="text-2xl font-bold">{eur(res.droits, true)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Montant net reçu</p>
                <p className="text-2xl font-bold text-gray-900">{eur(res.netRecu, true)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Taux moyen</p>
                <p className="text-2xl font-bold text-gray-900">{pct(res.tauxMoyen)}</p>
              </div>
            </div>

            <div className="rounded-xl bg-gray-50 p-4 text-sm text-gray-700 space-y-1">
              <p className="font-semibold text-gray-800 mb-1">Détail du calcul</p>
              <p>Montant reçu : {eur(montantNum ?? 0)}</p>
              {res.exonerations.map((x) => (
                <p key={x.label}>
                  − {x.label} : {eur(x.montant)}
                </p>
              ))}
              <p>
                − Abattement : {eur(res.abattementApplique)}{" "}
                <span className="text-gray-500">
                  (lien de parenté {eur(res.abattementLien)}
                  {res.abattementHandicap > 0 ? ` + handicap ${eur(res.abattementHandicap)}` : ""}
                  {res.abattementDejaUtilise > 0 ? `, dont ${eur(res.abattementDejaUtilise)} déjà utilisés par des donations de moins de 15 ans` : ""})
                </span>
              </p>
              <p className="font-semibold">= Part taxable : {eur(res.baseTaxable)}</p>
              {res.tranchesDejaUtilisees > 0 && (
                <p className="text-gray-500">
                  Les donations rappelées ont déjà été taxées sur {eur(res.tranchesDejaUtilisees)} : le barème reprend à partir
                  de ce montant.
                </p>
              )}
            </div>

            {res.lignes.length > 0 && (
              <div className="overflow-x-auto mt-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-600">
                      <th className="text-left py-2 pr-3 font-semibold">Tranche</th>
                      <th className="text-right py-2 px-3 font-semibold">Taux</th>
                      <th className="text-right py-2 px-3 font-semibold">Assiette</th>
                      <th className="text-right py-2 pl-3 font-semibold">Droits</th>
                    </tr>
                  </thead>
                  <tbody>
                    {res.lignes.map((l) => (
                      <tr key={l.de} className="border-b border-gray-100">
                        <td className="py-2 pr-3 text-gray-800 whitespace-nowrap">
                          {l.a === Infinity ? `Au-delà de ${eur(l.de)}` : `${eur(l.de)} à ${eur(l.a)}`}
                        </td>
                        <td className="py-2 px-3 text-right">{pct(l.taux * 100)}</td>
                        <td className="py-2 px-3 text-right whitespace-nowrap">{eur(l.base)}</td>
                        <td className="py-2 pl-3 text-right whitespace-nowrap font-semibold">{eur(l.droits, true)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <p className="mt-4 text-xs leading-relaxed text-gray-500">
              Estimation indicative, barème et abattements en vigueur au 29 novembre 2026. Les donations rappelées sont
              supposées avoir bénéficié des abattements actuels. Non pris en compte : assurance vie, démembrement de propriété,
              exonérations propres à certains biens (entreprise, bois et forêts, biens ruraux…), dons à une association sur la part reçue. Pour un calcul définitif, adressez-vous
              à un notaire ou au service de l&apos;enregistrement.
            </p>
          </>
        )}
      </div>

      {res && (
        <ShareResult
          toolName={mode === "succession" ? "Calcul des droits de succession" : "Calcul des droits de donation"}
          result={`Droits de ${quoi} : ${eur(res.droits, true)}`}
          details={`${r.label} | montant reçu ${eur(montantNum ?? 0)} | abattement ${eur(res.abattementApplique)} | net ${eur(res.netRecu, true)}`}
          toolSlug="calcul-droits-succession"
        />
      )}
    </div>
  );
}

"use client";

import { useMemo, useState, type ReactNode } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import {
  ABATTEMENT_CONTRAT_COURT,
  ABATTEMENT_CONTRAT_COURT_DEPUIS,
  GRILLES,
  TAUX,
  complementTauxParDefaut,
  retenueTauxParDefaut,
  type Zone,
} from "./grilles";

type Mode = "neutre" | "perso";

const BASE_MAX = 1_000_000;
const TAUX_MAX = 50;

const eur = (n: number) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const eur0 = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 0 });
const pct = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });

/** Champ texte numérique : renvoie la valeur, ou null si vide, ou NaN si invalide. */
function lire(v: string): number | null {
  if (v.trim() === "") return null;
  const n = parseNombre(v);
  return Number.isFinite(n) ? n : NaN;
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

const champ =
  "w-full rounded-lg border border-gray-300 px-4 py-3 text-lg outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500";

export default function CalculTauxPAS() {
  const [base, setBase] = useState("2500");
  const [zone, setZone] = useState<Zone>("metropole");
  const [mode, setMode] = useState<Mode>("neutre");
  const [tauxPerso, setTauxPerso] = useState("");
  const [contratCourt, setContratCourt] = useState(false);
  const [netAvant, setNetAvant] = useState("");

  const baseNum = lire(base);
  const tauxNum = lire(tauxPerso);
  const netAvantNum = lire(netAvant);

  const erreurBase =
    baseNum === null
      ? "Saisissez le montant net imposable du mois."
      : Number.isNaN(baseNum) || baseNum < 0
        ? "Montant invalide."
        : baseNum > BASE_MAX
          ? `Montant limité à ${eur0(BASE_MAX)} € par mois.`
          : "";
  const erreurTaux =
    tauxNum === null
      ? mode === "perso"
        ? "Saisissez votre taux personnalisé (il figure sur votre fiche de paie ou votre espace impots.gouv.fr)."
        : ""
      : Number.isNaN(tauxNum) || tauxNum < 0 || tauxNum > TAUX_MAX
        ? `Taux entre 0 et ${TAUX_MAX} %.`
        : "";
  const erreurNet =
    netAvantNum !== null && (Number.isNaN(netAvantNum) || netAvantNum < 0 || netAvantNum > BASE_MAX)
      ? "Montant invalide."
      : "";

  const grille = GRILLES[zone];

  const r = useMemo(() => {
    if (erreurBase || baseNum === null) return null;
    const b = baseNum;
    const defaut = retenueTauxParDefaut(b, grille.bornes, mode === "neutre" && contratCourt);
    const tp = !erreurTaux && tauxNum !== null ? tauxNum : null;
    let taux: number;
    let retenue: number;
    let complement = { exact: 0, arrondi: 0, aVerser: 0 };
    let tropPreleve = 0;
    if (mode === "perso") {
      if (tp === null) return null;
      taux = tp;
      retenue = Math.round(b * tp) / 100;
    } else {
      taux = defaut.taux;
      retenue = defaut.retenue;
      if (tp !== null) {
        complement = complementTauxParDefaut(b, tp, defaut.retenue);
        tropPreleve = Math.max(0, defaut.retenue - (b * tp) / 100);
      }
    }
    const netVerse = (netAvantNum !== null && !erreurNet ? netAvantNum : b) - retenue;
    return { b, defaut, taux, retenue, complement, tropPreleve, tp, netVerse, netApresComplement: netVerse - complement.aVerser };
  }, [baseNum, erreurBase, grille, contratCourt, mode, tauxNum, erreurTaux, netAvantNum, erreurNet]);

  const netSaisi = netAvantNum !== null && !erreurNet;

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="mb-6 text-xl font-bold text-gray-800">Votre prélèvement à la source</h2>

        <div className="mb-5">
          <label htmlFor="pas-base" className="mb-1 block text-sm font-medium text-gray-700">
            Montant net imposable du mois
          </label>
          <div className="relative">
            <input
              id="pas-base"
              type="text"
              inputMode="decimal"
              value={base}
              onChange={(e) => setBase(e.target.value)}
              className={`${champ} pr-10`}
              placeholder="Ex : 2 500"
              aria-invalid={!!erreurBase}
              aria-describedby="pas-base-aide"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 font-medium text-gray-400">€</span>
          </div>
          <p id="pas-base-aide" className="mt-1 text-xs text-gray-500">
            Ligne « net imposable » (ou « montant net imposable ») de la fiche de paie, primes et avantages en nature du mois
            compris. Ce n&apos;est pas le net à payer.
          </p>
          {erreurBase && <p className="mt-1 text-sm text-red-600">{erreurBase}</p>}
        </div>

        <div className="mb-5">
          <span className="mb-2 block text-sm font-medium text-gray-700">Taux appliqué</span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Bouton actif={mode === "neutre"} onClick={() => setMode("neutre")}>
              Taux neutre (grille officielle)
            </Bouton>
            <Bouton actif={mode === "perso"} onClick={() => setMode("perso")}>
              Mon taux personnalisé
            </Bouton>
          </div>
        </div>

        <div className="mb-5">
          <span className="mb-2 block text-sm font-medium text-gray-700">Domicile fiscal</span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {(Object.keys(GRILLES) as Zone[]).map((z) => (
              <Bouton key={z} actif={zone === z} onClick={() => setZone(z)}>
                {GRILLES[z].label}
              </Bouton>
            ))}
          </div>
        </div>

        {mode === "neutre" && (
          <>
            <label className="mb-5 flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--line-strong)] bg-white p-4 text-sm text-gray-700">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4"
                checked={contratCourt}
                onChange={(e) => setContratCourt(e.target.checked)}
              />
              <span>
                <span className="font-semibold text-gray-800">CDD ou mission d&apos;intérim de 2 mois au plus</span>
                <span className="block text-gray-500">
                  Pendant les 2 premiers mois, l&apos;employeur retire {eur0(ABATTEMENT_CONTRAT_COURT)} € de la base avant
                  d&apos;appliquer la grille (montant en vigueur depuis le {ABATTEMENT_CONTRAT_COURT_DEPUIS}).
                </span>
              </span>
            </label>
          </>
        )}

        <div className="mb-5">
          <label htmlFor="pas-taux" className="mb-1 block text-sm font-medium text-gray-700">
            {mode === "perso" ? "Votre taux personnalisé" : "Votre taux personnalisé (facultatif, pour comparer)"}
          </label>
          <div className="relative">
            <input
              id="pas-taux"
              type="text"
              inputMode="decimal"
              value={tauxPerso}
              onChange={(e) => setTauxPerso(e.target.value)}
              className={`${champ} pr-10`}
              placeholder="Ex : 7,4"
              aria-invalid={!!erreurTaux}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 font-medium text-gray-400">%</span>
          </div>
          {mode === "neutre" && (
            <p className="mt-1 text-xs text-gray-500">
              Si vous avez choisi de ne pas transmettre votre taux à l&apos;employeur, indiquez-le pour estimer le complément à
              verser chaque mois aux impôts.
            </p>
          )}
          {erreurTaux && <p className="mt-1 text-sm text-red-600">{erreurTaux}</p>}
        </div>

        <div>
          <label htmlFor="pas-net" className="mb-1 block text-sm font-medium text-gray-700">
            Net à payer avant impôt (facultatif)
          </label>
          <div className="relative">
            <input
              id="pas-net"
              type="text"
              inputMode="decimal"
              value={netAvant}
              onChange={(e) => setNetAvant(e.target.value)}
              className={`${champ} pr-10`}
              placeholder="Ex : 2 410"
              aria-invalid={!!erreurNet}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 font-medium text-gray-400">€</span>
          </div>
          <p className="mt-1 text-xs text-gray-500">
            Pour obtenir le montant réellement versé sur votre compte. À défaut, le calcul part du net imposable.
          </p>
          {erreurNet && <p className="mt-1 text-sm text-red-600">{erreurNet}</p>}
        </div>
      </div>

      {r && (
        <div className="panel p-6 md:p-8" aria-live="polite">
          <h3 className="mb-4 text-lg font-bold text-gray-800">Résultat</h3>

          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-blue-50 p-4 text-center">
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-blue-600">
                {mode === "neutre" ? "Taux neutre" : "Taux personnalisé"}
              </p>
              <p className="text-2xl font-bold text-blue-700">{pct(r.taux)}&nbsp;%</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-4 text-center">
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">Impôt prélevé</p>
              <p className="text-2xl font-bold text-gray-900">{eur(r.retenue)}&nbsp;€</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-4 text-center">
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
                {netSaisi ? "Net versé" : "Net imposable après impôt"}
              </p>
              <p className="text-2xl font-bold text-gray-900">{eur(r.netVerse)}&nbsp;€</p>
            </div>
          </div>

          <div className="space-y-2 rounded-xl bg-gray-50 p-5 text-sm">
            <h4 className="mb-1 font-semibold text-gray-700">Détail du calcul</h4>
            {mode === "neutre" ? (
              <>
                {contratCourt && (
                  <p className="text-gray-700">
                    Base après abattement « contrat court » : {eur(r.b)} € − {eur0(ABATTEMENT_CONTRAT_COURT)} € ={" "}
                    <strong>{eur(r.defaut.assiette)} €</strong>
                  </p>
                )}
                <p className="text-gray-700">
                  Grille {grille.court} : une base de {eur(r.defaut.assiette)} € se situe dans la tranche{" "}
                  {r.defaut.rang === 0
                    ? `inférieure à ${eur0(grille.bornes[0])} €`
                    : r.defaut.trancheSuivante === null
                      ? `d'au moins ${eur0(r.defaut.debutTranche)} €`
                      : `de ${eur0(r.defaut.debutTranche)} € à moins de ${eur0(r.defaut.trancheSuivante)} €`}{" "}
                  → taux de <strong>{pct(r.defaut.taux)} %</strong>.
                </p>
                <p className="text-gray-700">
                  Impôt prélevé : {eur(r.defaut.assiette)} € × {pct(r.defaut.taux)} % = <strong>{eur(r.retenue)} €</strong>
                </p>
                {r.defaut.trancheSuivante !== null && r.defaut.tauxSuivant !== null && (
                  <p className="text-gray-500">
                    Le taux passe à {pct(r.defaut.tauxSuivant)} % dès {eur0(r.defaut.trancheSuivante)} € de base (encore{" "}
                    {eur(r.defaut.trancheSuivante - r.defaut.assiette)} €). Le taux neutre s&apos;applique à toute la base,
                    pas seulement à la part qui dépasse.
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="text-gray-700">
                  Impôt prélevé : {eur(r.b)} € × {pct(r.taux)} % = <strong>{eur(r.retenue)} €</strong>
                </p>
                <p className="text-gray-500">
                  Pour comparaison, le taux neutre (grille {grille.court}) serait de {pct(r.defaut.taux)} % pour
                  cette base, soit {eur(r.defaut.retenue)} € prélevés.
                </p>
              </>
            )}
            <p className="text-gray-700">
              {netSaisi ? (
                <>
                  Net versé : {eur(netAvantNum as number)} € − {eur(r.retenue)} € = <strong>{eur(r.netVerse)} €</strong>
                </>
              ) : (
                <>
                  Net imposable après impôt : {eur(r.b)} € − {eur(r.retenue)} € = <strong>{eur(r.netVerse)} €</strong>{" "}
                  <span className="text-gray-500">(le net réellement versé est plus faible : CSG-CRDS non déductible, mutuelle…)</span>
                </>
              )}
            </p>
          </div>

          {mode === "neutre" && r.tp !== null && (
            <div
              className={`mt-4 rounded-xl border p-5 text-sm ${
                r.complement.aVerser > 0 ? "border-amber-200 bg-amber-50 text-amber-900" : "border-green-200 bg-green-50 text-green-900"
              }`}
            >
              {r.complement.arrondi > 0 ? (
                <>
                  <p className="font-semibold">
                    Complément à verser aux impôts :{" "}
                    {r.complement.aVerser > 0 ? `${eur0(r.complement.aVerser)} € ce mois-ci` : "aucun ce mois-ci (moins de 5 €)"}
                  </p>
                  <p className="mt-1">
                    Votre taux personnalisé donnerait {eur((r.b * r.tp) / 100)} € ({eur(r.b)} € × {pct(r.tp)} %), l&apos;employeur
                    retient {eur(r.retenue)} € : écart de {eur(r.complement.exact)} €, arrondi à l&apos;euro. Si vous avez opté
                    pour le taux neutre, ce complément se déclare et se paie chaque mois dans votre espace impots.gouv.fr, au plus
                    tard le dernier jour du mois suivant.
                  </p>
                  {r.complement.aVerser > 0 && (
                    <p className="mt-1">
                      Après complément, il vous reste <strong>{eur(r.netApresComplement)} €</strong>.
                    </p>
                  )}
                </>
              ) : (
                <p>
                  Le taux neutre retient au moins autant que votre taux personnalisé ({pct(r.tp)} %) : aucun complément à verser.
                  {r.tropPreleve > 0 && (
                    <> Le trop-prélevé ({eur(r.tropPreleve)} € ce mois-ci) vous sera rendu après la déclaration de revenus, l&apos;été suivant.</>
                  )}
                </p>
              )}
            </div>
          )}

          <p className="mt-4 text-xs leading-relaxed text-gray-500">
            Résultat indicatif. Grilles du taux par défaut en vigueur depuis le 1er mai 2026 (BOFiP BOI-BAREME-000037), base
            mensuelle. Pour un versement trimestriel, annuel ou hebdomadaire, l&apos;employeur ramène le montant au mois avant
            de lire la grille. Le montant exact figure sur votre fiche de paie.
          </p>
        </div>
      )}

      {r && (
        <ShareResult
          toolName="Taux de prélèvement à la source"
          result={`${pct(r.taux)} % — ${eur(r.retenue)} € prélevés`}
          details={`Net imposable : ${eur(r.b)} € | ${mode === "neutre" ? `Taux neutre, ${grille.court}${contratCourt ? ", contrat court" : ""}` : "Taux personnalisé"} | ${netSaisi ? "Net versé" : "Net imposable après impôt"} : ${eur(r.netVerse)} €`}
          toolSlug="calcul-taux-prelevement-source"
        />
      )}

      <div className="panel p-6 md:p-8">
        <h3 className="mb-1 text-lg font-bold text-gray-800">Grille du taux neutre — {grille.label}</h3>
        <p className="mb-4 text-sm text-gray-500">Applicable depuis le 1er mai 2026, base mensuelle nette imposable.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-2 py-3 text-left font-semibold text-gray-600">Base mensuelle</th>
                <th className="px-2 py-3 text-right font-semibold text-gray-600">Taux</th>
              </tr>
            </thead>
            <tbody>
              {TAUX.map((t, i) => {
                const de = i === 0 ? null : grille.bornes[i - 1];
                const a = i < grille.bornes.length ? grille.bornes[i] : null;
                const actif = mode === "neutre" && r !== null && r.defaut.rang === i;
                return (
                  <tr key={i} className={`border-b border-gray-100 ${actif ? "bg-blue-50 font-semibold text-blue-800" : "text-gray-700"}`}>
                    <td className="whitespace-nowrap px-2 py-2">
                      {de === null ? `Moins de ${eur0(a as number)} €` : a === null ? `${eur0(de)} € et plus` : `De ${eur0(de)} € à moins de ${eur0(a)} €`}
                    </td>
                    <td className="whitespace-nowrap px-2 py-2 text-right">{pct(t)} %</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

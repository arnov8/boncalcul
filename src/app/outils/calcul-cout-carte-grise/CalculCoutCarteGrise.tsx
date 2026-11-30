"use client";

import { useEffect, useMemo, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import {
  REGIONS,
  calculerCarteGrise,
  type Energie,
  type RegionId,
  type Situation,
} from "./bareme";

const eur = (n: number) =>
  `${n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
const nombre = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });

function isoDuJour(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

const champ =
  "w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white";
const etiquette = "block text-sm font-medium text-gray-700 mb-1";

const SITUATIONS: { value: Situation; label: string; aide: string }[] = [
  { value: "neuf", label: "Véhicule neuf", aide: "1re immatriculation en France" },
  { value: "occasion-france", label: "Occasion déjà immatriculée en France", aide: "changement de titulaire" },
  { value: "import", label: "Occasion importée", aide: "1re immatriculation en France" },
];

const ENERGIES: { value: Energie; label: string }[] = [
  { value: "thermique", label: "Essence ou gazole" },
  { value: "micro-hybride", label: "Micro-hybride (moteur électrique < 30 kW)" },
  { value: "hybride", label: "Hybride non rechargeable (moteur électrique ≥ 30 kW)" },
  { value: "hybride-rechargeable", label: "Hybride rechargeable (autonomie électrique en ville > 50 km)" },
  { value: "e85", label: "Superéthanol E85" },
  { value: "electrique", label: "100 % électrique ou hydrogène" },
];

export default function CalculCoutCarteGrise() {
  const [region, setRegion] = useState<RegionId>("ile-de-france");
  const [cv, setCv] = useState("6");
  const [situation, setSituation] = useState<Situation>("neuf");
  const [energie, setEnergie] = useState<Energie>("thermique");
  const [co2, setCo2] = useState("125");
  const [masse, setMasse] = useState("1350");
  const [datePremiere, setDatePremiere] = useState("2023-05-15");
  const [cmi, setCmi] = useState(false);
  const [enfants, setEnfants] = useState("0");
  // Date du jour lue après montage : le rendu serveur et le premier rendu client restent identiques
  const [aujourdhui, setAujourdhui] = useState("2026-11-29");
  useEffect(() => {
    setAujourdhui(isoDuJour(new Date()));
  }, []);

  const avecMalus = situation !== "occasion-france";
  const malusPossible = avecMalus && energie !== "electrique" && !cmi;

  const r = useMemo(
    () =>
      calculerCarteGrise({
        region,
        cv: Math.round(parseNombre(cv)),
        situation,
        energie,
        co2: Math.round(parseNombre(co2) || 0),
        masse: Math.round(parseNombre(masse) || 0),
        datePremiereImmat: datePremiere,
        dateDemande: aujourdhui,
        cmiInvalidite: cmi,
        enfants: Math.min(Math.max(Math.floor(parseNombre(enfants) || 0), 0), 20),
      }),
    [region, cv, situation, energie, co2, masse, datePremiere, aujourdhui, cmi, enfants],
  );

  const totalMalus = (r.malusCO2?.montant ?? 0) + (r.malusMasse?.montant ?? 0);

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Calculer le prix de la carte grise</h2>

        <fieldset className="mb-6">
          <legend className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3">Situation</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {SITUATIONS.map((s) => (
              <button
                key={s.value}
                type="button"
                onClick={() => setSituation(s.value)}
                aria-pressed={situation === s.value}
                className={`rounded-lg px-4 py-3 text-left text-sm transition-colors ${
                  situation === s.value ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <span className="block font-semibold">{s.label}</span>
                <span className={`block text-xs ${situation === s.value ? "text-blue-100" : "text-gray-500"}`}>{s.aide}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label htmlFor="cg-region" className={etiquette}>Région de domicile</label>
            <select id="cg-region" value={region} onChange={(e) => setRegion(e.target.value as RegionId)} className={champ}>
              {REGIONS.map((reg) => (
                <option key={reg.id} value={reg.id}>
                  {reg.nom} — {nombre(reg.tarif)} €/CV
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="cg-cv" className={etiquette}>Puissance fiscale (case P.6, en CV)</label>
            <input id="cg-cv" type="text" inputMode="numeric" value={cv} onChange={(e) => setCv(e.target.value)} className={champ} placeholder="Ex : 6" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cg-energie" className={etiquette}>Énergie</label>
            <select id="cg-energie" value={energie} onChange={(e) => setEnergie(e.target.value as Energie)} className={champ}>
              {ENERGIES.map((en) => (
                <option key={en.value} value={en.value}>{en.label}</option>
              ))}
            </select>
          </div>
          {situation !== "neuf" && (
            <div>
              <label htmlFor="cg-date" className={etiquette}>
                Date de 1re immatriculation {situation === "import" ? "(à l'étranger)" : ""} — case B
              </label>
              <input id="cg-date" type="date" value={datePremiere} max={aujourdhui} onChange={(e) => setDatePremiere(e.target.value)} className={champ} />
            </div>
          )}
          {malusPossible && (
            <>
              <div>
                <label htmlFor="cg-co2" className={etiquette}>Émissions de CO2 WLTP (case V.7, g/km)</label>
                <input id="cg-co2" type="text" inputMode="numeric" value={co2} onChange={(e) => setCo2(e.target.value)} className={champ} placeholder="Ex : 125" />
              </div>
              <div>
                <label htmlFor="cg-masse" className={etiquette}>Masse en ordre de marche (case G, kg)</label>
                <input id="cg-masse" type="text" inputMode="numeric" value={masse} onChange={(e) => setMasse(e.target.value)} className={champ} placeholder="Ex : 1350" />
              </div>
              <div>
                <label htmlFor="cg-enfants" className={etiquette}>Enfants à charge (réduction dès 3)</label>
                <input id="cg-enfants" type="text" inputMode="numeric" value={enfants} onChange={(e) => setEnfants(e.target.value)} className={champ} placeholder="Ex : 0" />
              </div>
            </>
          )}
        </div>

        {avecMalus && (
          <label className="flex items-start gap-3 text-sm text-gray-700">
            <input type="checkbox" checked={cmi} onChange={(e) => setCmi(e.target.checked)} className="mt-1 h-4 w-4" />
            <span>
              Le titulaire (ou un enfant à charge) a une carte mobilité inclusion mention « invalidité » ou une carte
              d&apos;invalidité militaire : exonération des deux malus, pour un seul véhicule.
            </span>
          </label>
        )}
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Résultat</h3>

        {!r.ok ? (
          <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">{r.erreur}</p>
        ) : (
          <>
            <div className="bg-blue-600 text-white rounded-xl p-5 mb-6">
              <p className="text-sm opacity-90 mb-1">Coût total de la carte grise</p>
              <p className="text-3xl font-bold">{eur(r.total)}</p>
              {totalMalus > 0 && (
                <p className="text-sm opacity-90 mt-1">dont {eur(totalMalus)} de malus</p>
              )}
            </div>

            <table className="w-full text-sm mb-6">
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-3 text-gray-700">
                    Taxe régionale : {nombre(Math.round(parseNombre(cv)))} CV × {nombre(r.tarifCheval)} €
                    {r.demiTarif === "10-ans" && <span className="block text-xs text-gray-500">demi-tarif : véhicule de 10 ans ou plus</span>}
                    {r.taxeRegionaleSiMajorationEntiere != null && (
                      <span className="block text-xs text-gray-500">
                        Île-de-France : si la majoration de 14 €/CV n&apos;est pas réduite de moitié, la taxe régionale est de{" "}
                        {r.taxeRegionaleSiMajorationEntiere.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € (point non confirmé par une source officielle : vérifiez sur le simulateur de l&apos;ANTS).
                      </span>
                    )}
                    {r.demiTarif === "vehicule-propre" && <span className="block text-xs text-gray-500">réduction régionale pour véhicule électrique ou à hydrogène</span>}
                  </td>
                  <td className="py-2 text-right font-semibold whitespace-nowrap">{eur(r.taxeRegionale)}</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-3 text-gray-700">Taxe fixe</td>
                  <td className="py-2 text-right font-semibold whitespace-nowrap">{eur(r.taxeFixe)}</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-3 text-gray-700">Redevance d&apos;acheminement</td>
                  <td className="py-2 text-right font-semibold whitespace-nowrap">{eur(r.redevance)}</td>
                </tr>
                {r.malusCO2 && (
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-3 text-gray-700">
                      Malus CO2{r.co2Retenu !== null && ` (${r.co2Retenu} g/km retenus)`}
                      {r.malusCO2.decotePct > 0 && r.malusCO2.tarif > 0 && (
                        <span className="block text-xs text-gray-500">
                          {eur(r.malusCO2.tarif)} − décote de {r.malusCO2.decotePct} % pour ancienneté
                        </span>
                      )}
                    </td>
                    <td className="py-2 text-right font-semibold whitespace-nowrap">{eur(r.malusCO2.montant)}</td>
                  </tr>
                )}
                {r.malusMasse && (
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-3 text-gray-700">
                      Malus masse{r.masseRetenue !== null && ` (${nombre(r.masseRetenue)} kg retenus)`}
                      {r.plafondAtteint && (
                        <span className="block text-xs text-gray-500">réduit : malus CO2 + malus masse plafonnés à {eur(r.plafond ?? 0)}</span>
                      )}
                      {r.malusMasse.decotePct > 0 && r.malusMasse.tarif > 0 && (
                        <span className="block text-xs text-gray-500">
                          {eur(r.malusMasse.tarif)} − décote de {r.malusMasse.decotePct} %
                        </span>
                      )}
                    </td>
                    <td className="py-2 text-right font-semibold whitespace-nowrap">{eur(r.malusMasse.montant)}</td>
                  </tr>
                )}
                <tr>
                  <td className="py-2 pr-3 font-bold text-gray-900">Total</td>
                  <td className="py-2 text-right font-bold text-gray-900 whitespace-nowrap">{eur(r.total)}</td>
                </tr>
              </tbody>
            </table>

            {situation === "occasion-france" && (
              <p className="text-sm text-gray-600 mb-3">
                Un véhicule déjà immatriculé en France ne paie pas de malus lors d&apos;un changement de titulaire : il a été
                payé à sa 1re immatriculation.
              </p>
            )}
            {avecMalus && (energie === "electrique" || cmi) && (
              <p className="text-sm text-gray-600 mb-3">
                {energie === "electrique"
                  ? "Véhicule électrique ou à hydrogène : exonéré du malus CO2 et du malus masse."
                  : "Exonération des deux malus au titre de la carte d'invalidité : joignez-en une copie à la demande."}
              </p>
            )}
            {r.bareme && (
              <p className="text-sm text-gray-600 mb-3">Barème de malus appliqué : {r.bareme}.</p>
            )}
            {r.remboursementFamille > 0 && (
              <p className="rounded-xl bg-green-50 border border-green-200 p-4 text-sm text-green-900 mb-3">
                Famille de {Math.floor(parseNombre(enfants))} enfants à charge : environ <strong>{eur(r.remboursementFamille)}</strong> de
                malus remboursables. La réduction n&apos;est pas appliquée à l&apos;immatriculation : vous payez d&apos;abord, puis
                demandez le remboursement aux impôts (véhicule d&apos;au moins 5 places, un seul véhicule par période de 2 ans).
              </p>
            )}
            {r.avertissements.map((a) => (
              <p key={a} className="text-sm text-amber-800 mb-3">{a}</p>
            ))}

            <ShareResult
              toolName="Coût de la carte grise"
              result={eur(r.total)}
              details={`${r.region.nom}, ${nombre(Math.round(parseNombre(cv)))} CV — taxe régionale ${eur(r.taxeRegionale)}, malus ${eur(totalMalus)}`}
              toolSlug="calcul-cout-carte-grise"
            />
          </>
        )}

        <p className="mt-6 text-xs text-gray-500 leading-relaxed">
          Estimation indicative pour une voiture particulière immatriculée en 2026 par un particulier, sans les frais
          d&apos;un professionnel habilité (libres). Le montant exact est celui calculé par l&apos;ANTS lors de la démarche.
          Véhicules sans réception européenne (malus selon la puissance), utilitaires et motos : utilisez le simulateur
          officiel de service-public.gouv.fr.
        </p>
      </div>
    </div>
  );
}

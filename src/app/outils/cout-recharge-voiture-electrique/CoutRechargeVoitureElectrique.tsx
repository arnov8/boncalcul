"use client";

import { useMemo, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import { calculerRecharge, prixDomicile, type Option } from "./tarifs";

const eur = (n: number, dec = 2) =>
  `${n.toLocaleString("fr-FR", { minimumFractionDigits: dec, maximumFractionDigits: dec })} €`;
const nb = (n: number, dec = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: dec, maximumFractionDigits: dec });

const champ =
  "w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white";
const etiquette = "block text-sm font-medium text-gray-700 mb-1";
const legende = "text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3";

const OPTIONS: { value: Option; label: string }[] = [
  { value: "hc", label: "Tarif Bleu — Heures creuses" },
  { value: "base6", label: "Tarif Bleu — Base (3 ou 6 kVA)" },
  { value: "base9", label: "Tarif Bleu — Base (9 kVA et plus)" },
  { value: "tempo", label: "Tarif Bleu — Tempo" },
  { value: "autre", label: "Autre offre (prix du kWh à saisir)" },
];

const n = (v: string) => {
  const x = parseNombre(v);
  return Number.isFinite(x) ? x : NaN;
};

export default function CoutRechargeVoitureElectrique() {
  const [conso, setConso] = useState("17");
  const [km, setKm] = useState("12000");
  const [partPublic, setPartPublic] = useState("15");
  const [partRapide, setPartRapide] = useState("5");
  const [option, setOption] = useState<Option>("hc");
  const [partHC, setPartHC] = useState("100");
  const [eviterRouges, setEviterRouges] = useState(true);
  const [prixAutre, setPrixAutre] = useState("0,20");
  const [prixPublic, setPrixPublic] = useState("0,45");
  const [prixRapide, setPrixRapide] = useState("0,65");
  const [pertes, setPertes] = useState("10");
  const [consoTh, setConsoTh] = useState("6,5");
  const [prixCarb, setPrixCarb] = useState("");

  const r = useMemo(
    () =>
      calculerRecharge({
        conso: n(conso),
        kmAn: n(km),
        partPublic: n(partPublic) || 0,
        partRapide: n(partRapide) || 0,
        option,
        partHeuresCreuses: n(partHC) || 0,
        eviterRouges,
        prixAutre: n(prixAutre),
        prixPublic: n(prixPublic),
        prixRapide: n(prixRapide),
        pertes: n(pertes) || 0,
        consoThermique: n(consoTh) || 0,
        prixCarburant: n(prixCarb) || 0,
      }),
    [conso, km, partPublic, partRapide, option, partHC, eviterRouges, prixAutre, prixPublic, prixRapide, pertes, consoTh, prixCarb],
  );

  const prixDom = prixDomicile({ option, partHeuresCreuses: n(partHC) || 0, eviterRouges, prixAutre: n(prixAutre) || 0 });

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Calculer le coût de la recharge</h2>

        <fieldset className="mb-6">
          <legend className={legende}>Voiture et kilométrage</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ve-conso" className={etiquette}>Consommation (kWh/100 km)</label>
              <input id="ve-conso" type="text" inputMode="decimal" value={conso} onChange={(e) => setConso(e.target.value)} className={champ} placeholder="Ex : 17" />
            </div>
            <div>
              <label htmlFor="ve-km" className={etiquette}>Kilomètres par an</label>
              <input id="ve-km" type="text" inputMode="numeric" value={km} onChange={(e) => setKm(e.target.value)} className={champ} placeholder="Ex : 12 000" />
            </div>
          </div>
        </fieldset>

        <fieldset className="mb-6">
          <legend className={legende}>Où rechargez-vous ?</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className={etiquette}>À domicile</p>
              <p className="rounded-lg bg-gray-50 border border-gray-200 px-4 py-3 text-lg text-gray-800">
                {r.ok ? `${nb(r.partDomicile)} %` : "—"}
              </p>
            </div>
            <div>
              <label htmlFor="ve-public" className={etiquette}>Borne publique (%)</label>
              <input id="ve-public" type="text" inputMode="decimal" value={partPublic} onChange={(e) => setPartPublic(e.target.value)} className={champ} />
            </div>
            <div>
              <label htmlFor="ve-rapide" className={etiquette}>Borne rapide (%)</label>
              <input id="ve-rapide" type="text" inputMode="decimal" value={partRapide} onChange={(e) => setPartRapide(e.target.value)} className={champ} />
            </div>
          </div>
        </fieldset>

        <fieldset className="mb-6">
          <legend className={legende}>Électricité à domicile</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="ve-option" className={etiquette}>Option tarifaire</label>
              <select id="ve-option" value={option} onChange={(e) => setOption(e.target.value as Option)} className={champ}>
                {OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            {(option === "hc" || option === "tempo") && (
              <div>
                <label htmlFor="ve-hc" className={etiquette}>Part rechargée en heures creuses (%)</label>
                <input id="ve-hc" type="text" inputMode="decimal" value={partHC} onChange={(e) => setPartHC(e.target.value)} className={champ} />
              </div>
            )}
            {option === "tempo" && (
              <label className="flex items-start gap-3 text-sm text-gray-700 sm:self-end sm:pb-3">
                <input type="checkbox" checked={eviterRouges} onChange={(e) => setEviterRouges(e.target.checked)} className="mt-1 h-4 w-4" />
                <span>Je ne recharge pas les 22 jours rouges</span>
              </label>
            )}
            {option === "autre" && (
              <div>
                <label htmlFor="ve-autre" className={etiquette}>Prix du kWh TTC de votre offre (€)</label>
                <input id="ve-autre" type="text" inputMode="decimal" value={prixAutre} onChange={(e) => setPrixAutre(e.target.value)} className={champ} />
              </div>
            )}
            <p className="sm:col-span-2 text-sm text-gray-600">
              Prix moyen retenu à domicile : <strong>{Number.isFinite(prixDom) ? eur(prixDom, 4) : "—"}</strong> par kWh TTC
              {option !== "autre" && " (tarif réglementé au 1er août 2026, hors abonnement)"}.
            </p>
          </div>
        </fieldset>

        <fieldset className="mb-6">
          <legend className={legende}>Hypothèses modifiables</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="ve-ppublic" className={etiquette}>Borne publique (€/kWh)</label>
              <input id="ve-ppublic" type="text" inputMode="decimal" value={prixPublic} onChange={(e) => setPrixPublic(e.target.value)} className={champ} />
            </div>
            <div>
              <label htmlFor="ve-prapide" className={etiquette}>Borne rapide (€/kWh)</label>
              <input id="ve-prapide" type="text" inputMode="decimal" value={prixRapide} onChange={(e) => setPrixRapide(e.target.value)} className={champ} />
            </div>
            <div>
              <label htmlFor="ve-pertes" className={etiquette}>Pertes de recharge (%)</label>
              <input id="ve-pertes" type="text" inputMode="decimal" value={pertes} onChange={(e) => setPertes(e.target.value)} className={champ} />
            </div>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Les prix des bornes varient selon l&apos;opérateur, la puissance et l&apos;abonnement : remplacez ces valeurs par
            celles affichées sur vos bornes. Mettez 0 % de pertes si votre consommation est déjà mesurée à la prise.
          </p>
        </fieldset>

        <fieldset>
          <legend className={legende}>Comparer avec une voiture thermique (facultatif)</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ve-th" className={etiquette}>Consommation (L/100 km)</label>
              <input id="ve-th" type="text" inputMode="decimal" value={consoTh} onChange={(e) => setConsoTh(e.target.value)} className={champ} />
            </div>
            <div>
              <label htmlFor="ve-carb" className={etiquette}>Prix du carburant (€/L)</label>
              <input id="ve-carb" type="text" inputMode="decimal" value={prixCarb} onChange={(e) => setPrixCarb(e.target.value)} className={champ} placeholder="Prix relevé à la pompe" />
            </div>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Relevez le prix près de chez vous sur{" "}
            <a href="https://www.prix-carburants.gouv.fr/" className="text-blue-600 hover:underline" rel="noopener" target="_blank">
              prix-carburants.gouv.fr
            </a>
            .
          </p>
        </fieldset>
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Résultat</h3>
        {!r.ok ? (
          <p className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">{r.erreur}</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-600 text-white rounded-xl p-4 text-center">
                <p className="text-xs uppercase tracking-wide opacity-90 mb-1">Pour 100 km</p>
                <p className="text-2xl font-bold">{eur(r.cout100)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Par an</p>
                <p className="text-2xl font-bold text-gray-900">{eur(r.coutAn)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Par mois</p>
                <p className="text-2xl font-bold text-gray-900">{eur(r.coutAn / 12)}</p>
              </div>
            </div>

            <table className="w-full text-sm mb-6">
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-3 text-gray-700">
                    Électricité achetée : {n(conso).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} kWh/100 km × {nb(n(km))} km × (1 + {nb(n(pertes) || 0, 0)} % de pertes)
                  </td>
                  <td className="py-2 text-right font-semibold whitespace-nowrap">{nb(r.kWhAchetes)} kWh</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-3 text-gray-700">
                    Domicile ({nb(r.partDomicile)} % à {eur(r.prixDomicile, 4)}/kWh)
                  </td>
                  <td className="py-2 text-right font-semibold whitespace-nowrap">{eur(r.coutDomicile)}</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-3 text-gray-700">Bornes publiques ({nb(n(partPublic) || 0)} %)</td>
                  <td className="py-2 text-right font-semibold whitespace-nowrap">{eur(r.coutPublic)}</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-3 text-gray-700">Bornes rapides ({nb(n(partRapide) || 0)} %)</td>
                  <td className="py-2 text-right font-semibold whitespace-nowrap">{eur(r.coutRapide)}</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-bold text-gray-900">Prix moyen payé</td>
                  <td className="py-2 text-right font-bold text-gray-900 whitespace-nowrap">{eur(r.prixMoyen, 4)}/kWh</td>
                </tr>
              </tbody>
            </table>

            {r.thermiqueAn !== null && r.thermique100 !== null && r.economieAn !== null && (
              <div className="rounded-xl bg-green-50 border border-green-200 p-4 text-sm text-green-900 mb-6">
                Voiture thermique : {eur(r.thermique100)} pour 100 km, soit {eur(r.thermiqueAn)} par an.{" "}
                {r.economieAn >= 0 ? (
                  <>L&apos;électrique économise <strong>{eur(r.economieAn)}</strong> d&apos;énergie par an.</>
                ) : (
                  <>Avec ces hypothèses, l&apos;électrique coûte <strong>{eur(-r.economieAn)}</strong> de plus par an.</>
                )}
              </div>
            )}

            <ShareResult
              toolName="Coût de recharge voiture électrique"
              result={`${eur(r.cout100)} / 100 km`}
              details={`${nb(n(km))} km/an : ${eur(r.coutAn)} par an (${nb(r.partDomicile)} % à domicile)`}
              toolSlug="cout-recharge-voiture-electrique"
            />
          </>
        )}
        <p className="mt-6 text-xs text-gray-500 leading-relaxed">
          Estimation indicative du coût de l&apos;énergie seule, hors abonnement électrique, installation de la borne,
          abonnements aux réseaux de recharge et frais de stationnement. Tarifs réglementés de France métropolitaine
          continentale ; les prix des bornes et les pertes sont des hypothèses à adapter.
        </p>
      </div>
    </div>
  );
}

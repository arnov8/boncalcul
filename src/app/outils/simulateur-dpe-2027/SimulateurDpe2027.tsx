"use client";

import { useMemo, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import { COEFFICIENTS, calculerEtiquette, echeanceLocation, seuils, type Classe } from "./dpe";

const COULEURS: Record<Classe, string> = {
  A: "bg-emerald-700 text-white",
  B: "bg-emerald-500 text-white",
  C: "bg-lime-500 text-gray-900",
  D: "bg-yellow-400 text-gray-900",
  E: "bg-amber-500 text-gray-900",
  F: "bg-orange-600 text-white",
  G: "bg-red-700 text-white",
};

const ENERGIES = [
  { id: "electricite", label: "Électricité", aide: "chauffage, eau chaude, éclairage, auxiliaires…" },
  { id: "gaz", label: "Gaz naturel", aide: "" },
  { id: "fioul", label: "Fioul", aide: "" },
  { id: "bois", label: "Bois", aide: "bûches, granulés, plaquettes" },
  { id: "reseau", label: "Réseau de chaleur", aide: "" },
  { id: "autre", label: "Autre énergie", aide: "propane, butane, charbon…" },
] as const;

type IdEnergie = (typeof ENERGIES)[number]["id"];

const MAX_KWH = 5_000_000;

function lire(v: string, max: number): number | null {
  if (v.trim() === "") return 0;
  const n = parseNombre(v);
  return Number.isFinite(n) && n >= 0 && n <= max ? n : null;
}

const entier = (n: number) => Math.round(n).toLocaleString("fr-FR");
const coef = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 1 });

function Pastille({ c, grand = false }: { c: Classe; grand?: boolean }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg font-bold ${COULEURS[c]} ${grand ? "h-14 w-14 text-3xl" : "h-8 w-8 text-base"}`}
      aria-label={`classe ${c}`}
    >
      {c}
    </span>
  );
}

export default function SimulateurDpe2027() {
  const [surface, setSurface] = useState("45");
  const [conso, setConso] = useState<Record<IdEnergie, string>>({
    electricite: "11000",
    gaz: "",
    fioul: "",
    bois: "",
    reseau: "",
    autre: "",
  });
  const [emissions, setEmissions] = useState("650");
  const [altitude, setAltitude] = useState(false);

  const surfaceNum = parseNombre(surface);
  const surfaceOk = Number.isFinite(surfaceNum) && surfaceNum >= 1 && surfaceNum <= 5000;
  const valeurs = Object.fromEntries(ENERGIES.map((e) => [e.id, lire(conso[e.id], MAX_KWH)])) as Record<IdEnergie, number | null>;
  const consoOk = Object.values(valeurs).every((v) => v !== null);
  const emissionsNum = lire(emissions, 2_000_000);
  const emissionsOk = emissionsNum !== null && emissions.trim() !== "";

  const elec = valeurs.electricite ?? 0;
  const autres = (["gaz", "fioul", "bois", "reseau", "autre"] as const).reduce((s, k) => s + (valeurs[k] ?? 0), 0);
  const totalOk = elec + autres > 0;
  const valide = surfaceOk && consoOk && emissionsOk && totalOk;

  const resultats = useMemo(() => {
    if (!valide) return null;
    const e = { surface: surfaceNum, electricite: elec, autresEnergies: autres, emissions: emissionsNum ?? 0, altitude };
    return COEFFICIENTS.map((c) => ({ ...c, r: calculerEtiquette(e, c.valeur) }));
  }, [valide, surfaceNum, elec, autres, emissionsNum, altitude]);

  const s = surfaceOk ? seuils(surfaceNum, altitude) : null;
  const r2026 = resultats?.[1].r;
  const r2027 = resultats?.[2].r;
  const gain = r2026 && r2027 && r2027.etiquette !== r2026.etiquette;
  const bloqueParClimat = r2027 && r2027.classeClimat === r2027.etiquette && r2027.classeEnergie !== r2027.etiquette;
  const echeance = r2027 ? echeanceLocation(r2027.etiquette) : null;

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Votre DPE avec le coefficient 2027</h2>
        <p className="text-sm text-gray-500 mb-6">
          Reportez les chiffres de votre DPE : surface de référence, consommations annuelles en énergie finale par
          énergie et émissions annuelles de gaz à effet de serre. Logements situés en France métropolitaine.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="surface" className="block text-sm font-medium text-gray-700 mb-1">
              Surface de référence
            </label>
            <div className="relative">
              <input
                id="surface"
                type="text"
                inputMode="decimal"
                value={surface}
                onChange={(e) => setSurface(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 text-lg focus:ring-2 focus:ring-blue-500 outline-none"
                aria-invalid={!surfaceOk}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">m²</span>
            </div>
            {!surfaceOk && <p className="text-xs text-red-600 mt-1">Entre 1 et 5 000 m².</p>}
          </div>

          <div>
            <label htmlFor="emissions" className="block text-sm font-medium text-gray-700 mb-1">
              Émissions de gaz à effet de serre
            </label>
            <div className="relative">
              <input
                id="emissions"
                type="text"
                inputMode="decimal"
                value={emissions}
                onChange={(e) => setEmissions(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-28 text-lg focus:ring-2 focus:ring-blue-500 outline-none"
                aria-invalid={!emissionsOk}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">kg CO₂/an</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">Total annuel indiqué sur le DPE (inchangé en 2027).</p>
            {!emissionsOk && <p className="text-xs text-red-600 mt-1">Saisissez les émissions annuelles (0 à 2 000 000).</p>}
          </div>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium text-gray-700 mb-2">Consommations annuelles en énergie finale (kWh/an)</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ENERGIES.map((e) => (
              <div key={e.id}>
                <label htmlFor={`conso-${e.id}`} className="block text-xs font-medium text-gray-600 mb-1">
                  {e.label}
                  {e.aide && <span className="font-normal text-gray-400"> ({e.aide})</span>}
                </label>
                <input
                  id={`conso-${e.id}`}
                  type="text"
                  inputMode="decimal"
                  value={conso[e.id]}
                  onChange={(ev) => setConso({ ...conso, [e.id]: ev.target.value })}
                  placeholder="0"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-base focus:ring-2 focus:ring-blue-500 outline-none"
                  aria-invalid={valeurs[e.id] === null}
                />
              </div>
            ))}
          </div>
          {!consoOk && <p className="text-xs text-red-600 mt-2">Chaque consommation doit être comprise entre 0 et 5 000 000 kWh.</p>}
          {consoOk && !totalOk && <p className="text-xs text-red-600 mt-2">Indiquez au moins une consommation.</p>}
          <p className="text-xs text-gray-500 mt-2">
            Énergie finale = ce qui est livré au logement (colonne « énergie finale » du DPE), pas l&apos;énergie primaire.
          </p>
        </fieldset>

        <label className="mt-5 flex items-start gap-3 rounded-xl border border-[var(--line-strong)] bg-white p-4 text-sm text-gray-700 cursor-pointer">
          <input type="checkbox" className="mt-0.5 h-4 w-4" checked={altitude} onChange={(e) => setAltitude(e.target.checked)} />
          <span>
            <span className="font-semibold text-gray-800">Logement à 800 m d&apos;altitude ou plus, en zone climatique H1b, H1c ou H2d</span>
            <span className="block text-gray-500">La zone figure sur le DPE. Les seuils des classes E et F y sont relevés.</span>
          </span>
        </label>
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Résultat indicatif</h3>
        {!resultats || !r2026 || !r2027 ? (
          <p className="text-sm text-gray-600">Complétez la surface, au moins une consommation et les émissions.</p>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-6 mb-6">
              <div className="flex items-center gap-3">
                <Pastille c={r2026.etiquette} grand />
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-500">En 2026 (coefficient 1,9)</p>
                  <p className="font-semibold text-gray-800">{entier(r2026.cep)} kWh/m²/an</p>
                </div>
              </div>
              <span className="text-2xl text-gray-400" aria-hidden="true">→</span>
              <div className="flex items-center gap-3">
                <Pastille c={r2027.etiquette} grand />
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-500">Dès le 1er janvier 2027 (1,7)</p>
                  <p className="font-semibold text-gray-800">{entier(r2027.cep)} kWh/m²/an</p>
                </div>
              </div>
            </div>

            <p className={`rounded-xl p-4 text-sm mb-6 ${gain ? "bg-emerald-50 text-emerald-900 border border-emerald-200" : "bg-gray-50 text-gray-700"}`}>
              {gain ? (
                <>Votre étiquette passerait de <strong>{r2026.etiquette}</strong> à <strong>{r2027.etiquette}</strong>.</>
              ) : (
                <>
                  Pas de changement de classe : l&apos;étiquette reste <strong>{r2027.etiquette}</strong>.
                  {bloqueParClimat
                    ? " C'est l'étiquette climat (émissions) qui la fixe, et elle ne bouge pas avec le coefficient."
                    : elec === 0
                      ? " Sans consommation d'électricité, le coefficient n'a aucun effet."
                      : " La baisse de consommation primaire ne suffit pas à franchir le seuil suivant."}
                </>
              )}
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-600">
                    <th className="text-left py-2 pr-3 font-semibold">Coefficient électricité</th>
                    <th className="text-right py-2 px-3 font-semibold whitespace-nowrap">Énergie primaire</th>
                    <th className="text-center py-2 px-3 font-semibold">Énergie</th>
                    <th className="text-center py-2 px-3 font-semibold">Climat</th>
                    <th className="text-center py-2 pl-3 font-semibold">Étiquette</th>
                  </tr>
                </thead>
                <tbody>
                  {resultats.map(({ valeur, periode, r }) => (
                    <tr key={valeur} className={`border-b border-gray-100 ${valeur === 1.7 ? "bg-blue-50/50" : ""}`}>
                      <td className="py-2 pr-3 text-gray-800">
                        <span className="font-semibold">{coef(valeur)}</span>{" "}
                        <span className="text-xs text-gray-500">{periode}</span>
                      </td>
                      <td className="py-2 px-3 text-right whitespace-nowrap text-gray-700">{entier(r.cep)} kWh/m²</td>
                      <td className="py-2 px-3 text-center"><Pastille c={r.classeEnergie} /></td>
                      <td className="py-2 px-3 text-center"><Pastille c={r.classeClimat} /></td>
                      <td className="py-2 pl-3 text-center"><Pastille c={r.etiquette} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 rounded-xl bg-gray-50 p-4 text-sm text-gray-700">
              <p className="font-semibold text-gray-800 mb-1">Détail du calcul (2027)</p>
              <p>
                Énergie primaire = ({entier(elec)} × 1,7 + {entier(autres)} × 1) ÷ {surfaceNum.toLocaleString("fr-FR")} m² ={" "}
                {r2027.cepBrut.toLocaleString("fr-FR", { maximumFractionDigits: 1 })}, arrondi à {entier(r2027.cep)} kWh/m²/an.
                Émissions = {entier(emissionsNum ?? 0)} ÷ {surfaceNum.toLocaleString("fr-FR")} m² ≈ {entier(r2027.eges)} kg CO₂/m²/an
                (arrondi à l&apos;entier inférieur).
              </p>
              {s && (
                <p className="mt-2 text-xs text-gray-500">
                  Seuils appliqués{surfaceNum <= 40 ? ` (petite surface : ${surfaceNum.toLocaleString("fr-FR")} m²)` : ""}
                  {altitude ? ", altitude" : ""} — énergie A/B/C/D/E/F : {s.cep.map((v) => v.toLocaleString("fr-FR", { maximumFractionDigits: 1 })).join(" / ")} ;
                  climat : {s.eges.map((v) => v.toLocaleString("fr-FR", { maximumFractionDigits: 1 })).join(" / ")}. Une classe est
                  atteinte quand la valeur est strictement inférieure à son seuil ; l&apos;étiquette retient la moins bonne des
                  deux.
                </p>
              )}
            </div>

            <div className="mt-4 rounded-xl border border-[var(--line-strong)] p-4 text-sm text-gray-700">
              <p className="font-semibold text-gray-800 mb-1">Location en métropole</p>
              {echeance ? (
                <p>
                  Avec une étiquette {r2027.etiquette}, le logement {r2027.etiquette === "G" ? "ne peut plus être loué depuis le" : "ne pourra plus être loué à partir du"}{" "}
                  <strong>{echeance}</strong> (nouveau bail, renouvellement ou reconduction tacite).
                  {(r2027.etiquette === "F" || r2027.etiquette === "G") && " Pour un bail conclu, renouvelé ou reconduit depuis le 24 août 2022, son loyer est aussi gelé."}
                </p>
              ) : (
                <p>Avec une étiquette {r2027.etiquette}, le logement n&apos;est visé par aucune des échéances 2025, 2028 et 2034.</p>
              )}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-gray-500">
              Estimation indicative : seul le DPE établi par un diagnostiqueur certifié, ou l&apos;attestation de nouvelle
              étiquette téléchargée sur l&apos;Observatoire DPE-Audit de l&apos;Ademe, fait foi. Le calcul suppose que
              votre DPE a été établi avec la méthode en vigueur depuis le 1er juillet 2021 et que seules les valeurs saisies
              changent.
            </p>
          </>
        )}
      </div>

      {r2026 && r2027 && (
        <ShareResult
          toolName="Simulateur DPE 2027"
          result={`Étiquette DPE : ${r2026.etiquette} en 2026 → ${r2027.etiquette} en 2027`}
          details={`${surfaceNum.toLocaleString("fr-FR")} m² | énergie primaire ${entier(r2026.cep)} → ${entier(r2027.cep)} kWh/m²/an | émissions ${entier(r2027.eges)} kg CO₂/m²/an`}
          toolSlug="simulateur-dpe-2027"
        />
      )}
    </div>
  );
}

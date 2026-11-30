"use client";

import { useMemo, useState } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import { SEUIL_LMP, TAUX_PS, TYPES, comparer, regleMicro, type Annee, type TypeLocation } from "./lmnp";

const TMIS = [0, 11, 30, 41, 45];

const eur = (n: number) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 0 }) + " €";
const pct = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " %";

function lire(v: string, min: number, max: number): number | null {
  if (v.trim() === "") return min <= 0 ? 0 : null;
  const n = parseNombre(v);
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
}

function Champ({
  id,
  label,
  value,
  onChange,
  unite = "€",
  aide,
  ok,
  erreur,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  unite?: string;
  aide?: string;
  ok: boolean;
  erreur: string;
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
          className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-14 text-base focus:ring-2 focus:ring-blue-500 outline-none"
          aria-invalid={!ok}
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{unite}</span>
      </div>
      {aide && <p className="text-xs text-gray-500 mt-1">{aide}</p>}
      {!ok && <p className="text-xs text-red-600 mt-1">{erreur}</p>}
    </div>
  );
}

export default function SimulateurLmnp() {
  const [annee, setAnnee] = useState<Annee>(2026);
  const [type, setType] = useState<TypeLocation>("longue-duree");
  const [recettes, setRecettes] = useState("9600");
  const [chargesBien, setChargesBien] = useState("3200");
  const [frais, setFrais] = useState("400");
  const [prix, setPrix] = useState("180000");
  const [terrain, setTerrain] = useState("15");
  const [dureeBati, setDureeBati] = useState("30");
  const [mobilier, setMobilier] = useState("8000");
  const [dureeMob, setDureeMob] = useState("7");
  const [tmi, setTmi] = useState(30);

  const v = {
    recettes: lire(recettes, 0, 10_000_000),
    chargesBien: lire(chargesBien, 0, 10_000_000),
    frais: lire(frais, 0, 10_000_000),
    prix: lire(prix, 0, 100_000_000),
    terrain: lire(terrain, 0, 90),
    dureeBati: lire(dureeBati, 1, 100),
    mobilier: lire(mobilier, 0, 10_000_000),
    dureeMob: lire(dureeMob, 1, 50),
  };
  const valide = Object.values(v).every((x) => x !== null) && (v.recettes ?? 0) > 0;

  const res = useMemo(
    () =>
      valide
        ? comparer({
            annee,
            type,
            recettes: v.recettes ?? 0,
            chargesBien: v.chargesBien ?? 0,
            fraisActivite: v.frais ?? 0,
            prixLogement: v.prix ?? 0,
            partTerrain: (v.terrain ?? 0) / 100,
            dureeBati: v.dureeBati ?? 1,
            mobilier: v.mobilier ?? 0,
            dureeMobilier: v.dureeMob ?? 1,
            tmi: tmi / 100,
          })
        : null,
    [valide, annee, type, recettes, chargesBien, frais, prix, terrain, dureeBati, mobilier, dureeMob, tmi],
  );

  const regle = regleMicro(annee, type);

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Votre location meublée</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">Revenus de l&apos;année</span>
            <div className="grid grid-cols-2 gap-2">
              {([2025, 2026] as Annee[]).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAnnee(a)}
                  aria-pressed={annee === a}
                  className={`rounded-lg py-3 text-sm font-semibold transition ${annee === a ? "bg-blue-600 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                >
                  {a} <span className="font-normal opacity-80">(déclarés en {a + 1})</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
              Type de location
            </label>
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value as TypeLocation)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label} ({t.detail})
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Micro-BIC : abattement de {pct(regle.abattement * 100)}, recettes jusqu&apos;à {eur(regle.seuil)}.
            </p>
          </div>

          <Champ
            id="recettes"
            label="Recettes annuelles"
            value={recettes}
            onChange={setRecettes}
            aide="Loyers, charges facturées au locataire et provisions pour charges encaissés sur l'année."
            ok={v.recettes !== null}
            erreur="Montant invalide."
          />
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">Tranche marginale d&apos;imposition</span>
            <div className="grid grid-cols-5 gap-2">
              {TMIS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTmi(t)}
                  aria-pressed={tmi === t}
                  className={`rounded-lg py-3 text-sm font-semibold transition ${tmi === t ? "bg-blue-600 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                >
                  {t} %
                </button>
              ))}
            </div>
          </div>
        </div>

        <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mt-8 mb-3">Pour le régime réel</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Champ
            id="charges"
            label="Charges annuelles liées au logement"
            value={chargesBien}
            onChange={setChargesBien}
            aide="Intérêts d'emprunt, taxe foncière, assurance, copropriété non récupérable, entretien, gestion locative."
            ok={v.chargesBien !== null}
            erreur="Montant invalide."
          />
          <Champ
            id="frais"
            label="Autres frais de l'activité"
            value={frais}
            onChange={setFrais}
            aide="Comptabilité, honoraires juridiques… (n'augmentent pas l'amortissement déductible)."
            ok={v.frais !== null}
            erreur="Montant invalide."
          />
          <Champ
            id="prix"
            label="Valeur amortissable du logement (terrain compris)"
            value={prix}
            onChange={setPrix}
            ok={v.prix !== null}
            erreur="Montant invalide."
          />
          <div className="grid grid-cols-2 gap-3">
            <Champ
              id="terrain"
              label="Part du terrain"
              value={terrain}
              onChange={setTerrain}
              unite="%"
              aide="Non amortissable. Hypothèse à adapter."
              ok={v.terrain !== null}
              erreur="0 à 90 %."
            />
            <Champ
              id="duree-bati"
              label="Durée, bâti"
              value={dureeBati}
              onChange={setDureeBati}
              unite="ans"
              aide="Hypothèse à adapter."
              ok={v.dureeBati !== null}
              erreur="1 à 100 ans."
            />
          </div>
          <Champ
            id="mobilier"
            label="Valeur du mobilier"
            value={mobilier}
            onChange={setMobilier}
            ok={v.mobilier !== null}
            erreur="Montant invalide."
          />
          <Champ
            id="duree-mob"
            label="Durée d'amortissement du mobilier"
            value={dureeMob}
            onChange={setDureeMob}
            unite="ans"
            aide="Hypothèse à adapter."
            ok={v.dureeMob !== null}
            erreur="1 à 50 ans."
          />
        </div>
      </div>

      <div className="panel p-6 md:p-8" aria-live="polite">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Comparaison des deux régimes</h3>
        {!res ? (
          <p className="text-sm text-gray-600">Complétez les montants pour lancer la comparaison.</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {(
                [
                  { id: "micro", titre: "Micro-BIC", r: res.micro },
                  { id: "reel", titre: "Régime réel", r: res.reel },
                ] as const
              ).map(({ id, titre, r }) => (
                <div
                  key={id}
                  className={`rounded-xl p-5 border ${res.meilleur === id ? "border-blue-600 bg-blue-50" : "border-[var(--line-strong)] bg-white"}`}
                >
                  <p className="text-sm font-semibold text-gray-800 mb-2">
                    {titre} {res.meilleur === id && <span className="ml-1 rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">le moins taxé</span>}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">{eur(r.total)}</p>
                  <p className="text-xs text-gray-500 mb-3">impôt + prélèvements sociaux par an</p>
                  <dl className="text-sm text-gray-700 space-y-1">
                    <div className="flex justify-between gap-3">
                      <dt>Bénéfice imposable</dt>
                      <dd className="font-semibold">{eur(r.imposable)}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt>Impôt sur le revenu ({tmi} %)</dt>
                      <dd>{eur(r.impot)}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt>Prélèvements sociaux ({pct(TAUX_PS * 100)})</dt>
                      <dd>{eur(r.prelevements)}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>

            {!res.micro.eligible && (
              <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                Recettes supérieures à {eur(res.micro.seuil)} : le micro-BIC n&apos;est maintenu que si le seuil
                n&apos;a pas déjà été dépassé l&apos;année précédente. Après deux années consécutives de dépassement, le
                régime réel est obligatoire.
              </p>
            )}
            {(v.recettes ?? 0) > SEUIL_LMP && (
              <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                Plus de 23 000 € de recettes : si elles dépassent aussi les autres revenus d&apos;activité de votre foyer,
                vous devenez loueur professionnel (LMP), avec des cotisations sociales et des règles différentes que ce
                simulateur ne couvre pas.
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="font-semibold text-gray-800 mb-1">Détail micro-BIC</p>
                <p>
                  {eur(v.recettes ?? 0)} − abattement de {pct(res.micro.abattementTaux * 100)} ({eur(res.micro.abattement)}, minimum 305 €) ={" "}
                  {eur(res.micro.imposable)}.
                </p>
              </div>
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="font-semibold text-gray-800 mb-1">Détail régime réel</p>
                <p>
                  {eur(v.recettes ?? 0)} − {eur((v.chargesBien ?? 0) + (v.frais ?? 0))} de charges − {eur(res.reel.amortissementDeduit)}{" "}
                  d&apos;amortissement déduit (sur {eur(res.reel.amortissementAnnuel)} calculés) ={" "}
                  {res.reel.deficit > 0 ? `déficit de ${eur(res.reel.deficit)}` : eur(res.reel.imposable)}.
                </p>
                {res.reel.amortissementReporte > 0 && (
                  <p className="mt-1 text-gray-500">
                    {eur(res.reel.amortissementReporte)} d&apos;amortissement ne peuvent pas être déduits cette année (pas de
                    déficit créé par l&apos;amortissement) : ils sont reportés sur les années suivantes.
                  </p>
                )}
                {res.reel.deficit > 0 && (
                  <p className="mt-1 text-gray-500">
                    Ce déficit ne s&apos;impute que sur vos revenus de location meublée non professionnelle des 10 années
                    suivantes, pas sur votre revenu global.
                  </p>
                )}
              </div>
            </div>

            <p className="mt-4 rounded-xl border border-[var(--line-strong)] p-4 text-sm text-gray-700">
              <strong>À la revente :</strong> pour les ventes réalisées depuis le 15 février 2025, les amortissements
              déduits au régime réel sont retirés du prix d&apos;achat pour calculer la plus-value (sauf pour certaines
              résidences gérées, étudiantes ou seniors). À ce rythme, {eur(res.reel.amortissementDeduit * 10)}{" "}
              d&apos;amortissements déduits en 10 ans augmenteraient d&apos;autant la plus-value imposable.
            </p>

            <p className="mt-4 text-xs leading-relaxed text-gray-500">
              Estimation indicative : impôt calculé au taux marginal sur le seul bénéfice de la location (sans effet de
              changement de tranche ni CSG déductible), durées d&apos;amortissement et part du terrain à valider avec votre
              comptable, amortissement linéaire en année pleine. Le régime réel impose une comptabilité et une déclaration
              professionnelle (formulaire 2031) ; l&apos;option pour une année s&apos;exerce avant la date limite de
              déclaration des revenus de l&apos;année précédente, puis se reconduit tacitement.
            </p>
          </>
        )}
      </div>

      {res && (
        <ShareResult
          toolName="Simulateur LMNP micro-BIC ou réel"
          result={`Micro-BIC : ${eur(res.micro.total)} / an — Réel : ${eur(res.reel.total)} / an`}
          details={`Recettes ${eur(v.recettes ?? 0)} | TMI ${tmi} % | prélèvements sociaux ${pct(TAUX_PS * 100)} | revenus ${annee}`}
          toolSlug="simulateur-lmnp-micro-bic-reel"
        />
      )}
    </div>
  );
}

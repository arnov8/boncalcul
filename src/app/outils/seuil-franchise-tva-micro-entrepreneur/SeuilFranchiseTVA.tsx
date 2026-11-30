"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import ShareResult from "@/components/ShareResult";
import { parseNombre } from "@/lib/nombre";
import { SEUILS, categories, evaluer, joursRestants, type Activite, type CA, type Controle } from "./franchise";

/** Seuils lus pour 2026 (F21746, BOFiP du 01/07/2026). */
const ANNEE_SEUILS = 2026;
const MAX = 10_000_000;

const eur0 = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 0 });
const eur = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

function montant(v: string): number | null {
  if (v.trim() === "") return 0;
  const n = parseNombre(v);
  return Number.isFinite(n) && n >= 0 && n <= MAX ? n : null;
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

function Champ({ id, label, value, onChange, invalide, aide }: { id: string; label: string; value: string; onChange: (v: string) => void; invalide: boolean; aide?: string }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-14 text-lg outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          placeholder="0"
          aria-invalid={invalide}
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-gray-400">€ HT</span>
      </div>
      {aide && <p className="mt-1 text-xs text-gray-500">{aide}</p>}
      {invalide && <p className="mt-1 text-sm text-red-600">Montant invalide (entre 0 et {eur0(MAX)} €).</p>}
    </div>
  );
}

const LIBELLES: Record<Activite, string> = {
  vente: "Vente, restauration sur place, hébergement",
  services: "Prestations de services, libéral",
  mixte: "Activité mixte",
};

export default function SeuilFranchiseTVA() {
  // Année en cours : connue seulement dans le navigateur (après montage), 2026 par défaut
  const [annee, setAnnee] = useState(ANNEE_SEUILS);
  useEffect(() => {
    setAnnee(Math.max(ANNEE_SEUILS, new Date().getFullYear()));
  }, []);

  const [activite, setActivite] = useState<Activite>("services");
  const [debutType, setDebutType] = useState<"avant" | "precedente" | "en-cours">("avant");
  const [dateDebut, setDateDebut] = useState("");
  const [caPrec, setCaPrec] = useState("32000");
  const [caPrecServ, setCaPrecServ] = useState("");
  const [caN, setCaN] = useState("36000");
  const [caNServ, setCaNServ] = useState("");

  const prec = annee - 1;
  const anneeDebut = debutType === "precedente" ? prec : debutType === "en-cours" ? annee : null;

  // Date de début (AAAA-MM-JJ) dans l'année choisie
  const debut = useMemo(() => {
    if (anneeDebut === null) return { ok: true, jours: null as number | null, erreur: "" };
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateDebut);
    if (!m) return { ok: false, jours: null, erreur: "Indiquez la date de début d'activité." };
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    if (Number.isNaN(d.getTime()) || d.getUTCFullYear() !== anneeDebut)
      return { ok: false, jours: null, erreur: `La date doit être comprise en ${anneeDebut}.` };
    return { ok: true, jours: joursRestants(d), erreur: "" };
  }, [anneeDebut, dateDebut]);

  const vPrec = montant(caPrec);
  const vPrecServ = montant(caPrecServ);
  const vN = montant(caN);
  const vNServ = montant(caNServ);
  const mixte = activite === "mixte";
  const besoinPrec = debutType !== "en-cours";
  const erreurServPrec = mixte && vPrec !== null && vPrecServ !== null && vPrecServ > vPrec;
  const erreurServN = mixte && vN !== null && vNServ !== null && vNServ > vN;
  const saisieOk =
    debut.ok &&
    vN !== null &&
    (!mixte || (vNServ !== null && !erreurServN)) &&
    (!besoinPrec || (vPrec !== null && (!mixte || (vPrecServ !== null && !erreurServPrec))));

  const r = useMemo(() => {
    if (!saisieOk || vN === null) return null;
    const ca = (total: number, serv: number | null): CA =>
      activite === "vente" ? { total, services: 0 } : activite === "services" ? { total, services: total } : { total, services: serv ?? 0 };
    const caPrecObj = ca(vPrec ?? 0, vPrecServ);
    const caNObj = ca(vN, vNServ);
    const d = anneeDebut === null || debut.jours === null ? null : { annee: debutType === "precedente" ? ("precedente" as const) : ("en-cours" as const), jours: debut.jours };
    return evaluer(activite, d, caPrecObj, caNObj);
  }, [saisieOk, activite, vPrec, vPrecServ, vN, vNServ, anneeDebut, debut.jours, debutType]);

  const titre =
    r === null
      ? ""
      : r.statut === "franchise"
        ? `Franchise maintenue en ${annee}`
        : r.statut === "franchise-sortie-1er-janvier"
          ? `Franchise jusqu'au 31 décembre ${annee}, TVA au 1er janvier ${annee + 1}`
          : r.statut === "tva-depuis-depassement"
            ? "TVA due depuis le jour du dépassement"
            : `Pas de franchise en ${annee}`;

  const enFranchise = r !== null && (r.statut === "franchise" || r.statut === "franchise-sortie-1er-janvier");
  const couleur = r === null ? "" : r.statut === "franchise" ? "bg-green-600" : enFranchise ? "bg-amber-500" : "bg-red-600";

  const ligne = (c: Controle, depuis: string) => (
    <tr key={`${depuis}-${c.cat}`} className="border-b border-gray-100">
      <td className="px-2 py-2 text-gray-700">{SEUILS[c.cat].label}</td>
      <td className="whitespace-nowrap px-2 py-2 text-right font-medium text-gray-900">{eur(c.ca)} €</td>
      <td className={`whitespace-nowrap px-2 py-2 text-right ${c.ca > c.base ? "font-semibold text-amber-700" : "text-gray-700"}`}>{eur0(c.base)} €</td>
      <td className={`whitespace-nowrap px-2 py-2 text-right ${c.ca > c.majore ? "font-semibold text-red-700" : "text-gray-700"}`}>{eur0(c.majore)} €</td>
    </tr>
  );

  return (
    <div className="space-y-8">
      <div className="panel p-6 md:p-8">
        <h2 className="mb-6 text-xl font-bold text-gray-800">Votre activité</h2>

        <div className="mb-5">
          <span className="mb-2 block text-sm font-medium text-gray-700">Nature de l&apos;activité</span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {(Object.keys(LIBELLES) as Activite[]).map((a) => (
              <Bouton key={a} actif={activite === a} onClick={() => setActivite(a)}>
                {LIBELLES[a]}
              </Bouton>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500">
            {activite === "vente"
              ? `Seuils : ${eur0(SEUILS.total.base)} € l'année précédente, ${eur0(SEUILS.total.majore)} € l'année en cours.`
              : activite === "services"
                ? `Seuils : ${eur0(SEUILS.services.base)} € l'année précédente, ${eur0(SEUILS.services.majore)} € l'année en cours. Avocats, auteurs et artistes ont des seuils propres (voir plus bas).`
                : `Deux contrôles : chiffre d'affaires total (${eur0(SEUILS.total.base)} € / ${eur0(SEUILS.total.majore)} €) et part des prestations de services (${eur0(SEUILS.services.base)} € / ${eur0(SEUILS.services.majore)} €).`}
          </p>
        </div>

        <div className="mb-5">
          <span className="mb-2 block text-sm font-medium text-gray-700">Début d&apos;activité</span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <Bouton actif={debutType === "avant"} onClick={() => setDebutType("avant")}>
              Avant {prec}
            </Bouton>
            <Bouton actif={debutType === "precedente"} onClick={() => setDebutType("precedente")}>
              En {prec}
            </Bouton>
            <Bouton actif={debutType === "en-cours"} onClick={() => setDebutType("en-cours")}>
              En {annee}
            </Bouton>
          </div>
          {anneeDebut !== null && (
            <div className="mt-3">
              <label htmlFor="tva-debut" className="mb-1 block text-sm font-medium text-gray-700">
                Date de début d&apos;activité
              </label>
              <input
                id="tva-debut"
                type="date"
                min={`${anneeDebut}-01-01`}
                max={`${anneeDebut}-12-31`}
                value={dateDebut}
                onChange={(e) => setDateDebut(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              {debut.erreur ? (
                <p className="mt-1 text-sm text-red-600">{debut.erreur}</p>
              ) : (
                debut.jours !== null && (
                  <p className="mt-1 text-xs text-gray-500">
                    {debut.jours} jours d&apos;activité en {anneeDebut} : les plafonds de cette année-là sont ramenés à{" "}
                    {debut.jours}/365.
                  </p>
                )
              )}
            </div>
          )}
        </div>

        {besoinPrec && (
          <>
            <Champ
              id="tva-prec"
              label={mixte ? `Chiffre d'affaires total ${prec}` : `Chiffre d'affaires ${prec}`}
              value={caPrec}
              onChange={setCaPrec}
              invalide={vPrec === null}
            />
            {mixte && (
              <Champ id="tva-prec-serv" label={`dont prestations de services ${prec}`} value={caPrecServ} onChange={setCaPrecServ} invalide={vPrecServ === null} />
            )}
            {erreurServPrec && <p className="-mt-2 mb-4 text-sm text-red-600">La part des services ne peut dépasser le total.</p>}
          </>
        )}

        <Champ
          id="tva-n"
          label={mixte ? `Chiffre d'affaires total ${annee}, depuis le 1er janvier` : `Chiffre d'affaires ${annee}, depuis le 1er janvier`}
          aide="Montant hors taxe réalisé à ce jour (ou prévu sur l'année, pour anticiper)."
          value={caN}
          onChange={setCaN}
          invalide={vN === null}
        />
        {mixte && <Champ id="tva-n-serv" label={`dont prestations de services ${annee}`} value={caNServ} onChange={setCaNServ} invalide={vNServ === null} />}
        {erreurServN && <p className="-mt-2 text-sm text-red-600">La part des services ne peut dépasser le total.</p>}
      </div>

      {r && (
        <div className="panel p-6 md:p-8" aria-live="polite">
          <div className={`mb-6 rounded-xl p-5 text-white ${couleur}`}>
            <p className="text-xl font-bold sm:text-2xl">{titre}</p>
            <p className="mt-1 text-sm opacity-95">
              {r.statut === "franchise" &&
                `Vous ne facturez pas la TVA.${r.franchiseAnneeSuivante ? ` Si votre chiffre d'affaires ${annee} reste à ce niveau, la franchise continue en ${annee + 1}.` : ""}`}
              {r.statut === "franchise-sortie-1er-janvier" &&
                `Le seuil de base est dépassé, pas le seuil majoré : vous restez en franchise jusqu'à la fin de l'année, puis vous facturerez la TVA à partir du 1er janvier ${annee + 1}.`}
              {r.statut === "tva-depuis-depassement" &&
                "Le seuil majoré est dépassé : la TVA s'applique aux opérations réalisées à compter du jour du dépassement, sans attendre la fin du mois."}
              {r.statut === "pas-de-franchise" &&
                (r.anneePrecedente?.depasseMajore
                  ? `Le chiffre d'affaires ${prec} a dépassé le seuil majoré : la TVA est due depuis le jour de ce dépassement, et pour toute l'année ${annee}.`
                  : `Le chiffre d'affaires ${prec} dépasse le seuil de base : la TVA est due depuis le 1er janvier ${annee}.`)}
            </p>
          </div>

          {enFranchise && r.margeMajore !== null && (
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-gray-50 p-4 text-center">
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">Marge avant le seuil majoré</p>
                <p className="text-2xl font-bold text-gray-900">{eur0(r.margeMajore)}&nbsp;€</p>
                <p className="text-xs text-gray-500">au-delà : TVA dès le jour du dépassement</p>
              </div>
              <div className="rounded-xl bg-gray-50 p-4 text-center">
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">Marge avant le seuil de base</p>
                <p className="text-2xl font-bold text-gray-900">{r.margeBase === null ? "dépassé" : `${eur0(r.margeBase)} €`}</p>
                <p className="text-xs text-gray-500">au-delà : TVA au 1er janvier {annee + 1}</p>
              </div>
            </div>
          )}

          {r.statut === "pas-de-franchise" && (
            <p className="mb-6 rounded-xl bg-gray-50 p-4 text-sm text-gray-700">
              {r.franchiseAnneeSuivante
                ? `Si votre chiffre d'affaires ${annee} reste sous le seuil de base, la franchise s'appliquera de nouveau au 1er janvier ${annee + 1} (sauf option pour la TVA).`
                : `Votre chiffre d'affaires ${annee} dépasse déjà le seuil de base : vous resterez redevable de la TVA en ${annee + 1}.`}
            </p>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-2 py-3 text-left font-semibold text-gray-600">Contrôle</th>
                  <th className="px-2 py-3 text-right font-semibold text-gray-600">Votre CA</th>
                  <th className="px-2 py-3 text-right font-semibold text-gray-600">Seuil de base</th>
                  <th className="px-2 py-3 text-right font-semibold text-gray-600">Seuil majoré</th>
                </tr>
              </thead>
              <tbody>
                {r.anneePrecedente && (
                  <>
                    <tr>
                      <td colSpan={4} className="px-2 pt-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        {prec}
                        {r.anneePrecedente.ajustement !== null ? ` — plafonds × ${r.anneePrecedente.ajustement}/365` : ""}
                      </td>
                    </tr>
                    {r.anneePrecedente.controles.map((c) => ligne(c, "p"))}
                  </>
                )}
                <tr>
                  <td colSpan={4} className="px-2 pt-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    {annee}
                    {r.anneeEnCours.ajustement !== null ? ` (création) — plafonds × ${r.anneeEnCours.ajustement}/365` : ""}
                  </td>
                </tr>
                {r.anneeEnCours.controles.map((c) => ligne(c, "n"))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Le seuil de base de l&apos;année précédente décide de la franchise pour l&apos;année ; en cours d&apos;année, seul le
            seuil majoré la fait perdre immédiatement.
            {r.anneeEnCours.ajustement !== null &&
              ` Pour ${annee + 1}, la franchise est conservée si le chiffre d'affaires de l'année de création ne dépasse pas le seuil de base ajusté.`}
            {r.anneePrecedente?.ajustement != null &&
              ` Pour la 2e année, les seuils de ${annee} ne sont plus ajustés.`}
          </p>

          <div className="mt-6 space-y-3 rounded-xl border border-[var(--line-strong)] bg-white p-5 text-sm text-gray-700">
            <h3 className="font-semibold text-gray-800">Sur vos factures</h3>
            {enFranchise ? (
              <p>
                Pas de TVA sur les factures, et la mention <strong>« TVA non applicable, article 293 B du CGI »</strong> sur chacune
                (factures, notes d&apos;honoraires). La TVA étant transférée dans le code des impositions sur les biens et services au
                1er janvier 2027, les renvois au CGI restent admis sur les factures jusqu&apos;au 30 juin 2028.
              </p>
            ) : (
              <p>
                Facturez la TVA au taux de chaque opération ({r.statut === "tva-depuis-depassement" ? "dès la date du dépassement, avec des factures rectificatives pour les clients professionnels" : `depuis le 1er janvier ${annee}`}),
                retirez la mention « TVA non applicable », demandez votre numéro de TVA intracommunautaire au service des impôts
                des entreprises et indiquez-le sur vos factures. En contrepartie, la TVA de vos achats professionnels devient
                déductible.
              </p>
            )}
            <h3 className="pt-2 font-semibold text-gray-800">Facturation électronique</h3>
            <p>
              Depuis le 1er septembre 2026, toute entreprise doit pouvoir <strong>recevoir</strong> des factures électroniques.
              Pour les micro-entreprises, l&apos;<strong>émission</strong> devient obligatoire le{" "}
              <strong>1er septembre 2027</strong> pour les ventes à d&apos;autres entreprises établies en France, franchise en base
              comprise, via une plateforme agréée. Les ventes à des particuliers ou à l&apos;étranger relèvent d&apos;une
              transmission de données (e-reporting).
            </p>
          </div>

          {annee > ANNEE_SEUILS && (
            <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              Les seuils appliqués sont ceux vérifiés pour {ANNEE_SEUILS}. Vérifiez qu&apos;ils n&apos;ont pas changé pour {annee}.
            </p>
          )}
          <p className="mt-4 text-xs leading-relaxed text-gray-500">
            Résultat indicatif, pour une entreprise établie en France. Non traités : avocats, auteurs et artistes-interprètes
            (seuils propres), franchise dans d&apos;autres États de l&apos;Union européenne, opérations exclues de la franchise
            (opérations immobilières, livraisons intracommunautaires de moyens de transport neufs…), activités saisonnières.
          </p>
        </div>
      )}

      {!r && (
        <div className="panel p-6 text-sm text-gray-600 md:p-8">Complétez ou corrigez les champs signalés pour voir votre situation.</div>
      )}

      {r && (
        <ShareResult
          toolName="Franchise de TVA micro-entrepreneur"
          result={titre}
          details={`${LIBELLES[activite]} | ${categories(activite)
            .map((c) => `${SEUILS[c].label} ${annee} : ${eur0(c === "total" ? (vN ?? 0) : activite === "services" ? (vN ?? 0) : (vNServ ?? 0))} €`)
            .join(" | ")}`}
          toolSlug="seuil-franchise-tva-micro-entrepreneur"
        />
      )}
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import ShareResult from "@/components/ShareResult";

type TypeBien = "ancien" | "neuf";

interface Departement {
  code: string;
  nom: string;
  /** Taxe départementale hors primo-accédant (grille DGFiP au 1er juin 2026) */
  taux: number;
  /** Taux primo-accédant s'il diffère de min(taux, 4,50 %) (Savoie : art. 1594 F septies du CGI) */
  tauxPrimo?: number;
  /** Outre-mer : majoration des émoluments (art. A444-53 du code de commerce) et TVA applicable */
  dom?: { majoration: number; tva: number };
}

// Hausse jusqu'à 5 % autorisée du 1er avril 2025 au 31 mars 2028 (art. 116 de la loi n° 2025-127),
// sans effet pour les primo-accédants qui achètent leur résidence principale.
const DEPARTEMENTS: Departement[] = [
  { code: "01", nom: "Ain", taux: 5.00 },
  { code: "02", nom: "Aisne", taux: 5.00 },
  { code: "03", nom: "Allier", taux: 5.00 },
  { code: "04", nom: "Alpes-de-Haute-Provence", taux: 5.00 },
  { code: "05", nom: "Hautes-Alpes", taux: 4.50 },
  { code: "06", nom: "Alpes-Maritimes", taux: 4.50 },
  { code: "07", nom: "Ard\u00e8che", taux: 4.50 },
  { code: "08", nom: "Ardennes", taux: 5.00 },
  { code: "09", nom: "Ari\u00e8ge", taux: 5.00 },
  { code: "10", nom: "Aube", taux: 5.00 },
  { code: "11", nom: "Aude", taux: 5.00 },
  { code: "12", nom: "Aveyron", taux: 5.00 },
  { code: "13", nom: "Bouches-du-Rh\u00f4ne", taux: 5.00 },
  { code: "14", nom: "Calvados", taux: 5.00 },
  { code: "15", nom: "Cantal", taux: 5.00 },
  { code: "16", nom: "Charente", taux: 4.50 },
  { code: "17", nom: "Charente-Maritime", taux: 5.00 },
  { code: "18", nom: "Cher", taux: 5.00 },
  { code: "19", nom: "Corr\u00e8ze", taux: 5.00 },
  { code: "2A", nom: "Corse-du-Sud", taux: 5.00 },
  { code: "2B", nom: "Haute-Corse", taux: 5.00 },
  { code: "21", nom: "C\u00f4te-d'Or", taux: 5.00 },
  { code: "22", nom: "C\u00f4tes-d'Armor", taux: 5.00 },
  { code: "23", nom: "Creuse", taux: 5.00 },
  { code: "24", nom: "Dordogne", taux: 5.00 },
  { code: "25", nom: "Doubs", taux: 5.00 },
  { code: "26", nom: "Dr\u00f4me", taux: 4.50 },
  { code: "27", nom: "Eure", taux: 5.00 },
  { code: "28", nom: "Eure-et-Loir", taux: 5.00 },
  { code: "29", nom: "Finist\u00e8re", taux: 5.00 },
  { code: "30", nom: "Gard", taux: 5.00 },
  { code: "31", nom: "Haute-Garonne", taux: 5.00 },
  { code: "32", nom: "Gers", taux: 5.00 },
  { code: "33", nom: "Gironde", taux: 5.00 },
  { code: "34", nom: "H\u00e9rault", taux: 5.00 },
  { code: "35", nom: "Ille-et-Vilaine", taux: 5.00 },
  { code: "36", nom: "Indre", taux: 3.80 },
  { code: "37", nom: "Indre-et-Loire", taux: 5.00 },
  { code: "38", nom: "Is\u00e8re", taux: 5.00 },
  { code: "39", nom: "Jura", taux: 5.00 },
  { code: "40", nom: "Landes", taux: 5.00 },
  { code: "41", nom: "Loir-et-Cher", taux: 5.00 },
  { code: "42", nom: "Loire", taux: 5.00 },
  { code: "43", nom: "Haute-Loire", taux: 5.00 },
  { code: "44", nom: "Loire-Atlantique", taux: 5.00 },
  { code: "45", nom: "Loiret", taux: 5.00 },
  { code: "46", nom: "Lot", taux: 5.00 },
  { code: "47", nom: "Lot-et-Garonne", taux: 5.00 },
  { code: "48", nom: "Loz\u00e8re", taux: 4.50 },
  { code: "49", nom: "Maine-et-Loire", taux: 5.00 },
  { code: "50", nom: "Manche", taux: 5.00 },
  { code: "51", nom: "Marne", taux: 5.00 },
  { code: "52", nom: "Haute-Marne", taux: 5.00 },
  { code: "53", nom: "Mayenne", taux: 5.00 },
  { code: "54", nom: "Meurthe-et-Moselle", taux: 5.00 },
  { code: "55", nom: "Meuse", taux: 5.00 },
  { code: "56", nom: "Morbihan", taux: 5.00 },
  { code: "57", nom: "Moselle", taux: 5.00 },
  { code: "58", nom: "Ni\u00e8vre", taux: 5.00 },
  { code: "59", nom: "Nord", taux: 5.00 },
  { code: "60", nom: "Oise", taux: 4.50 },
  { code: "61", nom: "Orne", taux: 5.00 },
  { code: "62", nom: "Pas-de-Calais", taux: 5.00 },
  { code: "63", nom: "Puy-de-D\u00f4me", taux: 5.00 },
  { code: "64", nom: "Pyr\u00e9n\u00e9es-Atlantiques", taux: 5.00 },
  { code: "65", nom: "Hautes-Pyr\u00e9n\u00e9es", taux: 4.50 },
  { code: "66", nom: "Pyr\u00e9n\u00e9es-Orientales", taux: 5.00 },
  { code: "67", nom: "Bas-Rhin", taux: 5.00 },
  { code: "68", nom: "Haut-Rhin", taux: 5.00 },
  { code: "69", nom: "Rh\u00f4ne", taux: 5.00 },
  { code: "70", nom: "Haute-Sa\u00f4ne", taux: 5.00 },
  { code: "71", nom: "Sa\u00f4ne-et-Loire", taux: 4.50 },
  { code: "72", nom: "Sarthe", taux: 5.00 },
  { code: "73", nom: "Savoie", taux: 5.00, tauxPrimo: 4.0 },
  { code: "74", nom: "Haute-Savoie", taux: 5.00 },
  { code: "75", nom: "Paris", taux: 5.00 },
  { code: "76", nom: "Seine-Maritime", taux: 5.00 },
  { code: "77", nom: "Seine-et-Marne", taux: 5.00 },
  { code: "78", nom: "Yvelines", taux: 5.00 },
  { code: "79", nom: "Deux-S\u00e8vres", taux: 5.00 },
  { code: "80", nom: "Somme", taux: 5.00 },
  { code: "81", nom: "Tarn", taux: 5.00 },
  { code: "82", nom: "Tarn-et-Garonne", taux: 5.00 },
  { code: "83", nom: "Var", taux: 5.00 },
  { code: "84", nom: "Vaucluse", taux: 5.00 },
  { code: "85", nom: "Vend\u00e9e", taux: 5.00 },
  { code: "86", nom: "Vienne", taux: 5.00 },
  { code: "87", nom: "Haute-Vienne", taux: 5.00 },
  { code: "88", nom: "Vosges", taux: 5.00 },
  { code: "89", nom: "Yonne", taux: 5.00 },
  { code: "90", nom: "Territoire de Belfort", taux: 5.00 },
  { code: "91", nom: "Essonne", taux: 5.00 },
  { code: "92", nom: "Hauts-de-Seine", taux: 5.00 },
  { code: "93", nom: "Seine-Saint-Denis", taux: 5.00 },
  { code: "94", nom: "Val-de-Marne", taux: 5.00 },
  { code: "95", nom: "Val-d'Oise", taux: 5.00 },
  { code: "971", nom: "Guadeloupe", taux: 4.50, dom: { majoration: 0.23, tva: 0.085 } },
  { code: "972", nom: "Martinique", taux: 5.00, dom: { majoration: 0.24, tva: 0.085 } },
  { code: "973", nom: "Guyane", taux: 5.00, dom: { majoration: 0.2, tva: 0 } },
  { code: "974", nom: "R\u00e9union", taux: 5.00, dom: { majoration: 0.36, tva: 0.085 } },
  { code: "976", nom: "Mayotte", taux: 4.50, dom: { majoration: 0.36, tva: 0 } },
];

function getDepartement(code: string): Departement {
  return DEPARTEMENTS.find((d) => d.code === code) ?? DEPARTEMENTS[0];
}

function formatTaux(taux: number): string {
  return taux.toFixed(2).replace(".", ",");
}

function getTauxDepartement(dept: Departement, primo: boolean): number {
  if (!primo) return dept.taux;
  return dept.tauxPrimo ?? Math.min(dept.taux, 4.5);
}

// Émoluments proportionnels HT (art. A444-91 du code de commerce, tarif reconduit jusqu'au 29/02/2028)
function calculerEmoluments(prix: number): number {
  let emoluments = 0;

  if (prix <= 6500) {
    emoluments = prix * 0.0387;
  } else if (prix <= 17000) {
    emoluments = 6500 * 0.0387 + (prix - 6500) * 0.01596;
  } else if (prix <= 60000) {
    emoluments =
      6500 * 0.0387 +
      (17000 - 6500) * 0.01596 +
      (prix - 17000) * 0.01064;
  } else {
    emoluments =
      6500 * 0.0387 +
      (17000 - 6500) * 0.01596 +
      (60000 - 17000) * 0.01064 +
      (prix - 60000) * 0.00799;
  }

  return emoluments;
}

function calculerDroitsMutation(
  prix: number,
  type: TypeBien,
  tauxDepartement: number
): { total: number; departement: number; commune: number; etat: number } {
  if (type === "neuf") {
    const taxePub = prix * 0.00715;
    return {
      total: taxePub,
      departement: taxePub,
      commune: 0,
      etat: 0,
    };
  }

  const tauxDept = tauxDepartement / 100;
  const tauxCommune = 0.012;
  // Frais d'assiette et de recouvrement perçus par l'État : 2,37 % de la part départementale (CGI art. 1647 V)
  const tauxFraisAssiette = 0.0237;

  const departement = prix * tauxDept;
  const commune = prix * tauxCommune;
  const etat = departement * tauxFraisAssiette;

  return {
    total: departement + commune + etat,
    departement,
    commune,
    etat,
  };
}

function formatEuro(n: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(n));
}

export default function CalculNotaire() {
  const [prixAchat, setPrixAchat] = useState<string>("250000");
  const [typeBien, setTypeBien] = useState<TypeBien>("ancien");
  const [deptCode, setDeptCode] = useState<string>("75");
  const [primo, setPrimo] = useState<boolean>(false);

  const dept = useMemo(() => getDepartement(deptCode), [deptCode]);
  const tauxApplique = getTauxDepartement(dept, primo);

  const prix = useMemo(() => {
    const p = parseFloat(prixAchat.replace(/\s/g, ""));
    return isNaN(p) || p < 0 ? 0 : p;
  }, [prixAchat]);

  const resultats = useMemo(() => {
    if (prix === 0) return null;

    const droits = calculerDroitsMutation(prix, typeBien, tauxApplique);
    // Outre-mer : émoluments majorés (Guadeloupe 23 %, Martinique 24 %, Guyane 20 %, La Réunion et Mayotte 36 %)
    // et TVA à 8,5 % (Guadeloupe, Martinique, La Réunion) ou non applicable (Guyane, Mayotte) ; 20 % en métropole
    const tauxTva = dept.dom ? dept.dom.tva : 0.2;
    const emolumentsHT = calculerEmoluments(prix) * (1 + (dept.dom?.majoration ?? 0));
    const emoluments = emolumentsHT * (1 + tauxTva);
    // Contribution de sécurité immobilière : 0,10 % du prix, minimum 15 € (CGI art. 881 K et 881 M)
    const csi = Math.max(prix * 0.001, 15);
    const fraisDivers = typeBien === "ancien" ? 1200 : 1000;

    const totalFrais = droits.total + emoluments + csi + fraisDivers;
    const prixTotal = prix + totalFrais;
    const pourcentage = (totalFrais / prix) * 100;

    return {
      droits,
      emoluments,
      tauxTva,
      csi,
      fraisDivers,
      totalFrais,
      prixTotal,
      pourcentage,
    };
  }, [prix, typeBien, dept, tauxApplique]);

  return (
    <div className="panel p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Calculer vos frais de notaire
      </h2>

      {/* ---------- Formulaire ---------- */}
      <div className="grid gap-5 sm:grid-cols-2 mb-8">
        {/* Prix d'achat */}
        <div className="sm:col-span-2">
          <label
            htmlFor="prix"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Prix d&apos;achat du bien
          </label>
          <div className="relative">
            <input
              id="prix"
              type="text"
              inputMode="numeric"
              value={prixAchat}
              onChange={(e) => {
                const val = e.target.value.replace(/[^0-9]/g, "");
                setPrixAchat(val);
              }}
              placeholder="250000"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-10 text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
              &euro;
            </span>
          </div>
        </div>

        {/* Type de bien */}
        <div>
          <label
            htmlFor="type"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Type de bien
          </label>
          <select
            id="type"
            value={typeBien}
            onChange={(e) => setTypeBien(e.target.value as TypeBien)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition bg-white"
          >
            <option value="ancien">Ancien (+ de 5 ans)</option>
            <option value="neuf">Neuf (- de 5 ans / VEFA)</option>
          </select>
        </div>

        {/* Département */}
        <div>
          <label
            htmlFor="dept"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            D&eacute;partement
          </label>
          <select
            id="dept"
            value={deptCode}
            onChange={(e) => setDeptCode(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition bg-white"
          >
            {DEPARTEMENTS.map((d) => (
              <option key={d.code} value={d.code}>
                {d.code} - {d.nom} ({formatTaux(getTauxDepartement(d, primo))}&nbsp;%)
              </option>
            ))}
          </select>
          {typeBien === "neuf" && (
            <p className="text-xs text-gray-500 mt-1">
              Taux d&eacute;partemental sans effet pour un bien neuf (taxe de publicit&eacute; fonci&egrave;re de 0,715&nbsp;%) ; le d&eacute;partement reste utilis&eacute; pour les &eacute;moluments en outre-mer.
            </p>
          )}
        </div>

        {/* Primo-accédant */}
        {typeBien === "ancien" && (
          <div className="sm:col-span-2">
            <label className="flex items-start gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={primo}
                onChange={(e) => setPrimo(e.target.checked)}
                className="mt-1"
              />
              <span>
                Primo-acc&eacute;dant&nbsp;: achat de votre r&eacute;sidence principale sans avoir &eacute;t&eacute; propri&eacute;taire de votre r&eacute;sidence principale au cours des 2 derni&egrave;res ann&eacute;es (la hausse de la taxe d&eacute;partementale &agrave; 5&nbsp;% ne s&apos;applique pas).
              </span>
            </label>
          </div>
        )}
      </div>

      {/* ---------- Résultats ---------- */}
      {resultats && (
        <div className="space-y-6">
          {/* Total */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
            <p className="text-sm text-blue-600 font-medium uppercase tracking-wide mb-1">
              Frais de notaire estim&eacute;s
            </p>
            <p className="text-2xl sm:text-4xl font-extrabold text-blue-700">
              {formatEuro(resultats.totalFrais)}
            </p>
            <p className="text-sm text-blue-500 mt-1">
              soit {resultats.pourcentage.toFixed(2).replace(".", ",")}&nbsp;% du prix d&apos;achat
            </p>
          </div>

          {/* Détail */}
          <div className="bg-gray-50 rounded-xl p-5">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              D&eacute;tail du calcul
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex flex-wrap justify-between gap-1">
                <dt className="text-gray-600">Droits de mutation</dt>
                <dd className="font-semibold text-gray-900">
                  {formatEuro(resultats.droits.total)}
                </dd>
              </div>
              {typeBien === "ancien" && (
                <>
                  <div className="flex flex-wrap justify-between gap-1 pl-4">
                    <dt className="text-gray-500">
                      &rarr; Taxe d&eacute;partementale &mdash; {dept.nom} ({formatTaux(tauxApplique)}&nbsp;%)
                    </dt>
                    <dd className="text-gray-700">
                      {formatEuro(resultats.droits.departement)}
                    </dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-1 pl-4">
                    <dt className="text-gray-500">
                      &rarr; Taxe communale (1,20&nbsp;%)
                    </dt>
                    <dd className="text-gray-700">
                      {formatEuro(resultats.droits.commune)}
                    </dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-1 pl-4">
                    <dt className="text-gray-500">
                      &rarr; Frais d&apos;assiette de l&apos;&Eacute;tat (2,37&nbsp;% de la taxe d&eacute;partementale)
                    </dt>
                    <dd className="text-gray-700">
                      {formatEuro(resultats.droits.etat)}
                    </dd>
                  </div>
                </>
              )}
              <div className="flex flex-wrap justify-between gap-1">
                <dt className="text-gray-600">
                  &Eacute;moluments du notaire{" "}
                  {resultats.tauxTva > 0
                    ? `(TVA ${resultats.tauxTva === 0.2 ? "20" : "8,5"} % comprise)`
                    : "(sans TVA)"}
                </dt>
                <dd className="font-semibold text-gray-900">
                  {formatEuro(resultats.emoluments)}
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-1">
                <dt className="text-gray-600">
                  Contribution de s&eacute;curit&eacute; immobili&egrave;re (0,10&nbsp;%)
                </dt>
                <dd className="font-semibold text-gray-900">
                  {formatEuro(resultats.csi)}
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-1">
                <dt className="text-gray-600">
                  Frais divers &amp; d&eacute;bours (forfait)
                </dt>
                <dd className="font-semibold text-gray-900">
                  {formatEuro(resultats.fraisDivers)}
                </dd>
              </div>

              <hr className="border-gray-200" />

              <div className="flex flex-wrap justify-between gap-1 text-base">
                <dt className="font-semibold text-gray-800">
                  Prix total (bien + frais)
                </dt>
                <dd className="font-bold text-blue-700">
                  {formatEuro(resultats.prixTotal)}
                </dd>
              </div>
            </dl>
          </div>

          <ShareResult
            toolName="Calcul frais de notaire"
            result={`Frais de notaire : ${formatEuro(resultats.totalFrais)}`}
            details={`Pour un bien ${typeBien} à ${formatEuro(prix)} — soit ${resultats.pourcentage.toFixed(2).replace(".", ",")} % du prix d'achat`}
            toolSlug="calcul-frais-de-notaire"
          />

          {/* Barème émoluments */}
          <details className="bg-gray-50 rounded-xl p-5">
            <summary className="cursor-pointer text-sm font-medium text-blue-600 hover:text-blue-700">
              Voir le bar&egrave;me des &eacute;moluments du notaire
            </summary>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-600">
                    <th className="py-2 pr-4 whitespace-nowrap">Tranche</th>
                    <th className="py-2 whitespace-nowrap">Taux (HT)</th>
                  </tr>
                </thead>
                <tbody className="text-gray-800">
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4 whitespace-nowrap">0 &agrave; 6 500 &euro;</td>
                    <td className="py-2 whitespace-nowrap">3,870&nbsp;%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4 whitespace-nowrap">6 500 &agrave; 17 000 &euro;</td>
                    <td className="py-2 whitespace-nowrap">1,596&nbsp;%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4 whitespace-nowrap">17 000 &agrave; 60 000 &euro;</td>
                    <td className="py-2 whitespace-nowrap">1,064&nbsp;%</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 whitespace-nowrap">Au-del&agrave; de 60 000 &euro;</td>
                    <td className="py-2 whitespace-nowrap">0,799&nbsp;%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </details>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import { parseNombre } from "@/lib/nombre";

type Zone = "Abis" | "A" | "B1" | "B2" | "C";
type TypeBien = "neuf" | "neuf-maison" | "ancien-avec-travaux";

const ZONE_LABELS: Record<Zone, string> = {
  Abis: "A bis",
  A: "A",
  B1: "B1",
  B2: "B2",
  C: "C",
};

// Barème des offres de prêt émises en 2026 (art. D31-10-3-1 à D31-10-11 du CCH, extension
// du 1er avril 2025 au 31 décembre 2027). La zone A bis suit les valeurs de la zone A.

// Plafonds de ressources par zone et nombre de personnes (index 0 = 1 pers, ..., index 7 = 8+ pers)
const PLAFONDS_RESSOURCES: Record<Zone, number[]> = {
  Abis: [49000, 73500, 88200, 102900, 117600, 132300, 147000, 161700],
  A: [49000, 73500, 88200, 102900, 117600, 132300, 147000, 161700],
  B1: [34500, 51750, 62100, 72450, 82800, 93150, 103500, 113850],
  B2: [31500, 47250, 56700, 66150, 75600, 85050, 94500, 103950],
  C: [28500, 42750, 51300, 59850, 68400, 76950, 85500, 94050],
};

// Coefficient familial servant à déterminer la tranche (art. L31-10-12 : 2,4 à 5 personnes,
// majoré de 0,3 par personne au-delà de la 5e, dans la limite de 8 personnes)
const COEF_TRANCHE = [1, 1.5, 1.8, 2.1, 2.4, 2.7, 3, 3.3];

// Limite haute des tranches 1 à 4 (revenus divisés par le coefficient familial, art. D31-10-9)
const TRANCHES: Record<Zone, number[]> = {
  Abis: [25000, 31000, 37000, 49000],
  A: [25000, 31000, 37000, 49000],
  B1: [21500, 26000, 30000, 34500],
  B2: [18000, 22500, 27000, 31500],
  C: [15000, 19500, 24000, 28500],
};

// Quotité (%) du coût de l'opération financée par le PTZ selon la tranche (1 à 4) et le type de logement
const QUOTITES: Record<TypeBien, number[]> = {
  neuf: [0.5, 0.4, 0.4, 0.2], // logement neuf en immeuble collectif
  "ancien-avec-travaux": [0.5, 0.4, 0.4, 0.2],
  "neuf-maison": [0.3, 0.2, 0.2, 0.1], // maison individuelle neuve
};

// Plafonds du coût de l'opération par zone et nombre de personnes (index 4 = 5 personnes et plus, art. D31-10-10)
const PLAFONDS_OPERATION: Record<Zone, number[]> = {
  Abis: [150000, 225000, 270000, 315000, 360000],
  A: [150000, 225000, 270000, 315000, 360000],
  B1: [135000, 202500, 243000, 283500, 324000],
  B2: [110000, 165000, 198000, 231000, 264000],
  C: [100000, 150000, 180000, 210000, 240000],
};

// Différé et durée totale de remboursement selon la tranche (art. D31-10-11)
const DUREES: { differe: number; total: number }[] = [
  { differe: 10, total: 25 },
  { differe: 8, total: 20 },
  { differe: 2, total: 15 },
  { differe: 0, total: 10 },
];

function formatEuro(n: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

export default function SimulateurPTZ() {
  const [revenu, setRevenu] = useState<string>("35000");
  const [nbPersonnes, setNbPersonnes] = useState<number>(2);
  const [zone, setZone] = useState<Zone>("B1");
  const [typeBien, setTypeBien] = useState<TypeBien>("neuf");
  const [prixBien, setPrixBien] = useState<string>("250000");

  const resultats = useMemo(() => {
    const rev = parseNombre(revenu);
    const prix = parseNombre(prixBien);

    if (!rev || rev <= 0 || !prix || prix <= 0) return null;

    const indexPersonnes = Math.min(nbPersonnes, 8) - 1;
    const plafondRessources = PLAFONDS_RESSOURCES[zone][indexPersonnes];
    // Ressources retenues : le plus élevé du revenu fiscal de référence (N-2) et du coût de l'opération divisé par 9
    const revenuRetenu = Math.max(rev, prix / 9);
    // Dans l'ancien, le PTZ n'est ouvert qu'en zones B2 et C (travaux d'au moins 25 % du coût total)
    const zoneEligible = typeBien !== "ancien-avec-travaux" || zone === "B2" || zone === "C";
    const eligible = zoneEligible && revenuRetenu <= plafondRessources;

    const revenuParCoef = revenuRetenu / COEF_TRANCHE[indexPersonnes];
    const indexTrouve = TRANCHES[zone].findIndex((max) => revenuParCoef <= max);
    const indexTranche = indexTrouve === -1 ? 3 : indexTrouve; // au-delà du plafond : barème de la tranche 4, à titre indicatif
    const tranche = indexTranche + 1;
    const quotite = QUOTITES[typeBien][indexTranche];
    const plafondOperation = PLAFONDS_OPERATION[zone][Math.min(indexPersonnes, 4)];
    const { differe, total: dureeTotale } = DUREES[indexTranche];

    // Le montant pris en compte est le minimum entre le coût réel et le plafond d'opération
    const montantRetenu = Math.min(prix, plafondOperation);
    const montantPTZ = Math.round(montantRetenu * quotite);

    // Économie d'intérêts estimée : intérêts d'un prêt amortissable classique de même montant et de même
    // durée au taux moyen des crédits à l'habitat (3,32 %, Banque de France, septembre 2026)
    const tauxMoyen = 0.0332;
    const nbMois = dureeTotale * 12;
    const tauxMensuel = tauxMoyen / 12;
    const mensualiteClassique = (montantPTZ * tauxMensuel) / (1 - Math.pow(1 + tauxMensuel, -nbMois));
    const economieInterets = Math.round(mensualiteClassique * nbMois - montantPTZ);

    // Mensualité équivalente économisée (économie / durée en mois)
    const mensualiteEconomisee = Math.round(economieInterets / nbMois);

    return {
      eligible,
      zoneEligible,
      revenuRetenu,
      plafondRessources,
      tranche,
      quotite,
      differe,
      dureeTotale,
      plafondOperation,
      montantRetenu,
      montantPTZ,
      economieInterets,
      mensualiteEconomisee,
      zone,
      typeBien,
    };
  }, [revenu, nbPersonnes, zone, typeBien, prixBien]);

  return (
    <div className="panel p-6 md:p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Simulateur Prêt à Taux Zéro 2026
      </h2>

      <div className="grid gap-5 sm:grid-cols-2 mb-8">
        {/* Revenu fiscal */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Revenu fiscal de référence du foyer
          </label>
          <div className="relative">
            <input
              type="number"
              value={revenu}
              onChange={(e) => setRevenu(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
              placeholder="35000"
              min={0}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
              &euro;
            </span>
          </div>
        </div>

        {/* Nombre de personnes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre de personnes dans le foyer
          </label>
          <select
            value={nbPersonnes}
            onChange={(e) => setNbPersonnes(parseInt(e.target.value))}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "personne" : "personnes"}
              </option>
            ))}
          </select>
        </div>

        {/* Zone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Zone géographique
          </label>
          <select
            value={zone}
            onChange={(e) => setZone(e.target.value as Zone)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
          >
            {(Object.keys(ZONE_LABELS) as Zone[]).map((z) => (
              <option key={z} value={z}>
                Zone {ZONE_LABELS[z]}
              </option>
            ))}
          </select>
        </div>

        {/* Type de bien */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Type de bien
          </label>
          <select
            value={typeBien}
            onChange={(e) => setTypeBien(e.target.value as TypeBien)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
          >
            <option value="neuf">Neuf — appartement (immeuble collectif)</option>
            <option value="neuf-maison">Neuf — maison individuelle</option>
            <option value="ancien-avec-travaux">Ancien avec travaux (zones B2 et C)</option>
          </select>
        </div>

        {/* Prix du bien */}
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Coût total de l&apos;opération (prix + travaux)
          </label>
          <div className="relative">
            <input
              type="number"
              value={prixBien}
              onChange={(e) => setPrixBien(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
              placeholder="250000"
              min={0}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
              &euro;
            </span>
          </div>
        </div>
      </div>

      {/* Resultats */}
      {resultats && (
        <div className="space-y-5">
          {/* Eligibilite */}
          {resultats.eligible ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">
              <p className="text-green-800 font-bold text-lg">
                Vous êtes éligible au PTZ 2026
              </p>
              <p className="text-green-600 text-sm mt-1">
                Vos ressources retenues ({formatEuro(resultats.revenuRetenu)}) ne
                dépassent pas le plafond de {formatEuro(resultats.plafondRessources)}{" "}
                en zone {ZONE_LABELS[resultats.zone]} pour {nbPersonnes}{" "}
                {nbPersonnes === 1 ? "personne" : "personnes"}.
              </p>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-center">
              <p className="text-red-800 font-bold text-lg">
                Vous n&apos;êtes pas éligible au PTZ 2026
              </p>
              <p className="text-red-600 text-sm mt-1">
                {resultats.zoneEligible ? (
                  <>
                    Vos ressources retenues ({formatEuro(resultats.revenuRetenu)}) dépassent
                    le plafond de {formatEuro(resultats.plafondRessources)} en zone{" "}
                    {ZONE_LABELS[resultats.zone]} pour {nbPersonnes}{" "}
                    {nbPersonnes === 1 ? "personne" : "personnes"}.
                  </>
                ) : (
                  <>
                    Dans l&apos;ancien, le PTZ n&apos;est accordé qu&apos;en zones B2 et C
                    (travaux représentant au moins 25 % du coût total).
                  </>
                )}
              </p>
            </div>
          )}

          {/* Montant PTZ */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
            <p className="text-sm text-blue-600 font-medium mb-1">
              Montant PTZ estimé
            </p>
            <p className="text-3xl md:text-4xl font-bold text-blue-700">
              {formatEuro(resultats.montantPTZ)}
            </p>
            {!resultats.eligible && (
              <p className="text-xs text-blue-500 mt-2">
                Montant indicatif si vous étiez éligible
              </p>
            )}
          </div>

          {/* Detail */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-sm text-gray-500 font-medium">
                Zone géographique
              </p>
              <p className="text-xl font-bold text-gray-800 mt-1">
                Zone {ZONE_LABELS[resultats.zone]}
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-sm text-gray-500 font-medium">
                Plafond de ressources
              </p>
              <p className="text-xl font-bold text-gray-800 mt-1">
                {formatEuro(resultats.plafondRessources)}
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-sm text-gray-500 font-medium">
                Quotité appliquée
              </p>
              <p className="text-xl font-bold text-gray-800 mt-1">
                {Math.round(resultats.quotite * 100)} %
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                tranche {resultats.tranche} · {resultats.dureeTotale} ans
                {resultats.differe > 0 ? ` dont ${resultats.differe} ans de différé` : ", sans différé"}
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-sm text-gray-500 font-medium">
                Plafond d&apos;opération
              </p>
              <p className="text-xl font-bold text-gray-800 mt-1">
                {formatEuro(resultats.plafondOperation)}
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-sm text-gray-500 font-medium">
                Économie d&apos;intérêts estimée
              </p>
              <p className="text-xl font-bold text-gray-800 mt-1">
                {formatEuro(resultats.economieInterets)}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                base : prêt classique à 3,32 % (taux moyen Banque de France, septembre 2026) sur {resultats.dureeTotale} ans
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-sm text-gray-500 font-medium">
                Mensualité équivalente économisée
              </p>
              <p className="text-xl font-bold text-gray-800 mt-1">
                {formatEuro(resultats.mensualiteEconomisee)}
                <span className="text-sm font-normal text-gray-500"> /mois</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

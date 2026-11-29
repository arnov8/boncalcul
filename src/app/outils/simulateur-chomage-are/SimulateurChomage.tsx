"use client";

import { useState, useMemo } from "react";
import ShareResult from "@/components/ShareResult";

function formatEuro(n: number): string {
  return n.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// Paramètres de l'assurance chômage en vigueur (Unédic, règlement du 15 novembre 2024)
const JOURS_PAR_MOIS = 30.42;
const PARTIE_FIXE = 13.18; // €/jour depuis le 1er juillet 2025 (pas de revalorisation au 1er juillet 2026)
const ALLOCATION_MINIMALE = 32.13; // €/jour
const SEUIL_DEGRESSIVITE = 92.57; // €/jour, plancher après dégressivité

function periodeReferenceMois(age: number): number {
  return age >= 55 ? 36 : 24;
}

// Durée d'indemnisation en jours : jours de la période de référence x 0,75,
// au minimum 182 jours, au maximum 548 j (moins de 55 ans), 685 j (55-56 ans) ou 822 j (57 ans et plus)
function calculerDureeIndemnisationJours(
  dureeTravailMois: number,
  age: number
): number {
  const dureeMinMois = 6;
  if (dureeTravailMois < dureeMinMois) return 0;

  let maxJours: number;
  if (age >= 57) {
    maxJours = 822;
  } else if (age >= 55) {
    maxJours = 685;
  } else {
    maxJours = 548;
  }

  const jours =
    Math.min(dureeTravailMois, periodeReferenceMois(age)) * JOURS_PAR_MOIS * 0.75;
  return Math.round(Math.min(Math.max(jours, 182), maxJours));
}

export default function SimulateurChomage() {
  const [salaireBrut, setSalaireBrut] = useState<string>("2500");
  const [dureeEmploi, setDureeEmploi] = useState<string>("24");
  const [age, setAge] = useState<string>("35");

  const salaireBrutNum =
    parseFloat(salaireBrut.replace(/\s/g, "").replace(",", ".")) || 0;
  const dureeEmploiNum = parseInt(dureeEmploi.replace(/\s/g, ""), 10) || 0;
  const ageNum = parseInt(age.replace(/\s/g, ""), 10) || 0;

  const result = useMemo(() => {
    if (salaireBrutNum <= 0 || dureeEmploiNum <= 0 || ageNum <= 0) {
      return null;
    }

    // Nombre de jours calendaires de la période de référence (24 mois, ou 36 mois à partir de 55 ans)
    const moisRetenus = Math.min(dureeEmploiNum, periodeReferenceMois(ageNum));
    const joursCalendaires = moisRetenus * JOURS_PAR_MOIS;

    // SJR = salaire brut total / nombre de jours calendaires
    const salaireBrutTotal = salaireBrutNum * moisRetenus;
    const sjr = salaireBrutTotal / joursCalendaires;

    // ARE journalière = montant le plus favorable entre 40,4 % x SJR + partie fixe,
    // 57 % x SJR et l'allocation minimale, dans la limite de 75 % du SJR
    const formule1 = sjr * 0.404 + PARTIE_FIXE;
    const formule2 = sjr * 0.57;
    let areJournaliere = Math.max(formule1, formule2, ALLOCATION_MINIMALE);

    // Plafonnement à 75 % du SJR (il l'emporte sur l'allocation minimale)
    const plafond75 = sjr * 0.75;
    areJournaliere = Math.min(areJournaliere, plafond75);

    // ARE mensuelle (x30)
    const areMensuelle = areJournaliere * 30;

    // Durée d'indemnisation
    const dureeIndemnisationJours = calculerDureeIndemnisationJours(
      dureeEmploiNum,
      ageNum
    );
    const dureeIndemnisation =
      Math.round((dureeIndemnisationJours / JOURS_PAR_MOIS) * 10) / 10;

    // Dégressivité de 30 % à partir du 183e jour pour les moins de 55 ans
    // dont l'allocation dépasse 92,57 €/jour (plancher 92,57 €/jour)
    const degressif = ageNum < 55 && areJournaliere > SEUIL_DEGRESSIVITE;
    const areJournaliereDegressive = degressif
      ? Math.max(areJournaliere * 0.7, SEUIL_DEGRESSIVITE)
      : areJournaliere;
    const areMensuelleDegressive = areJournaliereDegressive * 30;

    // Total estimé
    const totalEstime =
      areJournaliere * Math.min(dureeIndemnisationJours, 182) +
      areJournaliereDegressive * Math.max(dureeIndemnisationJours - 182, 0);

    return {
      sjr,
      areJournaliere,
      areMensuelle,
      dureeIndemnisation,
      degressif,
      areMensuelleDegressive,
      totalEstime,
      salaireBrutTotal,
      joursCalendaires,
      moisRetenus,
    };
  }, [salaireBrutNum, dureeEmploiNum, ageNum]);

  return (
    <div className="space-y-8">
      {/* --------------- Formulaire --------------- */}
      <div className="panel p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          Simulateur d&apos;allocation chômage (ARE)
        </h2>

        {/* Salaire brut mensuel moyen */}
        <div className="mb-5">
          <label
            htmlFor="salaireBrut"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Salaire brut mensuel moyen (12 derniers mois)
          </label>
          <div className="relative">
            <input
              id="salaireBrut"
              type="text"
              inputMode="decimal"
              value={salaireBrut}
              onChange={(e) => setSalaireBrut(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition pr-10"
              placeholder="Ex : 2500"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
              &euro;
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Salaire brut moyen incluant primes et 13e mois, avant retenues
            sociales.
          </p>
        </div>

        {/* Duree emploi */}
        <div className="mb-5">
          <label
            htmlFor="dureeEmploi"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Durée d&apos;emploi (en mois)
          </label>
          <div className="relative">
            <input
              id="dureeEmploi"
              type="text"
              inputMode="decimal"
              value={dureeEmploi}
              onChange={(e) => setDureeEmploi(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition pr-16"
              placeholder="Ex : 24"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
              mois
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Nombre de mois travaillés au cours des 24 derniers mois (ou 36 mois
            si vous avez 55 ans ou plus). Minimum 6 mois requis (5 mois pour une
            première ouverture de droits ou un emploi saisonnier).
          </p>
        </div>

        {/* Age */}
        <div className="mb-5">
          <label
            htmlFor="age"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Âge à la date de fin de contrat
          </label>
          <div className="relative">
            <input
              id="age"
              type="text"
              inputMode="decimal"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition pr-14"
              placeholder="Ex : 35"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
              ans
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Votre âge détermine la durée maximale d&apos;indemnisation.
          </p>
        </div>

        {/* Info SJR */}
        {result && (
          <div className="bg-blue-50 rounded-xl p-4">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">
                Salaire journalier de référence (SJR) :
              </span>{" "}
              <span className="text-lg font-bold">
                {formatEuro(result.sjr)} &euro;
              </span>
              <span className="text-blue-600 ml-2">
                ({formatEuro(result.salaireBrutTotal)} &euro; /{" "}
                {result.joursCalendaires.toLocaleString("fr-FR", {
                  maximumFractionDigits: 0,
                })}{" "}
                jours)
              </span>
            </p>
          </div>
        )}
      </div>

      {/* --------------- Resultats --------------- */}
      {result && result.dureeIndemnisation > 0 && (
        <div className="panel p-6 md:p-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Résultat de la simulation
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-1">
                ARE journalière
              </p>
              <p className="text-2xl font-bold text-blue-700">
                {formatEuro(result.areJournaliere)}&nbsp;&euro;
              </p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-1">
                ARE mensuelle (x30 jours)
              </p>
              <p className="text-2xl font-bold text-blue-700">
                {formatEuro(result.areMensuelle)}&nbsp;&euro;
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Durée d&apos;indemnisation
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {result.dureeIndemnisation.toLocaleString("fr-FR")} mois
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Total estimé
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {formatEuro(result.totalEstime)}&nbsp;&euro;
              </p>
            </div>
          </div>

          {/* Summary card */}
          <div className="bg-blue-600 text-white rounded-xl p-5">
            <p className="text-sm opacity-90 mb-1">
              Salaire brut mensuel : {formatEuro(salaireBrutNum)} &euro; &mdash;{" "}
              {dureeEmploiNum} mois travaillés &mdash; {ageNum} ans
            </p>
            <p className="text-2xl font-bold">
              ARE : {formatEuro(result.areMensuelle)} &euro; / mois pendant{" "}
              {result.dureeIndemnisation.toLocaleString("fr-FR")} mois
            </p>
            {result.degressif && (
              <p className="text-sm opacity-90 mt-2">
                Dégressivité de 30 % à partir du 7e mois :{" "}
                {formatEuro(result.areMensuelleDegressive)} &euro; / mois
              </p>
            )}
          </div>
        </div>
      )}

      {result && result.dureeIndemnisation > 0 && (
        <ShareResult
          toolName="Simulateur chômage ARE"
          result={`ARE : ${formatEuro(result.areMensuelle)} € / mois`}
          details={`Durée : ${result.dureeIndemnisation.toLocaleString("fr-FR")} mois | ARE journalière : ${formatEuro(result.areJournaliere)} € | Total estimé : ${formatEuro(result.totalEstime)} €`}
          toolSlug="simulateur-chomage-are"
        />
      )}

      {/* --------------- Message si duree insuffisante --------------- */}
      {result && result.dureeIndemnisation === 0 && (
        <div className="panel p-6 md:p-8">
          <div className="bg-red-50 rounded-xl p-5 text-center">
            <p className="text-red-700 font-semibold">
              La durée d&apos;emploi minimale requise est de 6 mois pour ouvrir
              des droits à l&apos;ARE (5 mois pour une première ouverture de
              droits ou un emploi saisonnier).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

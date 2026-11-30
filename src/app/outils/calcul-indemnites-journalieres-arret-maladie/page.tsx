import type { Metadata } from "next";
import Link from "next/link";
import CalculIndemnitesJournalieres from "./CalculIndemnitesJournalieres";
import { IJ, finMoisPrecedent } from "./calcul";
import { smicEnVigueur } from "@/lib/smic";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

// La page cite le plafond calculé sur le Smic (src/lib/smic.ts) : régénération quotidienne
export const revalidate = 86400;

const SLUG = "calcul-indemnites-journalieres-arret-maladie";
const URL = `https://www.boncalcul.fr/outils/${SLUG}`;

export const metadata: Metadata = {
  title: "Calcul des indemnités journalières maladie 2026 — Arrêt de travail",
  description:
    "Calculez vos indemnités journalières d'arrêt maladie : salaire journalier de base, plafond, 3 jours de carence, montant net et complément de l'employeur (90 % puis 2/3). Gratuit, sans inscription.",
  keywords: [
    "calcul indemnités journalières",
    "indemnités journalières arrêt maladie",
    "IJ maladie montant",
    "calcul arrêt maladie salaire",
    "jours de carence arrêt maladie",
    "complément employeur arrêt maladie",
    "indemnité journalière maximum 2026",
    "salaire journalier de base 91,25",
  ],
  openGraph: {
    title: "Calcul des indemnités journalières maladie 2026 | BonCalcul.fr",
    description:
      "IJ de la Sécurité sociale, carence, net après CSG-CRDS et complément de l'employeur, calculés selon les règles officielles.",
    url: URL,
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=${SLUG}`,
        width: 1200,
        height: 630,
        alt: "Calcul des indemnités journalières maladie — BonCalcul.fr",
      },
    ],
  },
  alternates: { canonical: URL },
};

const eur = (n: number) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

function plafondDuMoment() {
  const jour = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
  const smic = smicEnVigueur(new Date(`${finMoisPrecedent(jour)}T12:00:00Z`));
  const plafond = IJ.plafondSmic * smic.mensuel;
  const ijMax = Math.round(((plafond * 3) / IJ.diviseur) * IJ.taux * 100) / 100;
  return { smic, plafond, ijMax };
}

const lien = "font-medium text-blue-600 hover:underline";

export default function PageCalculIndemnitesJournalieres() {
  const { smic, plafond, ijMax } = plafondDuMoment();

  const faqQuestions = [
    {
      question: "Comment sont calculées les indemnités journalières maladie ?",
      answer:
        "L'Assurance maladie additionne vos 3 derniers salaires bruts avant l'arrêt et divise le total par 91,25 : c'est le salaire journalier de base. L'indemnité journalière (IJ) en vaut la moitié et elle est due pour chaque jour calendaire, week-end compris. Avec 2 000 € brut par mois : 6 000 ÷ 91,25 = 65,75 € de salaire journalier, soit une IJ d'environ 32,88 € brut.",
    },
    {
      question: "Quel est le montant maximum de l'indemnité journalière ?",
      answer: `Le salaire pris en compte est plafonné à 1,4 fois le Smic en vigueur le dernier jour du mois qui précède l'arrêt. Pour un arrêt qui commence ce mois-ci, le plafond est de ${eur(plafond)} par mois (Smic de ${eur(smic.mensuel)}), soit une IJ maximale de ${eur(ijMax)} brut par jour ; service-public.fr indique un maximum de 42,97 € en 2026. Pour les arrêts ayant débuté avant le 1er avril 2025, l'ancien plafond de 1,8 Smic reste applicable.`,
    },
    {
      question: "Combien de jours de carence pour un arrêt maladie ?",
      answer:
        "3 jours pour chaque arrêt : les IJ sont versées à partir du 4e jour (arrêt le 1er juillet, versement à partir du 4 juillet). Il n'y a pas de carence en cas de reprise du travail de moins de 48 heures entre deux arrêts, ni pour des arrêts successifs dus à une même affection de longue durée (ALD). Le complément de l'employeur a, lui, sa propre carence de 7 jours.",
    },
    {
      question: "L'employeur doit-il compléter les indemnités journalières ?",
      answer:
        "Oui, si vous avez au moins 1 an d'ancienneté, que vous avez transmis l'arrêt sous 48 heures, que vous êtes soigné en France ou dans l'Espace économique européen et que vous n'êtes ni travailleur à domicile, ni salarié saisonnier, intermittent ou temporaire. À partir du 8e jour, il complète les IJ pour atteindre 90 % de votre rémunération brute pendant 30 jours, puis 2/3 pendant 30 jours. Ces durées augmentent de 10 jours par tranche de 5 ans d'ancienneté, jusqu'à 90 jours à chaque taux à partir de 31 ans. Une convention collective peut être plus favorable, par exemple avec un maintien intégral du salaire.",
    },
    {
      question: "Quels prélèvements sur les indemnités journalières ?",
      answer:
        "Les IJ brutes supportent la CSG au taux de 6,2 % et la CRDS au taux de 0,5 %, soit 6,7 % au total, calculées sur 100 % de leur montant. Une IJ de 32,88 € brut donne ainsi environ 30,68 € net.",
    },
    {
      question: "Quelle est la durée maximale d'un arrêt et de son indemnisation ?",
      answer:
        "Depuis le 1er septembre 2026, un arrêt initial indemnisé ne peut pas être prescrit pour plus de 31 jours, et chaque prolongation pour plus de 62 jours, sauf justification médicale sur la prescription. Ce sont des limites par prescription, pas pour la durée totale de l'arrêt. Côté indemnisation, la Sécurité sociale verse au maximum 12 mois d'IJ sur une période de 3 ans dans le cas général, et pendant 3 ans en cas d'ALD. Depuis le 15 octobre 2026, la durée dérogatoire pour les arrêts de plus de 6 mois liés à une affection grave qui n'est ni une ALD ni d'origine professionnelle passe de 3 ans à 1 an.",
    },
    {
      question: "Quelles conditions pour toucher des indemnités journalières ?",
      answer:
        "Pour un arrêt de 6 mois au plus, vous devez avoir travaillé au moins 150 heures au cours des 3 mois civils (ou des 90 jours) précédant l'arrêt, ou avoir cotisé sur au moins 1 015 fois le Smic horaire au cours des 6 mois civils précédents. Au-delà de 6 mois, il faut 12 mois d'affiliation et 600 heures de travail sur les 12 mois précédents, ou des cotisations sur 2 030 fois le Smic horaire. L'arrêt doit parvenir à la CPAM sous 48 heures.",
    },
  ];

  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul des indemnités journalières maladie",
          description:
            "Indemnités journalières d'arrêt maladie : salaire journalier de base, plafond, carence, montant net et complément de l'employeur.",
          url: URL,
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug={SLUG}
        title={<>Calcul des indemnités journalières d&apos;arrêt maladie</>}
        lead={
          <>
            Indemnités de la Sécurité sociale, jours de carence, montant net et complément légal de l&apos;employeur :
            estimez ce que vous percevrez pendant votre arrêt.
          </>
        }
      />

      <section className="max-w-3xl mx-auto px-4 py-10">
        <CalculIndemnitesJournalieres />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug={SLUG} />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur les indemnités journalières</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">Arrêt maladie : ce que vous touchez, jour par jour</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">La mécanique en trois étapes</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              D&apos;abord le salaire journalier de base : vos 3 derniers salaires bruts (primes et heures supplémentaires
              comprises), divisés par 91,25. Ensuite le plafond : chaque salaire mensuel est retenu dans la limite de 1,4
              Smic, soit {eur(plafond)} pour un arrêt qui commence ce mois-ci. Enfin le taux : l&apos;IJ vaut 50 % du
              salaire journalier, versée tous les 14 jours, pour chaque jour calendaire après les 3 jours de carence. Les
              salaires élevés sont donc vite plafonnés : au-delà de {eur(plafond)} brut, l&apos;IJ ne dépasse pas{" "}
              {eur(ijMax)}.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Exemple : 15 jours d&apos;arrêt à 2 000 € brut</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Salaire journalier de 65,75 €, IJ de 32,88 €. Après 3 jours de carence, 12 jours sont indemnisés :
              394,56 € brut, soit 368,12 € net de CSG et CRDS. Avec 3 ans d&apos;ancienneté, l&apos;employeur verse du 8e
              au 15e jour 90 % de 65,75 €, moins l&apos;IJ, soit 26,30 € par jour : 210,40 € brut. Total perçu :
              604,96 € brut, contre environ 986 € de salaire sur la même période. Les 3 premiers jours ne sont pas
              indemnisés et l&apos;employeur ne complète qu&apos;à partir du 8e jour, sauf convention ou accord plus
              favorable.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Ce qui change en 2026</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Depuis le 1er septembre 2026, un arrêt initial indemnisé est limité à 31 jours par prescription et chaque
              prolongation à 62 jours, sauf justification du médecin (ces plafonds ne s&apos;appliquent pas à Mayotte).
              Depuis le 15 octobre 2026, l&apos;indemnisation dérogatoire des longs arrêts hors ALD et hors maladie
              professionnelle passe de 3 ans à 1 an, pour les arrêts prescrits depuis cette date ou atteignant 6 mois
              après elle. Rappel : depuis le 1er septembre 2025, un arrêt établi sur papier doit utiliser le formulaire
              sécurisé ; photocopies, scans et anciens modèles sont refusés.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les délais à respecter</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Prévenez votre employeur sans délai et adressez-lui le volet 3 de l&apos;arrêt ; envoyez les volets 1 et 2 à
              la CPAM dans les 48 heures (le médecin les télétransmet souvent). Un envoi tardif est signalé une première
              fois ; en cas de nouveau retard dans les 2 ans, les IJ peuvent être réduites de 50 %. Un arrêt prescrit en
              téléconsultation par un autre médecin que le médecin traitant n&apos;est en principe indemnisé que sur 3
              jours.
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">Pour aller plus loin</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour estimer votre salaire net habituel, utilisez le{" "}
              <Link href="/outils/calcul-salaire-brut-net" className={lien}>
                convertisseur brut-net
              </Link>
              . Un arrêt maladie continue d&apos;ouvrir des congés payés, à raison de 2 jours ouvrables par mois : le{" "}
              <Link href="/outils/calcul-indemnite-conges-payes" className={lien}>
                calcul des congés payés
              </Link>{" "}
              en tient compte. Le montant du Smic qui sert au plafond est détaillé sur le{" "}
              <Link href="/outils/simulateur-smic" className={lien}>
                simulateur SMIC
              </Link>
              . Et pour les démarches pas à pas, le guide{" "}
              <a
                href="https://www.bonnedemarche.fr/demarches/arret-maladie"
                className={lien}
                target="_blank"
                rel="noopener"
              >
                arrêt maladie
              </a>{" "}
              de BonneDémarche.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <AdBanner slot="tool-bottom" format="horizontal" />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import CalculIndemnites from "./CalculIndemnites";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import InfographieIndemnites from "@/components/infographics/InfographieIndemnites";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul indemnité licenciement 2026 — Simulateur gratuit",
  description:
    "Calculez votre indemnité de licenciement ou de rupture conventionnelle en quelques clics. Indemnité légale 2026, ancienneté, salaire de référence. Gratuit et sans inscription.",
  keywords: [
    "calcul indemnité licenciement",
    "indemnité de licenciement",
    "indemnité légale de licenciement",
    "rupture conventionnelle indemnité",
    "simulateur licenciement",
    "calcul indemnité rupture conventionnelle",
    "indemnité licenciement ancienneté",
    "indemnité licenciement 2026",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-indemnites-licenciement",
  },
  openGraph: {
    title: "Calcul indemnité licenciement 2026 — Simulateur gratuit | BonCalcul.fr",
    description:
      "Calculez votre indemnité légale de licenciement ou de rupture conventionnelle. Simulateur 2026 gratuit.",
    url: "https://www.boncalcul.fr/outils/calcul-indemnites-licenciement",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-indemnites-licenciement`,
        width: 1200,
        height: 630,
        alt: "Calcul Indemnités Licenciement — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question:
      "Quelle est la différence entre l'indemnité légale et l'indemnité conventionnelle de licenciement ?",
    answer:
      "L'indemnité légale de licenciement est le minimum prévu par le Code du travail. L'indemnité conventionnelle est celle prévue par votre convention collective. L'employeur doit vous verser la plus favorable des deux. Certaines conventions collectives (métallurgie, banque, syntec...) prévoient des indemnités nettement supérieures au minimum légal, notamment pour les cadres avec une forte ancienneté.",
  },
  {
    question:
      "Comment est calculé le salaire de référence pour l'indemnité de licenciement ?",
    answer:
      "Le salaire de référence est le montant le plus avantageux entre deux calculs : la moyenne des 12 derniers mois de salaire brut, ou le tiers des 3 derniers mois de salaire brut (en incluant les primes et gratifications au prorata). L'employeur doit retenir la formule la plus favorable au salarié. Les primes annuelles (13e mois, prime de vacances) sont incluses au prorata temporis.",
  },
  {
    question:
      "À partir de quelle ancienneté a-t-on droit à une indemnité de licenciement ?",
    answer:
      "Depuis les ordonnances Macron de septembre 2017, le droit à l'indemnité légale de licenciement est ouvert dès 8 mois d'ancienneté ininterrompue chez le même employeur (contre 1 an auparavant). Cette condition s'apprécie à la date d'envoi de la lettre de licenciement. En cas de rupture conventionnelle, la même condition de 8 mois d'ancienneté s'applique.",
  },
  {
    question:
      "L'indemnité de licenciement est-elle imposable ?",
    answer:
      "L'indemnité légale ou conventionnelle de licenciement est totalement exonérée d'impôt sur le revenu dans la limite du montant prévu par la loi ou la convention collective. Au-delà, la fraction excédentaire est exonérée dans la limite la plus avantageuse entre : 2 fois la rémunération annuelle brute de l'année précédente, ou 50% du montant total de l'indemnité, le tout plafonné à 6 fois le plafond annuel de la Sécurité sociale (soit 288 360 euros pour les indemnités versées en 2026).",
  },
  {
    question:
      "L'indemnité de rupture conventionnelle est-elle calculée de la même façon ?",
    answer:
      "Oui. L'indemnité de rupture conventionnelle ne peut pas être inférieure à l'indemnité légale de licenciement. Le calcul est donc identique : 1/4 de mois de salaire par année d'ancienneté pour les 10 premières années, puis 1/3 de mois par année au-delà. En pratique, dans le cadre d'une rupture conventionnelle, il est courant de négocier une indemnité supérieure au minimum légal, souvent appelée indemnité supra-légale.",
  },
];

export default function PageIndemnitesLicenciement() {
  const appJsonLd = webApplicationJsonLd({
    name: "Calculateur indemnité de licenciement 2026",
    description:
      "Outil gratuit pour calculer votre indemnité légale de licenciement ou de rupture conventionnelle. Estimation basée sur votre salaire et votre ancienneté.",
    url: "https://www.boncalcul.fr/outils/calcul-indemnites-licenciement",
  });

  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-indemnites-licenciement"
        title={<>Calcul{" "}
            <span className="text-blue-600">indemnité de licenciement</span>{" "}
            2026</>}
        lead={<>Estimez votre indemnité légale de licenciement ou de rupture
            conventionnelle en quelques secondes. Saisissez votre salaire et
            votre ancienneté pour obtenir un calcul détaillé.</>}
      />

      {/* Tool */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <CalculIndemnites />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-indemnites-licenciement" />

        <InfographieIndemnites />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur l&apos;indemnité de licenciement</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur l&apos;indemnité de licenciement
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comprendre l&apos;indemnité de licenciement</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;<strong>indemnité de licenciement</strong> est versée par l&apos;employeur au salarié en CDI dont le contrat est rompu. Elle compense la perte d&apos;emploi et reconnait l&apos;ancienneté. Pour y avoir droit, il faut <strong>être en CDI</strong> et justifier d&apos;au moins <strong>8 mois d&apos;ancienneté</strong> ininterrompue (depuis les ordonnances Macron 2017). <strong>Attention</strong> : le licenciement pour faute grave ou lourde supprime ce droit. Les licenciements pour motif personnel ou économique ouvrent droit à l&apos;indemnité.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Calcul de l&apos;indemnité légale</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La formule (article R.1234-2 du Code du travail) repose sur le <strong>salaire de référence</strong> et l&apos;<strong>ancienneté</strong> : <strong>1/4 de mois de salaire</strong> par année pour les 10 premières années, puis <strong>1/3 de mois</strong> par année au-delà. Le salaire de référence est le plus avantageux entre la moyenne des 12 derniers mois et le tiers des 3 derniers mois (primes incluses au prorata). Exemple : 15 ans d&apos;ancienneté, 3 000 euros brut = 7 500 + 5 000 = <strong>12 500 euros</strong>.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Indemnité légale vs conventionnelle</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La plupart des <strong>conventions collectives</strong> prévoient des indemnités plus favorables que le minimum légal, notamment dans la métallurgie, la banque, le commerce de gros et les télécoms. L&apos;employeur doit verser l&apos;indemnité la plus avantageuse pour le salarié. Notre calculateur estime l&apos;indemnité légale ; pensez à vérifier votre convention collective pour connaître vos droits exacts.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Régime fiscal et social</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;indemnité bénéficie d&apos;un régime avantageux. <strong>Exonération d&apos;impôt sur le revenu</strong> : la fraction légale ou conventionnelle est totalement exonérée. Au-delà, l&apos;exonération est plafonnée au plus avantageux entre 2 fois la rémunération annuelle brute ou 50% de l&apos;indemnité, dans la limite de 6 PASS (288 360 euros en 2026). <strong>Exonération de cotisations sociales</strong> dans les mêmes limites, mais plafonnée à 2 PASS (96 120 euros en 2026) ; la CSG-CRDS s&apos;applique sur la part qui dépasse l&apos;indemnité légale ou conventionnelle.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">La rupture conventionnelle</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>rupture conventionnelle</strong> permet de mettre fin au CDI d&apos;un commun accord. L&apos;indemnité spécifique ne peut être inférieure à l&apos;<strong>indemnité légale de licenciement</strong> (même formule de calcul). En pratique, elle est souvent négociée à la hausse (indemnité supra-légale). Le salarié bénéficie également du droit aux <strong>allocations chômage</strong>, un avantage majeur de ce mode de rupture.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Cas particuliers à connaître</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Temps partiel :</strong> l&apos;indemnité est calculée proportionnellement aux périodes à temps plein et à temps partiel. <strong>Ancienneté incomplète :</strong> les années incomplètes sont prises en compte au prorata (ex. 7 ans et 6 mois = 7,5 années). <strong>Inaptitude professionnelle :</strong> en cas de licenciement pour inaptitude consécutive à un accident du travail ou une maladie professionnelle, l&apos;indemnité est <strong>doublée</strong>.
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

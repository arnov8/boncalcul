import type { Metadata } from "next";
import CalculHeuresSup from "./CalculHeuresSup";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import InfographieHeures from "@/components/infographics/InfographieHeures";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul heures supplémentaires 2026 — Simulateur majoration",
  description:
    "Calculez le montant de vos heures supplémentaires : majoration 25% et 50%, estimation nette, exonération fiscale. Taux 2026 à jour. Gratuit et sans inscription.",
  keywords: [
    "heures supplémentaires",
    "calcul heures sup",
    "majoration heures supplémentaires",
    "heures sup 25%",
    "heures sup 50%",
    "simulateur heures supplémentaires",
    "exonération heures sup",
    "heures supplémentaires 2026",
    "taux horaire majore",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-heures-supplementaires",
  },
  openGraph: {
    title: "Calcul heures supplémentaires 2026 — Simulateur majoration | BonCalcul.fr",
    description:
      "Calculez vos heures sup avec majoration 25% et 50%. Estimation nette et exonération fiscale.",
    url: "https://www.boncalcul.fr/outils/calcul-heures-supplementaires",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-heures-supplementaires`,
        width: 1200,
        height: 630,
        alt: "Calcul Heures Supplémentaires — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment sont majorées les heures supplémentaires en France ?",
    answer:
      "Les heures supplémentaires sont majorées de 25% pour les 8 premières heures (de la 36e à la 43e heure hebdomadaire) et de 50% au-delà (à partir de la 44e heure). Ces taux sont les taux légaux, mais une convention collective peut prévoir des taux différents (minimum 10%). La base de calcul est le taux horaire brut normal du salarié.",
  },
  {
    question: "Les heures supplémentaires sont-elles exonérées d'impôts ?",
    answer:
      "Oui, depuis 2019, les heures supplémentaires bénéficient d'une exonération d'impôt sur le revenu dans la limite de 7 500 euros nets par an. Au-delà de ce plafond, les heures supplémentaires sont imposables normalement. Cette mesure permet aux salariés de gagner plus sans augmentation proportionnelle de l'impôt.",
  },
  {
    question: "Quelle est la différence entre heures supplémentaires et complémentaires ?",
    answer:
      "Les heures supplémentaires s'appliquent aux salariés à temps plein qui dépassent la durée légale de 35 heures par semaine. Les heures complémentaires concernent les salariés à temps partiel qui dépassent la durée prévue à leur contrat mais restent en dessous de 35 heures. Les taux de majoration sont différents : 10% pour les heures complémentaires dans la limite de 1/10e de la durée contractuelle, 25% au-delà.",
  },
  {
    question: "Un employeur peut-il obliger un salarié a faire des heures supplémentaires ?",
    answer:
      "Oui, l'employeur peut imposer des heures supplémentaires dans la limite du contingent annuel (220 heures par an par défaut, sauf convention collective différente). Le salarié ne peut pas refuser sauf motif légitime (problème de santé, non-respect du repos obligatoire). Au-delà du contingent, l'accord du salarié est requis et une contrepartie obligatoire en repos s'ajoute à la majoration salariale.",
  },
  {
    question: "Comment sont calculées les cotisations sur les heures supplémentaires ?",
    answer:
      "Les heures supplémentaires bénéficient d'une réduction de cotisations salariales d'assurance vieillesse dans la limite de 11,31 %, ce qui porte le taux effectif de charges à environ 11% au lieu de 22%. Côté employeur, une déduction forfaitaire de cotisations patronales s'applique également : 1,50 euro par heure supplémentaire dans les entreprises de moins de 20 salariés, 0,50 euro à partir de 20 salariés.",
  },
];

export default function PageHeuresSupplementaires() {
  const appJsonLd = webApplicationJsonLd({
    name: "Simulateur heures supplémentaires 2026",
    description:
      "Outil gratuit pour calculer le montant de vos heures supplémentaires avec majoration 25% et 50%, estimation nette et exonération fiscale.",
    url: "https://www.boncalcul.fr/outils/calcul-heures-supplementaires",
  });

  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-heures-supplementaires"
        title={<>Calcul <span className="text-blue-600">heures suppl&eacute;mentaires</span> 2026</>}
        lead={<>Estimez le gain de vos heures suppl&eacute;mentaires : majoration 25% et 50%,
            montant brut et net, exon&eacute;ration fiscale jusqu&apos;&agrave; 7&nbsp;500&nbsp;&euro; par an.</>}
      />

      {/* Tool */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <CalculHeuresSup />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-heures-supplementaires" />

        <InfographieHeures />
      </section>

      <Faq items={faqQuestions} title={<>Questions fr&eacute;quentes sur les heures suppl&eacute;mentaires</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Comprendre les heures suppl&eacute;mentaires en France
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les taux de majoration l&eacute;gaux</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le Code du travail pr&eacute;voit une <strong>majoration de 25%</strong> pour les 8 premi&egrave;res heures suppl&eacute;mentaires (de la 36e &agrave; la 43e heure) et de <strong>50% au-del&agrave;</strong> (44e heure et plus). Une convention ou un accord de branche peut fixer des taux diff&eacute;rents, avec un <strong>minimum l&eacute;gal de 10%</strong>. V&eacute;rifiez votre convention collective pour conna&icirc;tre les taux applicables.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">L&apos;exon&eacute;ration fiscale</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Depuis janvier 2019, les heures suppl&eacute;mentaires sont <strong>exon&eacute;r&eacute;es d&apos;imp&ocirc;t sur le revenu</strong> dans la limite de <strong>7&nbsp;500&nbsp;&euro; nets par an</strong>. Ce plafond a &eacute;t&eacute; temporairement relev&eacute; &agrave; 7&nbsp;500&nbsp;&euro; puis p&eacute;rennis&eacute;. Les heures suppl&eacute;mentaires b&eacute;n&eacute;ficient &eacute;galement d&apos;une <strong>r&eacute;duction de cotisations salariales</strong> d&apos;environ 11%, ce qui augmente le gain net r&eacute;el.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le contingent annuel</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>contingent annuel d&apos;heures suppl&eacute;mentaires</strong> est fix&eacute; &agrave; <strong>220 heures par salari&eacute;</strong> (sauf accord collectif diff&eacute;rent). Au-del&agrave;, l&apos;employeur doit obtenir l&apos;accord du salari&eacute; et accorder une <strong>contrepartie obligatoire en repos</strong> : 50% des heures effectu&eacute;es pour les entreprises de 20 salari&eacute;s ou moins, 100% pour les plus grandes. Les heures au-del&agrave; du contingent restent major&eacute;es normalement.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Droits et obligations</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;employeur doit <strong>d&eacute;compter pr&eacute;cis&eacute;ment les heures</strong> de travail et faire figurer les heures suppl&eacute;mentaires sur le <strong>bulletin de paie</strong>. Le salari&eacute; ne peut pas refuser les heures suppl&eacute;mentaires dans la limite du contingent, sauf en cas de <strong>d&eacute;passement des dur&eacute;es maximales</strong> (48h/semaine, 44h en moyenne sur 12 semaines, 10h/jour). En cas de litige, c&apos;est &agrave; l&apos;employeur de prouver les heures effectu&eacute;es.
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

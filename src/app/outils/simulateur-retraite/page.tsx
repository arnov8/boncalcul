import type { Metadata } from "next";
import SimulateurRetraite from "./SimulateurRetraite";
import {
  JsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Simulateur retraite 2026 — Estimez votre pension gratuit",
  description:
    "Estimez le montant de votre future pension de retraite. Simulateur gratuit avec prise en compte du salaire, de la durée de cotisation et de l'âge de départ.",
  keywords: [
    "simulateur retraite",
    "pension retraite",
    "calcul retraite",
    "âge départ retraite",
    "trimestres retraite",
    "retraite 2026",
    "pension de base",
    "AGIRC-ARRCO",
    "taux plein retraite",
    "décote retraite",
  ],
  openGraph: {
    title: "Simulateur retraite 2026 — Estimez votre pension | BonCalcul.fr",
    description:
      "Estimez gratuitement votre future pension de retraite selon votre salaire et votre carrière.",
    url: "https://www.boncalcul.fr/outils/simulateur-retraite",
    type: "website",
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/simulateur-retraite",
  },
};

const faqQuestions = [
  {
    question: "Quel est l'âge légal de départ à la retraite en France ?",
    answer:
      "Depuis la réforme des retraites de 2023, l'âge légal de départ à la retraite est progressivement relevé à 64 ans pour les personnes nées à partir de septembre 1961. Pour les personnes nées à partir de 1968, l'âge légal est fixé à 64 ans. Avant la réforme, l'âge légal était de 62 ans. Il est possible de partir plus tôt dans certains cas (carrière longue, handicap, pénibilité).",
  },
  {
    question: "Combien de trimestres faut-il pour une retraite à taux plein ?",
    answer:
      "Le nombre de trimestres requis pour le taux plein dépend de votre année de naissance. Pour les personnes nées à partir de 1965, il faut 172 trimestres, soit 43 années de cotisation. Ce nombre est progressivement relevé par la réforme 2023 : 169 trimestres pour les nés en 1961, 170 pour 1962, 171 pour 1963-1964, et 172 pour 1965 et après.",
  },
  {
    question: "Comment est calculée la pension de retraite de base ?",
    answer:
      "La pension de base du régime général est calculée selon la formule : Salaire Annuel Moyen (SAM) x Taux de liquidation x (Trimestres cotisés / Trimestres requis). Le SAM correspond à la moyenne des 25 meilleures années de salaire revalorisées. Le taux plein est de 50 %. Si vous n'avez pas tous vos trimestres, une décote de 1,25 % par trimestre manquant s'applique (dans la limite de 20 trimestres).",
  },
  {
    question: "Quel est le montant minimum de la pension de retraite ?",
    answer:
      "Le minimum contributif (retraite de base) est d'environ 747 euros par mois en 2026 pour une carrière complète au SMIC. Le minimum vieillesse (ASPA), verse sous conditions de ressources aux personnes de 65 ans et plus, est d'environ 1 012 euros par mois pour une personne seule. Ces montants sont revalorises chaque année.",
  },
  {
    question: "Peut-on cumuler emploi et retraite ?",
    answer:
      "Oui, le cumul emploi-retraite est possible. Depuis la réforme 2023, le cumul emploi-retraite intégral permet d'acquérir de nouveaux droits à la retraite. Pour en bénéficier, il faut avoir liquide toutes ses pensions et remplir les conditions du taux plein. Le cumul partiel est également possible mais avec un plafonnement des revenus. Les revenus cumules sont soumis à l'impôt sur le revenu.",
  },
];

export default function PageSimulateurRetraite() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur retraite 2026",
          description:
            "Estimez le montant de votre future pension de retraite gratuitement. Salaire, trimestres, âge de départ, taux plein ou décote.",
          url: "https://www.boncalcul.fr/outils/simulateur-retraite",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="simulateur-retraite"
        title={<>Simulateur de retraite 2026</>}
        lead={<>Estimez instantanément le montant de votre future pension de
            retraite à partir de votre salaire, de vos trimestres cotisés et de
            votre statut professionnel. Gratuit, sans inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <SimulateurRetraite />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="simulateur-retraite" />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la retraite</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Comprendre la retraite en France
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que la retraite de base ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>retraite de base</strong> est la pension versée par le régime général de la Sécurité sociale (CNAV) aux anciens salariés du secteur privé. Elle est financée par les cotisations sociales prélevées sur les salaires. Son montant dépend de trois paramètres : le <strong>salaire annuel moyen</strong> des 25 meilleures années, le <strong>taux de liquidation</strong> (50 % au maximum) et la <strong>durée d&apos;assurance</strong> rapportée au nombre de trimestres requis pour votre génération.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment sont calculés les trimestres ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Un <strong>trimestre</strong> est validé lorsque vous avez cotise sur un revenu équivalent a <strong>150 fois le SMIC horaire</strong> au cours d&apos;une année civile. Vous pouvez valider au maximum <strong>4 trimestres par an</strong>. Les périodes de chômage indemnise, de maladie, de maternité ou de service militaire peuvent également donner droit à des trimestres assimilés. Le rachat de trimestres est possible pour les périodes d&apos;études supérieures ou les années incomplètes.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le taux plein et la décote</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>taux plein de 50 %</strong> est accordé si vous réunissez le nombre de trimestres requis ou si vous atteignez 67 ans. En cas de trimestres manquants, une <strong>décote de 1,25 %</strong> par trimestre manquant s&apos;applique, dans la limite de <strong>20 trimestres</strong> (soit une décote maximale de 25 %). Le taux minimum est donc de 37,5 %. Inversement, si vous avez plus de trimestres que nécessaire, une <strong>surcote de 1,25 %</strong> par trimestre supplémentaire majore votre pension.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">La retraite complémentaire AGIRC-ARRCO</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              En plus de la retraite de base, les salariés du privé cotisent obligatoirement à l&apos;<strong>AGIRC-ARRCO</strong>. Cette retraite complémentaire fonctionne par <strong>points</strong> : chaque année, vos cotisations sont converties en points selon une valeur d&apos;achat. À la retraite, le nombre total de points est multiplié par la <strong>valeur de service du point</strong> (1,4159 euros en 2026). La complémentaire représente en moyenne <strong>25 à 30 %</strong> de la pension totale pour un cadre.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">L&apos;âge légal après la réforme 2023</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>réforme des retraites de 2023</strong> relève progressivement l&apos;âge légal de départ de 62 a <strong>64 ans</strong> et allonge la durée de cotisation a <strong>43 ans</strong> (172 trimestres). Le relèvement est progressif : 3 mois supplémentaires par génération à partir des nés en septembre 1961. Les dispositifs de départ anticipe sont maintenus pour les <strong>carrières longues</strong> (début avant 16, 18 ou 20 ans), les travailleurs handicapés et les métiers pénibles (compte professionnel de prévention C2P).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les stratégies pour optimiser sa pension</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Plusieurs leviers permettent d&apos;<strong>optimiser sa retraite</strong> : valider ses trimestres chaque année, <strong>racheter des trimestres</strong> d&apos;études (déductibles fiscalement), repousser son départ pour bénéficier de la <strong>surcote</strong>, épargner via un <strong>PER (Plan d&apos;Épargne Retraite)</strong> pour compléter ses revenus, et vérifier régulièrement son <strong>relevé de carrière</strong> sur info-retraite.fr pour corriger les erreurs. Le cumul emploi-retraite et la retraite progressive sont aussi des options à envisager.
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

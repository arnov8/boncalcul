import type { Metadata } from "next";
import CalculOvulation from "./CalculOvulation";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieOvulation from "@/components/infographics/InfographieOvulation";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul ovulation — Calculez votre période fertile",
  description:
    "Calculez votre date d'ovulation et votre période fertile gratuitement. Identifiez les jours les plus propices à la conception grâce à notre calculateur d'ovulation en ligne.",
  keywords: [
    "calcul ovulation",
    "calculateur ovulation",
    "période fertile",
    "date ovulation",
    "fenêtre de fertilité",
    "cycle menstruel",
    "jours fertiles",
    "conception",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-ovulation",
  },
  openGraph: {
    title: "Calcul ovulation — Calculez votre période fertile | BonCalcul.fr",
    description:
      "Calculez votre date d'ovulation et identifiez votre fenêtre de fertilité. Gratuit, sans inscription.",
    url: "https://www.boncalcul.fr/outils/calcul-ovulation",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-ovulation`,
        width: 1200,
        height: 630,
        alt: "Calcul Ovulation — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment calculer sa date d'ovulation ?",
    answer:
      "L'ovulation survient généralement 14 jours avant le début des prochaines règles. Pour un cycle de 28 jours, l'ovulation a lieu autour du jour 14. Pour un cycle de 30 jours, elle survient vers le jour 16. Notre calculateur utilise cette méthode en soustrayant 14 jours (durée de la phase lutéale) à la durée totale de votre cycle.",
  },
  {
    question: "Combien de jours dure la période fertile ?",
    answer:
      "La période fertile s'étend sur environ 6 jours : les 5 jours précédant l'ovulation et le jour de l'ovulation lui-même. Les spermatozoïdes peuvent survivre jusqu'à 5 jours dans les voies génitales féminines, tandis que l'ovule n'est viable que 12 à 24 heures après sa libération. Les rapports les plus fécondants ont lieu dans les 2 jours précédant l'ovulation.",
  },
  {
    question: "Le calcul d'ovulation est-il fiable pour éviter une grossesse ?",
    answer:
      "Non, le calcul d'ovulation base sur le calendrier n'est pas une méthode de contraception fiable. La durée du cycle peut varier d'un mois à l'autre, même chez les femmes ayant des cycles réguliers. De nombreux facteurs (stress, maladie, voyages, changement d'habitudes) peuvent décaler l'ovulation. Pour une contraception efficace, consultez un professionnel de santé.",
  },
  {
    question: "Quels sont les signes physiques de l'ovulation ?",
    answer:
      "Plusieurs signes peuvent indiquer l'ovulation : une augmentation de la glaire cervicale (qui devient transparente et filante, semblable à du blanc d'oeuf), une légère douleur au bas-ventre du cote de l'ovaire qui ovule, une hausse de la température basale de 0,2 à 0,5 °C après l'ovulation, et parfois une sensibilité des seins ou une augmentation de la libido.",
  },
  {
    question: "Quand consulter un médecin en cas de difficulté à concevoir ?",
    answer:
      "Il est recommandé de consulter un médecin après 12 mois de rapports réguliers non protégés sans grossesse (6 mois si vous avez plus de 35 ans). Consultez plus tôt si vous présentez des cycles très irréguliers (moins de 21 jours ou plus de 35 jours), une absence de règles, des douleurs pelviennes importantes ou des antécédents de problèmes gynécologiques.",
  },
];

export default function PageCalculOvulation() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul ovulation — Calculez votre période fertile",
          description:
            "Calculez votre date d'ovulation et votre période fertile gratuitement. Identifiez les jours les plus propices à la conception.",
          url: "https://www.boncalcul.fr/outils/calcul-ovulation",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-ovulation"
        title={<>Calcul d&apos;ovulation{" "}
            <span className="text-blue-600">gratuit</span></>}
        lead={<>Estimez votre date d&apos;ovulation et votre période fertile pour
            mieux comprendre votre cycle menstruel.</>}
      />

      {/* Calculator */}
      <section className="max-w-3xl mx-auto px-4 -mt-4 relative z-10">
        <CalculOvulation />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-ovulation" />

        <InfographieOvulation />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur l&apos;ovulation</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur l&apos;ovulation et la fertilité
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que l&apos;ovulation ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;<strong>ovulation</strong> est la libération d&apos;un ovule mature par l&apos;ovaire dans la trompe de Fallope, une fois par <strong>cycle menstruel</strong>. L&apos;ovule reste viable 12 à 24 heures. Ce processus est déclenche par un pic de l&apos;hormone luteinisante (<strong>LH</strong>), produit par l&apos;hypophyse 24 à 36 heures avant la libération de l&apos;ovule. C&apos;est ce mécanisme que détectent les tests d&apos;ovulation en pharmacie.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comprendre le cycle menstruel</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le cycle comporte deux phases principales. La <strong>phase folliculaire</strong> debute au premier jour des règles et dure jusqu&apos;à l&apos;ovulation (durée variable). La <strong>phase lutéale</strong> suit l&apos;ovulation et dure généralement 14 jours (12 à 16). C&apos;est cette constance qui permet d&apos;estimer la date d&apos;ovulation : cycle de 28 jours = ovulation vers J14 ; cycle de 32 jours = ovulation vers J18.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Identifier sa fenêtre fertile</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>fenêtre de fertilité</strong> dure environ 6 jours : 5 jours avant l&apos;ovulation + le jour même (les spermatozoïdes survivent jusqu&apos;à 5 jours). Pour l&apos;identifier, combinez le <strong>calcul calendaire</strong> (notre méthode), la <strong>courbe de température</strong> (+0,2 à 0,5 °C après ovulation), l&apos;<strong>observation de la glaire cervicale</strong> (transparente et filante à l&apos;approche) et les <strong>tests d&apos;ovulation</strong> urinaires (détectent le pic de LH).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les signes de l&apos;ovulation</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Certaines femmes ressentent des <strong>signes physiques</strong> : <strong>douleur ovarienne</strong> (Mittelschmerz) d&apos;un cote du bas-ventre, <strong>spotting</strong> (légères pertes rosées dues à la chute des estrogenes), <strong>sensibilité mammaire</strong> liee aux fluctuations hormonales, <strong>augmentation de la libido</strong> sous l&apos;effet des estrogenes, et modification du col de l&apos;utérus qui devient plus haut, mou et ouvert.
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">Quand consulter un médecin ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Consultez si vous essayez de concevoir depuis <strong>plus de 12 mois</strong> sans succès (6 mois après 35 ans), si vos cycles sont très <strong>irréguliers</strong> (&lt; 21 jours ou &gt; 35 jours), en cas d&apos;<strong>aménorrhée</strong>, de <strong>douleurs pelviennes intenses</strong>, ou d&apos;<strong>antécédents</strong> gynécologiques (endométriose, SOPK, fibromes, fausses couches). Un gynécologue pourra réaliser un bilan de fertilité complet et vous orienter vers un centre de <strong>PMA</strong> si nécessaire.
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

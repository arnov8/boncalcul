import type { Metadata } from "next";
import CalculPourcentage from "./CalculPourcentage";
import {
  JsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographiePourcentage from "@/components/infographics/InfographiePourcentage";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul Pourcentage — Calculer un pourcentage en ligne",
  description:
    "Calculez un pourcentage instantanément : X% d'un nombre, quel pourcentage représente X de Y, variation en pourcentage. Gratuit, sans inscription.",
  keywords: [
    "calcul pourcentage",
    "calculer un pourcentage",
    "pourcentage en ligne",
    "X pourcent de Y",
    "variation pourcentage",
    "pourcentage d'un nombre",
    "taux de variation",
    "calculatrice pourcentage",
    "calcul pourcentage gratuit",
  ],
  openGraph: {
    title: "Calcul Pourcentage — Calculer un pourcentage en ligne | BonCalcul.fr",
    description:
      "Calculez un pourcentage en ligne : X% d'un nombre, proportion, variation. Résultat immédiat et gratuit.",
    url: "https://www.boncalcul.fr/outils/calcul-pourcentage",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-pourcentage`,
        width: 1200,
        height: 630,
        alt: "Calcul Pourcentage — BonCalcul.fr",
      },
    ],
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-pourcentage",
  },
};

const faqQuestions = [
  {
    question: "Comment calculer X % d'un nombre ?",
    answer:
      "Pour calculer X % d'un nombre, multipliez ce nombre par X puis divisez par 100. Par exemple, 20 % de 150 = 150 x 20 / 100 = 30. C'est la méthode la plus courante pour appliquer une remise, calculer un pourboire ou déterminer une part.",
  },
  {
    question: "Comment trouver quel pourcentage représente un nombre par rapport à un autre ?",
    answer:
      "Pour savoir quel pourcentage X représente de Y, divisez X par Y puis multipliez par 100. Par exemple, 30 représente quel pourcentage de 150 ? Le calcul est : (30 / 150) x 100 = 20 %. Cette formule est utile pour calculer un taux de réussite, une proportion ou une part de marche.",
  },
  {
    question: "Comment calculer une variation en pourcentage ?",
    answer:
      "La variation en pourcentage se calcule avec la formule : ((valeur finale - valeur initiale) / valeur initiale) x 100. Par exemple, si un prix passe de 100 à 130 euros, la variation est ((130 - 100) / 100) x 100 = +30 %. Un résultat positif indique une hausse, un résultat négatif une baisse.",
  },
  {
    question: "Quelle est la différence entre un pourcentage et un point de pourcentage ?",
    answer:
      "Un point de pourcentage mesure la différence absolue entre deux pourcentages, tandis qu'un pourcentage mesure la variation relative. Par exemple, si un taux passe de 10 % à 15 %, il a augmente de 5 points de pourcentage, mais la hausse en pourcentage est de 50 % ((15 - 10) / 10 x 100).",
  },
  {
    question: "Les calculs de pourcentage sont-ils fiables sur BonCalcul.fr ?",
    answer:
      "Oui, nos calculs utilisent les formules mathématiques standard. Le calculateur fonctionne intégralement dans votre navigateur : aucune donnée n'est envoyée à nos serveurs. Les résultats sont instantanés et précis à deux décimales près.",
  },
];

export default function PageCalculPourcentage() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul Pourcentage — Calculer un pourcentage en ligne",
          description:
            "Calculez un pourcentage instantanément : X% d'un nombre, quel pourcentage représente X de Y, variation en pourcentage entre deux valeurs.",
          url: "https://www.boncalcul.fr/outils/calcul-pourcentage",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-pourcentage"
        title={<>Calcul de pourcentage en ligne</>}
        lead={<>Calculez instantanément un pourcentage, une proportion ou une
            variation en pourcentage. Gratuit, sans inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <CalculPourcentage />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-pourcentage" />

        <InfographiePourcentage />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le calcul de pourcentage</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur le calcul de pourcentage
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce qu&apos;un pourcentage ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Un <strong>pourcentage</strong> exprime une proportion sous forme de fraction de 100. Le symbole % signifie &laquo; pour cent &raquo;. Omniprésents dans la vie quotidienne (remises, taux d&apos;intérêt, statistiques, notes scolaires), les pourcentages sont un rapport multiplie par 100 : 15 bonnes réponses sur 60 questions = (15 / 60) x 100 = 25 %. Cette notion simple est pourtant source de nombreuses erreurs, notamment la confusion entre <strong>pourcentage</strong> et <strong>points de pourcentage</strong>.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Calculer X % d&apos;un nombre</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le calcul le plus courant. Formule : <strong>résultat = nombre x pourcentage / 100</strong>. <strong>Remise :</strong> un article à 80 € avec -30 % = 80 - 24 = 56 €. <strong>Pourboire :</strong> 15 % sur 45 € = 6,75 €. <strong>Intérêts bancaires :</strong> 10 000 € à 3 % = 300 € d&apos;intérêts annuels.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Trouver quel pourcentage X représente de Y</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Formule : <strong>pourcentage = (X / Y) x 100</strong>. <strong>Note scolaire :</strong> 14/20 = 70 %. <strong>Part de marche :</strong> 5 M€ sur un marche de 50 M€ = 10 %. <strong>Budget :</strong> 450 € de loyer sur 1 800 € de salaire = 25 % de vos revenus.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Calculer une variation en pourcentage</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Formule : <strong>variation = ((valeur finale - valeur initiale) / valeur initiale) x 100</strong>. <strong>Loyer :</strong> de 800 à 850 € = +6,25 %. <strong>Bourse :</strong> de 120 à 96 € = -20 %. <strong>Chiffre d&apos;affaires :</strong> de 200 000 à 260 000 € = +30 %. Un résultat positif indique une hausse, négatif une baisse.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Erreurs courantes avec les pourcentages</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Pourcentage vs points de pourcentage :</strong> un taux passant de 2 % à 3 % augmente de 1 point, mais de 50 % en relatif. <strong>Additionner des pourcentages :</strong> +20 % puis -20 % ne ramene pas au départ (100 € → 120 € → 96 €). <strong>Inverser la base :</strong> 30 est 50 % de 60, mais 60 est 200 % de 30. <strong>Base de référence :</strong> &laquo; +200 % &raquo; signifie tripler (x3), pas doubler.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Pourcentages et vie quotidienne</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les <strong>soldes et promotions</strong> expriment les réductions en pourcentage (-30 %, -50 %). Les <strong>taux d&apos;intérêt</strong> des prêts immobiliers, livrets d&apos;épargne et placements sont exprimes en pourcentage annuel. Les <strong>impôts</strong> se calculent par tranches en pourcentage du revenu. En entreprise, les pourcentages mesurent la <strong>marge commerciale</strong>, le <strong>taux de conversion</strong>, le <strong>taux de croissance</strong> du CA ou le <strong>taux d&apos;absentéisme</strong>.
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

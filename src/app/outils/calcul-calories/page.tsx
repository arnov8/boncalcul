import type { Metadata } from "next";
import CalculCalories from "./CalculCalories";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieCalories from "@/components/infographics/InfographieCalories";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul calories par jour — Besoins caloriques gratuit",
  description:
    "Calculez vos besoins caloriques journaliers gratuitement avec la formule Mifflin-St Jeor. Découvrez votre métabolisme de base (BMR), votre TDEE et vos objectifs de poids.",
  keywords: [
    "calcul calories par jour",
    "besoins caloriques journaliers",
    "calculateur calories gratuit",
    "métabolisme de base",
    "TDEE",
    "Mifflin-St Jeor",
    "déficit calorique",
    "perte de poids",
    "prise de masse",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-calories",
  },
  openGraph: {
    title: "Calcul calories par jour — Besoins caloriques gratuit | BonCalcul.fr",
    description:
      "Calculez vos besoins caloriques journaliers instantanément. Métabolisme de base, TDEE et objectifs de poids. Gratuit, sans inscription.",
    url: "https://www.boncalcul.fr/outils/calcul-calories",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-calories`,
        width: 1200,
        height: 630,
        alt: "Calcul Calories — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment calculer ses besoins caloriques journaliers ?",
    answer:
      "Pour calculer vos besoins caloriques journaliers, il faut d'abord déterminer votre métabolisme de base (BMR) à l'aide d'une formule comme Mifflin-St Jeor, puis le multiplier par un coefficient d'activité physique. Le résultat obtenu est votre TDEE (Total Daily Energy Expenditure), c'est-a-dire le nombre de calories que vous devez consommer chaque jour pour maintenir votre poids actuel.",
  },
  {
    question: "Quelle est la différence entre BMR et TDEE ?",
    answer:
      "Le BMR (Basal Metabolic Rate) ou métabolisme de base correspond aux calories que votre corps brûle au repos pour assurer ses fonctions vitales (respiration, circulation sanguine, régulation de la température). Le TDEE (Total Daily Energy Expenditure) inclut le BMR plus les calories brûlées par l'activité physique quotidienne. Le TDEE est toujours supérieur au BMR et représente vos besoins caloriques réels.",
  },
  {
    question: "Combien de calories faut-il manger pour perdre du poids ?",
    answer:
      "Pour perdre du poids, il faut créer un déficit calorique, c'est-a-dire consommer moins de calories que votre TDEE. Un déficit de 500 calories par jour permet de perdre environ 0,5 kg par semaine. Un déficit de 1 000 calories par jour correspond à environ 1 kg par semaine. Il est deconseille de descendre en dessous de 1 200 calories par jour pour les femmes et 1 500 pour les hommes sans avis médical.",
  },
  {
    question: "Quelle formule est la plus précise pour calculer le métabolisme de base ?",
    answer:
      "La formule de Mifflin-St Jeor est considérée comme la plus précise pour estimer le métabolisme de base chez la plupart des adultes. Publiée en 1990, elle a montre une meilleure précision que la formule de Harris-Benedict (1919) dans plusieurs études scientifiques. C'est la formule recommandée par l'Academy of Nutrition and Dietetics depuis 2005.",
  },
  {
    question: "Comment choisir son niveau d'activité physique ?",
    answer:
      "Sédentaire correspond à un travail de bureau sans exercice. Légèrement actif signifie 1 à 3 séances de sport par semaine. Modérément actif correspond à 3 à 5 séances par semaine. Très actif implique 6 à 7 séances intenses par semaine. Extrêmement actif concerne les athlètes ou les personnes ayant un travail très physique combine a un entrainement quotidien. Soyez honnête dans votre évaluation pour obtenir un résultat fiable.",
  },
];

export default function PageCalculCalories() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul calories par jour — Besoins caloriques gratuit",
          description:
            "Calculez vos besoins caloriques journaliers gratuitement avec la formule Mifflin-St Jeor. Métabolisme de base, TDEE et objectifs de poids.",
          url: "https://www.boncalcul.fr/outils/calcul-calories",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-calories"
        title={<>Calcul de vos besoins caloriques{" "}
            <span className="text-blue-600">gratuit</span></>}
        lead={<>Estimez vos besoins caloriques journaliers avec la formule
            Mifflin-St Jeor et découvrez combien de calories consommer selon
            vos objectifs.</>}
      />

      {/* Calculator */}
      <section className="max-w-3xl mx-auto px-4 -mt-4 relative z-10">
        <CalculCalories />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-calories" />

        <InfographieCalories />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur les besoins caloriques</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout comprendre sur les calories et le métabolisme
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que le métabolisme de base (BMR) ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>métabolisme de base</strong> (<strong>BMR</strong>, <em>Basal Metabolic Rate</em>) représente l&apos;énergie dépensée au repos pour les fonctions vitales : respiration, circulation, régulation thermique et renouvellement cellulaire. Il constitue 60 à 75 % de votre dépense énergétique totale et dépend de votre poids, taille, âge et sexe. Plus vous avez de <strong>masse musculaire</strong>, plus votre BMR est élevé.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Harris-Benedict vs Mifflin-St Jeor</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La formule de <strong>Harris-Benedict</strong> (1919) a longtemps été la référence, mais elle surestime le BMR de 5 à 15 %. La formule de <strong>Mifflin-St Jeor</strong> (1990), recommandée par l&apos;<em>Academy of Nutrition and Dietetics</em> depuis 2005, est plus précise. <strong>Hommes</strong> : BMR = 10 x poids (kg) + 6,25 x taille (cm) - 5 x âge + 5. <strong>Femmes</strong> : BMR = 10 x poids (kg) + 6,25 x taille (cm) - 5 x âge - 161.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les niveaux d&apos;activité physique</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le BMR est multiplie par un coefficient d&apos;activité pour obtenir le <strong>TDEE</strong>. <strong>Sédentaire (x 1,2)</strong> : travail de bureau sans sport. <strong>Légèrement actif (x 1,375)</strong> : 1 à 3 séances par semaine. <strong>Modérément actif (x 1,55)</strong> : 3 à 5 séances, niveau recommande par l&apos;OMS. <strong>Très actif (x 1,725)</strong> : 6 à 7 séances intenses. <strong>Extrêmement actif (x 1,9)</strong> : athlètes professionnels ou travail très physique.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que le TDEE ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>TDEE</strong> (<em>Total Daily Energy Expenditure</em>) est votre dépense énergétique totale quotidienne. Il inclut le BMR, l&apos;effet thermique des aliments (environ 10 % des calories consommées) et les calories brûlées par l&apos;activité physique. Consommer exactement votre TDEE maintient votre poids stable ; ajustez votre apport calorique par rapport à cette valeur pour perdre ou prendre du poids.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Déficit et surplus calorique</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour <strong>perdre du poids</strong>, créez un <strong>déficit calorique</strong> : -500 kcal/jour pour perdre ~0,5 kg/semaine, -1 000 kcal/jour pour ~1 kg/semaine. Pour la <strong>prise de masse</strong>, un <strong>surplus calorique</strong> de 300 à 500 kcal/jour est recommande avec un entrainement de musculation. Ne descendez jamais en dessous de 1 200 kcal (femmes) ou 1 500 kcal (hommes) sans avis médical, sous peine de carences et de troubles hormonaux.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">L&apos;importance des macronutriments</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La répartition des <strong>macronutriments</strong> est clé : 30 % de <strong>protéines</strong> (4 kcal/g, construction musculaire et satiété), 40 % de <strong>glucides</strong> (4 kcal/g, source d&apos;énergie principale, privilégiez les glucides complexes) et 30 % de <strong>lipides</strong> (9 kcal/g, production hormonale et absorption des vitamines, privilégiez les acides gras insaturés). Notre calculateur propose une répartition basée sur votre TDEE.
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

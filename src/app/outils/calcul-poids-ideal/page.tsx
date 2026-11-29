import type { Metadata } from "next";
import CalculPoidsIdeal from "./CalculPoidsIdeal";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographiePoidsIdeal from "@/components/infographics/InfographiePoidsIdeal";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul poids idéal — Estimez votre poids de forme",
  description:
    "Calculez votre poids idéal gratuitement selon plusieurs formules médicales reconnues : Lorentz, Devine, Creff et IMC. Comparez les résultats et trouvez votre poids de forme.",
  keywords: [
    "calcul poids idéal",
    "poids idéal",
    "poids de forme",
    "formule de Lorentz",
    "formule de Devine",
    "formule de Creff",
    "poids santé",
    "poids idéal femme",
    "poids idéal homme",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-poids-ideal",
  },
  openGraph: {
    title: "Calcul poids idéal — Estimez votre poids de forme | BonCalcul.fr",
    description:
      "Estimez votre poids idéal selon 4 formules médicales reconnues. Gratuit, sans inscription.",
    url: "https://www.boncalcul.fr/outils/calcul-poids-ideal",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-poids-ideal`,
        width: 1200,
        height: 630,
        alt: "Calcul Poids Idéal — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment calculer son poids idéal ?",
    answer:
      "Il n'existe pas une seule formule universelle pour calculer le poids idéal. Plusieurs méthodes coexistent (Lorentz, Devine, Creff, IMC) et donnent chacune un résultat différent. L'approche la plus fiable consiste à comparer les résultats de plusieurs formules pour obtenir une fourchette de poids de forme. Notre calculateur applique automatiquement 4 formules reconnues et vous donne une synthèse.",
  },
  {
    question: "Quelle est la formule la plus fiable pour le poids idéal ?",
    answer:
      "Aucune formule n'est parfaite. La formule de Lorentz est la plus utilisée en France car elle tient compte du sexe. La formule de Creff est plus complète car elle intègre l'âge et la morphologie. La fourchette basée sur l'IMC (18,5 à 25) est celle recommandée par l'OMS. En pratique, la meilleure approche est de croiser plusieurs formules et de considérer le résultat comme une estimation, pas un objectif strict.",
  },
  {
    question: "Le poids idéal est-il le même pour un homme et une femme ?",
    answer:
      "Non, le poids idéal diffère entre hommes et femmes à taille égale. Les hommes ont généralement une masse musculaire et une ossature plus importantes, ce qui se traduit par un poids idéal plus élevé. Les formules de Lorentz et Devine appliquent des coefficients différents selon le sexe. La différence peut atteindre 5 à 10 kg pour une même taille.",
  },
  {
    question: "Pourquoi mon poids idéal calculé ne correspond pas à mon poids réel ?",
    answer:
      "Le poids idéal calculé par les formules est une estimation statistique basée sur des moyennes de population. Votre poids réel peut être différent pour de nombreuses raisons : masse musculaire, morphologie osseuse, génétique, niveau d'activité physique. Un sportif peut légitimement peser plus que son poids idéal calculé. L'important est de se sentir bien dans son corps et d'avoir des indicateurs de santé satisfaisants.",
  },
  {
    question: "A quel âge le poids idéal change-t-il ?",
    answer:
      "La composition corporelle evolue tout au long de la vie. Après 30 ans, la masse musculaire tend à diminuer progressivement tandis que la masse graisseuse augmente. La formule de Creff est la seule à intégrer l'âge dans son calcul. En général, un léger surplus de poids (IMC 25-27) est considéré comme normal et même protecteur après 65 ans. Il est recommandé de suivre l'évolution de son poids avec un professionnel de santé.",
  },
];

export default function PageCalculPoidsIdeal() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul poids idéal — Estimez votre poids de forme",
          description:
            "Calculez votre poids idéal gratuitement selon plusieurs formules médicales reconnues : Lorentz, Devine, Creff et IMC.",
          url: "https://www.boncalcul.fr/outils/calcul-poids-ideal",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-poids-ideal"
        title={<>Calcul du poids idéal{" "}
            <span className="text-blue-600">multi-formules</span></>}
        lead={<>Estimez votre poids de forme selon 4 formules médicales reconnues
            et comparez les résultats instantanément.</>}
      />

      {/* Calculator */}
      <section className="max-w-3xl mx-auto px-4 -mt-4 relative z-10">
        <CalculPoidsIdeal />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-poids-ideal" />

        <InfographiePoidsIdeal />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le poids idéal</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur le calcul du poids idéal
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que le poids idéal ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>poids idéal</strong> est une estimation théorique du poids optimal pour la santé, selon la taille, le sexe, l&apos;âge et la morphologie. Il ne s&apos;agit pas d&apos;un chiffre absolu : il faut le distinguer du poids souhaite, souvent influence par des critères esthétiques. Un vrai <strong>poids de forme</strong> est celui ou vous vous sentez bien, avec de bons indicateurs de santé (tension, glycémie, cholestérol).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les formules de calcul</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Lorentz (1929)</strong> : la plus répandue en France, tient compte du sexe et de la taille. <em>Hommes : Taille - 100 - (Taille - 150) / 4</em>. <em>Femmes : Taille - 100 - (Taille - 150) / 2,5</em>. <strong>Devine (1974)</strong> : référence anglo-saxonne, tend à donner des résultats plus bas pour les grandes tailles. <strong>Creff</strong> : la plus complète, integre taille, âge et morphologie (gracile, normale, large). <strong>Fourchette IMC (OMS)</strong> : recommande un IMC entre 18,5 et 25, reconnaissant une zone de poids sain plutôt qu&apos;un chiffre unique.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Limites des formules</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Ces formules présentent des <strong>limites importantes</strong>. Elles ne tiennent pas compte de la <strong>masse musculaire</strong> : un sportif peut légitimement dépasser son poids idéal calculé. Elles sont basées sur des populations occidentales et peuvent ne pas convenir à toutes les origines ethniques. Elles ignorent la <strong>répartition des graisses</strong> (la graisse abdominale est plus risquée) et donnent un chiffre unique alors que le poids idéal est une zone large.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Approche saine du poids</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Plutôt qu&apos;un chiffre précis, privilégiez une <strong>alimentation équilibrée</strong> (fruits, légumes, céréales complètes, protéines de qualité) et évitez les régimes restrictifs. <strong>Bougez régulièrement</strong> pour améliorer votre composition corporelle. Écoutez votre corps : faim, satiété et énergie sont de meilleurs indicateurs que la balance. Consultez un <strong>professionnel de santé</strong> pour une évaluation personnalisée de votre composition corporelle.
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

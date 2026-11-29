import type { Metadata } from "next";
import CalculIMC from "./CalculIMC";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieIMC from "@/components/infographics/InfographieIMC";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul IMC — Indice de masse corporelle gratuit",
  description:
    "Calculez votre Indice de Masse Corporelle (IMC) gratuitement. Interprétez votre résultat selon les catégories de l'OMS et découvrez votre poids idéal.",
  keywords: [
    "calcul IMC",
    "indice de masse corporelle",
    "calculateur IMC gratuit",
    "IMC OMS",
    "poids idéal",
    "BMI calculator",
    "obesite",
    "surpoids",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-imc",
  },
  openGraph: {
    title: "Calcul IMC — Indice de masse corporelle gratuit | BonCalcul.fr",
    description:
      "Calculez votre IMC instantanément et découvrez votre catégorie selon l'OMS. Gratuit, sans inscription.",
    url: "https://www.boncalcul.fr/outils/calcul-imc",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-imc`,
        width: 1200,
        height: 630,
        alt: "Calcul Imc — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment calculer son IMC ?",
    answer:
      "L'IMC se calcule en divisant votre poids (en kilogrammes) par le carré de votre taille (en mètres). Par exemple, pour une personne de 70 kg mesurant 1,75 m : IMC = 70 / (1,75 x 1,75) = 22,9. Un IMC entre 18,5 et 25 est considéré comme normal par l'Organisation mondiale de la santé (OMS).",
  },
  {
    question: "Quel est l'IMC idéal ?",
    answer:
      "Selon l'OMS, un IMC compris entre 18,5 et 24,9 correspond à un poids normal pour la plupart des adultes. Cependant, l'IMC idéal peut varier selon l'âge, le sexe, la morphologie et le niveau d'activité physique. Un IMC autour de 21-22 est souvent cite comme optimal pour la santé.",
  },
  {
    question: "L'IMC est-il fiable pour tout le monde ?",
    answer:
      "Non, l'IMC a des limites. Il ne distingue pas la masse graisseuse de la masse musculaire. Un sportif très muscle peut avoir un IMC élevé sans être en surpoids. L'IMC n'est pas non plus adapte aux enfants, aux adolescents, aux femmes enceintes ou aux personnes âgées. Il doit être considéré comme un indicateur parmi d'autres et ne remplace pas un avis médical.",
  },
  {
    question: "À partir de quel IMC faut-il consulter un médecin ?",
    answer:
      "Il est recommandé de consulter un médecin si votre IMC est inférieur à 18,5 (insuffisance pondérale) ou supérieur à 30 (obésité). Un IMC entre 25 et 30 (surpoids) mérite également une attention particulière, surtout s'il s'accompagne d'autres facteurs de risque comme l'hypertension, le diabète ou un tour de taille élevé.",
  },
  {
    question: "Quelle est la différence entre IMC et IMG ?",
    answer:
      "L'IMC (Indice de Masse Corporelle) est un ratio poids/taille simple qui ne distingue pas les types de masse. L'IMG (Indice de Masse Grasse) mesure spécifiquement le pourcentage de graisse corporelle. L'IMG est plus précis pour évaluer la composition corporelle, mais il nécessite des mesures complémentaires (plis cutanés, impédancemétrie). Les deux indicateurs sont complémentaires.",
  },
];

export default function PageCalculIMC() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul IMC — Indice de masse corporelle gratuit",
          description:
            "Calculez votre Indice de Masse Corporelle (IMC) gratuitement et interprétez votre résultat selon les catégories de l'OMS.",
          url: "https://www.boncalcul.fr/outils/calcul-imc",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-imc"
        title={<>Calcul de l&apos;IMC{" "}
            <span className="text-green-600">gratuit</span></>}
        lead={<>Calculez votre Indice de Masse Corporelle en quelques secondes et
            découvrez votre catégorie selon l&apos;OMS.</>}
      />

      {/* Calculator */}
      <section className="max-w-3xl mx-auto px-4 -mt-4 relative z-10">
        <CalculIMC />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-imc" />

        <InfographieIMC />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur l&apos;IMC</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur l&apos;IMC
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que l&apos;IMC ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;<strong>Indice de Masse Corporelle</strong> (<strong>IMC</strong>, ou <em>Body Mass Index / BMI</em>) est un indicateur qui evalue la corpulence d&apos;une personne en fonction de sa taille et de son poids. Developpe par Adolphe Quetelet au XIXe siècle, il est utilisé dans le monde entier comme outil de dépistage du <strong>surpoids</strong> et de l&apos;<strong>obésité</strong>. L&apos;OMS l&apos;a adopte comme référence internationale : c&apos;est un outil simple, rapide et non invasif pour évaluer les risques de santé liés au poids.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment calculer son IMC ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Divisez votre <strong>poids</strong> (kg) par le <strong>carré de votre taille</strong> (m) : <strong>IMC = Poids / (Taille x Taille)</strong>. Exemple : 68 kg pour 1,72 m donne IMC = 68 / 2,9584 = 22,99, soit un <strong>poids normal</strong> selon l&apos;OMS. Notre calculateur effectue ce calcul automatiquement : entrez votre poids en kilogrammes et votre taille en centimètres pour un résultat instantané.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les catégories de l&apos;OMS</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;OMS définit des seuils précis pour les adultes (hommes et femmes) : <strong>Maigreur sévère</strong> (IMC &lt; 16) avec risque majeur pour la santé. <strong>Maigreur</strong> (16 - 18,5, insuffisance pondérale) nécessitant un suivi médical. <strong>Poids normal</strong> (18,5 - 25) correspondant a un risque minimal. <strong>Surpoids</strong> (25 - 30) avec risque accru de maladies cardiovasculaires et diabète. <strong>Obésité modérée</strong> (30 - 35), <strong>sévère</strong> (35 - 40) et <strong>morbide</strong> (&gt; 40) nécessitant une prise en charge médicale adaptée.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les limites de l&apos;IMC</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;IMC presente plusieurs <strong>limites importantes</strong>. Il ne distingue pas la <strong>masse musculaire</strong> de la masse graisseuse : un sportif muscle peut avoir un IMC élevé sans surpoids réel. Il ignore la <strong>répartition des graisses</strong> (la graisse abdominale est plus dangereuse). Il ne tient pas compte de l&apos;<strong>âge</strong> (après 60-65 ans, un IMC 25-27 peut être protecteur). Enfin, il n&apos;est pas adapte aux <strong>enfants, adolescents et femmes enceintes</strong>.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Quand consulter un médecin ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;IMC est un outil de dépistage, pas un diagnostic. Consultez un professionnel de santé si votre IMC est <strong>inférieur à 18,5</strong> ou <strong>supérieur à 30</strong>, ou entre 25 et 30 avec des facteurs de risque (hypertension, diabète, cholestérol, antécédents cardiovasculaires). Une <strong>prise ou perte de poids rapide et inexpliquée</strong> justifie également une consultation. Le médecin complétera l&apos;évaluation par d&apos;autres mesures (tour de taille, bilan sanguin, impédancemétrie).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Conseils pour un poids sain</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Alimentation équilibrée</strong> : privilégiez fruits, légumes, céréales complètes et protéines maigres, en limitant les produits ultra-transformés. <strong>Activité physique</strong> : l&apos;OMS recommande 150 min d&apos;activité modérée ou 75 min intense par semaine. <strong>Sommeil</strong> : 7 à 9 heures par nuit pour éviter le dérèglement des hormones de la faim. <strong>Gestion du stress</strong> pour limiter le stockage de graisse abdominale. Évitez les <strong>régimes restrictifs</strong> (effet yoyo) et privilégiez des changements d&apos;habitudes progressifs et durables.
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

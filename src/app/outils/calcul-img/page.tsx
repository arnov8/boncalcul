import type { Metadata } from "next";
import CalculIMG from "./CalculIMG";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieIMG from "@/components/infographics/InfographieIMG";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul IMG — Indice de masse grasse en ligne",
  description:
    "Calculez votre Indice de Masse Grasse (IMG) gratuitement avec la formule de Deurenberg. Estimez votre pourcentage de graisse corporelle selon votre sexe, âge, taille et poids.",
  keywords: [
    "calcul IMG",
    "indice de masse grasse",
    "pourcentage masse grasse",
    "body fat percentage",
    "formule Deurenberg",
    "composition corporelle",
    "taux de graisse",
    "IMG calcul en ligne",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-img",
  },
  openGraph: {
    title: "Calcul IMG — Indice de masse grasse en ligne | BonCalcul.fr",
    description:
      "Estimez votre pourcentage de graisse corporelle instantanément avec la formule de Deurenberg. Gratuit, sans inscription.",
    url: "https://www.boncalcul.fr/outils/calcul-img",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-img`,
        width: 1200,
        height: 630,
        alt: "Calcul Img — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Qu'est-ce que l'IMG (Indice de Masse Grasse) ?",
    answer:
      "L'IMG, ou Indice de Masse Grasse, est un indicateur qui estime le pourcentage de graisse corporelle d'une personne. Contrairement à l'IMC qui evalue simplement le rapport poids/taille, l'IMG prend en compte le sexe et l'âge pour fournir une estimation plus précise de la composition corporelle. Il s'exprime en pourcentage du poids total.",
  },
  {
    question: "Comment est calculée l'IMG avec la formule de Deurenberg ?",
    answer:
      "La formule de Deurenberg est : IMG = (1,20 x IMC) + (0,23 x âge) - (10,8 x sexe) - 5,4, ou sexe vaut 1 pour les hommes et 0 pour les femmes, et l'IMC = poids (kg) / taille (m)². Cette formule a été validée scientifiquement et donne une bonne estimation du taux de graisse corporelle pour la majorité des adultes.",
  },
  {
    question: "Quel est le pourcentage de graisse corporelle idéal ?",
    answer:
      "Le pourcentage de graisse idéal varie selon le sexe. Pour les hommes : 14 à 18 % est considéré comme normal, 6 à 14 % comme athlétique. Pour les femmes : 21 à 25 % est normal, 14 à 21 % est athlétique. Les femmes ont naturellement un taux de graisse plus élevé en raison de besoins physiologiques liés à la reproduction.",
  },
  {
    question: "Quelle est la différence entre l'IMG et l'IMC ?",
    answer:
      "L'IMC (Indice de Masse Corporelle) est un ratio simple poids/taille qui ne distingue pas la graisse du muscle. L'IMG estime spécifiquement le pourcentage de graisse corporelle en tenant compte du sexe et de l'âge. Un sportif musclé peut avoir un IMC élevé mais un taux de graisse mesuré normal, car ses kilos supplémentaires sont du muscle : la formule de Deurenberg, calculée à partir de l'IMC, ne le détecte pas et surestime alors son IMG.",
  },
  {
    question:
      "La formule de Deurenberg est-elle fiable pour tout le monde ?",
    answer:
      "La formule de Deurenberg donne une bonne estimation pour la majorité des adultes, mais elle a des limites. Elle est moins précise pour les sportifs de haut niveau, les personnes très âgées, les enfants et les personnes ayant une morphologie atypique. Pour une mesure plus exacte, des méthodes comme l'impédancemétrie bioelectrique (balance impedancemetre), les plis cutanés ou le DEXA scan sont recommandées.",
  },
];

export default function PageCalculIMG() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul IMG — Indice de masse grasse en ligne",
          description:
            "Calculez votre Indice de Masse Grasse (IMG) gratuitement avec la formule de Deurenberg. Estimez votre pourcentage de graisse corporelle.",
          url: "https://www.boncalcul.fr/outils/calcul-img",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-img"
        title={<>Calcul de l&apos;IMG{" "}
            <span className="text-blue-600">gratuit</span></>}
        lead={<>Estimez votre pourcentage de masse grasse en quelques secondes
            avec la formule de Deurenberg.</>}
      />

      {/* Calculator */}
      <section className="max-w-3xl mx-auto px-4 -mt-4 relative z-10">
        <CalculIMG />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-img" />

        <InfographieIMG />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur l&apos;IMG</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Comprendre l&apos;Indice de Masse Grasse
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que l&apos;IMG ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;<strong>Indice de Masse Grasse</strong> (<strong>IMG</strong>, <em>Body Fat Percentage</em>) estime la proportion de graisse dans le corps. Contrairement à l&apos;<strong>IMC</strong> (ratio poids/taille), l&apos;IMG integre le <strong>sexe</strong> et l&apos;<strong>âge</strong> pour une estimation plus fine. La graisse corporelle est essentielle (isolation, protection, énergie, hormones), mais un excès augmente les risques de maladies cardiovasculaires, diabète de type 2 et certains cancers.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Différence entre IMG et IMC</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;<strong>IMC</strong> ne distingue pas muscle et graisse : un sportif muscle peut avoir un IMC &gt; 25 avec un taux de graisse bas, tandis qu&apos;une personne sédentaire peut avoir un IMC normal mais un excès de graisse (<em>skinny fat</em>). Un <strong>taux de graisse mesuré</strong> (impédancemétrie, DEXA) corrige ce biais ; l&apos;estimation de Deurenberg, calculée à partir de l&apos;IMC, ne le corrige qu&apos;en partie en intégrant sexe et âge. Les femmes ont naturellement 5 à 10 points de graisse de plus que les hommes, et le taux augmente avec l&apos;âge même à poids constant.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">La formule de Deurenberg</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Notre calculateur utilise la <strong>formule de Deurenberg</strong> (1991), validée par pesée hydrostatique :
            </p>
            <p className="text-sm text-gray-800 font-semibold text-center my-2">
              IMG = (1,20 x IMC) + (0,23 x âge) - (10,8 x S) - 5,4
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              ou <strong>S = 1</strong> pour les hommes et <strong>S = 0</strong> pour les femmes, et IMC = poids (kg) / taille (m)&sup2;. Bonne corrélation pour la population adulte générale.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Plages de référence</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Chez l&apos;homme</strong> : &lt; 6 % masse grasse insuffisante (risques hormonaux), <strong>6-14 %</strong> profil athlétique, <strong>14-18 %</strong> taux normal et sain, 18-25 % surpoids, &gt; 25 % obésité. <strong>Chez la femme</strong> : &lt; 14 % insuffisant (risque d&apos;aménorrhée), <strong>14-21 %</strong> profil athlétique, <strong>21-25 %</strong> taux normal, 25-32 % surpoids, &gt; 32 % obésité.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Pourquoi la masse grasse compte</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Deux personnes de même poids peuvent avoir des compositions corporelles radicalement différentes. Seul le taux de masse grasse fait la distinction. L&apos;excès de <strong>graisse viscérale</strong> (autour des organes) est un facteur de risque majeur pour les maladies cardiovasculaires, le syndrome métabolique et certains cancers. A l&apos;inverse, un taux trop bas perturbe les hormones, la thermorégulation et peut entraîner une aménorrhée chez la femme.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Méthodes de mesure alternatives</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour plus de précision que la formule de Deurenberg : l&apos;<strong>impédancemétrie bioelectrique</strong> (balances connectées), la <strong>mesure des plis cutanés</strong> (adipometre), le <strong>DEXA</strong> (méthode de référence par rayons X), la <strong>pesée hydrostatique</strong> et le <strong>Bodpod</strong> (déplacement d&apos;air). L&apos;essentiel est d&apos;utiliser toujours la même méthode pour suivre son évolution dans le temps.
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

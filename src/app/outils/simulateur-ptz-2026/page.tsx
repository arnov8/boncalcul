import type { Metadata } from "next";
import SimulateurPTZ from "./SimulateurPTZ";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Simulateur PTZ 2026 — Calculez votre Prêt à Taux Zéro",
  description:
    "Simulateur PTZ 2026 gratuit : calculez votre éligibilité au Prêt à Taux Zéro, le montant du PTZ et l'économie réalisée. Primo-accédants, zones A, B, C. Résultat instantané.",
  keywords: [
    "simulateur PTZ 2026",
    "prêt à taux zéro",
    "PTZ 2026",
    "primo-accedant",
    "prêt immobilier gratuit",
    "aide achat immobilier",
    "PTZ zones ABC",
    "éligibilité PTZ",
    "montant PTZ",
    "calculateur PTZ",
  ],
  openGraph: {
    title: "Simulateur PTZ 2026 — Calculez votre Prêt à Taux Zéro - BonCalcul.fr",
    description:
      "Simulateur PTZ 2026 gratuit : vérifiez votre éligibilité et calculez le montant de votre Prêt à Taux Zéro.",
    url: "https://www.boncalcul.fr/outils/simulateur-ptz-2026",
    type: "website",
    locale: "fr_FR",
    siteName: "BonCalcul.fr",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Simulateur PTZ 2026 - BonCalcul.fr",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Simulateur PTZ 2026 — Prêt à Taux Zéro",
    description:
      "Calculez votre éligibilité et le montant de votre PTZ 2026 gratuitement.",
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/simulateur-ptz-2026",
  },
};

const faqQuestions = [
  {
    question: "Qui peut bénéficier du PTZ en 2026 ?",
    answer:
      "Le PTZ est reserve aux primo-accédants, c'est-a-dire aux personnes qui n'ont pas été propriétaires de leur résidence principale au cours des deux dernières années. Il est soumis à des plafonds de ressources qui varient selon la zone géographique du bien et le nombre de personnes dans le foyer. Le revenu fiscal de référence de l'année N-2 est pris en compte.",
  },
  {
    question: "Quelles sont les zones A, B1, B2 et C du PTZ ?",
    answer:
      "Les zones correspondent à la tension du marche immobilier local. La zone A bis regroupe Paris et sa proche banlieue, la zone A les grandes agglomérations comme Lyon, Marseille, Lille ou Montpellier. La zone B1 comprend les villes de plus de 250 000 habitants, la zone B2 les villes de 50 000 à 250 000 habitants, et la zone C le reste du territoire. Les plafonds de ressources et la quotité du PTZ dépendent de cette classification.",
  },
  {
    question: "Quels sont les plafonds de revenus pour le PTZ 2026 ?",
    answer:
      "Les plafonds varient selon la zone et la taille du foyer. Par exemple, pour un couple (2 personnes) : 73 500 euros en zone A bis/A, 51 750 euros en zone B1, 47 250 euros en zone B2, et 42 750 euros en zone C. Le revenu fiscal de référence de l'année N-2 est compare à ces seuils pour déterminer l'éligibilité.",
  },
  {
    question: "Comment est calcule le montant du PTZ ?",
    answer:
      "Le montant du PTZ dépend de la quotité appliquée au prix de l'opération immobilière. En zone A bis/A, la quotité est de 50 % pour un bien neuf et 40 % pour un ancien avec travaux. En zone B1, elle est de 40 % dans les deux cas. En zones B2 et C, la quotité est de 20 %. Le montant est ensuite plafonne selon la zone et la taille du foyer. Le PTZ ne peut pas financer la totalité de l'opération et doit être complète par un ou plusieurs prêts.",
  },
  {
    question: "Peut-on combiner le PTZ avec un prêt immobilier classique ?",
    answer:
      "Oui, le PTZ doit obligatoirement être combine avec un ou plusieurs prêts (prêt bancaire classique, prêt Action Logement, prêt épargne logement, etc.). Le PTZ ne peut pas représenter plus de 50 % du coût total de l'opération. L'avantage est que le PTZ ne genere aucun intérêt ni frais de dossier : les intérêts sont pris en charge par l'État. Cela permet de réduire significativement le coût total de votre financement immobilier.",
  },
];

export default function SimulateurPTZ2026Page() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur PTZ 2026",
          description:
            "Calculez votre éligibilité au Prêt à Taux Zéro 2026, le montant du PTZ et l'économie réalisée. Gratuit et instantané.",
          url: "https://www.boncalcul.fr/outils/simulateur-ptz-2026",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="simulateur-ptz-2026"
        title={<>Simulateur PTZ 2026</>}
        lead={<>Vérifiez votre éligibilité au Prêt à Taux Zéro et calculez le
            montant auquel vous avez droit. Gratuit, instantané, sans
            inscription.</>}
      />

      {/* Outil */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <SimulateurPTZ />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="simulateur-ptz-2026" />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le PTZ 2026</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout comprendre sur le Prêt à Taux Zéro
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que le PTZ ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>Prêt à Taux Zéro (PTZ)</strong> est un dispositif de l&apos;État
              permettant aux <strong>primo-accédants</strong> de financer une partie de
              leur achat immobilier sans payer d&apos;intérêts. Les intérêts sont
              intégralement pris en charge par l&apos;État, ce qui réduit
              significativement le coût total du financement. Le PTZ ne peut pas
              financer la totalité de l&apos;acquisition : il doit obligatoirement
              être complète par un ou plusieurs autres prêts (prêt bancaire
              classique, prêt Action Logement, prêt épargne logement, etc.).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Conditions d&apos;éligibilité 2026</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour obtenir le <strong>PTZ en 2026</strong>, vous devez remplir
              plusieurs conditions : ne pas avoir été propriétaire de votre
              résidence principale au cours des <strong>deux dernières années</strong>,
              respecter les <strong>plafonds de ressources</strong> correspondant
              à votre zone géographique et à la composition de votre foyer, et
              acheter un <strong>bien neuf</strong> ou un <strong>logement ancien
              avec travaux</strong> représentant au moins 25 % du coût total.
              Le logement doit devenir votre résidence principale dans un délai
              d&apos;un an après l&apos;achat.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les zones A bis, A, B1, B2 et C</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>zonage géographique</strong> détermine les plafonds de
              ressources, la quotité du PTZ et le plafond de l&apos;opération.
              La <strong>zone A bis</strong> (Paris et communes limitrophes) et
              la <strong>zone A</strong> (grandes métropoles) offrent les quotités
              les plus élevées (jusqu&apos;a 50 % pour le neuf) car les prix
              immobiliers y sont les plus tendus. La <strong>zone B1</strong> couvre
              les grandes villes et certaines communes d&apos;Île-de-France.
              Les <strong>zones B2 et C</strong> correspondent aux villes moyennes
              et aux zones rurales, avec des quotités de 20 %.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Montant et quotité du PTZ</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>quotité</strong> est le pourcentage du prix du bien
              pouvant être finance par le PTZ. Elle varie selon la zone et le
              type de bien : <strong>50 %</strong> pour un logement neuf en zone
              A bis/A, <strong>40 %</strong> en zone B1, et <strong>20 %</strong> en
              zones B2/C. Pour l&apos;ancien avec travaux, la quotité est de
              40 % en zones A bis/A et B1, et 20 % en zones B2/C. Le montant
              est ensuite plafonne selon le nombre de personnes du foyer et la
              zone. Ce mécanisme permet d&apos;adapter l&apos;aide à la réalité
              des marches locaux.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Durée de remboursement du PTZ</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>durée de remboursement</strong> du PTZ varie de 20 à
              25 ans selon les revenus du foyer. Elle comprend une <strong>période
              de diffère</strong> pendant laquelle vous ne remboursez pas le PTZ
              (seuls les autres prêts sont remboursés), suivie d&apos;une
              <strong> période de remboursement</strong>. Plus vos revenus sont
              modestes, plus le diffère est long (jusqu&apos;a 15 ans), ce qui
              allegue vos mensualités totales durant les premières années. Ce
              mécanisme de diffère est un avantage majeur du PTZ par rapport à
              un prêt classique.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Combiner PTZ et prêt classique</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le PTZ doit être combine avec au moins un <strong>prêt
              complémentaire</strong>. Le montage le plus courant associe PTZ +
              prêt bancaire classique, mais vous pouvez aussi ajouter un{" "}
              <strong>prêt Action Logement</strong>, un <strong>PEL</strong> ou
              un <strong>prêt conventione</strong>. L&apos;avantage est double :
              le PTZ réduit le montant emprunte au taux du marche, et son
              diffère de remboursement allège vos mensualités initiales. Utilisez
              notre{" "}
              <a
                href="/outils/simulateur-pret-immobilier"
                className="text-blue-600 hover:underline"
              >
                simulateur de prêt immobilier
              </a>{" "}
              pour estimer la mensualité de votre prêt complémentaire et notre{" "}
              <a
                href="/outils/calcul-capacite-emprunt"
                className="text-blue-600 hover:underline"
              >
                calculateur de capacité d&apos;emprunt
              </a>{" "}
              pour vérifier votre budget total.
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

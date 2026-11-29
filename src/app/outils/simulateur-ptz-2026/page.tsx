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
      "Le PTZ est réservé aux primo-accédants, c'est-à-dire aux personnes qui n'ont pas été propriétaires de leur résidence principale au cours des deux dernières années. Il est soumis à des plafonds de ressources qui varient selon la zone géographique du bien et le nombre de personnes dans le foyer. Le revenu fiscal de référence de l'année N-2 est pris en compte. Depuis le 1er avril 2025 et jusqu'au 31 décembre 2027, il finance tous les logements neufs (appartements et maisons individuelles) sur tout le territoire, ainsi que l'ancien avec travaux en zones B2 et C.",
  },
  {
    question: "Quelles sont les zones A, B1, B2 et C du PTZ ?",
    answer:
      "Les zones correspondent à la tension du marché immobilier local. La zone A bis regroupe Paris et une partie de la proche banlieue, ainsi que quelques communes du Genevois français et de la Côte d'Azur. La zone A couvre les grandes agglomérations comme Lyon, Marseille, Lille, Bordeaux, Nantes, Toulouse ou Montpellier. Les zones B1 et B2 regroupent des agglomérations où le marché est moins tendu, et la zone C le reste du territoire (zonage en vigueur depuis le 26 juin 2026). Les plafonds de ressources, les tranches de revenus et le plafond du coût de l'opération dépendent de cette classification.",
  },
  {
    question: "Quels sont les plafonds de revenus pour le PTZ 2026 ?",
    answer:
      "Les plafonds varient selon la zone et la taille du foyer. Par exemple, pour un couple (2 personnes) : 73 500 euros en zone A bis/A, 51 750 euros en zone B1, 47 250 euros en zone B2, et 42 750 euros en zone C. Le revenu retenu est le plus élevé entre le revenu fiscal de référence de l'année N-2 et le coût total de l'opération divisé par 9.",
  },
  {
    question: "Comment est calculé le montant du PTZ ?",
    answer:
      "Le montant du PTZ est égal à une quotité du coût de l'opération, retenu dans la limite d'un plafond fixé selon la zone et la taille du foyer (de 100 000 euros pour une personne en zone C à 360 000 euros pour 5 personnes ou plus en zone A). La quotité dépend de la tranche de revenus (revenus divisés par un coefficient familial) : pour un appartement neuf ou un logement ancien avec travaux, 50 % en tranche 1, 40 % en tranches 2 et 3 et 20 % en tranche 4 ; pour une maison individuelle neuve, 30 %, 20 %, 20 % puis 10 %. Le PTZ ne peut pas financer la totalité de l'opération et doit être complété par un ou plusieurs prêts.",
  },
  {
    question: "Peut-on combiner le PTZ avec un prêt immobilier classique ?",
    answer:
      "Oui, le PTZ doit obligatoirement être combiné avec un ou plusieurs prêts (prêt bancaire classique, prêt Action Logement, prêt épargne logement, etc.). Le PTZ ne peut pas représenter plus de 50 % du coût total de l'opération. L'avantage est que le PTZ ne génère aucun intérêt ni frais de dossier : les intérêts sont pris en charge par l'État. Cela permet de réduire significativement le coût total de votre financement immobilier.",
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
              être complété par un ou plusieurs autres prêts (prêt bancaire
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
              acheter un <strong>bien neuf</strong> (appartement ou maison, partout
              en France) ou, en zones B2 et C, un <strong>logement ancien
              avec travaux</strong> représentant au moins 25 % du coût total.
              Le logement doit devenir votre résidence principale dans un délai
              d&apos;un an après l&apos;achat.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les zones A bis, A, B1, B2 et C</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>zonage géographique</strong> détermine les plafonds de
              ressources, les tranches de revenus et le plafond de l&apos;opération.
              La <strong>zone A bis</strong> (Paris et une partie de la proche
              banlieue) et la <strong>zone A</strong> (grandes métropoles) ont les
              plafonds les plus élevés car les prix immobiliers y sont les plus
              tendus. La <strong>zone B1</strong> couvre d&apos;autres agglomérations
              tendues. Les <strong>zones B2 et C</strong> correspondent aux villes
              moyennes et aux zones rurales ; ce sont les seules où le PTZ finance
              l&apos;ancien avec travaux.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Montant et quotité du PTZ</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>quotité</strong> est le pourcentage du coût de l&apos;opération
              pouvant être financé par le PTZ. Elle varie selon la tranche de
              revenus et le type de bien : pour un appartement neuf ou un
              logement ancien avec travaux, <strong>50 %</strong> en tranche 1,
              <strong>40 %</strong> en tranches 2 et 3 et <strong>20 %</strong> en
              tranche 4 ; pour une maison individuelle neuve, 30 %, 20 %, 20 %
              puis 10 %. Le coût retenu est plafonné selon le nombre de personnes
              du foyer et la zone. Ce mécanisme permet d&apos;adapter l&apos;aide
              aux revenus et à la réalité des marchés locaux.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Durée de remboursement du PTZ</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>durée de remboursement</strong> du PTZ varie de 10 à
              25 ans selon les revenus du foyer. Elle comprend une <strong>période
              de différé</strong> pendant laquelle vous ne remboursez pas le PTZ
              (seuls les autres prêts sont remboursés), suivie d&apos;une
              <strong> période de remboursement</strong>. Plus vos revenus sont
              modestes, plus le différé est long : 10 ans en tranche 1, 8 ans en
              tranche 2, 2 ans en tranche 3 et aucun en tranche 4, ce qui
              allège vos mensualités totales durant les premières années. Ce
              mécanisme de différé est un avantage majeur du PTZ par rapport à
              un prêt classique.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Combiner PTZ et prêt classique</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le PTZ doit être combiné avec au moins un <strong>prêt
              complémentaire</strong>. Le montage le plus courant associe PTZ +
              prêt bancaire classique, mais vous pouvez aussi ajouter un{" "}
              <strong>prêt Action Logement</strong>, un <strong>PEL</strong> ou
              un <strong>prêt conventionné</strong>. L&apos;avantage est double :
              le PTZ réduit le montant emprunté au taux du marché, et son
              différé de remboursement allège vos mensualités initiales. Utilisez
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

import type { Metadata } from "next";
import ConversionUnites from "./ConversionUnites";
import {
  JsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieConversion from "@/components/infographics/InfographieConversion";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Conversion d'unités — Convertisseur en ligne gratuit",
  description:
    "Convertissez instantanément toutes les unités : longueur, masse, volume, température, surface, vitesse. Convertisseur gratuit, sans inscription.",
  keywords: [
    "conversion unités",
    "convertisseur unités",
    "conversion en ligne",
    "convertir mètres en pieds",
    "convertir kg en livres",
    "conversion température",
    "conversion volume",
    "convertisseur gratuit",
    "conversion métrique impérial",
  ],
  openGraph: {
    title: "Conversion d'unités — Convertisseur en ligne gratuit | BonCalcul.fr",
    description:
      "Convertissez instantanément toutes les unités : longueur, masse, volume, température, surface, vitesse. Gratuit et sans inscription.",
    url: "https://www.boncalcul.fr/outils/conversion-unites",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=conversion-unites`,
        width: 1200,
        height: 630,
        alt: "Conversion Unités — BonCalcul.fr",
      },
    ],
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/conversion-unites",
  },
};

const faqQuestions = [
  {
    question: "Comment convertir des kilomètres en miles ?",
    answer:
      "Pour convertir des kilomètres en miles, divisez la valeur en kilomètres par 1,609344. Par exemple, 10 km = 10 / 1,609344 = 6,21 miles. Inversement, pour convertir des miles en kilomètres, multipliez par 1,609344. Notre convertisseur effectue ce calcul instantanément.",
  },
  {
    question: "Quelle est la différence entre le système métrique et le système impérial ?",
    answer:
      "Le système métrique (SI) utilise des unités comme le mètre, le kilogramme et le litre, basées sur des puissances de 10. Le système impérial, utilise principalement aux États-Unis et au Royaume-Uni, emploie des pouces, pieds, livres et gallons. Le système métrique est adopte par la quasi-totalité des pays du monde.",
  },
  {
    question: "Comment convertir des degrés Fahrenheit en degrés Celsius ?",
    answer:
      "La formule est : C = (F - 32) x 5 / 9. Par exemple, 100 °F = (100 - 32) x 5 / 9 = 37,78 °C. Inversement, pour passer de Celsius à Fahrenheit : F = C x 9 / 5 + 32. La température de 0 °C correspond à 32 °F (point de congélation de l'eau).",
  },
  {
    question: "Combien de litres dans un gallon américain ?",
    answer:
      "Un gallon américain (US gallon) équivaut à environ 3,78541 litres. Attention à ne pas confondre avec le gallon impérial britannique qui vaut 4,54609 litres. Notre convertisseur utilise le gallon américain, le plus couramment recherche.",
  },
  {
    question: "Les conversions sont-elles précises sur BonCalcul.fr ?",
    answer:
      "Oui, nos facteurs de conversion sont bases sur les définitions officielles du Système international d'unités (SI). Les calculs sont effectués directement dans votre navigateur avec une précision de plusieurs décimales. Aucune donnée n'est envoyée à nos serveurs.",
  },
];

export default function PageConversionUnites() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Conversion d'unités — Convertisseur en ligne gratuit",
          description:
            "Convertissez instantanément toutes les unités : longueur, masse, volume, température, surface, vitesse. Résultat immédiat et gratuit.",
          url: "https://www.boncalcul.fr/outils/conversion-unites",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="conversion-unites"
        title={<>Convertisseur d'unités en ligne</>}
        lead={<>Convertissez instantanément longueurs, masses, volumes,
            températures, surfaces et vitesses. Gratuit, sans inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <ConversionUnites />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="conversion-unites" />

        <InfographieConversion />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la conversion d'unités</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Guide complet de la conversion d'unités
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu'est-ce que la conversion d'unités ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>conversion d'unités</strong> consiste à exprimer une même grandeur physique dans une unité différente (ex. 1 km = 1 000 m, 1 kg = 2,205 livres). Cette opération est indispensable en cuisine, en science, en ingénierie et dans la vie courante. Notre convertisseur couvre six catégories : longueur, masse, volume, température, surface et vitesse, avec des calculs instantanés directement dans votre navigateur.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les principaux systèmes d'unités</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>Système international (SI)</strong>, ou système métrique, est le standard mondial. Il repose sur le mètre, le kilogramme, le litre et le degré Celsius, avec des unités liées par des puissances de 10. Le <strong>système impérial</strong> (anglo-saxon), utilise aux États-Unis et partiellement au Royaume-Uni, emploie pouces, pieds, livres et gallons avec des facteurs de conversion non décimaux (1 pied = 12 pouces, 1 mile = 1 760 yards).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Conversions de longueur</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le rapport fondamental est <strong>1 pouce = 2,54 cm</strong> (définition exacte depuis 1959). On en derive : 1 pied = 30,48 cm, 1 yard = 91,44 cm, 1 mile = 1,609344 km. Dans l'autre sens : 1 mètre = 3,281 pieds, 1 kilomètre = 0,6214 miles. Utile pour les tailles en pouces (écrans, vêtements américains), les distances anglo-saxonnes et les spécifications techniques de produits importes.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Conversions de masse et de poids</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les rapports clés sont : <strong>1 livre = 453,592 grammes</strong> et <strong>1 once = 28,3495 grammes</strong>, soit 1 kg = environ 2,205 livres. Ces conversions sont fréquemment utilisées en cuisine (recettes américaines), en sport (poids du corps en livres) et dans le commerce international pour le poids des colis.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Conversions de température</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La température est la seule grandeur dont la conversion ne se réduit pas à une simple multiplication. Les trois échelles principales : <strong>Celsius</strong> (mondial), <strong>Fahrenheit</strong> (États-Unis), <strong>Kelvin</strong> (science). Formules : C = (F - 32) x 5/9, F = C x 9/5 + 32, K = C + 273,15. Exemple : 37 °C = 98,6 °F = 310,15 K. Le zéro absolu (0 K) correspond à -273,15 °C.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Bref historique des systèmes de mesure</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>système métrique</strong> est ne en France en 1795 pendant la Révolution, avec le mètre défini comme la dix-millionième partie du quart du méridien terrestre. Il a été adopte progressivement par la quasi-totalité des pays. Le <strong>système impérial</strong> trouve ses origines dans les unités anglaises du Moyen Âge. Seuls trois pays ne l'ont pas officiellement abandonne : les États-Unis, le Liberia et la Birmanie.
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

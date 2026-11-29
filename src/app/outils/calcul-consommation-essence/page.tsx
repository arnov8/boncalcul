import type { Metadata } from "next";
import CalculConsommationEssence from "./CalculConsommationEssence";
import {
  JsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieEssence from "@/components/infographics/InfographieEssence";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul consommation essence — Calculateur gratuit",
  description:
    "Calculez votre consommation de carburant en L/100km et estimez le coût d'un trajet en essence, diesel ou électrique. Gratuit, sans inscription.",
  keywords: [
    "calcul consommation essence",
    "consommation carburant",
    "L/100km",
    "coût trajet essence",
    "consommation voiture",
    "prix carburant",
    "calculer consommation diesel",
    "coût essence trajet",
    "économie carburant",
  ],
  openGraph: {
    title: "Calcul consommation essence — Calculateur gratuit | BonCalcul.fr",
    description:
      "Calculez votre consommation en L/100km et estimez le coût d'un trajet. Comparaison essence, diesel et électrique.",
    url: "https://www.boncalcul.fr/outils/calcul-consommation-essence",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-consommation-essence`,
        width: 1200,
        height: 630,
        alt: "Calcul Consommation Essence — BonCalcul.fr",
      },
    ],
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-consommation-essence",
  },
};

const faqQuestions = [
  {
    question: "Comment calculer sa consommation de carburant en L/100km ?",
    answer:
      "Pour calculer votre consommation, divisez le volume de carburant consomme (en litres) par la distance parcourue (en km), puis multipliez par 100. Par exemple, si vous avez consomme 45 litres pour 600 km : (45 / 600) x 100 = 7,5 L/100km.",
  },
  {
    question: "Quelle est la consommation moyenne d'une voiture en France ?",
    answer:
      "En France, la consommation moyenne d'une voiture essence est d'environ 7 à 8 L/100km, et d'environ 5 à 6 L/100km pour un diesel. Les véhicules hybrides consomment en moyenne 4 à 5 L/100km, tandis qu'un véhicule électrique consomme environ 15 à 20 kWh/100km.",
  },
  {
    question: "Comment calculer le coût d'un trajet en voiture ?",
    answer:
      "Multipliez la distance du trajet (en km) par votre consommation (en L/100km), puis divisez par 100 pour obtenir le nombre de litres nécessaires. Multipliez ensuite par le prix au litre. Exemple : 300 km x 7 L/100km / 100 = 21 litres, soit 21 x 1,75 € = 36,75 €.",
  },
  {
    question: "Essence ou diesel : lequel consomme le moins ?",
    answer:
      "Un moteur diesel consomme en moyenne 15 à 20 % de moins qu'un moteur essence équivalent. Cependant, le prix du diesel est désormais proche de celui de l'essence. L'avantage économique du diesel se retrouve principalement sur les gros rouleurs (plus de 20 000 km/an).",
  },
  {
    question: "Quels sont les facteurs qui influencent la consommation ?",
    answer:
      "Les principaux facteurs sont : le style de conduite (conduite agressive = +20 à 40 %), la vitesse (130 km/h consomme environ 20 % de plus que 110 km/h), le poids du véhicule et son chargement, la pression des pneus, l'utilisation de la climatisation (+10 à 15 %), et le type de trajet (ville vs autoroute).",
  },
];

export default function PageCalculConsommationEssence() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul consommation essence — Calculateur gratuit",
          description:
            "Calculez votre consommation de carburant en L/100km et estimez le coût d'un trajet en essence, diesel ou électrique.",
          url: "https://www.boncalcul.fr/outils/calcul-consommation-essence",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-consommation-essence"
        title={<>Calcul de consommation d&apos;essence</>}
        lead={<>Calculez votre consommation en L/100km ou estimez le coût d&apos;un
            trajet en quelques clics. Gratuit, sans inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <CalculConsommationEssence />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-consommation-essence" />

        <InfographieEssence />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la consommation de carburant</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur la consommation de carburant
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment calculer sa consommation de carburant ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>consommation de carburant</strong> s&apos;exprime en <strong>L/100km</strong> en France et en Europe. La formule : <strong>Consommation = (Litres consommés / Distance en km) x 100</strong>. Pour un résultat fiable, faites le calcul sur un plein complet : remplissez le réservoir, notez le kilométrage, puis relevez les litres ajoutés et le compteur au plein suivant.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que le L/100km ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>litre aux 100 kilomètres</strong> est l&apos;unité standard en Europe. Plus le chiffre est bas, plus le véhicule est économe. Repères : <strong>moins de 5 L/100km</strong> (citadine diesel, hybride), <strong>5 à 7</strong> (berline diesel, citadine essence), <strong>7 à 9</strong> (berline essence, petit SUV), <strong>plus de 9</strong> (gros SUV, sportive). Les valeurs constructeur (norme WLTP) sont généralement 10 à 20 % inférieures à la consommation réelle.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Conseils pour réduire sa consommation</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Conduite souple</strong> : jusqu&apos;a 20 % d&apos;économie en évitant accélérations brutales et freinages tardifs. <strong>Vitesse modérée</strong> : 110 km/h au lieu de 130 réduit la consommation de 20 %. <strong>Pression des pneus</strong> : -0,5 bar = +2,4 % de consommation. <strong>Climatisation</strong> : +10 à 15 %, à limiter en ville. <strong>Poids</strong> : 100 kg supplémentaires = +5 %. <strong>Entretien</strong> : filtres, bougies et huile adaptes évitent 5 à 10 % de surconsommation.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Diesel, essence ou électrique ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Comparaison pour un véhicule segment C (15 000 km/an) : <strong>Essence</strong> 7 L/100km à 1,75 &euro;/L = <strong>0,123 &euro;/km</strong> (1 838 &euro;/an). <strong>Diesel</strong> 5,5 L/100km à 1,70 &euro;/L = <strong>0,094 &euro;/km</strong> (1 403 &euro;/an). <strong>Électrique</strong> 17 kWh/100km à 0,25 &euro;/kWh = <strong>0,043 &euro;/km</strong> (638 &euro;/an). <strong>Hybride</strong> 4,5 L/100km = <strong>0,079 &euro;/km</strong>. Pensez aussi à l&apos;assurance, l&apos;entretien, la décote et les restrictions ZFE.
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

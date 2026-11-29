import type { Metadata } from "next";
import CoutKmVoiture from "./CoutKmVoiture";
import {
  JsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieCoutKm from "@/components/infographics/InfographieCoutKm";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Coût au kilomètre voiture — Calculateur gratuit",
  description:
    "Calculez le coût réel au kilomètre de votre voiture : carburant, assurance, entretien, décote, contrôle technique. Simulateur gratuit et complet.",
  keywords: [
    "coût km voiture",
    "coût au kilomètre",
    "prix de revient voiture",
    "coût réel voiture",
    "budget voiture",
    "coût entretien voiture",
    "coût carburant km",
    "amortissement voiture",
    "calcul coût voiture",
    "prix kilomètre voiture",
  ],
  openGraph: {
    title: "Coût au kilomètre voiture — Calculateur gratuit | BonCalcul.fr",
    description:
      "Calculez le coût réel au kilomètre de votre voiture en incluant tous les postes de dépenses : carburant, assurance, entretien, décote et contrôle technique.",
    url: "https://www.boncalcul.fr/outils/cout-km-voiture",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=cout-km-voiture`,
        width: 1200,
        height: 630,
        alt: "Coût Km Voiture — BonCalcul.fr",
      },
    ],
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/cout-km-voiture",
  },
};

const faqQuestions = [
  {
    question: "Comment calculer le coût au kilomètre de ma voiture ?",
    answer:
      "Pour calculer le coût réel au kilomètre, additionnez toutes les dépenses annuelles liées à votre véhicule (carburant, assurance, entretien, décote, contrôle technique) puis divisez le total par le nombre de kilomètres parcourus dans l'année. Par exemple, pour 6 000 € de frais annuels et 15 000 km parcourus : 6 000 / 15 000 = 0,40 € par kilomètre.",
  },
  {
    question: "Quel est le coût moyen au kilomètre d'une voiture en France ?",
    answer:
      "En France, le coût moyen au kilomètre d'une voiture se situe entre 0,30 € et 0,60 € selon le type de véhicule, son âge et le kilométrage annuel. Une citadine récente coûte environ 0,30 à 0,40 €/km, tandis qu'un SUV ou une berline haut de gamme peut dépasser 0,50 €/km. L'Automobile Club Association (ACA) publie chaque année un barème de référence.",
  },
  {
    question: "Quels postes de dépenses inclure dans le calcul du coût au km ?",
    answer:
      "Un calcul complet doit inclure : le carburant (ou l'électricité), l'assurance auto, l'entretien courant (vidange, pneus, freins, filtres), le contrôle technique, la décote du véhicule (perte de valeur annuelle), et éventuellement le stationnement, le péage et le financement (crédit auto). Le carburant et la décote sont généralement les deux postes les plus importants.",
  },
  {
    question: "La voiture est-elle plus chère que les transports en commun ?",
    answer:
      "Dans la plupart des cas, oui. Un abonnement Navigo en Île-de-France coûte environ 86 € par mois (soit environ 1 030 € par an), alors que le coût annuel d'une voiture dépasse souvent 4 000 à 6 000 €. Cependant, en zone rurale ou l'offre de transports en commun est limitée, la voiture reste souvent indispensable. Le covoiturage et l'autopartage permettent de réduire significativement le coût au kilomètre.",
  },
  {
    question: "Les calculs de coût au kilomètre sont-ils fiables sur BonCalcul.fr ?",
    answer:
      "Notre simulateur utilise les formules de calcul standard et vous permet de personnaliser chaque poste de dépense selon votre situation réelle. Les calculs sont effectués intégralement dans votre navigateur, aucune donnée n'est envoyée à nos serveurs. Les résultats sont indicatifs et donnent une estimation réaliste de votre budget automobile.",
  },
];

export default function PageCoutKmVoiture() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Coût au kilomètre voiture — Calculateur gratuit",
          description:
            "Calculez le coût réel au kilomètre de votre voiture : carburant, assurance, entretien, décote, contrôle technique. Simulateur gratuit et complet.",
          url: "https://www.boncalcul.fr/outils/cout-km-voiture",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="cout-km-voiture"
        title={<>Coût au kilomètre voiture</>}
        lead={<>Calculez le coût réel de chaque kilomètre parcouru en incluant
            carburant, assurance, entretien, décote et contrôle technique.
            Gratuit, sans inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <CoutKmVoiture />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="cout-km-voiture" />

        <InfographieCoutKm />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le coût au kilomètre</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Comprendre le coût réel au kilomètre de votre voiture
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que le coût réel au kilomètre ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>coût au kilomètre</strong> englobe l&apos;ensemble des frais liés à un véhicule : carburant, assurance, entretien, <strong>décote</strong>, contrôle technique, stationnement et péages. Selon l&apos;Automobile Club Association, le coût moyen annuel dépasse 6 000 euros pour un véhicule de gamme moyenne parcourant 15 000 km/an, soit <strong>0,35 à 0,50 &euro;/km</strong> selon le modèle et la motorisation.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les principaux postes de dépenses</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Carburant</strong> : 20 à 30 % du coût total. À 7 L/100km et 1,75 &euro;/L, comptez 0,12 &euro;/km soit ~1 838 &euro;/an. <strong>Assurance</strong> : obligatoire, entre 400 et 900 &euro;/an selon le profil et les garanties. <strong>Entretien</strong> : 800 à 1 500 &euro;/an (vidange, freins, pneus), +30 % après 8 ans. <strong>Contrôle technique</strong> : 70 à 90 &euro; tous les 2 ans. <strong>Décote</strong> : poste souvent le plus important, un véhicule neuf perd 20 à 25 % la première année puis 10 à 15 % par la suite.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Voiture vs transports en commun</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              En milieu urbain, les transports en commun sont presque toujours plus économiques : 360 à 1 030 &euro;/an contre 4 000 à 7 000 &euro; pour une voiture. Vélo, trottinette électrique et autopartage sont aussi des alternatives compétitives. En zone rurale, la voiture reste souvent indispensable. Pour réduire le coût : <strong>eco-conduite</strong> (-15 %), covoiturage, véhicule adapte, entretien préventif et comparaison d&apos;assurance annuelle.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Véhicule électrique : quel coût au kilomètre ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les véhicules électriques affichent un <strong>coût énergétique</strong> nettement inférieur : environ 2 à 3 &euro;/100km contre 8 à 12 &euro; en thermique. L&apos;entretien est aussi réduit (pas de vidange, moins d&apos;usure des freins grâce au freinage regeneratif). Cependant, le prix d&apos;achat plus élevé et la dépréciation de la batterie doivent être pris en compte. Sur la durée de vie, le coût total peut être équivalent ou inférieur à un modèle thermique comparable, surtout avec les aides à l&apos;achat.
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

import type { Metadata } from "next";
import Link from "next/link";
import SimulateurDpe2027 from "./SimulateurDpe2027";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const SLUG = "simulateur-dpe-2027";
const PAGE_URL = `https://www.boncalcul.fr/outils/${SLUG}`;

export const metadata: Metadata = {
  title: "Simulateur DPE 2027 — Nouvelle étiquette avec le coefficient 1,7",
  description:
    "Électricité comptée 1,7 au lieu de 1,9 dès le 1er janvier 2027 : recalculez l'étiquette de votre DPE (énergie et climat, petites surfaces) et vérifiez les dates d'interdiction de location.",
  keywords: [
    "simulateur DPE 2027",
    "DPE coefficient 1,7",
    "nouveau calcul DPE",
    "coefficient conversion électricité DPE",
    "étiquette DPE",
    "passoire thermique",
    "DPE petite surface",
    "interdiction location DPE F 2028",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Simulateur DPE 2027 — Coefficient électricité 1,7 | BonCalcul.fr",
    description:
      "Recalcul indicatif de l'étiquette DPE avec le facteur de conversion de l'électricité ramené à 1,7 au 1er janvier 2027.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=${SLUG}`,
        width: 1200,
        height: 630,
        alt: "Simulateur DPE 2027 — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Qu'est-ce qui change dans le DPE au 1er janvier 2027 ?",
    answer:
      "Le facteur de conversion de l'électricité en énergie primaire passe de 1,9 à 1,7 (arrêté du 19 août 2026). Chaque kWh d'électricité consommé pèse donc moins lourd dans l'étiquette énergie. Les autres énergies (gaz, fioul, bois, réseau de chaleur) gardent un facteur de 1, et les seuils des classes A à G ne changent pas.",
  },
  {
    question: "Mon logement va-t-il gagner une classe ?",
    answer:
      "Seulement si la baisse de sa consommation d'énergie primaire lui fait franchir un seuil, et si l'étiquette climat ne le retient pas. Les logements chauffés à l'électricité (radiateurs, pompe à chaleur, chauffe-eau électrique) en profitent le plus. Selon le ministère, aucun logement ne verra son étiquette se dégrader.",
  },
  {
    question: "Faut-il refaire son DPE en 2027 ?",
    answer:
      "Non. Les DPE réalisés jusqu'au 31 décembre 2026 restent valables. À partir du 1er janvier 2027, leur propriétaire pourra télécharger gratuitement une attestation de nouvelle étiquette sur l'Observatoire DPE-Audit de l'Ademe, sans nouvelle visite du diagnostiqueur. Cette attestation a la même durée de validité que le DPE d'origine.",
  },
  {
    question: "Pourquoi mon étiquette ne bouge-t-elle pas alors que je me chauffe à l'électricité ?",
    answer:
      "Soit la baisse ne suffit pas à passer sous le seuil de la classe supérieure, soit c'est l'étiquette climat qui fixe votre classe. Le DPE retient en effet la moins bonne des deux étiquettes, et les émissions de gaz à effet de serre ne dépendent pas du facteur de conversion.",
  },
  {
    question: "Les petits logements ont-ils des seuils différents ?",
    answer:
      "Oui. Depuis le 1er juillet 2024, les logements dont la surface de référence ne dépasse pas 40 m² ont des seuils relevés, d'autant plus que la surface est petite (par exemple, la classe G commence à 476 kWh/m²/an pour 20 m², contre 420 au-delà de 40 m²). Le simulateur les applique automatiquement.",
  },
  {
    question: "Quand un logement F ou E ne pourra-t-il plus être loué ?",
    answer:
      "En métropole, un logement doit être classé au moins F depuis le 1er janvier 2025 (les G sont exclus), au moins E à partir du 1er janvier 2028 et au moins D à partir du 1er janvier 2034. Ces exigences s'appliquent aux nouveaux baux et aux baux renouvelés ou tacitement reconduits à partir de chaque date. Les meublés de tourisme ne sont pas concernés.",
  },
  {
    question: "Le résultat du simulateur a-t-il une valeur officielle ?",
    answer:
      "Non. Il recalcule l'étiquette à partir des chiffres que vous saisissez, avec les règles officielles de classement. Seuls le DPE établi par un diagnostiqueur certifié et l'attestation de l'Ademe font foi, notamment pour vendre, louer ou demander une aide.",
  },
];

export default function PageSimulateurDpe2027() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur DPE 2027",
          description:
            "Recalcul indicatif de l'étiquette DPE avec le facteur de conversion de l'électricité de 1,7 applicable au 1er janvier 2027.",
          url: PAGE_URL,
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug={SLUG}
        title={<>Simulateur DPE 2027 : votre nouvelle étiquette</>}
        lead={
          <>
            Au 1er janvier 2027, l&apos;électricité comptera 1,7 au lieu de 1,9 dans le calcul du DPE. Saisissez les
            chiffres de votre diagnostic pour voir si votre logement change de classe.
          </>
        }
      />

      <section className="max-w-4xl mx-auto px-4 pb-10">
        <SimulateurDpe2027 />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug={SLUG} />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le DPE 2027</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">Comprendre le nouveau calcul du DPE</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Énergie finale, énergie primaire</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le DPE estime d&apos;abord l&apos;<strong>énergie finale</strong> consommée pour cinq usages : chauffage,
              eau chaude, refroidissement, éclairage et auxiliaires. Il la convertit ensuite en{" "}
              <strong>énergie primaire</strong> : chaque kWh d&apos;électricité est multiplié par un facteur qui
              représente les pertes de production et de transport, les autres énergies comptent pour 1. Ce facteur
              valait 2,3 jusqu&apos;à fin 2025, vaut 1,9 depuis le 1er janvier 2026 et passera à{" "}
              <strong>1,7 le 1er janvier 2027</strong>. Le ministère donne l&apos;exemple d&apos;un logement tout
              électrique consommant 100 kWh/m² d&apos;énergie finale : 230 kWh/m² d&apos;énergie primaire avec 2,3,
              190 avec 1,9 ; ce sera 170 avec 1,7.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le double seuil énergie et climat</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;étiquette finale est la <strong>moins bonne</strong> de deux classes : la classe énergie (énergie
              primaire par m² et par an) et la classe climat (kg de CO₂ par m² et par an). Au-delà de 40 m², les seuils
              sont de 70, 110, 180, 250, 330 et 420 kWh/m²/an pour passer de A à G, et de 6, 11, 30, 50, 70 et
              100 kg CO₂/m²/an. Les deux valeurs sont arrondies à l&apos;entier inférieur et une classe est atteinte
              quand on reste strictement sous son seuil. Le nouveau coefficient ne touche que la classe énergie : un
              logement chauffé au fioul ou au gaz, souvent pénalisé par ses émissions, ne gagne rien ou presque.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Trois exemples chiffrés</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Studio de 20 m²</strong> tout électrique, 4 400 kWh/an et 300 kg CO₂/an : 418 kWh/m² en 2026
              (classe F, le seuil de G étant à 476 pour cette surface), 374 en 2027, soit la classe{" "}
              <strong>E</strong>. <strong>Appartement de 60 m²</strong> tout électrique, 8 500 kWh/an et 500 kg CO₂/an (classe climat B) : 269 kWh/m²
              (E) en 2026, 240 (<strong>D</strong>) en 2027. <strong>Logement de 70 m² au gaz</strong>, 15 000 kWh de
              gaz et 2 500 kWh d&apos;électricité, 3 400 kg CO₂/an : 282 puis 275 kWh/m², il reste en{" "}
              <strong>E</strong>, et sa classe climat (D) ne bouge pas.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Petites surfaces et montagne</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour une surface de référence de 40 m² ou moins, l&apos;arrêté fixe un seuil par mètre carré, de 8 à
              40 m², avec une interpolation entre deux lignes : à 8 m² et moins, la classe G ne commence qu&apos;à
              739 kWh/m²/an ou 122 kg CO₂/m²/an. Au-dessus de 800 m d&apos;altitude, en zones H1b, H1c et H2d, les
              seuils des classes E et F sont relevés (390 et 500 kWh/m²/an au-delà de 40 m²). La surface de référence
              est la surface habitable, augmentée des vérandas et locaux chauffés d&apos;au moins 1,80 m de hauteur.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Louer : le calendrier à connaître</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              En métropole, un logement classé <strong>G</strong> ne peut plus être loué depuis le 1er janvier 2025.
              Ce sera le cas des logements <strong>F</strong> au 1er janvier 2028 et des logements <strong>E</strong>{" "}
              au 1er janvier 2034, pour tout nouveau bail, renouvellement ou reconduction tacite. Les loyers des
              logements F et G sont en outre gelés : vérifiez ce que cela change pour votre bail avec le{" "}
              <Link href="/outils/calcul-revision-loyer-irl" className="text-blue-600 underline">
                calcul de révision de loyer
              </Link>
              . Un gain de classe en 2027 peut donc rouvrir la location d&apos;un bien ou sa révision de loyer.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Et ensuite ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Si votre estimation annonce un gain de classe, téléchargez l&apos;attestation de nouvelle étiquette sur
              l&apos;Observatoire DPE-Audit de l&apos;Ademe à partir du 1er janvier 2027 : elle remplace l&apos;étiquette
              de votre DPE. Un DPE réalisé entre le 1er janvier 2018 et le 30 juin 2021 n&apos;est plus valable depuis
              le 1er janvier 2025 : il faut le refaire. Vous préparez un achat ou un investissement ? Estimez aussi les{" "}
              <Link href="/outils/calcul-frais-de-notaire" className="text-blue-600 underline">
                frais de notaire
              </Link>{" "}
              et la{" "}
              <Link href="/outils/calcul-rentabilite-locative" className="text-blue-600 underline">
                rentabilité locative
              </Link>{" "}
              du bien. Par ailleurs, un arrêté du 11 juin 2026 ajoutera au 1er janvier 2027 une mention « A0 » pour
              certains logements à émissions nulles, sans modifier les seuils des classes A à G.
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

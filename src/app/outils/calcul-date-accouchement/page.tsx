import type { Metadata } from "next";
import CalculDateAccouchement from "./CalculDateAccouchement";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieAccouchement from "@/components/infographics/InfographieAccouchement";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul date d'accouchement — Date prévue gratuit",
  description:
    "Calculez votre date prévue d'accouchement (DPA) gratuitement. Entrez la date de vos dernières règles ou la date de conception pour connaître votre terme, votre semaine de grossesse et votre trimestre.",
  keywords: [
    "calcul date accouchement",
    "date prévue accouchement",
    "DPA",
    "calculateur grossesse",
    "semaine aménorrhée",
    "date terme grossesse",
    "règle de Naegele",
    "calendrier grossesse",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-date-accouchement",
  },
  openGraph: {
    title:
      "Calcul date d'accouchement — Date prévue gratuit | BonCalcul.fr",
    description:
      "Calculez votre date prévue d'accouchement instantanément. Gratuit, sans inscription.",
    url: "https://www.boncalcul.fr/outils/calcul-date-accouchement",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-date-accouchement`,
        width: 1200,
        height: 630,
        alt: "Calcul Date Accouchement — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment calculer sa date d'accouchement ?",
    answer:
      "La méthode la plus courante est la règle de Naegele : on ajoute 280 jours (40 semaines) à la date du premier jour de vos dernières règles (DDR). Si vous connaissez votre date de conception, ajoutez 266 jours (38 semaines). Ces deux méthodes donnent la même date prévue d'accouchement (DPA), car on considere que l'ovulation a lieu environ 14 jours après le début des règles.",
  },
  {
    question: "Quelle est la différence entre semaines d'aménorrhée et semaines de grossesse ?",
    answer:
      "Les semaines d'aménorrhée (SA) se comptent à partir du premier jour des dernières règles, tandis que les semaines de grossesse (SG) se comptent à partir de la date de conception. Il y a donc environ 2 semaines de différence : 40 SA correspondent à 38 SG. En France, les professionnels de santé utilisent principalement les semaines d'aménorrhée.",
  },
  {
    question: "La date prévue d'accouchement est-elle fiable ?",
    answer:
      "La DPA est une estimation. Seulement 4 à 5 % des bébés naissent exactement à la date prévue. La plupart des naissances ont lieu entre 37 et 42 semaines d'aménorrhée. L'échographie du premier trimestre (entre 11 et 14 SA) permet d'affiner la date de terme avec une précision de plus ou moins 3 à 5 jours.",
  },
  {
    question: "Qu'est-ce que la règle de Naegele ?",
    answer:
      "La règle de Naegele est la formule médicale de référence pour calculer la date prévue d'accouchement. Elle consiste à ajouter 280 jours (soit 40 semaines ou 9 mois et 7 jours) à la date du premier jour des dernières règles. Cette méthode suppose un cycle menstruel régulier de 28 jours. Elle a été établie au XIXe siècle par le gynécologue allemand Franz Karl Naegele. En France, le terme retenu par convention est 41 semaines d'aménorrhée, soit 7 jours après la date de Naegele.",
  },
  {
    question: "À partir de quand le bébé est-il considéré à terme ?",
    answer:
      "Un bébé est considéré à terme à partir de 37 semaines d'aménorrhée (SA). Entre 37 et 41 SA, on parle de grossesse à terme. À partir de 41 SA, une surveillance fœtale toutes les 48 heures est recommandée par la HAS. En l'absence d'accouchement à 41 SA et 6 jours, un déclenchement est recommandé ; il peut être proposé dès 41 SA si le col est favorable.",
  },
];

export default function PageCalculDateAccouchement() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul date d'accouchement — Date prévue gratuit",
          description:
            "Calculez votre date prévue d'accouchement (DPA) gratuitement à partir de la date de vos dernières règles ou de la date de conception.",
          url: "https://www.boncalcul.fr/outils/calcul-date-accouchement",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-date-accouchement"
        title={<>Calcul de la date d&apos;accouchement{" "}
            <span className="text-blue-600">gratuit</span></>}
        lead={<>Estimez votre date prévue d&apos;accouchement (DPA), votre semaine
            de grossesse et votre trimestre en quelques secondes.</>}
      />

      {/* Calculator */}
      <section className="max-w-3xl mx-auto px-4 -mt-4 relative z-10">
        <CalculDateAccouchement />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-date-accouchement" />

        <InfographieAccouchement />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la date d&apos;accouchement</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur le calcul de la date d&apos;accouchement
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment est calculée la date prévue d&apos;accouchement ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>date prévue d&apos;accouchement</strong> (DPA) est calculée selon la <strong>règle de Naegele</strong> : on ajoute <strong>280 jours (40 semaines)</strong> à la date du premier jour des dernières règles (DDR), en supposant un cycle de 28 jours. Si vous connaissez votre <strong>date de conception</strong>, ajoutez <strong>266 jours (38 semaines)</strong>. Les deux méthodes aboutissent au même résultat, les 14 jours de différence correspondant au délai règles-ovulation.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les trois trimestres de la grossesse</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Premier trimestre (1 à 14 SA)</strong> : formation des organes (organogenèse), échographie de datation entre 11 et 14 SA avec dépistage de la trisomie 21. <strong>Deuxième trimestre (15 à 28 SA)</strong> : croissance rapide, mouvements perceptibles, échographie morphologique vers 22 SA. <strong>Troisième trimestre (29 à 41 SA)</strong> : prise de poids et préparation à la naissance, échographie de croissance vers 32 SA. À partir de 37 SA, le bébé est considéré à terme.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Aménorrhée ou date de conception : quelle différence ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les <strong>semaines d&apos;aménorrhée</strong> (SA) se comptent depuis le premier jour des dernières règles (méthode utilisée par les médecins en France). Les <strong>semaines de grossesse</strong> (SG) se comptent depuis la conception, environ 14 jours après. La correspondance est simple : <strong>SA = SG + 2 semaines</strong>. Ainsi, 40 SA équivaut à 38 semaines de grossesse effective. Notre calculateur affiche les deux valeurs.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Quelle est la fiabilité du calcul ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La DPA est une <strong>estimation statistique</strong> : seulement 4 à 5 % des bébés naissent exactement à la date prévue. La majorité des accouchements surviennent dans une fenêtre de <strong>plus ou moins 2 semaines</strong> (38 à 42 SA). La précision dépend de la régularité de vos cycles, de la certitude de la date de conception et des caractéristiques individuelles de chaque grossesse.
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">Le rôle essentiel de l&apos;échographie</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;échographie du <strong>premier trimestre</strong> (11 à 14 SA) est le moyen le plus fiable pour dater une grossesse. En mesurant la longueur cranio-caudale (LCC), le médecin détermine l&apos;âge gestationnel avec une précision de <strong>plus ou moins 3 à 5 jours</strong>. Si l&apos;écart avec la date calculée dépasse 5 jours, c&apos;est la date échographique qui fait référence. Notre calculateur reste un outil d&apos;estimation ; seul votre médecin ou sage-femme peut confirmer votre date de terme.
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

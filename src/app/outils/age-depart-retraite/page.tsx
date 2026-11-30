import type { Metadata } from "next";
import Link from "next/link";
import AgeDepartRetraite from "./AgeDepartRetraite";
import { GENERATIONS } from "../simulateur-retraite/generations";
import { formatAgeMois } from "./calcul";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const SLUG = "age-depart-retraite";
const URL = `https://www.boncalcul.fr/outils/${SLUG}`;

export const metadata: Metadata = {
  title: "Âge de départ à la retraite 2026 — Calcul selon votre date de naissance",
  description:
    "Âge légal, trimestres requis, taux plein et décote selon votre date de naissance, avec les règles en vigueur depuis la suspension de la réforme (LFSS 2026). Calcul gratuit et instantané.",
  keywords: [
    "âge de départ à la retraite",
    "âge légal retraite",
    "calcul âge retraite",
    "trimestres retraite taux plein",
    "suspension réforme retraites",
    "décote retraite",
    "retraite 62 ans et 9 mois",
    "retraite à 64 ans génération",
  ],
  openGraph: {
    title: "Âge de départ à la retraite — Calcul par date de naissance | BonCalcul.fr",
    description:
      "Âge légal, trimestres requis, taux plein et décote après la suspension de la réforme de 2023.",
    url: URL,
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=${SLUG}`,
        width: 1200,
        height: 630,
        alt: "Âge de départ à la retraite — BonCalcul.fr",
      },
    ],
  },
  alternates: { canonical: URL },
};

const faqQuestions = [
  {
    question: "Quel est l'âge légal de départ à la retraite ?",
    answer:
      "Il dépend de la date de naissance : 62 ans jusqu'à la génération née en août 1961, 62 ans et 3 mois de septembre à décembre 1961, 62 ans et 6 mois en 1962, 62 ans et 9 mois du 1er janvier 1963 au 31 mars 1965, 63 ans d'avril à décembre 1965, 63 ans et 3 mois en 1966, 63 ans et 6 mois en 1967, 63 ans et 9 mois en 1968, puis 64 ans à partir du 1er janvier 1969. Ces âges s'appliquent aux retraites prenant effet depuis le 1er septembre 2026.",
  },
  {
    question: "Qu'a changé la suspension de la réforme des retraites ?",
    answer:
      "La loi de financement de la Sécurité sociale pour 2026 (loi n° 2025-1403 du 30 décembre 2025) suspend jusqu'en 2028 le relèvement de l'âge et de la durée d'assurance prévus par la réforme de 2023. À partir du 1er septembre 2026, une personne née en 1964 peut partir à 62 ans et 9 mois avec 170 trimestres, au lieu de 63 ans et 171 trimestres ; une personne née en 1968 part à 63 ans et 9 mois au lieu de 64 ans. L'âge de 64 ans ne concerne plus que les personnes nées à partir de 1969.",
  },
  {
    question: "Combien de trimestres faut-il pour une retraite à taux plein ?",
    answer:
      "167 trimestres pour les personnes nées de 1958 à 1960, 168 de janvier à août 1961, 169 de septembre 1961 à fin 1962, 170 du 1er janvier 1963 au 31 mars 1965, 171 d'avril à décembre 1965 et 172 trimestres (43 ans) à partir de 1966. Tous les régimes de base sont additionnés pour vérifier ce nombre.",
  },
  {
    question: "Comment est calculée la décote ?",
    answer:
      "Si vous partez avant 67 ans sans avoir tous vos trimestres, le taux de 50 % de la pension de base est réduit de 0,625 point par trimestre manquant. On retient le plus petit des deux nombres : trimestres restant jusqu'à vos 67 ans, ou trimestres manquants pour la durée requise, avec un maximum de 20. Exemple officiel : né le 1er juillet 1964, départ à 63 ans avec 159 trimestres ; il manque 16 trimestres jusqu'à 67 ans et 11 pour atteindre 170 : 11 sont retenus, le taux tombe à 43,125 %.",
  },
  {
    question: "À quel âge a-t-on le taux plein sans condition de trimestres ?",
    answer:
      "À 67 ans, quel que soit le nombre de trimestres : aucune décote n'est appliquée. La pension reste toutefois calculée au prorata de la durée d'assurance : avec 158 trimestres sur 170 requis, elle vaut 158/170e d'une pension complète.",
  },
  {
    question: "Peut-on partir avant l'âge légal ?",
    answer:
      "Oui, dans des cas précis et sous conditions : carrière longue (début d'activité avant 16, 18, 20 ou 21 ans), travail en situation de handicap, incapacité permanente à la suite d'un accident du travail ou d'une maladie professionnelle, inaptitude au travail ou exposition à l'amiante. Pour la carrière longue, il faut notamment 5 trimestres en tout début d'activité (4 si vous êtes né entre le 1er octobre et le 31 décembre) et un nombre minimal de trimestres cotisés.",
  },
  {
    question: "Où trouver son nombre de trimestres ?",
    answer:
      "Sur votre relevé de carrière, dans votre compte retraite du site officiel info-retraite.fr. Il récapitule toutes vos périodes, tous régimes confondus, et permet de simuler votre retraite à différents âges. À partir de 55 ans, vous pouvez y signaler une anomalie (emploi manquant, période oubliée) pour la faire corriger.",
  },
];

const lien = "font-medium text-blue-600 hover:underline";

export default function PageAgeDepartRetraite() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul de l'âge de départ à la retraite",
          description:
            "Âge légal, trimestres requis, taux plein et décote selon la date de naissance, après la suspension de la réforme des retraites.",
          url: URL,
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug={SLUG}
        title={<>À quel âge pouvez-vous partir à la retraite ?</>}
        lead={
          <>
            Âge légal, trimestres requis, taux plein et décote selon votre date de naissance, avec les règles en vigueur
            depuis la suspension de la réforme de 2023.
          </>
        }
      />

      <section className="max-w-3xl mx-auto px-4 py-10">
        <AgeDepartRetraite />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug={SLUG} />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur l&apos;âge de départ</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">Âge légal, durée d&apos;assurance et décote</h2>

        <div className="card p-6 mb-5">
          <h3 className="font-bold text-gray-800 mb-3">Le tableau par génération</h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Applicable aux retraites qui prennent effet depuis le 1er septembre 2026 (régime général des salariés du secteur privé).
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-600">
                  <th className="text-left py-2 px-2 font-semibold">Vous êtes né</th>
                  <th className="text-right py-2 px-2 font-semibold">Âge légal</th>
                  <th className="text-right py-2 px-2 font-semibold">Trimestres requis</th>
                </tr>
              </thead>
              <tbody>
                {GENERATIONS.map((g) => (
                  <tr key={g.du} className="border-b border-gray-100">
                    <td className="py-2 px-2 text-gray-800">
                      {g.au === null
                        ? `à partir du ${fmtJour(g.du)}`
                        : `du ${fmtJour(g.du)} au ${fmtJour(g.au)}`}
                    </td>
                    <td className="py-2 px-2 text-right text-gray-800 whitespace-nowrap">{formatAgeMois(g.ageLegalMois)}</td>
                    <td className="py-2 px-2 text-right text-gray-800">{g.trimestresRequis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Deux conditions, deux âges</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;âge légal est le premier jour où vous pouvez demander votre retraite ; il ne garantit pas une pension
              complète. Le taux plein de 50 % s&apos;obtient soit en réunissant la durée d&apos;assurance exigée pour votre
              génération, soit en attendant 67 ans. Entre les deux, chaque trimestre manquant coûte 0,625 point de taux,
              c&apos;est-à-dire 1,25 % de pension de base. C&apos;est pourquoi le calcul
              compare toujours votre âge de départ avec ces deux repères.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Exemple : né en 1964, départ à 65 ans</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Avec 158 trimestres sur les 170 requis, il en manque 12 pour la durée, mais seulement 8 jusqu&apos;aux 67 ans :
              8 trimestres sont retenus et le taux passe de 50 % à 45 %. Pour un revenu annuel moyen de 38 400 €, la
              pension de base vaut 38 400 × 45 % × 158/170 = 16 060,24 € par an, soit 1 338,35 € brut par mois, contre
              1 487,06 € en attendant 67 ans (exemple de service-public.fr). Partir à 66 ans réduirait la décote à 4
              trimestres.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les trimestres qui comptent</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La durée d&apos;assurance additionne les trimestres cotisés et ceux assimilés : maladie, maternité,
              chômage, invalidité, service national, ainsi que les trimestres accordés pour les enfants. Une
              année ne peut jamais valider plus de 4 trimestres, ce que suppose la projection du simulateur pour les années
              restant à travailler. Un trimestre n&apos;est validé qu&apos;au-delà d&apos;un certain montant de salaire,
              revalorisé chaque année : votre relevé de carrière reste la référence.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Carrière longue et autres départs anticipés</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les assurés qui ont commencé à travailler avant 21 ans peuvent partir plus tôt s&apos;ils réunissent un nombre
              minimal de trimestres cotisés, dont 5 en tout début d&apos;activité. Pendant la suspension, ces conditions
              sont assouplies pour les générations 1964 à 1968. Le handicap, l&apos;incapacité permanente d&apos;origine
              professionnelle, l&apos;inaptitude et l&apos;exposition à l&apos;amiante ouvrent d&apos;autres possibilités.
              Le simulateur signale ces pistes sans pouvoir trancher : l&apos;attestation se demande sur
              lassuranceretraite.fr.
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">Et le montant de la pension ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Cet outil répond à la question « quand ». Pour une estimation du montant (pension de base et complémentaire),
              utilisez notre{" "}
              <Link href="/outils/simulateur-retraite" className={lien}>
                simulateur de pension de retraite
              </Link>
              , qui s&apos;appuie sur le même tableau par génération. Pour connaître votre âge exact à une date donnée, le{" "}
              <Link href="/outils/calcul-age" className={lien}>
                calcul d&apos;âge
              </Link>{" "}
              suffit. La retraite complémentaire Agirc-Arrco peut, elle aussi, être réduite ou majorée selon l&apos;âge de
              départ, avec ses propres règles. Pour déposer votre demande (en ligne, 4 à 6 mois avant la date choisie),
              suivez le guide BonneDémarche{" "}
              <a
                href="https://www.bonnedemarche.fr/demarches/demander-retraite"
                className={lien}
                target="_blank"
                rel="noopener"
              >
                pour demander sa retraite
              </a>
              .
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

function fmtJour(iso: string) {
  return new Date(`${iso}T12:00:00Z`)
    .toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .replace(/^1 /, "1er ");
}

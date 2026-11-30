import type { Metadata } from "next";
import Link from "next/link";
import CalculRevisionLoyer from "./CalculRevisionLoyer";
import { IRL, libelleTrimestre } from "./irl";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const SLUG = "calcul-revision-loyer-irl";
const PAGE_URL = `https://www.boncalcul.fr/outils/${SLUG}`;

export const metadata: Metadata = {
  title: "Révision de loyer IRL 2026 — Calcul du loyer révisé maximum",
  description:
    "Calculez le loyer révisé maximum avec l'IRL de l'Insee (148,06 au 3e trimestre 2026) : métropole, Corse ou outre-mer, gel des loyers F et G, détail du calcul. Gratuit.",
  keywords: [
    "révision loyer",
    "calcul révision loyer IRL",
    "indice de référence des loyers",
    "IRL 3e trimestre 2026",
    "IRL 2026",
    "augmentation loyer",
    "gel des loyers DPE F G",
    "IRL Corse",
    "IRL outre-mer",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Révision de loyer IRL 2026 — Calcul du loyer révisé | BonCalcul.fr",
    description:
      "Loyer révisé maximum selon l'IRL publié par l'Insee, avec le gel des loyers des logements classés F ou G.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=${SLUG}`,
        width: 1200,
        height: 630,
        alt: "Révision de loyer IRL — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment calculer la révision annuelle d'un loyer ?",
    answer:
      "Nouveau loyer = loyer actuel × IRL du trimestre de référence de l'année en cours ÷ IRL du même trimestre de l'année précédente, arrondi au centime le plus proche. Exemple de service-public.fr : un loyer de 600 € révisé en juillet 2026 avec l'IRL du 2e trimestre devient 600 × 148,37 ÷ 146,68 = 606,91 €.",
  },
  {
    question: "Quel est l'IRL du 3e trimestre 2026 ?",
    answer:
      "L'Insee a publié le 15 octobre 2026 un IRL de 148,06 pour la métropole, soit une hausse de 1,57 % sur un an. Les indices propres à la Corse (143,80) et aux départements d'outre-mer (145,21) progressent eux aussi de 1,57 %.",
  },
  {
    question: "Quel trimestre de l'IRL faut-il prendre ?",
    answer:
      "Celui que prévoit le bail. S'il n'en mentionne aucun, on retient le dernier IRL publié par l'Insee à la date de signature du bail. Le trimestre ne change ensuite plus : on compare chaque année l'indice de ce trimestre à celui de l'année précédente.",
  },
  {
    question: "Le propriétaire peut-il réviser le loyer d'un logement classé F ou G ?",
    answer:
      "Non, si le bail a été signé, renouvelé ou tacitement reconduit depuis le 24 août 2022 en métropole, ou depuis le 1er juillet 2024 en Guadeloupe, Guyane, Martinique, à La Réunion et à Mayotte. En métropole, ce gel interdit aussi d'augmenter le loyer entre deux locataires ou au renouvellement du bail. Seuls des travaux qui font atteindre au moins la classe E, attestée par un nouveau DPE, permettent d'augmenter à nouveau le loyer.",
  },
  {
    question: "La révision du loyer est-elle automatique ou rétroactive ?",
    answer:
      "Ni l'un ni l'autre. Le propriétaire doit la demander au locataire, de préférence par lettre recommandée avec accusé de réception. Elle s'applique à partir de la demande, sans rattrapage des mois passés. Si elle n'est pas demandée dans l'année qui suit la date de révision prévue, elle est perdue pour cette année-là.",
  },
  {
    question: "Le loyer d'un meublé se révise-t-il de la même façon ?",
    answer:
      "Oui, avec la même formule fondée sur l'IRL, si le bail contient une clause de révision. Lorsque les charges sont payées au forfait, ce forfait peut aussi être révisé chaque année selon les mêmes règles. En revanche, le loyer d'un bail mobilité ne peut pas être révisé en cours de bail.",
  },
  {
    question: "Que faire si la révision demandée est trop élevée ?",
    answer:
      "Le locataire peut contester une erreur de calcul. Pour un litige jusqu'à 5 000 €, une démarche amiable (commission départementale de conciliation, conciliateur de justice ou médiateur) est obligatoire avant de saisir le juge des contentieux de la protection, dans les 3 ans qui suivent la date de la révision contestée.",
  },
];

const fmtIndice = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtVar = (n: number) =>
  (n > 0 ? "+" : "") + n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " %";

export default function PageRevisionLoyer() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul de la révision de loyer (IRL)",
          description:
            "Loyer révisé maximum selon l'indice de référence des loyers de l'Insee, en métropole, en Corse et en outre-mer, avec le gel des loyers des logements F et G.",
          url: PAGE_URL,
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug={SLUG}
        title={<>Calcul de la révision de loyer avec l&apos;IRL</>}
        lead={
          <>
            Le loyer révisé maximum en quelques secondes, avec les indices publiés par l&apos;Insee pour la métropole,
            la Corse et l&apos;outre-mer, et la vérification du gel des loyers des logements classés F ou G.
          </>
        }
      />

      <section className="max-w-4xl mx-auto px-4 pb-10">
        <CalculRevisionLoyer />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug={SLUG} />

        {/* Tableau des indices */}
        <div className="card p-6 mt-8">
          <h2 className="font-bold text-gray-800 mb-1">Valeurs de l&apos;IRL publiées par l&apos;Insee</h2>
          <p className="text-sm text-gray-500 mb-4">
            Tableau à jour du {libelleTrimestre(3, 2026)} (publié le 15 octobre 2026, Journal officiel du 16 octobre
            2026). Variation sur un an entre parenthèses.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-600">
                  <th className="text-left py-2 pr-3 font-semibold whitespace-nowrap">Trimestre</th>
                  <th className="text-right py-2 px-3 font-semibold whitespace-nowrap">Métropole</th>
                  <th className="text-right py-2 px-3 font-semibold whitespace-nowrap">Corse</th>
                  <th className="text-right py-2 pl-3 font-semibold whitespace-nowrap">Outre-mer</th>
                </tr>
              </thead>
              <tbody>
                {IRL.map((i) => (
                  <tr key={`${i.annee}-${i.trimestre}`} className="border-b border-gray-100">
                    <td className="py-2 pr-3 text-gray-800 whitespace-nowrap">{libelleTrimestre(i.trimestre, i.annee)}</td>
                    {(["metropole", "corse", "outremer"] as const).map((z) => (
                      <td key={z} className="py-2 px-3 text-right text-gray-700 whitespace-nowrap">
                        <span className="font-semibold text-gray-900">{fmtIndice(i.valeur[z])}</span>{" "}
                        <span className="text-xs text-gray-500">({fmtVar(i.variation[z])})</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            Outre-mer : indice des collectivités régies par l&apos;article 73 de la Constitution (Guadeloupe, Guyane,
            Martinique, La Réunion, Mayotte). Source : Insee, séries 001515333, 010760507 et 010760509.
          </p>
        </div>
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la révision du loyer</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">Réviser un loyer : la règle et ses pièges</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Une hausse plafonnée par l&apos;IRL</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Un loyer d&apos;habitation, vide ou meublé, ne peut être révisé qu&apos;<strong>une fois par an</strong>{" "}
              et seulement si le bail contient une <strong>clause de révision</strong>. La hausse ne peut pas dépasser
              l&apos;évolution sur un an de l&apos;indice de référence des loyers, que l&apos;Insee calcule chaque
              trimestre. Le résultat du calcul est donc un <strong>maximum</strong> : rien n&apos;empêche le
              propriétaire de demander moins, ou de ne rien demander. S&apos;il existe un complément de loyer, la
              révision porte sur le total du loyer de base et du complément.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Exemples chiffrés</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Bail de référence au <strong>3e trimestre</strong>, loyer de 800&nbsp;€ en métropole :
              800 × 148,06 ÷ 145,77 = <strong>812,57&nbsp;€</strong>, soit 12,57&nbsp;€ de plus par mois et
              150,84&nbsp;€ sur l&apos;année. Bail de référence au <strong>1er trimestre</strong>, loyer de
              1&nbsp;000&nbsp;€ : 1&nbsp;000 × 146,60 ÷ 145,47 = <strong>1&nbsp;007,77&nbsp;€</strong>. En Corse, le
              même loyer de 800&nbsp;€ indexé sur le 3e trimestre passe à 800 × 143,80 ÷ 141,58 ={" "}
              <strong>812,54&nbsp;€</strong>.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Métropole, Corse, outre-mer : ne pas mélanger</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;Insee publie trois séries : la métropole continentale, la collectivité de Corse et les cinq
              départements et régions d&apos;outre-mer. Identiques jusqu&apos;en 2022, elles ont divergé ensuite : fin
              2023 et début 2024, les hausses publiées étaient de 3,5&nbsp;% en métropole, 2,5&nbsp;% en outre-mer et
              2&nbsp;% en Corse. Depuis, elles évoluent au même rythme, mais leurs niveaux restent différents.
              L&apos;erreur classique consiste à diviser l&apos;indice d&apos;une zone par celui d&apos;une autre :
              les deux indices doivent toujours venir de la même série.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le gel des loyers des passoires énergétiques</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              En métropole, pour un logement classé <strong>F ou G</strong> au DPE, toute hausse est interdite si le
              bail a été conclu, renouvelé ou tacitement reconduit depuis le <strong>24 août 2022</strong> : ni
              révision annuelle, ni hausse entre deux locataires, ni hausse au renouvellement. En Guadeloupe, Guyane,
              Martinique, à La Réunion et à Mayotte, la révision de ces logements est interdite pour les baux signés,
              renouvelés ou reconduits depuis le <strong>1er juillet 2024</strong>. Les meublés de tourisme ne sont pas
              concernés. Pour sortir du
              gel, il faut des travaux qui portent le logement au moins en classe E, attestée par un nouveau DPE. Depuis
              le 1er janvier 2025, un logement classé G ne peut d&apos;ailleurs plus être loué en métropole, et le
              changement de calcul du DPE au 1er janvier 2027 peut améliorer l&apos;étiquette des logements chauffés à
              l&apos;électricité : faites le test avec notre{" "}
              <Link href="/outils/simulateur-dpe-2027" className="text-blue-600 underline">
                simulateur DPE 2027
              </Link>
              .
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Une révision à demander, dans l&apos;année</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La révision n&apos;est ni automatique ni rétroactive. Si la date de révision prévue est le 13 mars 2025, le
              propriétaire peut la demander jusqu&apos;au 12 mars 2026 ; s&apos;il le fait le 13 juin 2025, seuls les
              loyers dus à partir de cette date augmentent. Passé un an, la révision de l&apos;année est perdue. Le
              locataire qui conteste un calcul erroné passe d&apos;abord par une démarche amiable (pour un litige
              jusqu&apos;à 5&nbsp;000&nbsp;€), puis peut saisir le juge dans les 3 ans.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Cas particuliers et outils utiles</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le loyer d&apos;un <strong>bail mobilité</strong> ne se révise pas en cours de bail. Les logements
              sociaux, conventionnés Anah ou régis par la loi de 1948 suivent leurs propres règles. Propriétaire
              bailleur, mesurez l&apos;effet de la révision sur votre{" "}
              <Link href="/outils/calcul-rentabilite-locative" className="text-blue-600 underline">
                rentabilité locative
              </Link>{" "}
              ou comparez les régimes fiscaux d&apos;un meublé avec le{" "}
              <Link href="/outils/simulateur-lmnp-micro-bic-reel" className="text-blue-600 underline">
                simulateur LMNP
              </Link>
              . Locataire, vérifiez vos droits à l&apos;
              <Link href="/outils/simulateur-apl" className="text-blue-600 underline">
                aide au logement
              </Link>{" "}
              et, si vous quittez le logement, les règles du{" "}
              <a
                href="https://www.bonnedemarche.fr/demarches/preavis-depart-locataire"
                className="text-blue-600 underline"
              >
                préavis de départ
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

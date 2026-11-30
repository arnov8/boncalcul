import type { Metadata } from "next";
import Link from "next/link";
import CalculDroitsSuccession from "./CalculDroitsSuccession";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const SLUG = "calcul-droits-succession";
const PAGE_URL = `https://www.boncalcul.fr/outils/${SLUG}`;

export const metadata: Metadata = {
  title: "Calcul des droits de succession et de donation 2026 — Simulateur gratuit",
  description:
    "Estimez les droits de succession ou de donation : abattements (100 000 € par enfant, handicap), barème par tranches, frères et sœurs, neveux, rappel des donations de moins de 15 ans, dons d'argent exonérés.",
  keywords: [
    "calcul droits de succession",
    "simulateur droits de succession",
    "droits de donation",
    "abattement succession enfant",
    "barème droits de succession 2026",
    "succession frère sœur",
    "succession neveu",
    "don familial somme d'argent",
    "rappel fiscal 15 ans",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Calcul des droits de succession et de donation | BonCalcul.fr",
    description:
      "Abattements, barème par tranches et détail du calcul pour un héritage ou une donation, selon le lien de parenté.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=${SLUG}`,
        width: 1200,
        height: 630,
        alt: "Calcul des droits de succession — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Combien un enfant peut-il hériter sans payer de droits ?",
    answer:
      "100 000 € de chacun de ses parents. Au-delà, la part taxable est soumise au barème en ligne directe, de 5 % à 45 %. Exemple de service-public.fr : pour une part de 150 000 €, les droits portent sur 50 000 € et s'élèvent à 8 194,35 €. Les donations reçues du même parent depuis moins de 15 ans réduisent cet abattement.",
  },
  {
    question: "Le conjoint survivant paie-t-il des droits de succession ?",
    answer:
      "Non : l'époux et le partenaire de Pacs survivants sont exonérés de droits de succession. En revanche, une donation entre époux ou partenaires de Pacs de leur vivant est taxée après un abattement de 80 724 €.",
  },
  {
    question: "Quels sont les droits de succession entre frères et sœurs ?",
    answer:
      "Après un abattement de 15 932 €, la part taxable est imposée à 35 % jusqu'à 24 430 € et à 45 % au-delà. Pour 50 000 € reçus, les droits atteignent 12 887,60 €. Le frère ou la sœur est totalement exonéré s'il vivait avec le défunt depuis 5 ans, est célibataire, veuf, divorcé ou séparé de corps, et a plus de 50 ans ou une infirmité l'empêchant de travailler.",
  },
  {
    question: "Combien paie un neveu ou une nièce sur un héritage ?",
    answer:
      "Un neveu ou une nièce bénéficie d'un abattement de 7 967 €, puis paie 55 % sur le reste. S'il hérite à la place de son parent décédé ou renonçant (frère ou sœur du défunt), il peut, sous conditions, bénéficier de l'abattement de 15 932 € (partagé avec ses frères et sœurs) et du barème de 35 % et 45 %.",
  },
  {
    question: "Qu'est-ce que le rappel fiscal des donations ?",
    answer:
      "Les donations reçues de la même personne depuis moins de 15 ans sont ajoutées à la nouvelle transmission : l'abattement déjà utilisé n'est plus disponible et les tranches basses du barème déjà consommées ne le sont pas une seconde fois. Au-delà de 15 ans, l'abattement et les tranches basses redeviennent entièrement disponibles. Les dons familiaux de sommes d'argent exonérés et déclarés ne sont pas rappelés.",
  },
  {
    question: "Peut-on donner de l'argent à ses enfants sans droits en plus de l'abattement ?",
    answer:
      "Oui. Le don familial de somme d'argent permet de donner 31 865 € exonérés tous les 15 ans à un enfant, petit-enfant ou arrière-petit-enfant majeur si le donateur a moins de 80 ans, en plus de l'abattement. Jusqu'au 31 décembre 2026, un don d'argent affecté dans les 6 mois à l'achat d'un logement neuf ou à des travaux de rénovation énergétique peut aussi être exonéré jusqu'à 100 000 € par donateur.",
  },
  {
    question: "Quel abattement pour une personne handicapée ?",
    answer:
      "Un abattement de 159 325 €, qui s'ajoute à celui lié au lien de parenté, aussi bien sur une succession que sur une donation. Il bénéficie à la personne incapable de travailler dans des conditions normales de rentabilité en raison d'une infirmité physique ou mentale, congénitale ou acquise.",
  },
];

const ligneDirecte = [
  ["Jusqu'à 8 072 €", "5 %"],
  ["De 8 073 € à 12 109 €", "10 %"],
  ["De 12 110 € à 15 932 €", "15 %"],
  ["De 15 933 € à 552 324 €", "20 %"],
  ["De 552 325 € à 902 838 €", "30 %"],
  ["De 902 839 € à 1 805 677 €", "40 %"],
  ["Plus de 1 805 677 €", "45 %"],
];

export default function PageDroitsSuccession() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul des droits de succession et de donation",
          description:
            "Simulateur des droits de succession et de donation : abattements, barème par tranches, rappel fiscal des donations, dons d'argent exonérés.",
          url: PAGE_URL,
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug={SLUG}
        title={<>Calcul des droits de succession et de donation</>}
        lead={
          <>
            Abattement, barème par tranches et montant net reçu, selon votre lien avec le défunt ou le donateur.
            Donations des 15 dernières années et dons d&apos;argent exonérés compris.
          </>
        }
      />

      <section className="max-w-4xl mx-auto px-4 pb-10">
        <CalculDroitsSuccession />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug={SLUG} />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur les droits de succession</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">Comment se calculent les droits de succession</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Trois étapes, héritier par héritier</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              On évalue d&apos;abord l&apos;actif net : biens du défunt à leur valeur vénale au jour du décès, moins les
              dettes déductibles et certaines charges (frais funéraires admis jusqu&apos;à 1 500 € sans justificatif).
              Sans inventaire notarié, les meubles sont comptés pour 5 % des autres biens, et la résidence principale
              qui reste celle du conjoint, du partenaire de Pacs ou d&apos;un enfant mineur ou protégé peut bénéficier d&apos;un
              abattement de 20 %. On détermine
              ensuite la <strong>part de chaque héritier</strong>, puis on applique à cette part l&apos;abattement et le
              barème correspondant à son lien de parenté. Les droits se calculent donc par héritier, et non sur la
              succession entière.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le barème en ligne directe</h3>
            <table className="w-full text-sm">
              <tbody>
                {ligneDirecte.map(([t, taux]) => (
                  <tr key={t} className="border-b border-gray-100">
                    <td className="py-1.5 text-gray-700">{t}</td>
                    <td className="py-1.5 text-right font-semibold text-gray-900">{taux}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-gray-500 mt-2">
              Part taxable après abattement ; enfants, parents, grands-parents, petits-enfants. Entre époux ou partenaires
              de Pacs (donations), les tranches à 10 % et 15 % vont jusqu&apos;à 15 932 € et 31 865 €.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les abattements selon le lien</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Succession</strong> : enfant ou parent 100 000 € ; frère ou sœur 15 932 € ; neveu ou nièce 7 967 € ;
              à défaut d&apos;autre abattement (petit-enfant dont le parent est vivant, cousin, ami…) 1 594 €. Conjoint
              et partenaire de Pacs : exonérés. <strong>Donation</strong> : enfant ou parent 100 000 € ; petit-enfant
              31 865 € ; arrière-petit-enfant 5 310 € ; époux ou partenaire de Pacs 80 724 € ; frère ou sœur 15 932 € ;
              neveu ou nièce 7 967 € ; aucun pour les autres. Le handicap ajoute 159 325 € dans tous les cas. Au-delà de
              ces liens, le taux est de 55 % jusqu&apos;au 4e degré et de 60 % au-delà ou entre non-parents.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Exemples chiffrés officiels</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Un enfant qui hérite de <strong>150 000 €</strong> paie 8 194,35 € sur 50 000 € taxables. Un enfant
              handicapé qui hérite de <strong>300 000 €</strong> déduit 259 325 € et paie 6 329,35 €. Un frère qui
              reçoit <strong>50 000 €</strong> paie 12 887,60 € (35 % sur 24 430 €, 45 % sur 9 638 €). En donation, un
              enfant qui reçoit 200 000 € d&apos;un parent paie 18 194,35 €, un petit-enfant qui reçoit 100 000 € d&apos;un
              grand-parent 11 821,35 €. Le simulateur reproduit ces résultats au centime.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Donner de son vivant : la règle des 15 ans</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les abattements se rechargent tous les <strong>15 ans</strong>. Un parent peut donner 100 000 € à chaque
              enfant, puis à nouveau 100 000 € quinze ans plus tard, sans droits. S&apos;il décède avant, la donation est
              rappelée : un enfant qui a reçu 120 000 € cinq ans plus tôt n&apos;a plus d&apos;abattement et son héritage
              est taxé à partir de la tranche où la donation s&apos;était arrêtée. Le don familial de somme d&apos;argent
              (31 865 €) s&apos;ajoute à l&apos;abattement et n&apos;est pas rappelé s&apos;il a été déclaré : pensez à{" "}
              <a href="https://www.bonnedemarche.fr/demarches/declarer-don-argent" className="text-blue-600 underline">
                déclarer le don d&apos;argent
              </a>{" "}
              dans le mois.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Hériter d&apos;un bien immobilier</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La présence d&apos;un bien immobilier rend l&apos;intervention du notaire obligatoire, et le bien est
              déclaré à sa valeur vénale au jour du décès. Si vous le revendez ensuite, estimez l&apos;impôt dû avec
              le{" "}
              <Link href="/outils/calcul-plus-value-immobiliere" className="text-blue-600 underline">
                calcul de plus-value immobilière
              </Link>
              . Si vous le mettez en location, vérifiez son{" "}
              <Link href="/outils/simulateur-dpe-2027" className="text-blue-600 underline">
                étiquette DPE
              </Link>{" "}
              et sa{" "}
              <Link href="/outils/calcul-rentabilite-locative" className="text-blue-600 underline">
                rentabilité
              </Link>
              . Côté formalités, voir aussi les démarches après un{" "}
              <a href="https://www.bonnedemarche.fr/demarches/declarer-deces" className="text-blue-600 underline">
                décès
              </a>{" "}
              et la{" "}
              <a
                href="https://www.bonnedemarche.fr/demarches/declaration-occupation-biens-immobiliers"
                className="text-blue-600 underline"
              >
                déclaration d&apos;occupation des biens immobiliers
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

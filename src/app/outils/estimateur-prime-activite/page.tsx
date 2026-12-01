import type { Metadata } from "next";
import Link from "next/link";
import EstimateurPrimeActivite from "./EstimateurPrimeActivite";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const revalidate = 86400;

const URL = "https://www.boncalcul.fr/outils/estimateur-prime-activite";
const TITRE = "Estimateur de prime d'activité 2026 — Montant mensuel CAF";
const DESCRIPTION =
  "Estimez le montant de votre prime d'activité selon votre salaire net, votre situation familiale, vos enfants et votre aide au logement. Formule officielle et montants en vigueur depuis le 1er avril 2026.";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  keywords: [
    "prime d'activité",
    "estimateur prime d'activité",
    "montant prime d'activité 2026",
    "simulateur prime d'activité",
    "prime d'activité salaire",
    "prime d'activité CAF",
    "bonification prime d'activité",
    "prime d'activité parent isolé",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: `${TITRE} | BonCalcul.fr`,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    locale: "fr_FR",
    siteName: "BonCalcul.fr",
    images: [
      {
        url: "https://www.boncalcul.fr/api/og?slug=estimateur-prime-activite",
        width: 1200,
        height: 630,
        alt: "Estimateur de prime d'activité — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment est calculée la prime d'activité ?",
    answer:
      "La prime d'activité est égale au montant forfaitaire de votre foyer, plus 59,85 % de vos revenus professionnels, plus les bonifications individuelles, moins les ressources prises en compte du foyer (dont vos revenus d'activité) et, le cas échéant, le forfait logement. Pour un foyer dont les seuls revenus sont des salaires, cela revient à : montant forfaitaire − 40,15 % des salaires + bonifications − forfait logement. Elle n'est pas versée si le résultat est inférieur à 15 €.",
  },
  {
    question: "Quel est le montant forfaitaire de la prime d'activité en 2026 ?",
    answer:
      "Depuis le 1er avril 2026, le montant forfaitaire de base est de 638,28 € par mois pour une personne seule sans enfant. Il est majoré de 50 % pour la deuxième personne du foyer (957,42 € pour un couple ou une personne seule avec un enfant), de 30 % pour la troisième, puis de 255,31 € par enfant supplémentaire au-delà du deuxième. Ces montants sont revalorisés chaque 1er avril.",
  },
  {
    question: "Pourquoi 59,85 % des revenus et non 61 % ?",
    answer:
      "Jusqu'en mars 2026, la formule ajoutait 61 % des revenus professionnels. Depuis la revalorisation du 1er avril 2026 (décret n° 2026-222 du 30 mars 2026), cette fraction est passée à 59,85 %. Les montants forfaitaires et la bonification ont également été revus à cette date.",
  },
  {
    question: "Qu'est-ce que la bonification individuelle ?",
    answer:
      "C'est un complément versé à chaque membre du foyer qui travaille, en fonction de son revenu d'activité. Elle est due lorsque le salaire mensuel moyen dépasse 738,09 €, augmente progressivement avec le revenu, et atteint son maximum de 240,63 € par personne lorsque le salaire moyen est supérieur ou égal à 1 726,38 €. Dans un couple où les deux conjoints travaillent, chacun peut avoir sa propre bonification.",
  },
  {
    question: "Qu'est-ce que le forfait logement déduit de la prime ?",
    answer:
      "Si vous percevez une aide au logement, êtes propriétaire sans prêt en cours ou êtes hébergé gratuitement, un forfait logement est ajouté à vos ressources, ce qui diminue la prime. Il vaut 76,59 € pour une personne, 153,19 € pour deux personnes et 189,57 € pour trois personnes ou plus (12 %, 16 % et 16,5 % du montant forfaitaire).",
  },
  {
    question: "La prime d'activité est-elle majorée pour un parent isolé ?",
    answer:
      "Oui. Un parent qui vit seul avec ses enfants, ou une femme enceinte vivant seule, bénéficie d'un montant forfaitaire majoré : 128,412 % du montant forfaitaire de base, augmenté de 42,804 % de ce montant par enfant à charge. Cette majoration remplace le barème habituel du foyer pendant la période d'isolement.",
  },
  {
    question: "Qui peut bénéficier de la prime d'activité ?",
    answer:
      "Les personnes de 18 ans ou plus qui exercent une activité professionnelle (salariée ou indépendante) et résident en France de façon stable, dont les revenus sont modestes. Les étudiants et apprentis y ont droit s'ils gagnent plus d'un certain seuil. La prime est versée par la CAF ou la MSA et n'est pas imposable.",
  },
  {
    question: "Faut-il refaire une demande chaque mois ?",
    answer:
      "Non. Après une première demande en ligne sur caf.fr ou msa.fr, le montant est fixé pour trois mois, puis recalculé chaque trimestre à partir d'une déclaration de ressources. Si vos revenus baissent, la prime peut augmenter au trimestre suivant ; si vous ne déclarez pas, le versement est suspendu.",
  },
  {
    question: "Cet estimateur donne-t-il le montant exact ?",
    answer:
      "Non, il donne une estimation indicative. Il suppose que vos seuls revenus sont des salaires et ne prend pas en compte les autres ressources du foyer (RSA, allocations chômage, pensions, revenus du capital, prestations familiales), qui sont également comptées par la CAF. Seule la CAF ou la MSA calcule le montant exact : faites une simulation officielle sur mesdroitssociaux.gouv.fr ou caf.fr.",
  },
];

const MONTANTS: [string, string][] = [
  ["Montant forfaitaire, personne seule", "638,28 €"],
  ["Montant forfaitaire, couple", "957,42 €"],
  ["Majoration par enfant supplémentaire (au-delà du 2e)", "255,31 €"],
  ["Part des revenus professionnels prise en compte", "59,85 %"],
  ["Bonification individuelle maximale (par personne)", "240,63 €"],
  ["Salaire mensuel à partir duquel la bonification est maximale", "1 726,38 €"],
  ["Forfait logement (1 / 2 / 3 personnes et plus)", "76,59 € / 153,19 € / 189,57 €"],
  ["Montant minimal versé", "15 €"],
];

export default function PageEstimateurPrimeActivite() {
  return (
    <>
      <JsonLd data={webApplicationJsonLd({ name: TITRE, description: DESCRIPTION, url: URL })} />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="estimateur-prime-activite"
        title={<>Estimateur de prime d&apos;activité</>}
        lead={
          <>
            Salaire net, situation familiale, enfants, aide au logement : estimez en quelques secondes le montant mensuel
            de votre prime d&apos;activité, avec la formule officielle et les montants en vigueur depuis le 1er avril 2026.
          </>
        }
      />

      <section className="max-w-3xl mx-auto px-4 py-10">
        <EstimateurPrimeActivite />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="estimateur-prime-activite" />
      </section>

      <section className="max-w-3xl mx-auto px-4 pb-6">
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 mb-1">Montants officiels utilisés</h2>
          <p className="text-sm text-gray-500 mb-4">
            Barème revalorisé le 1er avril 2026 (décret n° 2026-222 du 30 mars 2026), publié par service-public.gouv.fr.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                {MONTANTS.map(([libelle, valeur]) => (
                  <tr key={libelle} className="border-b border-gray-100">
                    <td className="py-2 px-3 text-gray-700">{libelle}</td>
                    <td className="py-2 px-3 text-right font-semibold whitespace-nowrap">{valeur}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la prime d&apos;activité</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">Bien comprendre la prime d&apos;activité</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">À quoi sert-elle</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La prime d&apos;activité complète les revenus des personnes qui travaillent tout en gagnant modestement.
              Elle est versée chaque mois par la CAF ou la MSA, n&apos;est pas imposable et se cumule avec un salaire.
              Beaucoup de personnes éligibles ne la demandent pas, faute de savoir qu&apos;elles y ont droit.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">La formule, pas à pas</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              On part du montant forfaitaire du foyer, on ajoute 59,85 % des revenus d&apos;activité et les bonifications
              individuelles, puis on retire les ressources prises en compte (dont les revenus d&apos;activité) et le
              forfait logement. Si le résultat est inférieur à 15 €, la prime n&apos;est pas versée.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">La bonification, le vrai moteur</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              C&apos;est elle qui rend la prime intéressante autour du SMIC. Nulle en dessous de 738,09 € de salaire
              moyen, elle augmente ensuite avec le revenu et atteint 240,63 € par travailleur à partir de 1 726,38 €.
              Dans un couple, chaque conjoint qui travaille a sa propre bonification.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Faire la demande</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La demande se fait en ligne sur caf.fr ou msa.fr, puis le montant est recalculé chaque trimestre à partir
              d&apos;une déclaration de ressources. Notre guide pas à pas{" "}
              <a href="https://www.bonnedemarche.fr/demarches/demander-prime-activite" className="text-blue-600 hover:underline">
                pour demander la prime d&apos;activité
              </a>{" "}
              détaille les pièces à fournir et les délais.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Estimation, pas décision</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Cet outil suppose que vos seuls revenus sont des salaires. Les autres ressources du foyer (RSA, chômage,
              pensions, revenus du capital, prestations familiales) sont aussi comptées par la CAF et réduisent la prime.
              Pour un montant exact, faites la simulation officielle sur{" "}
              <a href="https://www.mesdroitssociaux.gouv.fr" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                mesdroitssociaux.gouv.fr
              </a>
              .
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Aller plus loin</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Vous percevez une aide au logement ? Estimez-la avec le{" "}
              <Link href="/outils/simulateur-apl" className="text-blue-600 hover:underline">simulateur APL</Link>. Pour
              situer votre salaire, convertissez-le avec le{" "}
              <Link href="/outils/calcul-salaire-brut-net" className="text-blue-600 hover:underline">calcul brut / net</Link>{" "}
              ou comparez-le au{" "}
              <Link href="/outils/simulateur-smic" className="text-blue-600 hover:underline">SMIC 2026</Link>.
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

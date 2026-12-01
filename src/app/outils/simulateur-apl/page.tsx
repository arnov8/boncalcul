import type { Metadata } from "next";
import Link from "next/link";
import SimulateurAPL from "./SimulateurAPL";
import {
  JsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Simulateur APL 2026 — Estimez votre aide au logement",
  description:
    "Calculez votre APL (Aide Personnalisée au Logement) 2026 gratuitement. Estimation du montant mensuel selon votre loyer, vos revenus et votre situation familiale. Résultat instantané, sans inscription.",
  keywords: [
    "simulateur APL",
    "aide personnalisée au logement",
    "calcul APL",
    "APL 2026",
    "aide au logement",
    "CAF APL",
    "montant APL",
    "plafond loyer APL",
    "APL location",
    "APL colocation",
  ],
  openGraph: {
    title: "Simulateur APL 2026 — Estimez votre aide au logement | BonCalcul.fr",
    description:
      "Calculez votre APL gratuitement selon votre loyer, vos revenus et votre situation. Estimation instantanée et détaillée.",
    url: "https://www.boncalcul.fr/outils/simulateur-apl",
    type: "website",
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/simulateur-apl",
  },
};

const faqQuestions = [
  {
    question: "Qui peut bénéficier des APL ?",
    answer:
      "Les APL sont accessibles aux locataires, colocataires et résidents en foyer dont le logement est conventionné. Il faut être de nationalité française ou disposer d'un titre de séjour valide, et occuper le logement à titre de résidence principale. Depuis le 1er juillet 2026, les étudiants ressortissants d'un pays hors Union européenne, Espace économique européen et Suisse n'y ont plus droit s'ils ne sont pas boursiers sur critères sociaux (sauf exceptions, notamment en cas d'activité professionnelle ou d'apprentissage). Les revenus du foyer doivent être inférieurs à certains plafonds fixes par la CAF, variables selon la composition familiale et la zone géographique.",
  },
  {
    question: "Comment sont calculées les APL ?",
    answer:
      "Les APL sont calculées en fonction du loyer (dans la limite d'un plafond selon la zone), des charges forfaitaires, des revenus du foyer et de la composition familiale. La CAF applique un taux d'effort progressif sur les revenus pour déterminer la participation personnelle du locataire. L'APL correspond à la différence entre le loyer de référence (loyer plafonne + charges) et cette participation personnelle.",
  },
  {
    question: "Quand sont versées les APL ?",
    answer:
      "Les APL sont versées mensuellement, généralement le 5 du mois suivant. Elles peuvent être versées directement au bailleur (tiers payant) ou au locataire. Lors de la première demande, un délai de traitement de 1 à 2 mois est courant, avec un versement rétroactif. Les droits sont révisés automatiquement chaque trimestre en fonction des revenus déclarés.",
  },
  {
    question: "APL et colocation : comment ca marche ?",
    answer:
      "En colocation, chaque colocataire peut faire une demande d'APL individuelle. Le loyer pris en compte est la part de loyer de chaque colocataire (loyer total divisé par le nombre de colocataires). Les plafonds de loyer applicables aux colocataires sont fixés à 75 % des plafonds habituels. Les revenus pris en compte sont uniquement ceux du colocataire demandeur (et de son éventuel conjoint).",
  },
  {
    question: "Qu'est-ce que la réforme APL en temps réel ?",
    answer:
      "Depuis janvier 2021, les APL sont calculées en temps réel, c'est-a-dire sur la base des revenus des 12 derniers mois glissants et non plus sur les revenus d'il y a deux ans (N-2). Cette réforme permet un ajustement plus rapide du montant de l'aide en cas de changement de situation (perte d'emploi, augmentation de salaire, etc.). Les droits sont recalculés automatiquement chaque trimestre.",
  },
];

export default function PageSimulateurAPL() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur APL 2026",
          description:
            "Calculez votre APL (Aide Personnalisée au Logement) gratuitement. Estimation du montant mensuel selon votre loyer, vos revenus et votre situation familiale.",
          url: "https://www.boncalcul.fr/outils/simulateur-apl",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="simulateur-apl"
        title={<>Simulateur APL 2026</>}
        lead={<>Estimez instantanément le montant de votre Aide Personnalisée au
            Logement selon votre loyer, vos revenus et votre situation
            familiale. Gratuit, sans inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <SimulateurAPL />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="simulateur-apl" />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur les APL</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur l&apos;APL en France
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que l&apos;APL ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;<strong>Aide Personnalisée au Logement (APL)</strong> est une aide financière versée par la <strong>CAF</strong> ou la MSA pour réduire le montant du loyer ou de la mensualité d&apos;emprunt immobilier. Elle est destinée aux locataires, colocataires ou résidents en foyer occupant un <strong>logement conventionné</strong>. L&apos;APL est la plus répandue des aides au logement en France, bénéficiant à plus de <strong>6 millions de ménages</strong>.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les conditions d&apos;attribution</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour bénéficier de l&apos;APL, le logement doit être <strong>conventionné</strong> (accord entre le bailleur et l&apos;État). Le demandeur doit y résider à titre de <strong>résidence principale</strong> (au moins 8 mois par an). Les ressources du foyer sont évaluées sur les <strong>12 derniers mois glissants</strong> depuis la réforme de 2021. Il n&apos;y a pas de condition d&apos;âge minimum, les étudiants et les jeunes actifs peuvent en bénéficier.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le calcul des APL en 2026</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le calcul des APL repose sur une formule prenant en compte le <strong>loyer plafonné</strong> selon la zone géographique, les <strong>charges forfaitaires</strong>, les <strong>revenus du foyer</strong> et la <strong>composition familiale</strong>. La participation personnelle du locataire est calculée avec un taux d&apos;effort progressif. L&apos;APL correspond à la différence entre le loyer de référence et cette participation. Le résultat est minoré de 5 &euro;, et les allocations de logement (ALS, ALF) ne sont pas versées en dessous de <strong>10 &euro;</strong> par mois.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">APL accession vs APL location</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;<strong>APL location</strong> concerne les locataires d&apos;un logement conventionné et représente la grande majorité des bénéficiaires. L&apos;<strong>APL accession</strong>, destinée aux propriétaires remboursant un prêt immobilier, a été <strong>supprimée en 2020</strong> pour les nouveaux demandeurs dans le cadre de la réforme des aides au logement. Seuls les bénéficiaires antérieurs à cette date continuent de la percevoir jusqu&apos;à la fin de leur prêt.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les plafonds de loyer</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les plafonds de loyer varient selon la <strong>zone géographique</strong> (zone 1 : Paris et communes limitrophes, zone 2 : agglomérations de plus de 100 000 habitants, zone 3 : reste de la France) et la <strong>composition du foyer</strong>. Au 1er octobre 2026, le plafond pour une personne seule est de <strong>336,97 &euro;</strong> en zone 1, contre <strong>275,25 &euro;</strong> en zone 3. Ces plafonds sont revalorisés chaque 1er octobre (+1,15 % en 2026) et déterminent le montant maximum de loyer pris en compte dans le calcul.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment faire sa demande CAF</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La demande d&apos;APL se fait en ligne sur <strong>caf.fr</strong> ou via l&apos;application mobile Mon Compte CAF. Il faut fournir une <strong>attestation de loyer</strong> remplie par le bailleur, un <strong>RIB</strong>, une pièce d&apos;identité et les informations sur les revenus du foyer. Le traitement prend généralement <strong>1 à 2 mois</strong>. L&apos;aide est versée rétroactivement à compter du mois suivant l&apos;entrée dans le logement, dans la limite de 3 mois de retard. Si vous travaillez pour un revenu modeste, vérifiez aussi votre droit à la prime d&apos;activité avec notre{" "}
              <Link href="/outils/estimateur-prime-activite" className="text-blue-600 hover:underline">estimateur de prime d&apos;activité</Link> : une aide au logement réduit la prime via le forfait logement.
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

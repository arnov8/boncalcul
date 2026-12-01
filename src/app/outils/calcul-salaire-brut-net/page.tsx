import type { Metadata } from "next";
import CalculSalaire from "./CalculSalaire";
import Link from "next/link";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul salaire brut net 2026 — Convertisseur instantané",
  description:
    "Convertissez votre salaire brut en net (et inversement) en un clic. Cadre ou non-cadre, mensuel ou annuel. Taux de cotisations 2026 à jour. Gratuit et sans inscription.",
  keywords: [
    "salaire brut net",
    "convertisseur salaire",
    "calcul salaire net",
    "brut en net",
    "net en brut",
    "salaire cadre",
    "salaire non cadre",
    "cotisations salariales",
    "simulateur salaire 2026",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-salaire-brut-net",
  },
  openGraph: {
    title: "Calcul salaire brut net 2026 — Convertisseur instantané | BonCalcul.fr",
    description:
      "Convertissez votre salaire brut en net et inversement. Cadre ou non-cadre, taux 2026 à jour.",
    url: "https://www.boncalcul.fr/outils/calcul-salaire-brut-net",
    type: "website",
  },
};

const faqQuestions = [
  {
    question:
      "Quelle est la différence entre le salaire brut et le salaire net ?",
    answer:
      "Le salaire brut est le montant total de votre rémunération avant déduction des cotisations sociales obligatoires (CSG-CRDS, retraite, complémentaire santé, etc.). Le salaire net est ce que vous recevez effectivement sur votre compte bancaire chaque mois. En France, les cotisations salariales représentent environ 22 % du brut, mutuelle comprise, pour un non-cadre comme pour un cadre (l'écart entre les deux statuts est d'environ 0,2 point).",
  },
  {
    question: "Pourquoi un cadre a-t-il des cotisations plus élevées ?",
    answer:
      "Leurs cotisations ne sont que très légèrement plus élevées. Depuis la fusion AGIRC-ARRCO de 2019, les taux de retraite complémentaire sont identiques pour tous les salariés : 3,15 % + CEG 0,86 % jusqu'au plafond de la Sécurité sociale (4 005 € par mois en 2026), puis 8,64 % + CEG 1,08 % + CET 0,14 % au-delà, cadre ou non. Le cadre paie en plus la contribution APEC (0,024 %) et, en général, une part de prévoyance. Au total, l'écart est d'environ 0,2 point de cotisations (simulateur URSSAF).",
  },
  {
    question:
      "Le taux de cotisation chômage est-il vraiment de 0% pour les salariés ?",
    answer:
      "Oui. Depuis le 1er octobre 2018, la part salariale de la cotisation chômage a été supprimée en France. Seul l'employeur cotise désormais à l'assurance chômage (4,00 % du brut depuis le 1er mai 2025, plus 0,25 % pour l'AGS). C'est pourquoi le taux affiche pour le salarié est de 0%.",
  },
  {
    question: "Ce calculateur prend-il en compte le prélèvement à la source ?",
    answer:
      "Non. Notre convertisseur calcule le salaire net avant impôt sur le revenu. Le prélèvement à la source (PAS) dépend de votre taux d'imposition personnel, qui varie selon vos revenus globaux, votre situation familiale et vos déductions. Le montant affiche correspond au net à payer avant impôt, tel qu'il figure en haut de votre bulletin de salaire.",
  },
  {
    question: "Comment négocier son salaire en brut ou en net ?",
    answer:
      "En France, les salaires sont généralement négociés et communiques en brut annuel, surtout pour les postes cadres. Pour un poste non-cadre, il est courant de raisonner en net mensuel. Dans tous les cas, utilisez notre convertisseur pour comparer les offres sur une base identique. Pensez aussi à prendre en compte les avantages complémentaires : mutuelle, tickets restaurant, intéressement, qui peuvent représenter un complément significatif.",
  },
];

export default function PageSalaireBrutNet() {
  const appJsonLd = webApplicationJsonLd({
    name: "Convertisseur salaire brut net 2026",
    description:
      "Outil gratuit pour convertir un salaire brut en net et inversement. Cadre ou non-cadre, mensuel ou annuel.",
    url: "https://www.boncalcul.fr/outils/calcul-salaire-brut-net",
  });

  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-salaire-brut-net"
        title={<>Calcul salaire{" "}
            <span className="text-blue-600">brut &harr; net</span> 2026</>}
        lead={<>Convertissez instantanément votre salaire brut en net ou votre
            salaire net en brut. Cadre ou non-cadre, mensuel ou annuel, avec le
            détail des cotisations salariales.</>}
      />

      {/* Tool */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <CalculSalaire />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-salaire-brut-net" />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le calcul brut/net</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Article associé */}
      <div className="max-w-4xl mx-auto px-4 mb-10">
        <Link
          href="/blog/declaration-impots-2026-guide"
          className="block bg-brand-soft border border-blue-100 rounded-2xl p-6 hover:shadow-md transition group"
        >
          <p className="text-xs font-medium text-blue-500 uppercase tracking-wide mb-1">
            Article associé
          </p>
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition">
            Déclaration d&apos;impôts 2026 : guide complet pour bien déclarer vos revenus 2025
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Comprenez le lien entre votre salaire net et votre déclaration d&apos;impôts. Guide complet avec le barème 2026.
          </p>
        </Link>
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Comprendre le salaire brut et net en France
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Salaire brut vs salaire net</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>salaire brut</strong> est le montant total avant déduction, inscrit dans votre contrat de travail. Il inclut le salaire de base, les primes (13e mois, ancienneté) et les heures supplémentaires. Le <strong>salaire net</strong> (<strong>net à payer avant impôt</strong>) est ce que vous recevez sur votre compte bancaire, après déduction des <strong>cotisations sociales salariales</strong> qui financent la protection sociale (maladie, retraite, chômage). Depuis 2019, le prélèvement à la source réduit encore le montant vire, mais le salaire net désigne le net avant impôt.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Détail des cotisations salariales</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les cotisations représentent environ <strong>22 % du brut</strong>, mutuelle comprise, <strong>pour un non-cadre comme pour un cadre</strong>. Elles se décomposent en : <strong>CSG-CRDS (9,7 % sur 98,25 % du brut)</strong>, le poste le plus important, finançant la Sécurité sociale ; <strong>retraite de base et complémentaire (11,31 % jusqu&apos;au plafond de 4 005 €/mois)</strong> via le régime général et AGIRC-ARRCO ; <strong>assurance chômage (0 % part salariale)</strong> depuis octobre 2018, seul l&apos;employeur cotise ; <strong>complémentaire santé</strong>, mutuelle obligatoire financée au moins pour moitié par l&apos;employeur depuis 2016.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Cadre vs non-cadre : les différences</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Depuis la fusion AGIRC-ARRCO en 2019, les taux de retraite complémentaire sont les mêmes pour tous : la tranche 2 (au-delà de 4 005 €/mois en 2026) s&apos;applique aussi bien aux cadres qu&apos;aux non-cadres. Les cadres cotisent en plus à l&apos;<strong>APEC</strong> (0,024 % du brut) et, le plus souvent, à une prévoyance spécifique. Au total, un cadre ne paie qu&apos;environ <strong>0,2 point de cotisations de plus</strong> qu&apos;un non-cadre au même salaire (simulateur URSSAF).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les pièges à éviter</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Confondre brut et net</strong> : 40 000 euros brut annuel donne environ 2 600 euros net/mois, cadre ou non-cadre. <strong>Oublier les avantages en nature</strong> : tickets restaurant, voiture de fonction, intéressement peuvent représenter plusieurs centaines d&apos;euros mensuels. <strong>Ne pas comparer sur la même base</strong> : certaines offres sont sur 12, 13 ou 14 mois. Ramenez toujours au net mensuel pour comparer les propositions.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Conseils pour négocier votre salaire</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Renseignez-vous sur les salaires du marche</strong> via les études APEC, cabinets de recrutement et sites d&apos;emploi. <strong>Raisonnez en package global</strong> : variable, interessement/participation, congés supplémentaires, télétravail et mutuelle comptent autant que le fixe. <strong>Préparez vos arguments</strong> en chiffrant vos réalisations concrètes. Utilisez notre <strong>convertisseur brut/net</strong> pour comparer les offres sans erreur.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Quand utiliser un convertisseur brut/net ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Un <strong>convertisseur salaire brut net</strong> est utile pour évaluer une offre d&apos;emploi exprimée en brut annuel, vérifier votre fiche de paie, préparer une demande d&apos;augmentation, ou comprendre votre coût réel pour l&apos;employeur. Notre outil est mis à jour avec les <strong>taux de cotisations 2026</strong> et fournit une estimation fiable en quelques secondes. Si votre salaire net est modeste, l&apos;{" "}
              <Link href="/outils/estimateur-prime-activite" className="text-blue-600 hover:underline">estimateur de prime d&apos;activité</Link> vous dira si la CAF peut le compléter chaque mois.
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

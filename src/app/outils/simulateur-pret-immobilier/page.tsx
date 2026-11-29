import type { Metadata } from "next";
import SimulateurPret from "./SimulateurPret";
import Link from "next/link";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Simulateur de Prêt Immobilier Gratuit - Calcul Mensualités",
  description:
    "Calculez vos mensualités de prêt immobilier gratuitement. Simulateur avec tableau d'amortissement, assurance emprunteur et coût total du crédit. Résultat instantané.",
  keywords: [
    "simulateur prêt immobilier",
    "calcul mensualité prêt",
    "tableau amortissement",
    "crédit immobilier",
    "taux prêt immobilier",
    "assurance emprunteur",
    "coût crédit immobilier",
    "calculateur prêt",
    "mensualité crédit",
    "simulation prêt maison",
  ],
  openGraph: {
    title: "Simulateur de Prêt Immobilier Gratuit - BonCalcul.fr",
    description:
      "Calculez vos mensualités de prêt immobilier avec notre simulateur gratuit. Tableau d'amortissement et coût total inclus.",
    url: "https://www.boncalcul.fr/outils/simulateur-pret-immobilier",
    type: "website",
    locale: "fr_FR",
    siteName: "BonCalcul.fr",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Simulateur de Prêt Immobilier - BonCalcul.fr",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Simulateur de Prêt Immobilier Gratuit",
    description:
      "Calculez vos mensualités de prêt immobilier avec notre simulateur gratuit.",
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/simulateur-pret-immobilier",
  },
};

const faqQuestions = [
  {
    question:
      "Comment calculer la mensualité d'un prêt immobilier ?",
    answer:
      "La mensualité se calcule avec la formule d'annuité constante : M = C x (t/12) / (1 - (1 + t/12)^(-n x 12)), ou C est le capital emprunte, t le taux d'intérêt annuel et n la durée en années. Notre simulateur effectue ce calcul automatiquement et y ajoute l'assurance emprunteur pour vous donner la mensualité totale.",
  },
  {
    question: "Quel taux de prêt immobilier peut-on obtenir en 2026 ?",
    answer:
      "Les taux de prêt immobilier varient selon la durée, le profil de l'emprunteur et la banque. Selon la Banque de France, le taux moyen des nouveaux crédits à l'habitat (hors renégociations) est de 3,32 % en septembre 2026. Au 4e trimestre 2026, le taux d'usure (TAEG maximal, assurance et frais compris) est de 5,40 % pour un prêt à taux fixe de 20 ans et plus. Pour obtenir le meilleur taux, il est recommandé de comparer les offres de plusieurs banques et de faire appel à un courtier. Un bon apport personnel (au moins 10% du prix du bien) et un taux d'endettement inférieur à 35% sont des atouts majeurs.",
  },
  {
    question: "L'assurance emprunteur est-elle obligatoire ?",
    answer:
      "Légalement, l'assurance emprunteur n'est pas obligatoire. En pratique, toutes les banques l'exigent pour accorder un prêt immobilier. Depuis la loi Lemoine (2022), vous pouvez changer d'assurance emprunteur à tout moment, sans frais ni préavis, ce qui permet de réaliser des économies significatives sur le coût total du crédit.",
  },
  {
    question: "Qu'est-ce qu'un tableau d'amortissement ?",
    answer:
      "Le tableau d'amortissement est un document qui detaille mois par mois la répartition de chaque mensualité entre le remboursement du capital, le paiement des intérêts et l'assurance. Il indique également le capital restant du après chaque échéance. C'est un outil essentiel pour comprendre le coût réel de votre crédit et planifier un éventuel remboursement anticipe.",
  },
  {
    question:
      "Comment réduire le coût total de son crédit immobilier ?",
    answer:
      "Plusieurs leviers permettent de réduire le coût total : négocier un taux d'intérêt plus bas en comparant les offres, choisir une durée plus courte (les intérêts sont proportionnels à la durée), augmenter son apport personnel pour emprunter moins, déléguer son assurance emprunteur a un assureur externe moins cher, et envisager un remboursement anticipe partiel si votre situation financière le permet.",
  },
];

export default function SimulateurPretImmobilierPage() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur de Prêt Immobilier",
          description:
            "Calculez vos mensualités de prêt immobilier gratuitement avec tableau d'amortissement et assurance emprunteur.",
          url: "https://www.boncalcul.fr/outils/simulateur-pret-immobilier",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="simulateur-pret-immobilier"
        title={<>Simulateur de Prêt Immobilier</>}
        lead={<>Calculez vos mensualités, le coût total de votre crédit et consultez
            le tableau d&apos;amortissement de votre prêt immobilier. Gratuit,
            instantané, sans inscription.</>}
      />

      {/* Outil */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <SimulateurPret />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="simulateur-pret-immobilier" />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le prêt immobilier</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Article associé */}
      <div className="max-w-4xl mx-auto px-4 mb-10">
        <Link
          href="/blog/acheter-immobilier-printemps-2026"
          className="block bg-brand-soft border border-blue-100 rounded-2xl p-6 hover:shadow-md transition group"
        >
          <p className="text-xs font-medium text-blue-500 uppercase tracking-wide mb-1">
            Article associé
          </p>
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition">
            Acheter en 2026 : taux immobiliers, frais de notaire et capacité d&apos;emprunt
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Taux à 3,2-3,4%, frais de notaire, capacité d&apos;emprunt, aides 2026 : tout ce qu&apos;il faut savoir pour acheter un bien immobilier au printemps 2026.
          </p>
        </Link>
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout comprendre sur le prêt immobilier
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment fonctionne notre simulateur ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Notre <strong>simulateur de prêt immobilier</strong> calcule en quelques secondes vos <strong>mensualités</strong> et le <strong>coût total du crédit</strong>. Renseignez le montant emprunté, le taux d&apos;intérêt, la durée et le taux d&apos;assurance emprunteur. Le calcul s&apos;effectue dans votre navigateur, sans envoi de données personnelles. L&apos;outil genere un récapitulatif complet (mensualité hors assurance, mensualité totale, coût des intérêts, coût de l&apos;assurance) ainsi qu&apos;un <strong>tableau d&apos;amortissement</strong> détaillant mois par mois la répartition entre capital, intérêts et assurance.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">La formule de calcul des mensualités</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Le calcul repose sur la formule de l&apos;<strong>annuité constante</strong>, utilisée par toutes les banques françaises :
            </p>
            <p className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center font-mono text-sm mb-3">
              M = C &times; (t/12) / (1 - (1 + t/12)<sup>-n&times;12</sup>)
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>M</strong> = mensualité hors assurance, <strong>C</strong> = capital emprunte, <strong>t</strong> = taux annuel en décimal, <strong>n</strong> = durée en années. Au début du prêt, la part des intérêts est élevée ; elle s&apos;inverse progressivement au profit du capital remboursé, comme le montre le tableau d&apos;amortissement.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Obtenir le meilleur taux immobilier</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>taux d&apos;intérêt</strong> influence le plus le coût total : 0,5 point d&apos;écart représente plusieurs milliers d&apos;euros. <strong>Comparez les offres</strong> d&apos;au moins 3-4 banques ou faites appel à un <strong>courtier en crédit immobilier</strong>. <strong>Soignez votre profil</strong> : apport personnel d&apos;au moins 10 % (idéalement 20 %), CDI avec ancienneté, taux d&apos;endettement sous 35 %, comptes bancaires sans découvert. <strong>Choisissez la bonne durée</strong> : un prêt sur 15 ans offre un taux inférieur à un prêt sur 25 ans, mais avec des mensualités plus élevées. Notre simulateur vous aide à trouver le meilleur compromis.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">L&apos;assurance emprunteur</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;<strong>assurance emprunteur</strong> peut représenter jusqu&apos;à <strong>30 % du coût total</strong> du crédit. Elle couvre décès, invalidité et incapacité de travail. Le taux moyen des contrats de groupe bancaires est de 0,30 à 0,40 %, mais la <strong>délégation d&apos;assurance</strong> permet d&apos;obtenir des taux inférieurs à 0,10 % pour les profils jeunes. Depuis la <strong>loi Lemoine (2022)</strong>, vous pouvez changer d&apos;assurance à tout moment, sans frais ni préavis. Notre simulateur intègre ce taux pour une estimation réaliste.
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">Conseils pour réussir votre projet immobilier</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Définissez votre <strong>budget global</strong> en incluant le prix du bien, les <strong>frais de notaire</strong> (7-8 % dans l&apos;ancien, 2-3 % dans le neuf), les travaux et une reserve de sécurité. Notre{" "}
              <a href="/outils/calcul-frais-de-notaire" className="text-blue-600 hover:underline">calculateur de frais de notaire</a>{" "}
              peut vous aider. Vérifiez votre éligibilité au <strong>PTZ</strong> (primo-accédants), au prêt Action Logement ou aux aides locales pour réduire le montant emprunté au taux du marché. Conservez une marge de manoeuvre : un taux d&apos;endettement de 30 % est plus confortable que le plafond de 35 % du HCSF, pour faire face aux imprévus.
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

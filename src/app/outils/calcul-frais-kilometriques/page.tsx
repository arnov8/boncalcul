import type { Metadata } from "next";
import CalculFraisKm from "./CalculFraisKm";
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
  title: "Calcul frais kilométriques 2026 — Barème fiscal gratuit",
  description:
    "Calculez vos frais kilométriques avec le barème fiscal 2026. Voiture, moto, cyclomoteur, majoration véhicule électrique. Simulateur gratuit, sans inscription.",
  keywords: [
    "frais kilométriques",
    "barème kilométrique 2026",
    "barème km",
    "indemnités kilométriques",
    "frais réels impôts",
    "calcul frais km",
    "barème fiscal kilométrique",
    "frais kilométriques voiture",
    "frais kilométriques moto",
    "déclaration frais réels",
  ],
  openGraph: {
    title: "Calcul frais kilométriques 2026 — Barème fiscal gratuit | BonCalcul.fr",
    description:
      "Calculez vos frais kilométriques avec le barème fiscal 2026. Voiture, moto, cyclomoteur, majoration véhicule électrique.",
    url: "https://www.boncalcul.fr/outils/calcul-frais-kilometriques",
    type: "website",
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-frais-kilometriques",
  },
};

const faqQuestions = [
  {
    question: "Qu'est-ce que le barème kilométrique ?",
    answer:
      "Le barème kilométrique est un barème publie chaque année par l'administration fiscale. Il permet aux salariés et aux professionnels de calculer le montant des frais liés à l'utilisation de leur véhicule personnel pour des déplacements professionnels. Il prend en compte la dépréciation du véhicule, les frais d'entretien et de réparation, les dépenses de pneumatiques, la consommation de carburant et les primes d'assurance.",
  },
  {
    question: "Quand utiliser les frais réels plutôt que l'abattement de 10 % ?",
    answer:
      "Les frais réels sont avantageux lorsque vos dépenses professionnelles réelles dépassent l'abattement forfaitaire de 10 % applique automatiquement sur vos salaires. C'est souvent le cas si vous parcourez une longue distance domicile-travail, si vous avez des frais de repas importants, ou si vous exercez une activité nécessitant des déplacements fréquents. Pour comparer, additionnez tous vos frais réels (kilométriques, repas, formation...) et vérifiez s'ils dépassent 10 % de votre salaire net imposable.",
  },
  {
    question: "Quels véhicules sont concernés par le barème kilométrique ?",
    answer:
      "Le barème kilométrique s'applique aux voitures (de 3 CV et moins à 7 CV et plus), aux motos de plus de 50 cm3 (de 1-2 CV a plus de 5 CV) et aux cyclomoteurs de moins de 50 cm3. Les véhicules électriques bénéficient d'une majoration de 20 % du montant calcule. Le barème couvre les déplacements domicile-travail et les trajets professionnels effectués avec un véhicule personnel.",
  },
  {
    question: "Comment justifier ses frais kilométriques auprès des impôts ?",
    answer:
      "Pour justifier vos frais kilométriques, vous devez conserver : la carte grise du véhicule (pour prouver la puissance fiscale), un releve précis des kilomètres parcourus à titre professionnel (carnet de bord, application GPS...), les justificatifs de votre lieu de travail (contrat, bulletins de salaire), et éventuellement les factures d'entretien. En cas de contrôle fiscal, l'administration peut vous demander ces documents sur les 3 dernières années.",
  },
  {
    question: "Frais réels ou abattement de 10 % : comment choisir ?",
    answer:
      "Par défaut, l'administration applique un abattement forfaitaire de 10 % sur vos salaires pour couvrir vos frais professionnels (minimum 509 euros et maximum 14 555 euros par personne pour les revenus 2025, déclarés en 2026). Si vos frais réels (kilométriques + repas + autres) dépassent ce montant, optez pour la déduction des frais réels. Attention, ce choix s'applique à l'ensemble de vos salaires, mais chaque membre du foyer choisit séparément. Utilisez notre simulateur pour comparer les deux options et déterminer la plus avantageuse.",
  },
];

export default function PageCalculFraisKilometriques() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul frais kilométriques 2026 — Barème fiscal gratuit",
          description:
            "Calculez vos frais kilométriques avec le barème fiscal 2026. Voiture, moto, cyclomoteur, majoration véhicule électrique.",
          url: "https://www.boncalcul.fr/outils/calcul-frais-kilometriques",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-frais-kilometriques"
        title={<>Calcul des frais kilométriques 2026</>}
        lead={<>Estimez vos indemnités kilométriques avec le barème fiscal officiel.
            Voiture, moto ou cyclomoteur. Gratuit, sans inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <CalculFraisKm />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-frais-kilometriques" />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur les frais kilométriques</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur les frais kilométriques
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le barème kilométrique 2026</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>barème kilométrique 2026</strong> est publié par l&apos;administration fiscale pour évaluer les frais de déplacement professionnel. Il tient compte de la <strong>puissance fiscale</strong> du véhicule et de la <strong>distance parcourue</strong>. Le barème couvre la dépréciation du véhicule, l&apos;assurance, l&apos;entretien, les pneumatiques et le carburant. Plus la puissance fiscale est élevée, plus le montant déductible par kilomètre augmente, car les coûts d&apos;utilisation sont généralement supérieurs.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Frais réels ou abattement de 10 %</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Chaque contribuable salarié a le choix entre la <strong>déduction forfaitaire de 10 %</strong> (appliquée automatiquement) et la <strong>déduction des frais réels</strong>. Les frais réels incluent les frais kilométriques, les frais de repas, les frais de formation et autres dépenses professionnelles. L&apos;option frais réels est avantageuse quand le total de vos dépenses professionnelles dépasse <strong>10 % de votre salaire net imposable</strong>. Notre simulateur vous aide à comparer les deux options.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les véhicules concernés</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Trois catégories de véhicules sont couvertes par le barème : les <strong>voitures</strong> (de 3 CV et moins à 7 CV et plus), les <strong>motos de plus de 50 cm3</strong> (de 1-2 CV a plus de 5 CV) et les <strong>cyclomoteurs de moins de 50 cm3</strong>. Chaque catégorie dispose de son propre barème avec des coefficients différents selon les tranches de distance. À noter : les véhicules de plus de 7 CV sont plafonnes au barème 7 CV pour les voitures.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Majoration de 20 % pour véhicules électriques</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Depuis l&apos;imposition des revenus 2020, les propriétaires de <strong>véhicules électriques</strong> (voitures, motos et cyclomoteurs) bénéficient d&apos;une <strong>majoration de 20 %</strong> du montant des frais kilométriques calculés avec le barème. Cette mesure vise à encourager la transition vers la mobilité électrique. La majoration s&apos;applique sur le montant total obtenu après application du barème standard. Exemple : pour un montant de base de 4 000 &euro;, la majoration porte le total à 4 800 &euro;.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les justificatifs nécessaires</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour déduire vos frais kilométriques, vous devez pouvoir justifier : la <strong>puissance fiscale</strong> de votre véhicule (carte grise), les <strong>kilomètres parcourus</strong> à titre professionnel (carnet de bord détaillé avec dates, trajets et motifs), votre <strong>lieu de travail</strong> (contrat, attestation employeur) et la réalité de vos déplacements. Conservez ces documents pendant <strong>3 ans</strong> en cas de contrôle fiscal. Les applications GPS professionnelles facilitent grandement ce suivi.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Optimiser sa déclaration avec les frais réels</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour maximiser votre déduction, pensez à inclure <strong>tous vos frais professionnels</strong> : frais kilométriques (domicile-travail et déplacements pro), frais de repas (sans justificatif détaillé : 5,45 &euro; déductible par repas pour les revenus 2025), frais de formation, cotisations syndicales, frais de télétravail. Additionnez le tout et comparez avec l&apos;abattement de 10 %. Attention : l&apos;option frais réels s&apos;applique à <strong>l&apos;ensemble de vos salaires</strong>, mais elle est individuelle : dans un couple, chacun choisit la déduction qui lui convient.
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

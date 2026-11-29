import type { Metadata } from "next";
import CalculChargesMicro from "./CalculChargesMicro";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul charges micro-entrepreneur 2026 — Simulateur gratuit",
  description:
    "Calculez vos charges de micro-entrepreneur en 2026 : cotisations sociales URSSAF, CFP, versement libératoire, ACRE. Simulateur gratuit et à jour.",
  keywords: [
    "micro-entrepreneur",
    "auto-entrepreneur",
    "charges sociales",
    "URSSAF",
    "cotisations micro-entreprise",
    "simulateur micro-entrepreneur",
    "calcul charges auto-entrepreneur",
    "ACRE",
    "versement libératoire",
    "CFP micro-entreprise",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-charges-micro-entrepreneur",
  },
  openGraph: {
    title:
      "Calcul charges micro-entrepreneur 2026 — Simulateur gratuit | BonCalcul.fr",
    description:
      "Calculez vos charges de micro-entrepreneur : cotisations URSSAF, CFP, versement libératoire, ACRE. Taux 2026 à jour.",
    url: "https://www.boncalcul.fr/outils/calcul-charges-micro-entrepreneur",
    type: "website",
  },
};

const faqQuestions = [
  {
    question:
      "Quels sont les taux de cotisations sociales en micro-entreprise en 2026 ?",
    answer:
      "En 2026, les taux de cotisations sociales pour les micro-entrepreneurs sont de 12,3 % pour la vente de marchandises (BIC), 21,2 % pour les prestations de services BIC, 25,6 % pour les prestations de services et activités libérales non réglementées (BNC, Sécurité sociale des indépendants) et 23,2 % pour les professions libérales réglementées relevant de la Cipav. Ces taux couvrent l'ensemble des cotisations sociales obligatoires : maladie, retraite, invalidité-décès, allocations familiales et CSG-CRDS.",
  },
  {
    question:
      "Quel est le plafond de chiffre d'affaires en micro-entreprise en 2026 ?",
    answer:
      "Le plafond de chiffre d'affaires annuel en micro-entreprise est de 203 100 euros pour les activités de vente de marchandises (BIC) et de 83 600 euros pour les prestations de services (BIC et BNC) et les activités libérales, pour 2026, 2027 et 2028. Si vous dépassez ces seuils pendant deux années consécutives, vous basculez automatiquement vers le régime réel d'imposition.",
  },
  {
    question: "L'ACRE, c'est quoi et comment en bénéficier ?",
    answer:
      "L'ACRE (Aide à la Création ou à la Reprise d'une Entreprise) permet aux créateurs de micro-entreprise de bénéficier d'une réduction de leurs cotisations sociales jusqu'à la fin du 3e trimestre civil qui suit le début d'activité (12 mois au plus). Pour les activités créées ou reprises depuis le 1er juillet 2026, la réduction est de 25 % (contre 50 % auparavant). Depuis le 1er janvier 2026, elle est réservée à certains publics : demandeurs d'emploi, bénéficiaires du RSA ou de l'ASS, jeunes de 18 à 25 ans, créateurs en quartier prioritaire ou en zone France ruralités revitalisation, etc. La demande se fait auprès de l'Urssaf au plus tard 60 jours après la création, à condition de ne pas en avoir bénéficié au cours des 3 années précédentes.",
  },
  {
    question:
      "Un micro-entrepreneur doit-il payer la CFE et l'impôt sur le revenu ?",
    answer:
      "Oui. La CFE (Cotisation Foncière des Entreprises) est due chaque année par les micro-entrepreneurs, sauf la première année d'activité. Elle n'est pas due non plus si le chiffre d'affaires ne dépasse pas 5 000 euros. Son montant dépend de la commune et de la valeur locative du local utilisé. Concernant l'impôt sur le revenu, le micro-entrepreneur peut opter pour le versement libératoire (1 à 2,2 % du CA selon l'activité) ou intégrer ses revenus dans sa déclaration annuelle avec un abattement forfaitaire (71 % vente, 50 % services BIC, 34 % BNC).",
  },
  {
    question:
      "Quelle est la différence entre micro-entreprise et EURL ?",
    answer:
      "La micro-entreprise est un régime fiscal simplifie avec des cotisations calculées sur le chiffre d'affaires, sans déduction de charges réelles, des plafonds de CA et une comptabilité allégée. L'EURL (Entreprise Unipersonnelle à Responsabilité Limitée) est une société avec une personnalité morale distincte, qui permet de déduire les charges réelles, n'a pas de plafond de CA et offre une meilleure protection du patrimoine personnel. La micro-entreprise est idéale pour démarrer, tandis que l'EURL convient mieux aux activités avec des charges importantes ou un CA élevé.",
  },
];

export default function PageChargesMicroEntrepreneur() {
  const appJsonLd = webApplicationJsonLd({
    name: "Calculateur charges micro-entrepreneur 2026",
    description:
      "Simulateur gratuit pour calculer vos charges de micro-entrepreneur : cotisations sociales, CFP, versement libératoire, ACRE. Taux 2026 à jour.",
    url: "https://www.boncalcul.fr/outils/calcul-charges-micro-entrepreneur",
  });

  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-charges-micro-entrepreneur"
        title={<>Calcul charges{" "}
            <span className="text-blue-600">micro-entrepreneur</span> 2026</>}
        lead={<>Estimez vos cotisations sociales, contributions et revenu net en
            micro-entreprise. Taux URSSAF 2026 à jour, avec option ACRE et
            versement libératoire.</>}
      />

      {/* Tool */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <CalculChargesMicro />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-charges-micro-entrepreneur" />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur les charges micro-entrepreneur</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur les charges micro-entrepreneur en 2026
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              Le statut micro-entrepreneur en 2026
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>statut micro-entrepreneur</strong> (anciennement
              auto-entrepreneur) est le régime le plus simple pour créer une
              activité en France. Les cotisations sont calculées en pourcentage
              du <strong>chiffre d&apos;affaires encaisse</strong> : pas de CA,
              pas de charges. Ce régime bénéficie d&apos;une comptabilité
              ultra-simplifiée (livre de recettes et registre des achats) et
              d&apos;une franchise de TVA sous certains seuils. En 2026, il
              reste le choix privilegie de plus de 2 millions d&apos;actifs en
              France.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              Les cotisations sociales
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les <strong>cotisations sociales URSSAF</strong> couvrent
              l&apos;assurance maladie, la retraite de base et complémentaire,
              les allocations familiales, l&apos;invalidité-décès et la
              CSG-CRDS. Le taux varie selon l&apos;activité :{" "}
              <strong>12,3 %</strong> pour la vente de marchandises,{" "}
              <strong>21,2 %</strong> pour les services BIC,{" "}
              <strong>25,6 %</strong> pour les services BNC et{" "}
              <strong>23,2 %</strong> pour les professions libérales réglementées (Cipav). Ces
              cotisations sont déclarées et payées mensuellement ou
              trimestriellement via le site autoentrepreneur.urssaf.fr.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              Le versement libératoire de l&apos;impôt
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>versement libératoire</strong> permet de payer
              l&apos;impôt sur le revenu en même temps que les cotisations
              sociales, à un taux fixe appliqué sur le CA :{" "}
              <strong>1,0 %</strong> pour la vente,{" "}
              <strong>1,7 %</strong> pour les services BIC et{" "}
              <strong>2,2 %</strong> pour les BNC. Cette option est accessible
              si le revenu fiscal de référence du foyer ne dépasse pas un
              certain seuil (pour l&apos;option en 2026, 29 315 euros par part de
              revenu fiscal de référence 2024). Elle
              simplifie la gestion fiscale mais n&apos;est pas toujours
              avantageuse, notamment pour les foyers peu ou pas imposés.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              Les plafonds de chiffre d&apos;affaires
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              En 2026, le plafond de CA est de{" "}
              <strong>203 100 euros</strong> pour les activités de vente de
              marchandises et de <strong>83 600 euros</strong> pour les
              prestations de services et activités libérales. En cas de
              dépassement deux années consécutives, le micro-entrepreneur bascule
              au régime réel. Attention également aux seuils de TVA : au-delà de
              85 000 euros (vente) ou 37 500 euros (services), la TVA doit être
              facturée aux clients (dès 93 500 ou 41 250 euros en cours d&apos;année).
              Ces plafonds sont proratisés en cas de création en cours
              d&apos;année.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              L&apos;ACRE en première année
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;<strong>ACRE</strong> (Aide à la Création ou à la Reprise
              d&apos;une Entreprise) offre, pour les activités créées depuis le
              1er juillet 2026, une{" "}
              <strong>réduction de 25 % des cotisations sociales</strong> (50 %
              auparavant) jusqu&apos;à la fin du 3e trimestre civil suivant le
              début d&apos;activité, soit 12 mois au plus. Ainsi, un prestataire de
              services BNC paiera 19,2 % au lieu de 25,6 %. Depuis le 1er janvier
              2026, l&apos;ACRE est réservée à certains publics (demandeur
              d&apos;emploi, bénéficiaire du RSA ou de l&apos;ASS, jeune de 18 à
              25 ans, etc.) et doit être demandée à l&apos;URSSAF au plus tard 60
              jours après la création de l&apos;entreprise. C&apos;est un levier puissant pour démarrer
              avec des charges réduites.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              La CFE et autres taxes
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Au-delà des cotisations sociales, le micro-entrepreneur paie
              la <strong>Contribution Formation Professionnelle</strong> (CFP :
              0,1 à 0,3 % du CA), la{" "}
              <strong>Taxe pour Frais de Chambre Consulaire</strong> (TFC : 0,015 %
              à 0,48 % selon l&apos;activité, rien pour les professions
              libérales) et la{" "}
              <strong>CFE</strong> (Cotisation Foncière des Entreprises), dont le
              montant dépend de la commune (entre 200 et 2 000 euros environ).
              La CFE est exonérée l&apos;année de création et lorsque le
              chiffre d&apos;affaires ne dépasse pas 5 000 euros. La CFP
              ouvre droit à des formations financées par les fonds de formation
              (AGEFICE, FIFPL, FAFCEA).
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

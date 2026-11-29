import type { Metadata } from "next";
import SimulateurRupture from "./SimulateurRupture";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Simulateur rupture conventionnelle 2026 — Calcul indemnité gratuit",
  description:
    "Calculez gratuitement votre indemnité de rupture conventionnelle 2026. Indemnité légale minimale, estimation allocation chômage ARE, durée des droits. Résultat instantané, sans inscription.",
  keywords: [
    "rupture conventionnelle",
    "indemnité rupture conventionnelle",
    "simulateur rupture conventionnelle",
    "calcul indemnité rupture conventionnelle",
    "chômage ARE rupture conventionnelle",
    "indemnité légale rupture conventionnelle",
    "rupture conventionnelle 2026",
    "allocation chômage rupture conventionnelle",
  ],
  alternates: {
    canonical:
      "https://www.boncalcul.fr/outils/simulateur-rupture-conventionnelle",
  },
  openGraph: {
    title:
      "Simulateur rupture conventionnelle 2026 — Calcul indemnité gratuit | BonCalcul.fr",
    description:
      "Calculez votre indemnité de rupture conventionnelle et votre allocation chômage ARE. Simulateur 2026 gratuit et instantané.",
    url: "https://www.boncalcul.fr/outils/simulateur-rupture-conventionnelle",
    type: "website",
  },
};

const faqQuestions = [
  {
    question: "Qu'est-ce qu'une rupture conventionnelle ?",
    answer:
      "La rupture conventionnelle est un mode de rupture amiable du CDI, negocie entre le salarié et l'employeur. Créée par la loi du 25 juin 2008, elle permet de mettre fin au contrat d'un commun accord, avec le versement d'une indemnité spécifique au moins égale à l'indemnité légale de licenciement. Contrairement à la démission, elle ouvre droit aux allocations chômage (ARE). La procédure est encadrée : un ou plusieurs entretiens, un délai de rétractation de 15 jours calendaires, puis une demande d'homologation auprès de la DREETS.",
  },
  {
    question:
      "Comment est calculée l'indemnité minimale de rupture conventionnelle ?",
    answer:
      "L'indemnité spécifique de rupture conventionnelle ne peut être inférieure à l'indemnité légale de licenciement (article L.1237-13 du Code du travail). Le calcul repose sur le salaire de référence et l'ancienneté : 1/4 de mois de salaire par année d'ancienneté pour les 10 premières années, puis 1/3 de mois de salaire par année au-delà de 10 ans. Les mois incomplets sont pris en compte au prorata. Exemple : pour 5 ans d'ancienneté et 3 000 euros brut mensuel, l'indemnité minimale est de 3 750 euros.",
  },
  {
    question:
      "Quel est le délai de rétractation et la procédure d'homologation ?",
    answer:
      "Après la signature de la convention de rupture, chaque partie dispose d'un délai de rétractation de 15 jours calendaires. Passe ce délai, la partie la plus diligente adresse une demande d'homologation à la DREETS (ex-Direccte). L'administration dispose alors de 15 jours ouvrables pour vérifier la liberté du consentement et le respect de l'indemnité minimale. L'absence de réponse dans ce délai vaut homologation. Au total, la procédure dure au minimum 30 à 45 jours entre le premier entretien et la fin effective du contrat.",
  },
  {
    question:
      "A-t-on droit au chômage après une rupture conventionnelle ?",
    answer:
      "Oui, c'est l'un des principaux avantages de la rupture conventionnelle. Le salarié bénéficie des allocations chômage (ARE) dans les mêmes conditions qu'un licenciement. Il faut toutefois remplir les conditions générales : avoir travaille au moins 6 mois au cours des 24 derniers mois, s'inscrire a France Travail (ex-Pôle Emploi) et rechercher activement un emploi. Un délai de carence s'applique : 7 jours + indemnité compensatrice de congés payés + diffère spécifique lie à l'indemnité supra-légale.",
  },
  {
    question:
      "Quelle est la fiscalité de l'indemnité de rupture conventionnelle ?",
    answer:
      "L'indemnité de rupture conventionnelle bénéficie d'un régime fiscal avantageux. La fraction correspondant à l'indemnité légale ou conventionnelle est exonérée d'impôt sur le revenu. Au-delà, l'exonération est plafonnée au plus avantageux entre 2 fois la rémunération annuelle brute de l'année précédente ou 50 % du montant total, dans la limite de 6 PASS (environ 278 208 euros en 2026). Un forfait social de 20 % est du par l'employeur sur la part exonérée de cotisations sociales. Depuis le 1er septembre 2023, ce forfait social est passé à 30 % pour les salariés en droit de faire valoir une pension de retraite.",
  },
];

export default function PageSimulateurRuptureConventionnelle() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur rupture conventionnelle 2026",
          description:
            "Calculez gratuitement votre indemnité de rupture conventionnelle et votre allocation chômage ARE. Simulateur 2026.",
          url: "https://www.boncalcul.fr/outils/simulateur-rupture-conventionnelle",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="simulateur-rupture-conventionnelle"
        title={<>Simulateur{" "}
            <span className="text-blue-600">rupture conventionnelle</span> 2026</>}
        lead={<>Calculez votre indemnité de rupture conventionnelle et estimez vos
            allocations chômage ARE en quelques secondes. Gratuit, sans
            inscription.</>}
      />

      {/* Tool */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <SimulateurRupture />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="simulateur-rupture-conventionnelle" />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la rupture conventionnelle</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur la rupture conventionnelle en 2026
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              La rupture conventionnelle en 2026
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>rupture conventionnelle</strong> reste en 2026 le mode
              de rupture amiable le plus utilise en France, avec plus de 500 000
              conventions homologuées chaque année. Elle permet au salarié en CDI
              de quitter son entreprise d&apos;un commun accord tout en
              conservant ses <strong>droits au chômage</strong>. Depuis sa
              création en 2008, les règles sont restées stables : entretien(s),
              signature, <strong>délai de rétractation de 15 jours</strong>, puis
              homologation par la DREETS. Le principal changement récent concerne
              le <strong>forfait social</strong>, passe à 30 % pour les salariés
              en âge de faire valoir leurs droits à la retraite.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              L&apos;indemnité légale minimale
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;indemnité spécifique de rupture conventionnelle ne peut être
              inférieure à l&apos;<strong>indemnité légale de licenciement</strong>{" "}
              (art. L.1237-13 du Code du travail). Le calcul repose sur le{" "}
              <strong>salaire de référence</strong> : <strong>1/4 de mois</strong>{" "}
              par année d&apos;ancienneté pour les 10 premières années, puis{" "}
              <strong>1/3 de mois</strong> au-delà. Les mois incomplets sont pris
              en compte au prorata. Pour un salarié à 3 000 &euro; brut avec 5
              ans d&apos;ancienneté, le minimum est de{" "}
              <strong>3 750 &euro;</strong>. Ce plancher est non négociable à la
              baisse.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              La procédure étape par étape
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>1. Entretien(s) :</strong> au moins un entretien entre le
              salarié et l&apos;employeur. Le salarié peut se faire assister par
              un collègue ou un conseiller.{" "}
              <strong>2. Signature :</strong> la convention de rupture est signée
              par les deux parties, fixant la date de fin et le montant de
              l&apos;indemnité.{" "}
              <strong>3. Rétractation :</strong> chaque partie dispose de 15
              jours calendaires pour se rétracter par courrier.{" "}
              <strong>4. Homologation :</strong> la demande est envoyée à la
              DREETS qui dispose de 15 jours ouvrables pour répondre. Le silence
              vaut acceptation. Comptez au minimum <strong>30 à 45 jours</strong>{" "}
              entre le premier entretien et la fin effective du contrat.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              Les droits au chômage (ARE)
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La rupture conventionnelle ouvre droit à l&apos;
              <strong>allocation de retour à l&apos;emploi (ARE)</strong> dans
              les mêmes conditions qu&apos;un licenciement. Le montant
              journalier est calculé à partir du{" "}
              <strong>salaire journalier de référence (SJR)</strong> : le plus
              élevé entre 40,4 % du SJR + 12,95 &euro; et 57 % du SJR. La durée
              d&apos;indemnisation correspond à la durée d&apos;emploi, plafonnée
              a <strong>24 mois</strong> (moins de 53 ans),{" "}
              <strong>27 mois</strong> (53-54 ans) ou{" "}
              <strong>30 mois</strong> (55 ans et plus). Un délai de carence
              s&apos;applique avant le premier versement.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              La fiscalité de l&apos;indemnité
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;indemnité de rupture conventionnelle bénéficie d&apos;un{" "}
              <strong>régime fiscal avantageux</strong>. La fraction
              correspondant à l&apos;indemnité légale ou conventionnelle est{" "}
              <strong>totalement exonérée d&apos;impôt</strong> sur le revenu.
              Au-delà, l&apos;exonération est plafonnée au plus avantageux entre
              2 fois la rémunération annuelle brute ou 50 % du montant total,
              dans la limite de <strong>6 PASS</strong> (environ 278 208 &euro;
              en 2026). Cote employeur, un{" "}
              <strong>forfait social de 20 %</strong> s&apos;applique sur la part
              exonérée de cotisations (30 % si le salarié peut liquider sa
              retraite).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">
              Négocier au-delà du minimum légal
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              En pratique, la majorité des ruptures conventionnelles sont
              négociées <strong>au-dessus du minimum légal</strong>. L&apos;
              <strong>indemnité supra-légale</strong> peut atteindre 1 à 3 mois
              de salaire supplémentaires selon le contexte : ancienneté
              importante, difficulté à retrouver un emploi, volonté de
              l&apos;employeur d&apos;éviter un contentieux. Pour négocier
              efficacement, préparez vos arguments (ancienneté, compétences
              rares, projets en cours), connaissez votre convention collective et
              n&apos;hésitez pas à prendre le temps de la réflexion pendant le{" "}
              <strong>délai de rétractation</strong>.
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

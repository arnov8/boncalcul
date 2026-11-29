import type { Metadata } from "next";
import SimulateurImpot from "./SimulateurImpot";
import Link from "next/link";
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
  title: "Simulateur impôt sur le revenu 2026 — Calcul gratuit et instantané",
  description:
    "Simulez votre impôt sur le revenu 2026 (revenus 2025) gratuitement. Barème progressif, quotient familial, taux marginal et moyen d'imposition. Résultat instantané, sans inscription.",
  keywords: [
    "simulateur impôt 2026",
    "calcul impôt sur le revenu",
    "simulateur impôt revenu",
    "barème impôt 2025",
    "quotient familial",
    "taux marginal imposition",
    "calcul impôt en ligne",
    "impôt sur le revenu France",
    "simulateur fiscal",
    "tranches imposition 2025",
  ],
  openGraph: {
    title: "Simulateur impôt sur le revenu 2026 — Calcul gratuit | BonCalcul.fr",
    description:
      "Calculez votre impôt sur le revenu 2026 avec le barème progressif, le quotient familial et le détail par tranche. Gratuit et instantané.",
    url: "https://www.boncalcul.fr/outils/simulateur-impot-revenu",
    type: "website",
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/simulateur-impot-revenu",
  },
};

const faqQuestions = [
  {
    question: "Comment est calculé l'impôt sur le revenu en France ?",
    answer:
      "L'impôt sur le revenu est calculé selon un barème progressif compose de 5 tranches. Le revenu net imposable est d'abord divise par le nombre de parts fiscales du foyer (quotient familial). Ce quotient est ensuite soumis au barème, et l'impôt obtenu est multiplié par le nombre de parts. Ce mécanisme permet de tenir compte de la situation familiale du contribuable.",
  },
  {
    question: "Quelles sont les tranches d'imposition en 2026 ?",
    answer:
      "Le barème progressif de l'impôt sur le revenu 2026 (appliqué aux revenus 2025, fixé par la loi de finances pour 2026) comporte 5 tranches : 0 % jusqu'à 11 600 euros, 11 % de 11 601 à 29 579 euros, 30 % de 29 580 à 84 577 euros, 41 % de 84 578 à 181 917 euros, et 45 % au-delà de 181 917 euros. Les seuils ont été revalorisés de 0,9 % par rapport à l'année précédente.",
  },
  {
    question: "Qu'est-ce que le quotient familial et comment fonctionne-t-il ?",
    answer:
      "Le quotient familial est un mécanisme qui divise le revenu imposable par un nombre de parts fiscales dépendant de la composition du foyer. Une personne célibataire à 1 part, un couple marie ou pacsé à 2 parts. Chacun des deux premiers enfants à charge ajoute 0,5 part, et chaque enfant à partir du troisième ajoute 1 part. Ce système réduit l'impôt des familles en abaissant le taux marginal applique.",
  },
  {
    question: "Quelle est la différence entre le taux marginal et le taux moyen d'imposition ?",
    answer:
      "Le taux marginal d'imposition (TMI) est le taux de la tranche la plus élevée dans laquelle se situe votre revenu. Il s'applique uniquement à la fraction de revenu qui dépasse le seuil de cette tranche. Le taux moyen d'imposition représente le pourcentage réel de votre revenu total consacre à l'impôt (impôt divise par le revenu). Le taux moyen est toujours inférieur au taux marginal grâce à la progressivité du barème.",
  },
  {
    question: "Les résultats de ce simulateur sont-ils fiables ?",
    answer:
      "Ce simulateur utilise le barème officiel de l'impôt sur le revenu 2026 (revenus 2025) et la méthode de calcul par quotient familial conforme à la législation fiscale française. Les calculs sont effectués intégralement dans votre navigateur, aucune donnée n'est transmise à nos serveurs. Il applique la décote, le plafonnement des effets du quotient familial et la demi-part de parent isolé. Les résultats restent indicatifs : les réductions et crédits d'impôt ne sont pas pris en compte. Pour une déclaration officielle, consultez le site impôts.gouv.fr.",
  },
];

export default function PageSimulateurImpot() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur impôt sur le revenu 2026",
          description:
            "Simulez votre impôt sur le revenu 2026 gratuitement. Barème progressif, quotient familial, taux marginal et moyen d'imposition.",
          url: "https://www.boncalcul.fr/outils/simulateur-impot-revenu",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="simulateur-impot-revenu"
        title={<>Simulateur d&apos;impôt sur le revenu 2026</>}
        lead={<>Calculez instantanément votre impôt sur le revenu avec le barème
            progressif 2026 (revenus 2025), le quotient familial et le détail par tranche.
            Gratuit, sans inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <SimulateurImpot />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="simulateur-impot-revenu" />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur l&apos;impôt sur le revenu</>} />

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
            Calendrier, barème, nouveautés, déductions et erreurs à éviter : tout savoir pour réussir votre déclaration d&apos;impôts 2026.
          </p>
        </Link>
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Comprendre l&apos;impôt sur le revenu en France
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment fonctionne l&apos;impôt sur le revenu ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;<strong>impôt sur le revenu (IR)</strong> est un impôt direct prélève sur les revenus des personnes physiques résidant en France, calculé chaque année sur les revenus de l&apos;année précédente. Depuis 2019, le <strong>prélèvement à la source</strong> collecte l&apos;impôt directement sur les salaires et pensions chaque mois. L&apos;IR est <strong>progressif</strong> : plus vos revenus sont élevés, plus le taux augmente, contrairement aux impôts proportionnels comme la CSG.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le barème progressif 2026</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le barème comporte <strong>5 tranches</strong> avec des taux croissants, chaque tranche ne s&apos;appliquant qu&apos;a la portion de revenu concernée. <strong>Jusqu&apos;à 11 600 euros :</strong> 0%. <strong>De 11 601 à 29 579 euros :</strong> 11%. <strong>De 29 580 à 84 577 euros :</strong> 30%. <strong>De 84 578 à 181 917 euros :</strong> 41%. <strong>Au-delà de 181 917 euros :</strong> 45%. Ce barème s&apos;applique aux revenus 2025 ; ses seuils ont été revalorisés de 0,9 % par la loi de finances pour 2026.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le quotient familial</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>quotient familial</strong> adapte l&apos;impôt à la taille du foyer en divisant le revenu imposable par un nombre de <strong>parts fiscales</strong>. Célibataire : 1 part. Couple marié/pacsé : 2 parts. Les 2 premiers enfants ajoutent 0,5 part chacun, puis 1 part par enfant supplémentaire. Le quotient est soumis au barème, puis l&apos;impôt est multiplié par le nombre de parts. L&apos;avantage est <strong>plafonné</strong> à 1 807 euros par demi-part supplémentaire (revenus 2025).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Déductions, réductions et crédits d&apos;impôt</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Les déductions</strong> diminuent le revenu soumis au barème (pensions alimentaires, cotisations PER, abattement de 10% pour frais professionnels). <strong>Les réductions d&apos;impôt</strong> diminuent directement l&apos;impôt sans remboursement possible (dons aux associations, investissement Pinel, capital PME). <strong>Les crédits d&apos;impôt</strong> fonctionnent comme les réductions mais peuvent donner lieu à un remboursement (garde d&apos;enfants, emploi à domicile).
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">Comment optimiser son impôt sur le revenu ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Épargne retraite (PER) :</strong> versements déductibles du revenu imposable (plafond de 10% des revenus), particulièrement efficace dans les tranches à 30% ou plus. <strong>Dons aux associations :</strong> réduction de 66% du montant versé (75% pour l&apos;aide aux personnes en difficulté), dans la limite de 20% du revenu imposable. <strong>Emploi à domicile :</strong> crédit d&apos;impôt de 50% des sommes versées, plafonne à 12 000 euros/an. <strong>Investissement locatif :</strong> dispositif Denormandie (ancien avec travaux, jusqu&apos;au 31 décembre 2027) pour des réductions étalées sur plusieurs années ; le Pinel est fermé aux nouveaux investissements depuis le 1er janvier 2025. Pour une estimation complète, consultez <strong>impôts.gouv.fr</strong>.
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

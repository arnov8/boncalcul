import type { Metadata } from "next";
import CoutSalarie from "./CoutSalarie";
import {
  JsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieCoutSalarie from "@/components/infographics/InfographieCoutSalarie";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Coût d'un salarié pour l'employeur — Simulateur charges patronales 2026",
  description:
    "Calculez le coût total d'un salarié pour l'employeur en France : charges patronales, super brut, détail de toutes les cotisations. Cadre et non-cadre. Gratuit.",
  keywords: [
    "coût salarié employeur",
    "charges patronales",
    "super brut",
    "coût total employeur",
    "cotisations patronales",
    "simulateur charges employeur",
    "coût embauche salarié",
    "charges sociales employeur 2026",
    "calcul super brut",
  ],
  openGraph: {
    title: "Coût d'un salarié pour l'employeur — Simulateur charges patronales | BonCalcul.fr",
    description:
      "Calculez le coût total d'un salarié pour l'employeur : charges patronales, super brut, détail des cotisations. Cadre et non-cadre.",
    url: "https://www.boncalcul.fr/outils/cout-salarie-employeur",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=cout-salarie-employeur`,
        width: 1200,
        height: 630,
        alt: "Coût Salarié Employeur — BonCalcul.fr",
      },
    ],
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/cout-salarie-employeur",
  },
};

const faqQuestions = [
  {
    question: "Quel est le coût réel d'un salarié pour l'employeur ?",
    answer:
      "Le coût réel d'un salarié pour l'employeur correspond au salaire brut auquel s'ajoutent les charges patronales. En France, ces charges représentent en moyenne 25 à 42 % du salaire brut selon le statut (cadre ou non-cadre) et le niveau de rémunération. Le coût total, appelé « super brut », inclut sécurité sociale, retraite, chômage, prévoyance, mutuelle, formation et taxes.",
  },
  {
    question: "Quelle est la différence entre les charges d'un cadre et d'un non-cadre ?",
    answer:
      "Les cadres ont des cotisations de retraite complémentaire plus élevées (environ 12,95 % contre 7,87 % pour les non-cadres en tranche 1) et une cotisation prévoyance cadre obligatoire de 1,50 %. Au total, un cadre coûte environ 5 à 7 % de plus en charges patronales qu'un non-cadre au même salaire brut.",
  },
  {
    question: "Qu'est-ce que le « super brut » ?",
    answer:
      "Le « super brut » désigne le coût total d'un salarié pour l'employeur, c'est-a-dire le salaire brut additionne de l'ensemble des charges patronales. C'est le montant réel que l'entreprise doit débourser chaque mois pour employer un salarié. Il est en général 1,25 à 1,45 fois le salaire brut.",
  },
  {
    question: "Quelles sont les principales charges patronales en France ?",
    answer:
      "Les principales charges patronales incluent : la sécurité sociale (maladie 7 %, vieillesse 10,57 %), les allocations familiales (3,45 ou 5,25 %), le chômage (4,05 %), la retraite complémentaire (7,87 à 12,95 %), la CEG (2,15 %), le FNAL (0,50 %), les accidents du travail (~1,50 %), la CSA (0,30 %), la formation (1 %), la taxe d'apprentissage (0,68 %) et la mutuelle (~50 euros/mois).",
  },
  {
    question: "Comment réduire le coût d'un salarié pour l'employeur ?",
    answer:
      "Plusieurs dispositifs permettent de réduire le coût employeur : la réduction générale de cotisations (ex-réduction Fillon) pour les salaires inférieurs à 1,6 SMIC, les exonérations liées aux zones franches (ZFU, ZRR), le crédit d'impôt pour certaines embauches, les aides à l'apprentissage, et les allègements spécifiques pour les jeunes entreprises innovantes (JEI).",
  },
];

export default function PageCoutSalarieEmployeur() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Coût d'un salarié pour l'employeur — Simulateur charges patronales 2026",
          description:
            "Calculez le coût total d'un salarié pour l'employeur en France : charges patronales, super brut, détail des cotisations.",
          url: "https://www.boncalcul.fr/outils/cout-salarie-employeur",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="cout-salarie-employeur"
        title={<>Coût d&apos;un salarié pour l&apos;employeur</>}
        lead={<>Calculez le coût total employeur (super brut), les charges
            patronales et le détail de chaque cotisation. Cadre ou non-cadre.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <CoutSalarie />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="cout-salarie-employeur" />

        <InfographieCoutSalarie />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le coût d&apos;un salarié</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur le coût d&apos;un salarié pour l&apos;employeur
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Charges patronales : comment ca marche ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les <strong>charges patronales</strong> sont les cotisations sociales que l&apos;employeur verse en plus du salaire brut. Elles financent la <strong>sécurité sociale</strong> (maladie, vieillesse), l&apos;<strong>assurance chômage</strong>, la <strong>retraite complémentaire</strong>, la <strong>formation professionnelle</strong> et la <strong>prévoyance</strong>. Leur taux total varie de 25 &agrave; 42 % du brut selon le statut et le niveau de salaire.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Super brut : le vrai coût d&apos;un salarié</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>super brut</strong> est le montant total que l&apos;entreprise débourse pour un salarié. Il comprend le <strong>salaire brut</strong> + les <strong>charges patronales</strong>. Pour un salarié non-cadre &agrave; 2 500 &euro; brut, le super brut se situe autour de 3 300 &euro;. Pour un cadre, il peut dépasser 3 500 &euro;. C&apos;est cette somme qui impacte réellement la trésorerie de l&apos;entreprise.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Cadre vs non-cadre : quelle différence de coût ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le statut <strong>cadre</strong> entraîne des cotisations supplémentaires : <strong>retraite complémentaire</strong> plus élevée (12,95 % contre 7,87 % en tranche 1) et <strong>prévoyance cadre obligatoire</strong> (1,50 %). Au total, un cadre coûte environ <strong>5 &agrave; 7 % de plus</strong> en charges patronales qu&apos;un non-cadre &agrave; salaire brut identique.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment optimiser le coût salarial ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Plusieurs leviers permettent de <strong>réduire les charges</strong> : la <strong>réduction générale</strong> (ex-Fillon) pour les bas salaires, les <strong>exonérations ZFU/ZRR</strong>, les <strong>aides &agrave; l&apos;embauche</strong> (apprentissage, contrats pro), les <strong>cheques-repas</strong>, l&apos;<strong>intéressement</strong> et la <strong>participation</strong>. Ces dispositifs peuvent réduire significativement le coût total employeur.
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

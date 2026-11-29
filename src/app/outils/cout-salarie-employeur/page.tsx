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
      "Le coût réel d'un salarié pour l'employeur correspond au salaire brut auquel s'ajoutent les charges patronales. En 2026, après la réduction générale dégressive unique (RGDU), ces charges vont de moins de 10 % du salaire brut au niveau du SMIC à environ 45 % pour les salaires élevés, selon le statut (cadre ou non-cadre) et le niveau de rémunération. Le coût total, appelé « super brut », inclut sécurité sociale, retraite, chômage, prévoyance, mutuelle, formation et taxes.",
  },
  {
    question: "Quelle est la différence entre les charges d'un cadre et d'un non-cadre ?",
    answer:
      "Les taux de retraite complémentaire Agirc-Arrco sont les mêmes pour tous les salariés : 4,72 % (part patronale) jusqu'au plafond de la Sécurité sociale (4 005 € par mois en 2026), puis 12,95 % au-delà, cadre ou non. Le cadre ajoute une prévoyance obligatoire de 1,50 % sur la tranche 1 (soumise au forfait social de 8 %) et la contribution Apec (0,036 %). Au total, un cadre coûte environ 1,7 point de charges patronales de plus qu'un non-cadre au même salaire brut.",
  },
  {
    question: "Qu'est-ce que le « super brut » ?",
    answer:
      "Le « super brut » désigne le coût total d'un salarié pour l'employeur, c'est-a-dire le salaire brut additionne de l'ensemble des charges patronales. C'est le montant réel que l'entreprise doit débourser chaque mois pour employer un salarié. Il représente environ 1,09 fois le salaire brut au niveau du SMIC et jusqu'à 1,45 fois pour les salaires élevés.",
  },
  {
    question: "Quelles sont les principales charges patronales en France ?",
    answer:
      "Les principales charges patronales 2026 incluent : la sécurité sociale (maladie 13 %, vieillesse 10,66 %), les allocations familiales (5,25 %), le chômage (4,00 %) et l'AGS (0,25 %), la retraite complémentaire Agirc-Arrco (4,72 % jusqu'au plafond, 12,95 % au-delà) et la CEG (1,29 % / 1,62 %), le FNAL (0,10 % ou 0,50 % selon l'effectif), les accidents du travail (taux variable selon l'entreprise), la CSA (0,30 %), la formation (0,55 % ou 1 %), la taxe d'apprentissage (0,68 %) et la mutuelle (au moins 50 % de la cotisation). La réduction générale dégressive unique vient ensuite en déduction pour les salaires inférieurs à 3 SMIC.",
  },
  {
    question: "Comment réduire le coût d'un salarié pour l'employeur ?",
    answer:
      "Plusieurs dispositifs permettent de réduire le coût employeur : la réduction générale dégressive unique (RGDU, ex-réduction Fillon), qui s'applique depuis le 1er janvier 2026 aux salaires inférieurs à 3 SMIC, les exonérations zonées (ZFU, ZRR-ZFRR), le crédit d'impôt pour certaines embauches, les aides à l'apprentissage, et les allègements spécifiques pour les jeunes entreprises innovantes (JEI).",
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
              Les <strong>charges patronales</strong> sont les cotisations sociales que l&apos;employeur verse en plus du salaire brut. Elles financent la <strong>sécurité sociale</strong> (maladie, vieillesse), l&apos;<strong>assurance chômage</strong>, la <strong>retraite complémentaire</strong>, la <strong>formation professionnelle</strong> et la <strong>prévoyance</strong>. Après la réduction générale, leur taux total varie de moins de 10 % du brut au niveau du SMIC &agrave; environ 45 % pour les salaires élevés.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Super brut : le vrai coût d&apos;un salarié</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>super brut</strong> est le montant total que l&apos;entreprise débourse pour un salarié. Il comprend le <strong>salaire brut</strong> + les <strong>charges patronales</strong>. Pour un salarié non-cadre &agrave; 2 500 &euro; brut, le super brut se situe autour de 3 200 &euro;. Pour un cadre au même salaire, il dépasse légèrement 3 250 &euro;. C&apos;est cette somme qui impacte réellement la trésorerie de l&apos;entreprise.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Cadre vs non-cadre : quelle différence de coût ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les taux de <strong>retraite complémentaire</strong> sont identiques pour tous (4,72 % jusqu&apos;au plafond de 4 005 &euro;/mois, 12,95 % au-delà). Le statut <strong>cadre</strong> ajoute la <strong>prévoyance cadre obligatoire</strong> (1,50 % sur la tranche 1) et l&apos;Apec (0,036 %). Au total, un cadre coûte environ <strong>1,7 point de charges en plus</strong> qu&apos;un non-cadre &agrave; salaire brut identique.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment optimiser le coût salarial ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Plusieurs leviers permettent de <strong>réduire les charges</strong> : la <strong>réduction générale dégressive unique</strong> (ex-Fillon) pour les salaires inférieurs à 3 SMIC, les <strong>exonérations zonées (ZFU, ZRR-ZFRR)</strong>, les <strong>aides &agrave; l&apos;embauche</strong> (apprentissage, contrats pro), les <strong>chèques-repas</strong>, l&apos;<strong>intéressement</strong> et la <strong>participation</strong>. Ces dispositifs peuvent réduire significativement le coût total employeur.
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

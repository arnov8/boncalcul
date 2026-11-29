import type { Metadata } from "next";
import CalculPension from "./CalculPension";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import InfographiePension from "@/components/infographics/InfographiePension";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul pension alimentaire 2026 — Simulateur barème Justice",
  description:
    "Calculez le montant indicatif de la pension alimentaire avec le barème officiel du ministère de la Justice. Droit de visite classique, garde alternée ou réduite. Gratuit et sans inscription.",
  keywords: [
    "pension alimentaire",
    "calcul pension alimentaire",
    "barème pension alimentaire",
    "simulateur pension alimentaire",
    "pension alimentaire 2026",
    "pension alimentaire garde alternée",
    "pension alimentaire droit de visite",
    "table de référence pension",
    "pension par enfant",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-pension-alimentaire",
  },
  openGraph: {
    title: "Calcul pension alimentaire 2026 — Simulateur barème Justice | BonCalcul.fr",
    description:
      "Estimez la pension alimentaire selon le barème du ministère de la Justice. Garde classique, alternée ou réduite.",
    url: "https://www.boncalcul.fr/outils/calcul-pension-alimentaire",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-pension-alimentaire`,
        width: 1200,
        height: 630,
        alt: "Calcul Pension Alimentaire — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment est calculée la pension alimentaire en France ?",
    answer:
      "La pension alimentaire est calculée en fonction des revenus du parent débiteur, du nombre d'enfants et du mode de garde. Le ministère de la Justice publie une table de référence indicative : on déduit un minimum vital (651,69 euros depuis le 1er avril 2026, soit le montant du RSA pour une personne seule) du revenu mensuel du parent débiteur, puis on applique un pourcentage qui varie selon le nombre d'enfants et le type de droit de visite.",
  },
  {
    question: "Le barème du ministère de la Justice est-il obligatoire ?",
    answer:
      "Non, la table de référence du ministère de la Justice est indicative. Le juge aux affaires familiales fixe le montant en tenant compte de l'ensemble de la situation : revenus et charges de chaque parent, besoins réels des enfants, niveau de vie antérieur de la famille. Le barème sert de base de discussion, mais le montant final peut s'en écarter.",
  },
  {
    question: "Quelle est la différence entre les trois modes de garde ?",
    answer:
      "Le droit de visite classique correspond à un week-end sur deux et la moitié des vacances (le parent débiteur héberge l'enfant environ 25 % du temps). La garde alternée signifie un partage égal du temps (50/50). La garde réduite correspond à un hébergement inférieur au droit de visite classique (moins de 25% du temps). Plus le parent débiteur héberge l'enfant, moins la pension est élevée.",
  },
  {
    question: "Le montant de la pension alimentaire peut-il être révisé ?",
    answer:
      "Oui, la pension alimentaire peut être révisée à tout moment en cas de changement important de situation : hausse ou baisse significative des revenus, changement de mode de garde, naissance d'un nouvel enfant, etc. Il faut saisir le juge aux affaires familiales ou convenir d'un accord amiable homologue par le juge.",
  },
  {
    question: "La pension alimentaire est-elle déductible des impôts ?",
    answer:
      "Oui, pour le parent qui verse la pension alimentaire à un enfant mineur qui ne vit pas chez lui, celle-ci est déductible du revenu imposable pour son montant réel et justifié, sans plafond. Pour un enfant majeur, la déduction est plafonnée à 6 855 euros par enfant pour les revenus 2025. Pour le parent qui la reçoit, elle doit être déclarée comme un revenu. En cas de résidence alternée, aucun des parents ne peut déduire de pension, car chacun bénéficie déjà d'une majoration de parts fiscales.",
  },
];

export default function PagePensionAlimentaire() {
  const appJsonLd = webApplicationJsonLd({
    name: "Simulateur pension alimentaire 2026",
    description:
      "Outil gratuit pour calculer le montant indicatif de la pension alimentaire selon le barème du ministère de la Justice.",
    url: "https://www.boncalcul.fr/outils/calcul-pension-alimentaire",
  });

  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-pension-alimentaire"
        title={<>Calcul <span className="text-blue-600">pension alimentaire</span> 2026</>}
        lead={<>Estimez le montant indicatif de la pension alimentaire selon le
            bar&egrave;me du minist&egrave;re de la Justice. S&eacute;lectionnez le mode de garde,
            le nombre d&apos;enfants et le revenu du parent d&eacute;biteur.</>}
      />

      {/* Tool */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <CalculPension />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-pension-alimentaire" />

        <InfographiePension />
      </section>

      <Faq items={faqQuestions} title={<>Questions fr&eacute;quentes sur la pension alimentaire</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Comprendre la pension alimentaire en France
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le bar&egrave;me du minist&egrave;re de la Justice</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>table de r&eacute;f&eacute;rence</strong> du minist&egrave;re de la Justice est un outil indicatif utilis&eacute; par les juges aux affaires familiales. Elle d&eacute;finit un pourcentage du revenu du parent d&eacute;biteur (apr&egrave;s d&eacute;duction du <strong>minimum vital</strong>) en fonction du nombre d&apos;enfants et du temps d&apos;h&eacute;bergement. Ce bar&egrave;me est r&eacute;guli&egrave;rement mis &agrave; jour et constitue la base de calcul la plus couramment utilis&eacute;e.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le minimum vital (RSA)</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Avant d&apos;appliquer le pourcentage, on d&eacute;duit un <strong>minimum vital</strong> du revenu du parent d&eacute;biteur, correspondant au montant du <strong>RSA pour une personne seule</strong> (651,69&nbsp;&euro; depuis le 1er avril 2026). Cette d&eacute;duction garantit que le parent conserve un revenu minimum pour subvenir &agrave; ses propres besoins. Si le revenu est inf&eacute;rieur au minimum vital, la pension calcul&eacute;e sera nulle.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les diff&eacute;rents modes de garde</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le mode de garde influence directement le montant de la pension. En <strong>droit de visite classique</strong> (un week-end sur deux), le taux est interm&eacute;diaire. En <strong>garde altern&eacute;e</strong> (r&eacute;sidence paritaire), le taux est plus faible car les frais sont partag&eacute;s &eacute;galement. En <strong>garde r&eacute;duite</strong>, le parent non-gardien h&eacute;berge peu l&apos;enfant et la pension est plus &eacute;lev&eacute;e pour compenser.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Au-del&agrave; du bar&egrave;me : les crit&egrave;res du juge</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le juge prend en compte de nombreux &eacute;l&eacute;ments au-del&agrave; du simple bar&egrave;me : les <strong>charges fixes</strong> de chaque parent (loyer, cr&eacute;dits), les <strong>besoins sp&eacute;cifiques des enfants</strong> (frais de scolarit&eacute;, activit&eacute;s, sant&eacute;), le <strong>niveau de vie ant&eacute;rieur</strong> de la famille, et les <strong>revenus de chaque parent</strong>. Le bar&egrave;me est un point de d&eacute;part, pas une r&egrave;gle absolue.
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

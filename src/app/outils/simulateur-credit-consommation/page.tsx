import type { Metadata } from "next";
import SimulateurCreditConso from "./SimulateurCreditConso";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieCreditConso from "@/components/infographics/InfographieCreditConso";
import {
  JsonLd,
  webApplicationJsonLd,
  faqJsonLd,
} from "@/lib/jsonld";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Simulateur cr\u00e9dit consommation 2026 — Calcul mensualit\u00e9",
  description:
    "Simulez gratuitement votre cr\u00e9dit \u00e0 la consommation : mensualit\u00e9, co\u00fbt des int\u00e9r\u00eats, co\u00fbt total et TAEG indicatif. Comparaison par dur\u00e9e de 12 \u00e0 84 mois.",
  keywords: [
    "cr\u00e9dit consommation",
    "simulateur cr\u00e9dit consommation",
    "calcul mensualit\u00e9 cr\u00e9dit",
    "pr\u00eat personnel",
    "taux cr\u00e9dit conso",
    "co\u00fbt cr\u00e9dit consommation",
    "TAEG cr\u00e9dit",
    "simulation pr\u00eat consommation",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/simulateur-credit-consommation",
  },
  openGraph: {
    title: "Simulateur cr\u00e9dit consommation 2026 — Calcul mensualit\u00e9 | BonCalcul.fr",
    description:
      "Simulez gratuitement votre cr\u00e9dit \u00e0 la consommation. Mensualit\u00e9, co\u00fbt total et comparaison par dur\u00e9e.",
    url: "https://www.boncalcul.fr/outils/simulateur-credit-consommation",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=simulateur-credit-consommation`,
        width: 1200,
        height: 630,
        alt: "Simulateur Crédit Consommation — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Qu\u2019est-ce qu\u2019un cr\u00e9dit \u00e0 la consommation ?",
    answer:
      "Un cr\u00e9dit \u00e0 la consommation est un pr\u00eat accord\u00e9 par une banque ou un organisme financier pour financer des achats de biens ou services (voiture, travaux, voyage, \u00e9lectrom\u00e9nager). Depuis le 20 novembre 2026 (transposition de la directive europ\u00e9enne 2023/2225), le Code de la consommation prot\u00e8ge l\u2019emprunteur pour les cr\u00e9dits jusqu\u2019\u00e0 100 000 euros (75 000 euros pour les offres ant\u00e9rieures), y compris les mini-cr\u00e9dits de moins de 200 euros et les paiements fractionn\u00e9s ou diff\u00e9r\u00e9s.",
  },
  {
    question: "Quelle diff\u00e9rence entre taux nominal et TAEG ?",
    answer:
      "Le taux nominal (ou taux d\u00e9biteur) correspond au taux d\u2019int\u00e9r\u00eat appliqu\u00e9 au capital emprunt\u00e9. Le TAEG (Taux Annuel Effectif Global) inclut en plus tous les frais obligatoires : frais de dossier, assurance emprunteur, frais de garantie. Le TAEG est donc toujours sup\u00e9rieur au taux nominal et constitue le v\u00e9ritable co\u00fbt du cr\u00e9dit. C\u2019est lui qu\u2019il faut comparer entre diff\u00e9rentes offres.",
  },
  {
    question: "Peut-on rembourser un cr\u00e9dit conso par anticipation ?",
    answer:
      "Oui, vous pouvez rembourser par anticipation \u00e0 tout moment, en totalit\u00e9 ou partiellement. Si le montant rembours\u00e9 par anticipation d\u00e9passe 10 000 euros sur 12 mois, la banque peut demander une indemnit\u00e9 plafonn\u00e9e \u00e0 1 % du montant rembours\u00e9 (ou 0,5 % si la dur\u00e9e restante est inf\u00e9rieure \u00e0 1 an). En dessous de 10 000 euros, aucune indemnit\u00e9 ne peut \u00eatre exig\u00e9e.",
  },
  {
    question: "Quel est le taux moyen d\u2019un cr\u00e9dit consommation en 2026 ?",
    answer:
      "Selon la Banque de France, le taux moyen des nouveaux pr\u00eats amortissables \u00e0 la consommation est de 6,09 % en septembre 2026. Les taux varient selon le montant, la dur\u00e9e et le profil ; au 4e trimestre 2026, le taux d\u2019usure (TAEG maximal) est de 8,56 % au-del\u00e0 de 6 000 euros, 15,76 % entre 3 000 et 6 000 euros et 23,60 % jusqu\u2019\u00e0 3 000 euros. Les cr\u00e9dits affect\u00e9s (auto, travaux) b\u00e9n\u00e9ficient souvent de taux promotionnels plus avantageux.",
  },
  {
    question: "Comment r\u00e9duire le co\u00fbt de son cr\u00e9dit conso ?",
    answer:
      "Plusieurs leviers permettent de r\u00e9duire le co\u00fbt total : privil\u00e9giez une dur\u00e9e courte (moins d\u2019int\u00e9r\u00eats cumul\u00e9s), comparez les offres de plusieurs banques et courtiers, n\u00e9gociez les frais de dossier, choisissez un cr\u00e9dit affect\u00e9 (souvent moins cher qu\u2019un pr\u00eat personnel), et d\u00e9l\u00e9guez l\u2019assurance emprunteur plut\u00f4t que de prendre celle de la banque.",
  },
];

export default function PageCreditConso() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur cr\u00e9dit consommation 2026",
          description:
            "Simulez votre cr\u00e9dit \u00e0 la consommation : mensualit\u00e9, co\u00fbt total et comparaison par dur\u00e9e.",
          url: "https://www.boncalcul.fr/outils/simulateur-credit-consommation",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="simulateur-credit-consommation"
        title={<>Simulateur de cr&eacute;dit &agrave; la consommation</>}
        lead={<>Calculez votre mensualit&eacute;, le co&ucirc;t des int&eacute;r&ecirc;ts et le co&ucirc;t total
            de votre cr&eacute;dit conso. Comparez les r&eacute;sultats selon diff&eacute;rentes
            dur&eacute;es de remboursement.</>}
      />

      <div className="max-w-4xl mx-auto px-4 pb-10 sm:pb-14">

        {/* ---------- Calculateur ---------- */}
        <SimulateurCreditConso />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="simulateur-credit-consommation" />

        <InfographieCreditConso />

        <Faq items={faqQuestions} title={<>Questions fr&eacute;quentes sur le cr&eacute;dit consommation</>} />

        <div className="max-w-5xl mx-auto px-4 py-4">
          <AdBanner slot="tool-after-faq" format="horizontal" />
        </div>

        {/* ---------- Contenu SEO ---------- */}
        <section className="max-w-5xl mx-auto px-0 py-12">
          <h2 className="display t-md text-center mb-10">
            Tout savoir sur le cr&eacute;dit &agrave; la consommation
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="card p-6">
              <h3 className="font-bold text-gray-800 mb-3">Les types de cr&eacute;dit conso</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Il existe plusieurs formes de cr&eacute;dit &agrave; la consommation&nbsp;: le <strong>pr&ecirc;t personnel</strong> (libre d&apos;utilisation), le <strong>cr&eacute;dit affect&eacute;</strong> (li&eacute; &agrave; un achat pr&eacute;cis comme une voiture ou des travaux), le <strong>cr&eacute;dit renouvelable</strong> (r&eacute;serve d&apos;argent) et la <strong>location avec option d&apos;achat</strong> (LOA). Le pr&ecirc;t personnel et le cr&eacute;dit affect&eacute; sont les plus courants.
              </p>
            </div>

            <div className="card p-6">
              <h3 className="font-bold text-gray-800 mb-3">Le d&eacute;lai de r&eacute;tractation</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Apr&egrave;s signature, vous disposez d&apos;un <strong>d&eacute;lai de r&eacute;tractation de 14 jours calendaires</strong> pour renoncer &agrave; votre cr&eacute;dit sans frais ni p&eacute;nalit&eacute;. Ce droit est garanti par le Code de la consommation. Si les fonds ont d&eacute;j&agrave; &eacute;t&eacute; vers&eacute;s, vous devrez les restituer dans un d&eacute;lai de 30 jours avec les int&eacute;r&ecirc;ts courus.
              </p>
            </div>

            <div className="card p-6">
              <h3 className="font-bold text-gray-800 mb-3">L&apos;assurance emprunteur</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                L&apos;assurance emprunteur n&apos;est pas obligatoire pour un cr&eacute;dit conso, mais elle est souvent propos&eacute;e. Elle couvre g&eacute;n&eacute;ralement le <strong>d&eacute;c&egrave;s et l&apos;invalidit&eacute;</strong>. La <strong>loi Lemoine (2022)</strong>, qui permet de r&eacute;silier et changer d&apos;assurance &agrave; tout moment, concerne l&apos;assurance des cr&eacute;dits immobiliers ; pour un cr&eacute;dit conso, comparez surtout les offres avant de signer.
              </p>
            </div>

            <div className="card p-6">
              <h3 className="font-bold text-gray-800 mb-3">Taux d&apos;usure et protection</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Le <strong>taux d&apos;usure</strong> est le taux maximum l&eacute;gal que les &eacute;tablissements de cr&eacute;dit peuvent pratiquer. Il est fix&eacute; trimestriellement par la Banque de France et varie selon le type et le montant du cr&eacute;dit. Aucun pr&ecirc;teur ne peut vous proposer un TAEG sup&eacute;rieur au taux d&apos;usure en vigueur, ce qui constitue une protection essentielle pour l&apos;emprunteur.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 py-8">
          <AdBanner slot="tool-bottom" format="horizontal" />
        </div>
      </div>
    </>
  );
}

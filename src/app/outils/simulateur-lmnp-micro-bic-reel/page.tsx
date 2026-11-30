import type { Metadata } from "next";
import Link from "next/link";
import SimulateurLmnp from "./SimulateurLmnp";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const SLUG = "simulateur-lmnp-micro-bic-reel";
const PAGE_URL = `https://www.boncalcul.fr/outils/${SLUG}`;

export const metadata: Metadata = {
  title: "Simulateur LMNP 2026 — Micro-BIC ou régime réel, lequel choisir ?",
  description:
    "Location meublée : comparez micro-BIC (abattement de 50 % ou 30 %) et régime réel avec amortissement, pour les revenus 2025 et 2026. Impôt à votre taux marginal et prélèvements sociaux de 18,6 %.",
  keywords: [
    "simulateur LMNP",
    "LMNP micro-BIC ou réel",
    "location meublée impôt",
    "micro-BIC 2026",
    "amortissement LMNP",
    "meublé de tourisme non classé 15 000 €",
    "prélèvements sociaux LMNP 18,6 %",
    "plus-value LMNP amortissements",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Simulateur LMNP — Micro-BIC ou réel | BonCalcul.fr",
    description:
      "Bénéfice imposable, impôt et prélèvements sociaux d'une location meublée selon le micro-BIC et le régime réel.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=${SLUG}`,
        width: 1200,
        height: 630,
        alt: "Simulateur LMNP micro-BIC ou réel — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Quels sont les plafonds du micro-BIC en location meublée ?",
    answer:
      "Pour les revenus 2026, le micro-BIC s'applique jusqu'à 83 600 € de recettes avec un abattement de 50 %, sauf pour les meublés de tourisme non classés : 15 000 € et 30 %. Pour les revenus 2025, le seuil était de 77 700 € (50 %) pour la location classique, les meublés de tourisme classés et les chambres d'hôtes, et de 15 000 € (30 %) pour les meublés de tourisme non classés.",
  },
  {
    question: "Quand le régime réel est-il plus intéressant ?",
    answer:
      "Quand vos charges réelles et l'amortissement du logement et des meubles dépassent l'abattement forfaitaire. C'est fréquent les premières années d'un achat à crédit : intérêts d'emprunt, taxe foncière et amortissement suffisent souvent à ramener le bénéfice à zéro, alors que le micro-BIC taxe toujours la moitié (ou 70 %) des recettes.",
  },
  {
    question: "L'amortissement peut-il créer un déficit ?",
    answer:
      "Non. L'amortissement n'est déductible que dans la limite des loyers diminués des autres charges liées au logement. La part qui dépasse n'est pas perdue : elle est reportée sur les années suivantes. Un déficit peut en revanche naître des charges elles-mêmes ; en LMNP, il ne s'impute que sur les revenus de location meublée non professionnelle des 10 années suivantes.",
  },
  {
    question: "Quel taux de prélèvements sociaux s'applique en LMNP ?",
    answer:
      "18,6 % (CSG 10,6 %, CRDS 0,5 %, prélèvement de solidarité 7,5 %) : la hausse de la CSG sur les revenus du patrimoine s'applique dès les revenus 2025 déclarés en 2026. Les revenus fonciers d'une location vide restent à 17,2 %.",
  },
  {
    question: "Les amortissements sont-ils repris à la revente ?",
    answer:
      "Oui, depuis le 15 février 2025 : si vous étiez au régime réel, les amortissements déduits pendant la location sont retirés du prix d'achat pour calculer la plus-value, ce qui l'augmente. Certaines résidences gérées (étudiants, seniors) échappent à cette règle. La plus-value reste calculée selon le régime des particuliers, avec ses abattements pour durée de détention.",
  },
  {
    question: "Suis-je loueur non professionnel (LMNP) ?",
    answer:
      "Oui si les recettes de location meublée de votre foyer fiscal sont inférieures à 23 000 € par an, ou inférieures à vos autres revenus d'activité (salaires, autres BIC…). Si les deux seuils sont dépassés, vous êtes loueur professionnel (LMP), avec des cotisations sociales et un autre régime de plus-value.",
  },
  {
    question: "Comment passer au régime réel ?",
    answer:
      "Sur option, à exercer avant la date limite de déclaration des revenus de l'année précédente ; elle se reconduit ensuite tacitement. Le régime réel impose une comptabilité et la télédéclaration du formulaire 2031 depuis un espace professionnel sur impots.gouv.fr. Au-delà de deux années consécutives de dépassement des seuils, le réel devient obligatoire.",
  },
];

export default function PageSimulateurLmnp() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur LMNP micro-BIC ou régime réel",
          description:
            "Comparaison du micro-BIC et du régime réel pour une location meublée non professionnelle : bénéfice imposable, impôt et prélèvements sociaux.",
          url: PAGE_URL,
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug={SLUG}
        title={<>Simulateur LMNP : micro-BIC ou régime réel ?</>}
        lead={
          <>
            Comparez l&apos;impôt de votre location meublée sous les deux régimes, avec les seuils 2025 et 2026,
            l&apos;amortissement du logement et des meubles et les prélèvements sociaux en vigueur.
          </>
        }
      />

      <section className="max-w-4xl mx-auto px-4 pb-10">
        <SimulateurLmnp />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug={SLUG} />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la fiscalité LMNP</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">Location meublée : bien choisir son régime fiscal</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Des bénéfices commerciaux, pas des revenus fonciers</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les loyers d&apos;un logement meublé relèvent des <strong>bénéfices industriels et commerciaux</strong>{" "}
              (BIC). Deux régimes coexistent : le <strong>micro-BIC</strong>, où l&apos;administration retire un
              abattement forfaitaire de vos recettes (minimum 305 €), et le <strong>régime réel</strong>, où vous
              déduisez vos charges réelles et amortissez le logement et les meubles. Le bénéfice obtenu s&apos;ajoute à
              vos autres revenus imposables et supporte en plus les prélèvements sociaux de 18,6 %.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Seuils et abattements du micro-BIC</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-600">
                  <th className="text-left py-1.5 font-semibold">Type</th>
                  <th className="text-right py-1.5 font-semibold">2025</th>
                  <th className="text-right py-1.5 font-semibold">2026</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-b border-gray-100">
                  <td className="py-1.5">Location classique</td>
                  <td className="py-1.5 text-right">77 700 € · 50 %</td>
                  <td className="py-1.5 text-right">83 600 € · 50 %</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-1.5">Tourisme classé, chambres d&apos;hôtes</td>
                  <td className="py-1.5 text-right">77 700 € · 50 %</td>
                  <td className="py-1.5 text-right">83 600 € · 50 %</td>
                </tr>
                <tr>
                  <td className="py-1.5">Tourisme non classé</td>
                  <td className="py-1.5 text-right">15 000 € · 30 %</td>
                  <td className="py-1.5 text-right">15 000 € · 30 %</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-gray-500 mt-2">
              En 2024, un meublé de tourisme classé bénéficiait encore de 71 % jusqu&apos;à 188 700 €, un non classé de
              50 % jusqu&apos;à 77 700 €. Les seuils s&apos;apprécient sur l&apos;ensemble de vos locations meublées.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">L&apos;amortissement, atout du régime réel</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Au réel, vous déduisez chaque année une fraction du prix du logement et des meubles. Le{" "}
              <strong>terrain ne s&apos;amortit pas</strong> : c&apos;est à vous de ventiler le prix entre terrain et
              construction, idéalement d&apos;après l&apos;acte de vente. L&apos;amortissement ne peut pas créer de
              déficit : il est plafonné aux loyers diminués des charges liées au logement, l&apos;excédent étant reporté.
              Le simulateur retient par défaut 30 ans pour le bâti et 7 ans pour le mobilier : ce sont des hypothèses,
              à adapter à votre bien avec votre comptable.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Deux exemples chiffrés</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Studio loué 800 € par mois</strong> (9 600 € par an) en 2026, 3 200 € de charges, 400 € de frais
              de comptabilité, logement de 180 000 € (15 % de terrain) et 8 000 € de meubles, TMI à 30 % : au micro-BIC,
              4 800 € imposables, soit 1 440 € d&apos;impôt et 892,80 € de prélèvements sociaux ; au réel, 6 242,86 €
              d&apos;amortissement ramènent le résultat à un léger déficit : rien à payer.{" "}
              <strong>Meublé de tourisme non classé</strong> rapportant 12 000 € en 2025, TMI à 11 % : au micro-BIC, 8 400 €
              imposables (abattement de 30 %), soit 924 € d&apos;impôt et 1 562,40 € de prélèvements sociaux.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Penser à la revente dès l&apos;achat</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Depuis le 15 février 2025, les amortissements déduits au réel sont retirés du prix d&apos;achat lors du
              calcul de la plus-value. Un studio amorti de 6 000 € par an pendant 10 ans verra sa plus-value augmenter de
              60 000 € avant abattements pour durée de détention. Le gain d&apos;impôt annuel du réel reste souvent
              supérieur, mais il faut le comparer à cette imposition différée : estimez-la avec le{" "}
              <Link href="/outils/calcul-plus-value-immobiliere" className="text-blue-600 underline">
                calcul de plus-value immobilière
              </Link>
              . Les résidences gérées pour étudiants ou seniors échappent à cette réintégration.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Avant d&apos;investir</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Mesurez la{" "}
              <Link href="/outils/calcul-rentabilite-locative" className="text-blue-600 underline">
                rentabilité locative
              </Link>{" "}
              nette du projet, les{" "}
              <Link href="/outils/calcul-frais-de-notaire" className="text-blue-600 underline">
                frais de notaire
              </Link>{" "}
              et votre{" "}
              <Link href="/outils/simulateur-impot-revenu" className="text-blue-600 underline">
                tranche marginale d&apos;imposition
              </Link>
              . En location meublée de longue durée, le DPE compte aussi : un logement G ne peut plus être loué, et les
              loyers F et G sont gelés (voir le{" "}
              <Link href="/outils/simulateur-dpe-2027" className="text-blue-600 underline">
                simulateur DPE 2027
              </Link>{" "}
              et la{" "}
              <Link href="/outils/calcul-revision-loyer-irl" className="text-blue-600 underline">
                révision de loyer
              </Link>
              ). Côté formalités, l&apos;activité se déclare au guichet unique de l&apos;INPI dans les 15 jours qui
              suivent le début de la location ; voir aussi la{" "}
              <a
                href="https://www.bonnedemarche.fr/demarches/declaration-occupation-biens-immobiliers"
                className="text-blue-600 underline"
              >
                déclaration d&apos;occupation des biens immobiliers
              </a>
              .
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

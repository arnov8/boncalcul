import type { Metadata } from "next";
import Link from "next/link";
import SimulateurFlatTax from "./SimulateurFlatTax";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const SLUG = "simulateur-flat-tax-ou-bareme";
const URL = `https://www.boncalcul.fr/outils/${SLUG}`;

export const metadata: Metadata = {
  title: "Flat tax ou barème 2026 — Simulateur PFU 31,4 % ou option 2OP",
  description:
    "Dividendes, intérêts, plus-values : comparez le prélèvement forfaitaire unique (12,8 % + 18,6 % de prélèvements sociaux en 2026) et l'option pour le barème avec l'abattement de 40 % et la CSG déductible.",
  keywords: [
    "flat tax ou barème",
    "PFU 2026",
    "flat tax 31,4 %",
    "option barème progressif",
    "case 2OP",
    "abattement 40 % dividendes",
    "CSG déductible 6,8 %",
    "imposition dividendes 2026",
    "prélèvements sociaux 18,6 %",
    "plus-values mobilières impôt",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "Flat tax ou barème 2026 — Simulateur | BonCalcul.fr",
    description:
      "PFU à 31,4 % ou option pour le barème : impôt, prélèvements sociaux et écart pour vos dividendes, intérêts et plus-values.",
    url: URL,
    type: "website",
    images: [{ url: `https://www.boncalcul.fr/api/og?slug=${SLUG}`, width: 1200, height: 630, alt: "Flat tax ou barème — BonCalcul.fr" }],
  },
};

const faqQuestions = [
  {
    question: "Quel est le taux de la flat tax en 2026 ?",
    answer:
      "Pour les revenus de placement perçus à partir du 1er janvier 2026, le prélèvement forfaitaire unique (PFU) atteint 31,4 % : 12,8 % d'impôt sur le revenu et 18,6 % de prélèvements sociaux (CSG 10,6 %, CRDS 0,5 %, prélèvement de solidarité 7,5 %). Il était de 30 % pour les revenus de 2025, avec 17,2 % de prélèvements sociaux.",
  },
  {
    question: "Quand l'option pour le barème est-elle intéressante ?",
    answer:
      "Surtout quand la tranche marginale du foyer est de 0 % ou 11 %. Au barème, les dividendes ne sont imposés que sur 53,2 % de leur montant (abattement de 40 % puis CSG déductible de 6,8 %) et les intérêts sur 93,2 %. À 11 %, 1 000 € de dividendes coûtent 58,52 € d'impôt au lieu de 128 € avec le PFU ; à 30 %, ils coûtent 159,60 €. La décote peut toutefois inverser le résultat près des seuils : il faut faire le calcul.",
  },
  {
    question: "L'option pour le barème s'applique-t-elle à tous mes revenus de placement ?",
    answer:
      "Oui. L'option, exprimée en cochant la case 2OP de la déclaration de revenus, est globale : elle vaut pour l'ensemble des revenus de capitaux mobiliers et des plus-values de cession de valeurs mobilières du foyer de l'année. On ne peut pas mettre les dividendes au barème et les plus-values au PFU.",
  },
  {
    question: "L'abattement de 40 % réduit-il les prélèvements sociaux ?",
    answer:
      "Non. L'abattement de 40 % ne joue que pour l'impôt sur le revenu, et seulement en cas d'option pour le barème. Les prélèvements sociaux de 18,6 % sont toujours calculés sur le montant brut des dividendes. Avec le PFU, l'impôt de 12,8 % porte aussi sur le brut.",
  },
  {
    question: "Qu'est-ce que la CSG déductible sur les revenus de placement ?",
    answer:
      "Si vous optez pour le barème, 6,8 points de la CSG payée sur ces revenus sont déductibles du revenu imposable. Avec le PFU, rien n'est déductible. La déduction s'opère sur les revenus de l'année où la CSG est payée : la même année pour les dividendes et intérêts, dont les prélèvements sociaux sont retenus par la banque, l'année suivante pour les plus-values, taxées avec l'avis d'impôt.",
  },
  {
    question: "Les assurances vie et les PEL sont-ils concernés par les 18,6 % ?",
    answer:
      "Non. En 2026, les produits d'assurance vie, de PEL, de CEL et de plan d'épargne populaire restent soumis à 17,2 % de prélèvements sociaux (CSG à 9,2 %), comme les revenus fonciers. L'assurance vie a en outre ses propres règles d'impôt (abattement après huit ans, taux de 7,5 %) : ce simulateur ne la traite pas. Les livrets A, LDDS, LEP et livret jeune sont exonérés.",
  },
  {
    question: "Peut-on revenir sur l'option pour le barème ?",
    answer:
      "Pour les revenus de 2026, déclarés en 2027, et les années suivantes, vous pourrez renoncer à l'option pour le barème si elle se révèle défavorable, dans le délai de réclamation ou au cours d'un contrôle. Si la case 2OP a été cochée l'année précédente, elle est pré-cochée : décochez-la si le PFU est plus avantageux.",
  },
];

export default function PageFlatTaxOuBareme() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur flat tax ou barème 2026",
          description:
            "Comparez le PFU (12,8 % + 18,6 %) et l'option pour le barème progressif pour vos dividendes, intérêts et plus-values mobilières.",
          url: URL,
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug={SLUG}
        title={<>Flat tax ou barème : le simulateur 2026</>}
        lead={
          <>
            Dividendes, intérêts, plus-values : comparez le prélèvement forfaitaire unique de 31,4 % et l&apos;option pour le
            barème, avec l&apos;abattement de 40 % et la CSG déductible, calculée sur votre propre foyer.
          </>
        }
      />

      <section className="mx-auto max-w-3xl px-4 py-10">
        <SimulateurFlatTax />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug={SLUG} />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la flat tax et le barème</>} />

      <div className="mx-auto max-w-5xl px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="display t-md mb-10 text-center">PFU ou barème : comment choisir</h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Deux régimes pour les mêmes revenus</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Par défaut, dividendes, intérêts et plus-values de cession de valeurs mobilières subissent le{" "}
              <strong>prélèvement forfaitaire unique</strong> : 12,8 % d&apos;impôt sur le montant brut, plus les prélèvements
              sociaux, soit <strong>31,4 %</strong> pour les revenus de 2026. Lors du versement, la banque retient déjà un
              acompte de 12,8 % sur les dividendes et intérêts, imputé ensuite sur l&apos;impôt (dispense possible sur
              attestation remise au plus tard le 30 novembre de l&apos;année précédente, sous condition de revenu fiscal de
              référence). Au moment de la déclaration, vous pouvez cocher la case <strong>2OP</strong> pour que tous ces revenus
              rejoignent le barème progressif avec vos salaires et pensions.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Ce que l&apos;option change</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Trois différences. Les dividendes de sociétés soumises à l&apos;impôt sur les sociétés ayant leur siège en France,
              dans l&apos;Union européenne ou dans un État lié par une convention d&apos;assistance bénéficient d&apos;un{" "}
              <strong>abattement de 40 %</strong>. Une part de <strong>6,8 %</strong> de la CSG devient déductible. Les frais et
              déficits de capitaux mobiliers des années antérieures sont admis en déduction. En revanche, les prélèvements
              sociaux de 18,6 % restent identiques : ils portent toujours sur le brut, quelle que soit l&apos;option.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">La règle de la tranche</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Au barème, 1 000 € de dividendes ajoutent 532 € au revenu imposable (1 000 − 400 − 68) ; 1 000 € d&apos;intérêts
              ou de plus-values en ajoutent 932 €. À comparer aux 128 € du PFU :
              <br />– tranche à 0 % : 0 € dans tous les cas, le barème l&apos;emporte ;
              <br />– tranche à 11 % : 58,52 € pour les dividendes, 102,52 € pour les intérêts, le barème l&apos;emporte ;
              <br />– tranche à 30 % : 159,60 € et 279,60 €, le PFU l&apos;emporte, et plus encore à 41 % et 45 %.
              <br />Ce raisonnement suppose que les revenus ne font pas changer de tranche et ignore la décote : le simulateur
              recalcule l&apos;impôt complet du foyer pour en tenir compte.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Trois exemples chiffrés</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              <strong>Célibataire, 30 000 € de revenu imposable, 10 000 € de dividendes</strong> : PFU 3 140 € (1 280 €
              d&apos;impôt + 1 860 € de prélèvements sociaux) ; barème 3 456 € (1 596 € d&apos;impôt à 30 %). Le PFU fait gagner
              316 €.
              <br />
              <strong>Même foyer avec 20 000 € de revenu</strong> : l&apos;option coûte 850 € d&apos;impôt, décote comprise,
              contre 1 280 € : le barème fait gagner 430 €.
              <br />
              <strong>Couple, 50 000 €, 5 000 € d&apos;intérêts</strong> : la tranche reste à 11 %, mais le foyer perd sa
              décote ; le barème coûte 662 € d&apos;impôt contre 640 € : le PFU gagne de 22 €. La règle de la tranche ne
              suffit donc pas toujours.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">18,6 % ou 17,2 % : quels revenus ?</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              La hausse de la CSG à 10,6 % (loi de financement de la sécurité sociale pour 2026) vise les dividendes, intérêts
              et plus-values mobilières. Restent à <strong>17,2 %</strong> : l&apos;assurance vie, le PEL, le CEL, le plan
              d&apos;épargne populaire, les revenus fonciers et les plus-values immobilières. Les livrets A, LDDS, LEP et livret
              jeune restent exonérés. Les gains du PEA et de l&apos;épargne salariale obéissent à des règles propres et ne doivent
              pas être saisis ici.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Plus-values, moins-values et calendrier</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              La plus-value imposable est la différence entre prix de vente et prix d&apos;achat ; les moins-values de
              l&apos;année s&apos;imputent d&apos;abord, puis celles des dix années précédentes. Si vous optez pour le barème
              avec des titres achetés avant 2018, un abattement pour durée de détention peut s&apos;ajouter : il n&apos;est pas
              simulé ici. L&apos;impôt est payé l&apos;année suivant la vente, avec la déclaration. Pour mesurer ce que vos
              placements rapportent après impôt, voyez le{" "}
              <Link href="/outils/calcul-interets-composes" className="font-medium text-blue-600 hover:underline">
                calcul des intérêts composés
              </Link>{" "}
              ; pour l&apos;impôt de tout le foyer, le{" "}
              <Link href="/outils/simulateur-impot-revenu" className="font-medium text-blue-600 hover:underline">
                simulateur d&apos;impôt sur le revenu
              </Link>
              . Le guide{" "}
              <a
                href="https://www.bonnedemarche.fr/demarches/declaration-impots"
                className="font-medium text-blue-600 hover:underline"
                target="_blank"
                rel="noopener"
              >
                déclarer ses revenus
              </a>{" "}
              de BonneDémarche détaille le calendrier et les étapes de la déclaration, où se coche l&apos;option.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-8">
        <AdBanner slot="tool-bottom" format="horizontal" />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import CalculInteretsLivretA from "./CalculInteretsLivretA";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const URL = "https://www.boncalcul.fr/outils/calcul-interets-livret-a";
const TITRE = "Calcul des intérêts du Livret A, LDDS et LEP — Règle des quinzaines";
const DESCRIPTION =
  "Calculez les intérêts de votre Livret A, LDDS ou LEP en 2025 et 2026 : versements et retraits datés, règle des quinzaines, changements de taux, capitalisation au 31 décembre et plafonds.";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  keywords: [
    "calcul intérêts livret A",
    "intérêts livret A 2026",
    "règle des quinzaines",
    "taux livret A 2026",
    "calcul intérêts LEP",
    "calcul intérêts LDDS",
    "simulateur livret A",
    "plafond livret A",
    "quand verser sur livret A",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: `${TITRE} | BonCalcul.fr`,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    locale: "fr_FR",
    siteName: "BonCalcul.fr",
    images: [
      {
        url: "https://www.boncalcul.fr/api/og?slug=calcul-interets-livret-a",
        width: 1200,
        height: 630,
        alt: "Calcul des intérêts du Livret A — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment sont calculés les intérêts du Livret A ?",
    answer:
      "Par quinzaines entières : du 1er au 15 et du 16 à la fin de chaque mois. Chaque quinzaine rapporte le solde productif × taux annuel ÷ 24. Un versement fait jusqu'au 15 produit des intérêts à partir du 16 ; fait à partir du 16, il produit à partir du 1er du mois suivant. Un retrait fait jusqu'au 15 cesse de produire à la fin du mois précédent ; fait à partir du 16, à la fin du 15. Les mêmes règles s'appliquent au LDDS et au LEP.",
  },
  {
    question: "Quel est le taux du Livret A en 2026 ?",
    answer:
      "1,7 % en janvier 2026, 1,5 % du 1er février au 31 juillet 2026, puis 1,7 % depuis le 1er août 2026, taux fixé jusqu'au 31 janvier 2027. Sur l'année 2026, cela fait un taux moyen de 1,6 % pour une somme placée toute l'année. Le LDDS a toujours le même taux que le Livret A ; le LEP est à 2,5 % depuis le 1er février 2026.",
  },
  {
    question: "Quel jour verser sur son Livret A pour gagner le plus ?",
    answer:
      "Au plus tard le 15 du mois, ou en fin de mois juste avant le 1er. 3 000 € versés le 15 juin 2026 rapportent 26,88 € d'intérêts sur l'année, contre 25 € s'ils sont versés le 16 juin : un jour d'écart fait perdre une quinzaine entière. Attention au délai de virement : c'est la date d'inscription sur le livret qui compte.",
  },
  {
    question: "Quand retirer de l'argent de son Livret A ?",
    answer:
      "Plutôt le 16 du mois ou juste après la fin du mois. Sur un livret de 10 000 €, retirer 2 000 € le 16 octobre 2026 plutôt que le 15 rapporte 1,42 € de plus, car la somme retirée garde les intérêts de la première quinzaine d'octobre. Pour une dépense urgente, l'écart reste faible : ne retardez pas un besoin réel pour quelques centimes.",
  },
  {
    question: "Quand les intérêts sont-ils versés ?",
    answer:
      "Une fois par an, au 31 décembre : les intérêts de l'année s'ajoutent au capital et produisent à leur tour des intérêts à partir du 1er janvier. En cas de clôture en cours d'année, les intérêts courus depuis le 1er janvier sont crédités le jour de la clôture.",
  },
  {
    question: "Quels sont les plafonds du Livret A, du LDDS et du LEP ?",
    answer:
      "22 950 € pour le Livret A d'une personne physique, 12 000 € pour le LDDS et 10 000 € de versements pour le LEP. Les intérêts peuvent faire dépasser le plafond : ils continuent de s'ajouter chaque année, mais aucun nouveau versement n'est possible tant que le solde reste au-dessus. Un Livret A rempli au plafond toute l'année 2026 rapporte 367,20 €.",
  },
  {
    question: "Les intérêts du Livret A, du LDDS et du LEP sont-ils imposés ?",
    answer:
      "Non. Ils sont exonérés d'impôt sur le revenu et de prélèvements sociaux. C'est la différence avec un compte à terme ou un livret bancaire ordinaire, dont les intérêts sont soumis au prélèvement forfaitaire unique.",
  },
  {
    question: "Qui peut ouvrir un LEP en 2026 ?",
    answer:
      "Les foyers dont le revenu fiscal de référence ne dépasse pas un plafond : en métropole, 23 028 € pour une part de quotient familial, 35 326 € pour deux parts, 47 624 € pour trois parts (plafonds 2026). La banque vérifie le revenu de l'année N-2 ou N-1 et le LEP est clôturé si le plafond est dépassé deux années de suite.",
  },
];

const TAUX: [string, string, string][] = [
  ["Août 2023 à janvier 2025", "3 %", "4 % (depuis août 2024)"],
  ["Février à juillet 2025", "2,4 %", "3,5 %"],
  ["Août 2025 à janvier 2026", "1,7 %", "2,7 %"],
  ["Février à juillet 2026", "1,5 %", "2,5 %"],
  ["Août 2026 à janvier 2027", "1,7 %", "2,5 %"],
];

export default function PageCalculInteretsLivretA() {
  return (
    <>
      <JsonLd data={webApplicationJsonLd({ name: TITRE, description: DESCRIPTION, url: URL })} />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-interets-livret-a"
        title={<>Calcul des intérêts du Livret A</>}
        lead={
          <>
            Livret A, LDDS ou LEP : saisissez vos versements et retraits datés, le calcul applique la règle des quinzaines
            et les taux officiels de 2025 et 2026, quinzaine par quinzaine.
          </>
        }
      />

      <section className="max-w-3xl mx-auto px-4 py-10">
        <CalculInteretsLivretA />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-interets-livret-a" />
      </section>

      <section className="max-w-3xl mx-auto px-4 pb-6">
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 mb-1">Taux officiels utilisés</h2>
          <p className="text-sm text-gray-500 mb-4">
            Taux annuels fixés par arrêté (Banque de France, service-public.gouv.fr). Le LDDS suit le Livret A.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-600">
                  <th className="text-left py-2 px-3 font-medium">Période</th>
                  <th className="text-right py-2 px-3 font-medium whitespace-nowrap">Livret A et LDDS</th>
                  <th className="text-right py-2 px-3 font-medium">LEP</th>
                </tr>
              </thead>
              <tbody>
                {TAUX.map(([periode, a, lep]) => (
                  <tr key={periode} className="border-b border-gray-100">
                    <td className="py-2 px-3 text-gray-700">{periode}</td>
                    <td className="py-2 px-3 text-right font-semibold whitespace-nowrap">{a}</td>
                    <td className="py-2 px-3 text-right whitespace-nowrap">{lep}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur les intérêts des livrets</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">La règle des quinzaines, en pratique</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le calcul pas à pas</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;année compte 24 quinzaines. Pour chacune, la banque prend le solde qui produit des intérêts (les sommes
              « en valeur ») et le multiplie par le taux du moment divisé par 24. Elle additionne les 24 résultats et les
              ajoute au capital le 31 décembre. Exemple : 10 000 € placés toute l&apos;année 2026 donnent 2 quinzaines à
              1,7 %, 12 à 1,5 % et 10 à 1,7 %, soit 10 000 × 38,4 ÷ 2 400 = <strong>160 €</strong>.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les dates de valeur</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Un versement entre le 1er et le 15 mai compte à partir du 16 mai ; entre le 16 et le 31 mai, à partir du 1er
              juin. Un retrait entre le 1er et le 15 mai arrête les intérêts au 30 avril ; entre le 16 et le 31 mai, au 15
              mai. Conséquence : une somme versée le 16 puis retirée le 14 du mois suivant ne rapporte rien du tout.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Exemple avec plusieurs mouvements</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              5 000 € au 1er janvier 2026, 1 500 € versés le 10 mars (en valeur le 16 mars) et 400 € retirés le 20
              septembre (intérêts arrêtés au 15 septembre) : <strong>97,08 €</strong> d&apos;intérêts crédités au 31
              décembre 2026, pour un solde de 6 197,08 €. C&apos;est l&apos;exemple chargé par défaut dans le calculateur :
              ouvrez le détail par quinzaine pour suivre chaque ligne.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Quand le taux change en cours d&apos;année</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les taux sont revus deux fois par an et s&apos;appliquent au 1er février et au 1er août, c&apos;est-à-dire au
              début d&apos;une quinzaine. Chaque quinzaine est donc rémunérée au taux en vigueur ce jour-là. En 2025, le
              Livret A est passé de 3 % à 2,4 % au 1er février puis à 1,7 % au 1er août : 1 000 € placés toute
              l&apos;année ont rapporté 21,58 €.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Cas particuliers</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Sur un Livret A, le versement et le retrait minimum sont de 10 € (1,50 € à La Banque postale) et un mineur
              ne peut pas faire de retrait avant 16 ans. On ne peut détenir qu&apos;un seul Livret A ; détenir le second est
              sanctionné par une amende de 2 % de son encours. Le LDDS et le LEP sont limités à un par contribuable, ou
              un pour chacun des époux ou partenaires de Pacs.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Aller plus loin</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour projeter une épargne régulière sur plusieurs années à un taux fixe, utilisez le{" "}
              <Link href="/outils/calcul-interets-composes" className="text-blue-600 hover:underline">simulateur d&apos;intérêts composés</Link>{" "}
              et lisez notre guide{" "}
              <Link href="/blog/interets-composes-guide-epargne" className="text-blue-600 hover:underline">
                pour faire fructifier son épargne
              </Link>
              . Pour vérifier votre éligibilité au LEP, votre revenu fiscal de référence figure sur votre avis
              d&apos;impôt ; le{" "}
              <Link href="/outils/simulateur-impot-revenu" className="text-blue-600 hover:underline">simulateur d&apos;impôt sur le revenu</Link>{" "}
              aide à l&apos;anticiper.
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

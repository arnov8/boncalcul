import type { Metadata } from "next";
import CalculInteretsComposes from "./CalculInteretsComposes";
import Link from "next/link";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul Intérêts Composés — Simulateur d'Épargne Gratuit",
  description:
    "Calculez vos intérêts composés gratuitement. Simulateur d'épargne avec versements mensuels, tableau d'évolution annuel et comparaison intérêts simples vs composés. Résultat instantané.",
  keywords: [
    "calcul intérêts composés",
    "simulateur épargne",
    "intérêts composés calculateur",
    "simulateur placement",
    "rendement épargne",
    "capitalisation intérêts",
    "épargne mensuelle",
    "calcul rendement placement",
    "intérêt compose formule",
    "simulateur investissement",
  ],
  openGraph: {
    title: "Calcul Intérêts Composés — Simulateur d'Épargne | BonCalcul.fr",
    description:
      "Simulez la croissance de votre épargne grâce aux intérêts composés. Versements mensuels, tableau d'évolution et comparaison avec les intérêts simples.",
    url: "https://www.boncalcul.fr/outils/calcul-interets-composes",
    type: "website",
    locale: "fr_FR",
    siteName: "BonCalcul.fr",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Calcul Intérêts Composés - BonCalcul.fr",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calcul Intérêts Composés — Simulateur d'Épargne Gratuit",
    description:
      "Simulez la croissance de votre épargne grâce aux intérêts composés avec notre calculateur gratuit.",
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-interets-composes",
  },
};

const faqQuestions = [
  {
    question: "Qu'est-ce que les intérêts composés ?",
    answer:
      "Les intérêts composés sont des intérêts calculés non seulement sur le capital initial, mais aussi sur les intérêts déjà accumules au cours des périodes précédentes. Contrairement aux intérêts simples (calculés uniquement sur le capital de départ), les intérêts composés génèrent une croissance exponentielle de votre épargne. C'est ce qu'Albert Einstein aurait qualifie de 'huitième merveille du monde'. Plus la durée de placement est longue, plus l'effet boule de neige est spectaculaire.",
  },
  {
    question: "Comment calculer les intérêts composés ?",
    answer:
      "La formule de base des intérêts composés est A = P(1 + r/n)^(nt), ou A est le montant final, P le capital initial, r le taux d'intérêt annuel (en décimal), n le nombre de fois ou les intérêts sont capitalises par an, et t la durée en années. Si vous ajoutez des versements réguliers, la formule devient plus complexe : il faut ajouter le terme PMT x [((1 + r/n)^(nt) - 1) / (r/n)], ou PMT est le montant du versement périodique.",
  },
  {
    question:
      "Quelle est la différence entre intérêts simples et intérêts composés ?",
    answer:
      "Avec les intérêts simples, seul le capital initial produit des intérêts : si vous placez 10 000 euros à 5% pendant 20 ans, vous gagnez 10 000 euros d'intérêts (500 euros par an x 20). Avec les intérêts composés, les intérêts de chaque période s'ajoutent au capital et produisent eux-mêmes des intérêts : le même placement rapporte environ 16 533 euros d'intérêts composés. La différence de 6 533 euros représente les 'intérêts sur les intérêts'.",
  },
  {
    question:
      "Quel est l'impact de la fréquence de capitalisation ?",
    answer:
      "Plus les intérêts sont capitalises fréquemment, plus le rendement effectif est élevé. Par exemple, pour un placement de 10 000 euros à 5% sur 10 ans : une capitalisation annuelle donne 16 288,95 euros, une capitalisation trimestrielle donne 16 386,16 euros, et une capitalisation mensuelle donne 16 470,09 euros. La différence reste modeste sur des taux classiques, mais elle s'amplifie avec des taux plus élevés et des durées plus longues.",
  },
  {
    question:
      "Combien faut-il épargner par mois pour devenir millionnaire ?",
    answer:
      "Cela dépend du rendement et de la durée. Avec un rendement annuel moyen de 7% (historique de la bourse sur longue période) et des intérêts composés mensuels : il faut épargner environ 1 920 euros par mois pendant 20 ans, environ 820 euros par mois pendant 30 ans, ou seulement 380 euros par mois pendant 40 ans. Cet exemple illustre parfaitement la puissance du temps avec les intérêts composés : commencer tôt est le facteur le plus déterminant.",
  },
];

export default function CalculInteretsComposesPage() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul Intérêts Composés",
          description:
            "Calculez vos intérêts composés gratuitement avec versements mensuels, tableau d'évolution et comparaison intérêts simples vs composés.",
          url: "https://www.boncalcul.fr/outils/calcul-interets-composes",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-interets-composes"
        title={<>Calcul d&apos;Intérêts Composés</>}
        lead={<>Simulez la croissance de votre épargne grâce aux intérêts composés.
            Ajoutez des versements mensuels et visualisez l&apos;évolution de
            votre capital année par année. Gratuit, instantané, sans inscription.</>}
      />

      {/* Outil */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <CalculInteretsComposes />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-interets-composes" />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur les intérêts composés</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Article associé */}
      <div className="max-w-4xl mx-auto px-4 mb-10">
        <Link
          href="/blog/interets-composes-guide-epargne"
          className="block bg-brand-soft border border-blue-100 rounded-2xl p-6 hover:shadow-md transition group"
        >
          <p className="text-xs font-medium text-blue-500 uppercase tracking-wide mb-1">
            Article associé
          </p>
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition">
            Intérêts composés : comment faire fructifier votre épargne en 2026
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Comprendre les intérêts composés, la formule, des exemples concrets avec les placements français et les stratégies pour optimiser votre épargne.
          </p>
        </Link>
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout comprendre sur les intérêts composés
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que les intérêts composés ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les <strong>intérêts composés</strong> sont un mécanisme ou les intérêts générés par un placement sont réinvestis et produisent eux-mêmes des intérêts. Cette <strong>capitalisation</strong> cree une croissance exponentielle, contrairement aux intérêts simples (croissance linéaire). C&apos;est le principe fondamental des livrets bancaires, assurance-vie, placements boursiers et plans d&apos;épargne retraite. Exemple : 10 000 euros à 5% pendant 30 ans atteignent 43 219 euros, dont 33 219 euros d&apos;intérêts cumules.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">La formule des intérêts composés</h3>
            <p className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center font-mono text-sm mb-3">
              A = P &times; (1 + r/n)<sup>n&times;t</sup>
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong>A</strong> = montant final, <strong>P</strong> = capital initial, <strong>r</strong> = taux annuel en décimal, <strong>n</strong> = fréquence de capitalisation par an, <strong>t</strong> = durée en années.
            </p>
            <p className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center font-mono text-sm mb-3">
              A = P &times; (1 + r/n)<sup>n&times;t</sup> + PMT &times; [((1 + r/n)<sup>n&times;t</sup> - 1) / (r/n)]
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Avec versements réguliers, <strong>PMT</strong> représente le montant périodique (mensuel si n = 12). Notre simulateur effectue ces calculs automatiquement.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Intérêts simples vs composés : la puissance du temps</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Avec les <strong>intérêts simples</strong>, 10 000 euros à 5% rapportent 500 euros/an, soit 25 000 euros après 30 ans. Avec les <strong>intérêts composés</strong>, le même capital atteint 43 219 euros, soit <strong>18 219 euros de plus</strong>. Cet écart provient des &quot;intérêts sur les intérêts&quot; qui s&apos;accumulent de manière exponentielle. C&apos;est pourquoi commencer à épargner tôt est bien plus efficace que d&apos;attendre pour investir des montants plus importants.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Exemples avec des placements français</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Livret A (1,7 % depuis le 1er août 2026) :</strong> 10 000 euros + 200 euros/mois pendant 20 ans = environ 71 167 euros, nets d&apos;impôts. <strong>Assurance-vie fonds euros (2,5%) :</strong> même schéma = environ 78 674 euros, avec fiscalité avantageuse après 8 ans. <strong>Bourse (7% historique) :</strong> même schéma = environ 144 573 euros, dont 86 573 euros de gains. Le PEA bénéficie d&apos;une fiscalité réduite après 5 ans.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment maximiser l&apos;effet des intérêts composés ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Commencez tôt</strong> : le temps est l&apos;allie numéro un. 200 euros/mois des 25 ans rapportent plus que 400 euros/mois des 35 ans. <strong>Épargnez régulièrement</strong> : la régularité compte plus que le montant. <strong>Réinvestissez tous les gains</strong> : chaque euro retire ne produira plus d&apos;intérêts futurs. Privilégiez les enveloppes qui capitalisent automatiquement (assurance-vie, PEA, PER). <strong>Optimisez le rendement</strong> : 5% au lieu de 3% sur 30 ans rapporte pratiquement le double.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Intérêts composés et fiscalité</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>prélèvement forfaitaire unique (PFU)</strong> de 31,4 % s&apos;applique par défaut depuis le 1er janvier 2026 aux intérêts et dividendes (12,8 % d&apos;impôt + 18,6 % de prélèvements sociaux) ; il reste de 30 % pour les PEL et CEL, et les prélèvements sociaux restent à 17,2 % sur l&apos;assurance-vie. Cependant, certaines enveloppes réduisent cette charge : le <strong>Livret A</strong> et le <strong>LDDS</strong> sont totalement exonérés, l&apos;<strong>assurance-vie</strong> bénéficie d&apos;un abattement après 8 ans, le <strong>PEA</strong> est exonéré d&apos;IR après 5 ans, et le <strong>PER</strong> permet de déduire les versements du revenu imposable.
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

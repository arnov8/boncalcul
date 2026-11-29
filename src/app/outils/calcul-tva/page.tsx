import type { Metadata } from "next";
import CalculTVA from "./CalculTVA";
import {
  JsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieTVA from "@/components/infographics/InfographieTVA";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul TVA — Convertisseur HT ↔ TTC instantané",
  description:
    "Calculez la TVA instantanément : convertissez un montant HT en TTC ou TTC en HT avec les taux français (20 %, 10 %, 5,5 %, 2,1 %). Gratuit, sans inscription.",
  keywords: [
    "calcul TVA",
    "convertisseur HT TTC",
    "TVA 20%",
    "TVA 10%",
    "TVA 5.5%",
    "TVA 2.1%",
    "calcul TVA en ligne",
    "montant HT TTC",
    "taxe sur la valeur ajoutée",
  ],
  openGraph: {
    title: "Calcul TVA — Convertisseur HT ↔ TTC instantané | BonCalcul.fr",
    description:
      "Convertissez un montant HT en TTC ou TTC en HT avec tous les taux de TVA français. Résultat immédiat.",
    url: "https://www.boncalcul.fr/outils/calcul-tva",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-tva`,
        width: 1200,
        height: 630,
        alt: "Calcul Tva — BonCalcul.fr",
      },
    ],
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-tva",
  },
};

const faqQuestions = [
  {
    question: "Comment calculer la TVA à partir d'un montant HT ?",
    answer:
      "Pour obtenir le montant TTC à partir du HT, multipliez le montant HT par (1 + taux de TVA). Par exemple, pour un montant de 100 € HT avec une TVA à 20 % : 100 x 1,20 = 120 € TTC. Le montant de la TVA est de 100 x 0,20 = 20 €.",
  },
  {
    question: "Comment retrouver le montant HT à partir du TTC ?",
    answer:
      "Pour passer du TTC au HT, divisez le montant TTC par (1 + taux de TVA). Exemple : 120 € TTC avec TVA à 20 % donne 120 / 1,20 = 100 € HT. Le montant de TVA est 120 - 100 = 20 €.",
  },
  {
    question: "Quels sont les 4 taux de TVA en France ?",
    answer:
      "La France applique 4 taux de TVA : le taux normal de 20 % (la plupart des biens et services), le taux intermédiaire de 10 % (restauration, travaux de rénovation, transports), le taux réduit de 5,5 % (alimentation, livres, énergie) et le taux super réduit de 2,1 % (médicaments remboursés, presse).",
  },
  {
    question: "Un auto-entrepreneur doit-il facturer la TVA ?",
    answer:
      "Un auto-entrepreneur bénéficie de la franchise en base de TVA tant que son chiffre d'affaires ne dépasse pas certains seuils (37 500 € pour les prestations de services, 85 000 € pour les activités de vente en 2026). Au-delà, il doit facturer et reverser la TVA : dès le jour du dépassement du seuil majoré (41 250 € ou 93 500 €), ou au 1er janvier suivant si seul le seuil de base est dépassé. La mention 'TVA non applicable, article 293 B du CGI' doit figurer sur ses factures tant qu'il est en franchise.",
  },
  {
    question: "Les calculs de TVA sont-ils fiables sur BonCalcul.fr ?",
    answer:
      "Oui, nos calculs utilisent les formules mathématiques standard appliquées par l'administration fiscale française. Le convertisseur fonctionne intégralement dans votre navigateur : aucune donnée n'est envoyée à nos serveurs. Les résultats sont indicatifs et ne remplacent pas un conseil fiscal professionnel.",
  },
];

export default function PageCalculTVA() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul TVA — Convertisseur HT ↔ TTC",
          description:
            "Calculez la TVA instantanément : convertissez un montant HT en TTC ou TTC en HT avec les taux français (20 %, 10 %, 5,5 %, 2,1 %).",
          url: "https://www.boncalcul.fr/outils/calcul-tva",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-tva"
        title={<>Calcul de TVA en ligne</>}
        lead={<>Convertissez instantanément un montant HT en TTC ou TTC en HT avec
            tous les taux de TVA français. Gratuit, sans inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <CalculTVA />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-tva" />

        <InfographieTVA />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la TVA</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur la TVA en France
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que la TVA ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>TVA (Taxe sur la Valeur Ajoutée)</strong> est un impôt indirect sur la consommation, prélève à chaque étape de la production et de la distribution. Instaurée en France en 1954, elle est la première source de recettes fiscales de l&apos;État. Ce n&apos;est pas l&apos;entreprise qui supporte la charge finale, mais le <strong>consommateur final</strong>. Les entreprises collectent la TVA, déduisent celle payée sur leurs achats et reversent la différence au Trésor public. Elle s&apos;applique à la quasi-totalité des biens et services, sauf certaines activités médicales, bancaires et l&apos;enseignement.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les 4 taux de TVA en France</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Taux normal (20 %)</strong> : s&apos;applique par défaut à la majorité des biens et services (électronique, vêtements, mobilier, prestations informatiques, etc.). <strong>Taux intermédiaire (10 %)</strong> : restauration sur place et plats à emporter, travaux de rénovation, transports, hébergement. <strong>Taux réduit (5,5 %)</strong> : alimentation, livres, spectacles vivants, travaux d&apos;amélioration énergétique, cinéma, cantines scolaires (les abonnements d&apos;électricité et de gaz sont passés à 20 % le 1er août 2025). <strong>Taux super réduit (2,1 %)</strong> : médicaments remboursés, presse, 140 premières représentations de certains spectacles, et certains cas en Corse et DOM.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment calculer la TVA ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Du HT vers le TTC :</strong> Montant TTC = Montant HT x (1 + taux). Exemple : 500 € HT à 20 % = 500 x 1,20 = 600 € TTC (TVA = 100 €). <strong>Du TTC vers le HT :</strong> Montant HT = Montant TTC / (1 + taux). Exemple : 600 € TTC à 20 % = 600 / 1,20 = 500 € HT. Pour obtenir uniquement la TVA : TVA = HT x taux, ou depuis le TTC : TVA = TTC - (TTC / (1 + taux)).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Auto-entrepreneur et TVA</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les <strong>auto-entrepreneurs</strong> bénéficient de la <strong>franchise en base de TVA</strong> : ils ne facturent pas la TVA et ne la reversent pas, mais ne peuvent pas la déduire sur leurs achats. Ce régime s&apos;applique sous les seuils annuels (2026) : <strong>85 000 €</strong> pour les activités de vente et hébergement, <strong>37 500 €</strong> pour les prestations de services (BIC/BNC). La TVA doit être facturée dès le jour où le seuil majoré (93 500 € ou 41 250 €) est dépassé, ou à partir du 1er janvier suivant si seul le seuil de base l&apos;est. L&apos;option volontaire pour la TVA peut être avantageuse si les achats professionnels sont importants.
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">TVA intracommunautaire : les bases</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pour les échanges au sein de l&apos;UE, chaque entreprise assujettie dispose d&apos;un <strong>numéro de TVA intracommunautaire</strong>. En B2B, les <strong>ventes de biens</strong> ne sont pas facturées avec TVA par le vendeur : l&apos;acheteur auto-liquide la TVA dans son pays, évitant la double imposition. Le vendeur doit mentionner le numéro intracommunautaire sur sa facture et déclarer l&apos;opération (DES ou DEB). Pour les <strong>prestations de services</strong> en B2B, la TVA est due dans le pays de l&apos;acheteur. En B2C, elle est due dans le pays du prestataire, sauf pour les services électroniques (guichet unique OSS).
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

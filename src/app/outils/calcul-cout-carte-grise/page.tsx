import type { Metadata } from "next";
import Link from "next/link";
import CalculCoutCarteGrise from "./CalculCoutCarteGrise";
import { REGIONS } from "./bareme";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const URL = "https://www.boncalcul.fr/outils/calcul-cout-carte-grise";
const TITRE = "Calcul du coût de la carte grise 2026 — Taxe régionale et malus";
const DESCRIPTION =
  "Prix de la carte grise en 2026 : cheval fiscal de chaque région, taxe fixe, redevance, malus CO2 et malus au poids, véhicule neuf, d'occasion ou importé. Calcul détaillé et gratuit.";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  keywords: [
    "prix carte grise 2026",
    "calcul carte grise",
    "coût certificat d'immatriculation",
    "prix cheval fiscal 2026",
    "taxe régionale carte grise",
    "malus écologique 2026",
    "malus au poids 2026",
    "carte grise voiture électrique",
    "carte grise véhicule d'occasion",
    "carte grise import",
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
        url: "https://www.boncalcul.fr/api/og?slug=calcul-cout-carte-grise",
        width: 1200,
        height: 630,
        alt: "Calcul du coût de la carte grise — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment est calculé le prix d'une carte grise en 2026 ?",
    answer:
      "Le prix additionne la taxe régionale (puissance fiscale × tarif du cheval fiscal de votre région), une taxe fixe de 11 €, une redevance d'acheminement de 2,76 € et, à la première immatriculation en France d'une voiture particulière, le malus CO2 et le malus au poids. Pour une voiture d'occasion déjà immatriculée en France, seuls les trois premiers postes sont dus.",
  },
  {
    question: "Combien coûte le cheval fiscal dans ma région en 2026 ?",
    answer:
      "De 30 € à Mayotte à 60 € (plafond légal) dans la plupart des régions métropolitaines. L'Île-de-France applique 68,95 € depuis le 1er mars 2026 : 54,95 € plus une majoration de 14 € qui finance les transports franciliens. Les Hauts-de-France sont à 43 € depuis le 1er avril 2026 et la Nouvelle-Aquitaine à 58 € depuis le 1er mars 2026. Le tableau complet figure sur cette page.",
  },
  {
    question: "Une voiture électrique paie-t-elle la carte grise ?",
    answer:
      "Oui, en partie. Elle est exonérée du malus CO2 et du malus au poids, mais depuis 2025 chaque région décide d'exonérer ou non la taxe régionale. En 2026, seuls les Hauts-de-France accordent encore une réduction (50 % depuis le 1er avril) ; partout ailleurs, le tarif normal du cheval fiscal s'applique, plus la taxe fixe et la redevance.",
  },
  {
    question: "À partir de combien de grammes de CO2 paie-t-on le malus en 2026 ?",
    answer:
      "En 2026, le malus CO2 commence à 108 g/km (norme WLTP, case V.7 de la carte grise) avec 50 €, puis augmente à chaque gramme : 540 € à 125 g, 5 404 € à 154 g, 64 356 € à 186 g. Au-delà de 191 g/km, il atteint son plafond de 80 000 €. Le barème retenu est celui de la date de 1re immatriculation, pas celle de la commande.",
  },
  {
    question: "Comment fonctionne le malus au poids en 2026 ?",
    answer:
      "Il frappe les voitures neuves de 1 500 kg et plus (masse en ordre de marche, case G). Chaque kilo est taxé selon sa tranche : 10 € de 1 500 à 1 699 kg, 15 € jusqu'à 1 799 kg, 20 € jusqu'à 1 899 kg, 25 € jusqu'à 1 999 kg et 30 € au-delà. Une voiture de 1 950 kg paie 6 775 €. Les hybrides bénéficient d'une réduction de masse (100 kg, ou 200 kg dans la limite de 15 % pour un hybride rechargeable de plus de 50 km d'autonomie) ; les électriques sont exonérées. Malus CO2 et malus au poids ensemble ne peuvent pas dépasser 80 000 €.",
  },
  {
    question: "Une voiture d'occasion paie-t-elle le malus ?",
    answer:
      "Non si elle est déjà immatriculée en France : le malus n'est dû qu'à la 1re immatriculation en France. Une voiture d'occasion importée le paie en revanche, selon le barème de l'année de sa 1re immatriculation à l'étranger, diminué d'une décote selon son âge (9 % à 9 mois, 38 % à 5 ans, 100 % au-delà de 15 ans). Le malus est nul si la 1re immatriculation est antérieure au 1er janvier 2015.",
  },
  {
    question: "Famille nombreuse : comment réduire le malus ?",
    answer:
      "Avec au moins 3 enfants à charge, le taux de CO2 est réduit de 20 g/km par enfant et la masse de 200 kg par enfant, pour un véhicule d'au moins 5 places, une fois par période de 2 ans. La réduction n'est pas appliquée lors de l'immatriculation : vous payez le malus puis demandez le remboursement au service des impôts, avant le 31 décembre de la 2e année suivant l'immatriculation.",
  },
  {
    question: "Connaît-on déjà les tarifs de la carte grise 2027 ?",
    answer:
      "Pas de façon définitive au 29 novembre 2026. La loi de finances pour 2025 prévoit pour 2027 un malus CO2 dès 103 g/km et un plafond de 90 000 €, mais le projet de loi de finances pour 2027 est en discussion et le barème détaillé n'est pas intégré ici. Les tarifs régionaux 2027 dépendent des délibérations des conseils régionaux. Le calculateur ne calcule donc que les immatriculations de 2026.",
  },
];

export default function PageCalculCoutCarteGrise() {
  const tri = [...REGIONS];
  return (
    <>
      <JsonLd data={webApplicationJsonLd({ name: TITRE, description: DESCRIPTION, url: URL })} />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-cout-carte-grise"
        title={<>Coût de la carte grise 2026</>}
        lead={
          <>
            Taxe régionale de votre région, taxe fixe, redevance, malus CO2 et malus au poids : le détail du prix du
            certificat d&apos;immatriculation pour une voiture neuve, d&apos;occasion ou importée.
          </>
        }
      />

      <section className="max-w-3xl mx-auto px-4 py-10">
        <CalculCoutCarteGrise />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-cout-carte-grise" />
      </section>

      <section className="max-w-3xl mx-auto px-4 pb-6">
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 mb-1">Tarif du cheval fiscal par région en 2026</h2>
          <p className="text-sm text-gray-500 mb-4">
            Tarifs en vigueur au 29 novembre 2026 (source : service-public.gouv.fr). Demi-tarif pour un véhicule de 10 ans
            ou plus.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-600">
                  <th className="text-left py-2 px-3 font-medium">Région</th>
                  <th className="text-right py-2 px-3 font-medium whitespace-nowrap">€ par CV</th>
                  <th className="text-right py-2 px-3 font-medium whitespace-nowrap">10 ans et plus</th>
                </tr>
              </thead>
              <tbody>
                {tri.map((r) => (
                  <tr key={r.id} className="border-b border-gray-100">
                    <td className="py-2 px-3 text-gray-700">
                      {r.nom}
                      {r.note && <span className="block text-xs text-gray-500">{r.note}</span>}
                    </td>
                    <td className="py-2 px-3 text-right font-semibold whitespace-nowrap">
                      {r.tarif.toLocaleString("fr-FR", { minimumFractionDigits: r.tarif % 1 ? 2 : 0 })}&nbsp;€
                    </td>
                    <td className="py-2 px-3 text-right text-gray-600 whitespace-nowrap">
                      {(r.tarif / 2).toLocaleString("fr-FR", { maximumFractionDigits: 3 })}&nbsp;€
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le prix de la carte grise</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">Comprendre le prix du certificat d&apos;immatriculation</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Cinq lignes au maximum</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>taxe régionale</strong> se calcule en multipliant la puissance fiscale (case P.6) par le tarif du
              cheval fiscal de la région de votre domicile ; elle est réduite de moitié pour un véhicule dont la 1re
              immatriculation date d&apos;au moins 10 ans. S&apos;ajoutent la <strong>taxe fixe de 11 €</strong> et la{" "}
              <strong>redevance d&apos;acheminement de 2,76 €</strong>. À la 1re immatriculation en France d&apos;une
              voiture particulière s&apos;ajoutent enfin le <strong>malus CO2</strong> et le <strong>malus au poids</strong>,
              souvent réglés directement au concessionnaire avec la facture.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Trois exemples chiffrés</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Citadine essence neuve, Île-de-France</strong>, 6 CV, 125 g/km, 1 350 kg : 6 × 68,95 = 413,70 € de
              taxe régionale, 540 € de malus CO2, pas de malus au poids, soit <strong>967,46 €</strong>.{" "}
              <strong>Occasion de 2014 en Occitanie</strong>, 5 CV : 5 × 29,75 = 148,75 €, plus 13,76 €, soit{" "}
              <strong>162,51 €</strong>. <strong>SUV neuf de 1 950 kg émettant 154 g/km</strong> : 5 404 € de malus CO2 et
              6 775 € de malus au poids, soit 12 179 € de malus avant même la taxe régionale.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Voiture importée : la décote</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Une voiture achetée d&apos;occasion à l&apos;étranger paie le malus lors de sa 1re immatriculation en France,
              au barème de l&apos;année de sa 1re immatriculation à l&apos;étranger. Le montant est diminué d&apos;un
              coefficient forfaitaire selon l&apos;âge en mois : 3 % jusqu&apos;à 3 mois, 12 % à un an, 28 % à 3 ans, 64 % à
              10 ans, 100 % au-delà de 15 ans. Exemple officiel : 154 g/km, 1re immatriculation le 1er octobre 2025,
              immatriculée en France le 1er juillet 2026 : 4 026 € − 9 % = <strong>3 663,66 €</strong>.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Exonérations et réductions</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pas de malus pour les voitures <strong>électriques ou à hydrogène</strong>, ni pour un véhicule acquis par une
              personne titulaire d&apos;une <strong>carte mobilité inclusion « invalidité »</strong> (ou dont un enfant à
              charge l&apos;est), dans la limite d&apos;un véhicule. Le <strong>superéthanol E85</strong> bénéficie d&apos;un
              abattement de 40 % sur le CO2 (jusqu&apos;à 250 g/km). Les <strong>familles de 3 enfants</strong> et plus se
              font rembourser une partie du malus après l&apos;achat.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Faire la démarche</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La demande se fait en ligne sur le site de l&apos;ANTS ou chez un professionnel de l&apos;automobile habilité,
              qui facture en plus sa prestation à un prix libre. Pour les pièces à fournir et les étapes, consultez notre
              guide{" "}
              <a href="https://www.bonnedemarche.fr/demarches/carte-grise" className="text-blue-600 hover:underline">
                carte grise sur BonneDemarche
              </a>
              .
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le budget complet de la voiture</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La carte grise n&apos;est qu&apos;un début : estimez le{" "}
              <Link href="/outils/cout-km-voiture" className="text-blue-600 hover:underline">coût réel au kilomètre</Link>,
              votre{" "}
              <Link href="/outils/calcul-consommation-essence" className="text-blue-600 hover:underline">consommation de carburant</Link>{" "}
              ou, pour une électrique, le{" "}
              <Link href="/outils/cout-recharge-voiture-electrique" className="text-blue-600 hover:underline">coût de la recharge</Link>.
              Si vous roulez pour le travail, calculez aussi vos{" "}
              <Link href="/outils/calcul-frais-kilometriques" className="text-blue-600 hover:underline">frais kilométriques</Link>.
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

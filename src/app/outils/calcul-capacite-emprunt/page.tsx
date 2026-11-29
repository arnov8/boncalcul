import type { Metadata } from "next";
import CalculCapaciteEmprunt from "./CalculCapaciteEmprunt";
import Link from "next/link";
import {
  JsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul Capacité d'Emprunt — Combien pouvez-vous emprunter ?",
  description:
    "Calculez votre capacité d'emprunt immobilier gratuitement. Estimez le montant maximum que vous pouvez emprunter selon vos revenus, charges et la règle des 35 % du HCSF. Résultat instantané.",
  keywords: [
    "calcul capacité emprunt",
    "capacité d'emprunt",
    "combien emprunter",
    "capacité emprunt immobilier",
    "simulation capacité emprunt",
    "taux endettement 35%",
    "HCSF",
    "montant empruntable",
    "calculateur emprunt",
    "budget immobilier",
  ],
  openGraph: {
    title: "Calcul Capacité d'Emprunt — BonCalcul.fr",
    description:
      "Estimez le montant maximum que vous pouvez emprunter selon vos revenus et la règle des 35 % du HCSF. Gratuit et instantané.",
    url: "https://www.boncalcul.fr/outils/calcul-capacite-emprunt",
    type: "website",
    locale: "fr_FR",
    siteName: "BonCalcul.fr",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Calcul Capacité d'Emprunt - BonCalcul.fr",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calcul Capacité d'Emprunt Gratuit",
    description:
      "Estimez le montant maximum que vous pouvez emprunter selon vos revenus et charges.",
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-capacite-emprunt",
  },
};

const faqQuestions = [
  {
    question: "Comment est calculée la capacité d'emprunt ?",
    answer:
      "La capacité d'emprunt repose sur la règle des 35 % du Haut Conseil de stabilité financière (HCSF). La mensualité maximale que vous pouvez consacrer au remboursement de vos crédits (y compris les crédits en cours) ne doit pas dépasser 35 % de vos revenus nets mensuels. À partir de cette mensualité maximale, on calcule le capital empruntable en appliquant la formule d'annuité inversée, en tenant compte du taux d'intérêt et de la durée du prêt.",
  },
  {
    question: "Quels revenus sont pris en compte pour la capacité d'emprunt ?",
    answer:
      "Les banques prennent en compte vos revenus nets mensuels réguliers : salaire net (avant prélèvement à la source), revenus fonciers (généralement pondérés à 70 %), pensions de retraite, allocations permanentes et revenus d'activité non salariée (moyenne des 3 derniers exercices). Les primes exceptionnelles et revenus variables sont souvent pris en compte partiellement, voire exclus si leur régularité n'est pas démontrée.",
  },
  {
    question: "La règle des 35 % est-elle obligatoire ?",
    answer:
      "Depuis janvier 2022, la recommandation du HCSF est devenue juridiquement contraignante pour les banques. Le taux d'endettement maximal est fixé à 35 % (assurance emprunteur incluse) et la durée maximale à 25 ans (27 ans avec un différé d'amortissement pour un logement neuf ou un achat dans l'ancien avec des travaux représentant au moins 10 % du coût total). Cependant, les banques peuvent déroger à ces critères pour 20 % de leur production trimestrielle, dont au moins 70 % réservés aux acquéreurs de leur résidence principale et au moins 30 % aux primo-accédants.",
  },
  {
    question: "Comment augmenter sa capacité d'emprunt ?",
    answer:
      "Plusieurs leviers permettent d'augmenter votre capacité d'emprunt : rembourser vos crédits en cours pour libérer de la mensualité disponible, augmenter la durée du prêt (jusqu'à 25 ans), négocier un taux d'intérêt plus bas, réduire le taux d'assurance emprunteur en faisant jouer la concurrence, intégrer un co-emprunteur pour cumuler les revenus, ou encore bénéficier d'un prêt à taux zéro (PTZ) qui n'est pas comptabilise dans le taux d'endettement.",
  },
  {
    question: "Quelle différence entre capacité d'emprunt et capacité d'achat ?",
    answer:
      "La capacité d'emprunt correspond au montant maximal que la banque peut vous prêter. La capacité d'achat est plus large : elle inclut la capacité d'emprunt plus votre apport personnel. En revanche, il faut retrancher les frais annexes (frais de notaire, frais de garantie, frais de dossier) pour obtenir le budget réel que vous pouvez consacrer au prix du bien. Par exemple, avec une capacité d'emprunt de 200 000 euros et un apport de 30 000 euros, votre capacité d'achat brute est de 230 000 euros, mais votre budget réel sera d'environ 212 600 euros après déduction des frais de notaire dans l'ancien.",
  },
];

export default function PageCalculCapaciteEmprunt() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul Capacité d'Emprunt",
          description:
            "Calculez votre capacité d'emprunt immobilier gratuitement selon vos revenus, charges et la règle des 35 % du HCSF.",
          url: "https://www.boncalcul.fr/outils/calcul-capacite-emprunt",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-capacite-emprunt"
        title={<>Calcul de capacité d&apos;emprunt</>}
        lead={<>Estimez le montant maximum que vous pouvez emprunter en fonction de
            vos revenus, de vos charges et de la règle des 35 % du HCSF.
            Gratuit, instantané, sans inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <CalculCapaciteEmprunt />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-capacite-emprunt" />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la capacité d&apos;emprunt</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Article associé */}
      <div className="max-w-4xl mx-auto px-4 mb-10">
        <Link
          href="/blog/comment-calculer-capacite-emprunt-2026"
          className="block bg-brand-soft border border-blue-100 rounded-2xl p-6 hover:shadow-md transition group"
        >
          <p className="text-xs font-medium text-blue-500 uppercase tracking-wide mb-1">
            Article associé
          </p>
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition">
            Comment calculer sa capacité d&apos;emprunt en 2026 : le guide complet
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Découvrez comment calculer votre capacité d&apos;emprunt immobilier : règle des 35%, facteurs clés et astuces pour emprunter plus.
          </p>
        </Link>
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout comprendre sur la capacité d&apos;emprunt
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que la capacité d&apos;emprunt ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La <strong>capacité d&apos;emprunt</strong> (ou capacité d&apos;endettement) désigne le montant maximum qu&apos;un ménage peut emprunter pour financer un projet immobilier, tout en conservant des charges compatibles avec ses revenus. C&apos;est le premier indicateur à calculer avant toute recherche de bien : il évite de viser trop haut ou de se limiter inutilement, et donne une base solide pour négocier avec les banques et agents immobiliers.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Formule et méthode de calcul</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Le <strong>HCSF</strong> impose que vos charges de crédit ne dépassent pas <strong>35 % de vos revenus nets</strong>. La mensualité max = Revenus nets x 0,35 - Crédits en cours. Le capital empruntable se déduit par la formule d&apos;annuité inversée :
            </p>
            <p className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center font-mono text-sm mb-3">
              C = M &times; (1 - (1 + t/12)<sup>-n&times;12</sup>) / (t/12)
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Exemple</strong> : un couple gagnant 5 000 euros nets/mois avec un crédit auto de 300 euros dispose de 1 450 euros de mensualité. À 3,5 % sur 20 ans, il peut emprunter environ <strong>240 000 euros</strong>.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Facteurs clés : revenus et charges</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les banques privilégient les <strong>revenus réguliers</strong> : CDI (après période d&apos;essai), pensions, fonction publique. Les revenus variables sont pondérés sur plusieurs années, les revenus fonciers retenus à 70 %. Chaque <strong>crédit en cours</strong> (auto, consommation, renouvelable) et les pensions alimentaires réduisent mécaniquement la mensualité disponible. Solder ses crédits avant de déposer un dossier immobilier est souvent judicieux.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Taux, durée et assurance</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Un <strong>taux d&apos;intérêt</strong> plus bas augmente le capital empruntable : 0,3 % d&apos;écart sur 250 000 euros/20 ans représente ~10 000 euros. <strong>Allonger la durée</strong> de 20 à 25 ans augmente la capacité de 15-20 % (max HCSF : 25 ans, 27 ans avec différé dans le neuf ou l&apos;ancien avec au moins 10 % de travaux). L&apos;<strong>assurance emprunteur</strong> est incluse dans le taux d&apos;endettement à 35 % : la <strong>délégation d&apos;assurance</strong> (loi Lemoine) peut diviser son coût par 2 ou 3, libérant de la capacité d&apos;emprunt supplémentaire.
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">Conseils pour augmenter sa capacité d&apos;emprunt</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Soldez vos crédits en cours</strong> : rembourser 300 euros/mois de crédit auto libere 50 000-60 000 euros de capacité sur 20 ans. <strong>Allongez la durée</strong> jusqu&apos;à 25 ans pour réduire la mensualité, même si le coût total augmente. <strong>Négociez le taux</strong> en comparant plusieurs banques ou via un courtier. <strong>Optimisez l&apos;assurance</strong> par la délégation, qui peut diviser le coût par 2 ou 3. <strong>Intégrez un co-emprunteur</strong> pour cumuler les revenus. <strong>Utilisez les prêts aides</strong> : le PTZ et le prêt Action Logement ne sont généralement pas comptabilises dans le taux d&apos;endettement, complétant votre financement sans grever votre capacité bancaire.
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

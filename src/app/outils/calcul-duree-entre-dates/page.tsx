import type { Metadata } from "next";
import CalculDureeEntreDates from "./CalculDureeEntreDates";
import {
  JsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieDuree from "@/components/infographics/InfographieDuree";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calcul de jours entre deux dates — Calculateur gratuit",
  description:
    "Calculez le nombre de jours entre deux dates instantanément : jours calendaires, semaines, mois, années, jours ouvrés et week-ends. Gratuit, sans inscription.",
  keywords: [
    "calcul jours entre deux dates",
    "durée entre deux dates",
    "nombre de jours entre deux dates",
    "calculer jours entre dates",
    "différence entre deux dates",
    "jours ouvrés entre deux dates",
    "calculateur de jours",
    "combien de jours entre",
    "calcul durée entre dates",
  ],
  openGraph: {
    title: "Calcul de jours entre deux dates — Calculateur gratuit | BonCalcul.fr",
    description:
      "Calculez le nombre de jours entre deux dates : jours calendaires, semaines, mois, années, jours ouvrés. Résultat immédiat et gratuit.",
    url: "https://www.boncalcul.fr/outils/calcul-duree-entre-dates",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-duree-entre-dates`,
        width: 1200,
        height: 630,
        alt: "Calcul Durée Entre Dates — BonCalcul.fr",
      },
    ],
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-duree-entre-dates",
  },
};

const faqQuestions = [
  {
    question: "Comment calculer le nombre de jours entre deux dates ?",
    answer:
      "Pour calculer le nombre de jours entre deux dates, soustrayez la date de début de la date de fin. Notre calculateur effectue cette opération automatiquement en tenant compte des mois de longueurs différentes et des années bissextiles. Entrez simplement vos deux dates et le résultat s'affiche instantanément.",
  },
  {
    question: "Quelle est la différence entre jours calendaires et jours ouvrés ?",
    answer:
      "Les jours calendaires comptent tous les jours sans exception (lundi au dimanche). Les jours ouvrés ne comptent que les jours de travail, du lundi au vendredi, en excluant les samedis et dimanches. Par exemple, une semaine complète compte 7 jours calendaires mais seulement 5 jours ouvrés.",
  },
  {
    question: "Le calculateur tient-il compte des années bissextiles ?",
    answer:
      "Oui, notre calculateur prend en compte les années bissextiles automatiquement. Une année bissextile ajoute un jour supplémentaire (le 29 février) tous les 4 ans, sauf les années divisibles par 100 (sauf si elles sont aussi divisibles par 400). Par exemple, 2024 est bissextile, 1900 ne l'était pas, mais 2000 l'était.",
  },
  {
    question: "Comment calculer la durée en mois et en années entre deux dates ?",
    answer:
      "Le calcul en mois et années est plus complexe car les mois n'ont pas tous le même nombre de jours. Notre outil décompose automatiquement la durée en années complètes, mois restants et jours restants, en respectant la longueur réelle de chaque mois.",
  },
  {
    question: "Les jours fériés sont-ils exclus du calcul des jours ouvrés ?",
    answer:
      "Notre calculateur exclut les samedis et dimanches pour le calcul des jours ouvrés. Les jours fériés ne sont pas exclus automatiquement car ils varient selon les pays et les régions. Pour un calcul précis incluant les jours fériés, soustrayez manuellement le nombre de jours fériés du résultat des jours ouvrés affiché.",
  },
];

export default function PageCalculDureeEntreDates() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul de jours entre deux dates — Calculateur gratuit",
          description:
            "Calculez le nombre de jours entre deux dates instantanément : jours calendaires, semaines, mois, années, jours ouvrés et week-ends.",
          url: "https://www.boncalcul.fr/outils/calcul-duree-entre-dates",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-duree-entre-dates"
        title={<>Calcul de la durée entre deux dates</>}
        lead={<>Calculez instantanément le nombre de jours, semaines, mois et
            années entre deux dates. Jours ouvrés inclus. Gratuit, sans
            inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <CalculDureeEntreDates />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-duree-entre-dates" />

        <InfographieDuree />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le calcul de durée entre dates</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur le calcul de durée entre deux dates
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment compter les jours entre deux dates ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Compter le <strong>nombre de jours entre deux dates</strong> implique de gérer des mois de longueurs différentes (28, 29, 30 ou 31 jours) et les <strong>années bissextiles</strong>. Le principe : soustraire la date de début de la date de fin. Du 1er janvier au 1er mars, le résultat varie selon l&apos;année : 59 jours en année normale, 60 en année bissextile. Notre calculateur gère automatiquement toutes ces particularités.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Années bissextiles : comment ca marche ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Une <strong>année bissextile</strong> comporte 366 jours au lieu de 365 et se produit tous les 4 ans. Exception : les années divisibles par 100 ne sont pas bissextiles, sauf si elles sont aussi divisibles par 400. Ainsi, 2000 était bissextile mais 1900 ne l&apos;était pas. Notre outil applique automatiquement cette règle du <strong>calendrier grégorien</strong> pour garantir la précision du résultat.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Jours ouvrés vs jours calendaires</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les <strong>jours calendaires</strong> comptent chaque jour sans exception. Les <strong>jours ouvrés</strong> excluent samedis et dimanches (lundi à vendredi, 5 jours). En droit du travail et de la consommation, les délais se comptent selon des règles variables : les congés payés légaux en jours ouvrables (2,5 par mois, l&apos;employeur pouvant les décompter en jours ouvrés), la rétractation d&apos;un achat à distance (14 jours) ou d&apos;une rupture conventionnelle (15 jours) en jours calendaires. Un mois calendaire (30 jours) correspond à environ 22 jours ouvrés. Attention à ne pas confondre avec les <strong>jours ouvrables</strong> (lundi à samedi, 6 jours), utilisés dans d&apos;autres contextes juridiques.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Utilisations pratiques du calcul de durée</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Gestion de projet :</strong> planifier les étapes et calculer les jours ouvrés disponibles. <strong>Ressources humaines :</strong> ancienneté, congés, préavis et délais légaux. <strong>Finance :</strong> intérêts, durée d&apos;un prêt, échéance de facture à 30 ou 60 jours. <strong>Vie personnelle :</strong> compte a rebours avant un événement, âge exact, durée d&apos;un voyage. <strong>Juridique :</strong> délais de prescription, recours, rétractation, durée d&apos;un bail.
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">Décomposition en années, mois et jours</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Notre calculateur décompose la durée en <strong>années, mois et jours</strong> pour une lecture plus intuitive : &laquo;&nbsp;2 ans, 3 mois et 15 jours&nbsp;&raquo; est plus parlant que &laquo;&nbsp;837 jours&nbsp;&raquo;. Le nombre de <strong>semaines complètes</strong> et jours restants est également affiche, particulièrement utile pour la planification en sprints ou le suivi de grossesse.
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

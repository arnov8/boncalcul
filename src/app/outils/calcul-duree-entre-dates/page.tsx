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
    "Calculez le nombre de jours entre deux dates instantanement : jours calendaires, semaines, mois, annees, jours ouvres et week-ends. Gratuit, sans inscription.",
  keywords: [
    "calcul jours entre deux dates",
    "duree entre deux dates",
    "nombre de jours entre deux dates",
    "calculer jours entre dates",
    "difference entre deux dates",
    "jours ouvres entre deux dates",
    "calculateur de jours",
    "combien de jours entre",
    "calcul duree entre dates",
  ],
  openGraph: {
    title: "Calcul de jours entre deux dates — Calculateur gratuit | BonCalcul.fr",
    description:
      "Calculez le nombre de jours entre deux dates : jours calendaires, semaines, mois, annees, jours ouvres. Resultat immediat et gratuit.",
    url: "https://www.boncalcul.fr/outils/calcul-duree-entre-dates",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-duree-entre-dates`,
        width: 1200,
        height: 630,
        alt: "Calcul Duree Entre Dates — BonCalcul.fr",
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
      "Pour calculer le nombre de jours entre deux dates, soustrayez la date de debut de la date de fin. Notre calculateur effectue cette operation automatiquement en tenant compte des mois de longueurs differentes et des annees bissextiles. Entrez simplement vos deux dates et le resultat s'affiche instantanement.",
  },
  {
    question: "Quelle est la difference entre jours calendaires et jours ouvres ?",
    answer:
      "Les jours calendaires comptent tous les jours sans exception (lundi au dimanche). Les jours ouvres ne comptent que les jours de travail, du lundi au vendredi, en excluant les samedis et dimanches. Par exemple, une semaine complete compte 7 jours calendaires mais seulement 5 jours ouvres.",
  },
  {
    question: "Le calculateur tient-il compte des annees bissextiles ?",
    answer:
      "Oui, notre calculateur prend en compte les annees bissextiles automatiquement. Une annee bissextile ajoute un jour supplementaire (le 29 fevrier) tous les 4 ans, sauf les annees divisibles par 100 (sauf si elles sont aussi divisibles par 400). Par exemple, 2024 est bissextile, 1900 ne l'etait pas, mais 2000 l'etait.",
  },
  {
    question: "Comment calculer la duree en mois et en annees entre deux dates ?",
    answer:
      "Le calcul en mois et annees est plus complexe car les mois n'ont pas tous le meme nombre de jours. Notre outil decompose automatiquement la duree en annees completes, mois restants et jours restants, en respectant la longueur reelle de chaque mois.",
  },
  {
    question: "Les jours feries sont-ils exclus du calcul des jours ouvres ?",
    answer:
      "Notre calculateur exclut les samedis et dimanches pour le calcul des jours ouvres. Les jours feries ne sont pas exclus automatiquement car ils varient selon les pays et les regions. Pour un calcul precis incluant les jours feries, soustrayez manuellement le nombre de jours feries du resultat des jours ouvres affiche.",
  },
];

export default function PageCalculDureeEntreDates() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul de jours entre deux dates — Calculateur gratuit",
          description:
            "Calculez le nombre de jours entre deux dates instantanement : jours calendaires, semaines, mois, annees, jours ouvres et week-ends.",
          url: "https://www.boncalcul.fr/outils/calcul-duree-entre-dates",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-duree-entre-dates"
        title={<>Calcul de la duree entre deux dates</>}
        lead={<>Calculez instantanement le nombre de jours, semaines, mois et
            annees entre deux dates. Jours ouvres inclus. Gratuit, sans
            inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <CalculDureeEntreDates />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-duree-entre-dates" />

        <InfographieDuree />
      </section>

      <Faq items={faqQuestions} title={<>Questions frequentes sur le calcul de duree entre dates</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur le calcul de duree entre deux dates
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment compter les jours entre deux dates ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Compter le <strong>nombre de jours entre deux dates</strong> implique de gerer des mois de longueurs differentes (28, 29, 30 ou 31 jours) et les <strong>annees bissextiles</strong>. Le principe : soustraire la date de debut de la date de fin. Du 1er janvier au 1er mars, le resultat varie selon l&apos;annee : 59 jours en annee normale, 60 en annee bissextile. Notre calculateur gere automatiquement toutes ces particularites.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Annees bissextiles : comment ca marche ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Une <strong>annee bissextile</strong> comporte 366 jours au lieu de 365 et se produit tous les 4 ans. Exception : les annees divisibles par 100 ne sont pas bissextiles, sauf si elles sont aussi divisibles par 400. Ainsi, 2000 etait bissextile mais 1900 ne l&apos;etait pas. Notre outil applique automatiquement cette regle du <strong>calendrier gregorien</strong> pour garantir la precision du resultat.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Jours ouvres vs jours calendaires</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les <strong>jours calendaires</strong> comptent chaque jour sans exception. Les <strong>jours ouvres</strong> excluent samedis et dimanches (lundi a vendredi, 5 jours). En droit du travail francais, de nombreux delais sont en jours ouvres : preavis, retractation, conges payes. Un mois calendaire (30 jours) correspond a environ 22 jours ouvres. Attention a ne pas confondre avec les <strong>jours ouvrables</strong> (lundi a samedi, 6 jours), utilises dans d&apos;autres contextes juridiques.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Utilisations pratiques du calcul de duree</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Gestion de projet :</strong> planifier les etapes et calculer les jours ouvres disponibles. <strong>Ressources humaines :</strong> anciennete, conges, preavis et delais legaux. <strong>Finance :</strong> interets, duree d&apos;un pret, echeance de facture a 30 ou 60 jours. <strong>Vie personnelle :</strong> compte a rebours avant un evenement, age exact, duree d&apos;un voyage. <strong>Juridique :</strong> delais de prescription, recours, retractation, duree d&apos;un bail.
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">Decomposition en annees, mois et jours</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Notre calculateur decompose la duree en <strong>annees, mois et jours</strong> pour une lecture plus intuitive : &laquo;&nbsp;2 ans, 3 mois et 15 jours&nbsp;&raquo; est plus parlant que &laquo;&nbsp;837 jours&nbsp;&raquo;. Le nombre de <strong>semaines completes</strong> et jours restants est egalement affiche, particulierement utile pour la planification en sprints ou le suivi de grossesse.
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

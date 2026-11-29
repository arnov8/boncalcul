import type { Metadata } from "next";
import CalculAge from "./CalculAge";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieAge from "@/components/infographics/InfographieAge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Calculer son âge exact — Calculateur en ligne gratuit",
  description:
    "Calculez votre âge exact en années, mois et jours. Découvrez votre jour de naissance, signe astrologique et nombre de jours avant votre prochain anniversaire.",
  keywords: [
    "calculer son âge",
    "calcul âge exact",
    "calculateur âge",
    "âge en jours",
    "âge en semaines",
    "prochain anniversaire",
    "jour de naissance",
    "signe astrologique",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/calcul-age",
  },
  openGraph: {
    title: "Calculer son âge exact — Calculateur en ligne gratuit | BonCalcul.fr",
    description:
      "Calculez votre âge exact en années, mois et jours. Jour de naissance, signe astrologique, prochain anniversaire. Gratuit, sans inscription.",
    url: "https://www.boncalcul.fr/outils/calcul-age",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=calcul-age`,
        width: 1200,
        height: 630,
        alt: "Calcul Âge — BonCalcul.fr",
      },
    ],
  },
};

const faqQuestions = [
  {
    question: "Comment calculer son âge exact ?",
    answer:
      "Pour calculer votre âge exact, il faut soustraire votre date de naissance de la date actuelle en tenant compte des années, mois et jours. Notre calculateur effectue ce calcul automatiquement : entrez simplement votre date de naissance pour obtenir votre âge précis en années, mois et jours, ainsi qu'en nombre total de jours, semaines et heures.",
  },
  {
    question: "Comment connaître son jour de naissance ?",
    answer:
      "Il suffit d'entrer votre date de naissance dans notre calculateur. L'outil détermine automatiquement le jour de la semaine correspondant (lundi, mardi, mercredi, etc.) grâce à un algorithme calendaire. Par exemple, le 14 juillet 1789 était un mardi.",
  },
  {
    question: "Quand est mon prochain anniversaire et dans combien de jours ?",
    answer:
      "Notre outil calcule automatiquement la date de votre prochain anniversaire et le nombre de jours restants. Si votre anniversaire est déjà passé cette année, il affiche la date pour l'année prochaine. C'est pratique pour planifier une fete ou simplement savoir combien de temps il reste à attendre.",
  },
  {
    question: "A quel âge est-on majeur en France ?",
    answer:
      "En France, la majorité civile est fixée à 18 ans. À cet âge, une personne acquiert la pleine capacité juridique : droit de vote, droit de signer des contrats, etc. Pour certains actes, des âges différents s'appliquent : 16 ans pour l'émancipation, 15 ans pour le consentement sexuel, 17 ans pour le permis B (depuis 2024), et 64 ans pour l'âge légal de départ à la retraite des personnes nées à partir de 1969.",
  },
  {
    question: "Comment détermine-t-on le signe astrologique à partir de la date de naissance ?",
    answer:
      "Le signe astrologique est détermine par la position du Soleil dans le zodiaque au moment de la naissance. Chaque signe correspond à une période d'environ un mois : Belier (21 mars - 19 avril), Taureau (20 avril - 20 mai), Gémeaux (21 mai - 20 juin), Cancer (21 juin - 22 juillet), Lion (23 juillet - 22 août), Vierge (23 août - 22 septembre), Balance (23 septembre - 22 octobre), Scorpion (23 octobre - 21 novembre), Sagittaire (22 novembre - 21 décembre), Capricorne (22 décembre - 19 janvier), Verseau (20 janvier - 18 février), Poissons (19 février - 20 mars).",
  },
];

export default function PageCalculAge() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calculer son âge exact — Calculateur en ligne gratuit",
          description:
            "Calculez votre âge exact en années, mois et jours. Découvrez votre jour de naissance, signe astrologique et prochain anniversaire.",
          url: "https://www.boncalcul.fr/outils/calcul-age",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-age"
        title={<>Calculer son âge exact{" "}
            <span className="text-blue-600">gratuitement</span></>}
        lead={<>Découvrez votre âge précis en années, mois et jours, votre jour de
            naissance, votre signe astrologique et votre prochain anniversaire.</>}
      />

      {/* Calculator */}
      <section className="max-w-3xl mx-auto px-4 -mt-4 relative z-10">
        <CalculAge />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="calcul-age" />

        <InfographieAge />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le calcul de l&apos;âge</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur le calcul de l&apos;âge
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Comment calculer son âge exact ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Calculer son <strong>âge exact</strong> en années, mois et jours demande de tenir compte des irrégularités du calendrier : mois de 28 à 31 jours, <strong>années bissextiles</strong>, etc. Le principe : on soustrait la date de naissance de la date de référence pour obtenir les années complètes, les mois restants puis les jours restants. Notre calculateur gère automatiquement toutes ces subtilités pour un résultat fiable à la journée près.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Âges légaux en France</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Plusieurs <strong>âges légaux</strong> jalonnent la vie d&apos;un citoyen : <strong>3 ans</strong> (instruction obligatoire), <strong>13 ans</strong> (responsabilité pénale), <strong>15 ans</strong> (consentement sexuel, loi 2021 ; conduite accompagnée), <strong>16 ans</strong> (émancipation), <strong>17 ans</strong> (permis B), <strong>18 ans</strong> (majorité civile, droit de vote), <strong>25 ans</strong> (RSA, sauf exceptions), <strong>64 ans</strong> (âge légal de départ à la retraite pour les personnes nées à partir de 1969) et <strong>67 ans</strong> (retraite à taux plein automatique).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">L&apos;âge dans différentes cultures</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Système occidental</strong> : un bébé nait à 0 an et gagne un an à chaque anniversaire. <strong>Système coréen traditionnel</strong> : 1 an à la naissance, +1 an au Nouvel An (un bébé ne le 31 décembre à 2 ans le lendemain !). Depuis 2023, la Corée utilise le système occidental pour l&apos;administratif. <strong>Système chinois</strong> : similaire au coréen, l&apos;âge augmente au Nouvel An lunaire. <strong>Calendrier islamique (Hijri)</strong> : base sur 354 jours par an, soit environ 3 % de plus qu&apos;en grégorien.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Âge en jours, semaines et heures</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Connaître son âge en <strong>nombre total de jours</strong> ou en <strong>heures</strong> a des usages pratiques et ludiques : <strong>célébrations originales</strong> (10 000e jour de vie, 1 000e semaine), <strong>calculs médicaux</strong> (suivi pédiatrique des nourrissons et prématurés en semaines), <strong>calculs juridiques</strong> (determination précise de la majorité, calcul de délais), et <strong>astrologie/numerologie</strong> qui utilisent la date de naissance exacte.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Jour de naissance et calendrier</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Notre calculateur détermine automatiquement le <strong>jour de la semaine</strong> correspondant à votre date de naissance. Dans certaines cultures, le jour de naissance est associé à des traits de personnalité (comptine anglaise <em>Monday&apos;s child</em>). Le calcul repose sur des algorithmes calendaires (Zeller, Tomohiko Sakamoto) tenant compte des <strong>années bissextiles</strong> et de la structure irrégulière des mois.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le signe astrologique</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Chaque date de naissance correspond à un <strong>signe du zodiaque</strong>, le zodiaque étant divisé en 12 signes de 30 degrés correspondant approximativement a un mois du calendrier. Notre outil détermine automatiquement votre signe selon les dates traditionnelles de l&apos;<strong>astrologie occidentale</strong>. Les dates exactes de changement de signe peuvent varier d&apos;un jour selon les années, l&apos;année tropique ne correspondant pas exactement à 365 jours.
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

import type { Metadata } from "next";
import Link from "next/link";
import CalculIndemniteCongesPayes from "./CalculIndemniteCongesPayes";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const SLUG = "calcul-indemnite-conges-payes";
const URL = `https://www.boncalcul.fr/outils/${SLUG}`;

export const metadata: Metadata = {
  title: "Calcul indemnité de congés payés 2026 — Dixième ou maintien de salaire",
  description:
    "Calculez vos jours de congés payés acquis (arrêt maladie compris) et votre indemnité : règle du dixième ou maintien de salaire, indemnité compensatrice de fin de contrat, report de 15 mois. Gratuit.",
  keywords: [
    "calcul indemnité congés payés",
    "calcul congés payés",
    "règle du dixième congés payés",
    "maintien de salaire congés payés",
    "indemnité compensatrice de congés payés",
    "congés payés arrêt maladie",
    "jours de congés acquis",
    "2,5 jours par mois",
  ],
  openGraph: {
    title: "Calcul de l'indemnité de congés payés | BonCalcul.fr",
    description:
      "Jours acquis, règle du dixième, maintien de salaire et indemnité compensatrice, selon le Code du travail.",
    url: URL,
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=${SLUG}`,
        width: 1200,
        height: 630,
        alt: "Calcul de l'indemnité de congés payés — BonCalcul.fr",
      },
    ],
  },
  alternates: { canonical: URL },
};

const faqQuestions = [
  {
    question: "Combien de jours de congés payés acquiert-on par mois ?",
    answer:
      "2,5 jours ouvrables par mois de travail effectif chez le même employeur, soit 30 jours ouvrables (5 semaines) pour une année complète, à temps plein comme à temps partiel. Un résultat non entier est arrondi au jour supérieur : 5 mois de travail donnent 12,5 jours, portés à 13. Une période de 4 semaines ou de 24 jours de travail compte pour un mois, et 48 semaines de travail effectif suffisent pour obtenir les 30 jours.",
  },
  {
    question: "Acquiert-on des congés payés pendant un arrêt maladie ?",
    answer:
      "Oui, depuis le 24 avril 2024. Un arrêt pour maladie ou accident non professionnel ouvre 2 jours ouvrables par mois, dans la limite de 24 jours par période de référence. Un arrêt pour accident du travail ou maladie professionnelle compte comme du travail effectif : 2,5 jours par mois, quelle que soit sa durée. Exemple officiel : 2 mois de maladie et 10 mois de travail donnent 4 + 25 = 29 jours.",
  },
  {
    question: "Comment est calculée l'indemnité de congés payés ?",
    answer:
      "L'employeur compare deux montants et verse le plus élevé : le dixième de la rémunération brute perçue pendant la période de référence (au prorata des jours pris), et le salaire que vous auriez touché en travaillant (maintien de salaire). Exemple de service-public.fr : 24 000 € brut sur l'année, 2 semaines de congé ; le dixième donne 2 400 × 12/30 = 960 €, le maintien 952,38 € : vous percevez 960 €.",
  },
  {
    question: "Quels éléments de salaire entrent dans le calcul ?",
    answer:
      "Le salaire de base, les majorations (heures supplémentaires, travail de nuit), les commissions, les primes d'ancienneté, d'assiduité mensuelle ou d'astreinte, les avantages en nature et l'indemnité de congés payés de l'année précédente. Les périodes de maternité, de paternité ou d'arrêt de travail sont comptées comme si elles avaient été payées, à 80 % pour une maladie non professionnelle. En revanche, la prime de fin d'année, l'intéressement, la participation, la prime de bilan et les remboursements de frais sont exclus.",
  },
  {
    question: "Jours ouvrables ou jours ouvrés : quelle différence ?",
    answer:
      "Les jours ouvrables sont tous les jours de la semaine sauf le jour de repos hebdomadaire (en général le dimanche) et les jours fériés chômés dans l'entreprise, soit 6 par semaine : c'est l'unité du Code du travail, 30 jours par an. Les jours ouvrés sont les jours effectivement travaillés, 5 par semaine, soit 25 jours par an. L'employeur peut décompter en jours ouvrés à condition que le résultat soit au moins aussi favorable. Une semaine de vacances consomme 6 jours ouvrables ou 5 jours ouvrés.",
  },
  {
    question: "Que deviennent les congés non pris à la fin du contrat ?",
    answer:
      "Ils sont payés sous forme d'indemnité compensatrice, calculée avec les mêmes règles (dixième ou maintien), que la rupture vienne du salarié ou de l'employeur. En CDD, elle vaut au moins 10 % de la rémunération totale brute perçue, sauf si le contrat se poursuit en CDI. En cas de décès du salarié, elle est versée à ses ayants droit.",
  },
  {
    question: "Peut-on reporter ses congés payés ?",
    answer:
      "En principe, seulement avec l'accord de l'employeur ou si un accord ou un usage le prévoit. Exception : les congés qui n'ont pas pu être pris à cause d'une maladie ou d'un accident sont reportés pendant 15 mois, à compter du jour où l'employeur informe le salarié, après sa reprise, de ses droits. Exemple officiel : informé le 13 mai 2026, le salarié a jusqu'au 13 août 2027. Un accord collectif peut prévoir une durée plus longue.",
  },
  {
    question: "Combien de jours peut-on poser d'affilée ?",
    answer:
      "Le congé principal ne peut pas dépasser 24 jours ouvrables consécutifs (4 semaines), sauf contraintes géographiques particulières ou présence au foyer d'une personne handicapée ou âgée en perte d'autonomie. Au moins 12 jours ouvrables continus doivent être pris entre le 1er mai et le 31 octobre. Si une partie du congé principal est prise en dehors de cette période, des jours de fractionnement peuvent s'ajouter : 1 jour pour 3 à 5 jours pris, 2 jours à partir de 6.",
  },
];

const lien = "font-medium text-blue-600 hover:underline";

export default function PageCalculIndemniteCongesPayes() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul de l'indemnité de congés payés",
          description:
            "Jours de congés acquis, règle du dixième, maintien de salaire et indemnité compensatrice de fin de contrat.",
          url: URL,
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug={SLUG}
        title={<>Calcul de l&apos;indemnité de congés payés</>}
        lead={
          <>
            Comptez vos jours acquis, arrêts maladie compris, puis comparez la règle du dixième et le maintien de salaire :
            c&apos;est le plus favorable qui vous est dû, pendant le contrat comme à son terme.
          </>
        }
      />

      <section className="max-w-3xl mx-auto px-4 py-10">
        <CalculIndemniteCongesPayes />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug={SLUG} />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur les congés payés</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">Congés payés : acquisition et paiement</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Ce qui compte comme du travail</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Les congés s&apos;acquièrent du 1er juin au 31 mai (du 1er avril au 31 mars dans les secteurs affiliés à une
              caisse de congés payés, comme le BTP). Sont assimilés à du travail effectif : les congés payés eux-mêmes, les
              RTT, les congés de maternité, de paternité et d&apos;adoption, les congés pour événements familiaux, les
              arrêts pour accident du travail ou maladie professionnelle, certains congés de formation. Une grève, un congé
              sans solde, un congé parental à temps plein ou une mise à pied ne comptent pas, sauf convention plus
              favorable ; la réduction des droits ne peut toutefois pas dépasser la durée de l&apos;absence.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le dixième ou le maintien : lequel gagne ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le dixième l&apos;emporte quand la période de référence contient des éléments variables : heures
              supplémentaires, commissions, primes mensuelles. Le maintien de salaire est plus favorable après une
              augmentation récente, puisqu&apos;il repose sur le salaire du moment. Pour un salaire fixe sur une année
              pleine, les deux sont proches : avec 2 000 € par mois et 2 semaines de congé, 960 € au dixième contre
              923,08 € en maintien calculé sur la moyenne de 26 jours ouvrables (952,38 € avec l&apos;horaire réel d&apos;un
              mois de 21 jours ouvrés).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Exemple : une année avec deux mois d&apos;arrêt</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Un salarié à 2 000 € brut travaille 10 mois et reste 2 mois en arrêt maladie non professionnelle. Il acquiert
              25 + 4 = 29 jours ouvrables. Pour le dixième, les mois d&apos;arrêt sont retenus à 80 % : 20 000 + 3 200 =
              23 200 €, soit 2 320 € pour ses 29 jours. S&apos;il les prend tous, le maintien donne 2 000 × 29 ÷ 26 =
              2 230,77 € : c&apos;est donc le dixième, 2 320 €, qui s&apos;applique.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Fin de contrat : l&apos;indemnité compensatrice</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Un CDD de 6 mois à 1 900 € brut ouvre 15 jours ouvrables. S&apos;ils n&apos;ont pas été pris, le salarié
              reçoit le dixième de 11 400 €, soit 1 140 €, plus favorable que le maintien (1 096,15 €). Cette indemnité
              est distincte de l&apos;éventuelle{" "}
              <Link href="/outils/calcul-indemnites-licenciement" className={lien}>
                indemnité de licenciement
              </Link>{" "}
              ou{" "}
              <Link href="/outils/simulateur-rupture-conventionnelle" className={lien}>
                de rupture conventionnelle
              </Link>
              .
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">Arrêt maladie et congés : les bons réflexes</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Dans le mois qui suit votre reprise, l&apos;employeur doit vous indiquer, par tout moyen donnant date
              certaine (la fiche de paie par exemple), le nombre de jours de congés dont vous disposez et la date limite
              pour les prendre : c&apos;est le point de départ du report de 15 mois. Si l&apos;arrêt a couvert toute la
              période de référence, le délai part de la fin de cette période. Pour estimer ce que vous touchez pendant
              l&apos;arrêt, voyez le{" "}
              <Link href="/outils/calcul-indemnites-journalieres-arret-maladie" className={lien}>
                calcul des indemnités journalières
              </Link>
              ; pour convertir un salaire brut en net, le{" "}
              <Link href="/outils/calcul-salaire-brut-net" className={lien}>
                convertisseur brut-net
              </Link>
              . Avant de quitter un emploi, les guides{" "}
              <a href="https://www.bonnedemarche.fr/demarches/demission" className={lien} target="_blank" rel="noopener">
                démission
              </a>{" "}
              et{" "}
              <a href="https://www.bonnedemarche.fr/demarches/licenciement" className={lien} target="_blank" rel="noopener">
                licenciement
              </a>{" "}
              de BonneDémarche détaillent les étapes.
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

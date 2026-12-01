import type { Metadata } from "next";
import Link from "next/link";
import SimulateurSmic from "./SimulateurSmic";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import { JsonLd, webApplicationJsonLd, faqJsonLd } from "@/lib/jsonld";
import InfographieSmic from "@/components/infographics/InfographieSmic";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";
import { smicTextes } from "@/lib/smic";

export const metadata: Metadata = {
  title: "Simulateur SMIC 2026 — Calcul brut et net, temps partiel",
  description:
    "Calculez le SMIC 2026 brut et net selon vos heures de travail. Temps partiel ou temps plein, cadre ou non-cadre. SMIC horaire, mensuel et annuel. Gratuit et sans inscription.",
  keywords: [
    "SMIC 2026",
    "SMIC brut",
    "SMIC net",
    "SMIC horaire",
    "SMIC mensuel",
    "SMIC annuel",
    "SMIC temps partiel",
    "salaire minimum",
    "simulateur SMIC",
    "SMIC cadre non-cadre",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/simulateur-smic",
  },
  openGraph: {
    title: "Simulateur SMIC 2026 — Calcul brut et net | BonCalcul.fr",
    description:
      "Calculez le SMIC 2026 brut et net selon vos heures. Temps partiel, cadre ou non-cadre, horaire, mensuel et annuel.",
    url: "https://www.boncalcul.fr/outils/simulateur-smic",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=simulateur-smic`,
        width: 1200,
        height: 630,
        alt: "Simulateur Smic — BonCalcul.fr",
      },
    ],
  },
};

// Montants tirés de lib/smic.ts : toujours ceux en vigueur à la date de rendu (page régénérée chaque jour)
export const revalidate = 86400;

function faqSmic(t: ReturnType<typeof smicTextes>) {
  const partiel = (t.s.horaire * (24 / 35) * 151.67).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return [
    {
      question: "Quel est le montant du SMIC en 2026 ?",
      answer: `${t.phrase}. Le SMIC net indicatif publié par service-public.fr est de ${t.mensuelNet} par mois, avant mutuelle et prélèvement à la source. ${t.avant}${t.apres ? " " + t.apres : ""}`.trim(),
    },
    {
      question: "Comment est calculé le SMIC mensuel à partir du SMIC horaire ?",
      answer: `Le SMIC mensuel se calcule en multipliant le SMIC horaire brut par le nombre d'heures mensuelles. Pour un temps plein à 35 h par semaine, on utilise 151,67 heures (35 h × 52 semaines / 12 mois). Ainsi : ${t.horaire} × 151,67 = ${t.mensuel} brut par mois.`,
    },
    {
      question: "Quand le SMIC est-il revalorisé ?",
      answer:
        "Le SMIC est revalorisé chaque année au 1er janvier, sur la base de l'inflation et de l'évolution des salaires ouvriers. Une revalorisation anticipée en cours d'année a lieu si l'indice des prix à la consommation augmente d'au moins 2 % par rapport à l'indice de la dernière revalorisation : c'est ce qui s'est produit au 1er juin 2026 (12,31 €) puis au 1er décembre 2026 (12,51 €, décret n° 2026-1082 du 25 novembre 2026). Le gouvernement peut également décider d'un coup de pouce supplémentaire.",
    },
    {
      question: "Comment calculer le SMIC pour un temps partiel ?",
      answer: `Le SMIC à temps partiel est proportionnel au nombre d'heures travaillées. Par exemple, pour 24 h par semaine : (24 / 35) × 151,67 = 104,00 heures par mois. Le SMIC mensuel brut est alors de ${t.horaire} × 104,00 = ${partiel} €. Ajustez le curseur d'heures du simulateur pour obtenir le calcul exact.`,
    },
    {
      question: "Quelle est la différence entre SMIC brut et SMIC net ?",
      answer:
        "Le SMIC brut est le montant avant déduction des cotisations sociales salariales (CSG-CRDS, retraite, complémentaire santé, etc.). Le SMIC net est ce que vous recevez sur votre compte bancaire, avant prélèvement à la source de l'impôt sur le revenu. Au niveau du SMIC, les cotisations salariales obligatoires représentent environ 20,8 % du brut ; avec la part salariale de la mutuelle, on retient environ 22 %, que le salarié soit cadre ou non.",
    },
  ];
}

export default function PageSimulateurSmic() {
  const t = smicTextes();
  const faqQuestions = faqSmic(t);
  const appJsonLd = webApplicationJsonLd({
    name: "Simulateur SMIC 2026",
    description:
      "Outil gratuit pour calculer le SMIC 2026 brut et net. Temps partiel ou temps plein, cadre ou non-cadre.",
    url: "https://www.boncalcul.fr/outils/simulateur-smic",
  });

  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="simulateur-smic"
        title={<>Simulateur <span className="text-blue-600">SMIC 2026</span></>}
        lead={<>Calculez instantanément le SMIC brut et net selon votre nombre
            d&apos;heures de travail. Temps plein ou temps partiel, cadre ou
            non-cadre, avec le détail horaire, mensuel et annuel.</>}
      />

      {/* Tool */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <SimulateurSmic horaire={t.s.horaire} depuis={t.depuis} apres={t.apres} />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="simulateur-smic" />

        <InfographieSmic horaire={t.s.horaire} mensuel={t.s.mensuel} mensuelNet={t.s.mensuelNet ?? t.s.mensuel * 0.7916} depuis={t.depuis} />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le SMIC 2026</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* SEO Content */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Tout savoir sur le SMIC en 2026
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le SMIC en 2026 : montants et revalorisation</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>SMIC (Salaire Minimum Interprofessionnel de Croissance)</strong> est le salaire horaire minimum légal en France. {t.phrase}. {t.avant}{t.apres ? ` ${t.apres}` : ""} Il est revalorisé automatiquement chaque 1er janvier, et en cours d&apos;année dès que l&apos;inflation atteint 2&nbsp;%. Environ 2 millions de salariés sont directement concernés par le SMIC en France.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">SMIC brut vs SMIC net : les cotisations</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La différence entre le <strong>SMIC brut</strong> et le <strong>SMIC net</strong> correspond aux cotisations sociales salariales obligatoires. Elles représentent environ <strong>22&nbsp;%</strong> du brut, mutuelle comprise, pour un non-cadre comme pour un cadre au niveau du SMIC. Ces cotisations financent la Sécurité sociale (CSG-CRDS 9,7&nbsp;% sur 98,25&nbsp;% du brut), la retraite de base et complémentaire (11,31&nbsp;%), et la complémentaire santé. Depuis octobre 2018, la cotisation chômage salariale a été supprimée.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">SMIC et temps partiel</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le SMIC a <strong>temps partiel</strong> se calcule proportionnellement au nombre d&apos;heures travaillées par semaine. La base de calcul est de <strong>151,67 heures mensuelles pour 35h/semaine</strong> (35 x 52 / 12). Pour un mi-temps à 17,5h, le SMIC mensuel brut est divisé par deux, soit environ 933,51&nbsp;&euro;. Les salariés à temps partiel bénéficient des mêmes droits proportionnels en matière de congés payés, ancienneté et protection sociale.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Droits et protections au SMIC</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Aucun employeur ne peut rémunérer un salarié en dessous du SMIC, sous peine de sanctions pénales. Le SMIC garantit un <strong>pouvoir d&apos;achat minimum</strong> et sert de référence pour de nombreux calculs : indemnités de licenciement, seuils d&apos;exonération de charges, prime d&apos;activité, etc. Un salaire proche du SMIC ouvre souvent droit à la prime d&apos;activité : estimez-la avec notre{" "}
              <Link href="/outils/estimateur-prime-activite" className="text-blue-600 hover:underline">estimateur de prime d&apos;activité</Link>. En cas de non-respect, le salarié peut saisir le conseil de prud&apos;hommes pour obtenir un rappel de salaire avec effet rétroactif.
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

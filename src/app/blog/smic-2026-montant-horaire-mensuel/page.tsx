import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, articleJsonLd } from "@/lib/jsonld";
import { smicTextes } from "@/lib/smic";

export const metadata: Metadata = {
  title: "SMIC 2026 : montant horaire, mensuel et annuel (brut et net)",
  description:
    "Le SMIC 2026 en détail : montant horaire brut et net, mensuel et annuel. Tableau récapitulatif, historique et simulateur de salaire à temps partiel.",
  keywords: [
    "SMIC 2026",
    "SMIC horaire 2026",
    "SMIC mensuel 2026",
    "SMIC net 2026",
    "montant SMIC",
    "salaire minimum",
  ],
  alternates: {
    canonical: "https://www.boncalcul.fr/blog/smic-2026-montant-horaire-mensuel",
  },
  openGraph: {
    title: "SMIC 2026 : montant horaire, mensuel et annuel",
    description: "Tous les montants du SMIC 2026 en brut et net, avec tableau récapitulatif.",
    url: "https://www.boncalcul.fr/blog/smic-2026-montant-horaire-mensuel",
    type: "article",
    locale: "fr_FR",
  },
};

// Montants du SMIC tirés de lib/smic.ts (en vigueur à la date de rendu)
export const revalidate = 86400;

export default function SmicArticle() {
  const t = smicTextes();
  const h = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: "SMIC 2026 : montant horaire, mensuel et annuel (brut et net)",
          description: "Le SMIC 2026 en détail avec tous les montants brut et net.",
          url: "https://www.boncalcul.fr/blog/smic-2026-montant-horaire-mensuel",
          datePublished: "2026-04-06",
          dateModified: "2026-11-29",
        })}
      />

      <article className="under-nav relative isolate wrap-sm pb-16 [--under-pad:32px] sm:[--under-pad:48px]">
        <div className="aura aura-soft aura-fade aura-bleed" aria-hidden="true">
          <i />
        </div>
        <header className="mb-10">
          <div className="crumbs mb-6">
            <Link href="/blog" className="hover:text-blue-600 transition">Blog</Link>
            <span>/</span>
            <span>Emploi</span>
          </div>
          <h1 className="display t-lg mb-5">
            SMIC 2026 : montant horaire, mensuel et annuel
          </h1>
          <p className="lead">
            Le SMIC (Salaire Minimum Interprofessionnel de Croissance) est revalorisé chaque année au 1er janvier,
            et en cours d&apos;année quand l&apos;inflation atteint 2 % : en 2026, il a été relevé au 1er juin puis au
            1er décembre. Voici les montants en vigueur en 2026, en brut et en net.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-mute">
            <time dateTime="2026-04-06">6 avril 2026</time>
            <span>4 min de lecture</span>
          </div>
        </header>

        <div className="prose">
          <h2>Tableau récapitulatif du SMIC 2026</h2>

          <div className="not-prose overflow-x-auto my-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">Période</th>
                  <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">Brut</th>
                  <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">Net (≈)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-gray-200 px-4 py-2 font-medium">Horaire</td><td className="border border-gray-200 px-4 py-2 text-center">{t.horaire}</td><td className="border border-gray-200 px-4 py-2 text-center">{t.horaireNet}</td></tr>
                <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2 font-medium">Mensuel (35h)</td><td className="border border-gray-200 px-4 py-2 text-center">{t.mensuel}</td><td className="border border-gray-200 px-4 py-2 text-center">{t.mensuelNet}</td></tr>
                <tr><td className="border border-gray-200 px-4 py-2 font-medium">Annuel</td><td className="border border-gray-200 px-4 py-2 text-center">{t.annuel}</td><td className="border border-gray-200 px-4 py-2 text-center">{t.annuelNet}</td></tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm text-gray-500 italic">
            Montants en vigueur {t.depuis}. {t.avant}{t.apres ? ` ${t.apres}` : ""} Revalorisation du 1er décembre 2026 : décret n° 2026-1082 du 25 novembre 2026. Base : 151,67 heures/mois (35h × 52 semaines / 12 mois). Net indicatif
            publié par service-public.fr, avant mutuelle et prélèvement à la source.
            Source :{" "}
            <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2300" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              Service-public.fr
            </a>
          </p>

          <h2>Comment est calculé le SMIC mensuel ?</h2>
          <p>
            Le SMIC mensuel brut se calcule ainsi :
          </p>
          <p className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center font-mono not-prose">
            SMIC mensuel = SMIC horaire × 151,67 heures
          </p>
          <p>
            Les 151,67 heures correspondent à <strong>35 heures × 52 semaines / 12 mois</strong>.
            Pour un temps partiel, il suffit de multiplier le SMIC horaire par le nombre d&apos;heures mensuelles contractuelles.
          </p>

          <h2>SMIC à temps partiel : exemples</h2>
          <ul>
            <li><strong>24h/semaine</strong> : {h(t.s.horaire)} × (24 × 52 / 12) = {h(t.s.horaire)} × 104 = <strong>{h(t.s.horaire * 24 * 52 / 12)} € brut</strong></li>
            <li><strong>28h/semaine</strong> : {h(t.s.horaire)} × (28 × 52 / 12) = {h(t.s.horaire)} × 121,33 = <strong>{h(t.s.horaire * 28 * 52 / 12)} € brut</strong></li>
            <li><strong>20h/semaine</strong> : {h(t.s.horaire)} × (20 × 52 / 12) = {h(t.s.horaire)} × 86,67 = <strong>{h(t.s.horaire * 20 * 52 / 12)} € brut</strong></li>
          </ul>

          <h2>Cas particuliers</h2>
          <ul>
            <li>
              <strong>Apprentis</strong> : rémunération en pourcentage du SMIC selon l&apos;âge et l&apos;année d&apos;apprentissage (de 27 % à 100 %).
            </li>
            <li>
              <strong>Mineurs</strong> : abattement de 20 % (avant 17 ans) ou 10 % (17-18 ans) sur le SMIC.
            </li>
            <li>
              <strong>Outre-mer</strong> : le SMIC est identique à celui de la métropole, sauf à Mayotte ({t.mayotte} de l&apos;heure {t.depuis}).
            </li>
          </ul>

          <h2>Erreurs fréquentes</h2>
          <ul>
            <li><strong>Confondre brut et net</strong> : le SMIC affiché dans les médias est toujours en brut. Le net est environ 21 % inférieur (avant mutuelle).</li>
            <li><strong>Oublier que le SMIC est un minimum</strong> : votre convention collective peut prévoir un salaire minimum conventionnel supérieur au SMIC.</li>
          </ul>

          <h2>Calculez votre salaire au SMIC</h2>
          <p>
            Utilisez notre simulateur pour calculer le SMIC en brut et en net selon votre temps de travail :
          </p>
        </div>

        <div className="my-8 flex flex-col sm:flex-row gap-4">
          <Link
            href="/outils/simulateur-smic"
            className="flex-1 block bg-brand text-white rounded-2xl p-6 hover:shadow-lg transition group text-center"
          >
            <p className="text-lg font-bold group-hover:underline">Simulateur SMIC 2026</p>
            <p className="text-blue-100 text-sm mt-1">Brut, net, temps partiel</p>
          </Link>
          <Link
            href="/outils/calcul-salaire-brut-net"
            className="flex-1 block bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-blue-300 transition group text-center"
          >
            <p className="text-lg font-bold text-gray-800 group-hover:text-blue-600">Convertisseur brut/net</p>
            <p className="text-gray-500 text-sm mt-1">Cadre et non-cadre</p>
          </Link>
        </div>
      </article>
    </>
  );
}

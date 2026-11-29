import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, faqJsonLd } from '@/lib/jsonld';
import {
  NOTAIRE_MONTANTS,
  NOTAIRE_TYPES,
  parseNotaireParams,
  buildNotaireSlug,
  breadcrumbJsonLd,
} from '@/lib/seo-boncalcul';
import { calculerNotaire, fmtEur, fmtNum } from '@/lib/calculateurs-server';
import Faq from "@/components/ui/Faq";
import ToolHero from "@/components/ui/ToolHero";

export const revalidate = 86400;

export function generateStaticParams() {
  const params: { params: string }[] = [];
  for (const montant of NOTAIRE_MONTANTS) {
    for (const { type } of NOTAIRE_TYPES) {
      params.push({ params: buildNotaireSlug(montant, type) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ params: string }>;
}): Promise<Metadata> {
  const { params: slug } = await params;
  const parsed = parseNotaireParams(slug);
  if (!parsed) return {};

  const { montant, type } = parsed;
  const result = calculerNotaire(montant, type);

  return {
    title: `Frais de notaire ${fmtNum(montant)} € (bien ${type}) — ${fmtEur(result.totalFrais)} estimés`,
    description: `Calculez les frais de notaire pour un bien ${type} à ${fmtNum(montant)} €. Estimation : ${fmtEur(result.totalFrais)} (${result.pourcentage.toFixed(2).replace('.', ',')} % du prix). Droits de mutation, émoluments et débours détaillés.`,
    alternates: {
      canonical: `https://www.boncalcul.fr/outils/calcul-frais-de-notaire/${slug}`,
    },
    openGraph: {
      title: `Frais de notaire pour ${fmtNum(montant)} € (${type}) = ${fmtEur(result.totalFrais)}`,
      description: `Soit ${result.pourcentage.toFixed(2).replace('.', ',')} % du prix d'achat. Calcul détaillé gratuit.`,
      url: `https://www.boncalcul.fr/outils/calcul-frais-de-notaire/${slug}`,
    },
  };
}

export default async function NotaireParamsPage({
  params,
}: {
  params: Promise<{ params: string }>;
}) {
  const { params: slug } = await params;
  const parsed = parseNotaireParams(slug);
  if (!parsed) notFound();

  const { montant, type } = parsed;
  const result = calculerNotaire(montant, type);
  const autreType = type === 'ancien' ? 'neuf' : 'ancien';
  const autreResult = calculerNotaire(montant, autreType);
  const autresMontants = NOTAIRE_MONTANTS.filter((m) => m !== montant).slice(0, 6);

  const faqQuestions = [
    {
      question: `Combien coûtent les frais de notaire pour un bien ${type} à ${fmtNum(montant)} € ?`,
      answer: `Pour un bien ${type} d'une valeur de ${fmtNum(montant)} €, les frais de notaire s'élèvent à environ ${fmtEur(result.totalFrais)}, soit ${result.pourcentage.toFixed(2).replace('.', ',')} % du prix d'achat. Cela comprend les droits de mutation (${fmtEur(result.droits)}), les émoluments du notaire TVA comprise (${fmtEur(result.emoluments)}), la contribution de sécurité immobilière (${fmtEur(result.csi)}) et les frais divers (${fmtEur(result.fraisDivers)}).`,
    },
    {
      question: `Quelle est la différence entre les frais de notaire pour un bien ancien et un bien neuf ?`,
      answer: `Pour un bien ancien (plus de 5 ans), les frais de notaire représentent 7 à 8 % du prix, car ils incluent les droits de mutation à titre onéreux (6,32 % du prix avec une taxe départementale de 5 %, la taxe communale et les frais d'assiette de l'État ; 5,81 % là où le taux départemental est de 4,50 % et pour les primo-accédants). Pour un bien neuf (VEFA ou moins de 5 ans), les frais sont réduits à 2 à 3 %, car la taxe de publicité foncière ne représente que 0,715 % du prix.`,
    },
    {
      question: `Peut-on négocier les frais de notaire ?`,
      answer: `Les droits de mutation sont fixés par l'État et ne sont pas négociables. En revanche, le tarif réglementé (article A444-174 du code de commerce) permet au notaire d'accorder une remise de 20 % au maximum sur la part de ses émoluments calculée sur la tranche du prix supérieure à 100 000 €. Pour un achat de ${fmtNum(montant)} €, les émoluments du notaire s'élèvent à ${fmtEur(result.emoluments)} TVA comprise.`,
    },
    {
      question: `Quel est le prix total d'acquisition pour ${fmtNum(montant)} € avec les frais de notaire ?`,
      answer: `Pour un bien ${type} à ${fmtNum(montant)} €, le prix total d'acquisition (bien + frais de notaire) est de ${fmtEur(result.prixTotal)}. Pensez à prévoir cette somme en liquidités car elle s'ajoute au montant financé par votre prêt immobilier.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Accueil', url: 'https://www.boncalcul.fr' },
          { name: 'Calcul frais de notaire', url: 'https://www.boncalcul.fr/outils/calcul-frais-de-notaire' },
          {
            name: `${fmtNum(montant)} € (${type})`,
            url: `https://www.boncalcul.fr/outils/calcul-frais-de-notaire/${slug}`,
          },
        ])}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-frais-de-notaire"
        extraCrumbs={[{ name: <>{fmtNum(montant)} € (bien {type})</> }]}
        title={<>Frais de notaire pour {fmtNum(montant)} € —{' '}
            <span className="accent">{fmtEur(result.totalFrais)}</span></>}
        lead={<>Bien {type} · {result.pourcentage.toFixed(2).replace('.', ',')} % du prix · Prix total : {fmtEur(result.prixTotal)}</>}
      />

      {/* Résultat */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <div className="panel p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Détail des frais — {fmtNum(montant)} € (bien {type})
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 rounded-xl p-5 text-center border-2 border-blue-200">
              <p className="text-xs font-semibold text-blue-500 uppercase tracking-wide mb-1">Frais de notaire</p>
              <p className="text-2xl font-bold text-blue-700">{fmtEur(result.totalFrais)}</p>
              <p className="text-xs text-blue-400 mt-1">{result.pourcentage.toFixed(2).replace('.', ',')} % du prix</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-5 text-center">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Prix du bien</p>
              <p className="text-2xl font-bold text-gray-800">{fmtEur(montant)}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-5 text-center">
              <p className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-1">Prix total</p>
              <p className="text-2xl font-bold text-green-700">{fmtEur(result.prixTotal)}</p>
              <p className="text-xs text-green-500 mt-1">bien + frais</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 space-y-3 text-sm mb-6">
            <h3 className="font-semibold text-gray-700 text-base mb-3">Ventilation des frais</h3>
            <div className="flex justify-between">
              <span className="text-gray-600">Droits de mutation {type === 'neuf' ? '(taxe publicité foncière 0,715 %)' : '(dept. 5 % + commune 1,2 % + frais d’assiette)'}</span>
              <span className="font-semibold text-gray-800">{fmtEur(result.droits)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Émoluments du notaire (TVA 20 % comprise)</span>
              <span className="font-semibold text-gray-800">{fmtEur(result.emoluments)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Contribution de sécurité immobilière (0,10 %)</span>
              <span className="font-semibold text-gray-800">{fmtEur(result.csi)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Frais divers et débours (forfait)</span>
              <span className="font-semibold text-gray-800">{fmtEur(result.fraisDivers)}</span>
            </div>
            <hr className="border-gray-200" />
            <div className="flex justify-between font-bold text-base">
              <span className="text-gray-800">Total frais</span>
              <span className="text-blue-700">{fmtEur(result.totalFrais)}</span>
            </div>
          </div>

          <div className="mt-4 text-center">
            <Link
              href="/outils/calcul-frais-de-notaire"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Calculer pour un autre montant →
            </Link>
          </div>
        </div>

        {type === 'ancien' && (
          <div className="mb-8 bg-amber-50 border border-amber-100 rounded-xl p-5">
            <h2 className="text-base font-bold text-gray-800 mb-2">Ce taux varie selon le département</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Ce calcul applique une taxe départementale de 5 %, en vigueur dans 89 départements au 1er juin 2026 : la loi de finances pour 2025 permet de la relever jusqu&apos;à 5 % entre le 1er avril 2025 et le 31 mars 2028. Elle reste à 4,50 % dans 11 départements et à 3,80 % dans l&apos;Indre. Les primo-accédants qui achètent leur résidence principale ne subissent pas cette hausse (4,50 % au plus). Vérifiez le taux exact auprès du notaire : l&apos;écart peut représenter plusieurs centaines d&apos;euros pour un bien à {fmtNum(montant)} €.
            </p>
          </div>
        )}

        {/* Comparer ancien vs neuf */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            Frais pour {fmtNum(montant)} € en bien {autreType}
          </h2>
          <Link
            href={`/outils/calcul-frais-de-notaire/${buildNotaireSlug(montant, autreType)}`}
            className="flex items-center justify-between bg-white rounded-xl border border-gray-200 p-5 hover:border-blue-400 hover:shadow-sm transition-all group"
          >
            <div>
              <p className="font-semibold text-gray-800 group-hover:text-blue-600">
                Bien {autreType} — {autreResult.pourcentage.toFixed(2).replace('.', ',')} % de frais
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Frais estimés : {fmtEur(autreResult.totalFrais)} · Prix total : {fmtEur(autreResult.prixTotal)}
              </p>
            </div>
            <span className="text-blue-500 text-xl">→</span>
          </Link>
        </div>

        {/* Autres montants */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            Frais pour d&apos;autres prix (bien {type})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {autresMontants.map((m) => {
              const r = calculerNotaire(m, type);
              return (
                <Link
                  key={m}
                  href={`/outils/calcul-frais-de-notaire/${buildNotaireSlug(m, type)}`}
                  className="card card-link p-4 group"
                >
                  <p className="text-xs text-gray-500 mb-1">{fmtNum(m)} €</p>
                  <p className="font-bold text-gray-800 group-hover:text-blue-600">{fmtEur(r.totalFrais)}</p>
                  <p className="text-xs text-gray-400">{r.pourcentage.toFixed(2).replace('.', ',')} %</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes</>} />
    </>
  );
}

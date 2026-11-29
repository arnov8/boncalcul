import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, faqJsonLd } from '@/lib/jsonld';
import {
  TVA_MONTANTS,
  TVA_TAUX,
  TVA_USAGE,
  parseTVAParams,
  buildTVASlug,
  breadcrumbJsonLd,
} from '@/lib/seo-boncalcul';
import { calculerTVA, fmtEur, fmtEurDec, fmtNum } from '@/lib/calculateurs-server';
import Faq from "@/components/ui/Faq";
import ToolHero from "@/components/ui/ToolHero";

export const revalidate = 86400;

// Montants avec centimes quand il y en a (ex. TVA à 5,5 % ou 2,1 %), sans arrondi à l'euro.
const fmtMontant = (n: number) =>
  Math.round(n * 100) % 100 === 0 ? fmtEur(n) : fmtEurDec(n);

export function generateStaticParams() {
  const params: { params: string }[] = [];
  for (const montant of TVA_MONTANTS) {
    for (const { slug } of TVA_TAUX) {
      params.push({ params: `${montant}-euros-${slug}` });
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
  const parsed = parseTVAParams(slug);
  if (!parsed) return {};

  const { montant, taux } = parsed;
  const { ttc, tva } = calculerTVA(montant, taux);
  const tauxEntry = TVA_TAUX.find((t) => t.taux === taux)!;

  return {
    title: `${fmtNum(montant)} € HT en TTC — TVA ${tauxEntry.label} : ${fmtMontant(ttc)}`,
    description: `Convertissez ${fmtNum(montant)} € HT en TTC avec la TVA à ${tauxEntry.label}. Résultat : ${fmtMontant(ttc)} TTC, soit ${fmtMontant(tva)} de TVA. Calcul gratuit sur BonCalcul.fr.`,
    alternates: {
      canonical: `https://www.boncalcul.fr/outils/calcul-tva/${slug}`,
    },
    openGraph: {
      title: `TVA ${tauxEntry.label} sur ${fmtNum(montant)} € HT = ${fmtMontant(ttc)} TTC`,
      description: `Montant TVA : ${fmtMontant(tva)}. Calcul instantané et gratuit.`,
      url: `https://www.boncalcul.fr/outils/calcul-tva/${slug}`,
    },
  };
}

export default async function TVAParamsPage({
  params,
}: {
  params: Promise<{ params: string }>;
}) {
  const { params: slug } = await params;
  const parsed = parseTVAParams(slug);
  if (!parsed) notFound();

  const { montant, taux } = parsed;
  const result = calculerTVA(montant, taux);
  const tauxEntry = TVA_TAUX.find((t) => t.taux === taux)!;

  const faqQuestions = [
    {
      question: `Quel est le montant TTC pour ${fmtNum(montant)} € HT avec une TVA à ${tauxEntry.label} ?`,
      answer: `Pour ${fmtNum(montant)} € HT avec un taux de TVA à ${tauxEntry.label}, le montant TTC est de ${fmtMontant(result.ttc)}. Le montant de TVA à reverser est de ${fmtMontant(result.tva)}.`,
    },
    {
      question: `Comment calculer la TVA à ${tauxEntry.label} sur ${fmtNum(montant)} € ?`,
      answer: `Pour calculer la TVA à ${tauxEntry.label} sur ${fmtNum(montant)} €, multipliez par ${fmtNum(taux / 100)} : ${fmtNum(montant)} × ${fmtNum(taux / 100)} = ${fmtMontant(result.tva)} de TVA. Le TTC est donc ${fmtMontant(result.ttc)}.`,
    },
    {
      question: `Comment retrouver le HT à partir de ${fmtMontant(result.ttc)} TTC avec TVA ${tauxEntry.label} ?`,
      answer: `Pour passer de ${fmtMontant(result.ttc)} TTC au HT avec TVA à ${tauxEntry.label}, divisez par ${fmtNum(1 + taux / 100)} : ${fmtMontant(result.ttc)} ÷ ${fmtNum(1 + taux / 100)} = ${fmtMontant(result.ht)} HT.`,
    },
  ];

  const autresTaux = TVA_TAUX.filter((t) => t.taux !== taux);
  const autresMontants = TVA_MONTANTS.filter((m) => m !== montant).slice(0, 6);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Accueil', url: 'https://www.boncalcul.fr' },
          { name: 'Calcul TVA', url: 'https://www.boncalcul.fr/outils/calcul-tva' },
          {
            name: `TVA ${tauxEntry.label} sur ${fmtNum(montant)} €`,
            url: `https://www.boncalcul.fr/outils/calcul-tva/${slug}`,
          },
        ])}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="calcul-tva"
        extraCrumbs={[{ name: <>TVA {tauxEntry.label} sur {fmtNum(montant)} €</> }]}
        title={<>{fmtNum(montant)} € HT = <span className="accent">{fmtMontant(result.ttc)} TTC</span></>}
        lead={<>TVA à {tauxEntry.label} — Montant TVA : {fmtMontant(result.tva)}</>}
      />

      {/* Résultat principal */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <div className="panel p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Résultat du calcul TVA {tauxEntry.label}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 rounded-xl p-5 text-center">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Montant HT</p>
              <p className="text-2xl font-bold text-gray-800">{fmtMontant(result.ht)}</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-5 text-center">
              <p className="text-xs font-semibold text-orange-500 uppercase tracking-wide mb-1">TVA ({tauxEntry.label})</p>
              <p className="text-2xl font-bold text-orange-600">{fmtMontant(result.tva)}</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-5 text-center border-2 border-blue-200">
              <p className="text-xs font-semibold text-blue-500 uppercase tracking-wide mb-1">Montant TTC</p>
              <p className="text-2xl font-bold text-blue-700">{fmtMontant(result.ttc)}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 text-sm text-gray-700 space-y-2">
            <div className="flex justify-between">
              <span>Formule HT → TTC :</span>
              <span className="font-mono font-medium">{fmtNum(montant)} × {fmtNum(1 + taux / 100)} = {fmtMontant(result.ttc)}</span>
            </div>
            <div className="flex justify-between">
              <span>Formule TTC → HT :</span>
              <span className="font-mono font-medium">{fmtMontant(result.ttc)} ÷ {fmtNum(1 + taux / 100)} = {fmtMontant(result.ht)}</span>
            </div>
            <div className="flex justify-between">
              <span>Taux de TVA appliqué :</span>
              <span className="font-semibold">{tauxEntry.label}</span>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/outils/calcul-tva"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Calculer un autre montant →
            </Link>
          </div>
        </div>

        {/* À quoi s'applique ce taux */}
        <div className="mb-8 bg-orange-50 border border-orange-100 rounded-xl p-5">
          <h2 className="text-base font-bold text-gray-800 mb-2">
            À quoi s&apos;applique la TVA à {tauxEntry.label} ?
          </h2>
          <p className="text-sm font-semibold text-orange-700 mb-1">{TVA_USAGE[taux].nom}</p>
          <p className="text-sm text-gray-600 leading-relaxed">{TVA_USAGE[taux].description}</p>
        </div>

        {/* Autres taux */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            {fmtNum(montant)} € HT avec d&apos;autres taux de TVA
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {autresTaux.map((t) => {
              const r = calculerTVA(montant, t.taux);
              return (
                <Link
                  key={t.slug}
                  href={`/outils/calcul-tva/${buildTVASlug(montant, t.taux)}`}
                  className="card card-link p-4 group"
                >
                  <p className="text-xs text-gray-500 mb-1">TVA {t.label}</p>
                  <p className="font-bold text-gray-800 group-hover:text-blue-600">{fmtMontant(r.ttc)} TTC</p>
                  <p className="text-xs text-gray-400">{fmtMontant(r.tva)} de TVA</p>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Autres montants */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            TVA {tauxEntry.label} sur d&apos;autres montants
          </h2>
          <div className="flex flex-wrap gap-2">
            {autresMontants.map((m) => {
              const r = calculerTVA(m, taux);
              return (
                <Link
                  key={m}
                  href={`/outils/calcul-tva/${buildTVASlug(m, taux)}`}
                  className="px-3 py-2 bg-white rounded-lg border border-gray-200 text-sm hover:border-blue-400 hover:text-blue-600 transition-all"
                >
                  {fmtNum(m)} € → {fmtMontant(r.ttc)}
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

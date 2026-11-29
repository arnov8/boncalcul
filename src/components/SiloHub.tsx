import Link from "next/link";
import OutilCard from "@/components/OutilCard";
import TablerIcon from "@/components/TablerIcon";
import PageHero from "@/components/ui/PageHero";
import Faq from "@/components/ui/Faq";
import { JsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import type { Silo } from "@/data/silos";
import { silos, getSiloTools } from "@/data/silos";

export default function SiloHub({
  silo,
  faqQuestions,
  children,
}: {
  silo: Silo;
  faqQuestions?: { question: string; answer: string }[];
  children?: React.ReactNode;
}) {
  const tools = getSiloTools(silo);

  return (
    <>
      {faqQuestions && <JsonLd data={faqJsonLd(faqQuestions)} />}

      <PageHero
        crumbs={[{ name: "Accueil", href: "/" }, { name: silo.shortTitle }]}
        eyebrow={`${tools.length} outils gratuits`}
        title={silo.shortTitle}
        lead={silo.intro}
        size="xl"
        width="lg"
      />

      {/* Grille d'outils */}
      <section className="wrap pb-6">
        <AdBanner slot="hub-after-hero" format="horizontal" className="mb-8" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((outil) => (
            <OutilCard key={outil.slug} outil={outil} />
          ))}
        </div>
      </section>

      {/* Contenu éditorial propre à la catégorie */}
      {children && <section className="wrap-md section-sm">{children}</section>}

      {faqQuestions && faqQuestions.length > 0 && <Faq items={faqQuestions} />}

      {/* Autres catégories */}
      <section className="wrap-md section-sm text-center">
        <AdBanner slot="hub-bottom" format="horizontal" className="mb-8" />
        <p className="eyebrow">Autres catégories</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          {silos
            .filter((s) => s.slug !== silo.slug)
            .map((s) => (
              <Link key={s.slug} href={`/${s.slug}`} className="chip !h-10 !px-4 !text-[14.5px]">
                <TablerIcon name={s.icon} size={18} className="text-brand" />
                {s.shortTitle}
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}

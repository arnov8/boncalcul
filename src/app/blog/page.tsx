import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/data/articles";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Blog — Guides et conseils pratiques",
  description:
    "Articles et guides pratiques sur la finance, l'immobilier et le quotidien. Conseils pour mieux calculer et optimiser vos projets.",
  alternates: { canonical: "https://www.boncalcul.fr/blog" },
};

export default function BlogPage() {
  const list = [...articles].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  const fmt = (iso: string) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <PageHero
        crumbs={[{ name: "Accueil", href: "/" }, { name: "Guides" }]}
        eyebrow={`${articles.length} guides pratiques`}
        title={<>Comprendre avant de <span className="accent">calculer.</span></>}
        lead="Guides et conseils pratiques pour vos finances, votre emploi et vos projets immobiliers : les règles, les barèmes et les pièges à éviter."
        size="xl"
        width="lg"
      />

      <section className="wrap pb-10">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {list.map((article) => (
            <Link key={article.slug} href={`/blog/${article.slug}`} className="card card-link reveal flex flex-col p-6">
              <p className="text-[13px] text-mute">
                <time dateTime={article.datePublished}>{fmt(article.datePublished)}</time> · {article.readTime} de lecture
              </p>
              <h2 className="mt-3 text-[19px] font-bold leading-snug tracking-[-0.015em] text-ink">{article.title}</h2>
              <p className="mt-2.5 line-clamp-3 text-[15px] leading-relaxed text-mute">{article.description}</p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {article.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="rounded-full bg-brand-soft px-2.5 py-1 text-[12px] font-medium text-brand-2">
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

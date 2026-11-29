import type { ReactNode } from "react";
import { IconLock, IconRefresh, IconCircleCheck } from "@tabler/icons-react";
import PageHero, { type Crumb } from "@/components/ui/PageHero";
import { JsonLd } from "@/lib/jsonld";
import { breadcrumbJsonLd } from "@/lib/seo-boncalcul";
import { outils } from "@/data/outils";
import { getSilosForTool } from "@/data/silos";
import { getToolSources } from "@/data/sources";

const SITE = "https://www.boncalcul.fr";

function formatMonth(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  return d.toLocaleDateString("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });
}

/**
 * En-tête des pages outil : fil d'Ariane (Accueil / Catégorie / Outil) + son
 * JSON-LD BreadcrumbList, sur-titre = catégorie, grand titre, chapeau et
 * repères de confiance (mise à jour des barèmes, calcul local, gratuit).
 */
export default function ToolHero({
  slug,
  title,
  lead,
  extraCrumbs,
}: {
  slug: string;
  title: ReactNode;
  lead?: ReactNode;
  /** pages « paramètres » : un niveau de plus après l'outil */
  extraCrumbs?: Crumb[];
}) {
  const outil = outils.find((o) => o.slug === slug);
  const silo = getSilosForTool(slug)[0];
  const source = getToolSources(slug);
  // Repère affiché seulement si la vérification date de moins d'un an (honnêteté)
  const fresh = source?.lastUpdated && Date.now() - new Date(source.lastUpdated).getTime() < 365 * 864e5;

  const crumbs: Crumb[] = [{ name: "Accueil", href: "/" }];
  if (silo) crumbs.push({ name: silo.shortTitle, href: `/${silo.slug}` });
  if (outil) crumbs.push({ name: outil.shortTitle, href: extraCrumbs?.length ? `/outils/${slug}` : undefined });
  if (extraCrumbs) crumbs.push(...extraCrumbs);

  return (
    <>
      {!extraCrumbs && (
        <JsonLd
          data={breadcrumbJsonLd(
            crumbs.map((c) => ({ name: String(c.name), url: c.href ? `${SITE}${c.href === "/" ? "" : c.href}` : `${SITE}/outils/${slug}` })),
          )}
        />
      )}
      <PageHero crumbs={crumbs} eyebrow={silo?.shortTitle ?? "Outil gratuit"} title={title} lead={lead} size="lg" center>
        <ul className="flex flex-wrap justify-center gap-2" aria-label="Repères">
          {fresh && source && (
            <li className="chip">
              <IconRefresh size={15} stroke={2} className="text-brand" aria-hidden="true" />
              Barèmes vérifiés en {formatMonth(source.lastUpdated)}
            </li>
          )}
          <li className="chip">
            <IconLock size={15} stroke={2} className="text-brand" aria-hidden="true" />
            Calcul dans votre navigateur
          </li>
          <li className="chip">
            <IconCircleCheck size={15} stroke={2} className="text-brand" aria-hidden="true" />
            Gratuit, sans inscription
          </li>
        </ul>
      </PageHero>
    </>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

export type Crumb = { name: ReactNode; href?: string };

/** En-tête commun des pages intérieures : halo, fil d'Ariane, sur-titre, grand titre serré, chapeau. */
export default function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
  center = false,
  size = "lg",
  width = "md",
}: {
  crumbs?: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  center?: boolean;
  size?: "xl" | "lg" | "md";
  /** largeur alignée sur le contenu qui suit : sm 760 px (texte), md 960 px, lg 1200 px (grilles) */
  width?: "sm" | "md" | "lg";
}) {
  return (
    <section className="page-hero">
      <div className="aura aura-soft aura-fade" aria-hidden="true">
        <i />
      </div>
      <div className={`${width === "lg" ? "wrap" : width === "sm" ? "wrap-sm" : "wrap-md"} hero-in ${center ? "text-center flex flex-col items-center" : ""}`}>
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Fil d'Ariane" className={`crumbs mb-6 ${center ? "justify-center" : ""}`}>
            {crumbs.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                {i > 0 && (
                  <span className="sep" aria-hidden="true">
                    /
                  </span>
                )}
                {c.href ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className={`display t-${size} max-w-[22ch] ${center ? "mx-auto" : ""}`}>{title}</h1>
        {lead && <p className={`lead mt-5 max-w-[62ch] ${center ? "mx-auto" : ""}`}>{lead}</p>}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}

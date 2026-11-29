"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import TablerIcon from "@/components/TablerIcon";

export type CategoryTab = {
  slug: string;
  label: string;
  intro: string;
  count: number;
  sources: number;
  sourceNames: string;
  tools: { slug: string; shortTitle: string; icon: string }[];
};

/** Onglets par catégorie (section « preuves » de spira) : une carte + deux tuiles chiffrées. */
export default function CategoryTabs({ tabs }: { tabs: CategoryTab[] }) {
  const id = useId();
  const [sel, setSel] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = tabs[sel];

  const onKey = (e: React.KeyboardEvent) => {
    let next = sel;
    if (e.key === "ArrowRight") next = (sel + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (sel - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    setSel(next);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Catégories d'outils" onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t.slug}
            ref={(el) => {
              refs.current[i] = el;
            }}
            id={`${id}-tab-${i}`}
            role="tab"
            type="button"
            className="tab"
            aria-selected={i === sel}
            aria-controls={`${id}-panel`}
            tabIndex={i === sel ? 0 : -1}
            onClick={() => setSel(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        key={tab.slug}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${sel}`}
        className="tab-panel mt-8 grid gap-5 lg:grid-cols-[1.55fr_1fr]"
      >
        <div className="card flex flex-col p-7 sm:p-10">
          <p className="text-[clamp(20px,2.2vw,26px)] leading-[1.45] tracking-[-0.015em] text-ink">{tab.intro}</p>
          <div className="mt-8 grid gap-1 sm:grid-cols-2 sm:gap-x-6">
            {tab.tools.slice(0, 6).map((o) => (
              <Link key={o.slug} href={`/outils/${o.slug}`} className="tool-row">
                <span className="ico ico-sm">
                  <TablerIcon name={o.icon} size={18} />
                </span>
                <span className="truncate">{o.shortTitle}</span>
                <IconArrowRight size={16} className="arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link href={`/${tab.slug}`} className="btn btn-ink mt-8 self-start">
            Voir la catégorie {tab.label}
            <IconArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <div className="stat stat-brand">
            <span className="stat-num">{tab.count}</span>
            <span className="stat-label">outil{tab.count > 1 ? "s" : ""} de calcul dans cette catégorie</span>
          </div>
          <div className="stat stat-ink">
            <span className="stat-num">{tab.sources}</span>
            <span className="stat-label" title={tab.sourceNames}>
              source{tab.sources > 1 ? "s" : ""} officielle{tab.sources > 1 ? "s" : ""} : {tab.sourceNames}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

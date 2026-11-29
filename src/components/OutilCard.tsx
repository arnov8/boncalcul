import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { OutilMeta } from "@/data/outils";
import TablerIcon from "@/components/TablerIcon";

export default function OutilCard({ outil }: { outil: OutilMeta }) {
  return (
    <Link href={`/outils/${outil.slug}`} className="card card-link group flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between">
        <span className="ico">
          <TablerIcon name={outil.icon} size={22} />
        </span>
        <IconArrowUpRight
          size={18}
          className="text-mute opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:text-brand group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
      <h3 className="mt-4 text-[16.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">{outil.shortTitle}</h3>
      <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-mute">{outil.description}</p>
    </Link>
  );
}

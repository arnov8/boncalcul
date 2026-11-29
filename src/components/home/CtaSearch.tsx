"use client";

import { IconSearch } from "@tabler/icons-react";
import { openSearch, preloadSearch } from "@/components/SearchPalette";

/** Pilule d'appel à l'action (signature spira) : ouvre la recherche d'outils. */
export default function CtaSearch({ label = "Trouver mon calcul" }: { label?: string }) {
  return (
    <button type="button" className="cta-pill" onClick={openSearch} onPointerEnter={preloadSearch} onFocus={preloadSearch}>
      <span className="cta-dot">
        <IconSearch size={24} stroke={2.2} aria-hidden="true" />
      </span>
      {label}
    </button>
  );
}

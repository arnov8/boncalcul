"use client";

import { IconSearch } from "@tabler/icons-react";
import { openSearch, preloadSearch } from "@/components/SearchPalette";

/** Grande barre de recherche du haut de page : ouvre la recherche instantanée. */
export default function HeroSearch() {
  return (
    <button
      type="button"
      className="search-pill group"
      onClick={openSearch}
      onPointerEnter={preloadSearch}
      onFocus={preloadSearch}
      aria-label="Rechercher un outil de calcul"
    >
      <IconSearch size={22} stroke={2} className="text-brand shrink-0" aria-hidden="true" />
      <span className="flex-1 truncate">
        Quel calcul cherchez-vous ? <span className="max-sm:hidden">Prêt, salaire, TVA, IMC…</span>
      </span>
      <span className="btn btn-ink btn-sm pointer-events-none max-sm:!px-3">
        <span className="max-sm:hidden">Rechercher</span>
        <kbd className="kbd !border-white/20 !bg-white/10 !text-white/80 max-sm:hidden">⌘K</kbd>
        <IconSearch size={16} stroke={2.2} className="sm:hidden" aria-hidden="true" />
      </span>
    </button>
  );
}

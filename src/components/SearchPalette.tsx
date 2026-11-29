"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { IconSearch, IconArrowRight, IconCornerDownLeft } from "@tabler/icons-react";
import TablerIcon from "@/components/TablerIcon";
import type { SearchItem } from "@/data/search-index";

type IndexModule = typeof import("@/data/search-index");

/** Ouvre la recherche depuis n'importe quel bouton du site. */
export function openSearch() {
  window.dispatchEvent(new Event("site:open-search"));
}

let indexPromise: Promise<IndexModule> | null = null;
/** Précharge l'index (survol / focus d'un bouton de recherche). */
export function preloadSearch() {
  indexPromise ??= import("@/data/search-index");
  return indexPromise;
}

export default function SearchPalette() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [mod, setMod] = useState<IndexModule | null>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const open = useCallback(() => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    preloadSearch().then(setMod);
    setQuery("");
    setActive(0);
    d.showModal();
    // le focus va au champ même sur iOS (appel synchrone dans le geste)
    inputRef.current?.focus();
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  // Raccourcis : ⌘K / Ctrl+K partout, « / » hors champ de saisie
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        open();
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("site:open-search", open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("site:open-search", open);
    };
  }, [open]);

  let results: SearchItem[] = [];
  let empty = false;
  if (mod) {
    if (query.trim()) {
      results = mod.searchTools(query);
      empty = results.length === 0;
    } else {
      results = mod.popularSlugs
        .map((s) => mod.searchItems.find((i) => i.href === `/outils/${s}`))
        .filter((i): i is SearchItem => Boolean(i));
    }
  }
  const current = Math.min(active, Math.max(results.length - 1, 0));

  const go = (item: SearchItem | undefined) => {
    if (!item) return;
    close();
    router.push(item.href);
  };

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((current + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((current - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[current]);
    }
  };

  // Garder l'option active visible pendant la navigation au clavier
  useEffect(() => {
    document.getElementById(`${listId}-${current}`)?.scrollIntoView({ block: "nearest" });
  }, [current, listId]);

  let lastGroup = "";

  return (
    <dialog
      ref={dialogRef}
      className="palette"
      aria-label="Rechercher un outil ou un guide"
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
    >
      <div className="relative">
        <IconSearch size={20} stroke={1.8} className="absolute left-5 top-1/2 -translate-y-1/2 text-mute pointer-events-none" />
        <input
          ref={inputRef}
          className="palette-input"
          type="search"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={results.length ? `${listId}-${current}` : undefined}
          aria-autocomplete="list"
          placeholder="Prêt, TVA, salaire, IMC…"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
        />
        <button
          type="button"
          onClick={close}
          className="sm:hidden absolute right-3 top-1/2 -translate-y-1/2 h-9 px-3 rounded-full text-[14px] font-medium text-brand"
        >
          Fermer
        </button>
      </div>

      <ul id={listId} role="listbox" className="palette-list" aria-label="Résultats">
        {!mod && <li className="px-3 py-6 text-center text-sm text-mute">Chargement…</li>}
        {mod && !query.trim() && <li className="palette-group" role="presentation">Les plus utilisés</li>}
        {results.map((item, i) => {
          const header = query.trim() && item.group !== lastGroup ? item.group : null;
          lastGroup = item.group;
          return (
            <li key={item.href} role="presentation">
              {header && <div className="palette-group">{header}</div>}
              <a
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === current}
                href={item.href}
                className="palette-opt"
                onMouseMove={() => i !== current && setActive(i)}
                onClick={(e) => {
                  e.preventDefault();
                  go(item);
                }}
              >
                <span className="ico ico-sm">
                  <TablerIcon name={item.icon} size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold">{item.title}</span>
                  <span className="block truncate text-[13px] text-mute">{item.hint}</span>
                </span>
                {i === current ? (
                  <IconCornerDownLeft size={16} className="text-mute shrink-0" aria-hidden="true" />
                ) : (
                  <IconArrowRight size={16} className="text-mute/60 shrink-0" aria-hidden="true" />
                )}
              </a>
            </li>
          );
        })}
        {empty && (
          <li className="px-4 py-8 text-center text-[15px] text-mute">
            Aucun outil ne correspond à « {query} ».
            <br />
            <a href="/#outils" onClick={close} className="text-brand font-medium">
              Voir tous les outils
            </a>
          </li>
        )}
      </ul>

      <div className="hidden sm:flex items-center gap-4 border-t border-[var(--line)] px-5 py-3 text-[12.5px] text-mute">
        <span className="inline-flex items-center gap-1.5">
          <kbd className="kbd">↑</kbd>
          <kbd className="kbd">↓</kbd> naviguer
        </span>
        <span className="inline-flex items-center gap-1.5">
          <kbd className="kbd">↵</kbd> ouvrir
        </span>
        <span className="inline-flex items-center gap-1.5">
          <kbd className="kbd">Échap</kbd> fermer
        </span>
      </div>
    </dialog>
  );
}

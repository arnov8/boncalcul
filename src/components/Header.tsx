"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconMenu2, IconX, IconSearch, IconArrowRight } from "@tabler/icons-react";
import Logo from "@/components/Logo";
import SearchPalette, { openSearch, preloadSearch } from "@/components/SearchPalette";

const links = [
  { href: "/immobilier", label: "Immobilier" },
  { href: "/emploi", label: "Emploi" },
  { href: "/fiscalite", label: "Fiscalité" },
  { href: "/sante", label: "Santé" },
  { href: "/auto-transport", label: "Auto" },
  { href: "/blog", label: "Guides" },
];

export default function Header() {
  const pathname = usePathname();
  // Le menu mémorise la page où il a été ouvert : il se referme tout seul
  // quand on change de page (sans setState dans un effet).
  const [openAt, setOpenAt] = useState<string | null>(null);
  const menuOpen = openAt === pathname;
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    const onDown = (e: PointerEvent) => {
      if (shellRef.current && !shellRef.current.contains(e.target as Node)) setOpenAt(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="nav-shell" ref={shellRef}>
      <nav className="nav" aria-label="Navigation principale">
        <Logo />

        <div className="nav-links max-lg:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link" aria-current={isActive(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            className="nav-search"
            onClick={openSearch}
            onPointerEnter={preloadSearch}
            onFocus={preloadSearch}
            aria-label="Rechercher un outil"
            aria-keyshortcuts="Meta+K Control+K"
          >
            <IconSearch size={17} stroke={2} aria-hidden="true" />
            <span className="max-xl:hidden">Rechercher</span>
            <kbd className="kbd max-xl:hidden">⌘K</kbd>
          </button>

          <Link href="/#outils" className="btn btn-ink btn-sm max-sm:hidden">
            Tous les outils
          </Link>

          <button
            type="button"
            className="lg:hidden grid place-items-center w-10 h-10 rounded-full text-ink hover:bg-black/5"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setOpenAt(menuOpen ? null : pathname)}
          >
            {menuOpen ? <IconX size={22} /> : <IconMenu2 size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div id="menu-mobile" className="nav-menu lg:hidden">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined} onClick={() => setOpenAt(null)}>
                {l.label}
              </Link>
            ))}
            <Link href="/#outils" onClick={() => setOpenAt(null)} className="!mt-2 !justify-between !bg-[var(--ink)] !text-white">
              Tous les outils <IconArrowRight size={18} />
            </Link>
          </div>
        )}
      </nav>
      <SearchPalette />
    </header>
  );
}

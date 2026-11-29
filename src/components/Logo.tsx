import Link from "next/link";

/** Marque BonCalcul : carré arrondi bleu avec le signe « = » (le résultat). */
export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" fill="#155dfc" />
      <rect x="8.5" y="11" width="15" height="3.2" rx="1.6" fill="#fff" />
      <rect x="8.5" y="17.8" width="15" height="3.2" rx="1.6" fill="#fff" fillOpacity=".72" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 shrink-0 ${className}`} aria-label="BonCalcul.fr — accueil">
      <LogoMark />
      <span className="text-[19px] font-bold tracking-[-0.03em] text-ink leading-none">
        Bon<span className="text-brand">Calcul</span>
      </span>
    </Link>
  );
}

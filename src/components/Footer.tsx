import Link from "next/link";
import Logo from "@/components/Logo";
import { ConsentLink } from "@/components/ConsentManager";
import { silos } from "@/data/silos";

const populaires = [
  { href: "/outils/simulateur-pret-immobilier", label: "Prêt immobilier" },
  { href: "/outils/calcul-salaire-brut-net", label: "Salaire brut / net" },
  { href: "/outils/calcul-frais-de-notaire", label: "Frais de notaire" },
  { href: "/outils/simulateur-impot-revenu", label: "Impôt sur le revenu" },
  { href: "/outils/simulateur-smic", label: "SMIC 2026" },
  { href: "/outils/calcul-imc", label: "Calcul IMC" },
];

const ressources = [
  { href: "/blog", label: "Guides pratiques" },
  { href: "/methodologie", label: "Méthodologie" },
  { href: "/a-propos", label: "À propos" },
];

const legal = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Confidentialité" },
];

export default function Footer() {
  return (
    <footer className="site-footer mt-auto pt-24">
      <div className="aura aura-soft aura-bottom" aria-hidden="true">
        <i />
      </div>
      <div className="footer-card">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-[15px] leading-relaxed text-mute">
              Des calculateurs gratuits, fondés sur les barèmes officiels. Tout se calcule dans votre navigateur : aucune
              donnée n&apos;est envoyée.
            </p>
            <a
              href="https://www.bonnedemarche.fr"
              className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-ink-2 hover:text-ink"
            >
              Nos guides des démarches : BonneDemarche.fr <span aria-hidden="true">→</span>
            </a>
          </div>

          <nav aria-label="Catégories">
            <p className="footer-title">Catégories</p>
            <ul className="footer-links">
              {silos.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`}>{s.shortTitle}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Outils populaires">
            <p className="footer-title">Populaires</p>
            <ul className="footer-links">
              {populaires.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Ressources">
            <p className="footer-title">Ressources</p>
            <ul className="footer-links">
              {ressources.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              <li>
                <ConsentLink className="text-left text-[15px] text-mute hover:text-ink cursor-pointer" />
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[var(--line)] pt-6 text-[13px] text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} BonCalcul.fr</p>
          <p>
            Résultats indicatifs, sans valeur de conseil professionnel —{" "}
            <Link href="/methodologie" className="underline underline-offset-2 hover:text-ink">
              notre méthode
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

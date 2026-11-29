/**
 * Index de la recherche instantanée (outils + guides du blog).
 * Chargé à la demande par SearchPalette (import dynamique) : il ne pèse rien
 * tant que le visiteur n'ouvre pas la recherche.
 */
import { outils, categories } from "./outils";
import { articles } from "./articles";

export type SearchItem = {
  href: string;
  title: string;
  hint: string;
  icon: string;
  group: "Outils" | "Guides";
  /** texte normalisé (minuscules, sans accents) sur lequel on cherche */
  terms: string;
  /** titre normalisé, pour favoriser les correspondances dans le titre */
  key: string;
};

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9%€]+/g, " ")
    .trim();
}

const catLabel = (id: string) => categories.find((c) => c.id === id)?.label ?? "";

export const searchItems: SearchItem[] = [
  ...outils.map((o) => ({
    href: `/outils/${o.slug}`,
    title: o.shortTitle,
    hint: catLabel(o.categorie),
    icon: o.icon,
    group: "Outils" as const,
    key: normalize(o.shortTitle),
    terms: normalize([o.shortTitle, o.title, o.keywords.join(" "), o.description, catLabel(o.categorie)].join(" ")),
  })),
  ...articles.map((a) => ({
    href: `/blog/${a.slug}`,
    title: a.title,
    hint: `Guide · ${a.readTime}`,
    icon: "file-text",
    group: "Guides" as const,
    key: normalize(a.title),
    terms: normalize([a.title, a.description, a.tags.join(" ")].join(" ")),
  })),
];

/** Classement simple et prévisible : tous les mots doivent être trouvés ;
 *  bonus si le titre commence par la requête ou contient chaque mot. */
export function searchTools(query: string, limit = 12): SearchItem[] {
  const q = normalize(query);
  if (!q) return [];
  const words = q.split(" ").filter(Boolean);
  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of searchItems) {
    if (!words.every((w) => item.terms.includes(w))) continue;
    let score = item.group === "Outils" ? 100 : 0;
    if (item.key.startsWith(q)) score += 60;
    for (const w of words) {
      if (item.key.includes(w)) score += 20;
      if (new RegExp(`\\b${w}`).test(item.key)) score += 10;
    }
    scored.push({ item, score });
  }
  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, "fr"));
  return scored.slice(0, limit).map((s) => s.item);
}

/** Suggestions affichées quand le champ est vide (pages les plus consultées). */
export const popularSlugs = [
  "simulateur-pret-immobilier",
  "calcul-salaire-brut-net",
  "simulateur-smic",
  "calcul-heures-supplementaires",
  "calcul-frais-de-notaire",
  "calcul-tva",
  "calcul-poids-ideal",
];

/**
 * SMIC brut officiel, par période (métropole, 35 h/semaine = 151,67 h/mois).
 * Une seule source de vérité pour tout le site : simulateur SMIC, pages salaire,
 * article SMIC, FAQ. Le montant affiché est celui EN VIGUEUR à la date de rendu
 * (les pages concernées se régénèrent chaque jour : `revalidate = 86400`).
 *
 * Sources :
 *  - 01/01/2026 : 12,02 €/h — service-public F2300 (historique) ;
 *  - 01/06/2026 : 12,31 €/h — arrêté du 22 mai 2026, service-public F2300 (vérifié le 01/06/2026) ;
 *  - 01/12/2026 : 12,51 €/h — décret n° 2026-1082 du 25 novembre 2026,
 *    service-public actualité A17008 (publiée le 26/11/2026).
 * Ajouter ici chaque revalorisation (le reste du site suit).
 */
export type SmicPeriode = {
  debut: string; // AAAA-MM-JJ
  horaire: number;
  mensuel: number;
  mensuelNet?: number; // net indicatif publié par service-public (avant mutuelle et impôt)
  mayotte?: number; // horaire brut à Mayotte
  texte: string; // ex. « 1er décembre 2026 »
};

export const SMIC_PERIODES: SmicPeriode[] = [
  { debut: "2026-01-01", horaire: 12.02, mensuel: 1823.03, texte: "1er janvier 2026" },
  { debut: "2026-06-01", horaire: 12.31, mensuel: 1867.02, mensuelNet: 1477.93, mayotte: 9.56, texte: "1er juin 2026" },
  { debut: "2026-12-01", horaire: 12.51, mensuel: 1897.35, mensuelNet: 1501.94, mayotte: 9.71, texte: "1er décembre 2026" },
];

const heureParis = (d: Date) => d.toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" }); // AAAA-MM-JJ

/** Période en vigueur à la date donnée (heure de Paris). */
export function smicEnVigueur(date: Date = new Date()): SmicPeriode {
  const jour = heureParis(date);
  let courant = SMIC_PERIODES[0];
  for (const p of SMIC_PERIODES) if (p.debut <= jour) courant = p;
  return courant;
}

/** Période précédente / suivante (déjà publiée) par rapport à la date donnée. */
export function smicVoisins(date: Date = new Date()) {
  const c = smicEnVigueur(date);
  const i = SMIC_PERIODES.indexOf(c);
  return { precedent: SMIC_PERIODES[i - 1], suivant: SMIC_PERIODES[i + 1] };
}

const eur = (n: number) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

/** Phrases prêtes à l'emploi, toujours justes à la date de rendu. */
function veille(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).replace(/^1 /, "1er ");
}

export function smicTextes(date: Date = new Date()) {
  const s = smicEnVigueur(date);
  const { precedent, suivant } = smicVoisins(date);
  const net = s.mensuelNet ?? s.mensuel * 0.7916;
  return {
    s,
    horaire: eur(s.horaire),
    mensuel: eur(s.mensuel),
    mensuelNet: eur(net),
    horaireNet: eur(net / 151.67),
    annuel: eur(s.mensuel * 12),
    annuelNet: eur(net * 12),
    mayotte: s.mayotte ? eur(s.mayotte) : "",
    depuis: `depuis le ${s.texte}`,
    /** « Depuis le 1er décembre 2026, le SMIC horaire brut est de 12,51 €, soit 1 897,35 € brut par mois (35 h). » */
    phrase: `Depuis le ${s.texte}, le SMIC horaire brut est de ${eur(s.horaire)}, soit ${eur(s.mensuel)} brut par mois pour 35 heures par semaine (151,67 heures)`,
    /** « Il était de 12,31 € de l'heure du 1er juin au 30 novembre 2026. » (vide s'il n'y a pas de période précédente) */
    avant: precedent
      ? `Il était de ${eur(precedent.horaire)} de l'heure du ${precedent.texte.replace(/ 2026$/, "")} au ${veille(s.debut)}.`
      : "",
    /** « Il passera à 12,51 € (1 897,35 € par mois) au 1er décembre 2026. » (vide si rien n'est encore publié) */
    apres: suivant ? `Il passera à ${eur(suivant.horaire)} de l'heure (${eur(suivant.mensuel)} par mois) le ${suivant.texte}.` : "",
  };
}

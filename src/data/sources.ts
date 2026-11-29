/**
 * Sources officielles et métadonnées E-E-A-T pour chaque outil.
 * Utilisé par le composant SourcesBadge affiché sur chaque page outil.
 */

export interface ToolSource {
  slug: string;
  /** Sources officielles utilisées */
  sources: { name: string; url: string }[];
  /** Barèmes / références appliqués */
  baremes: string[];
  /** Date de dernière mise à jour des données (YYYY-MM-DD) */
  lastUpdated: string;
  /** Limites / avertissements spécifiques */
  disclaimer?: string;
}

const defaultDisclaimer =
  "Les résultats sont fournis à titre indicatif et ne constituent pas un conseil professionnel. Consultez un spécialiste pour toute décision importante.";

export const toolSources: ToolSource[] = [
  // --- Immobilier & Finance ---
  {
    slug: "simulateur-pret-immobilier",
    sources: [
      { name: "Banque de France — taux d'usure", url: "https://www.banque-france.fr/fr/statistiques/taux-et-cours/taux-dusure-2026-q4" },
      { name: "Banque de France — crédits aux particuliers", url: "https://www.banque-france.fr/fr/statistiques/credit/credits-aux-particuliers-2026-09" },
    ],
    baremes: ["Formule d'annuité constante", "Taux d'usure Banque de France (4e trimestre 2026)"],
    lastUpdated: "2026-11-29",
    disclaimer: defaultDisclaimer,
  },
  {
    slug: "calcul-frais-de-notaire",
    sources: [
      { name: "Service-public.fr", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17701" },
      { name: "impots.gouv.fr — taux DMTO au 1er juin 2026", url: "https://www.impots.gouv.fr/sites/default/files/media/1_metier/3_partenaire/notaires/dmto/dmto_2026-06.pdf" },
      { name: "Légifrance — art. A444-91 du code de commerce", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041684370" },
      { name: "Notaires.fr", url: "https://www.notaires.fr" },
    ],
    baremes: ["Droits de mutation par département (grille DGFiP au 1er juin 2026, primo-accédants inclus)", "Émoluments du notaire (barème réglementé, TVA comprise)", "Taxe de publicité foncière", "Contribution de sécurité immobilière 0,10 %"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative. Les frais réels peuvent varier selon le notaire et les spécificités du dossier.",
  },
  {
    slug: "calcul-capacite-emprunt",
    sources: [
      { name: "HCSF", url: "https://www.economie.gouv.fr/hcsf" },
      { name: "Service-public.fr", url: "https://www.service-public.fr/particuliers/vosdroits/F10871" },
    ],
    baremes: ["Règle HCSF : taux d'endettement max 35%", "Durée maximale 25 ans (27 ans avec différé)"],
    lastUpdated: "2026-11-29",
    disclaimer: defaultDisclaimer,
  },
  {
    slug: "simulateur-ptz-2026",
    sources: [
      { name: "Service-public.fr", url: "https://www.service-public.fr/particuliers/vosdroits/F10871" },
      { name: "ANIL", url: "https://www.anil.org/outils/outils-de-calcul/votre-pret-a-taux-zero/" },
      { name: "Ministère du Logement — zonage A/B/C", url: "https://www.ecologie.gouv.fr/sites/default/files/documents/Liste_ensemble_communes_Zonage_ABC_en_vigueur_26_juin_2026.xlsx" },
    ],
    baremes: ["Plafonds de ressources PTZ 2026", "Zonage A/B1/B2/C (en vigueur depuis le 26 juin 2026)", "Tranches de revenus et quotités par type de logement", "Différé et durée par tranche"],
    lastUpdated: "2026-11-29",
    disclaimer: "Simulation indicative. L'éligibilité définitive est déterminée par l'établissement prêteur.",
  },
  {
    slug: "calcul-rentabilite-locative",
    sources: [
      { name: "Service-public.fr — revenus fonciers", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1991" },
      { name: "Service-public.fr — location meublée", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32744" },
    ],
    baremes: ["Rentabilité brute, nette et nette-nette", "Charges déductibles standard"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative. La rentabilité réelle dépend de nombreux facteurs (vacance locative, travaux, fiscalité personnelle).",
  },
  {
    slug: "calcul-plus-value-immobiliere",
    sources: [
      { name: "BOFiP — abattements pour durée de détention", url: "https://bofip.impots.gouv.fr/bofip/292-PGP.html/identifiant=BOI-RFPI-PVI-20-20-20230718" },
      { name: "BOFiP — taxe sur les plus-values élevées", url: "https://bofip.impots.gouv.fr/bofip/8597-PGP.html/identifiant=BOI-RFPI-TPVIE-20-20230718" },
      { name: "Service-public.fr", url: "https://www.service-public.fr/particuliers/vosdroits/F10864" },
    ],
    baremes: ["Abattements pour durée de détention (IR + prélèvements sociaux)", "Taux forfaitaire 19% + 17,2% PS", "Surtaxe de 2 à 6 % avec lissage au-delà de 50 000 €"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative. La plus-value réelle peut différer selon les travaux, les frais d'acquisition et les exonérations applicables.",
  },
  {
    slug: "calcul-surface-carrez",
    sources: [
      { name: "Service-public.fr", url: "https://www.service-public.fr/particuliers/vosdroits/F18682" },
      { name: "Légifrance — Loi n°96-1107", url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000509310" },
    ],
    baremes: ["Hauteur minimale 1,80 m", "Exclusion caves, garages, parkings, combles non aménagés"],
    lastUpdated: "2025-06-01",
    disclaimer: "Estimation indicative. Seul un diagnostic réalisé par un professionnel certifié a valeur légale.",
  },
  {
    slug: "simulateur-credit-consommation",
    sources: [
      { name: "Banque de France", url: "https://www.banque-france.fr" },
      { name: "Service-public.fr", url: "https://www.service-public.fr/particuliers/vosdroits/F2456" },
    ],
    baremes: ["Formule d'annuité constante", "TAEG (Taux Annuel Effectif Global)", "Taux d'usure du 4e trimestre 2026", "Crédits jusqu'à 100 000 € depuis le 20 novembre 2026"],
    lastUpdated: "2026-11-29",
    disclaimer: defaultDisclaimer,
  },
  {
    slug: "simulateur-rachat-credit",
    sources: [
      { name: "Banque de France", url: "https://www.banque-france.fr" },
      { name: "Légifrance — art. R313-25 du code de la consommation", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069565/LEGISCTA000032807570/" },
    ],
    baremes: ["Indemnités de remboursement anticipé (IRA)", "Formule d'annuité constante"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative. Le gain réel dépend des conditions de votre contrat actuel et de l'offre de rachat.",
  },
  {
    slug: "simulateur-apl",
    sources: [
      { name: "Légifrance — arrêté du 27 septembre 2019 (barème des aides au logement)", url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000039160329" },
      { name: "Service-public.fr", url: "https://www.service-public.fr/particuliers/vosdroits/F12006" },
    ],
    baremes: ["Barème au 1er octobre 2026 (+1,15 %)", "Plafonds de loyer par zone", "Forfait charges", "Participation personnelle P0 + Tp × (R − R0)"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative. Le montant réel est calculé par la CAF sur la base de votre déclaration de ressources.",
  },
  {
    slug: "calcul-interets-composes",
    sources: [
      { name: "AMF", url: "https://www.amf-france.org" },
    ],
    baremes: ["Formule des intérêts composés : C × (1 + r)^n"],
    lastUpdated: "2026-11-29",
    disclaimer: "Simulation indicative. Les rendements passés ne préjugent pas des rendements futurs.",
  },

  // --- Emploi & Salaire ---
  {
    slug: "calcul-salaire-brut-net",
    sources: [
      { name: "URSSAF", url: "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/taux-cotisations-secteur-prive.html" },
      { name: "Service-public.fr", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2302" },
    ],
    baremes: ["Taux de cotisations salariales 2026 (cadre / non-cadre)", "CSG-CRDS 9,7 % sur 98,25 % du brut"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative. Le salaire net réel dépend de votre convention collective, de votre mutuelle et de votre situation fiscale.",
  },
  {
    slug: "simulateur-chomage-are",
    sources: [
      { name: "France Travail", url: "https://www.francetravail.fr" },
      { name: "Unédic", url: "https://www.unedic.org/la-reglementation/fiches-thematiques/allocation-d-aide-au-retour-a-l-emploi-are" },
    ],
    baremes: ["Formule ARE : 57% du SJR ou 40,4% du SJR + partie fixe de 13,18 €, minimum 32,13 €/jour", "Durée d'indemnisation selon l'âge (coefficient 0,75, 18 à 27 mois maximum)", "Dégressivité de 30 % à partir du 7e mois (moins de 55 ans)"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative. Le montant réel est calculé par France Travail sur la base de votre dossier.",
  },
  {
    slug: "cout-salarie-employeur",
    sources: [
      { name: "URSSAF", url: "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/taux-cotisations-secteur-prive.html" },
      { name: "URSSAF (RGDU)", url: "https://www.urssaf.fr/accueil/employeur/beneficier-exonerations/reduction-generale-cotisation.html" },
      { name: "Agirc-Arrco", url: "https://reglementation.agirc-arrco.fr/home/baremes/listes-area/baremes-1/cotisations-au-regime-agirc-arrco-en-2026.html" },
    ],
    baremes: ["Taux de cotisations patronales 2026", "Mutuelle obligatoire", "Réduction générale dégressive unique (RGDU)"],
    lastUpdated: "2026-11-29",
    disclaimer: defaultDisclaimer,
  },
  {
    slug: "calcul-heures-supplementaires",
    sources: [
      { name: "Service-public.fr", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2391" },
      { name: "Code du travail", url: "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000033020349" },
      { name: "URSSAF", url: "https://www.urssaf.fr/accueil/employeur/beneficier-exonerations/exonerations-heures/reduction-cotisations-salariales.html" },
    ],
    baremes: ["Majoration légale : +25% (8 premières heures), +50% (au-delà)", "Exonération fiscale jusqu'à 7 500 €/an", "Réduction de cotisations salariales jusqu'à 11,31 %"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative. Votre convention collective peut prévoir des taux de majoration différents.",
  },
  {
    slug: "simulateur-smic",
    sources: [
      { name: "Service-public.fr", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2300" },
      { name: "INSEE", url: "https://www.insee.fr/fr/statistiques/serie/001515333" },
    ],
    baremes: ["SMIC horaire brut 2026 : 12,31 € depuis le 1er juin, 12,51 € au 1er décembre", "151,67 heures/mois (base 35h)"],
    lastUpdated: "2026-11-29",
    disclaimer: defaultDisclaimer,
  },
  {
    slug: "calcul-indemnites-licenciement",
    sources: [
      { name: "Service-public.fr", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F987" },
      { name: "Code du travail", url: "https://www.legifrance.gouv.fr/codes/id/LEGIARTI000035644687/" },
    ],
    baremes: ["Indemnité légale : 1/4 mois par an (≤10 ans) + 1/3 mois par an (>10 ans)", "Salaire de référence : moyenne des 3 ou 12 derniers mois"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative de l'indemnité légale minimale. Votre convention collective peut prévoir des indemnités plus favorables.",
  },
  {
    slug: "simulateur-rupture-conventionnelle",
    sources: [
      { name: "Service-public.fr", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F19030" },
      { name: "URSSAF", url: "https://www.urssaf.fr/accueil/employeur/embaucher-gerer-salaries/gerer-fin-relation-travail/rupture-conventionnelle.html" },
      { name: "Unédic", url: "https://www.unedic.org/la-reglementation/fiches-thematiques/rupture-conventionnelle" },
    ],
    baremes: ["Indemnité minimale = indemnité légale de licenciement", "Contribution patronale spécifique 40 % (ruptures prenant effet depuis le 1er janvier 2026)", "Durée ARE plafonnée à 15 mois avant 55 ans (fins de contrat depuis le 1er septembre 2026)"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative. L'indemnité négociée peut être supérieure au minimum légal.",
  },
  {
    slug: "simulateur-retraite",
    sources: [
      { name: "L'Assurance retraite", url: "https://www.lassuranceretraite.fr" },
      { name: "Service-public.fr", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35063" },
      { name: "Service-public.fr (décote)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F19666" },
    ],
    baremes: ["Réforme des retraites 2023 modifiée par la LFSS 2026", "Taux plein : 50% du SAM", "Trimestres requis selon l'année de naissance"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation très simplifiée. Utilisez le simulateur officiel info-retraite.fr pour une projection personnalisée.",
  },
  {
    slug: "calcul-charges-micro-entrepreneur",
    sources: [
      { name: "URSSAF", url: "https://www.urssaf.fr/accueil/actualites/taux-cotisations-autoentrepeneur.html" },
      { name: "Service-public.fr", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23267" },
      { name: "Service-public.fr (ACRE)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F11677" },
    ],
    baremes: ["Taux micro-social 2026 par activité", "ACRE (cotisations réduites de 25 % pour les créations depuis le 1er juillet 2026)", "Versement libératoire de l'IR"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative. Les taux peuvent évoluer en cours d'année.",
  },
  {
    slug: "calcul-pension-alimentaire",
    sources: [
      { name: "Ministère de la Justice", url: "https://www.justice.fr/simulateurs/pension-alimentaire/bareme" },
      { name: "Service-public.fr", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F991" },
    ],
    baremes: ["Barème indicatif du ministère de la Justice", "Pourcentage du revenu selon le nombre d'enfants et le droit de visite", "Minimum vital : RSA personne seule (651,69 € depuis le 1er avril 2026)"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative basée sur le barème du ministère. Le juge aux affaires familiales fixe le montant définitif.",
  },

  // --- Fiscalité ---
  {
    slug: "simulateur-impot-revenu",
    sources: [
      { name: "Service-public.fr (barème)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1419" },
      { name: "Service-public.fr (quotient familial)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35127" },
    ],
    baremes: ["Barème progressif IR 2026 (revenus 2025, loi de finances pour 2026)", "Quotient familial (nombre de parts)"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative de l'impôt brut. Ne tient pas compte de la décote, du plafonnement du quotient familial, de la demi-part de parent isolé ni des réductions et crédits d'impôt.",
  },
  {
    slug: "calcul-tva",
    sources: [
      { name: "impôts.gouv.fr", url: "https://www.impots.gouv.fr/professionnel/tva" },
      { name: "Service-public.fr (taux de TVA)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/N13445" },
    ],
    baremes: ["Taux normal 20%", "Taux intermédiaire 10%", "Taux réduit 5,5%", "Taux super-réduit 2,1%"],
    lastUpdated: "2026-11-29",
    disclaimer: defaultDisclaimer,
  },
  {
    slug: "calcul-frais-kilometriques",
    sources: [
      { name: "Service-public.fr", url: "https://www.service-public.gouv.fr/particuliers/actualites/A14686" },
      { name: "BOFIP", url: "https://bofip.impots.gouv.fr/bofip/2185-PGP.html" },
    ],
    baremes: ["Barème kilométrique fiscal 2026 (revenus 2025, voitures)", "Barème motos/scooters", "Majoration +20% véhicules électriques", "Déduction forfaitaire 10 % : 509 € à 14 555 €"],
    lastUpdated: "2026-11-29",
    disclaimer: "Estimation indicative basée sur le barème fiscal officiel. À utiliser dans le cadre de la déclaration de frais réels.",
  },

  // --- Santé ---
  {
    slug: "calcul-imc",
    sources: [
      { name: "OMS", url: "https://www.who.int/fr/news-room/fact-sheets/detail/obesity-and-overweight" },
      { name: "Ameli.fr", url: "https://www.ameli.fr/assure/sante/themes/surpoids-obesite-adulte/calcul-imc-bilan-medical" },
    ],
    baremes: ["IMC = poids (kg) / taille² (m)", "Classification OMS : maigreur (< 18,5, sévère < 16), normal, surpoids, obésité"],
    lastUpdated: "2026-11-29",
    disclaimer: "Indicateur général. L'IMC ne tient pas compte de la masse musculaire, de l'ossature ou de la répartition des graisses. Consultez un professionnel de santé.",
  },
  {
    slug: "calcul-poids-ideal",
    sources: [
      { name: "OMS", url: "https://www.who.int/fr/news-room/fact-sheets/detail/obesity-and-overweight" },
    ],
    baremes: ["Formule de Lorentz", "Formule de Devine", "Formule de Creff", "Plage IMC normal (18,5-24,9)"],
    lastUpdated: "2025-06-01",
    disclaimer: "Estimation indicative. Le poids idéal est une notion relative qui dépend de nombreux facteurs individuels. Consultez un professionnel de santé.",
  },
  {
    slug: "calcul-img",
    sources: [
      { name: "Formule de Deurenberg (1991)", url: "https://pubmed.ncbi.nlm.nih.gov/2043597/" },
    ],
    baremes: ["IMG = 1,2 × IMC + 0,23 × âge − 10,8 × sexe − 5,4"],
    lastUpdated: "2025-06-01",
    disclaimer: "Estimation indicative basée sur une formule statistique. La mesure exacte de la masse grasse nécessite des outils médicaux (DEXA, impédancemétrie). Consultez un professionnel de santé.",
  },
  {
    slug: "calcul-calories",
    sources: [
      { name: "Formule Mifflin-St Jeor (1990)", url: "https://pubmed.ncbi.nlm.nih.gov/2305711/" },
      { name: "Ameli.fr", url: "https://www.ameli.fr/assure/sante/themes/alimentation/alimentation-adulte" },
    ],
    baremes: ["Métabolisme de base (Mifflin-St Jeor)", "Coefficients d'activité physique (NAP)"],
    lastUpdated: "2025-06-01",
    disclaimer: "Estimation indicative. Les besoins caloriques réels varient selon de nombreux facteurs individuels. Consultez un diététicien pour un suivi personnalisé.",
  },
  {
    slug: "calcul-date-accouchement",
    sources: [
      { name: "Ameli.fr", url: "https://www.ameli.fr/assure/sante/devenir-parent/grossesse/grossesse-en-bonne-sante/grossesse" },
      { name: "HAS", url: "https://www.has-sante.fr/upload/docs/application/pdf/declenchement_artificiel_du_travail-_synthese.pdf" },
    ],
    baremes: ["Règle de Naegele : DDR + 280 jours (40 semaines d'aménorrhée)", "En France, terme fixé par convention à 41 SA"],
    lastUpdated: "2025-06-01",
    disclaimer: "Estimation indicative. La date réelle d'accouchement peut varier de plusieurs semaines. Suivez les consultations prénatales avec votre médecin ou sage-femme.",
  },
  {
    slug: "calcul-ovulation",
    sources: [
      { name: "Ameli.fr", url: "https://www.ameli.fr/assure/sante/devenir-parent/concevoir-un-enfant/fertilite-infertilite-sterilite" },
    ],
    baremes: ["Ovulation estimée : durée du cycle − 14 jours", "Fenêtre de fertilité : J-5 à J+1 autour de l'ovulation"],
    lastUpdated: "2025-06-01",
    disclaimer: "Estimation indicative basée sur un cycle régulier. Ne constitue pas une méthode de contraception fiable. Consultez un professionnel de santé.",
  },

  // --- Quotidien ---
  {
    slug: "calcul-pourcentage",
    sources: [],
    baremes: ["Opérations mathématiques standard"],
    lastUpdated: "2026-11-29",
    disclaimer: defaultDisclaimer,
  },
  {
    slug: "conversion-unites",
    sources: [
      { name: "Bureau international des poids et mesures", url: "https://www.bipm.org/fr/" },
    ],
    baremes: ["Système international d'unités (SI)"],
    lastUpdated: "2026-11-29",
    disclaimer: defaultDisclaimer,
  },
  {
    slug: "calcul-age",
    sources: [],
    baremes: ["Calcul calendaire standard"],
    lastUpdated: "2025-06-01",
    disclaimer: defaultDisclaimer,
  },
  {
    slug: "calcul-duree-entre-dates",
    sources: [],
    baremes: ["Calcul calendaire standard", "Jours ouvrés (lundi-vendredi)"],
    lastUpdated: "2026-11-29",
    disclaimer: defaultDisclaimer,
  },

  // --- Auto & Transport ---
  {
    slug: "calcul-consommation-essence",
    sources: [],
    baremes: ["Consommation = (litres / distance) × 100"],
    lastUpdated: "2025-06-01",
    disclaimer: defaultDisclaimer,
  },
  {
    slug: "cout-km-voiture",
    sources: [
      { name: "Automobile Club Association", url: "https://www.automobile-club.org/budget-de-l-automobiliste" },
    ],
    baremes: ["Coûts moyens : carburant, assurance, entretien, décote, contrôle technique"],
    lastUpdated: "2026-01-10",
    disclaimer: "Estimation indicative basée sur des coûts moyens. Le coût réel dépend de votre véhicule, de votre utilisation et de votre région.",
  },
];

export function getToolSources(slug: string): ToolSource | undefined {
  return toolSources.find((s) => s.slug === slug);
}

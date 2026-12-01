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
      { name: "Service-public.fr — Vente d'un logement en copropriété", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2604" },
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
    slug: "estimateur-prime-activite",
    sources: [
      { name: "Service-public.fr — Prime d'activité (F2882)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2882" },
      { name: "Service-public.fr — RSA, forfait logement (F19778)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F19778" },
    ],
    baremes: [
      "Montants revalorisés le 1er avril 2026 (décret n° 2026-222 du 30 mars 2026)",
      "Montant forfaitaire 638,28 € ; 59,85 % des revenus d'activité ; bonification jusqu'à 240,63 €",
      "Forfait logement 76,59 € / 153,19 € / 189,57 € (12 %, 16 %, 16,5 % du montant forfaitaire)",
    ],
    lastUpdated: "2026-12-01",
    disclaimer: "Estimation indicative. Le montant exact est calculé par la CAF ou la MSA, qui prend en compte l'ensemble des ressources du foyer.",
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
    disclaimer: "Estimation indicative : barème 2026, plafonnement du quotient familial, demi-part de parent isolé et décote inclus. Les réductions et crédits d'impôt ne sont pas pris en compte.",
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
  // --- Nouveaux outils (29/11/2026) : emploi-famille ---
  {
    slug: "simulateur-conge-naissance",
    sources: [
      {
        name: "Service-public.fr — congé supplémentaire de naissance d'un salarié du privé (F39685)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39685",
      },
      {
        name: "ameli.fr — congé supplémentaire de naissance",
        url: "https://www.ameli.fr/assure/droits-demarches/famille/maternite-paternite-adoption/conge-supplementaire-naissance",
      },
      {
        name: "ameli.fr — congé supplémentaire de naissance : vos indemnités journalières",
        url: "https://www.ameli.fr/assure/remboursements/indemnites-journalieres-maladie-maternite-paternite/conge-supplementaire-naissance-indemnites-journalieres",
      },
      {
        name: "Service-public.fr — congé de paternité et d'accueil de l'enfant (F3156)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F3156",
      },
    ],
    baremes: [
      "70 % du salaire net le 1er mois, 60 % le 2e (LFSS 2026, congé ouvert depuis le 1er juillet 2026)",
      "Salaire net plafonné à 3 163,95 € (plafond de la Sécurité sociale 2026 : 4 005 € brut) ; IJ maximale 72,81 € puis 62,41 €",
      "Début au plus tard 9 mois après la naissance (31 mars 2027 pour les enfants nés du 1er janvier au 30 juin 2026)",
      "Prévenance de l'employeur : 1 mois, ou 15 jours à la suite immédiate du congé de paternité ou d'adoption",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative pour un salarié du secteur privé, avec les plafonds 2026. Le montant exact est calculé par la CPAM ou la MSA.",
  },
  {
    slug: "age-depart-retraite",
    sources: [
      {
        name: "Service-public.fr — âge de départ à la retraite (F14043)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043",
      },
      {
        name: "Service-public.fr — trimestres requis pour le taux plein (F35063)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35063",
      },
      {
        name: "Service-public.fr — décote de la retraite de base (F19666)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F19666",
      },
      {
        name: "Service-public.fr — montant de la retraite de base (F21552)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F21552",
      },
      {
        name: "Service-public.fr — suspension de la réforme des retraites (A18825)",
        url: "https://www.service-public.gouv.fr/particuliers/actualites/A18825",
      },
      {
        name: "Service-public.fr — retraite anticipée pour carrière longue (F13845)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13845",
      },
    ],
    baremes: [
      "Loi n° 2025-1403 du 30 décembre 2025 (LFSS 2026) : âges et durées pour les retraites prenant effet depuis le 1er septembre 2026",
      "Âge légal de 62 ans à 64 ans et 167 à 172 trimestres selon la date de naissance",
      "Taux plein automatique à 67 ans ; décote de 0,625 point par trimestre manquant, 20 trimestres au maximum",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative pour le régime général. Votre relevé de carrière sur info-retraite.fr fait foi ; la carrière longue n'est qu'indiquée.",
  },
  {
    slug: "calcul-indemnites-journalieres-arret-maladie",
    sources: [
      {
        name: "Service-public.fr — arrêt maladie : indemnités journalières du salarié (F3053)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F3053",
      },
      {
        name: "Service-public.fr — arrêt maladie : démarches du salarié (F303)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F303",
      },
      {
        name: "Service-public.fr — CSG et CRDS sur les revenus de remplacement (F2971)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2971",
      },
      {
        name: "Service-public.fr — durée des arrêts plafonnée au 1er septembre 2026 (A18962)",
        url: "https://www.service-public.gouv.fr/particuliers/actualites/A18962",
      },
      {
        name: "Service-public.fr — longs arrêts : indemnisation ramenée à 1 an (A19066)",
        url: "https://www.service-public.gouv.fr/particuliers/actualites/A19066",
      },
    ],
    baremes: [
      "IJ = 50 % de (3 derniers salaires bruts ÷ 91,25), salaire plafonné à 1,4 Smic (IJ maximale 42,97 € en 2026)",
      "Carence : 3 jours (Sécurité sociale), 7 jours (complément employeur)",
      "Complément employeur : 90 % puis 2/3 du brut, 30 à 90 jours par taux selon l'ancienneté",
      "CSG 6,2 % et CRDS 0,5 % sur les IJ brutes",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative pour un salarié mensualisé du régime général. La convention collective ou la prévoyance peuvent être plus favorables.",
  },
  {
    slug: "calcul-indemnite-conges-payes",
    sources: [
      {
        name: "Service-public.fr — congés payés du salarié du privé (F2258)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2258",
      },
      {
        name: "Service-public.fr — calcul de l'indemnité de congés payés (F33359)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F33359",
      },
      {
        name: "Service-public.fr — congés payés et arrêt maladie (F37482)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F37482",
      },
      {
        name: "Service-public.fr — absences prises en compte (F18260)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F18260",
      },
      {
        name: "Service-public.fr — congés payés en CDD (F2931)",
        url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2931",
      },
      {
        name: "Code du travail numérique — articles L3141-24 et L3141-28",
        url: "https://code.travail.gouv.fr/code-du-travail/l3141-24",
      },
    ],
    baremes: [
      "2,5 jours ouvrables par mois de travail effectif (30 par an) ; 2 jours par mois d'arrêt maladie non professionnelle (24 au plus)",
      "Indemnité la plus favorable entre 1/10e de la rémunération de référence et le maintien de salaire",
      "Maladie non professionnelle retenue à 80 % dans le dixième (loi n° 2024-364 du 22 avril 2024)",
      "Report de 15 mois des congés non pris pour cause de maladie",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative selon le Code du travail. La convention collective peut prévoir des jours supplémentaires ou une autre période de référence.",
  },
  // --- Nouveaux outils (29/11/2026) : immobilier-patrimoine ---
  {
    slug: "calcul-revision-loyer-irl",
    sources: [
      { name: "Service-public.fr — révision du loyer en cours de bail", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1311" },
      { name: "Insee — indice de référence des loyers (série métropole)", url: "https://www.insee.fr/fr/statistiques/serie/001515333" },
      { name: "Insee — IRL Corse", url: "https://www.insee.fr/fr/statistiques/serie/010760507" },
      { name: "Insee — IRL outre-mer (art. 73 de la Constitution)", url: "https://www.insee.fr/fr/statistiques/serie/010760509" },
      { name: "Ministère de la Transition écologique — gel des loyers des passoires énergétiques", url: "https://www.ecologie.gouv.fr/politiques-publiques/location-gel-loyers-passoires-energetiques" },
    ],
    baremes: [
      "IRL du 3e trimestre 2023 au 3e trimestre 2026 (dernier : 148,06, publié le 15/10/2026)",
      "Indices distincts métropole, Corse et outre-mer",
      "Gel des loyers F et G : baux depuis le 24/08/2022 (métropole), depuis le 01/07/2024 (outre-mer)",
      "Arrondi au centime le plus proche (loi du 6 juillet 1989, art. 17-1)",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Plafond légal de révision, à titre indicatif. Logements sociaux, conventionnés Anah et loi de 1948 : règles spécifiques. Mettre à jour la table à chaque publication trimestrielle de l'Insee.",
  },
  {
    slug: "simulateur-dpe-2027",
    sources: [
      { name: "Service-public.fr — diagnostic de performance énergétique", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F16096" },
      { name: "Ministère de la Transition écologique — communiqué du 31/08/2026", url: "https://www.ecologie.gouv.fr/presse/dpe-audits-energetiques-publication-larrete-abaissant-facteur-conversion-lelectricite-17-1er" },
      { name: "Légifrance — arrêté du 19 août 2026 (facteur de conversion 1,7)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054747079" },
      { name: "Légifrance — arrêté du 31 mars 2021 (annexes 3 et 5 : facteurs et seuils)", url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000043353335" },
      { name: "Ministère de la Transition écologique — décence énergétique et calendrier", url: "https://www.ecologie.gouv.fr/politiques-publiques/location-gel-loyers-passoires-energetiques" },
    ],
    baremes: [
      "Facteur de conversion de l'électricité : 2,3 (jusqu'au 31/12/2025), 1,9 (2026), 1,7 (dès le 01/01/2027) ; autres énergies : 1",
      "Seuils A à G : 70/110/180/250/330/420 kWh/m²/an et 6/11/30/50/70/100 kg CO₂/m²/an",
      "Seuils des surfaces de 40 m² ou moins (tableau de 8 à 40 m², interpolation linéaire)",
      "Seuils E et F relevés au-dessus de 800 m (zones H1b, H1c, H2d)",
      "Location interdite en métropole : G depuis 2025, F en 2028, E en 2034",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative pour un logement en France métropolitaine. Seul le DPE d'un diagnostiqueur certifié, ou l'attestation de nouvelle étiquette de l'Ademe, fait foi.",
  },
  {
    slug: "calcul-droits-succession",
    sources: [
      { name: "Service-public.fr — droits de succession selon le lien", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35794" },
      { name: "Service-public.fr — évaluation de la succession et calcul des droits", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14198" },
      { name: "Service-public.fr — droits de donation", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14203" },
      { name: "Service-public.fr — donations exonérées", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10203" },
      { name: "BOFiP — rappel des donations antérieures (art. 784 CGI)", url: "https://bofip.impots.gouv.fr/bofip/1767-PGP.html/identifiant=BOI-ENR-DMTG-10-50-50-20230711" },
      { name: "BOFiP — exonérations des donations (art. 790 G, 790 A bis)", url: "https://bofip.impots.gouv.fr/bofip/3362-PGP.html/identifiant=BOI-ENR-DMTG-20-20-20-20250904" },
      { name: "Légifrance — art. 790 A bis du CGI", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051203670" },
      { name: "impots.gouv.fr — donner sans droits", url: "https://www.impots.gouv.fr/particulier/questions/que-puis-je-donner-mes-enfants-petits-enfants-sans-avoir-payer-de-droits" },
    ],
    baremes: [
      "Barème en ligne directe de 5 % à 45 % (tranches 8 072, 12 109, 15 932, 552 324, 902 838, 1 805 677 €)",
      "Barème des donations entre époux et partenaires de Pacs",
      "Frères et sœurs : 35 % jusqu'à 24 430 €, 45 % au-delà ; 55 % jusqu'au 4e degré ; 60 % au-delà",
      "Abattements : 100 000 € (enfant, parent), 31 865 € et 5 310 € (petits et arrière-petits-enfants, donation), 80 724 € (époux, Pacs, donation), 15 932 €, 7 967 €, 1 594 €, handicap 159 325 €",
      "Rappel fiscal des donations de moins de 15 ans",
      "Dons familiaux de sommes d'argent : 31 865 € (art. 790 G) ; dons pour logement neuf ou rénovation énergétique : 100 000 € jusqu'au 31/12/2026 (art. 790 A bis)",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative. Non pris en compte : assurance vie, démembrement, exonérations propres à certains biens. Le notaire établit le calcul définitif.",
  },
  {
    slug: "simulateur-lmnp-micro-bic-reel",
    sources: [
      { name: "Service-public.fr — location meublée : régime fiscal", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32744" },
      { name: "BOFiP — seuils micro-BIC 2026 des locations meublées (ACTU-2025-00127)", url: "https://bofip.impots.gouv.fr/bofip/14765-PGP.html/ACTU-2025-00127" },
      { name: "impots.gouv.fr — location meublée", url: "https://www.impots.gouv.fr/particulier/location-meublee" },
      { name: "impots.gouv.fr — FAQ régime des locations meublées (03/2026)", url: "https://www.impots.gouv.fr/sites/default/files/media/1_metier/5_international/actualite/faq-lmnp-03_2026.pdf" },
      { name: "BOFiP — limite de déduction de l'amortissement (art. 39 C CGI)", url: "https://bofip.impots.gouv.fr/bofip/4527-PGP.html/identifiant=BOI-BIC-AMT-20-40-10-20-20170301" },
      { name: "BOFiP — location meublée, régime fiscal", url: "https://bofip.impots.gouv.fr/bofip/3610-PGP.html/identifiant=BOI-BIC-CHAMP-40-20-20240214" },
      { name: "Service-public.fr — prélèvements sociaux sur les revenus du patrimoine", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329" },
    ],
    baremes: [
      "Micro-BIC revenus 2025 : 77 700 € et 50 % (classique, tourisme classé, chambres d'hôtes), 15 000 € et 30 % (tourisme non classé)",
      "Micro-BIC revenus 2026 : 83 600 € et 50 %, 15 000 € et 30 % (tourisme non classé) ; abattement minimum 305 €",
      "Régime réel : amortissement limité aux loyers diminués des charges liées au bien, terrain non amortissable",
      "Prélèvements sociaux 18,6 % (CSG 10,6 %, CRDS 0,5 %, solidarité 7,5 %)",
      "Amortissements réintégrés dans la plus-value des ventes depuis le 15/02/2025",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative au taux marginal choisi ; durées d'amortissement et part du terrain sont des hypothèses à valider avec un expert-comptable.",
  },
  // --- Nouveaux outils (29/11/2026) : fiscalite ---
  {
    slug: "calcul-taux-prelevement-source",
    sources: [
      {
        name: "BOFiP — BOI-BAREME-000037 (grilles du taux par défaut au 1er mai 2026)",
        url: "https://bofip.impots.gouv.fr/bofip/11255-PGP.html/identifiant=BOI-BAREME-000037-20260706",
      },
      {
        name: "BOFiP — BOI-IR-PAS-20-20-30-10 (taux par défaut : situations, contrats courts)",
        url: "https://bofip.impots.gouv.fr/bofip/11252-PGP.html/identifiant=BOI-IR-PAS-20-20-30-10-20230626",
      },
      {
        name: "BOFiP — BOI-IR-PAS-20-20-30-20 (option pour le taux par défaut, complément)",
        url: "https://bofip.impots.gouv.fr/bofip/11253-PGP.html/identifiant=BOI-IR-PAS-20-20-30-20-20250507",
      },
      { name: "Service-public.fr — prélèvement à la source (F34009)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34009" },
      {
        name: "impots.gouv.fr — non-transmission du taux à l'employeur",
        url: "https://www.impots.gouv.fr/particulier/la-non-transmission-de-mon-taux-mon-employeur",
      },
    ],
    baremes: [
      "Grilles du taux par défaut au 1er mai 2026 (métropole ; Guadeloupe, Martinique, La Réunion ; Guyane, Mayotte)",
      "Abattement contrats courts : 766 € (versements depuis le 1er juin 2026)",
      "Complément de retenue : arrondi à l'euro, aucun versement sous 5 €",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative sur une base mensuelle. Le montant exact figure sur la fiche de paie ; l'impôt définitif est calculé après la déclaration de revenus.",
  },
  {
    slug: "simulateur-flat-tax-ou-bareme",
    sources: [
      { name: "Service-public.fr — prélèvements sociaux sur les revenus du patrimoine et de placements (F2329)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329" },
      { name: "Service-public.fr — plus-values sur valeurs mobilières (F21618)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F21618" },
      {
        name: "impots.gouv.fr — aide du simulateur 2026 : revenus de capitaux mobiliers",
        url: "https://simulateur-ir-ifi.impots.gouv.fr/calcul_impot/2026/aides/capitaux_mobiliers.htm",
      },
      {
        name: "impots.gouv.fr — abattement de 40 % sur les dividendes",
        url: "https://www.impots.gouv.fr/particulier/questions/mes-valeurs-mobilieres-ouvrent-elles-droit-abattement",
      },
      { name: "Service-public.fr — barème de l'impôt sur le revenu (F1419)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1419" },
    ],
    baremes: [
      "PFU : 12,8 % d'impôt + 18,6 % de prélèvements sociaux (revenus de 2026)",
      "Option barème (case 2OP) : abattement de 40 % sur les dividendes, CSG déductible de 6,8 %",
      "Barème progressif 2026 (revenus 2025), décote et quotient familial",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative. Barème des revenus 2025 appliqué aux revenus 2026 ; assurance vie, PEL, CEL, PEA, abattements pour durée de détention et contributions sur les hauts revenus non pris en compte.",
  },
  {
    slug: "seuil-franchise-tva-micro-entrepreneur",
    sources: [
      { name: "Entreprendre.service-public.fr — franchise en base de TVA (F21746)", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F21746" },
      {
        name: "BOFiP — BOI-TVA-DECLA-40-10-10 (seuils, activité mixte, entreprises nouvelles)",
        url: "https://bofip.impots.gouv.fr/bofip/849-PGP.html/identifiant=BOI-TVA-DECLA-40-10-10-20260701",
      },
      {
        name: "BOFiP — BOI-TVA-DECLA-40-10-20 (facturation, dépassement des seuils)",
        url: "https://bofip.impots.gouv.fr/bofip/1079-PGP.html/identifiant=BOI-TVA-DECLA-40-10-20-20260701",
      },
      {
        name: "BOFiP — BOI-RES-TVA-000253 (recodification de la TVA au 1er janvier 2027)",
        url: "https://bofip.impots.gouv.fr/bofip/14901-PGP.html/identifiant=BOI-RES-TVA-000253-20261007",
      },
      { name: "Entreprendre.service-public.fr — facturation électronique (A18953)", url: "https://entreprendre.service-public.gouv.fr/actualites/A18953" },
      {
        name: "Entreprendre.service-public.fr — se mettre en conformité (F39785, micro-entrepreneurs)",
        url: "https://entreprendre.service-public.gouv.fr/vosdroits/F39785?profil=micro-entrepreneur",
      },
    ],
    baremes: [
      "Seuils 2026 : 85 000 € / 93 500 € (ventes, hébergement) ; 37 500 € / 41 250 € (services)",
      "Année de création : plafonds × jours d'activité / 365",
      "Facture électronique : réception au 1er septembre 2026, émission au 1er septembre 2027 (micro-entreprises)",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative pour une entreprise établie en France. Avocats, auteurs et artistes-interprètes, franchise européenne et activités saisonnières non traités.",
  },
  // --- Nouveaux outils (29/11/2026) : auto-epargne ---
  {
    slug: "calcul-cout-carte-grise",
    sources: [
      { name: "Service-public.fr — coût du certificat d'immatriculation", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F19211" },
      { name: "Service-public.fr — tarif du cheval fiscal par région en 2026", url: "https://www.service-public.gouv.fr/particuliers/actualites/A18021" },
      { name: "Service-public.fr — malus CO2", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35947" },
      { name: "Service-public.fr — malus masse", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35950" },
      { name: "Service-public.fr — réduction famille nombreuse", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35951" },
      { name: "BOFiP — taxe régionale (BOI-AIS-MOB-10-20-30)", url: "https://bofip.impots.gouv.fr/bofip/13925-PGP.html" },
      { name: "Ministère de la Transition écologique — fiscalité des véhicules", url: "https://www.ecologie.gouv.fr/politiques-publiques/fiscalite-environnementale-relative-aux-vehicules" },
    ],
    baremes: [
      "Tarif du cheval fiscal de chaque région en vigueur au 29/11/2026 (Île-de-France : 54,95 € + majoration de 14 €)",
      "Demi-tarif des véhicules de 10 ans et plus (CIBS, art. L. 421-45), non cumulable",
      "Taxe fixe 11 € et redevance d'acheminement 2,76 €",
      "Malus CO2 2026 (WLTP) : de 50 € à 108 g/km à 80 000 € au-delà de 191 g/km ; barèmes 2021-2025 et décote pour les imports",
      "Malus masse 2026 : 10 à 30 € par kg à partir de 1 500 kg, réductions hybrides, plafond commun de 80 000 €",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative pour une voiture particulière immatriculée en 2026 par un particulier. Barèmes 2027 non intégrés. Le montant exact est celui calculé par l'ANTS lors de la démarche.",
  },
  {
    slug: "cout-recharge-voiture-electrique",
    sources: [
      { name: "CRE — délibération n° 2026-147 (tarifs réglementés au 1er août 2026)", url: "https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260715_2026-147_TRVE.pdf" },
      { name: "CRE — annexe B, barèmes du tarif Bleu", url: "https://www.cre.fr/fileadmin/Documents/Deliberations/2026/260715_2026-147_TRVE_Annexe_B.pdf" },
      { name: "CRE — communiqué du 16 juillet 2026 (accise 30,62 €/MWh)", url: "https://www.cre.fr/fileadmin/Documents/Communiques_de_presse/2026/260716_CP_TRVE_Aout_2026.pdf" },
      { name: "BOFiP — TVA sur l'électricité (BOI-RES-TVA-000209)", url: "https://bofip.impots.gouv.fr/bofip/14705-PGP.html" },
      { name: "Ministère de la Transition écologique — véhicules électriques", url: "https://www.ecologie.gouv.fr/politiques-publiques/developper-vehicules-electriques" },
      { name: "Service-public.fr — leasing social", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39711" },
    ],
    baremes: [
      "Tarif Bleu résidentiel HT au 01/08/2026 (Base, Heures creuses, Tempo), France métropolitaine continentale",
      "Prix TTC calculés : (prix HT + accise 3,062 c€/kWh) × 1,20",
      "Hypothèses modifiables : bornes publiques 0,45 €/kWh, bornes rapides 0,65 €/kWh, pertes de recharge 10 %",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Estimation indicative du coût de l'énergie, hors abonnement, installation et frais de stationnement. Les prix des bornes publiques varient selon l'opérateur.",
  },
  {
    slug: "calcul-interets-livret-a",
    sources: [
      { name: "Service-public.fr — Livret A", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2365" },
      { name: "Service-public.fr — LDDS", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2368" },
      { name: "Service-public.fr — LEP", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2367" },
      { name: "Service-public.fr — taux au 1er août 2026", url: "https://www.service-public.gouv.fr/particuliers/actualites/A15818" },
      { name: "Banque de France — cadre juridique de l'épargne réglementée (rapport 2025)", url: "https://www.banque-france.fr/fr/system/files/2026-07/ER2025_A4_Cadre-juridique.pdf" },
      { name: "Banque de France — communiqué du 15 janvier 2025", url: "https://www.banque-france.fr/system/files/2025-01/Communique-de-presse_2025-01-15_LEP-et-livret%20A.pdf" },
    ],
    baremes: [
      "Livret A et LDDS : 3 % jusqu'au 31/01/2025, 2,4 % au 01/02/2025, 1,7 % au 01/08/2025, 1,5 % au 01/02/2026, 1,7 % au 01/08/2026",
      "LEP : 4 % jusqu'au 31/01/2025, 3,5 % au 01/02/2025, 2,7 % au 01/08/2025, 2,5 % au 01/02/2026 et au 01/08/2026",
      "Règle des quinzaines (dates de valeur des dépôts et retraits), capitalisation au 31 décembre",
      "Plafonds : Livret A 22 950 €, LDDS 12 000 €, LEP 10 000 €",
    ],
    lastUpdated: "2026-11-29",
    disclaimer:
      "Calcul indicatif. Les intérêts sont arrondis au centime au 31 décembre ; l'arrondi de votre banque peut différer de quelques centimes.",
  },
];

export function getToolSources(slug: string): ToolSource | undefined {
  return toolSources.find((s) => s.slug === slug);
}

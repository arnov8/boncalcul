export interface OutilMeta {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  categorie: string;
  icon: string;
  keywords: string[];
}

export const categories = [
  { id: "finance", label: "Finance & Immobilier", icon: "coins" },
  { id: "emploi", label: "Emploi & Juridique", icon: "briefcase" },
  { id: "immobilier", label: "Immobilier avancé", icon: "building-bank" },
  { id: "quotidien", label: "Vie quotidienne", icon: "home" },
  { id: "auto", label: "Auto & Transport", icon: "car" },
  { id: "sante", label: "Santé & Bien-être", icon: "heartbeat" },
] as const;

export const outils: OutilMeta[] = [
  {
    slug: "simulateur-pret-immobilier",
    title: "Simulateur de prêt immobilier gratuit — Calculez vos mensualités",
    shortTitle: "Prêt immobilier",
    description:
      "Calculez vos mensualités de prêt immobilier, le coût total du crédit et le tableau d'amortissement. Simulateur gratuit et instantané.",
    categorie: "finance",
    icon: "home",
    keywords: [
      "simulateur prêt immobilier",
      "calcul mensualité",
      "crédit immobilier",
      "tableau amortissement",
    ],
  },
  {
    slug: "calcul-salaire-brut-net",
    title: "Calcul salaire brut net 2026 — Convertisseur instantané",
    shortTitle: "Salaire brut / net",
    description:
      "Convertissez votre salaire brut en net (et inversement) en un clic. Taux de charges actualisés 2026 pour cadre et non-cadre.",
    categorie: "finance",
    icon: "currency-euro",
    keywords: [
      "calcul salaire brut net",
      "convertisseur salaire",
      "salaire net",
      "charges sociales",
    ],
  },
  {
    slug: "calcul-frais-de-notaire",
    title: "Calcul frais de notaire 2026 — Estimation gratuite",
    shortTitle: "Frais de notaire",
    description:
      "Estimez les frais de notaire pour votre achat immobilier. Calcul détaillé selon le type de bien (ancien ou neuf) et le département.",
    categorie: "finance",
    icon: "clipboard-list",
    keywords: [
      "frais de notaire",
      "calcul frais notaire",
      "achat immobilier",
      "droits de mutation",
    ],
  },
  {
    slug: "calcul-tva",
    title: "Calcul TVA — Convertisseur HT ↔ TTC instantané",
    shortTitle: "Calcul TVA",
    description:
      "Convertissez un montant HT en TTC (et inversement) avec tous les taux de TVA français : 20%, 10%, 5.5%, 2.1%.",
    categorie: "finance",
    icon: "receipt",
    keywords: ["calcul TVA", "HT TTC", "taux TVA", "convertisseur TVA"],
  },
  {
    slug: "calcul-imc",
    title: "Calcul IMC — Indice de masse corporelle gratuit",
    shortTitle: "Calcul IMC",
    description:
      "Calculez votre Indice de Masse Corporelle (IMC) et découvrez dans quelle catégorie vous vous situez. Interprétation selon l'OMS.",
    categorie: "sante",
    icon: "scale",
    keywords: [
      "calcul IMC",
      "indice masse corporelle",
      "poids idéal",
      "IMC adulte",
    ],
  },
  {
    slug: "calcul-capacite-emprunt",
    title: "Calcul capacité d'emprunt 2026 — Simulateur gratuit",
    shortTitle: "Capacité d'emprunt",
    description:
      "Calculez votre capacité d'emprunt immobilier en fonction de vos revenus, charges et du taux d'intérêt. Règle des 35% HCSF appliquée.",
    categorie: "finance",
    icon: "building-bank",
    keywords: [
      "capacité d'emprunt",
      "calcul emprunt",
      "combien emprunter",
      "taux endettement",
    ],
  },
  {
    slug: "calcul-pourcentage",
    title: "Calcul pourcentage — Calculateur en ligne gratuit",
    shortTitle: "Calcul pourcentage",
    description:
      "Calculez un pourcentage facilement : X% d'un nombre, proportion, variation en pourcentage. Trois modes de calcul instantanés.",
    categorie: "quotidien",
    icon: "hash",
    keywords: [
      "calcul pourcentage",
      "calculer pourcentage",
      "pourcentage en ligne",
      "variation pourcentage",
    ],
  },
  {
    slug: "calcul-interets-composes",
    title: "Calcul intérêts composés — Simulateur d'épargne gratuit",
    shortTitle: "Intérêts composés",
    description:
      "Simulez la croissance de votre épargne grâce aux intérêts composés. Capital initial, versements mensuels et tableau d'évolution année par année.",
    categorie: "finance",
    icon: "trending-up",
    keywords: [
      "intérêts composés",
      "simulateur épargne",
      "calcul placement",
      "rendement épargne",
    ],
  },
  {
    slug: "simulateur-impot-revenu",
    title: "Simulateur impôt sur le revenu 2026 — Calcul gratuit",
    shortTitle: "Impôt sur le revenu",
    description:
      "Estimez votre impôt sur le revenu 2026 avec le barème progressif, le quotient familial et le détail par tranche. Simulateur gratuit et instantané.",
    categorie: "finance",
    icon: "building-columns",
    keywords: [
      "simulateur impôt",
      "calcul impôt revenu",
      "barème impôt 2026",
      "quotient familial",
    ],
  },
  {
    slug: "calcul-indemnites-licenciement",
    title: "Calcul indemnité de licenciement 2026 — Simulateur gratuit",
    shortTitle: "Indemnités licenciement",
    description:
      "Calculez votre indemnité légale de licenciement ou de rupture conventionnelle en fonction de votre salaire et ancienneté.",
    categorie: "finance",
    icon: "file-text",
    keywords: [
      "indemnité licenciement",
      "calcul indemnité",
      "rupture conventionnelle",
      "indemnité légale",
    ],
  },
  // --- Batch 3 : Emploi & Juridique ---
  {
    slug: "simulateur-chomage-are",
    title: "Simulateur allocation chômage (ARE) 2026 — Calcul gratuit",
    shortTitle: "Allocation chômage (ARE)",
    description:
      "Estimez le montant de votre allocation chômage (ARE) en fonction de votre salaire brut et de votre durée d'emploi. Calcul gratuit.",
    categorie: "emploi",
    icon: "umbrella",
    keywords: [
      "allocation chômage",
      "calcul ARE",
      "indemnité chômage",
      "Pôle emploi",
    ],
  },
  {
    slug: "cout-salarie-employeur",
    title: "Coût d'un salarié pour l'employeur 2026 — Simulateur gratuit",
    shortTitle: "Coût salarié employeur",
    description:
      "Calculez le coût total d'un salarié pour l'employeur : salaire brut, charges patronales, mutuelle et taxes. Simulateur 2026.",
    categorie: "emploi",
    icon: "users",
    keywords: [
      "coût salarié employeur",
      "charges patronales",
      "coût embauche",
      "super brut",
    ],
  },
  {
    slug: "calcul-pension-alimentaire",
    title: "Calcul pension alimentaire 2026 — Estimation gratuite",
    shortTitle: "Pension alimentaire",
    description:
      "Estimez le montant indicatif de la pension alimentaire selon le barème du ministère de la Justice, vos revenus et le nombre d'enfants.",
    categorie: "emploi",
    icon: "gavel",
    keywords: [
      "calcul pension alimentaire",
      "barème pension",
      "divorce pension",
      "garde enfant",
    ],
  },
  {
    slug: "calcul-heures-supplementaires",
    title: "Calcul heures supplémentaires 2026 — Simulateur gratuit",
    shortTitle: "Heures supplémentaires",
    description:
      "Calculez la rémunération de vos heures supplémentaires avec les majorations légales de 25% et 50%. Brut et net estimés.",
    categorie: "emploi",
    icon: "clock",
    keywords: [
      "heures supplémentaires",
      "majoration heures sup",
      "calcul heures sup",
      "25% 50%",
    ],
  },
  {
    slug: "simulateur-smic",
    title: "SMIC 2026 — Simulateur horaire, mensuel, annuel",
    shortTitle: "SMIC 2026",
    description:
      "Consultez le SMIC 2026 horaire, mensuel et annuel (brut et net). Simulez le salaire pour un temps partiel.",
    categorie: "emploi",
    icon: "wallet",
    keywords: [
      "SMIC 2026",
      "SMIC horaire",
      "SMIC mensuel",
      "SMIC net",
    ],
  },
  // --- Batch 6 : Immobilier avancé ---
  {
    slug: "calcul-rentabilite-locative",
    title: "Calcul rentabilité locative — Simulateur gratuit",
    shortTitle: "Rentabilité locative",
    description:
      "Calculez la rentabilité brute, nette et nette-nette de votre investissement locatif. Simulateur gratuit et détaillé.",
    categorie: "immobilier",
    icon: "pig",
    keywords: [
      "rentabilité locative",
      "rendement locatif",
      "investissement immobilier",
      "rendement brut net",
    ],
  },
  {
    slug: "calcul-plus-value-immobiliere",
    title: "Calcul plus-value immobilière 2026 — Simulateur gratuit",
    shortTitle: "Plus-value immobilière",
    description:
      "Calculez la plus-value imposable et l'impôt lors de la vente d'un bien immobilier. Abattements pour durée de détention inclus.",
    categorie: "immobilier",
    icon: "trending-up",
    keywords: [
      "plus-value immobilière",
      "impôt plus-value",
      "abattement durée détention",
      "vente bien immobilier",
    ],
  },
  {
    slug: "calcul-surface-carrez",
    title: "Calcul surface Carrez — Calculateur gratuit",
    shortTitle: "Surface Carrez",
    description:
      "Calculez la surface Carrez de votre bien immobilier pièce par pièce. Hauteur sous plafond minimale de 1,80 m appliquée.",
    categorie: "immobilier",
    icon: "ruler",
    keywords: [
      "surface Carrez",
      "loi Carrez",
      "calcul surface",
      "mesurage Carrez",
    ],
  },
  {
    slug: "simulateur-credit-consommation",
    title: "Simulateur crédit consommation — Calcul mensualités gratuit",
    shortTitle: "Crédit consommation",
    description:
      "Simulez votre crédit à la consommation : mensualités, coût total et TAEG. Comparaison des durées et taux.",
    categorie: "immobilier",
    icon: "credit-card",
    keywords: [
      "crédit consommation",
      "simulateur prêt personnel",
      "mensualité crédit",
      "TAEG",
    ],
  },
  {
    slug: "simulateur-rachat-credit",
    title: "Simulateur rachat de crédit 2026 — Estimation gratuite",
    shortTitle: "Rachat de crédit",
    description:
      "Estimez les économies d'un rachat de crédit : nouvelle mensualité, durée, coût total et économie réalisée.",
    categorie: "immobilier",
    icon: "refresh",
    keywords: [
      "rachat de crédit",
      "regroupement crédit",
      "renégociation prêt",
      "simulation rachat",
    ],
  },
  // --- Batch 4 : Quotidien & Pratique ---
  {
    slug: "conversion-unites",
    title: "Conversion d'unités — Convertisseur en ligne gratuit",
    shortTitle: "Conversion d'unités",
    description:
      "Convertissez instantanément entre les unités de longueur, masse, volume, température, surface et vitesse.",
    categorie: "quotidien",
    icon: "ruler",
    keywords: [
      "conversion unités",
      "convertisseur",
      "mètres pieds",
      "kg livres",
    ],
  },
  {
    slug: "calcul-age",
    title: "Calculer son âge exact — Calculateur en ligne gratuit",
    shortTitle: "Calcul d'âge",
    description:
      "Calculez votre âge exact en années, mois, jours, semaines et heures. Découvrez votre jour de naissance et signe astrologique.",
    categorie: "quotidien",
    icon: "cake",
    keywords: [
      "calculer son âge",
      "âge exact",
      "date de naissance",
      "nombre de jours",
    ],
  },
  {
    slug: "calcul-duree-entre-dates",
    title: "Calcul jours entre deux dates — Calculateur gratuit",
    shortTitle: "Durée entre dates",
    description:
      "Calculez le nombre de jours, semaines, mois entre deux dates. Jours ouvrés et week-ends inclus.",
    categorie: "quotidien",
    icon: "calendar",
    keywords: [
      "jours entre deux dates",
      "durée entre dates",
      "nombre de jours",
      "jours ouvrés",
    ],
  },
  {
    slug: "calcul-consommation-essence",
    title: "Calcul consommation essence — Calculateur gratuit",
    shortTitle: "Consommation essence",
    description:
      "Calculez votre consommation de carburant en L/100km et estimez le coût d'un trajet en fonction de la distance et du prix au litre.",
    categorie: "auto",
    icon: "gas-station",
    keywords: [
      "consommation essence",
      "L/100km",
      "coût trajet",
      "consommation carburant",
    ],
  },
  {
    slug: "cout-km-voiture",
    title: "Coût au kilomètre voiture — Calculateur gratuit",
    shortTitle: "Coût au km",
    description:
      "Calculez le coût réel au kilomètre de votre voiture : carburant, assurance, entretien, décote et contrôle technique.",
    categorie: "auto",
    icon: "car",
    keywords: [
      "coût km voiture",
      "prix kilomètre",
      "budget voiture",
      "coût automobile",
    ],
  },
  // --- Batch 5 : Santé & Bien-être ---
  {
    slug: "calcul-date-accouchement",
    title: "Calcul date d'accouchement — Date prévue gratuit",
    shortTitle: "Date d'accouchement",
    description:
      "Calculez votre date prévue d'accouchement à partir de la date de vos dernières règles ou de la date de conception.",
    categorie: "sante",
    icon: "baby-carriage",
    keywords: [
      "date accouchement",
      "DPA",
      "semaines grossesse",
      "date prévue",
    ],
  },
  {
    slug: "calcul-calories",
    title: "Calcul calories par jour — Besoins caloriques gratuit",
    shortTitle: "Besoins caloriques",
    description:
      "Calculez vos besoins caloriques journaliers selon votre âge, sexe, taille, poids et niveau d'activité. Formule Mifflin-St Jeor.",
    categorie: "sante",
    icon: "apple",
    keywords: [
      "calcul calories",
      "besoins caloriques",
      "TDEE",
      "métabolisme de base",
    ],
  },
  {
    slug: "calcul-poids-ideal",
    title: "Calcul poids idéal — Estimez votre poids de forme",
    shortTitle: "Poids idéal",
    description:
      "Estimez votre poids idéal avec 4 formules reconnues : Lorentz, Devine, Creff et plage IMC. Résultats comparés.",
    categorie: "sante",
    icon: "barbell",
    keywords: [
      "poids idéal",
      "calcul poids",
      "poids de forme",
      "formule Lorentz",
    ],
  },
  {
    slug: "calcul-img",
    title: "Calcul IMG — Indice de masse grasse en ligne",
    shortTitle: "Masse grasse (IMG)",
    description:
      "Calculez votre indice de masse grasse (IMG) avec la formule de Deurenberg. Interprétation par sexe et catégorie.",
    categorie: "sante",
    icon: "chart-bar",
    keywords: [
      "calcul IMG",
      "indice masse grasse",
      "taux graisse corporelle",
      "Deurenberg",
    ],
  },
  {
    slug: "calcul-ovulation",
    title: "Calcul ovulation — Calculez votre période fertile",
    shortTitle: "Calcul ovulation",
    description:
      "Calculez votre date d'ovulation et votre fenêtre de fertilité à partir de la date de vos dernières règles et la durée de votre cycle.",
    categorie: "sante",
    icon: "flower",
    keywords: [
      "calcul ovulation",
      "période fertile",
      "cycle menstruel",
      "fenêtre fertilité",
    ],
  },
  // --- Nouveaux outils ---
  {
    slug: "simulateur-retraite",
    title: "Simulateur retraite 2026 — Estimez votre pension gratuit",
    shortTitle: "Simulateur retraite",
    description:
      "Estimez le montant de votre future pension de retraite en fonction de votre salaire, durée de cotisation et âge de départ.",
    categorie: "emploi",
    icon: "beach",
    keywords: [
      "simulateur retraite",
      "pension retraite",
      "calcul retraite",
      "âge départ retraite",
    ],
  },
  {
    slug: "simulateur-ptz-2026",
    title: "Simulateur PTZ 2026 — Calculez votre Prêt à Taux Zéro",
    shortTitle: "Prêt à Taux Zéro (PTZ)",
    description:
      "Calculez votre éligibilité et le montant de votre Prêt à Taux Zéro 2026 selon votre zone, revenus et composition du foyer.",
    categorie: "immobilier",
    icon: "key",
    keywords: [
      "PTZ 2026",
      "prêt taux zéro",
      "primo-accédant",
      "aide achat immobilier",
    ],
  },
  {
    slug: "simulateur-apl",
    title: "Simulateur APL 2026 — Estimez votre aide au logement",
    shortTitle: "Aide au logement (APL)",
    description:
      "Estimez le montant de votre APL selon votre loyer, vos revenus, votre zone et la composition de votre foyer.",
    categorie: "quotidien",
    icon: "home-dollar",
    keywords: [
      "APL",
      "aide au logement",
      "CAF",
      "allocation logement",
    ],
  },
  {
    slug: "estimateur-prime-activite",
    title: "Estimateur de prime d'activité 2026 — Montant mensuel CAF",
    shortTitle: "Prime d'activité",
    description:
      "Estimez le montant de votre prime d'activité selon votre salaire net, votre situation familiale et votre aide au logement. Montants en vigueur depuis le 1er avril 2026.",
    categorie: "emploi",
    icon: "wallet",
    keywords: [
      "prime d'activité",
      "estimateur prime d'activité",
      "montant prime d'activité 2026",
      "prime d'activité CAF",
    ],
  },
  {
    slug: "calcul-charges-micro-entrepreneur",
    title: "Calcul charges micro-entrepreneur 2026 — Simulateur gratuit",
    shortTitle: "Charges micro-entrepreneur",
    description:
      "Calculez vos charges sociales, CFP et revenu net en micro-entreprise. Taux 2026, ACRE et versement libératoire inclus.",
    categorie: "emploi",
    icon: "receipt-2",
    keywords: [
      "micro-entrepreneur",
      "auto-entrepreneur",
      "charges sociales",
      "URSSAF",
    ],
  },
  {
    slug: "simulateur-rupture-conventionnelle",
    title: "Simulateur rupture conventionnelle 2026 — Calcul indemnité gratuit",
    shortTitle: "Rupture conventionnelle",
    description:
      "Calculez votre indemnité de rupture conventionnelle et estimez vos droits au chômage (ARE). Simulateur gratuit 2026.",
    categorie: "emploi",
    icon: "handshake",
    keywords: [
      "rupture conventionnelle",
      "indemnité rupture",
      "chômage ARE",
      "négociation départ",
    ],
  },
  {
    slug: "calcul-frais-kilometriques",
    title: "Calcul frais kilométriques 2026 — Barème fiscal gratuit",
    shortTitle: "Frais kilométriques",
    description:
      "Calculez vos frais kilométriques déductibles avec le barème fiscal 2026. Voitures, motos, véhicules électriques (+20%).",
    categorie: "auto",
    icon: "road",
    keywords: [
      "frais kilométriques",
      "barème km",
      "indemnités kilométriques",
      "frais réels impôts",
    ],
  },
  // --- Nouveaux outils (29/11/2026) : emploi-famille ---
  {
    slug: "simulateur-conge-naissance",
    title: "Simulateur congé de naissance 2026 — Dates, délai et indemnité",
    shortTitle: "Congé de naissance",
    description:
      "Congé supplémentaire de naissance : période où le prendre, date limite pour prévenir l'employeur et indemnité de la CPAM (70 % puis 60 % du salaire net).",
    categorie: "emploi",
    icon: "baby-bottle",
    keywords: [
      "congé de naissance",
      "congé supplémentaire de naissance",
      "indemnité congé de naissance",
      "congé de naissance fractionné",
      "LFSS 2026",
    ],
  },
  {
    slug: "age-depart-retraite",
    title: "Âge de départ à la retraite 2026 — Calcul selon votre date de naissance",
    shortTitle: "Âge de départ à la retraite",
    description:
      "Âge légal, trimestres requis, taux plein et décote selon votre date de naissance, après la suspension de la réforme des retraites.",
    categorie: "emploi",
    icon: "hourglass",
    keywords: [
      "âge de départ à la retraite",
      "âge légal retraite",
      "trimestres taux plein",
      "suspension réforme retraites",
      "décote retraite",
    ],
  },
  {
    slug: "calcul-indemnites-journalieres-arret-maladie",
    title: "Calcul des indemnités journalières maladie 2026 — Arrêt de travail",
    shortTitle: "Indemnités journalières maladie",
    description:
      "Indemnités journalières d'arrêt maladie : salaire journalier de base, plafond, 3 jours de carence, net après CSG-CRDS et complément de l'employeur.",
    categorie: "emploi",
    icon: "stethoscope",
    keywords: [
      "indemnités journalières",
      "arrêt maladie",
      "IJ maladie",
      "jours de carence",
      "complément employeur",
    ],
  },
  {
    slug: "calcul-indemnite-conges-payes",
    title: "Calcul indemnité de congés payés 2026 — Dixième ou maintien de salaire",
    shortTitle: "Indemnité de congés payés",
    description:
      "Jours de congés acquis (arrêt maladie compris), règle du dixième ou maintien de salaire, indemnité compensatrice de fin de contrat et report de 15 mois.",
    categorie: "emploi",
    icon: "sun",
    keywords: [
      "indemnité congés payés",
      "règle du dixième",
      "maintien de salaire",
      "indemnité compensatrice de congés payés",
      "congés payés arrêt maladie",
    ],
  },
  // --- Nouveaux outils (29/11/2026) : immobilier-patrimoine ---
  {
    slug: "calcul-revision-loyer-irl",
    title: "Révision de loyer IRL 2026 — Calcul du loyer révisé maximum",
    shortTitle: "Révision de loyer (IRL)",
    description:
      "Loyer révisé maximum avec l'IRL de l'Insee (148,06 au 3e trimestre 2026) : métropole, Corse ou outre-mer, gel des loyers des logements F et G.",
    categorie: "immobilier",
    icon: "home-stats",
    keywords: [
      "révision loyer",
      "calcul révision loyer IRL",
      "indice de référence des loyers",
      "IRL 3e trimestre 2026",
      "gel des loyers DPE F G",
      "augmentation loyer",
    ],
  },
  {
    slug: "simulateur-dpe-2027",
    title: "Simulateur DPE 2027 — Nouvelle étiquette avec le coefficient 1,7",
    shortTitle: "DPE 2027",
    description:
      "Recalcul indicatif de l'étiquette DPE avec l'électricité comptée 1,7 au 1er janvier 2027 : double seuil énergie et climat, petites surfaces, calendrier de location.",
    categorie: "immobilier",
    icon: "home-eco",
    keywords: [
      "simulateur DPE 2027",
      "DPE coefficient 1,7",
      "nouveau calcul DPE",
      "étiquette DPE",
      "passoire thermique",
      "DPE petite surface",
    ],
  },
  {
    slug: "calcul-droits-succession",
    title: "Calcul des droits de succession et de donation 2026 — Simulateur gratuit",
    shortTitle: "Droits de succession",
    description:
      "Droits de succession ou de donation selon le lien de parenté : abattements, barème par tranches, handicap, rappel des donations de moins de 15 ans, dons d'argent exonérés.",
    categorie: "finance",
    icon: "file-certificate",
    keywords: [
      "calcul droits de succession",
      "simulateur droits de succession",
      "droits de donation",
      "abattement succession enfant",
      "succession frère sœur",
      "don familial somme d'argent",
    ],
  },
  {
    slug: "simulateur-lmnp-micro-bic-reel",
    title: "Simulateur LMNP 2026 — Micro-BIC ou régime réel, lequel choisir ?",
    shortTitle: "LMNP micro-BIC ou réel",
    description:
      "Location meublée : micro-BIC (50 % ou 30 %) ou régime réel avec amortissement, revenus 2025 et 2026, impôt à votre TMI et prélèvements sociaux de 18,6 %.",
    categorie: "immobilier",
    icon: "bed",
    keywords: [
      "simulateur LMNP",
      "LMNP micro-BIC ou réel",
      "location meublée impôt",
      "micro-BIC 2026",
      "amortissement LMNP",
      "meublé de tourisme non classé",
    ],
  },
  // --- Nouveaux outils (29/11/2026) : fiscalite ---
  {
    slug: "calcul-taux-prelevement-source",
    title: "Taux de prélèvement à la source 2026 — Calcul du taux neutre",
    shortTitle: "Taux de prélèvement à la source",
    description:
      "Taux neutre du prélèvement à la source (grille au 1er mai 2026, métropole et outre-mer) ou taux personnalisé : impôt prélevé, net après impôt et complément à verser.",
    categorie: "finance",
    icon: "wallet",
    keywords: [
      "taux prélèvement à la source",
      "taux neutre 2026",
      "grille taux neutre",
      "taux non personnalisé",
      "net après impôt",
    ],
  },
  {
    slug: "simulateur-flat-tax-ou-bareme",
    title: "Flat tax ou barème 2026 — Simulateur PFU 31,4 % ou option 2OP",
    shortTitle: "Flat tax ou barème",
    description:
      "Dividendes, intérêts, plus-values : comparez le PFU (12,8 % + 18,6 %) et l'option pour le barème avec l'abattement de 40 % et la CSG déductible.",
    categorie: "finance",
    icon: "scale",
    keywords: [
      "flat tax ou barème",
      "PFU 2026",
      "option barème 2OP",
      "abattement 40 % dividendes",
      "CSG déductible",
    ],
  },
  {
    slug: "seuil-franchise-tva-micro-entrepreneur",
    title: "Seuil de franchise de TVA 2026 micro-entrepreneur — Simulateur",
    shortTitle: "Franchise de TVA",
    description:
      "Franchise en base de TVA 2026 : seuils de 37 500 € / 41 250 € et 85 000 € / 93 500 €, prorata de la première année, activité mixte, mention de facture et facture électronique.",
    categorie: "emploi",
    icon: "receipt",
    keywords: [
      "seuil franchise TVA 2026",
      "franchise en base TVA",
      "seuil TVA auto-entrepreneur",
      "TVA non applicable article 293 B",
      "facturation électronique micro-entreprise",
    ],
  },
  // --- Nouveaux outils (29/11/2026) : auto-epargne ---
  {
    slug: "calcul-cout-carte-grise",
    title: "Calcul du coût de la carte grise 2026 — Taxe régionale et malus",
    shortTitle: "Coût de la carte grise",
    description:
      "Prix du certificat d'immatriculation en 2026 : cheval fiscal de chaque région, taxe fixe, redevance, malus CO2 et malus au poids, pour un véhicule neuf, d'occasion ou importé.",
    categorie: "auto",
    icon: "car",
    keywords: [
      "prix carte grise 2026",
      "calcul carte grise",
      "prix cheval fiscal 2026",
      "malus écologique 2026",
      "malus au poids",
      "carte grise voiture électrique",
    ],
  },
  {
    slug: "cout-recharge-voiture-electrique",
    title: "Coût de recharge d'une voiture électrique — Prix aux 100 km et par an",
    shortTitle: "Coût de recharge électrique",
    description:
      "Coût de la recharge à domicile (tarif réglementé Base, Heures creuses, Tempo au 1er août 2026), sur borne publique ou rapide, aux 100 km et par an, comparé à une voiture thermique.",
    categorie: "auto",
    icon: "bolt",
    keywords: [
      "coût recharge voiture électrique",
      "prix recharge voiture électrique",
      "coût 100 km électrique",
      "recharge heures creuses",
      "tempo voiture électrique",
    ],
  },
  {
    slug: "calcul-interets-livret-a",
    title: "Calcul des intérêts du Livret A, LDDS et LEP — Règle des quinzaines",
    shortTitle: "Intérêts du Livret A",
    description:
      "Intérêts du Livret A, du LDDS ou du LEP en 2025 et 2026 avec vos versements et retraits datés : règle des quinzaines, changements de taux, capitalisation au 31 décembre.",
    categorie: "finance",
    icon: "pig",
    keywords: [
      "calcul intérêts livret A",
      "intérêts livret A 2026",
      "règle des quinzaines",
      "taux livret A 2026",
      "calcul intérêts LEP",
      "calcul intérêts LDDS",
    ],
  },
];

export function getOutil(slug: string) {
  return outils.find((o) => o.slug === slug);
}

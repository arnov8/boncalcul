// Server-side calculation functions (pure, no React state)

export function fmtEur(n: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(n));
}

export function fmtEurDec(n: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

export function fmtNum(n: number): string {
  return new Intl.NumberFormat('fr-FR').format(n);
}

// ─── TVA ──────────────────────────────────────────────────────────────────────
export function calculerTVA(ht: number, taux: number) {
  const tva = ht * (taux / 100);
  const ttc = ht + tva;
  return { ht, tva, ttc, taux };
}

// ─── Salaire brut/net ─────────────────────────────────────────────────────────
export function calculerSalaire(brutMensuel: number, statut: 'non-cadre' | 'cadre') {
  // Taux moyens 2026, part salariale de mutuelle comprise (cf. simulateur URSSAF : écart cadre / non-cadre ≈ 0,2 point)
  const charges = statut === 'cadre' ? 0.222 : 0.22;
  const netMensuel = brutMensuel * (1 - charges);
  return {
    brutMensuel,
    netMensuel,
    brutAnnuel: brutMensuel * 12,
    netAnnuel: netMensuel * 12,
    charges,
    totalChargesMensuel: brutMensuel - netMensuel,
  };
}

// ─── Simulateur prêt immobilier ───────────────────────────────────────────────
export function calculerPret(
  montant: number,
  dureeAns: number,
  tauxPct: number = 3.5,
  tauxAssurancePct: number = 0.34,
) {
  const t = tauxPct / 100;
  const ta = tauxAssurancePct / 100;
  const nbMois = dureeAns * 12;
  const mensuel = t / 12;
  // M = C * (t/12) / (1 - (1 + t/12)^(-n*12))
  const mensualite = (montant * mensuel) / (1 - Math.pow(1 + mensuel, -nbMois));
  const mensualiteAssurance = (montant * ta) / 12;
  const mensualiteTotale = mensualite + mensualiteAssurance;
  const coutTotalCredit = mensualite * nbMois - montant;
  const coutTotalAssurance = mensualiteAssurance * nbMois;
  return {
    montant,
    dureeAns,
    tauxPct,
    nbMois,
    mensualite,
    mensualiteAssurance,
    mensualiteTotale,
    coutTotalCredit,
    coutTotalAssurance,
    montantTotalRembourse: mensualiteTotale * nbMois,
  };
}

// ─── Frais de notaire ─────────────────────────────────────────────────────────
// Émoluments proportionnels de vente, montants HT (art. A444-91 du code de commerce,
// tarif reconduit jusqu'au 29/02/2028 par l'arrêté du 25/02/2026). TVA 20 % en métropole.
export const NOTAIRE_TVA_EMOLUMENTS = 0.2;
// Taxe départementale : 5 % dans 89 départements au 1er juin 2026 (grille DGFiP),
// 4,50 % dans 11 départements et pour les primo-accédants, 3,80 % dans l'Indre.
export const NOTAIRE_TAUX_DEPT_DEFAULT = 5;
export const NOTAIRE_TAUX_COMMUNE = 0.012; // taxe communale 1,20 % (CGI art. 1584)
export const NOTAIRE_FRAIS_ASSIETTE = 0.0237; // 2,37 % de la part départementale (CGI art. 1647 V)
export const NOTAIRE_TAUX_NEUF = 0.00715; // taxe de publicité foncière 0,70 % + frais d'assiette 2,14 %
export const NOTAIRE_TAUX_CSI = 0.001; // contribution de sécurité immobilière 0,10 %, minimum 15 €

function calculerEmoluments(prix: number): number {
  if (prix <= 6500) return prix * 0.0387;
  if (prix <= 17000) return 6500 * 0.0387 + (prix - 6500) * 0.01596;
  if (prix <= 60000)
    return (
      6500 * 0.0387 + (17000 - 6500) * 0.01596 + (prix - 17000) * 0.01064
    );
  return (
    6500 * 0.0387 +
    (17000 - 6500) * 0.01596 +
    (60000 - 17000) * 0.01064 +
    (prix - 60000) * 0.00799
  );
}

export function calculerNotaire(
  prix: number,
  type: 'ancien' | 'neuf',
  tauxDept: number = NOTAIRE_TAUX_DEPT_DEFAULT,
) {
  const emolumentsHT = calculerEmoluments(prix);
  const emoluments = emolumentsHT * (1 + NOTAIRE_TVA_EMOLUMENTS);
  const droits =
    type === 'neuf'
      ? prix * NOTAIRE_TAUX_NEUF
      : prix * ((tauxDept / 100) * (1 + NOTAIRE_FRAIS_ASSIETTE) + NOTAIRE_TAUX_COMMUNE);
  const csi = Math.max(prix * NOTAIRE_TAUX_CSI, 15);
  const fraisDivers = type === 'ancien' ? 1200 : 1000;
  const totalFrais = droits + emoluments + csi + fraisDivers;
  return {
    prix,
    type,
    droits,
    emolumentsHT,
    emoluments,
    csi,
    fraisDivers,
    totalFrais,
    prixTotal: prix + totalFrais,
    pourcentage: (totalFrais / prix) * 100,
  };
}

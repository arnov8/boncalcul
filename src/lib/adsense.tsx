"use client";

import { useEffect } from "react";

/**
 * Emplacements publicitaires AdSense.
 *
 * Ezoic (refusé en août 2026) a été retiré le 29/11/2026 : ses scripts bloquaient
 * l'affichage, renvoyaient « Monetization not allowed for site » (403) sur chaque
 * page et son bandeau de consentement floutait tout le site à la première visite.
 *
 * Tant que le compte AdSense n'est pas validé, les annonces sont placées
 * automatiquement par le script AdSense du <head> (annonces automatiques).
 * Pour un bloc manuel : créer l'unité dans AdSense et reporter son identifiant
 * numérique ci-dessous — les emplacements sans identifiant n'affichent rien
 * (pas de trou blanc dans la page).
 */
const ADSENSE_CLIENT_ID = "ca-pub-3309542681536044";

const AD_SLOTS: Record<string, string | undefined> = {
  "home-after-hero": undefined,
  "home-after-tools": undefined,
  "home-after-faq": undefined,
  "hub-after-hero": undefined,
  "hub-bottom": undefined,
  "tool-after-result": undefined,
  "tool-after-faq": undefined,
  "tool-bottom": undefined,
};

export function AdBanner({
  slot,
  format = "auto",
  className = "",
}: {
  slot: string;
  format?: string;
  className?: string;
}) {
  const adSlot = AD_SLOTS[slot];

  useEffect(() => {
    if (!adSlot) return;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch {}
  }, [adSlot]);

  if (!adSlot) return null;

  return (
    <ins
      className={`adsbygoogle ${className}`}
      style={{ display: "block" }}
      data-ad-client={ADSENSE_CLIENT_ID}
      data-ad-slot={adSlot}
      data-ad-format={format}
      data-full-width-responsive="true"
    />
  );
}

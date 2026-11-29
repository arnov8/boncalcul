"use client";

/**
 * Consentement cookies — simple, gratuit, conforme aux recommandations de la CNIL.
 * (Fichier identique sur BonCalcul et BonneDemarche ; seul GA_ID change, passé en prop.)
 *
 * - Rien ne trace avant un choix : Google Analytics n'est chargé qu'après « Accepter » ;
 *   les demandes d'annonces AdSense restent en pause (pauseAdRequests = 1, posé dans
 *   le <head> AVANT le script AdSense) tant que le visiteur n'a pas accepté.
 * - « Refuser » est aussi simple qu'« Accepter » (deux boutons de même taille).
 * - Choix conservé 13 mois (accord) / 6 mois (refus), puis redemandé.
 * - Modifiable à tout moment : lien « Gérer les cookies » du pied de page
 *   (événement « site:open-consent »).
 */

import { useEffect, useState, useSyncExternalStore } from "react";
import Script from "next/script";
import Link from "next/link";

type Choice = "accepted" | "refused";
const KEY = "consent-v1";
const MONTH = 30 * 864e5;

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}
function read(): Choice | "unset" {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return "unset";
    const { v, t } = JSON.parse(raw) as { v: Choice; t: number };
    const max = v === "accepted" ? 13 * MONTH : 6 * MONTH;
    if ((v === "accepted" || v === "refused") && Date.now() - t < max) return v;
  } catch {}
  return "unset";
}
function save(v: Choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() }));
    localStorage.removeItem("cookie-consent"); // ancien bandeau (sans effet réel) : on redemande proprement
  } catch {}
  notify();
}

type AdsQueue = unknown[] & { pauseAdRequests?: number };
declare global {
  interface Window {
    adsbygoogle?: AdsQueue;
  }
}

/** Ouvre le bandeau depuis n'importe où (lien du pied de page, page Confidentialité). */
export function openConsent() {
  window.dispatchEvent(new Event("site:open-consent"));
}

export function ConsentLink({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openConsent} className={className}>
      Gérer les cookies
    </button>
  );
}

export default function ConsentManager({ gaId }: { gaId: string }) {
  const choice = useSyncExternalStore(subscribe, read, () => "pending" as const);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const onOpen = () => setReopened(true);
    window.addEventListener("site:open-consent", onOpen);
    return () => window.removeEventListener("site:open-consent", onOpen);
  }, []);

  // Publicités : on lève la pause seulement après accord ; on la remet en cas de retrait.
  useEffect(() => {
    if (choice === "pending") return;
    const q = (window.adsbygoogle = window.adsbygoogle || ([] as AdsQueue));
    q.pauseAdRequests = choice === "accepted" ? 0 : 1;
    (window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = choice !== "accepted";
    if (choice === "refused") {
      // Retrait du consentement : Google Analytics coupé (ligne ci-dessus), cookies effacés
      const host = location.hostname.replace(/^www\./, "");
      for (const c of document.cookie.split(";")) {
        const name = c.split("=")[0].trim();
        if (/^_ga/.test(name)) {
          for (const d of ["", `; domain=.${host}`, `; domain=${location.hostname}`]) {
            document.cookie = `${name}=; Max-Age=0; path=/${d}`;
          }
        }
      }
    }
  }, [choice, gaId]);

  const show = choice === "unset" || (reopened && choice !== "pending");
  const decide = (v: Choice) => {
    save(v);
    setReopened(false);
  };

  return (
    <>
      {choice === "accepted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window['ga-disable-${gaId}']=false;gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}

      {show && (
        <div className="consent" role="dialog" aria-modal="false" aria-labelledby="consent-title" aria-describedby="consent-text">
          <p id="consent-title" className="text-[15px] font-semibold text-ink">
            Vos choix de cookies
          </p>
          <p id="consent-text" className="mt-1.5 text-[14px] leading-relaxed text-ink-2">
            Avec votre accord, nous mesurons l&apos;audience (Google Analytics) et affichons des publicités (Google
            AdSense), qui utilisent des cookies. Vous pouvez changer d&apos;avis à tout moment en bas de page.{" "}
            <Link href="/confidentialite" className="font-medium text-brand-2 underline underline-offset-2">
              En savoir plus
            </Link>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" className="btn btn-sm !h-10 bg-white text-ink !border-[rgba(15,23,42,0.22)] hover:!border-[rgba(15,23,42,0.4)]" onClick={() => decide("refused")}>
              Refuser
            </button>
            <button type="button" className="btn btn-ink btn-sm !h-10" onClick={() => decide("accepted")}>
              Accepter
            </button>
          </div>
        </div>
      )}
    </>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConsentManager from "@/components/ConsentManager";
import { JsonLd } from "@/lib/jsonld";

const GA_ID = "G-1SRYNGFWJE";

// Inter auto-hébergée par Next (aucun appel à Google Fonts côté visiteur),
// police de repli ajustée pour éviter tout décalage au chargement.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  themeColor: "#f6f7fb",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.boncalcul.fr"),
  title: {
    default: "BonCalcul.fr — Outils de calcul gratuits en ligne",
    template: "%s | BonCalcul.fr",
  },
  description:
    "Simulateurs et calculateurs gratuits : prêt immobilier, salaire brut/net, frais de notaire, TVA, IMC et plus. Résultats instantanés, sans inscription.",
  keywords: [
    "calculateur en ligne",
    "simulateur gratuit",
    "calcul prêt immobilier",
    "salaire brut net",
    "frais de notaire",
    "calcul TVA",
    "calcul IMC",
  ],
  authors: [{ name: "BonCalcul.fr" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://www.boncalcul.fr",
    siteName: "BonCalcul.fr",
    title: "BonCalcul.fr — Outils de calcul gratuits en ligne",
    description:
      "Simulateurs et calculateurs gratuits pour le quotidien. Résultats instantanés.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BonCalcul.fr — Outils de calcul gratuits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BonCalcul.fr — Outils de calcul gratuits en ligne",
    description:
      "Simulateurs et calculateurs gratuits pour le quotidien. Résultats instantanés.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.boncalcul.fr" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BonCalcul.fr",
    url: "https://www.boncalcul.fr",
    description:
      "Outils de calcul et simulateurs gratuits en ligne pour le quotidien.",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.boncalcul.fr/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="fr" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <JsonLd data={websiteJsonLd} />
        {/* AdSense : demandes d'annonces EN PAUSE tant que le visiteur n'a pas accepté
            (levée par ConsentManager). Doit précéder le script AdSense. */}
        <script dangerouslySetInnerHTML={{ __html: "(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1;" }} />
        {/* AdSense — script natif dans le head pour détection par les bots */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3309542681536044"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ConsentManager gaId={GA_ID} />
      </body>
    </html>
  );
}

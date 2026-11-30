import type { Metadata } from "next";
import Link from "next/link";
import SeuilFranchiseTVA from "./SeuilFranchiseTVA";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const SLUG = "seuil-franchise-tva-micro-entrepreneur";
const URL = `https://www.boncalcul.fr/outils/${SLUG}`;

export const metadata: Metadata = {
  title: "Seuil de franchise de TVA 2026 micro-entrepreneur — Simulateur",
  description:
    "Franchise en base de TVA 2026 : 37 500 € / 41 250 € (services), 85 000 € / 93 500 € (ventes). Vérifiez votre situation, le prorata de la 1re année, l'activité mixte, la mention de facture et le calendrier de la facture électronique.",
  keywords: [
    "seuil franchise TVA 2026",
    "franchise en base de TVA micro-entrepreneur",
    "seuil TVA auto-entrepreneur",
    "37 500 € TVA",
    "85 000 € TVA",
    "seuil majoré TVA",
    "dépassement seuil TVA",
    "TVA non applicable article 293 B du CGI",
    "prorata franchise TVA création",
    "facturation électronique micro-entreprise",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "Seuil de franchise de TVA 2026 — Simulateur micro-entrepreneur | BonCalcul.fr",
    description:
      "Franchise maintenue, sortie au 1er janvier ou TVA dès le dépassement : votre situation selon votre chiffre d'affaires et votre date de début.",
    url: URL,
    type: "website",
    images: [{ url: `https://www.boncalcul.fr/api/og?slug=${SLUG}`, width: 1200, height: 630, alt: "Seuil de franchise de TVA — BonCalcul.fr" }],
  },
};

const faqQuestions = [
  {
    question: "Quels sont les seuils de franchise en base de TVA en 2026 ?",
    answer:
      "Pour les ventes de marchandises, la restauration sur place et l'hébergement : 85 000 € de chiffre d'affaires l'année précédente et 93 500 € l'année en cours. Pour les prestations de services et les professions libérales (hors avocats) : 37 500 € et 41 250 €. Ces seuils sont inchangés en 2026 : le seuil unique de 25 000 € prévu par la loi de finances pour 2025 a été abandonné.",
  },
  {
    question: "Que se passe-t-il si je dépasse le seuil de base mais pas le seuil majoré ?",
    answer:
      "Vous gardez la franchise jusqu'au 31 décembre et vous facturez la TVA à partir du 1er janvier suivant. Exemple officiel : un prestataire qui a réalisé 24 000 € en 2025 puis 38 500 € en 2026 reste en franchise toute l'année 2026, mais plus en 2027.",
  },
  {
    question: "Et si je dépasse le seuil majoré en cours d'année ?",
    answer:
      "La franchise cesse le jour même du dépassement, et non plus au premier jour du mois. Les opérations réalisées à partir de cette date sont soumises à la TVA : vous émettez des factures rectificatives pour vos clients professionnels, vous prévenez votre service des impôts des entreprises et vous demandez un numéro de TVA intracommunautaire. Vous pouvez alors déduire la TVA de vos achats professionnels.",
  },
  {
    question: "Comment calculer les seuils la première année ?",
    answer:
      "Les seuils sont réduits à proportion des jours d'activité sur 365. Pour une activité démarrée le 12 juin (203 jours), la franchise s'applique l'année de création tant que le chiffre d'affaires ne dépasse pas 52 001 € en vente ou 22 942 € en services. Pour la garder l'année suivante, il ne faut pas dépasser 47 274 € ou 20 856 € sur la première année.",
  },
  {
    question: "Quels seuils pour une activité mixte (vente et services) ?",
    answer:
      "Deux conditions cumulatives : le chiffre d'affaires total ne doit pas dépasser 85 000 € (93 500 € en cours d'année) et la part des prestations de services ne doit pas dépasser 37 500 € (41 250 €). Un artisan du bâtiment qui fournit les matériaux de ses chantiers relève de ce régime mixte.",
  },
  {
    question: "Quelle mention indiquer sur mes factures en franchise ?",
    answer:
      "« TVA non applicable, article 293 B du CGI » sur chaque facture ou note d'honoraires, sans aucun montant de TVA. Sans cette mention, vous vous exposez à un redressement en cas de contrôle ; si vous faites figurer de la TVA, vous la devez. La TVA passe dans le code des impositions sur les biens et services au 1er janvier 2027, mais les renvois au CGI restent admis sur les factures jusqu'au 30 juin 2028.",
  },
  {
    question: "La facturation électronique concerne-t-elle les micro-entrepreneurs en franchise ?",
    answer:
      "Oui. Depuis le 1er septembre 2026, toute entreprise doit être en mesure de recevoir des factures électroniques. L'obligation d'émettre des factures électroniques pour les ventes à d'autres entreprises établies en France s'applique aux micro-entreprises à partir du 1er septembre 2027, y compris en franchise en base. Les ventes aux particuliers et à l'étranger donnent lieu à une transmission de données (e-reporting).",
  },
  {
    question: "Peut-on renoncer à la franchise et facturer la TVA ?",
    answer:
      "Oui, par une option écrite auprès du service des impôts des entreprises. Elle prend effet le premier jour du mois où elle est déclarée et vaut deux années civiles, reconduites tacitement : une option déposée le 4 juillet 2026 s'applique du 1er juillet 2026 au 31 décembre 2027. Elle peut être intéressante quand on investit ou que l'on a beaucoup d'achats grevés de TVA.",
  },
];

export default function PageSeuilFranchiseTVA() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur du seuil de franchise de TVA 2026",
          description:
            "Franchise en base de TVA du micro-entrepreneur : seuils 2026, prorata de la première année, activité mixte, mention de facture et facture électronique.",
          url: URL,
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug={SLUG}
        title={<>Seuil de franchise de TVA 2026 : où en êtes-vous ?</>}
        lead={
          <>
            Saisissez votre activité et votre chiffre d&apos;affaires : franchise maintenue, sortie au 1er janvier ou TVA dès le
            dépassement, avec le prorata de la première année, la mention à porter sur vos factures et le calendrier de la
            facture électronique.
          </>
        }
      />

      <section className="mx-auto max-w-3xl px-4 py-10">
        <SeuilFranchiseTVA />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug={SLUG} />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur la franchise de TVA</>} />

      <div className="mx-auto max-w-5xl px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="display t-md mb-10 text-center">La franchise en base de TVA, mode d&apos;emploi</h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Deux seuils, deux effets</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Le <strong>seuil de base</strong> (37 500 € pour les services, 85 000 € pour les ventes) se regarde sur
              l&apos;année précédente : s&apos;il n&apos;a pas été dépassé, la franchise s&apos;applique au 1er janvier. Le{" "}
              <strong>seuil majoré</strong> (41 250 € ou 93 500 €) se surveille en cours d&apos;année : le franchir fait perdre
              la franchise le jour même. Exemple de l&apos;administration : une entreprise d&apos;entretien d&apos;espaces verts
              qui a réalisé 35 000 € en 2025 est en franchise au 1er janvier 2026. Si elle termine 2026 entre 37 500 € et
              41 250 €, elle garde la franchise toute l&apos;année mais la perd au 1er janvier 2027 ; au-delà de 41 250 €, elle
              facture la TVA dès le dépassement. Les seuils s&apos;entendent hors taxe et s&apos;apprécient par année civile.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Quel chiffre d&apos;affaires compter ?</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Le chiffre d&apos;affaires de référence est celui des opérations imposables en France, hors TVA. Les ventes
              de marchandises, la restauration sur place et l&apos;hébergement hôtelier relèvent des seuils de 85 000 € et
              93 500 €. Les autres prestations, y compris la location d&apos;emplacements de camping et les travaux réalisés
              sans fourniture des matériaux, relèvent des seuils de 37 500 € et 41 250 €. Les cessions de biens
              d&apos;investissement ne comptent pas. Les avocats, d&apos;une part, et les auteurs et artistes-interprètes,
              d&apos;autre part, ont des seuils propres : 50 000 € et 55 000 € pour leur activité réglementée ou leurs œuvres et
              droits, 35 000 € et 38 500 € pour leurs autres activités.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">La première année : un prorata</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              L&apos;année du démarrage, les plafonds sont multipliés par le nombre de jours d&apos;activité, puis divisés par
              365. Un prestataire qui s&apos;installe le 14 mai dispose de 232 jours : ses seuils deviennent 23 836 € (base) et
              26 219 € (majoré). Autre lecture, celle de la fiche officielle : on ramène le chiffre d&apos;affaires à une année
              pleine. 27 000 € réalisés du 14 mai au 31 décembre 2025 équivalent à 42 478 € sur douze mois : c&apos;est
              au-dessus de 41 250 €, la franchise est perdue pour 2026. La deuxième année, les seuils ne sont plus ajustés. Ce
              prorata ne s&apos;applique pas aux activités saisonnières ou intermittentes.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Activité mixte : la double condition</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Si vous vendez des biens et des services, la franchise exige que le <strong>chiffre d&apos;affaires total</strong>{" "}
              reste sous 85 000 € <strong>et</strong> que la part des <strong>services</strong> reste sous 37 500 €. Avec
              70 000 € de chiffre d&apos;affaires dont 30 000 € de services, la franchise s&apos;applique ; avec 70 000 € dont
              40 000 € de services, elle est perdue, alors même que le total est loin de 85 000 €. Les artisans du bâtiment qui
              fournissent les matériaux de leurs chantiers sont traités comme une activité mixte : distinguez bien les deux
              parts dans votre livre de recettes et sur vos factures.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Après la sortie de la franchise</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Vous facturez la TVA, vous déposez des déclarations de TVA et vous récupérez celle de vos achats
              professionnels, ainsi que celle des stocks et des immobilisations en cours d&apos;utilisation au moment du
              passage. Vos prix deviennent hors taxe : un prestataire qui facturait 1 000 € à des particuliers doit soit
              passer à 1 200 € toutes taxes comprises au taux normal de 20 % (1 085 € en Guadeloupe, en Martinique et à La
              Réunion, où le taux normal est de 8,5 % ; pas de TVA en Guyane ni à Mayotte), soit absorber la TVA. Le{" "}
              <Link href="/outils/calcul-tva" className="font-medium text-blue-600 hover:underline">
                calculateur de TVA
              </Link>{" "}
              convertit vos tarifs, et le{" "}
              <Link href="/outils/calcul-charges-micro-entrepreneur" className="font-medium text-blue-600 hover:underline">
                calcul des charges de micro-entrepreneur
              </Link>{" "}
              vérifie l&apos;autre plafond, celui du régime micro (83 600 € ou 203 100 €), distinct de celui de la TVA.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Facture électronique : le calendrier</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Depuis le <strong>1er septembre 2026</strong>, toutes les entreprises doivent pouvoir recevoir des factures
              électroniques. Les grandes entreprises et les entreprises de taille intermédiaire les émettent déjà ; les PME et
              les micro-entreprises, franchise en base comprise, devront le faire à partir du{" "}
              <strong>1er septembre 2027</strong> pour leurs ventes à d&apos;autres entreprises établies en France, via une
              plateforme agréée. Les ventes aux particuliers et à l&apos;étranger restent hors facture électronique, mais leurs
              données sont transmises à l&apos;administration. BonneDémarche explique{" "}
              <a
                href="https://www.bonnedemarche.fr/demarches/facturation-electronique"
                className="font-medium text-blue-600 hover:underline"
                target="_blank"
                rel="noopener"
              >
                comment s&apos;équiper pour la facture électronique
              </a>{" "}
              et{" "}
              <a
                href="https://www.bonnedemarche.fr/demarches/creer-micro-entreprise"
                className="font-medium text-blue-600 hover:underline"
                target="_blank"
                rel="noopener"
              >
                comment créer sa micro-entreprise
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-8">
        <AdBanner slot="tool-bottom" format="horizontal" />
      </div>
    </>
  );
}

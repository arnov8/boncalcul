import type { Metadata } from "next";
import Link from "next/link";
import CalculTauxPAS from "./CalculTauxPAS";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const SLUG = "calcul-taux-prelevement-source";
const URL = `https://www.boncalcul.fr/outils/${SLUG}`;

export const metadata: Metadata = {
  title: "Taux de prélèvement à la source 2026 — Calcul du taux neutre",
  description:
    "Calculez le taux neutre du prélèvement à la source (grille en vigueur depuis le 1er mai 2026, métropole, Antilles, Réunion, Guyane, Mayotte), l'impôt prélevé, le net après impôt et le complément à verser.",
  keywords: [
    "taux prélèvement à la source",
    "taux neutre 2026",
    "grille taux neutre",
    "taux non personnalisé",
    "taux par défaut prélèvement à la source",
    "calcul prélèvement à la source",
    "net après impôt",
    "taux neutre Martinique",
    "taux neutre Réunion",
    "complément de retenue à la source",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "Taux de prélèvement à la source 2026 — Calcul du taux neutre | BonCalcul.fr",
    description:
      "Grille du taux neutre au 1er mai 2026 appliquée à votre net imposable : taux, impôt prélevé, net après impôt, complément à verser.",
    url: URL,
    type: "website",
    images: [{ url: `https://www.boncalcul.fr/api/og?slug=${SLUG}`, width: 1200, height: 630, alt: "Taux de prélèvement à la source — BonCalcul.fr" }],
  },
};

const faqQuestions = [
  {
    question: "Qu'est-ce que le taux neutre du prélèvement à la source ?",
    answer:
      "C'est le taux par défaut (ou « non personnalisé ») que l'employeur, la caisse de retraite ou France Travail applique quand l'administration fiscale ne lui a transmis aucun taux pour vous. Il ne dépend que du montant net imposable versé dans le mois et de votre domicile (métropole, Guadeloupe-Martinique-La Réunion, Guyane-Mayotte). Il va de 0 % à 43 % et ignore votre situation de famille et vos autres revenus.",
  },
  {
    question: "Quand le taux neutre est-il appliqué ?",
    answer:
      "Dans trois cas : vous n'avez jamais déposé de déclaration de revenus (premier emploi, arrivée en France) ; le taux n'a pas encore été transmis au nouvel employeur, en général pour la première paie, ou un taux transmis a expiré ; vous avez choisi de ne pas communiquer votre taux personnalisé à votre employeur. Il est aussi obligatoire pour les revenus d'un enfant ou d'une personne rattachée au foyer fiscal de ses parents.",
  },
  {
    question: "Quelle est la grille du taux neutre en 2026 ?",
    answer:
      "Depuis le 1er mai 2026, en métropole, le taux est de 0 % pour une base mensuelle inférieure à 1 635 €, 0,5 % de 1 635 € à moins de 1 698 €, 1,3 % jusqu'à 1 807 €, 2,1 % jusqu'à 1 928 €, 2,9 % jusqu'à 2 060 €, 3,5 % jusqu'à 2 170 €, 4,1 % jusqu'à 2 315 €, 5,3 % jusqu'à 2 738 €, 7,5 % jusqu'à 3 135 €, puis il monte par paliers jusqu'à 43 % à partir de 55 558 €. Les seuils sont plus élevés en Guadeloupe, Martinique et à La Réunion (0 % sous 1 875 €) et en Guyane et à Mayotte (0 % sous 2 008 €).",
  },
  {
    question: "Le taux neutre s'applique-t-il seulement à la part qui dépasse un seuil ?",
    answer:
      "Non. Contrairement au barème de l'impôt, le taux de la grille s'applique à la totalité de la base du mois. En métropole, 2 737 € de net imposable donnent 5,3 %, soit 145,06 € prélevés ; 2 738 € donnent 7,5 %, soit 205,35 €. Cet effet de seuil n'est pas définitif : l'impôt réel est recalculé après la déclaration de revenus.",
  },
  {
    question: "Que se passe-t-il si je choisis de ne pas transmettre mon taux à mon employeur ?",
    answer:
      "L'employeur applique le taux neutre. Si celui-ci retient moins que votre taux personnalisé, vous devez verser vous-même la différence chaque mois dans votre espace impots.gouv.fr, au plus tard le dernier jour du mois suivant le versement du salaire. Le complément est arrondi à l'euro le plus proche et rien n'est dû s'il est inférieur à 5 €. S'il retient davantage, l'excédent vous est remboursé l'été suivant.",
  },
  {
    question: "Comment fonctionne l'abattement pour les contrats courts ?",
    answer:
      "Pour un CDD ou une mission d'intérim dont le terme initial ne dépasse pas deux mois, sans taux transmis, l'employeur retire de la base la moitié du SMIC net imposable mensuel, soit 766 € pour les salaires versés depuis le 1er juin 2026, puis applique la grille mensuelle à la base réduite. L'abattement ne joue que sur les deux premiers mois du contrat, même s'il est renouvelé.",
  },
  {
    question: "Le taux neutre change-t-il le montant final de mon impôt ?",
    answer:
      "Non. Le prélèvement à la source n'est qu'un acompte. L'impôt définitif est calculé l'année suivante sur la déclaration de revenus : si l'on vous a trop prélevé, l'administration vous rembourse l'été suivant ; si l'on ne vous a pas assez prélevé, il vous reste un solde à payer.",
  },
];

export default function PageTauxPrelevementSource() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Calcul du taux de prélèvement à la source 2026",
          description:
            "Taux neutre du prélèvement à la source selon la grille en vigueur depuis le 1er mai 2026, impôt prélevé, net après impôt et complément à verser.",
          url: URL,
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug={SLUG}
        title={<>Taux de prélèvement à la source 2026</>}
        lead={
          <>
            Appliquez la grille officielle du taux neutre (en vigueur depuis le 1er mai 2026) ou votre taux personnalisé à votre
            net imposable : taux, impôt prélevé, net après impôt et, si vous avez opté pour le taux neutre, complément à verser.
          </>
        }
      />

      <section className="mx-auto max-w-3xl px-4 py-10">
        <CalculTauxPAS />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug={SLUG} />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le taux de prélèvement à la source</>} />

      <div className="mx-auto max-w-5xl px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="display t-md mb-10 text-center">Comprendre le taux neutre</h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Taux personnalisé, individualisé ou neutre</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Après votre déclaration de revenus, l&apos;administration calcule un <strong>taux personnalisé</strong> pour le
              foyer et le transmet à vos employeurs et caisses ; il change chaque année en septembre. Un couple marié ou pacsé
              reçoit automatiquement des <strong>taux individualisés</strong>, qui tiennent compte de l&apos;écart de revenus
              entre les deux. Le <strong>taux neutre</strong>, lui, est un taux de secours : il ne connaît ni votre famille, ni
              vos autres revenus, seulement le montant du mois. C&apos;est pourquoi il s&apos;applique au premier salaire, chez un
              nouvel employeur avant la réception du taux, aux enfants rattachés au foyer de leurs parents, ou quand vous refusez
              que votre taux soit communiqué.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Lire la grille : un taux unique sur tout le montant</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              La base est le <strong>net imposable du mois</strong> (salaire, primes, avantages en nature du même versement),
              pas le net à payer. On cherche la tranche, puis on applique son taux à toute la base. En métropole :
              2 500 € donnent 5,3 %, soit <strong>132,50 €</strong> ; 1 634 € donnent 0 € ; 1 635 €, pile sur la borne,
              donnent déjà 0,5 % (8,18 €), car chaque tranche commence à « supérieure ou égale à ». Un euro de plus peut coûter
              cher sur la fiche de paie : 2 737 € → 145,06 € prélevés, 2 738 € → 205,35 €. L&apos;écart est rattrapé lors du
              calcul de l&apos;impôt définitif.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Trois grilles selon le domicile</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              La loi prévoit une grille pour la métropole (et les non-résidents), une pour la Guadeloupe, la Martinique et
              La Réunion, une pour la Guyane et Mayotte ; les seuils d&apos;outre-mer sont plus hauts. Pour 2 500 € de net imposable par mois : <strong>5,3 %</strong> (132,50 €) en métropole ou hors
              de France, <strong>2,9 %</strong> (72,50 €) en Guadeloupe, Martinique et à La Réunion, <strong>2,1 %</strong>{" "}
              (52,50 €) en Guyane et à Mayotte. Le taux zéro s&apos;applique sous 1 635 €, 1 875 € et 2 008 € respectivement.
              Le taux maximal de 43 % est atteint à partir de 55 558 €, 60 893 € et 64 341 €.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">CDD et intérim de moins de deux mois</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Pour un contrat dont le terme initial n&apos;excède pas deux mois (décompte de date à date : du 15 janvier au
              14 mars inclus, oui ; jusqu&apos;au 15 mars, non), l&apos;employeur sans taux transmis retire{" "}
              <strong>766 €</strong> de la base pendant les deux premiers mois. Exemple : 2 500 € de net imposable → base
              de 1 734 € → taux de 1,3 % → <strong>22,54 €</strong> prélevés au lieu de 132,50 €. Pour ces contrats, la grille
              mensuelle s&apos;applique toujours telle quelle, même pour une paie de quelques jours. Les 766 € correspondent à la
              moitié du SMIC net imposable du 1er juin 2026 et évoluent avec le SMIC.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Opter pour le taux neutre : le complément</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Vous pouvez ne pas révéler votre taux à votre employeur, mais l&apos;impôt reste dû. Si le taux neutre retient
              moins que votre taux personnalisé, vous versez la différence chaque mois. Exemple : 2 500 € de net imposable,
              taux personnalisé de 7,4 % → 185 € dus, 132,50 € retenus par l&apos;employeur, <strong>53 €</strong> de
              complément (52,50 € arrondis à l&apos;euro, la fraction de 0,50 € comptant pour un euro). Rien n&apos;est dû sous
              5 € ; le complément se déclare et se paie dans l&apos;espace particulier au plus tard le dernier jour du mois
              suivant, sans trimestrialisation possible. Un oubli est sanctionné.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="mb-3 font-bold text-gray-800">Un acompte, pas l&apos;impôt définitif</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              Ce qui est prélevé chaque mois s&apos;impute sur l&apos;impôt calculé au printemps suivant. Pour estimer
              l&apos;impôt réel de l&apos;année, utilisez le{" "}
              <Link href="/outils/simulateur-impot-revenu" className="font-medium text-blue-600 hover:underline">
                simulateur d&apos;impôt sur le revenu
              </Link>{" "}
              ; pour passer d&apos;un salaire brut à votre net, le{" "}
              <Link href="/outils/calcul-salaire-brut-net" className="font-medium text-blue-600 hover:underline">
                convertisseur brut-net
              </Link>
              . Si votre situation change en cours d&apos;année (mariage, naissance, baisse de revenus), le taux personnalisé
              peut être modulé dans votre espace impots.gouv.fr. Le guide{" "}
              <a
                href="https://www.bonnedemarche.fr/demarches/declaration-impots"
                className="font-medium text-blue-600 hover:underline"
                target="_blank"
                rel="noopener"
              >
                déclarer ses revenus
              </a>{" "}
              de BonneDémarche détaille le calendrier de la déclaration.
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

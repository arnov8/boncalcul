import type { Metadata } from "next";
import SimulateurChomage from "./SimulateurChomage";
import {
  JsonLd,
  faqJsonLd,
  webApplicationJsonLd,
} from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import InfographieChomage from "@/components/infographics/InfographieChomage";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Simulateur allocation chômage ARE 2026 — Calcul gratuit et instantané",
  description:
    "Calculez votre allocation chômage (ARE) 2026 gratuitement. Salaire journalier de référence, montant journalier et mensuel, durée d'indemnisation. Résultat instantané, sans inscription.",
  keywords: [
    "simulateur chômage",
    "calcul ARE",
    "allocation chômage",
    "allocation retour emploi",
    "indemnité chômage",
    "salaire journalier de référence",
    "durée indemnisation chômage",
    "France Travail",
    "Pôle Emploi calcul",
    "chômage 2026",
  ],
  openGraph: {
    title: "Simulateur allocation chômage ARE 2026 — Calcul gratuit | BonCalcul.fr",
    description:
      "Calculez votre allocation chômage ARE avec le SJR, le montant journalier et mensuel, et la durée d'indemnisation. Gratuit et instantané.",
    url: "https://www.boncalcul.fr/outils/simulateur-chomage-are",
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=simulateur-chomage-are`,
        width: 1200,
        height: 630,
        alt: "Simulateur Chômage Are — BonCalcul.fr",
      },
    ],
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/outils/simulateur-chomage-are",
  },
};

const faqQuestions = [
  {
    question: "Comment est calculée l'allocation chômage (ARE) en France ?",
    answer:
      "L'ARE est calculée à partir du salaire journalier de référence (SJR), obtenu en divisant le total des salaires bruts des 24 derniers mois (36 mois à partir de 55 ans) par le nombre de jours calendaires de la période de référence. L'allocation journalière correspond au montant le plus favorable entre 40,4 % du SJR + 13,18 euros, 57 % du SJR et l'allocation minimale de 32,13 euros par jour, dans la limite de 75 % du SJR. Ces montants sont en vigueur depuis le 1er juillet 2025 (pas de revalorisation au 1er juillet 2026).",
  },
  {
    question: "Quelle est la durée d'indemnisation du chômage ?",
    answer:
      "La durée d'indemnisation correspond à la durée de la période d'emploi de référence multipliée par 0,75, avec un minimum de 182 jours (6 mois). Elle est plafonnée à 18 mois (548 jours) avant 55 ans, 22,5 mois (685 jours) à 55 et 56 ans et 27 mois (822 jours) à partir de 57 ans. Après une rupture conventionnelle dont le contrat prend fin depuis le 1er septembre 2026, le plafond est de 15 mois (456 jours) avant 55 ans et de 20,5 mois (624 jours) à partir de 55 ans.",
  },
  {
    question: "Quelles sont les conditions pour toucher le chômage ?",
    answer:
      "Pour percevoir l'ARE, il faut avoir travaillé au minimum 6 mois (130 jours ou 910 heures) au cours des 24 derniers mois (ou 36 mois à partir de 55 ans). Depuis le 1er avril 2026, 5 mois (108 jours ou 758 heures) suffisent pour une première ouverture de droits. Il faut également être inscrit à France Travail comme demandeur d'emploi, rechercher activement un emploi et ne pas avoir quitté volontairement son emploi (sauf cas de démission légitime).",
  },
  {
    question: "Le chômage est-il imposable ?",
    answer:
      "Oui, les allocations chômage sont soumises à l'impôt sur le revenu. Elles sont également soumises à la CSG (6,2 %) et à la CRDS (0,5 %), calculées sur 98,25 % de l'allocation, sauf si ce prélèvement fait passer l'allocation sous le SMIC journalier. Une participation de 3 % du SJR au financement des retraites complémentaires est aussi retenue, sans pouvoir réduire l'allocation sous 32,13 euros par jour. Le prélèvement à la source s'applique sur l'ARE comme sur les salaires.",
  },
  {
    question: "Les résultats de ce simulateur sont-ils fiables ?",
    answer:
      "Ce simulateur utilise les règles de calcul de l'ARE en vigueur en 2026 (règlement d'assurance chômage du 15 novembre 2024), dégressivité comprise. Les calculs sont effectués intégralement dans votre navigateur, aucune donnée n'est transmise à nos serveurs. Les résultats sont indicatifs et ne tiennent pas compte de certaines situations particulières (temps partiel, cumul emploi-chômage, rechargement de droits). Pour un calcul officiel, consultez France Travail.",
  },
];

export default function PageSimulateurChomage() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur allocation chômage ARE 2026",
          description:
            "Calculez votre allocation chômage ARE gratuitement. Salaire journalier de référence, montant journalier et mensuel, durée d'indemnisation.",
          url: "https://www.boncalcul.fr/outils/simulateur-chomage-are",
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="simulateur-chomage-are"
        title={<>Simulateur d&apos;allocation chômage (ARE) 2026</>}
        lead={<>Estimez instantanément le montant et la durée de votre allocation
            chômage ARE à partir de votre salaire brut et de votre durée
            d&apos;emploi. Gratuit, sans inscription.</>}
      />

      {/* Calculateur */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <SimulateurChomage />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="simulateur-chomage-are" />

        <InfographieChomage />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur l&apos;allocation chômage ARE</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      {/* Contenu SEO */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">
          Comprendre l&apos;allocation chômage en France
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Qu&apos;est-ce que l&apos;ARE ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;<strong>Allocation de Retour à l&apos;Emploi (ARE)</strong> est le principal revenu de remplacement versé aux demandeurs d&apos;emploi en France. Elle est financée principalement par les contributions des employeurs à l&apos;assurance chômage (la cotisation salariale a été supprimée en 2018). Pour en bénéficier, il faut avoir travaillé au moins <strong>6 mois</strong> au cours des 24 derniers mois (36 mois à partir de 55 ans) et être inscrit auprès de <strong>France Travail</strong> (ex-Pôle Emploi).
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le salaire journalier de référence (SJR)</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le <strong>SJR</strong> est la base de calcul de l&apos;ARE. Il est obtenu en divisant le total des <strong>salaires bruts</strong> perçus pendant la période de référence (24 mois, ou 36 mois à partir de 55 ans) par le nombre de <strong>jours calendaires</strong> de cette période (30,42 jours par mois). Plus vos salaires ont été élevés, plus votre SJR sera important, et donc plus votre allocation sera élevée.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Calcul du montant de l&apos;ARE</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;allocation journalière est calculée selon deux formules : <strong>40,4 % du SJR + 13,18 &euro;</strong> ou <strong>57 % du SJR</strong>, avec un minimum de <strong>32,13 &euro; par jour</strong>. Le montant le plus favorable est retenu, dans la limite de <strong>75 % du SJR</strong>. L&apos;ARE mensuelle correspond à l&apos;allocation journalière multipliée par le nombre de jours du mois.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Durée d&apos;indemnisation et dégressivité</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              La durée d&apos;indemnisation correspond à la <strong>durée d&apos;emploi</strong> multipliée par 0,75, avec un minimum de 6 mois (182 jours). Le plafond varie selon l&apos;âge : <strong>18 mois</strong> pour les moins de 55 ans, <strong>22,5 mois</strong> pour les 55-56 ans, <strong>27 mois</strong> pour les 57 ans et plus (15 et 20,5 mois après une rupture conventionnelle depuis le 1er septembre 2026). Une <strong>dégressivité de 30 %</strong> s&apos;applique à partir du 7e mois pour les allocataires de moins de 55 ans dont l&apos;allocation dépasse 92,57 &euro; par jour, sans descendre sous ce montant.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <AdBanner slot="tool-bottom" format="horizontal" />
      </div>
    </>
  );
}

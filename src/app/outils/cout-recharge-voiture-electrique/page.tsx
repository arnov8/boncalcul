import type { Metadata } from "next";
import Link from "next/link";
import CoutRechargeVoitureElectrique from "./CoutRechargeVoitureElectrique";
import { PRIX_HT, ttc } from "./tarifs";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const URL = "https://www.boncalcul.fr/outils/cout-recharge-voiture-electrique";
const TITRE = "Coût de recharge d'une voiture électrique — Prix aux 100 km et par an";
const DESCRIPTION =
  "Calculez le coût de recharge de votre voiture électrique : tarif réglementé Base, Heures creuses ou Tempo au 1er août 2026, bornes publiques et rapides, pertes de charge, comparaison avec une voiture thermique.";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  keywords: [
    "coût recharge voiture électrique",
    "prix recharge voiture électrique",
    "coût 100 km voiture électrique",
    "recharge heures creuses",
    "tempo voiture électrique",
    "prix kWh 2026",
    "borne de recharge prix",
    "électrique vs thermique coût",
    "budget voiture électrique",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: `${TITRE} | BonCalcul.fr`,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    locale: "fr_FR",
    siteName: "BonCalcul.fr",
    images: [
      {
        url: "https://www.boncalcul.fr/api/og?slug=cout-recharge-voiture-electrique",
        width: 1200,
        height: 630,
        alt: "Coût de recharge d'une voiture électrique — BonCalcul.fr",
      },
    ],
  },
};

const p = (ht: number) => ttc(ht).toLocaleString("fr-FR", { minimumFractionDigits: 4, maximumFractionDigits: 4 });

const faqQuestions = [
  {
    question: "Combien coûte une recharge complète à la maison ?",
    answer: `Multipliez la capacité utile de la batterie par le prix du kWh, en ajoutant les pertes. Pour 60 kWh rechargés avec 10 % de pertes au tarif réglementé Heures creuses (${p(PRIX_HT.hcHeuresCreuses)} € le kWh TTC au 1er août 2026), comptez environ 10,49 €. En option Base 6 kVA (${p(PRIX_HT.baseJusqua6kVA)} €), environ 13,20 €. L'abonnement n'est pas compté : vous le payez de toute façon.`,
  },
  {
    question: "Quel est le prix du kWh au tarif réglementé depuis le 1er août 2026 ?",
    answer: `En France métropolitaine continentale, taxes comprises (accise de 30,62 €/MWh et TVA de 20 % ajoutées aux prix hors taxes fixés par la CRE) : ${p(PRIX_HT.baseJusqua6kVA)} € en Base jusqu'à 6 kVA, ${p(PRIX_HT.baseDes9kVA)} € en Base à partir de 9 kVA, ${p(PRIX_HT.hcHeuresPleines)} € en heures pleines et ${p(PRIX_HT.hcHeuresCreuses)} € en heures creuses. En Tempo, de ${p(PRIX_HT.tempo.bleu.hc)} € (jour bleu, heures creuses) à ${p(PRIX_HT.tempo.rouge.hp)} € (jour rouge, heures pleines).`,
  },
  {
    question: "Heures creuses ou Tempo pour une voiture électrique ?",
    answer: `Si vous rechargez la nuit, les deux options sont intéressantes. En Tempo, les heures creuses coûtent ${p(PRIX_HT.tempo.bleu.hc)} € les 300 jours bleus et ${p(PRIX_HT.tempo.blanc.hc)} € les 43 jours blancs, contre ${p(PRIX_HT.hcHeuresCreuses)} € en option Heures creuses. Mais les 22 jours rouges, entre novembre et mars, le kWh monte à ${p(PRIX_HT.tempo.rouge.hp)} € en heures pleines : Tempo convient surtout aux foyers capables de réduire toute leur consommation ces jours-là.`,
  },
  {
    question: "Combien coûte la recharge sur une borne publique ou rapide ?",
    answer:
      "Il n'existe pas de tarif unique : chaque opérateur fixe son prix, au kWh, à la minute ou par session, avec ou sans abonnement, et les bornes rapides sont en général plus chères. Le calculateur part de 0,45 € par kWh en borne publique et 0,65 € en borne rapide, de simples hypothèses à remplacer par les prix affichés sur les bornes que vous utilisez.",
  },
  {
    question: "Que sont les pertes de recharge ?",
    answer:
      "Une partie de l'électricité payée ne finit pas dans la batterie : elle se perd en chaleur dans le chargeur, les câbles et la batterie elle-même. Le calculateur retient 10 % par défaut, une hypothèse modifiable. Si la consommation que vous saisissez est déjà mesurée à la prise, indiquez 0 %.",
  },
  {
    question: "Une voiture électrique coûte-t-elle moins cher à l'usage qu'une thermique ?",
    answer:
      "Pour l'énergie, presque toujours : le ministère de la Transition écologique cite environ 3 € pour 100 km avec une recharge à domicile, contre 13 € environ pour un véhicule thermique. L'écart se réduit si vous rechargez surtout sur des bornes rapides. Le prix d'achat, l'assurance et l'entretien sont à comparer à part, par exemple avec notre calculateur de coût au kilomètre.",
  },
  {
    question: "Existe-t-il des aides pour rouler en électrique en 2026 ?",
    answer:
      "Le leasing social a été renouvelé à partir du 16 juillet 2026 : loyer de 200 € par mois au maximum pour une voiture électrique neuve, sous conditions de revenus (revenu fiscal de référence par part inférieur ou égal à 16 880 €) et de trajets professionnels (plus de 10 km entre domicile et travail ou plus de 8 000 km par an). Les conditions complètes figurent sur service-public.gouv.fr.",
  },
];

export default function PageCoutRechargeVoitureElectrique() {
  const lignes: [string, number][] = [
    ["Base, 3 et 6 kVA", PRIX_HT.baseJusqua6kVA],
    ["Base, 9 kVA et plus", PRIX_HT.baseDes9kVA],
    ["Heures creuses — heures pleines", PRIX_HT.hcHeuresPleines],
    ["Heures creuses — heures creuses", PRIX_HT.hcHeuresCreuses],
    ["Tempo bleu — heures creuses / pleines", PRIX_HT.tempo.bleu.hc],
    ["Tempo blanc — heures creuses / pleines", PRIX_HT.tempo.blanc.hc],
    ["Tempo rouge — heures creuses / pleines", PRIX_HT.tempo.rouge.hc],
  ];
  const hpTempo: Record<string, number> = {
    "Tempo bleu — heures creuses / pleines": PRIX_HT.tempo.bleu.hp,
    "Tempo blanc — heures creuses / pleines": PRIX_HT.tempo.blanc.hp,
    "Tempo rouge — heures creuses / pleines": PRIX_HT.tempo.rouge.hp,
  };

  return (
    <>
      <JsonLd data={webApplicationJsonLd({ name: TITRE, description: DESCRIPTION, url: URL })} />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug="cout-recharge-voiture-electrique"
        title={<>Coût de recharge d&apos;une voiture électrique</>}
        lead={
          <>
            Combien coûtent 100 km en électrique ? Recharge à domicile au tarif réglementé, bornes publiques et rapides,
            pertes de charge et comparaison avec le carburant.
          </>
        }
      />

      <section className="max-w-3xl mx-auto px-4 py-10">
        <CoutRechargeVoitureElectrique />
        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug="cout-recharge-voiture-electrique" />
      </section>

      <section className="max-w-3xl mx-auto px-4 pb-6">
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 mb-1">Prix du kWh au tarif réglementé (1er août 2026)</h2>
          <p className="text-sm text-gray-500 mb-4">
            Tarif Bleu résidentiel, France métropolitaine continentale. Prix hors taxes de la CRE, auxquels nous ajoutons
            l&apos;accise (30,62 €/MWh) puis la TVA de 20 %.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-600">
                  <th className="text-left py-2 px-3 font-medium">Option</th>
                  <th className="text-right py-2 px-3 font-medium whitespace-nowrap">HT (c€/kWh)</th>
                  <th className="text-right py-2 px-3 font-medium whitespace-nowrap">TTC (€/kWh)</th>
                </tr>
              </thead>
              <tbody>
                {lignes.map(([nom, ht]) => {
                  const hp = hpTempo[nom];
                  return (
                    <tr key={nom} className="border-b border-gray-100">
                      <td className="py-2 px-3 text-gray-700">{nom}</td>
                      <td className="py-2 px-3 text-right text-gray-600 whitespace-nowrap">
                        {ht.toLocaleString("fr-FR")}
                        {hp !== undefined && ` / ${hp.toLocaleString("fr-FR")}`}
                      </td>
                      <td className="py-2 px-3 text-right font-semibold whitespace-nowrap">
                        {p(ht)}
                        {hp !== undefined && ` / ${p(hp)}`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le coût de la recharge</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">Recharger moins cher : ce qui fait vraiment la différence</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">La formule</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Électricité achetée = consommation (kWh/100 km) × kilomètres ÷ 100 × (1 + pertes). On répartit ensuite ces kWh
              entre la maison, les bornes publiques et les bornes rapides, chacune à son prix. Le coût aux 100 km est le coût
              annuel divisé par les kilomètres parcourus, multiplié par 100. L&apos;abonnement électrique n&apos;est pas
              compté : il est dû avec ou sans voiture, sauf si la recharge vous oblige à augmenter la puissance souscrite.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Exemple chiffré</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Une voiture qui consomme 17 kWh/100 km et roule 12 000 km par an achète, avec 10 % de pertes, 2 244 kWh. Tout
              à la maison en heures creuses : 2 244 × {p(PRIX_HT.hcHeuresCreuses)} € = <strong>356,58 € par an</strong>,
              soit 2,97 € aux 100 km. Avec 15 % de recharge sur borne publique à 0,45 € et 5 % sur borne rapide à
              0,65 € : <strong>509,66 € par an</strong>, soit 4,25 € aux 100 km. Une thermique à 6,5 L/100 km avec un
              litre à 1,80 € (prix pris pour l&apos;exemple) dépenserait 1 404 € par an.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Le lieu de recharge pèse plus que la voiture</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Selon le ministère de la Transition écologique, la recharge se fait dans 90 % des cas à domicile ou au travail,
              et près de 203 000 points de recharge étaient ouverts au public fin septembre 2026. Avec nos hypothèses, un kWh
              pris sur une borne rapide à 0,65 € coûte environ quatre fois un kWh rechargé à la maison en heures creuses
              ({p(PRIX_HT.hcHeuresCreuses)} €) : sur un long trajet, c&apos;est inévitable ; au quotidien, c&apos;est ce
              qui fait grimper la facture.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Programmer la recharge</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              En option Heures creuses, programmer la voiture ou la borne pour démarrer à l&apos;heure creuse fait passer le
              kWh de {p(PRIX_HT.hcHeuresPleines)} € à {p(PRIX_HT.hcHeuresCreuses)} €, soit environ 26 % d&apos;économie.
              Les horaires d&apos;heures creuses sont fixés localement par le gestionnaire de réseau : ils figurent sur votre
              facture. En Tempo, la couleur du lendemain est annoncée la veille ; évitez de recharger les jours rouges.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Avant d&apos;acheter</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              L&apos;énergie n&apos;est qu&apos;un poste : comparez le{" "}
              <Link href="/outils/cout-km-voiture" className="text-blue-600 hover:underline">coût total au kilomètre</Link>{" "}
              (décote, assurance, entretien) et le{" "}
              <Link href="/outils/calcul-cout-carte-grise" className="text-blue-600 hover:underline">prix de la carte grise</Link> :
              une électrique échappe aux malus, mais pas toujours à la taxe régionale. Pour une thermique, mesurez votre{" "}
              <Link href="/outils/calcul-consommation-essence" className="text-blue-600 hover:underline">consommation réelle</Link>.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Rouler pour le travail</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Si vous utilisez votre voiture électrique pour des trajets professionnels, le barème fiscal prévoit une
              majoration pour les véhicules électriques : estimez-la avec le{" "}
              <Link href="/outils/calcul-frais-kilometriques" className="text-blue-600 hover:underline">calcul des frais kilométriques</Link>.
              Les conditions du{" "}
              <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F39711" className="text-blue-600 hover:underline">
                leasing social 2026
              </a>{" "}
              sont détaillées sur service-public.gouv.fr.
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

import type { Metadata } from "next";
import Link from "next/link";
import SimulateurCongeNaissance from "./SimulateurCongeNaissance";
import { JsonLd, faqJsonLd, webApplicationJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import ToolSourcesBadge from "@/components/ToolSourcesBadge";
import ToolHero from "@/components/ui/ToolHero";
import Faq from "@/components/ui/Faq";

const SLUG = "simulateur-conge-naissance";
const URL = `https://www.boncalcul.fr/outils/${SLUG}`;

export const metadata: Metadata = {
  title: "Simulateur congé de naissance 2026 — Dates, délai et indemnité",
  description:
    "Congé supplémentaire de naissance : calculez la période où le prendre, la date limite pour prévenir l'employeur et l'indemnité de la CPAM (70 % puis 60 % du salaire net). Gratuit, sans inscription.",
  keywords: [
    "congé de naissance",
    "congé supplémentaire de naissance",
    "simulateur congé de naissance",
    "indemnité congé de naissance",
    "congé de naissance 70 % 60 %",
    "congé de naissance date limite",
    "congé de naissance fractionné",
    "LFSS 2026 congé naissance",
  ],
  openGraph: {
    title: "Simulateur congé de naissance 2026 — Dates et indemnité | BonCalcul.fr",
    description:
      "Période possible, délai de prévenance et indemnité du congé supplémentaire de naissance, calculés de date à date.",
    url: URL,
    type: "website",
    images: [
      {
        url: `https://www.boncalcul.fr/api/og?slug=${SLUG}`,
        width: 1200,
        height: 630,
        alt: "Simulateur congé de naissance — BonCalcul.fr",
      },
    ],
  },
  alternates: { canonical: URL },
};

const faqQuestions = [
  {
    question: "Qui peut bénéficier du congé supplémentaire de naissance ?",
    answer:
      "Les deux parents d'un enfant né ou arrivé au foyer (adoption) à partir du 1er janvier 2026 : la mère, le père, le conjoint, partenaire de Pacs ou concubin de la mère, ou la mère qui n'a pas accouché dans un couple de femmes ayant fait une reconnaissance conjointe anticipée. Un enfant né prématurément en 2025 alors que la naissance était prévue à partir du 1er janvier 2026 ouvre aussi le droit. Pour être indemnisé, le salarié doit justifier de 6 mois d'affiliation à la Sécurité sociale et avoir travaillé 150 heures sur les 3 mois civils précédents (ou cotisé sur au moins 1 015 fois le Smic horaire sur 6 mois). Il doit aussi avoir pris auparavant l'intégralité de son congé de maternité, de paternité ou d'adoption.",
  },
  {
    question: "Combien de temps dure le congé et peut-on le fractionner ?",
    answer:
      "Chaque parent choisit 1 ou 2 mois. Les 2 mois peuvent être pris d'affilée ou en deux périodes d'un mois non consécutives, avec une reprise du travail entre les deux. Le congé se compte de date à date : un mois commencé le 15 juillet se termine le 14 août. Les deux parents peuvent le prendre en même temps ou l'un après l'autre.",
  },
  {
    question: "Combien est indemnisé le congé de naissance ?",
    answer:
      "La CPAM (ou la MSA) verse des indemnités journalières égales à 70 % du salaire net le 1er mois et 60 % le 2e mois. Le salaire pris en compte est plafonné : en 2026, l'Assurance maladie retient au plus 3 163,95 € net par mois (plafond de la Sécurité sociale de 4 005 € brut), soit au maximum 72,81 € par jour le 1er mois et 62,41 € par jour le 2e. Le salarié ne perçoit pas de salaire pendant le congé. L'indemnité est payée à terme échu, à la fin de chaque mois de congé.",
  },
  {
    question: "Jusqu'à quand peut-on prendre le congé supplémentaire de naissance ?",
    answer:
      "Pour un enfant né à partir du 1er juillet 2026, le congé doit débuter dans les 9 mois qui suivent la naissance : un enfant né le 1er juillet 2026 permet de commencer jusqu'au 31 mars 2027. Si le congé est fractionné, c'est le 2e mois qui doit avoir commencé dans ce délai. Pour un enfant né entre le 1er janvier et le 30 juin 2026, le congé se prend entre le 1er juillet 2026 et le 31 mars 2027. En cas de congé de maternité ou de paternité allongé (naissances multiples par exemple), le délai est prolongé d'autant.",
  },
  {
    question: "Comment et quand prévenir son employeur ?",
    answer:
      "Par lettre recommandée avec avis de réception ou remise en main propre contre récépissé, au moins 1 mois avant la date de début souhaitée, en précisant la durée (1 ou 2 mois) et si le congé est fractionné. Le délai tombe à 15 jours lorsque le congé suit immédiatement le congé de paternité ou d'adoption et commence dans le mois qui suit la naissance. Si le délai est respecté, l'employeur ne peut ni refuser ni reporter le congé. C'est lui qui transmet la demande à la CPAM : le salarié n'a aucune démarche à faire auprès de sa caisse.",
  },
  {
    question: "Peut-on cumuler l'indemnité avec d'autres aides ?",
    answer:
      "Non, sur une même période, l'indemnité n'est pas cumulable avec la prestation partagée d'éducation de l'enfant (PreParE), l'allocation journalière du proche aidant (AJPA), l'allocation journalière de présence parentale (AJPP), les indemnités journalières de maladie, d'accident du travail, de maternité, de paternité ou d'adoption, ni avec les allocations chômage. Ces prestations peuvent en revanche se succéder dans le temps.",
  },
  {
    question: "Quels sont les droits du salarié pendant le congé ?",
    answer:
      "Le contrat de travail est suspendu et le salarié ne peut exercer aucune autre activité professionnelle. L'employeur ne peut pas le licencier pendant le congé, sauf faute grave ou impossibilité de maintenir le contrat pour un motif étranger au congé ; le salarié peut en revanche démissionner. La durée du congé compte pour l'ancienneté, et le salarié retrouve à son retour son emploi ou un emploi similaire, avec une rémunération au moins équivalente.",
  },
];

const lien = "font-medium text-blue-600 hover:underline";

export default function PageSimulateurCongeNaissance() {
  return (
    <>
      <JsonLd
        data={webApplicationJsonLd({
          name: "Simulateur congé supplémentaire de naissance",
          description:
            "Période où prendre le congé supplémentaire de naissance, date limite pour prévenir l'employeur et indemnité de la CPAM (70 % puis 60 % du salaire net).",
          url: URL,
        })}
      />
      <JsonLd data={faqJsonLd(faqQuestions)} />

      <ToolHero
        slug={SLUG}
        title={<>Simulateur de congé de naissance</>}
        lead={
          <>
            Créé au 1er juillet 2026, le congé supplémentaire de naissance ajoute 1 ou 2 mois indemnisés au congé de
            maternité ou de paternité. Calculez vos dates, le jour limite pour prévenir votre employeur et ce que vous
            versera la CPAM.
          </>
        }
      />

      <section className="max-w-3xl mx-auto px-4 py-10">
        <SimulateurCongeNaissance />

        <AdBanner slot="tool-after-result" format="auto" className="mt-8" />
        <ToolSourcesBadge slug={SLUG} />
      </section>

      <Faq items={faqQuestions} title={<>Questions fréquentes sur le congé de naissance</>} />

      <div className="max-w-5xl mx-auto px-4 py-4">
        <AdBanner slot="tool-after-faq" format="horizontal" />
      </div>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="display t-md text-center mb-10">Le congé supplémentaire de naissance en pratique</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Un congé de plus, qui ne remplace rien</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Prévu par la loi de financement de la Sécurité sociale pour 2026, ce congé s&apos;ajoute aux congés de
              maternité, de paternité et d&apos;accueil de l&apos;enfant ou d&apos;adoption. Il ne peut commencer qu&apos;une
              fois ce premier congé entièrement pris. Chaque parent en dispose pour lui-même : un couple de salariés peut
              donc cumuler jusqu&apos;à 4 mois, pris ensemble ou en relais. Pour un père qui pose tout dès la naissance, le
              congé de naissance de 3 jours puis les 25 jours de paternité mènent à environ 4 semaines : le congé
              supplémentaire peut commencer le lendemain.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Exemple chiffré : 2 200 € net par mois</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Un salarié payé 2 200 € net prend 2 mois d&apos;affilée à partir du 1er février 2027. Son indemnité
              journalière vaut 2 200 × 3 ÷ 91,25 × 70 % = <strong>50,63 €</strong> en février (28 jours, soit
              1 417,64 €), puis 2 200 × 3 ÷ 91,25 × 60 % = <strong>43,40 €</strong> en mars (31 jours, soit 1 345,40 €).
              Total : <strong>2 763,04 €</strong> au lieu de 4 400 € de salaire, soit une perte de 1 636,96 €. Avec 4 000 €
              net, le plafond s&apos;applique : 72,81 € puis 62,41 € par jour, soit 3 973,39 € pour les mêmes dates.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Les dates à ne pas manquer</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Le délai de 9 mois court à partir de la naissance : pour un enfant né le 20 décembre 2026, le congé doit avoir
              débuté au plus tard le 19 septembre 2027 (le 2e mois s&apos;il est fractionné). L&apos;employeur doit être
              prévenu 1 mois avant le premier jour : pour un départ le 1er février 2027, il doit être informé au plus
              tard le 1er janvier. Les enfants nés au premier semestre 2026 relèvent d&apos;un régime transitoire, avec
              une échéance commune au 31 mars 2027. Si vous changez d&apos;employeur avant d&apos;avoir tout pris, informez le
              nouveau, dans un délai d&apos;un mois, de la date de la période restante.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-3">Fractionner ou non ?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Prendre 2 mois d&apos;affilée donne la période la plus longue avec l&apos;enfant, mais le 2e mois n&apos;est
              indemnisé qu&apos;à 60 %. Fractionner permet de reprendre entre deux, par exemple pour relayer l&apos;autre
              parent ou couvrir une période sans mode de garde ; le 2e mois reste payé à 60 %. Si vous reprenez le travail
              entre les deux périodes, le salaire de référence est celui qui précède le congé. Une reprise anticipée est
              possible en cas de décès de l&apos;enfant ou de baisse importante des ressources du foyer, en prévenant
              l&apos;employeur au moins 8 jours avant.
            </p>
          </div>

          <div className="card p-6 md:col-span-2">
            <h3 className="font-bold text-gray-800 mb-3">Ce que le simulateur ne couvre pas encore</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Cette première version vise les salariés du secteur privé. Le congé est aussi ouvert aux travailleurs
              indépendants (indemnité forfaitaire), aux agents publics, aux artistes-auteurs et aux demandeurs
              d&apos;emploi, avec des règles d&apos;indemnisation propres. Pour retrouver votre salaire net à partir du
              brut, utilisez le{" "}
              <Link href="/outils/calcul-salaire-brut-net" className={lien}>
                convertisseur salaire brut-net
              </Link>
              ; pour situer la naissance, le{" "}
              <Link href="/outils/calcul-date-accouchement" className={lien}>
                calcul de la date d&apos;accouchement
              </Link>
              . Le plafond de 3 163,95 € correspond à l&apos;année 2026 ; il est revalorisé chaque 1er janvier avec le
              plafond de la Sécurité sociale. Pour les démarches (prévenir l&apos;employeur, délais, fractionnement), voir le
              guide BonneDémarche{" "}
              <a
                href="https://www.bonnedemarche.fr/demarches/conge-de-naissance"
                className={lien}
                target="_blank"
                rel="noopener"
              >
                du congé de naissance
              </a>
              .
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

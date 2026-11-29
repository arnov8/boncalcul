import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, articleJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";

export const metadata: Metadata = {
  title:
    "Comment calculer sa capacité d'emprunt en 2026 : le guide complet",
  description:
    "Découvrez comment calculer votre capacité d'emprunt en 2026 : règle des 35%, méthode de calcul détaillée, exemple concret et astuces pour emprunter plus.",
  keywords: [
    "capacité emprunt 2026",
    "calcul capacité emprunt",
    "combien emprunter",
    "taux endettement 35%",
    "simulation prêt immobilier",
  ],
  openGraph: {
    title: "Comment calculer sa capacité d'emprunt en 2026",
    description:
      "Règle des 35%, méthode de calcul, exemple concret et astuces pour augmenter votre capacité d'emprunt.",
    type: "article",
    publishedTime: "2026-03-27",
    authors: ["BonCalcul.fr"],
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/blog/comment-calculer-capacite-emprunt-2026",
  },
};

export default function ArticleCapaciteEmprunt() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title:
            "Comment calculer sa capacité d'emprunt en 2026 : le guide complet",
          description:
            "Découvrez comment calculer votre capacité d'emprunt en 2026 : règle des 35%, méthode de calcul détaillée, exemple concret et astuces pour emprunter plus.",
          url: "https://www.boncalcul.fr/blog/comment-calculer-capacite-emprunt-2026",
          datePublished: "2026-03-27",
          dateModified: "2026-11-29",
        })}
      />

      <article className="under-nav relative isolate wrap-sm pb-16 [--under-pad:32px] sm:[--under-pad:48px]">
        <div className="aura aura-soft aura-fade aura-bleed" aria-hidden="true">
          <i />
        </div>
        {/* Breadcrumb */}
        <nav className="crumbs mb-6" aria-label="Fil d'Ariane">
          <Link href="/" className="hover:text-blue-600">
            Accueil
          </Link>
          <span className="sep" aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-blue-600">
            Blog
          </Link>
          <span className="sep" aria-hidden="true">/</span>
          <span className="text-gray-600">Capacité d'emprunt 2026</span>
        </nav>

        <header className="mb-8">
          <h1 className="display t-lg mb-5">
            Comment calculer sa capacité d'emprunt en 2026 : le guide complet
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-mute">
            <time dateTime="2026-03-27">27 mars 2026</time>
            <span>·</span>
            <span>10 min de lecture</span>
          </div>
        </header>

        <AdBanner slot="blog-top" format="horizontal" className="mb-8" />

        <div className="prose">
          {/* 1. Introduction */}
          <p className="text-lg text-gray-600 leading-relaxed">
            Avant même de visiter un bien ou de pousser la porte d'une banque,
            la première question a se poser est :{" "}
            <strong>combien puis-je emprunter ?</strong> Connaître sa capacité
            d'emprunt, c'est poser les bases solides de tout projet immobilier.
            C'est elle qui détermine votre budget, oriente vos recherches et
            vous évite de perdre du temps sur des biens hors de portée. Dans ce
            guide, nous vous expliquons comment la calculer pas à pas, avec les
            règles en vigueur en 2026.
          </p>

          {/* 2. Qu'est-ce que la capacite d'emprunt ? */}
          <h2>Qu'est-ce que la capacité d'emprunt ?</h2>
          <p>
            La <strong>capacité d'emprunt</strong> (ou capacité de financement)
            correspond au montant maximum qu'une banque accepte de vous prêter,
            compte tenu de vos revenus, de vos charges et de la durée du prêt.
            Elle se distingue d'un autre concept important : la{" "}
            <strong>capacité d'achat</strong>.
          </p>
          <p>La différence est simple :</p>
          <ul>
            <li>
              <strong>Capacité d'emprunt</strong> = montant maximum du prêt que
              la banque peut vous accorder
            </li>
            <li>
              <strong>Capacité d'achat</strong> = capacité d'emprunt + apport
              personnel - frais annexes (
              <Link
                href="/outils/calcul-frais-de-notaire"
                className="text-blue-600 hover:underline font-medium"
              >
                frais de notaire
              </Link>
              , garantie, frais de dossier)
            </li>
          </ul>
          <p>
            Autrement dit, votre capacité d'achat représente le prix maximum du
            bien que vous pouvez viser. Si vous pouvez emprunter 250 000 € et
            que vous disposez de 40 000 € d'apport, votre capacité d'achat sera
            d'environ 268 000 € une fois les frais de notaire déduits (environ
            21 500 € dans l'ancien).
          </p>

          {/* 3. La regle des 35% du HCSF */}
          <h2>La règle des 35% du HCSF</h2>
          <p>
            Depuis janvier 2022, le <strong>Haut Conseil de Stabilité
            Financière (HCSF)</strong> impose aux banques une règle stricte :
            le <strong>taux d'endettement</strong> de l'emprunteur ne doit pas
            dépasser <strong>35% de ses revenus nets</strong> (assurance
            emprunteur incluse). Cette norme, auparavant une simple
            recommandation à 33%, est devenue juridiquement contraignante.
          </p>
          <p>
            Concrètement, cela signifie que la somme de toutes vos mensualités
            de crédit (immobilier, auto, consommation) plus l'assurance
            emprunteur ne peut pas excéder 35% de vos revenus nets mensuels.
          </p>
          <p>Les charges prises en compte dans le calcul incluent :</p>
          <ul>
            <li>La mensualité du prêt immobilier envisage (capital + intérêts)</li>
            <li>L'assurance emprunteur</li>
            <li>Les mensualités de crédits en cours (auto, consommation, autre immobilier)</li>
            <li>Les pensions alimentaires versées</li>
          </ul>
          <p>
            Les banques disposent toutefois d'une <strong>marge de
            flexibilité</strong> : elles peuvent déroger à cette règle pour 20%
            de leur production de crédits chaque trimestre, dont au moins 70 %
            pour l'achat de la résidence principale et au moins 30 % pour les
            primo-accédants.
          </p>

          <AdBanner slot="blog-mid" format="auto" className="my-8" />

          {/* 4. Comment calculer sa capacite d'emprunt */}
          <h2>Comment calculer sa capacité d'emprunt : méthode et exemple</h2>
          <p>Le calcul se fait en trois étapes :</p>

          <h3>Étape 1 : déterminer la mensualité maximale</h3>
          <p>
            Appliquez la règle des 35% à vos revenus nets, puis soustrayez vos
            charges de crédit existantes.
          </p>
          <p>
            <strong>Mensualité maximale = (Revenus nets x 35%) - charges de
            crédit en cours</strong>
          </p>

          <h3>Étape 2 : calculer le montant empruntable</h3>
          <p>
            À partir de la mensualité maximale, on déduit le montant total
            empruntable en fonction du taux d'intérêt et de la durée du prêt.
            La formule financière utilisée est celle des annuités constantes :
          </p>
          <p>
            <strong>Capital empruntable = Mensualité x [(1 - (1 + t)^(-n)) / t]</strong>
          </p>
          <p>
            Ou <em>t</em> est le taux mensuel (taux annuel / 12) et{" "}
            <em>n</em> le nombre de mensualités (durée en années x 12).
          </p>

          <h3>Étape 3 : déduire l'assurance</h3>
          <p>
            L'assurance emprunteur est incluse dans le calcul du taux
            d'endettement. Il faut donc en tenir compte : elle réduit d'autant
            la mensualité disponible pour le remboursement du capital.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg my-6 not-prose">
            <p className="font-semibold text-blue-800 mb-1">Exemple concret</p>
            <p className="text-blue-700 text-sm">
              Un couple gagne <strong>4 500 € nets/mois</strong> et rembourse
              déjà un crédit auto de <strong>500 €/mois</strong>.
            </p>
            <p className="text-blue-700 text-sm mt-2">
              <strong>1.</strong> Mensualité maximale = 4 500 x 35% - 500 ={" "}
              <strong>1 075 €/mois</strong>
            </p>
            <p className="text-blue-700 text-sm mt-1">
              <strong>2.</strong> En retirant environ 75 €/mois d'assurance
              emprunteur (0,30% du capital), il reste{" "}
              <strong>1 000 €/mois</strong> pour le remboursement du prêt.
            </p>
            <p className="text-blue-700 text-sm mt-1">
              <strong>3.</strong> A un taux de <strong>3,5%</strong> sur{" "}
              <strong>25 ans</strong> (300 mensualités), le capital empruntable
              est d'environ <strong>199 000 €</strong>.
            </p>
            <p className="text-blue-700 text-sm mt-2">
              Avec un apport de 30 000 € et environ 17 300 € de frais de
              notaire, ce couple peut viser un bien à{" "}
              <strong>212 000 €</strong> environ.
            </p>
          </div>

          <p>
            Plutôt que de faire ces calculs à la main, utilisez notre{" "}
            <Link
              href="/outils/calcul-capacite-emprunt"
              className="text-blue-600 hover:underline font-medium"
            >
              simulateur de capacité d'emprunt
            </Link>{" "}
            pour obtenir un résultat précis en quelques secondes.
          </p>

          {/* 5. Les facteurs qui influencent votre capacite */}
          <h2>Les facteurs qui influencent votre capacité d'emprunt</h2>
          <p>
            Plusieurs paramètres font varier significativement le montant que
            vous pouvez emprunter :
          </p>

          <h3>Le taux d'intérêt</h3>
          <p>
            C'est le levier le plus puissant. A mensualité égale, un taux plus
            bas permet d'emprunter davantage. Par exemple, à 1 000 €/mois sur
            25 ans : à 3% vous empruntez environ 211 000 €, à 3,5% environ
            199 000 €, et à 4% environ 189 000 €. Un demi-point de taux
            représente plus de 10 000 € de capacité d'emprunt.
          </p>

          <h3>La durée du prêt</h3>
          <p>
            Plus la durée est longue, plus la mensualité est faible pour un
            même montant emprunté — donc plus vous pouvez emprunter. Le HCSF
            limite cependant la durée à <strong>25 ans maximum</strong> (27 ans
            avec un différé d'amortissement pour un logement neuf ou un achat
            dans l'ancien avec des travaux représentant au moins 10 % du coût
            total). Allonger de 20
            à 25 ans peut augmenter votre capacité d'emprunt de 15 à 20%.
          </p>

          <h3>L'assurance emprunteur</h3>
          <p>
            L'assurance est incluse dans le calcul du taux d'endettement. Son
            coût varie considérablement selon votre âge, votre état de santé et
            le contrat choisi (assurance groupe de la banque vs délégation
            externe). Une assurance moins chère libere de la capacité
            d'emprunt.
          </p>

          <h3>L'apport personnel</h3>
          <p>
            L'apport n'augmente pas directement votre capacité d'emprunt (qui
            dépend de vos revenus et charges), mais il augmente votre{" "}
            <strong>capacité d'achat</strong>. Un apport important rassure aussi
            la banque et peut vous permettre d'obtenir un meilleur taux.
          </p>

          <h3>Le type de revenus</h3>
          <p>
            Les banques ne traitent pas tous les revenus de la même manière :
          </p>
          <ul>
            <li>
              <strong>CDI (hors période d'essai)</strong> : 100% des revenus
              sont pris en compte — c'est le profil idéal
            </li>
            <li>
              <strong>CDD, intérim, freelance</strong> : la banque regarde la
              moyenne des revenus sur 2 à 3 ans et applique souvent une décote
            </li>
            <li>
              <strong>Revenus locatifs</strong> : généralement retenus à
              hauteur de 70% (pour tenir compte du risque de vacance)
            </li>
            <li>
              <strong>Primes et 13e mois</strong> : pris en compte s'ils sont
              récurrents et justifiables sur les 3 derniers bulletins
            </li>
          </ul>

          <AdBanner slot="blog-mid2" format="auto" className="my-8" />

          {/* 6. 5 astuces pour augmenter sa capacite d'emprunt */}
          <h2>5 astuces pour augmenter votre capacité d'emprunt</h2>

          <h3>1. Remboursez vos crédits en cours</h3>
          <p>
            C'est le levier le plus immédiat. Chaque mensualité de crédit
            remboursée libère de la capacité. Le crédit auto de 500 €/mois de
            notre exemple précédent ampute la capacité de plus de 100 000 €.
            Si vous pouvez le solder avant de déposer votre dossier de prêt,
            faites-le. Certaines banques acceptent même de financer le
            remboursement anticipe dans le montage global.
          </p>

          <h3>2. Allongez la durée du prêt</h3>
          <p>
            Passer de 20 à 25 ans augmente significativement le montant
            empruntable. Certes, le coût total du crédit sera plus élevé (vous
            payez des intérêts plus longtemps), mais cela peut faire la
            différence entre obtenir le bien qui vous plait ou non. Pensez
            aussi que vous pourrez toujours rembourser par anticipation si
            votre situation s'améliore.
          </p>

          <h3>3. Négociez le taux d'intérêt</h3>
          <p>
            Ne vous arrêtez pas à la première offre. Faites jouer la
            concurrence entre au moins 3 banques et envisagez de passer par un
            courtier. Un bon dossier (CDI, ancienneté, épargne régulière,
            comptes bien tenus) peut vous faire gagner 0,2 à 0,4 point de taux
            — soit plusieurs dizaines de milliers d'euros de capacité
            d'emprunt supplémentaire.
          </p>

          <h3>4. Optez pour la délégation d'assurance</h3>
          <p>
            Depuis la loi Lemoine (2022), vous pouvez changer d'assurance
            emprunteur à tout moment. Les assurances externes (délégation)
            sont souvent 30 à 50% moins chères que l'assurance groupe proposée
            par la banque. Cette économie réduit votre taux d'endettement et
            augmente mécaniquement votre capacité d'emprunt. Sur 25 ans, la
            différence peut atteindre 15 000 à 20 000 € d'économie.
          </p>

          <h3>5. Empruntez à deux</h3>
          <p>
            Le co-emprunt permet de cumuler les revenus des deux emprunteurs
            pour le calcul du taux d'endettement. Même si le second emprunteur
            a des revenus modestes, cela peut considérablement augmenter la
            capacité d'emprunt du ménage. Attention cependant : les charges du
            co-emprunteur sont aussi prises en compte.
          </p>

          {/* 7. Conclusion avec CTA */}
          <h2>Calculez votre capacité d'emprunt en quelques clics</h2>
          <p>
            Connaître sa capacité d'emprunt est la première étape
            incontournable de tout projet immobilier. Cela vous permet de
            définir un budget réaliste, de cibler les bons biens et de vous
            présenter en acheteur sérieux auprès des vendeurs et des banques.
          </p>
          <p>
            Plutôt que de sortir la calculatrice, utilisez notre{" "}
            <Link
              href="/outils/calcul-capacite-emprunt"
              className="text-blue-600 hover:underline font-medium"
            >
              outil de calcul de capacité d'emprunt
            </Link>{" "}
            : renseignez vos revenus, vos charges et la durée souhaitée, et
            obtenez instantanément le montant que vous pouvez emprunter. Vous
            pouvez ensuite affiner votre projet avec notre{" "}
            <Link
              href="/outils/simulateur-pret-immobilier"
              className="text-blue-600 hover:underline font-medium"
            >
              simulateur de prêt immobilier
            </Link>{" "}
            pour connaître vos mensualités exactes.
          </p>
        </div>

        <AdBanner slot="blog-bottom" format="horizontal" className="mt-8" />

        {/* CTA vers l'outil */}
        <div className="mt-10 bg-blue-50 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            Calculez votre capacité d'emprunt maintenant
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Résultat instantané, gratuit, sans inscription.
          </p>
          <Link
            href="/outils/calcul-capacite-emprunt"
            className="inline-block bg-blue-600 text-white font-medium px-8 py-3 rounded-xl hover:bg-blue-700 transition"
          >
            Calculer ma capacité d'emprunt
          </Link>
        </div>

        {/* Outils associes */}
        <div className="mt-10">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Outils associés
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/outils/calcul-capacite-emprunt"
              className="card card-link p-5"
            >
              <span className="text-blue-600"><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l18 0" /><path d="M3 10l18 0" /><path d="M5 6l7 -3l7 3" /><path d="M4 10l0 11" /><path d="M20 10l0 11" /><path d="M8 14l0 3" /><path d="M12 14l0 3" /><path d="M16 14l0 3" /></svg></span>
              <h4 className="font-semibold mt-2">
                Calcul de capacité d'emprunt
              </h4>
              <p className="text-sm text-gray-500 mt-1">
                Découvrez combien vous pouvez emprunter selon vos revenus.
              </p>
            </Link>
            <Link
              href="/outils/simulateur-pret-immobilier"
              className="card card-link p-5"
            >
              <span className="text-blue-600"><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l-2 0l9 -9l9 9l-2 0" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" /><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" /></svg></span>
              <h4 className="font-semibold mt-2">
                Simulateur de prêt immobilier
              </h4>
              <p className="text-sm text-gray-500 mt-1">
                Calculez vos mensualités et le coût total de votre crédit.
              </p>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

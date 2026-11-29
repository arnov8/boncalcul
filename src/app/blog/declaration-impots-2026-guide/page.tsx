import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, articleJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";

export const metadata: Metadata = {
  title:
    "Déclaration d'impôts 2026 : guide complet pour bien déclarer vos revenus 2025",
  description:
    "Guide complet déclaration impôts 2026 : calendrier, dates limites, nouveautés du barème, déductions, crédits d'impôt et erreurs à éviter. Estimez votre impôt avec notre simulateur gratuit.",
  keywords: [
    "déclaration impôts 2026",
    "impôt sur le revenu 2025",
    "dates limites déclaration",
    "barème impôt 2026",
    "simulateur impôt",
    "crédit d'impôt",
    "déduction fiscale",
  ],
  openGraph: {
    title:
      "Déclaration d'impôts 2026 : guide complet pour bien déclarer vos revenus 2025",
    description:
      "Guide complet déclaration impôts 2026 : calendrier, dates limites, nouveautés du barème, déductions, crédits d'impôt et erreurs à éviter.",
    type: "article",
    publishedTime: "2026-03-31",
    authors: ["BonCalcul.fr"],
  },
  alternates: {
    canonical: "https://www.boncalcul.fr/blog/declaration-impots-2026-guide",
  },
};

export default function ArticleDeclarationImpots2026() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title:
            "Déclaration d'impôts 2026 : guide complet pour bien déclarer vos revenus 2025",
          description:
            "Guide complet déclaration impôts 2026 : calendrier, dates limites, nouveautés du barème, déductions, crédits d'impôt et erreurs à éviter. Estimez votre impôt avec notre simulateur gratuit.",
          url: "https://www.boncalcul.fr/blog/declaration-impots-2026-guide",
          datePublished: "2026-03-31",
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
          <span className="text-gray-600">Déclaration impôts 2026</span>
        </nav>

        <header className="mb-8">
          <h1 className="display t-lg mb-5">
            Déclaration d'impôts 2026 : guide complet pour bien déclarer vos
            revenus 2025
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-mute">
            <time dateTime="2026-03-31">31 mars 2026</time>
            <span>·</span>
            <span>10 min de lecture</span>
          </div>
        </header>

        <AdBanner slot="blog-top" format="horizontal" className="mb-8" />

        <div className="prose">
          <p className="text-lg text-gray-600 leading-relaxed">
            La campagne de déclaration des revenus 2025 s'est tenue au
            printemps 2026 : le service en ligne a ouvert le{" "}
            <strong>9 avril 2026</strong> sur impôts.gouv.fr, et les dates
            limites se sont échelonnées du 21 mai au 4 juin selon votre
            département. La déclaration 2027 des revenus 2026 débutera en
            avril 2027. Que vous soyez salarié, indépendant, propriétaire
            bailleur ou investisseur, ce guide complet vous accompagne pas à
            pas pour remplir votre déclaration sans stress et sans erreur.
            N'attendez pas le dernier moment : chaque année, des milliers de
            contribuables subissent des pénalités évitables simplement parce
            qu'ils ont tarde à déclarer.
          </p>

          <h2>Calendrier de la déclaration 2026</h2>
          <p>
            Voici les dates clés à retenir pour la campagne fiscale 2026.
            La déclaration porte sur les revenus perçus en 2025.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg my-6 not-prose">
            <p className="font-semibold text-blue-800 mb-1">
              Dates limites de déclaration en ligne 2026
            </p>
            <p className="text-blue-700 text-sm">
              <strong>9 avril 2026 :</strong> ouverture du service de
              déclaration en ligne sur impôts.gouv.fr.
            </p>
            <p className="text-blue-700 text-sm mt-1">
              <strong>21 mai 2026 :</strong> date limite pour les départements
              01 à 19 et les non-résidents (zone 1).
            </p>
            <p className="text-blue-700 text-sm mt-1">
              <strong>28 mai 2026 :</strong> date limite pour les départements
              20 à 54 (zone 2).
            </p>
            <p className="text-blue-700 text-sm mt-1">
              <strong>4 juin 2026 :</strong> date limite pour les départements
              55 à 976, y compris les départements d'outre-mer (zone 3).
            </p>
          </div>

          <p>
            La déclaration papier, réservée aux contribuables qui n'ont pas
            accès à internet, devait être déposée au plus tard le{" "}
            <strong>19 mai 2026</strong> quel que soit le département. Cependant,
            la déclaration en ligne est désormais obligatoire pour la grande
            majorité des foyers fiscaux.
          </p>

          <h3>Pénalités en cas de retard</h3>
          <p>
            Déclarer en retard peut coûter cher. L'administration fiscale
            applique des majorations progressives :
          </p>
          <ul>
            <li>
              <strong>10% de majoration</strong> si vous déclarez après la date
              limite mais avant la mise en demeure de l'administration.
            </li>
            <li>
              <strong>20% de majoration</strong> si vous déclarez dans les 30
              jours suivant une mise en demeure.
            </li>
            <li>
              <strong>40% de majoration</strong> en cas de non-déclaration dans
              les 30 jours suivant la mise en demeure, ou en cas de
              manquement delibere.
            </li>
          </ul>
          <p>
            À ces majorations s'ajoutent des <strong>intérêts de retard</strong>{" "}
            de 0,20% par mois. Autant dire que le coût d'un oubli ou d'un
            retard peut rapidement devenir significatif, surtout si vous avez
            un montant d'impôt important à payer.
          </p>

          <h2>Les nouveautés fiscales 2026</h2>
          <p>
            Chaque année, le barème de l'impôt sur le revenu est actualisé pour
            tenir compte de l'inflation. Voici les principaux changements qui
            s'appliquent aux revenus 2025 déclarés en 2026.
          </p>

          <h3>Revalorisation du barème de 0,9%</h3>
          <p>
            Les tranches du barème progressif de l'impôt sur le revenu ont été
            revalorisées de <strong>0,9%</strong> par la loi de finances pour
            2026 (promulguée le 19 février 2026) pour compenser l'inflation.
            Concrètement, cela signifie que certains contribuables pourraient
            payer moins d'impôt à revenus constants, car les seuils des
            tranches ont été relevés.
          </p>

          <table>
            <thead>
              <tr>
                <th>Tranche de revenu imposable</th>
                <th>Taux d'imposition</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Jusqu'à 11 600 euros</td>
                <td><strong>0%</strong></td>
              </tr>
              <tr>
                <td>De 11 601 à 29 579 euros</td>
                <td><strong>11%</strong></td>
              </tr>
              <tr>
                <td>De 29 580 à 84 577 euros</td>
                <td><strong>30%</strong></td>
              </tr>
              <tr>
                <td>De 84 578 à 181 917 euros</td>
                <td><strong>41%</strong></td>
              </tr>
              <tr>
                <td>Au-delà de 181 917 euros</td>
                <td><strong>45%</strong></td>
              </tr>
            </tbody>
          </table>

          <p>
            Rappel : le barème s'applique par <strong>part fiscale</strong>. Un
            couple marie ou pacsé bénéficie de 2 parts, et chaque enfant à
            charge ajoute une demi-part supplémentaire (une part entière à
            partir du troisième enfant).
          </p>

          <h3>Prélèvement à la source ajuste</h3>
          <p>
            Le taux de prélèvement à la source est automatiquement mis à jour
            en septembre de chaque année en fonction de votre dernière
            déclaration. Si vos revenus ont significativement evolue en 2025
            (augmentation, perte d'emploi, création d'entreprise), vous pouvez
            moduler votre taux à tout moment depuis votre espace personnel sur
            impôts.gouv.fr. Cela évite de payer trop ou pas assez chaque mois,
            et donc d'avoir une grosse régularisation lors de la déclaration.
          </p>

          <AdBanner slot="blog-mid" format="auto" className="my-8" />

          <h2>Les revenus à déclarer</h2>
          <p>
            La déclaration d'impôts ne se limite pas aux salaires. Voici
            l'ensemble des catégories de revenus que vous devez déclarer.
          </p>

          <h3>Salaires et traitements</h3>
          <p>
            Vos salaires nets imposables sont pre-remplis par l'administration
            grâce aux déclarations sociales de votre employeur. Vérifiez
            attentivement le montant affiche : il doit correspondre au{" "}
            <strong>cumul net imposable</strong> figurant sur votre bulletin de
            paie de décembre 2025. Incluez également les primes, avantages en
            nature, indemnités de rupture (au-delà des plafonds d'exonération)
            et les heures supplémentaires.
          </p>

          <h3>Revenus fonciers</h3>
          <p>
            Si vous êtes propriétaire d'un bien locatif, vous devez déclarer
            vos loyers perçus en 2025. Deux régimes existent :
          </p>
          <ul>
            <li>
              <strong>Micro-foncier :</strong> si vos revenus fonciers bruts
              annuels ne dépassent pas 15 000 euros, vous bénéficiez d'un
              abattement forfaitaire de 30%. Vous déclarez simplement le
              montant brut en case 4BE.
            </li>
            <li>
              <strong>Régime réel :</strong> obligatoire au-delà de 15 000
              euros ou sur option, il permet de déduire les charges réelles
              (travaux, intérêts d'emprunt, assurances, taxe foncière, frais
              de gestion). Vous devez remplir la déclaration annexe 2044.
            </li>
          </ul>

          <h3>Revenus des indépendants (BIC / BNC)</h3>
          <p>
            Les travailleurs indépendants, auto-entrepreneurs et professions
            libérales déclarent leurs revenus professionnels dans les
            catégories BIC (Bénéfices Industriels et Commerciaux) ou BNC
            (Bénéfices Non Commerciaux). Les auto-entrepreneurs bénéficient
            d'abattements forfaitaires : 71% pour les activités de vente, 50%
            pour les prestations de services BIC, et 34% pour les BNC.
          </p>

          <h3>Plus-values mobilières et immobilières</h3>
          <p>
            Les gains réalisés lors de la vente d'actions, d'obligations ou de
            parts de fonds sont soumis au <strong>prélèvement forfaitaire
            unique (PFU) de 31,4%</strong> (12,8% d'impôt + 18,6% de
            prélèvements sociaux, taux relevé par la loi de financement de la
            sécurité sociale pour 2026). Vous pouvez toutefois opter pour le barème
            progressif si cela est plus avantageux (notamment si vous avez de
            faibles revenus). Les plus-values immobilières sont en général
            déclarées par le notaire, sauf cas particuliers.
          </p>

          <h3>Revenus de capitaux mobiliers</h3>
          <p>
            Dividendes, intérêts de comptes à terme, coupons d'obligations :
            tous ces revenus doivent être déclarés. Là encore, le PFU (12,8%
            d'impôt plus les prélèvements sociaux, dont le taux sur les revenus
            de placement passe à 18,6% au 1er janvier 2026) s'applique par
            défaut, avec possibilité d'opter pour le barème progressif. Les intérêts du Livret A, du LDDS et du Livret Jeune
            restent exonérés d'impôt et de prélèvements sociaux.
          </p>

          <h2>Déductions et crédits d'impôt : réduisez votre facture fiscale</h2>
          <p>
            La législation fiscale française offre de nombreux mécanismes pour
            réduire le montant de votre impôt. Voici les principaux dispositifs
            à connaître.
          </p>

          <h3>Frais réels ou abattement de 10%</h3>
          <p>
            Par défaut, l'administration applique un{" "}
            <strong>abattement de 10%</strong> sur vos salaires pour tenir
            compte de vos frais professionnels. Cependant, si vos dépenses
            réelles dépassent ce forfait, vous avez intérêt à opter pour la{" "}
            <strong>déduction des frais réels</strong>. C'est souvent le cas si
            vous avez de longs trajets domicile-travail, des frais de repas
            importants ou des dépenses de formation. Pensez à conserver tous
            vos justificatifs pendant 3 ans.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg my-6 not-prose">
            <p className="font-semibold text-blue-800 mb-1">
              Astuce : quand opter pour les frais réels ?
            </p>
            <p className="text-blue-700 text-sm">
              Si vous habitez a plus de 30 km de votre lieu de travail et
              utilisez votre véhicule personnel, le barème kilométrique peut
              vous donner une déduction bien supérieure aux 10% forfaitaires.
              Faites le calcul avec notre{" "}
              <Link
                href="/outils/simulateur-impot-revenu"
                className="text-blue-600 hover:underline font-medium"
              >
                simulateur d'impôt
              </Link>{" "}
              pour comparer les deux options.
            </p>
          </div>

          <h3>Dons aux associations et organismes d'intérêt général</h3>
          <p>
            Les dons ouvrent droit à une{" "}
            <strong>réduction d'impôt de 66%</strong> du montant versé, dans la
            limite de 20% de votre revenu imposable. Pour les dons aux
            organismes d'aide aux personnes en difficulté (Restos du Coeur,
            Secours Populaire, etc.), la réduction est de{" "}
            <strong>75%</strong> dans la limite de 1 000 euros pour les dons
            versés jusqu'au 13 octobre 2025 et de 2 000 euros à partir du
            14 octobre 2025, puis 66% au-delà.
          </p>

          <h3>Emploi d'un salarié à domicile</h3>
          <p>
            L'emploi d'un salarié à domicile (ménage, garde d'enfants,
            soutien scolaire, jardinage, aide aux personnes âgées) donne droit
            à un <strong>crédit d'impôt de 50%</strong> des dépenses engagées,
            dans la limite de 12 000 euros par an (majore de 1 500 euros par
            enfant à charge ou membre du foyer de plus de 65 ans). C'est un{" "}
            <em>crédit</em> d'impôt, ce qui signifie qu'il bénéficie aussi aux
            foyers non imposables (remboursement par le fisc).
          </p>

          <h3>Transition énergétique (MaPrimeRenov')</h3>
          <p>
            Les dépenses de rénovation énergétique de votre résidence
            principale (isolation, changement de chauffage, pompe à chaleur)
            peuvent donner lieu à des aides et crédits d'impôt. Depuis 2020,
            MaPrimeRenov' a progressivement remplace le CITE (Crédit d'Impôt
            pour la Transition Énergétique), mais certaines dépenses engagées
            en 2025 peuvent encore ouvrir droit à des avantages fiscaux.
            Renseignez-vous sur le site de l'ANAH.
          </p>

          <AdBanner slot="blog-mid2" format="auto" className="my-8" />

          <h3>Investissement locatif (Pinel et Denormandie)</h3>
          <p>
            Si vous avez réalisé un investissement locatif dans le cadre du
            dispositif Pinel avant sa fermeture au 1er janvier 2025, vous bénéficiez d'une
            réduction d'impôt pouvant atteindre{" "}
            <strong>21% du prix du bien</strong> sur 12 ans (dans la limite de
            300 000 euros). Le dispositif Denormandie, similaire mais
            destiné à l'ancien avec travaux, reste en vigueur jusqu'au
            31 décembre 2027 pour certaines zones. Vérifiez vos engagements de location et déclarez
            correctement les montants dans les formulaires dédiés.
          </p>

          <h3>Plan d'Épargne Retraite (PER)</h3>
          <p>
            Les versements effectués sur un PER sont{" "}
            <strong>déductibles de votre revenu imposable</strong>, dans la
            limite de 10% de vos revenus professionnels de l'année précédente
            (avec un plafond et un plancher fixes chaque année). Pour les
            revenus 2025, le plafond de déduction est indique sur votre avis
            d'imposition 2025. C'est un excellent outil d'optimisation fiscale,
            surtout si vous êtes dans une tranche marginale élevée (30% ou
            plus).
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg my-6 not-prose">
            <p className="font-semibold text-blue-800 mb-1">
              Bon à savoir : cumul des plafonds PER
            </p>
            <p className="text-blue-700 text-sm">
              Si vous n'avez pas utilisé la totalité de votre plafond de
              déduction PER les années précédentes, vous pouvez reporter
              l'excédent sur les années suivantes : 3 ans pour les plafonds
              2024 et 2025, 5 ans à partir des plafonds 2026. Depuis le
              1er janvier 2026, les versements effectués après 70 ans ne sont
              plus déductibles. Cela permet de faire un
              versement exceptionnel une année et de déduire un montant plus
              important. Vérifiez votre plafond disponible sur votre dernier
              avis d'imposition.
            </p>
          </div>

          <h2>Comment estimer son impôt avant de déclarer</h2>
          <p>
            Avant même de remplir votre déclaration officielle, il est prudent
            d'estimer le montant de votre impôt. Cela permet d'anticiper une
            éventuelle régularisation (complément à payer ou remboursement) et
            de vérifier que vos choix fiscaux (frais réels, option PFU ou
            barème) sont les plus avantageux.
          </p>
          <p>
            Notre{" "}
            <Link
              href="/outils/simulateur-impot-revenu"
              className="text-blue-600 hover:underline font-medium"
            >
              simulateur d'impôt sur le revenu 2026
            </Link>{" "}
            vous permet de calculer instantanément votre impôt en fonction de
            votre situation familiale, de vos revenus et de vos déductions.
            Gratuit et sans inscription, il intègre le barème 2026 (revenus
            2025) et vous donne une estimation en quelques clics.
          </p>
          <p>
            Pensez également à vérifier l'impact de votre déclaration sur votre{" "}
            <strong>taux de prélèvement à la source</strong>. Si le taux
            calcule après votre déclaration est très différent de votre taux
            actuel, vous subirez soit un prélèvement plus élevé des septembre,
            soit un remboursement.
          </p>

          <h2>Les 7 erreurs les plus courantes (et comment les éviter)</h2>
          <p>
            Chaque année, des millions de déclarations contiennent des erreurs
            qui peuvent entraîner des pénalités, des redressements ou
            simplement un impôt trop élevé. Voici les pièges les plus
            fréquents.
          </p>

          <h3>1. Ne pas vérifier les montants pre-remplis</h3>
          <p>
            L'administration pre-remplit votre déclaration avec les
            informations transmises par les employeurs, les banques et les
            organismes sociaux. Mais des erreurs existent : salaire mal
            reporte, revenus de placement oubliés, pension alimentaire non
            intégrée. <strong>Vérifiez chaque case</strong> en comparant avec
            vos bulletins de paie et relevés bancaires.
          </p>

          <h3>2. Oublier de déclarer certains revenus</h3>
          <p>
            Revenus de locations meublées type Airbnb, ventes sur des
            plateformes en ligne dépassant certains seuils, revenus de
            cryptomonnaies, prestations en freelance : tous ces revenus sont
            imposables et doivent être déclarés. L'administration dispose
            d'outils de recoupement de plus en plus performants. Mieux vaut
            déclarer spontanément que de risquer un redressement.
          </p>

          <h3>3. Ne pas déclarer les comptes bancaires à l'étranger</h3>
          <p>
            Si vous détenez un compte bancaire, un compte de trading ou un
            compte sur une plateforme de cryptomonnaies à l'étranger, vous
            devez le déclarer via le{" "}
            <strong>formulaire 3916 ou 3916-bis</strong>. L'amende pour
            non-déclaration est de <strong>1 500 euros par compte</strong> et
            par année (10 000 euros si le compte est dans un État non
            coopératif). Cela concerne notamment les comptes Revolut, N26,
            Wise, Binance, Coinbase, etc.
          </p>

          <h3>4. Mal remplir les cases de la déclaration</h3>
          <p>
            Confusion entre cases 1AJ et 1BJ (déclarant 1 et 2), oubli de
            cocher la case T (parent isole), mauvaise case pour les pensions
            alimentaires versées : ces erreurs de saisie sont fréquentes et
            peuvent modifier significativement votre impôt. Prenez le temps de
            lire les intitules de chaque case et consultez la notice
            explicative en cas de doute.
          </p>

          <h3>5. Ne pas optimiser le choix entre PFU et barème progressif</h3>
          <p>
            Par défaut, vos revenus de capitaux mobiliers (dividendes, intérêts,
            plus-values) sont soumis au PFU (12,8% d'impôt sur le revenu, plus
            les prélèvements sociaux). Mais si votre taux marginal
            d'imposition est de 0% ou 11%, l'option pour le barème progressif
            peut être plus avantageuse. Attention : cette option est{" "}
            <strong>globale</strong>, elle s'applique à l'ensemble de vos
            revenus de capitaux mobiliers. Faites une simulation avant de
            cocher la case 2OP.
          </p>

          <h3>6. Oublier des déductions ou crédits d'impôt</h3>
          <p>
            Dons aux associations, cotisations syndicales, frais de garde
            d'enfants, versements PER, emploi à domicile : beaucoup de
            contribuables passent à cote de déductions auxquelles ils ont
            droit, simplement par méconnaissance. Consultez la liste complète
            des déductions et crédits dans la notice de votre déclaration, ou
            utilisez notre simulateur pour ne rien oublier.
          </p>

          <h3>7. Déclarer au dernier moment</h3>
          <p>
            Attendre le dernier jour, c'est risquer un bug technique, un oubli
            de justificatif ou une erreur de précipitation. Le site
            impôts.gouv.fr connaît des ralentissements importants les jours de
            date limite. Déclarez au moins une semaine à l'avance. De toute
            façon, vous pouvez modifier votre déclaration autant de fois que
            vous le souhaitez jusqu'à la date limite.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg my-6 not-prose">
            <p className="font-semibold text-blue-800 mb-1">
              Vous avez fait une erreur ?
            </p>
            <p className="text-blue-700 text-sm">
              Pas de panique. Le service de correction en ligne ouvre
              généralement en août et vous permet de modifier votre
              déclaration jusqu'en décembre. Les corrections spontanées ne
              sont pas pénalisées. Il vaut toujours mieux corriger soi-même
              que d'attendre un contrôle fiscal.
            </p>
          </div>

          <h2>Estimez votre impôt en quelques clics</h2>
          <p>
            Vous avez maintenant toutes les clés pour remplir votre
            déclaration 2026 en toute sérénité. Avant de vous lancer sur
            impôts.gouv.fr, faites une simulation rapide avec notre outil
            gratuit. Entrez votre situation familiale, vos revenus et vos
            déductions, et obtenez instantanément une estimation fiable de
            votre impôt sur le revenu 2026.
          </p>
          <p>
            Notre{" "}
            <Link
              href="/outils/simulateur-impot-revenu"
              className="text-blue-600 hover:underline font-medium"
            >
              simulateur d'impôt sur le revenu
            </Link>{" "}
            intègre le barème 2026 (revenus 2025), le calcul du quotient
            familial et le détail par tranche. Il ne tient pas compte de la
            décote, du plafonnement du quotient familial ni des réductions et
            crédits d'impôt : pour un calcul complet, utilisez le simulateur
            officiel d'impots.gouv.fr.
          </p>
        </div>

        <AdBanner slot="blog-bottom" format="horizontal" className="mt-8" />

        {/* CTA vers l'outil */}
        <div className="mt-10 bg-blue-50 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            Estimez votre impôt sur le revenu 2026
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Résultat instantané, gratuit, sans inscription.
          </p>
          <Link
            href="/outils/simulateur-impot-revenu"
            className="inline-block bg-blue-600 text-white font-medium px-8 py-3 rounded-xl hover:bg-blue-700 transition"
          >
            Simuler mon impôt
          </Link>
        </div>

        {/* Articles lies */}
        <div className="mt-10">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Outils associés
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/outils/simulateur-impot-revenu"
              className="card card-link p-5"
            >
              <span className="text-2xl">{"\uD83C\uDFDB\uFE0F"}</span>
              <h4 className="font-semibold mt-2">Simulateur impôt revenu</h4>
              <p className="text-sm text-gray-500 mt-1">
                Estimez votre impôt sur le revenu et optimisez votre fiscalité.
              </p>
            </Link>
            <Link
              href="/outils/calcul-salaire-brut-net"
              className="card card-link p-5"
            >
              <span className="text-2xl">{"\uD83D\uDCB0"}</span>
              <h4 className="font-semibold mt-2">Calcul salaire brut / net</h4>
              <p className="text-sm text-gray-500 mt-1">
                Convertissez votre salaire brut en net et vérifiez votre
                bulletin de paie.
              </p>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

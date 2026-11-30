import Link from "next/link";
import {
  IconArrowRight,
  IconLock,
  IconLink,
  IconSearch,
  IconShieldCheck,
  IconCalculator,
  IconFileTypePdf,
  IconShare3,
} from "@tabler/icons-react";
import TablerIcon from "@/components/TablerIcon";
import HeroSearch from "@/components/home/HeroSearch";
import MiniPret from "@/components/home/MiniPret";
import CategoryTabs, { type CategoryTab } from "@/components/home/CategoryTabs";
import CtaSearch from "@/components/home/CtaSearch";
import Faq from "@/components/ui/Faq";
import { outils, categories } from "@/data/outils";
import { silos, getSiloTools } from "@/data/silos";
import { toolSources } from "@/data/sources";
import { articles } from "@/data/articles";
import { JsonLd, faqJsonLd } from "@/lib/jsonld";
import { AdBanner } from "@/lib/adsense";
import { calculerPret, calculerSalaire, calculerNotaire, fmtEur, fmtEurDec } from "@/lib/calculateurs-server";

const faqQuestions = [
  {
    question: "Les outils de BonCalcul.fr sont-ils vraiment gratuits ?",
    answer:
      "Oui, tous nos outils de calcul sont 100 % gratuits, sans inscription et sans limite d'utilisation. Le site se finance grâce à une publicité discrète.",
  },
  {
    question: "Les résultats sont-ils fiables ?",
    answer:
      "Nos calculateurs utilisent les formules officielles et les taux en vigueur (barèmes fiscaux, taux de cotisations sociales, grilles IMC de l'OMS). Les résultats sont indicatifs et régulièrement mis à jour.",
  },
  {
    question: "Mes données personnelles sont-elles collectées ?",
    answer:
      "Non. Tous les calculs sont effectués directement dans votre navigateur. Aucune donnée personnelle n'est envoyée à nos serveurs ni stockée.",
  },
  {
    question: "Comment est calculée la mensualité d'un prêt immobilier ?",
    answer:
      "La mensualité est calculée avec la formule d'annuité constante : M = C × t / (1 - (1+t)^(-n)), où C est le capital emprunté, t le taux mensuel et n le nombre de mensualités. Notre simulateur intègre aussi l'assurance emprunteur.",
  },
  {
    question: "Quelle est la différence entre salaire brut et salaire net ?",
    answer:
      "Le salaire brut est la rémunération avant déduction des cotisations sociales salariales (retraite, CSG-CRDS, mutuelle). Le salaire net est ce que vous recevez sur votre compte, avant prélèvement à la source. En France, les cotisations salariales représentent environ 22 % du brut, mutuelle comprise, pour un non-cadre comme pour un cadre (l'écart entre les deux statuts est d'environ 0,2 point).",
  },
  {
    question: "Les frais de notaire sont-ils les mêmes partout en France ?",
    answer:
      "Non. Les droits de mutation varient selon le département (au 1er juin 2026, 89 départements appliquent 5 %, 11 restent à 4,5 % et l'Indre à 3,8 % ; les primo-accédants paient au plus 4,5 %). De plus, les frais diffèrent entre l'ancien (7-8 % du prix) et le neuf (2-3 % du prix). Notre calculateur prend en compte ces différences.",
  },
];

/** Une phrase par famille d'outils (reprend le texte de présentation de l'ancienne page). */
const categoryText: Record<string, string> = {
  finance:
    "Prêt immobilier, frais de notaire, capacité d'emprunt (règle des 35 % du HCSF), impôt, taux de prélèvement à la source, flat tax ou barème, droits de succession, TVA et intérêts du Livret A.",
  emploi:
    "Chômage (ARE), indemnités journalières, congés payés, congé de naissance, âge de départ et montant de la retraite, rupture conventionnelle, SMIC, coût d'un salarié et micro-entreprise (charges, seuil de TVA).",
  immobilier:
    "Rentabilité locative, location meublée (LMNP), révision du loyer (IRL), DPE 2027, plus-value, surface Carrez, PTZ 2026, crédit consommation et rachat de crédit.",
  quotidien: "Pourcentages, conversion d'unités, âge exact, durée entre deux dates et aide au logement (APL).",
  auto: "Coût de la carte grise 2026 (malus compris), recharge d'une voiture électrique, consommation, coût réel au kilomètre et frais kilométriques.",
  sante: "IMC, poids idéal selon 4 formules, masse grasse, besoins caloriques, ovulation et date d'accouchement.",
};

const popular = [
  "simulateur-pret-immobilier",
  "calcul-salaire-brut-net",
  "calcul-frais-de-notaire",
  "simulateur-smic",
  "calcul-tva",
  "calcul-imc",
];

export default function HomePage() {
  // Exemples réels, calculés au build avec les mêmes fonctions que les pages du site
  const pret = calculerPret(250000, 20, 3.5);
  const salaire = calculerSalaire(3000, "non-cadre");
  const notaire = calculerNotaire(300000, "ancien");

  const sourceNames = [...new Set(toolSources.flatMap((s) => s.sources.map((x) => x.name.split(" — ")[0])))].filter(
    (n) => !/^Formule|^Code du travail$/.test(n),
  );

  const tabs: CategoryTab[] = silos.map((s) => {
    const tools = getSiloTools(s);
    const names = [
      ...new Set(
        toolSources
          .filter((t) => s.toolSlugs.includes(t.slug))
          .flatMap((t) => t.sources.map((x) => x.name.split(" — ")[0]))
          .filter((n) => !/^Formule/.test(n)),
      ),
    ];
    return {
      slug: s.slug,
      label: s.shortTitle,
      intro: s.intro.split(". ").slice(0, 2).join(". ").replace(/\.?$/, "."),
      count: tools.length,
      sources: names.length,
      sourceNames: names.join(", "),
      tools: tools.map((o) => ({ slug: o.slug, shortTitle: o.shortTitle, icon: o.icon })),
    };
  });

  const latest = [...articles].sort((a, b) => b.dateModified.localeCompare(a.dateModified)).slice(0, 3);

  return (
    <>
      <JsonLd data={faqJsonLd(faqQuestions)} />

      {/* ───────────── Haut de page ───────────── */}
      <section className="under-nav relative isolate overflow-hidden [--under-pad:48px] sm:[--under-pad:64px]">
        <div className="aura aura-fade" aria-hidden="true">
          <i />
        </div>

        <div className="wrap hero-in flex flex-col items-center text-center">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            <span className="badge">
              <IconCalculator size={22} stroke={1.7} className="text-brand" aria-hidden="true" />
              <span>
                <small>100 % gratuit</small>
                <strong>{outils.length} outils de calcul</strong>
              </span>
            </span>
            <span className="badge">
              <IconShieldCheck size={22} stroke={1.7} className="text-brand" aria-hidden="true" />
              <span>
                <small>Sources officielles</small>
                <strong>Barèmes et taux 2026</strong>
              </span>
            </span>
          </div>

          <h1 className="display t-hero mt-9">
            Calculez tout,
            <br />
            <span className="accent">simplement.</span>
          </h1>

          <p className="lead mt-6 max-w-[48ch]">
            Simulateurs et outils de calcul gratuits pour vos finances, vos projets immobiliers et votre quotidien.
            Résultats instantanés, sans inscription.
          </p>

          <div className="mt-9 w-full max-w-[640px]">
            <HeroSearch />
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Outils les plus utilisés">
            {popular.map((slug) => {
              const o = outils.find((x) => x.slug === slug);
              return o ? (
                <Link key={slug} href={`/outils/${slug}`} className="chip">
                  {o.shortTitle}
                </Link>
              ) : null;
            })}
          </div>
        </div>

        {/* Visuel : trois résultats réels sur un ruban */}
        <div className="hv" aria-hidden="true">
          <svg className="hv-ribbon" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMid slice">
            <path id="hv-path" d="M-60 250 C 260 120, 520 300, 820 190 S 1340 60, 1680 170" fill="none" stroke="var(--brand)" strokeWidth="46" strokeLinecap="round" />
            {/* 10 répétitions forcées à 640 unités chacune : le décalage de -640 boucle sans à-coup */}
            <text className="hv-ribbon-text" dy="8">
              <textPath href="#hv-path" startOffset="0" textLength="6400" lengthAdjust="spacing">
                {"CALCULER · COMPARER · DÉCIDER · ".repeat(10)}
                <animate attributeName="startOffset" from="0" to="-640" dur="16s" repeatCount="indefinite" />
              </textPath>
            </text>
          </svg>

          <div className="hv-card hv-1 glass">
            <p className="hv-k">Prêt immobilier</p>
            <p className="hv-s">250 000 € · 20 ans · 3,50 %</p>
            <p className="hv-v num">
              {fmtEurDec(pret.mensualite)}
              <span> / mois</span>
            </p>
            <div className="hv-bars">
              {[38, 52, 46, 64, 58, 76, 70, 88].map((h, i) => (
                <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }} />
              ))}
            </div>
          </div>

          <div className="hv-card hv-2 glass">
            <p className="hv-k">Salaire brut → net</p>
            <p className="hv-s">3 000 € brut · non-cadre</p>
            <p className="hv-v num">
              {fmtEur(salaire.netMensuel)}
              <span> net / mois</span>
            </p>
            <div className="hv-split">
              <i style={{ width: `${(1 - salaire.charges) * 100}%` }} />
              <i />
            </div>
            <div className="hv-legend">
              <span>Net {Math.round((1 - salaire.charges) * 100)} %</span>
              <span>Cotisations {Math.round(salaire.charges * 100)} %</span>
            </div>
          </div>

          <div className="hv-card hv-3 glass">
            <p className="hv-k">Frais de notaire · ancien</p>
            <p className="hv-s">Bien à 300 000 €</p>
            <p className="hv-v num">≈ {fmtEur(notaire.totalFrais)}</p>
            <span className="hv-pill">{notaire.pourcentage.toLocaleString("fr-FR", { maximumFractionDigits: 1 })} % du prix</span>
          </div>
        </div>
      </section>

      {/* ───────────── Pourquoi ───────────── */}
      <section className="section !pt-8 sm:!pt-12">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.02fr] lg:gap-20">
          <div className="reveal">
            <h2 className="display t-lg">
              Fini les tableurs et les calculs sur un coin de table.{" "}
              <span className="accent">Le bon chiffre, en quelques secondes.</span>
            </h2>
            <ul className="dot-list mt-10">
              <li>
                <strong>Les futurs propriétaires</strong> comparent mensualité, frais de notaire et capacité d&apos;emprunt
                avant de rencontrer leur banque.
              </li>
              <li>
                <strong>Les salariés</strong> vérifient leur net, leurs heures supplémentaires ou une indemnité de
                rupture.
              </li>
              <li>
                <strong>Les indépendants</strong> estiment leurs cotisations, leur TVA et leur impôt sans attendre le
                bilan.
              </li>
            </ul>
            <p className="mt-9 flex items-start gap-2.5 text-[15px] leading-relaxed text-mute">
              <IconLock size={19} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              Tout est calculé dans votre navigateur : aucune donnée n&apos;est envoyée à nos serveurs ni conservée.
            </p>
          </div>
          <div className="reveal">
            <MiniPret />
          </div>
        </div>
      </section>

      {/* ───────────── Sources (bandeau défilant) ───────────── */}
      <section className="pb-6" aria-labelledby="sources-titre">
        <p id="sources-titre" className="eyebrow block text-center">
          Des calculs fondés sur les sources officielles
        </p>
        <div className="marquee mt-7">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div key={k} className="flex gap-14" aria-hidden={k === 1 ? "true" : undefined}>
                {sourceNames.map((n) => (
                  <span key={n} className="marquee-item">
                    {n}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Tous les outils ───────────── */}
      <section id="outils" className="section">
        <div className="wrap">
          <div className="max-w-3xl reveal">
            <p className="eyebrow">{outils.length} outils gratuits</p>
            <h2 className="display t-lg mt-4">Tous vos calculs du quotidien, au même endroit.</h2>
            <p className="lead mt-5">
              Finance, immobilier, emploi, santé, automobile : chaque outil applique les formules et barèmes officiels,
              et de nouveaux calculateurs arrivent régulièrement.
            </p>
          </div>

          <AdBanner slot="home-after-hero" format="horizontal" className="mt-10" />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((cat) => {
              const list = outils.filter((o) => o.categorie === cat.id);
              return (
                <div key={cat.id} className="card reveal flex flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span className="ico">
                      <TablerIcon name={cat.icon} size={22} />
                    </span>
                    <h3 className="t-sm">{cat.label}</h3>
                    <span className="ml-auto text-[13px] font-semibold text-mute num">{list.length}</span>
                  </div>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-mute">{categoryText[cat.id]}</p>
                  <div className="mt-4 border-t border-[var(--line)] pt-3">
                    {list.map((o) => (
                      <Link key={o.slug} href={`/outils/${o.slug}`} className="tool-row">
                        <TablerIcon name={o.icon} size={18} className="shrink-0 text-mute" />
                        <span className="truncate">{o.shortTitle}</span>
                        <IconArrowRight size={16} className="arrow" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── Comment ça marche (étapes reliées) ───────────── */}
      <section className="section relative isolate">
        <div className="aura aura-soft aura-fade-y" aria-hidden="true">
          <i />
        </div>
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="eyebrow">Simple de bout en bout</p>
            <h2 className="display t-lg mt-4">Un calcul juste, expliqué, prêt à partager.</h2>
          </div>

          <div className="steps mt-14">
            <div className="step glass reveal">
              <div className="step-visual dots grid place-items-center">
                <div className="w-[82%]">
                  <div className="flex h-11 items-center gap-2 rounded-full bg-white px-4 text-[14px] text-ink shadow-sm">
                    <IconSearch size={16} className="text-brand" aria-hidden="true" />
                    frais de n<span className="caret" />
                  </div>
                  <div className="mt-2 flex items-center gap-2 rounded-xl bg-brand-soft px-3 py-2 text-[13px] font-medium text-ink">
                    <TablerIcon name="file-text" size={16} className="text-brand" /> Frais de notaire
                  </div>
                </div>
              </div>
              <span className="ico">
                <IconSearch size={22} aria-hidden="true" />
              </span>
              <h3 className="t-sm mt-5">Trouvez votre outil</h3>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-mute">
                Tapez quelques lettres ou parcourez les catégories : chaque calcul du quotidien à son outil dédié.
              </p>
            </div>

            <div className="step glass reveal">
              <span className="step-link" aria-hidden="true">
                <IconLink size={17} />
              </span>
              <div className="step-visual dots grid place-items-center">
                <div className="grid w-[82%] gap-2.5">
                  <div className="flex h-10 items-center justify-between rounded-xl bg-white px-3.5 text-[14px] shadow-sm">
                    <span className="text-mute">Prix du bien</span>
                    <span className="num font-semibold text-ink">300 000 €</span>
                  </div>
                  <div className="flex h-10 items-center justify-between rounded-xl bg-white px-3.5 text-[14px] shadow-sm">
                    <span className="text-mute">Type</span>
                    <span className="font-semibold text-ink">Ancien</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white">
                    <div className="h-full w-[62%] rounded-full bg-brand" />
                  </div>
                </div>
              </div>
              <span className="ico">
                <IconCalculator size={22} aria-hidden="true" />
              </span>
              <h3 className="t-sm mt-5">Entrez vos chiffres</h3>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-mute">
                Le résultat se met à jour à chaque saisie, avec le détail du calcul et les barèmes appliqués.
              </p>
            </div>

            <div className="step glass reveal">
              <span className="step-link" aria-hidden="true">
                <IconLink size={17} />
              </span>
              <div className="step-visual dots grid place-items-center">
                <div className="w-[82%] rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-[12px] text-mute">Frais de notaire estimés</p>
                  <p className="num text-[24px] font-semibold tracking-tight text-ink">{fmtEur(notaire.totalFrais)}</p>
                  <div className="mt-2 flex gap-2">
                    <span className="inline-flex h-7 items-center gap-1 rounded-full bg-ink px-2.5 text-[11.5px] font-semibold text-white">
                      <IconFileTypePdf size={13} aria-hidden="true" /> PDF
                    </span>
                    <span className="inline-flex h-7 items-center gap-1 rounded-full border border-[var(--line-strong)] px-2.5 text-[11.5px] font-semibold text-ink">
                      <IconShare3 size={13} aria-hidden="true" /> Partager
                    </span>
                  </div>
                </div>
              </div>
              <span className="ico">
                <IconShare3 size={22} aria-hidden="true" />
              </span>
              <h3 className="t-sm mt-5">Gardez ou partagez</h3>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-mute">
                Exportez le résultat en PDF ou partagez-le par lien : pratique pour en parler avec votre banque ou vos
                proches.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Par thème (onglets) ───────────── */}
      <section className="section">
        <div className="wrap">
          <div className="max-w-4xl reveal">
            <p className="eyebrow">Par thème</p>
            <h2 className="display t-lg mt-4">Un outil pour chaque étape de la vie : acheter, travailler, déclarer, rouler.</h2>
          </div>
          <div className="mt-12">
            <CategoryTabs tabs={tabs} />
          </div>
        </div>
      </section>

      <AdBanner slot="home-after-tools" format="auto" className="wrap" />

      {/* ───────────── Guides ───────────── */}
      <section className="section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6 reveal">
            <div className="max-w-2xl">
              <p className="eyebrow">Guides pratiques</p>
              <h2 className="display t-lg mt-4">Comprendre avant de calculer.</h2>
            </div>
            <Link href="/blog" className="btn btn-glass">
              Tous les guides ({articles.length})
              <IconArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {latest.map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="card card-link reveal flex flex-col p-6">
                <p className="text-[13px] text-mute">
                  <time dateTime={a.dateModified}>
                    {new Date(`${a.dateModified}T12:00:00Z`).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </time>{" "}
                  · {a.readTime} de lecture
                </p>
                <h3 className="mt-3 text-[19px] font-bold leading-snug tracking-[-0.015em] text-ink">{a.title}</h3>
                <p className="mt-2.5 line-clamp-3 text-[15px] leading-relaxed text-mute">{a.description}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14.5px] font-semibold text-brand">
                  Lire le guide <IconArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq items={faqQuestions} />
      <AdBanner slot="home-after-faq" format="horizontal" className="wrap" />

      {/* ───────────── Appel final ───────────── */}
      <section className="cta-band">
        <div className="aura aura-bottom" aria-hidden="true">
          <i />
        </div>
        <div className="wrap reveal">
          <h2 className="display t-xl mx-auto max-w-[18ch]">Votre prochain calcul vous attend.</h2>
          <p className="lead mt-5">Gratuit, sans inscription, sans envoi de données.</p>
          <div className="mt-10">
            <CtaSearch />
          </div>
        </div>
      </section>
    </>
  );
}

# BonCalcul.fr — Instructions pour Claude

## Stack technique
- **Framework** : Next.js 16 (App Router), TypeScript strict, React 19
- **Styling** : Tailwind CSS 4 (PostCSS), pas de CSS modules
- **Hébergement** : Vercel — PAS d'auto-deploy, toujours `npx vercel --prod` manuellement
- **Repo local** : `~/Developer/boncalcul` (depuis le 27/11/2026 ; la copie `~/Documents/Projects/boncalcul` iCloud est PÉRIMÉE)
- **Analytics** : Google Analytics (G-1SRYNGFWJE), lazyOnload. Accès API via compte de service GA4 (`ga4-reader@boncalculbonnedemarche.iam.gserviceaccount.com`, Lecteur sur `properties/530185792`) — clé JSON hors repo, dans le scratchpad de session Claude.
- **Monétisation** : AdSense seul (annonces automatiques via le script du `<head>`). Ezoic refusé puis **retiré du code** (branche `refonte-spira`, voir plus bas)

## Monétisation — état au 19/08/2026

### Trafic réel (GA4, 28 derniers jours au 18/08)
~900 sessions/mois, ~920 pages vues/mois. Top pages : simulateur SMIC, heures sup, calcul poids idéal. Aucune des 145 pages `[params]` (TVA/salaire/prêt/notaire) n'apparaît dans le top trafic — trop faible pour Mediavine (50k sessions/mois) ou Raptive (100k pages vues/mois) ; seul Ezoic n'a pas de seuil, mais refusé quand même.

### Ezoic Incubator
- **Refusé** ("Not Approved", raison non détaillée par Ezoic). Ne pas retenter tant que le trafic n'a pas significativement augmenté.
- **Retiré le 29/11/2026** (commit `69c49b9`, branche `refonte-spira`) : les 3 scripts bloquaient l'affichage, renvoyaient « Monetization not allowed for site » (403) sur chaque page et leur bandeau de consentement floutait tout le site à la 1re visite (« 1 244 partenaires »). Le consentement publicitaire est assuré par le message Google (Funding Choices, déjà chargé par AdSense).
- ⚠️ Le redirect `/ads.txt` vers Ezoic dans `next.config.ts` a été **supprimé** le 18/08 (pointait vers un `EZOIC_PUBLISHER_ID` placeholder jamais rempli → 404 en prod, cassait le vrai ads.txt AdSense depuis mai).
- `lib/adsense.tsx` : `AdBanner` n'affiche un bloc que si un identifiant d'unité AdSense **numérique** est renseigné dans `AD_SLOTS` (sinon rien, pas de trou blanc). Emplacements : home-after-hero, home-after-tools, home-after-faq, hub-after-hero, hub-bottom, tool-after-result, tool-after-faq, tool-bottom.

### AdSense
- Publisher ID : ca-pub-3309542681536044 (compte partagé avec BonneDemarche — un seul compte AdSense par personne, recommandé par Google)
- 1er refus 12/05 : "contenu insuffisant"
- 2e refus (constaté 18/08) : **"Contenu à faible valeur informative"** — cause identifiée : 145 pages générées par combinaison de paramètres (TVA 52, salaire 26, prêt 45, notaire 22) contre 81 pages rédigées à la main (36 outils + 45 articles), donc majorité du site en gabarits quasi-dupliqués.
- **Fix appliqué et déployé le 18/08** (commit `a5ead36`) : ajout d'un bloc de contenu réel et différenciant par gabarit — PAS de noindex/masquage (décision explicite : pas de manip qui se ferait démasquer par un re-contrôle AdSense après approbation) :
  - Prêt immobilier → tableau mensualité selon 4 taux (3%/3,5%/4%/4,5%)
  - TVA → encadré "à quoi s'applique ce taux" (usage réel par taux en France)
  - Frais de notaire → note sur la variation départementale du taux (biens anciens)
  - Salaire brut/net → comparaison en % du SMIC
- **Prochaine étape** : attendre le recrawl Google (3-5 jours après déploiement, donc ~22-23/08) avant de recocher "Je confirme que j'ai corrigé les problèmes" + "Demander un examen" dans le dashboard AdSense. Ne PAS redemander l'examen avant ce délai.

## Architecture

```
src/
├── app/
│   ├── layout.tsx          # Inter + AdSense + GA + Header/Footer (plus d'Ezoic)
│   ├── page.tsx            # Homepage
│   ├── blog/               # 45 articles (listing + pages individuelles)
│   └── outils/             # 50 calculateurs
│
├── components/
│   ├── Header.tsx / Footer.tsx / Logo.tsx / SearchPalette.tsx (recherche ⌘K)
│   ├── SiloHub.tsx         # Composant réutilisable hubs catégories
│   ├── home/               # sections de l'accueil (HeroSearch, MiniPret, CategoryTabs, CtaSearch)
│   └── ui/                 # PageHero, ToolHero (fil d'Ariane + JSON-LD), Faq
│
├── data/
│   ├── articles.ts         # 45 articles — ajouter ici pour tout nouvel article
│   ├── outils.ts           # 50 outils
│   └── silos.ts            # 5 silos SEO
│
└── lib/
    └── adsense.tsx         # AdBanner → unités AdSense (vide tant qu'aucun ID numérique)
```

## Conventions

### Nouvel outil
1. `data/outils.ts` + `data/sources.ts` + `data/silos.ts`
2. `outils/[slug]/Component.tsx` (use client) + `page.tsx` (server)
3. Structure page.tsx : metadata → JsonLd → `<ToolHero slug title lead />` → composant → AdBanner(tool-after-result) → `<Faq items={faqQuestions} title=… />` → AdBanner(tool-after-faq) → SEO (`.card p-6`) → AdBanner(tool-bottom)
4. **Texte accentué** (le site avait ~5 900 accents manquants, corrigés le 29/11/2026) ; ne jamais écrire `€` après `fmtEur()` / `fmtEurDec()` (ils l'ajoutent déjà)

### Nouvel article blog
1. `data/articles.ts` (slug, title, description, datePublished, dateModified, readTime, tags)
2. `blog/[slug]/page.tsx` : 700-900 mots, tableaux, CTAs vers outils
3. Sitemap et listing se mettent à jour automatiquement

## Déploiement
```bash
npm run build        # toujours vérifier 0 erreur avant push
git add . && git commit -m "feat: ..."
git push origin main
# Déployer depuis une copie SANS .git ni .env.local (blocage Vercel COMMIT_AUTHOR_REQUIRED) :
#   git archive HEAD | tar -x -C /tmp/bc-deploy && cp -r .vercel /tmp/bc-deploy/ && cd /tmp/bc-deploy && npx vercel --prod
# puis vérifier « ● Ready » (npx vercel ls) et le domaine servi (vercel inspect www.boncalcul.fr)
```

## Interdits
- `next/dynamic` avec `ssr: false` dans les Server Components
- Hardcoder les articles dans le sitemap (toujours passer par articles.ts)
- Pousser sans builder

## Charte « verre clair » façon spira.ai (29/11/2026) — EN LIGNE

Demande d'Arnaud : organisation, animations et charte de https://spira.ai/ adaptées, expérience fluide, rapide, sans
« aspect site fait par IA ». Même charte que BonneDemarche (fichier commun) et proche d'AchatImmo / Salon du Mariage.

- **`src/app/charte.css`** = fichier COMMUN aux 2 sites (identique dans bonnedemarche) ; seules les variables de marque
  (`--brand*`, `--aura-*`, `--paper`, `--ink`, `--mute`) changent, dans `globals.css`. Classes dans `@layer components`.
  Titres : `.display` + `.t-hero/.t-xl/.t-lg/.t-md/.t-sm` (PAS `h-xl`… : collision avec l'utilitaire de hauteur Tailwind).
  `.eyebrow`, `.lead`, `.btn(-ink/-brand/-glass/-sm/-lg)`, `.cta-pill`+`.cta-dot`, `.glass`, `.card`, `.card-link`, `.panel`
  (calculateurs), `.chip`, `.badge`, `.ico`, `.aura` (+`-soft/-fade/-fade-y/-bottom/-bleed`), `.nav*`, `.crumbs`,
  `.page-hero`, `.under-nav`, `.steps/.step`, `.tabs/.tab`, `.stat`, `.marquee`, `.faq*`, `.footer-card`, `.tool-row`,
  `.search-pill`, `.palette*`, `.hv*` (visuel de l'accueil), `.prose` (texte long), `.reveal`, `.hero-in`.
- `@theme` : arrondis et ombres adoucis sur TOUT le site (les ~200 fichiers en `rounded-xl/shadow-sm/shadow-lg` en héritent).
- Police **Inter** auto-hébergée (`next/font`), thème clair uniquement (`@custom-variant dark`).
- Animations CSS seules : halos qui dérivent, ruban SVG (SMIL), bandeau des sources, cartes qui flottent, apparition au
  défilement (`animation-timeline: view()` si supporté ; contenu toujours visible sans JS), tout coupé si « réduire les animations ».
- **Corrigé au passage** : bordures noires de Tailwind 4 ; `prose` sans effet (plugin typography jamais installé → les
  45 articles n'avaient aucune mise en forme) ; « € € » sur les pages salaire/prêt (titres Google compris) ; ~5 900 accents
  manquants (outil AST, voir commit `05f09c1`) ; triangles ▼ ; contraste AA.
- Mesures (téléphone simulé CPU×4/4G, médiane de 3) : accueil LCP 4,8 s → 0,9 s ; simulateur de prêt 4,1 s → 1,5 s ; CLS 0.
- Audit automatique : 237 pages du plan du site (ordi) + 106 (téléphone) : 0 erreur JS, 0 débordement, 1 H1/page, 0 lien mort.
- À trancher par Arnaud (non fait) : FAQ « taux … en 2025 » du simulateur de prêt ; 14 outils avec sources datées de juin 2025
  (`data/sources.ts`, le repère « Barèmes vérifiés » n'apparaît que si la vérification a moins d'un an).

## Mises en ligne du 29/11/2026 (GO d'Arnaud)
- Refonte « verre clair » : `dpl_88LCuGC8sJzjzAoNMQ1S5GbPUrzU` ; consentement cookies : `dpl_5ka3Ntk315NvvqNu7Gange1fV3HQ` (production, ● Ready, servi par le domaine www).
  Déployés depuis une copie `git archive HEAD` (sans `.git` ni `.env.local`) + `.vercel/project.json`.
- Retour arrière vers la version d'avant refonte : `npx vercel@latest promote dpl_DvufT5rh214Y7SjR8kowZQG91e5n --scope arnauds-projects-84fc44a0`.
- Vérifié en ligne : audit Playwright de toutes les pages du plan du site (ordi + téléphone) = 0 anomalie ; LCP ≈ 1,2 s, CLS 0.

## Consentement cookies (29/11/2026) — `src/components/ConsentManager.tsx` (fichier identique sur les 2 sites)
- Rien ne trace avant un choix : Google Analytics (`G-1SRYNGFWJE`) chargé seulement après « Accepter » ; demandes AdSense en pause
  (`pauseAdRequests=1` posé dans le `<head>` AVANT le script AdSense, levé après accord). Le script AdSense reste dans le
  `<head>` (validation du site par AdSense).
- « Refuser » aussi simple qu'« Accepter » ; choix conservé 13 mois (accord) / 6 mois (refus) ; clé localStorage `consent-v1`.
- « Gérer les cookies » : pied de page + page Confidentialité (§ 3.3-3.4). Le retrait efface les cookies `_ga`.
- Testé en ligne (Playwright) : 1re visite / refus → aucun traceur ni cookie `_ga` ; accord → GA + annonces ; retrait → coupé.
- Ne pas activer en plus le message « Réglementations européennes » d'AdSense sans retirer ce bandeau (deux bandeaux).

## Mise à jour des contenus du 29/11/2026 (branche `maj-contenus`, commit `389d1a9`)
Vérification de TOUS les chiffres des 36 outils et 45 articles sur sources officielles (service-public.gouv.fr, URSSAF,
Unédic, impots.gouv/BOFiP, Légifrance, Banque de France, CAF…) ; en cas de doute rien n'a été changé.
- **SMIC = `src/lib/smic.ts` (table datée, source unique).** Ajouter chaque revalorisation dans `SMIC_PERIODES` ; le
  simulateur, les pages salaire [params], la FAQ Emploi, l'article SMIC et l'infographie suivent. Les pages qui citent le
  SMIC ont `export const revalidate = 86400` (régénération quotidienne : bascule automatique au 1er décembre 2026).
- Calculateurs corrigés (pas seulement datés) : impôt (plafonnement du QF, décote, parent isolé, seuil 61 €), notaire
  (DMTO réels par département, TVA des émoluments, CSI), PTZ, APL (formule officielle), surtaxe plus-value, retraite
  (âge par génération + décote qui était doublée), ARE, rupture conventionnelle (40 %), micro-entrepreneur, coût employeur
  (RGDU, `calculerCoutSalarie()` exportée), pension alimentaire (`BAREME` exporté), TVA, frais km (bug moto).
- Infographies SMIC / chômage / pension / coût salarié : dérivées des calculateurs (plus de chiffres recopiés).
- Taux cadre ramené à 22,2 % (écart réel cadre/non-cadre ≈ 0,2 point depuis la fusion Agirc-Arrco, simulateur URSSAF).
- Restent à trancher : surface Carrez (sources fausses dans `sources.ts`, FAQ contradictoire sur le « professionnel »),
  date d'accouchement à 40 SA (usage français 41 SA), ovulation 6 vs 7 jours, forfait débours notaire (non officiel).

## Nouveaux contenus du 29/11/2026 — EN LIGNE (`dpl_5JooKxvfbR9jVqjdTipWQn5XoA5c`, main `71a2f55`)
14 calculateurs ajoutés (liste d'origine : `todo/nouveaux-calculateurs-2026-11.md`) → **50 outils** :
congé de naissance, âge de départ à la retraite, IJ arrêt maladie, indemnité de congés payés, révision de loyer IRL,
DPE 2027 (interdictions de location), droits de succession, LMNP micro-BIC ou réel, coût de la carte grise, recharge
de voiture électrique, intérêts du Livret A, taux de prélèvement à la source, flat tax ou barème, seuil de franchise de TVA.
- Rédigés par des agents dans `src/data/_nouveaux/` (dossier supprimé), fusionnés à la main dans `outils.ts`, `sources.ts`,
  `silos.ts` ; icônes ajoutées dans `TablerIcon.tsx`. `simulateur-impot-revenu` exporte `calculerImpot()` (réutilisé par
  flat tax) ; `simulateur-retraite/generations.ts` = tableau par génération commun aux 2 outils retraite.
- Vérifié : build 256 pages ; audit 251 pages ordi + 121 téléphone (local ET en ligne) = 0 anomalie ; 50 calculateurs
  manipulés = 0 anomalie ; liens croisés BC ↔ BD tous valides.
- **Entretien** : IRL = table trimestrielle à compléter (`calcul-revision-loyer-irl/irl.ts`) ; abattement PAS contrats
  courts 766 € lié au SMIC → à revoir après le 1/12/2026 (`calcul-taux-prelevement-source/grilles.ts`) ; plafond SS du
  congé de naissance (3 163,95 €) chaque 1er janvier ; taux du Livret A (1er février / 1er août).
- Doutes laissés visibles : demi-taux IDF sur la majoration de 14 € de la carte grise (les deux montants affichés) ;
  prélèvements sociaux LMNP 18,6 % (déduits, non publiés tels quels) ; formule des IJ du congé de naissance.
- Retour arrière : `npx vercel@latest promote dpl_5rRGL8esQghr68StUXCdGemySeqB --scope arnauds-projects-84fc44a0`.
- Les déploiements « Canceled » après chaque push = Ignored Build Step (voulu : pas d'auto-deploy).

## 13/12/2026 — Liens vers docurbanisme.com (demande d'Arnaud, maillage entre ses sites)
- 4 liens dans le texte, un par page, ancres et pages d'arrivée différentes, suivis (pas de nofollow), nouvel onglet :
  `/outils/calcul-frais-de-notaire` (carte « Ancien vs neuf ») → `/terrain-constructible` ; `/blog/guide-frais-de-notaire-2026`
  (terrain à bâtir) → `/guide/zones-plu` ; `/blog/acheter-immobilier-printemps-2026` (checklist, compromis) → `/guide/plu` ;
  `/blog/plus-value-immobiliere-abattement-detention` (nouveau § « Vendre une partie de son terrain ») → `/guide/division-parcellaire`.
- EN LIGNE `dpl_3vJMcEQiAR5d5QTzRypKeL6ksyRF` (main `79eba9c`). Retour arrière :
  `npx vercel@54.7.1 promote dpl_F2Fo9JfRcHZJiR9A1MxZ69aDvy5y --scope arnauds-projects-84fc44a0`.
- ⛔ Ne pas en ajouter sur les pages générées par paramètres (TVA, salaire, prêt, notaire) : un lien répété sur des centaines de pages
  quasi identiques ressemble à un lien de site entier. La mise à jour automatique mensuelle ne doit pas retirer ces liens.

## Mise à jour AUTOMATIQUE (30/11/2026) — site « passif », sans validation d'Arnaud
Le 1er de chaque mois, le serveur 2 analyse les 2 sites, met en place SEUL les corrections et nouveautés (3 au plus par
site), les contrôle (build, audit de toutes les pages, test des 50+ calculateurs, relecture des chiffres par un 2e agent),
les MET EN LIGNE sans GO (exception voulue par Arnaud, pour ces 2 sites seulement) et envoie un mail par nouveauté.
Code et mode d'emploi : dépôt **bonnedemarche**, `ops/rapport-mensuel/` et section « Mise à jour AUTOMATIQUE » de son
CLAUDE.md. Les commits du système s'appellent `auto: <titre>` ; la liste est dans « Journal des mises à jour
automatiques » en bas de ce fichier. Avant de travailler à la main sur ce dépôt : `git pull` (le serveur pousse sur main).
**Reprise (état au 30/11/2026, choses à faire, commandes)** : section « ▶️ REPRISE » du CLAUDE.md de bonnedemarche.

## Journal des mises à jour automatiques
Écrit par `ops/rapport-mensuel/appliquer.py` (dépôt bonnedemarche) après contrôles, relecture et mise en ligne.
- 01/12/2026 · nouveau calculateur · Estimateur de prime d'activité · /outils/estimateur-prime-activite, /outils/simulateur-apl, /outils/simulateur-smic, /outils/calcul-salaire-brut-net

import type { Post } from "../posts";

// Our own count of the tech job postings seen online in Île-de-France from
// Oct 4 to Dec 22, 2026 (company_jobs, app-azerit). No employer is named. The
// share of postings showing a salary is corrected with 376 pages opened at
// random: 15.4% read automatically, 19.4% once corrected.
const post: Post = {
  slug: "offres-emploi-tech-ile-de-france",
  date: "2026-12-22",
  author: "Jacques Mougeot",
  category: "hiring-signals",
  cover: {
    figure: { en: "19%", fr: "19 %" },
    caption: {
      en: "of the tech jobs posted by employers in the Paris region show a salary (Azerit, 2026)",
      fr: "des offres tech publiées par les employeurs en Île-de-France affichent un salaire (Azerit, 2026)",
    },
  },
  sources: [
    {
      url: "https://www.senat.fr/leg/pjl25-944.html",
      en: "French Senate, bill no. 944 on pay transparency, tabled on Sep 10, 2026 (article 4: job postings)",
      fr: "Sénat, projet de loi n° 944 sur la transparence des rémunérations, déposé le 10 septembre 2026 (article 4 : offres d'emploi)",
    },
    {
      url: "https://hiringlab.indeed.com/fr/blog/2026/05/11/la-transparence-des-salaires-en-europe-reste-une-perspective-lointaine/",
      en: "Indeed Hiring Lab, pay transparency in Europe (May 2026): 43% of French postings show a salary",
      fr: "Indeed Hiring Lab, la transparence des salaires en Europe (mai 2026) : 43 % des offres françaises affichent un salaire",
    },
  ],
  en: {
    title: "Tech jobs in the Paris region: four postings in five show no salary",
    description:
      "9,642 developer, data and infrastructure jobs read in the Paris region in late 2026: salaries shown, technologies, remote work and time online.",
    body: `
We counted 9,642 developer, data and infrastructure jobs online in the Paris region (Île-de-France) between October 4 and December 22, 2026. Here is what employers write in them, and what they leave out.

## Only 19% of employers' postings show a salary

Of the jobs employers post themselves, 19% give a salary. Across all occupations, Indeed counts [43% in France](https://hiringlab.indeed.com/fr/blog/2026/05/11/la-transparence-des-salaires-en-europe-reste-une-perspective-lointaine/).

:: Share of tech postings showing a salary, by employer size
:: Under 250 employees | 30
:: 250 to 999 | 22
:: 1,000 and over | 7

Large companies say the least: 7% above 1,000 employees, against 30% below 250. Yet they publish four in ten of the direct postings in our count.

That could become illegal. A [bill](https://www.senat.fr/leg/pjl25-944.html) tabled in the French Senate on September 10, 2026 would forbid publishing a job posting without a pay range. It transposes a European directive and has not been voted yet. What it means when you hire: [pay transparency in job postings](/blog/transparence-salariale-offre-emploi).

When the salary is shown, here is what a developer is offered, in fixed gross annual pay:

| Level in the job title | Median range | Postings |
|---|---|---|
| Not stated | €50k to €60k | 100 |
| Senior | €60k to €75k | 77 |
| Lead, staff, manager | €70k to €85k | 93 |

These are the medians of the low and high ends of the ranges. They describe the employers who show a salary, not the whole market. Junior postings with a salary are too few (6) to give a figure. The other roles and net monthly pay are in [tech salaries in Paris](/blog/salaire-informatique-paris).

## Python and TypeScript at employers, Java at IT services firms

The technologies change with who publishes the job. Companies hiring for themselves name Python and TypeScript first. In the postings of IT services and consulting firms, Java leads, and Angular and .NET come up two to three times as often.

:: Share of developer postings naming each technology | Direct employers | IT services and consulting
:: Python | 40 | 29
:: TypeScript | 35 | 15
:: JavaScript | 30 | 26
:: React | 28 | 24
:: Java | 21 | 39
:: Angular | 9 | 27
:: .NET | 9 | 19

This is among the postings that name at least one technology: 1,431 from 683 direct employers, 1,080 from 322 services and consulting firms. Together with recruiting agencies, these intermediaries publish 54% of the jobs in our count.

AI coding tools are starting to appear: 8% of employers' developer postings name one. Claude Code (122 postings) is named more often than Cursor (74).

## Two remote days a week is the norm

When a posting gives a number of days, it is two a week in 68% of cases. Fully remote work is offered in 4% of postings.

:: Remote days per week, when the posting says
:: 1 day | 9
:: 2 days | 68
:: 3 days | 21
:: 4 days | 1

That is 474 postings from 175 direct employers; "one to two days" counts as two. But one posting in two says nothing about remote work at all.

## A posting stays online for eight weeks

Half of the postings leave the employer's careers page within 57 days. A third are still there after three months.

:: Share of postings still online, by days since publication
:: 30 days | 70
:: 57 days | 50
:: 90 days | 34
:: 120 days | 27

We followed 2,363 postings on the careers pages of 613 direct employers. A posting taken down is not always a job filled: the company may have given up. And some postings stay open all year. The steps are in [how long it takes to hire a developer](/blog/delai-recrutement-developpeur).

## If you are hiring

Showing the range sets you apart from four postings in five, and the law may soon require it. Writing the number of remote days takes one line and answers a question that half of postings leave open. And if your posting is more than eight weeks old, it is time to go and find people rather than wait for them.

## Method and limits

- **Source.** The postings we collect continuously from careers pages and job boards, seen online between October 4 and December 22, 2026. Internships, apprenticeships, fixed-term contracts and freelance work are left out, and so is one source that publishes its own salary estimates.
- **Jobs, not ads.** The same title at the same employer counts once, even when posted on several sites: 9,642 jobs, of which 4,288 at 1,270 direct employers. Unless stated otherwise, the figures cover the latter, and the 3,486 postings whose text we have.
- **Salary.** Our automatic reading finds one in 15.4% of the 2,245 postings online. We opened 376 pages at random among those read as having none: 18 showed one. The corrected figure is 19.4%, between 18% and 22% with the margin of error of that check. By size: 27 to 34% under 250 employees, 21 to 27% from 250 to 999, 6 to 11% above.
- **Remote work.** Read in the text of the postings, without Welcome to the Jungle, which shows it separately. Unwritten internal policies escape us.
- **Coverage.** We follow startups and product companies closely. IT services firms are probably undercounted, and this is not a census.
- **Large employers.** With each employer capped at five postings, the technology shares move by four points at most and the median time online goes from 57 to 54 days.
`,
  },
  fr: {
    title: "Emploi tech en Île-de-France : quatre offres sur cinq sans salaire",
    description:
      "9 642 postes de développeurs, de data et d'infrastructure relevés fin 2026 en Île-de-France : salaires affichés, technos, télétravail et durée des annonces.",
    body: `
Nous avons relevé 9 642 postes de développeurs, de data et d'infrastructure en ligne en Île-de-France entre le 4 octobre et le 22 décembre 2026. Voici ce que les employeurs y écrivent, et ce qu'ils laissent de côté.

## 19 % des offres des employeurs affichent un salaire

Parmi les offres que les employeurs publient eux-mêmes, 19 % donnent un salaire. Toutes professions confondues, Indeed compte [43 % en France](https://hiringlab.indeed.com/fr/blog/2026/05/11/la-transparence-des-salaires-en-europe-reste-une-perspective-lointaine/).

:: Part des offres tech qui affichent un salaire, selon la taille de l'employeur
:: Moins de 250 salariés | 30
:: 250 à 999 | 22
:: 1 000 et plus | 7

Les grands groupes se taisent le plus : 7 % au-dessus de 1 000 salariés, contre 30 % en dessous de 250. Or ils publient quatre offres directes sur dix dans notre relevé.

Cela pourrait devenir interdit. Un [projet de loi](https://www.senat.fr/leg/pjl25-944.html) déposé au Sénat le 10 septembre 2026 prévoit qu'une offre d'emploi ne puisse plus être publiée sans fourchette de rémunération. Il transpose une directive européenne et n'est pas encore voté. Le détail pour ceux qui recrutent : [la transparence salariale dans l'offre d'emploi](/blog/transparence-salariale-offre-emploi).

Quand le salaire est affiché, voici ce qu'on propose à un développeur, en fixe brut annuel :

| Niveau dans l'intitulé | Fourchette médiane | Offres |
|---|---|---|
| Non précisé | 50 à 60 k€ | 100 |
| Senior | 60 à 75 k€ | 77 |
| Lead, staff, manager | 70 à 85 k€ | 93 |

Ce sont les médianes des bas et des hauts de fourchette. Elles décrivent les employeurs qui affichent un salaire, pas tout le marché. Les offres junior avec salaire sont trop rares (6) pour en tirer un chiffre. Les autres métiers et le net par mois sont dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

## Python et TypeScript chez les employeurs, Java chez les ESN

Les technos demandées changent selon qui publie l'offre. Les entreprises qui recrutent pour elles-mêmes citent d'abord Python et TypeScript. Dans les offres des ESN et des sociétés de conseil, Java arrive en tête, et Angular et .NET reviennent deux à trois fois plus souvent.

:: Part des offres de développeurs qui citent chaque techno | Employeurs directs | ESN et conseil
:: Python | 40 | 29
:: TypeScript | 35 | 15
:: JavaScript | 30 | 26
:: React | 28 | 24
:: Java | 21 | 39
:: Angular | 9 | 27
:: .NET | 9 | 19

C'est parmi les offres qui nomment au moins une techno : 1 431 chez 683 employeurs directs, 1 080 chez 322 ESN et sociétés de conseil. Avec les cabinets de recrutement, ces intermédiaires publient 54 % des postes de notre relevé.

Les outils d'IA pour coder commencent à entrer dans les annonces : 8 % des offres de développeurs publiées par les employeurs en nomment un. Claude Code (122 offres) y est cité plus souvent que Cursor (74).

## Deux jours de télétravail, la norme

Quand une offre donne un nombre de jours, c'est deux par semaine dans 68 % des cas. Le télétravail complet est proposé dans 4 % des offres.

:: Jours de télétravail par semaine, quand l'offre les précise
:: 1 jour | 9
:: 2 jours | 68
:: 3 jours | 21
:: 4 jours | 1

Cela fait 474 offres de 175 employeurs directs ; « un à deux jours » compte pour deux. Mais une offre sur deux ne dit rien du tout du télétravail.

## Une offre reste en ligne huit semaines

La moitié des offres disparaissent de la page carrières de l'employeur en 57 jours. Un tiers y sont encore après trois mois.

:: Part des offres encore en ligne, selon le temps depuis la parution
:: 30 jours | 70
:: 57 jours | 50
:: 90 jours | 34
:: 120 jours | 27

Nous avons suivi 2 363 offres sur les pages carrières de 613 employeurs directs. Une offre retirée n'est pas toujours un poste pourvu : l'entreprise a pu renoncer. Et certaines annonces restent ouvertes en permanence. Les étapes sont détaillées dans [combien de temps pour recruter un développeur](/blog/delai-recrutement-developpeur).

## Si vous recrutez

Afficher la fourchette vous distingue de quatre offres sur cinq, et la loi pourrait bientôt l'imposer. Écrire le nombre de jours de télétravail prend une ligne et répond à une question que l'annonce laisse ouverte une fois sur deux. Et si l'annonce a plus de huit semaines, il est temps d'aller chercher les gens plutôt que de les attendre.

## Méthode et limites

- **Source.** Les offres que nous collectons en continu sur les pages carrières et les sites d'emploi, vues en ligne entre le 4 octobre et le 22 décembre 2026. Stages, alternances, CDD et missions freelance sont exclus. Une source qui publie ses propres estimations de salaire l'est aussi.
- **Postes, pas annonces.** Le même intitulé chez le même employeur compte une fois, même publié sur plusieurs sites : 9 642 postes, dont 4 288 chez 1 270 employeurs directs. Sauf mention contraire, les chiffres portent sur ces derniers et sur les 3 486 offres dont nous avons le texte.
- **Salaire.** Notre lecture automatique en trouve dans 15,4 % des 2 245 offres en ligne. Nous avons ouvert au hasard 376 pages d'offres classées sans salaire : 18 en affichaient un. Le chiffre corrigé est de 19,4 %, entre 18 % et 22 % avec la marge d'erreur du contrôle. Par taille : 27 à 34 % sous 250 salariés, 21 à 27 % de 250 à 999, 6 à 11 % au-delà.
- **Télétravail.** Lu dans le texte des offres, hors Welcome to the Jungle, qui l'affiche à part. Les politiques internes non écrites nous échappent.
- **Couverture.** Nous suivons de près les startups et les entreprises de produit. Les ESN sont donc sans doute sous-comptées, et ce relevé n'est pas un recensement.
- **Grands employeurs.** En limitant chaque employeur à cinq offres, les parts des technos bougent de quatre points au plus et la durée médiane passe de 57 à 54 jours.
`,
  },
};

export default post;

import type { Post } from "../posts";

// Internal figures, already published elsewhere on the blog: the outreach
// funnel of the six engineering roles of the fall (1,141 contacted, 215
// replied, 53 calls, 25 presented) comes from recruter-un-developpeur-senior;
// the data role in Paris (1,244 accounts found through bios, 1,018 missed by
// the location search) from how-to-source-engineers-on-github; the pay shown in
// postings from salaire-informatique-paris. No client or candidate is named.
const post: Post = {
  slug: "recruter-un-data-engineer",
  date: "2026-12-14",
  author: "Jacques Mougeot",
  category: "sourcing",
  cover: {
    figure: { en: "€68k", fr: "68 k€" },
    caption: {
      en: "median pay of a data engineer with 6 to 9 years of experience in Paris (The Product Crew, 2026)",
      fr: "salaire médian d'un data engineer de 6 à 9 ans d'expérience à Paris (The Product Crew, 2026)",
    },
  },
  sources: [
    {
      url: "https://www.blogdumoderateur.com/salaires-tech-2026-comparer-remuneration/",
      en: "Blog du Modérateur, tech salaries in 2026 (The Product Crew study, 11,689 respondents, March 2026): data engineer and data analyst medians, Paris and regions",
      fr: "Blog du Modérateur, les salaires dans la tech en 2026 (étude The Product Crew, 11 689 répondants, mars 2026) : médianes data engineer et data analyst, Paris et régions",
    },
    {
      url: "https://www.michaelpage.fr/grilles-de-salaires/technology/data-ia-data-engineer-data-scientist",
      en: "Michael Page, 2027 salary grids: data engineer - data scientist, Paris region, fixed gross annual salary (read on Dec 14, 2026)",
      fr: "Michael Page, grilles de salaires 2027 : data engineer - data scientist, région parisienne, fixe brut annuel (consultées le 14 décembre 2026)",
    },
    {
      url: "https://www.blogdumoderateur.com/freelance-tech-taux-journaliers-moyens-metier-2026/",
      en: "Blog du Modérateur, freelance day rates by role in 2026 (Hays 2026 pay study): data engineer in Paris",
      fr: "Blog du Modérateur, les taux journaliers des freelances tech en 2026 (étude des rémunérations Hays 2026) : data engineer à Paris",
    },
    {
      url: "https://corporate.apec.fr/home/nos-etudes/toutes-nos-etudes/pratiques-de-recrutement-de-cadres-2026.html",
      en: "Apec, Pratiques de recrutement de cadres 2026 (survey of 1,150 French companies, May 2026): hiring time, difficulties, tests",
      fr: "Apec, Pratiques de recrutement de cadres 2026 (enquête auprès de 1 150 entreprises, mai 2026) : délais, difficultés, tests",
    },
    {
      url: "https://www.ashbyhq.com/talent-trends-report/reports/recruiting-operations-benchmarks-talent-trends?view=full",
      en: "Ashby, Recruiting Operations Benchmarks, Talent Trends Report 2026 (54M applications, 2021 to March 2026)",
      fr: "Ashby, Recruiting Operations Benchmarks, Talent Trends Report 2026 (54 millions de candidatures, 2021 à mars 2026)",
    },
    {
      url: "https://code.travail.gouv.fr/contribution/1486-quelle-est-la-duree-du-preavis-en-cas-de-demission",
      en: "Code du travail numérique: resignation notice under the Syntec agreement (IDCC 1486)",
      fr: "Code du travail numérique : durée du préavis de démission, convention Syntec (IDCC 1486)",
    },
    {
      url: "https://www.getdbt.com/blog/analytics-vs-data-engineering",
      en: "dbt Labs, Analytics engineering and data engineering: do you need both? (May 2024)",
      fr: "dbt Labs, Analytics engineering and data engineering : do you need both? (mai 2024)",
    },
    {
      url: "https://airflow.apache.org/docs/apache-airflow-providers/",
      en: "Apache Airflow documentation: providers, the packages that connect Airflow to other systems",
      fr: "Documentation Apache Airflow : les providers, les paquets qui relient Airflow aux autres systèmes",
    },
  ],
  en: {
    title: "Hiring a data engineer: salary in Paris, timeline, method",
    description:
      "How to hire a data engineer in France: what the role covers, a job description to copy, what it costs in Paris, where to find one and five interview questions.",
    body: `
We hire engineers for startups and tech SMEs, mostly in Paris, and data is among the roles we run. It is also one where the job title misleads the most: the same words hide very different jobs. Here is how to hire a data engineer, with the public numbers and ours.

The short answer: check first that you need someone to make the data arrive, not someone to analyse it. Then go to people who have already kept loads running, budget for an engineer, and allow six months until the first day.

## Data engineer, data scientist, analytics engineer: who does what?

- **A data engineer builds the plumbing.** They bring data from its sources (the production database, SaaS tools, events) into the warehouse, make it arrive on time and complete, and fix it when it breaks. Orchestration, ingestion, storage, costs, quality. Their code looks like backend code.
- **An analytics engineer models.** Inside the warehouse, they turn raw data into clean, tested, documented tables that analysts and business teams can use on their own. Mostly SQL, often with dbt. dbt Labs places them between the data engineer, who builds the infrastructure everyone depends on, and the business users.
- **A data scientist models something else: predictions.** Statistics, machine learning, experiments. They consume data more than they move it.

In a twenty-person startup, one person often does all three. That can work, as long as you know which of the three really matters: someone excellent at predictive models can be lost in front of a pipeline that fails every night, and the other way round. If it's a data scientist you're hiring, the method below still holds; only the projects you read change.

Define the role by what the person will own. "Get our production data into a warehouse, with loads that are reliable every morning, alone, within six months" says more than "Python, SQL, Spark, Airflow, 5+ years". Then write three must-haves, no more.

## A data engineer job description to copy

An example, for a made-up company. Replace each line with yours, and leave in what goes wrong.

> **Data engineer, permanent contract, Paris.** We deliver meals to offices. Forty people, a PostgreSQL database, a BigQuery warehouse, eight sources, 50 GB of new data a day.

> **What you will find.** A script that a developer wrote and that runs every night. One morning in five, yesterday's figures are missing, and the sales team rebuilds them in a spreadsheet.

> **In six months.** The data is there every morning before 8, and we know before the teams do when it isn't. Every table has someone who answers for it.

> **What you must already have done.** Kept loads running that other people were waiting for. Dealt with a source that changes format without warning. Written SQL and Python every day.

> **What the job is not.** Neither dashboards on request, nor predictive models.

> **Terms.** €60k to €70k gross a year depending on experience, two days a week from home.

> **The steps.** A call, an hour on a load of ours that really failed, a meeting with the people who use the data. An answer within a week.

The line people forget is "What the job is not". It turns away those who are after another trade, before the first call. Give the number of sources and the volume too: that is how an experienced data engineer tells whether the job is the right size.

## How much does a data engineer earn in Paris?

Three recent sources, which don't measure the same thing:

- **The Product Crew, 2026 tech salary study** (a recruiting firm, 11,689 respondents, published in March 2026): a data engineer with 6 to 9 years of experience earns a median of €68k in Paris, against €48.5k outside Paris at the same level. That is a notch above data analysts, who start around €45k in Paris.
- **Michael Page, 2027 salary grids**, read in December 2026: for the "data engineer - data scientist" line in the Paris region, €45k at the low end, €59k on average and €80k at the high end, in fixed gross annual salary excluding bonus.
- **Hays, 2026 pay study**, for a freelance data engineer in Paris: €480 a day up to 3 years of experience, €590 from 3 to 5 years, €660 from 5 to 8 years, €700 beyond.

Our own count points the same way. In the postings we read in late 2026, employers in the Paris region show €50k to €60k when no level is stated, and €63k to €83k for a senior. That is 29 postings in all, so take it as an order of magnitude. The other jobs are in [tech salaries in Paris](/blog/salaire-informatique-paris).

What this means for you:

- **Look at the Paris figure.** At equal experience, The Product Crew puts almost €20k between Paris and the rest of France. A national average tells you little.
- **Budget for an engineer, not an analyst.** Michael Page puts data engineers and data scientists on the same line of its grid, and The Product Crew places data engineers a notch above data analysts.
- **Put the range in the first message.** In the Apec survey, 48% of companies that struggled to hire cite candidates' salary expectations.
- **A freelancer costs more over a year, but starts much sooner.** It's a good way to cover the months the hire takes, not a replacement for the role.

## How long does it take?

Apec puts the average length of the last executive hire at 12 weeks, stable for two years. For technical roles, Ashby (recruiting software, 54 million applications analysed, not only in France) measures a median of 75 days between opening the role and the first hire, of which only about 18 days go between the first and the last interview. The rest is finding the people.

Then comes the notice period: under the Syntec agreement, the one many tech companies apply, an engineer or executive who resigns owes 3 months. Count on about six months between opening the role and the first day.

## Where do you find a data engineer?

Not in your applicants, for the most part. In the Apec survey, 75% of the companies that struggled cite the gap between the applications received and the profile they wanted. The data engineers you want are in a job, and they don't apply.

The good news: their trade leaves public traces. The core tools of the job are open source (Airflow, dbt, Spark, Dagster, Kafka, DuckDB). When one of them doesn't handle their case, some write the fix, the connector or the adapter, and offer it to the project.

You still have to look in the right place. On a data role in Paris, we found 1,244 GitHub accounts through the job's words in their bio. 1,018 of them were missed by the usual search by city and language (\`location:Paris language:python repos:>=5\`). The method is in [how to source engineers on GitHub](/blog/how-to-source-engineers-on-github).

Then you have to write to them, one at a time. On the six roles for experienced engineers we ran this fall, data included, we contacted 1,141 engineers: 215 replied (19%), 53 took a call, 25 were presented to the client. Rule of thumb: about a hundred well-chosen people for five real conversations.

## What their public code tells you

Not a checklist, but signals worth an hour of reading:

- **An accepted contribution to a tool they use at work.** A fixed Airflow provider, a dbt adapter, a Kafka Connect connector, a patch in Spark or DuckDB. A merged pull request has been reviewed by the project's maintainers, demanding people, and you don't have to redo that review. Check that it was merged, not just opened.
- **What the contribution solves.** An edge case on time zones, recovery after a failure, an incremental load, a schema that changes underneath you: that's the daily job. A contribution that only touches docs or formatting says less.
- **Tests and error handling.** Anyone can write a pipeline that works on demo day. What sets people apart is what happens when a source sends incomplete data.
- **Tools built for themselves.** A small side project that loads real data from a public API, runs every day and has held up for a year says more than a course notebook.

What proves nothing: stars, the number of commits, a "data engineering project" copied from a tutorial. And many very good data engineers have nothing public, because their code lives in their employer's repositories. Having no public code is not a bad sign; having some is a good one.

## How do you assess a data engineer?

- **Read what they built before the interview.** Their CV, and their public code when they have some. You'll ask better questions.
- **Ask what broke.** "Tell me about the last time a nightly load failed: how did you find out, what did you do in the first hour, what did you change afterwards?" Someone who has run pipelines answers with details, others with principles.
- **Ask what it cost.** "How much did your warehouse cost a month, and what did you do to bring it down?" Whoever was in charge knows.
- **Test on real work, kept short.** Apec says 29% of companies now use a job simulation. Take a real pipeline from your code with a real problem (duplicates, a delay, a cost that blows up) and discuss it together for an hour.
- **Keep the process to three weeks.** The person is employed, has three months of notice ahead, and probably another process running.

## The interview: five questions, and what to listen for

| Question | A good answer | A warning sign |
|---|---|---|
| A source sends the same day twice. What happens? | Running the load again gives the same result, and they explain how | They delete the duplicates by hand |
| Two teams want a different definition of the same figure. What do you do? | They get them in a room, write the definition down, and use two names if there are two needs | They give each team its own figure and say nothing |
| You have to reload two years of history. How do you go about it? | In pieces, away from production, with a check before switching over | They launch it all and wait |
| A column is renamed in the production database. Who notices? | An agreement with the developers, or a check that stops the load | "They're supposed to tell us", and nothing else |
| Which tool did you refuse to add? | The need, what already did the job, what the tool would have cost to maintain | They always took the newest one |

## The most common mistakes

1. Hiring a data scientist when you need someone to make the data arrive, or the other way round.
2. A job description that stacks every tool on the market. Nobody ticks them all, and the good ones don't apply to a list.
3. Screening on tools rather than problems. Someone who has run Dagster will pick up Airflow quickly; someone who has never kept a pipeline running in production won't learn that from the docs.
4. Sizing the salary for an analyst.
5. Waiting for applications for a month before going out to find people.
6. A five-round process spread over two months.

## A realistic schedule

1. **Week 1:** the role in one sentence, three must-haves, the salary range.
2. **Weeks 1 to 3:** list a few hundred profiles from the right projects, read them, write to the hundred best, one at a time.
3. **Weeks 3 to 6:** calls, then interviews built around their own pipelines.
4. **Weeks 6 to 8:** an offer.
5. **Then three months:** the notice period. Stay in touch, it's when counter-offers come.

## Frequently asked questions

**Data engineer or data analyst?** The data engineer makes sure the data arrives, correct and on time. The analyst uses it to answer a question. If your figures are wrong or late, start with the first.

**Does a small startup need a data engineer?** Not always. As long as one database and a few exports answer your questions, a developer can take care of it. Hire when someone spends time every week rebuilding figures, or when a customer depends on that data.

**Can a backend developer do the job?** Often, yes. They already know testing, releases and production, and will have to learn how to model a warehouse. A junior data engineer is the reverse: they know the tools, and need someone to review their work.

**Contractor or permanent hire?** A contractor suits setting up the warehouse and the first loads. Keeping them right is daily work: plan for someone who stays.

**What does an agency charge for a data engineer?** Most take 20 to 25% of the gross annual salary. With us it's 20% of the fixed salary, paid only if you hire: €13,000 for a salary of €65,000.

## Azerit, a data recruitment agency that reads code

That's the work we do at Azerit, a [data engineer recruitment agency](/cabinet-recrutement-data-engineer): we find on GitHub the data engineers who have already built what you're hiring for, read their code, write to them about their work, and only bring you people who are interested. You pay when you hire, nothing before.
`,
  },
  fr: {
    title: "Recruter un data engineer : salaire à Paris, délais, méthode",
    description:
      "Recruter un data engineer : ce que recouvre le poste, une fiche de poste à copier, combien il coûte à Paris, où le trouver et cinq questions d'entretien.",
    body: `
On recrute des ingénieurs pour des startups et des PME tech, surtout à Paris, et la data fait partie des postes qu'on mène. C'est aussi l'un de ceux où l'intitulé trompe le plus : derrière les mêmes mots, il y a des métiers très différents. Voici comment recruter un data engineer, avec les chiffres publics et les nôtres.

Réponse courte : vérifiez d'abord qu'il vous faut quelqu'un pour faire arriver les données, et pas pour les analyser. Cherchez ensuite des gens qui ont déjà tenu des chargements, prévoyez le budget d'un ingénieur, et comptez six mois jusqu'au premier jour.

## Data engineer, data scientist, analytics engineer : qui fait quoi ?

- **Le data engineer construit la tuyauterie.** Il amène les données de leurs sources (la base de production, les outils SaaS, les événements) jusqu'à l'entrepôt, les fait arriver à l'heure et complètes, et répare quand ça casse. Orchestration, ingestion, stockage, coûts, qualité. Son code ressemble à du code de backend.
- **L'analytics engineer modélise.** Dans l'entrepôt, il transforme les données brutes en tables propres, testées et documentées, que les analystes et les équipes métier utilisent seuls. Surtout du SQL, souvent avec dbt. dbt Labs le place entre le data engineer, qui bâtit l'infrastructure dont tout le monde dépend, et les utilisateurs métier.
- **Le data scientist modélise autre chose : des prédictions.** Statistiques, machine learning, expériences. Il consomme les données plus qu'il ne les transporte.

Dans une startup de vingt personnes, une seule personne fait souvent les trois. Ça peut marcher, à condition de savoir lequel des trois compte vraiment : quelqu'un d'excellent en modèles prédictifs peut être perdu devant un pipeline qui tombe toutes les nuits, et l'inverse. Si c'est un data scientist que vous recrutez, la méthode qui suit reste valable ; seuls changent les projets à lire.

Définissez le poste par ce que la personne va porter. « Sortir nos données de production vers un entrepôt, avec des chargements fiables tous les matins, seul, en six mois » en dit plus que « Python, SQL, Spark, Airflow, 5 ans minimum ». Puis écrivez trois critères obligatoires, pas plus.

## Une fiche de poste de data engineer à copier

Un exemple, pour une entreprise inventée. Remplacez chaque ligne par la vôtre, et laissez ce qui va mal.

> **Data engineer, CDI, Paris.** Nous livrons des repas dans les bureaux. Quarante salariés, une base PostgreSQL, un entrepôt BigQuery, huit sources, 50 Go de nouvelles données par jour.

> **Ce que vous trouverez.** Un script écrit par un développeur, qui tourne chaque nuit. Un matin sur cinq, les chiffres de la veille manquent, et l'équipe commerciale les refait dans un tableur.

> **Dans six mois.** Les données sont là chaque matin avant 8 heures, et nous savons avant les équipes quand elles n'y sont pas. Chaque table a quelqu'un qui en répond.

> **Ce qu'il faut déjà avoir fait.** Tenu des chargements que d'autres attendaient. Encaissé une source qui change de format sans prévenir. Écrit du SQL et du Python tous les jours.

> **Ce que le poste n'est pas.** Ni des tableaux de bord à la demande, ni des modèles prédictifs.

> **Les conditions.** 60 à 70 k€ brut par an selon l'expérience, deux jours de télétravail par semaine.

> **Les étapes.** Un appel, une heure sur un de nos chargements qui a vraiment planté, une rencontre avec ceux qui utilisent les données. Une réponse sous une semaine.

La ligne qu'on oublie est « Ce que le poste n'est pas ». Elle écarte ceux qui cherchent un autre métier, avant le premier appel. Donnez aussi le nombre de sources et le volume : c'est à ça qu'un data engineer expérimenté voit si le poste est à sa taille.

## Combien gagne un data engineer à Paris ?

Trois sources récentes, qui ne mesurent pas la même chose :

- **The Product Crew, étude des salaires tech 2026** (cabinet de recrutement, 11 689 répondants, publiée en mars 2026) : un data engineer de 6 à 9 ans d'expérience touche 68 k€ en médiane à Paris, contre 48,5 k€ en région au même niveau. Un cran au-dessus des data analysts, qui démarrent autour de 45 k€ à Paris.
- **Michael Page, grilles de salaires 2027**, consultées en décembre 2026 : pour la ligne « data engineer - data scientist » en région parisienne, 45 k€ en bas de fourchette, 59 k€ en moyenne et 80 k€ en haut, en fixe brut annuel hors variable.
- **Hays, étude des rémunérations 2026**, pour un data engineer freelance à Paris : 480 € par jour jusqu'à 3 ans d'expérience, 590 € de 3 à 5 ans, 660 € de 5 à 8 ans, 700 € au-delà.

Notre relevé va dans le même sens. Dans les offres que nous avons lues fin 2026, les employeurs d'Île-de-France affichent 50 à 60 k€ quand le niveau n'est pas précisé, et 63 à 83 k€ pour un senior. Cela fait 29 offres en tout : prenez-le comme un ordre de grandeur. Les autres métiers sont dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

Ce que ça veut dire pour vous :

- **Regardez le chiffre parisien.** À expérience égale, The Product Crew mesure près de 20 k€ d'écart entre Paris et la région. Une moyenne nationale ne vous dit pas grand-chose.
- **Prévoyez le budget d'un ingénieur, pas d'un analyste.** Michael Page range data engineer et data scientist sur la même ligne de sa grille, et The Product Crew place le data engineer un cran au-dessus des data analysts.
- **Donnez la fourchette dès le premier message.** Dans l'enquête de l'Apec, 48 % des entreprises qui ont eu du mal à recruter citent les prétentions salariales des candidats.
- **Un freelance coûte plus cher sur l'année, mais il arrive bien plus vite.** C'est une bonne façon de tenir les mois que prend le recrutement, pas de remplacer le poste.

## Combien de temps ça prend ?

L'Apec mesure 12 semaines en moyenne pour le dernier recrutement de cadre, un délai stable depuis deux ans. Pour les postes techniques, Ashby (un logiciel de recrutement, 54 millions de candidatures analysées, pas seulement en France) mesure 75 jours en médiane entre l'ouverture du poste et la première embauche, dont environ 18 jours seulement entre le premier et le dernier entretien. Le reste, c'est trouver les gens.

Vient ensuite le préavis : dans la convention Syntec, celle de beaucoup d'entreprises du numérique, un ingénieur ou cadre qui démissionne doit 3 mois. Comptez environ six mois entre l'ouverture du poste et le premier jour.

## Où trouver un data engineer ?

Pas dans vos candidatures, pour l'essentiel. Dans l'enquête de l'Apec, 75 % des entreprises en difficulté citent le décalage entre les candidatures reçues et le profil recherché. Les data engineers que vous voulez sont en poste, et ils ne postulent pas.

La bonne nouvelle : leur métier laisse des traces publiques. Les outils de base du métier sont open source (Airflow, dbt, Spark, Dagster, Kafka, DuckDB). Quand l'un d'eux ne gère pas leur cas, certains écrivent le correctif, le connecteur ou l'adaptateur, et le proposent au projet.

Encore faut-il chercher au bon endroit. Sur un poste data à Paris, on a trouvé 1 244 comptes GitHub par les mots du métier dans leur bio. 1 018 d'entre eux échappaient à la recherche habituelle par ville et langage (\`location:Paris language:python repos:>=5\`). La méthode est dans [comment sourcer des développeurs sur GitHub](/blog/how-to-source-engineers-on-github).

Il faut ensuite leur écrire, un par un. Sur les six postes d'ingénieurs expérimentés qu'on a menés cet automne, data compris, on a contacté 1 141 ingénieurs : 215 ont répondu (19 %), 53 ont pris un appel, 25 ont été présentés au client. Ordre de grandeur : une centaine de personnes bien choisies pour cinq vraies conversations.

## Ce qu'on lit dans son code public

Pas une liste à cocher, mais des signaux qui valent une heure de lecture :

- **Une contribution acceptée dans un outil qu'il utilise au travail.** Un provider Airflow corrigé, un adaptateur dbt, un connecteur Kafka Connect, un correctif dans Spark ou DuckDB. Une pull request fusionnée a été relue par les mainteneurs du projet, des gens exigeants, et vous n'avez pas à refaire cette relecture. Vérifiez qu'elle a été fusionnée, pas seulement ouverte.
- **Ce que la contribution règle.** Un cas limite sur les fuseaux horaires, une reprise après échec, un chargement incrémental, un schéma qui change sous ses pieds : c'est le quotidien du métier. Une contribution qui ne touche que la documentation ou la mise en forme en dit moins.
- **Les tests et la gestion d'erreur.** Un pipeline qui marche le jour de la démo, tout le monde sait l'écrire. Ce qui distingue, c'est ce qui se passe quand une source renvoie des données incomplètes.
- **Des outils construits pour soi.** Un petit projet perso qui charge des données réelles depuis une API publique, tourne tous les jours et tient depuis un an en dit plus qu'un notebook de cours.

Ce qui ne prouve rien : les étoiles, le nombre de commits, un « projet data engineering » recopié d'un tutoriel. Et beaucoup de très bons data engineers n'ont rien de public, parce que leur code vit dans les dépôts de leur employeur. Ne pas avoir de code public n'est pas un mauvais signe ; en avoir est un bon signe.

## Comment évaluer un data engineer ?

- **Lisez ce qu'il a construit avant l'entretien.** Son CV, et son code public quand il en a. Vous poserez de meilleures questions.
- **Demandez ce qui a cassé.** « Racontez-moi la dernière fois qu'un chargement de nuit a planté : comment l'avez-vous su, qu'avez-vous fait dans la première heure, qu'avez-vous changé après ? » Qui a tenu des pipelines répond avec des détails, les autres avec des principes.
- **Demandez ce que ça coûtait.** « Combien coûtait votre entrepôt par mois, et qu'avez-vous fait pour baisser la facture ? » Celui qui en avait la charge le sait.
- **Testez sur du vrai travail, court.** Selon l'Apec, 29 % des entreprises utilisent désormais une mise en situation. Prenez un vrai pipeline de votre code avec un vrai problème (des doublons, un retard, un coût qui explose) et discutez-en ensemble pendant une heure.
- **Tenez le processus en trois semaines.** La personne est en poste, a trois mois de préavis devant elle, et a sans doute un autre processus en cours.

## L'entretien : cinq questions, et ce qu'il faut entendre

| Question | Une bonne réponse | Un signal d'alerte |
|---|---|---|
| Une source envoie deux fois la même journée. Que se passe-t-il ? | Relancer le chargement donne le même résultat, et il explique comment | Il supprime les doublons à la main |
| Deux équipes veulent une définition différente du même chiffre. Que faites-vous ? | Il les réunit, écrit la définition, et prend deux noms s'il y a deux besoins | Il donne à chacune le sien, sans le dire |
| Il faut recharger deux ans d'historique. Comment vous y prenez-vous ? | Par morceaux, à côté de la production, avec une vérification avant de basculer | Il lance tout et attend |
| Une colonne change de nom dans la base de production. Qui s'en aperçoit ? | Un accord avec les développeurs, ou un contrôle qui arrête le chargement | « Ils doivent nous prévenir », et rien d'autre |
| Quel outil avez-vous refusé d'ajouter ? | Le besoin, ce qui suffisait déjà, ce que l'outil aurait coûté à entretenir | Il a toujours pris le plus récent |

## Les erreurs fréquentes

1. Recruter un data scientist quand il vous faut quelqu'un pour faire arriver les données, ou l'inverse.
2. Une fiche de poste qui empile tous les outils du marché. Personne ne les coche tous, et les bons ne postulent pas à une liste.
3. Trier sur les outils plutôt que sur les problèmes. Quelqu'un qui a fait tourner Dagster prendra vite Airflow en main ; quelqu'un qui n'a jamais tenu un pipeline en production ne l'apprendra pas dans la documentation.
4. Calibrer le salaire sur celui d'un analyste.
5. Attendre les candidatures pendant un mois avant d'aller chercher.
6. Un processus en cinq tours étalé sur deux mois.

## Un calendrier réaliste

1. **Semaine 1 :** le poste en une phrase, trois critères obligatoires, la fourchette de salaire.
2. **Semaines 1 à 3 :** lister quelques centaines de profils autour des bons projets, les lire, écrire aux cent meilleurs, un par un.
3. **Semaines 3 à 6 :** les appels, puis des entretiens construits sur leurs propres pipelines.
4. **Semaines 6 à 8 :** une offre.
5. **Puis trois mois :** le préavis. Restez en contact, c'est là que tombent les contre-offres.

## Questions fréquentes

**Data engineer ou data analyst ?** Le data engineer fait arriver des données justes, à l'heure. Le data analyst s'en sert pour répondre à une question. Si vos chiffres sont faux ou en retard, commencez par le premier.

**Faut-il un data engineer dans une petite startup ?** Pas toujours. Tant qu'une base et quelques exports répondent à vos questions, un développeur peut s'en charger. Recrutez quand quelqu'un passe du temps chaque semaine à refaire des chiffres, ou quand un client dépend de ces données.

**Un développeur backend peut-il faire l'affaire ?** Souvent, oui. Il connaît déjà les tests, les mises en production et les pannes, et devra apprendre à modéliser un entrepôt. Un data engineer débutant, c'est l'inverse : il connaît les outils, et il lui faut quelqu'un pour relire son travail.

**Freelance ou CDI ?** Un freelance convient pour installer l'entrepôt et les premiers chargements. Les garder justes est un travail de tous les jours : prévoyez quelqu'un qui reste.

**Combien prend un cabinet pour un data engineer ?** La plupart prennent 20 à 25 % du salaire annuel brut. Chez nous, c'est 20 % du fixe, payés seulement si vous recrutez : 13 000 € pour un fixe de 65 000 €.

## Azerit, un cabinet de recrutement data qui lit le code

C'est le travail qu'on fait chez Azerit, [cabinet de recrutement de data engineers](/cabinet-recrutement-data-engineer) : trouver sur GitHub les data engineers qui ont déjà construit ce que vous recrutez, lire leur code, leur écrire au sujet de leur travail, et ne vous présenter que des gens intéressés. Vous payez à l'embauche, rien avant.
`,
  },
};

export default post;

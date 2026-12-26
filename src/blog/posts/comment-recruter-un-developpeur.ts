import type { Post } from "../posts";

const post: Post = {
  slug: "comment-recruter-un-developpeur",
  date: "2026-12-09",
  author: "Jacques Mougeot",
  category: "sourcing",
  cover: {
    figure: { en: "15 to 30 min", fr: "15 à 30 min" },
    caption: { en: "per good candidate, done by hand", fr: "par bon candidat, à la main" },
  },
  sources: [
    {
      url: "https://www.blogdumoderateur.com/salaires-it-tech-paris-regions-2025/",
      en: "Blog du Modérateur, IT salaries in Paris and the regions in 2025 (Fed IT study)",
      fr: "Blog du Modérateur, les salaires dans l'IT à Paris et en régions en 2025 (étude Fed IT)",
    },
    {
      url: "https://corporate.apec.fr/home/nos-etudes/toutes-nos-etudes/pratiques-de-recrutement-de-cadres-2026.html",
      en: "Apec, Pratiques de recrutement de cadres 2026 (May 2026): hiring time, tests",
      fr: "Apec, Pratiques de recrutement de cadres 2026 (mai 2026) : délais, tests",
    },
    {
      url: "https://payfit.com/fr/ccn/syntec/preavis-demission/",
      en: "PayFit, notice period on resignation under the Syntec agreement",
      fr: "PayFit, le préavis de démission dans la convention Syntec",
    },
  ],
  en: {
    title: "How to hire a developer: the code-first method",
    description:
      "How to hire a developer: a job description to copy, salaries in Paris, where to look, first messages, five interview questions and the timeline.",
    body: `
Hiring a developer usually starts with a job description and a keyword search. The method below starts somewhere else: with the code. You look for people who have already built something close to what you're hiring for, you read that work, and you talk to them about it.

The short answer: write one sentence about what the person will own, set the pay range, write to about a hundred well-chosen people about their work, and allow six months until the first day.

## Employee, freelancer or technical partner?

| Your situation | What to look for | Keep in mind |
|---|---|---|
| A product to keep alive, every day, for years | An employee | About six months before their first day |
| A project with an end, or a gap to cover | A freelancer | They leave with what they know, unless they write it down |
| An idea, with no product yet and no money for a salary | A developer as a partner | They take the same risk as you, so they are paid in shares, earned over several years |

Don't look for a partner the way you fill a job. Build something small together first, and talk about shares afterwards. What follows is about hiring an employee.

## Define the role

Write one sentence that says what the person will own. "Rebuild authentication and permissions, alone, in six months" says more than "React, Node, 5 years minimum".

Then three required criteria, no more. Whatever you would put after "ideally" should rule nobody out: it helps you choose whom to read first.

## A job description to copy

An example, for a made-up company. Replace each line with yours, and leave in what goes wrong: it is the reason you are hiring.

> **Senior full-stack developer, permanent contract, Paris.** We make scheduling software for medical practices. Five developers, React and Node, 300 customers.

> **What you will find.** A product that works, and permissions written in a hurry three years ago. Every new customer asks for an exception, and nobody dares touch that code.

> **In six months.** You have rebuilt authentication and permissions. Setting up a new customer takes no code.

> **What you must already have done.** Taken a feature from the database to the screen. Taken over someone else's code without throwing it all away. Written TypeScript every day.

> **What you will learn here.** The medical world, our tools, the rest of the stack.

> **Terms.** €60k to €75k gross a year depending on experience, two days a week from home.

> **The steps.** A call, an hour on our code with a developer, a meeting with the team. An answer within a week.

Don't polish "What you will find". A good candidate will see the problem in the first week: better that they come to solve it.

## What does a developer earn in Paris?

Gross base salary per year, in thousands of euros:

| Level in the title | Full-stack | Backend |
|---|---|---|
| Not stated | 50 to 60 | too few postings |
| Senior | 60 to 75 | 64 to 75 |
| Lead | 73 to 88 | 70 to 93 |

These are the medians of the low and high ends shown by employers in the Paris region in late 2026: 77 full-stack postings, 35 backend. The other jobs and the detail by technology are in [tech salaries in Paris](/blog/salaire-informatique-paris). For a beginner, the 2025 Fed IT study gives €40k to €45k.

Set your range before you start looking, and give it in the first exchange. Someone happy in their job won't take a call to find out it is €15k short.

## Where to look

Four places, which answer different questions.

- **People you already know** come first: those your team recommends, the finalists of an earlier search, a colleague who wants to move into the job.
- **LinkedIn** is a career summary written by its owner. Almost every engineer with a few years of experience has one. Its strongest signals are the companies and the trajectory; its weakest is the skills list.
- **GitHub** is a record of work: repositories, pull requests, code reviews, issues. The population is smaller, and many of these people are invisible to a LinkedIn keyword search. Its strongest signal is a pull request merged on someone else's project: another maintainer read the code and accepted it.
- **Your job posting.** Publish it even if you plan to do the searching: the people you write to will go and read it. Give it a precise title, "Python backend developer" rather than "developer", the pay range, and the problem to solve.

Start on LinkedIn when the role is mostly about managing people or when the work is private by nature. Start on GitHub when the stack relies on open source libraries, or when you keep seeing the same twenty names on LinkedIn. The combination we recommend: find on GitHub, check the career context on LinkedIn, write about the work.

## Read a profile in five minutes

Once you have a name, read the profile in this order:

1. **Pinned repositories:** what the person chose to show. Open one, read the README, then a couple of files.
2. **Contributions to other people's projects:** **is:pr author:their-login -user:their-login is:merged** lists the pull requests they got merged on repositories they don't own.
3. **Code reviews:** **reviewed-by:their-login** shows what they reviewed. Reviewing well is a senior skill, rarely visible anywhere else.
4. **The code itself:** tests, structure, commit messages that explain why and not only what.
5. **Recency:** a skill used last week says more than one listed in 2019.

Ignore forks with no commits of their own, and remember that an empty profile proves nothing: a lot of good engineers spend their best years on private code. The full method, from the search to the cheat sheet, is in [how to source software engineers on GitHub](/blog/how-to-source-engineers-on-github).

## The first message

Most recruiting messages get archived unread. Five rules for one that gets a reply:

1. **Open on something they built.** The first line is the only one you can be sure they will read.
2. **Connect it to the problem you're hiring for,** in one sentence.
3. **Keep it short:** three or four sentences, no company history, no list of benefits.
4. **Ask one easy question,** one that takes five seconds to answer.
5. **Skip the patterns that get archived:** "exciting opportunity", "I came across your profile" with nothing specific after it, your funding round in the first line.

Have it signed by the person they will work with, not by a department: that person can answer the first technical question, and should be on the first call.

Put together, it looks like this:

> Hi Léa, your lock-free matching engine in rt-order-matching caught my eye. We're building a trading system with similar latency challenges and looking for a Rust engineer. Interested?

It's short because the research happened before it was written. Three more examples, invented too, to adapt to what you have actually read.

For a backend developer, from a contribution:

> Hi Karim, I read your pull request on retries after failure in queue-worker: you wrote the test before the fix. We're rebuilding our payments queue and looking for the person who will own it. Would you have 15 minutes to talk?

For a data engineer, with the range:

> Hi Inès, your dbt adapter handles schemas that change along the way, which is what breaks our loads every week. We're looking for someone to take over our pipelines, in Paris, €60k to €70k. Could that interest you?

For a lead developer with no public code, from their career:

> Hi Thomas, you took your team from 2 to 12 developers. There are three of us, we need to be ten in a year, and we're looking for the person who will carry that while still writing code. Does that speak to you?

## The interview: five questions, and what to listen for

A candidate can have an AI answer a how-to question in 30 seconds. So don't ask how to do something: ask what broke. For an engineer, the right question is no longer "implement a cache", it's "tell me about the last time a cache failed on you in production". Only someone who has spent real hours on the problem can answer. The others recite.

The reading you did earlier helps here: the answer is often already written down somewhere, in an issue, a pull request or a public post-mortem.

Ask every candidate the same five, and write the answers down the same day.

| Question | A good answer | A warning sign |
|---|---|---|
| Which bug took you the longest this year? | The false leads, then the cause, and what stops it from coming back | It was someone else's fault, or they can't remember one |
| Which part of your code would you write differently today? | A precise choice, which had a reason at the time | Everything was fine, or everything was bad |
| You take over code nobody understands. What do you do first? | They get it running, write a test, change one small thing | "I rewrite everything" |
| When did you ship less than you were asked for, and why? | What they removed, who they discussed it with, what it saved | They never question a request |
| A test passes on your machine and fails elsewhere. Where do you start? | They look for what differs: versions, data, the order of the tests | Running it again until it passes |

When the candidate says "we", ask what they did themselves. It is the simplest follow-up question, and the one that teaches you the most.

If you want a test, use real work and keep it short. Reviewing a pull request from your own code together for an hour says more than a six-hour take-home exercise, which many employed developers turn down.

## From yes to the first day

1. **Send the offer in writing within two days:** the salary, the start date, days from home, and the name of the person they will work with.
2. **Stay in touch during the notice period.** Lunch with the team, news of the project. This is when counter-offers arrive.
3. **Have everything ready on the first day:** the computer, the accounts, and a project that runs when they follow your documentation.
4. **Get something small shipped in the first week,** with one named person to ask questions.
5. **Take stock every month until the trial period ends.** Say what is going well and what isn't, while there is still time to fix it.

## How long it takes

Done properly, it takes time. Expect 15 to 30 minutes per good candidate between the project search, reading the profile and writing a message that isn't generic. For one role, that's a day or two to get a shortlist of twenty.

Twenty won't always be enough. This autumn, on six roles for experienced engineers, we wrote to 1,141 people: 215 replied and 53 took a call, one call for every 22 people contacted.

If you have that time and someone on the team who can read code, do it yourself: you'll learn which searches work for your stack. If you don't, that's when a [developer recruitment agency](/cabinet-recrutement-developpeur) makes sense. Azerit does exactly this work: we find on GitHub the developers who have already built what you're hiring for, read their code, contact them and present the one who fits. Fees are on success, 20% of the annual salary, and nothing is due before the hire is signed.

## Frequently asked questions

**How long does it take to hire a developer?** Allow about six months to the first day. Apec measures 12 weeks on average to hire a manager-level employee in France, and an engineer who resigns owes three months' notice under the Syntec agreement.

**How much does a recruitment agency cost?** Most charge 20 to 25% of the gross annual salary, on success. With us it's 20% of the fixed salary, paid only if you hire: €12,000 for a salary of €60,000.

**Can you hire a developer without being technical?** Yes, if you borrow someone's eyes. Have an engineer you trust read their code, an hour is enough, and ask the candidate what broke in their last project: vague answers are easy to hear, even if you don't code.

**What if they have nothing on GitHub?** It isn't a bad sign: many very good developers work on private code. Start from their career, and ask them to walk you through a system they built.

**Senior, CTO, data: does the method change?** The steps stay the same, the signals don't. For a senior, look at what they kept running in production. For a CTO, at what they decided and whom they hired. For a data engineer, at what happened when a load failed.
`,
  },
  fr: {
    title: "Comment recruter un développeur : la méthode par le code",
    description:
      "Comment recruter un développeur : une fiche de poste à copier, le salaire à Paris, où chercher, le premier message, cinq questions d'entretien et les délais.",
    body: `
Recruter un développeur commence en général par une fiche de poste et une recherche par mots-clés. La méthode ci-dessous part d'ailleurs : du code. On cherche les personnes qui ont déjà construit quelque chose de proche de ce que vous recrutez, on lit ce travail, et on leur en parle.

Réponse courte : écrivez en une phrase ce que la personne va porter, fixez la fourchette, écrivez à une centaine de personnes bien choisies au sujet de leur travail, et comptez six mois jusqu'au premier jour.

## Salarié, freelance ou associé ?

| Votre situation | Qui chercher | À savoir |
|---|---|---|
| Un produit à faire vivre, chaque jour, pendant des années | Un salarié en CDI | Environ six mois avant son premier jour |
| Un chantier qui a une fin, ou un trou à combler | Un freelance | Il part avec ce qu'il sait, sauf s'il l'écrit |
| Une idée, pas encore de produit, et pas de quoi payer un salaire | Un développeur associé | Il prend le même risque que vous : il se paie en parts, acquises sur plusieurs années |

Un associé ne se cherche pas comme on pourvoit un poste. Construisez d'abord une petite chose ensemble, et parlez des parts après. La suite de ce guide vaut pour un salarié.

## Définir le poste

Écrivez une phrase qui dit ce que la personne va porter. « Refaire l'authentification et les droits, seul, en six mois » en dit plus que « React, Node, 5 ans minimum ».

Puis trois critères obligatoires, pas plus. Ce que vous mettriez après « idéalement » ne doit écarter personne : ça sert à choisir qui lire en premier.

## Une fiche de poste de développeur à copier

Un exemple, pour une entreprise inventée. Remplacez chaque ligne par la vôtre, et laissez ce qui va mal : c'est la raison pour laquelle vous recrutez.

> **Développeur full-stack senior, CDI, Paris.** Nous éditons un logiciel de planning pour les cabinets médicaux. Cinq développeurs, React et Node, 300 clients.

> **Ce que vous trouverez.** Un produit qui marche, et une gestion des droits écrite à la va-vite il y a trois ans. Chaque nouveau client demande une exception, et personne n'ose toucher à ce code.

> **Dans six mois.** Vous avez refait l'authentification et les droits. Un nouveau client se règle sans écrire de code.

> **Ce qu'il faut déjà avoir fait.** Porté une fonctionnalité de la base de données à l'écran. Repris le code de quelqu'un d'autre sans tout jeter. Écrit du TypeScript tous les jours.

> **Ce qui s'apprend ici.** Le monde médical, nos outils, le reste de la stack.

> **Les conditions.** 60 à 75 k€ brut par an selon l'expérience, deux jours de télétravail par semaine.

> **Les étapes.** Un appel, une heure sur notre code avec un développeur, une rencontre avec l'équipe. Une réponse sous une semaine.

Ne lissez pas « Ce que vous trouverez ». Un bon candidat verra le problème dès la première semaine : autant qu'il vienne pour le résoudre.

## Combien gagne un développeur à Paris ?

En fixe brut annuel, en milliers d'euros :

| Niveau dans le titre | Full-stack | Backend |
|---|---|---|
| Non précisé | 50 à 60 | trop peu d'offres |
| Senior | 60 à 75 | 64 à 75 |
| Lead | 73 à 88 | 70 à 93 |

Ce sont les médianes des bas et des hauts de fourchette affichés par les employeurs d'Île-de-France fin 2026 : 77 offres en full-stack, 35 en backend. Les autres métiers et le détail par techno sont dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris). Pour un débutant, l'étude Fed IT de 2025 donne 40 à 45 k€.

Fixez votre fourchette avant de chercher, et donnez-la dès le premier échange. Quelqu'un qui est bien dans son poste ne prendra pas un appel pour découvrir qu'il manque 15 k€.

## Où chercher

Quatre endroits, qui répondent à des questions différentes.

- **Ceux que vous connaissez déjà** passent en premier : les gens que votre équipe recommande, les finalistes d'une recherche passée, un collègue qui veut changer de métier.
- **LinkedIn** est un résumé de carrière écrit par son auteur. Presque tout ingénieur avec quelques années d'expérience en a un. Ses signaux les plus forts sont les entreprises et la trajectoire ; le plus faible est la liste de compétences.
- **GitHub** est un historique de travail : dépôts, pull requests, code reviews, issues. La population est plus petite, et beaucoup de ces personnes sont invisibles pour une recherche par mots-clés sur LinkedIn. Son signal le plus fort est une pull request fusionnée sur le projet de quelqu'un d'autre : un autre mainteneur a lu le code et l'a accepté.
- **Votre annonce.** Publiez-la même si vous comptez chercher vous-même : les gens à qui vous écrivez iront la lire. Donnez-lui un titre précis, « développeur backend Python » plutôt que « développeur », la fourchette, et le problème à résoudre.

Commencez par LinkedIn quand le poste consiste surtout à manager des personnes, ou quand le travail est privé par nature. Commencez par GitHub quand la stack repose sur des bibliothèques open source, ou quand vous voyez passer les vingt mêmes noms sur LinkedIn. La combinaison qu'on recommande : trouver sur GitHub, vérifier le contexte de carrière sur LinkedIn, écrire sur le travail.

## Lire un profil en cinq minutes

Une fois que vous avez un nom, lisez le profil dans cet ordre :

1. **Les dépôts épinglés :** ce que la personne a choisi de montrer. Ouvrez-en un, lisez le README, puis deux ou trois fichiers.
2. **Les contributions aux projets des autres :** **is:pr author:son-identifiant -user:son-identifiant is:merged** liste les pull requests fusionnées sur des dépôts qui ne sont pas les siens.
3. **Les code reviews :** **reviewed-by:son-identifiant** montre ce qu'elle a relu. Bien relire est une compétence de senior, presque jamais visible ailleurs.
4. **Le code lui-même :** des tests, une structure, des messages de commit qui expliquent pourquoi et pas seulement quoi.
5. **La fraîcheur :** une compétence utilisée la semaine dernière en dit plus qu'une compétence listée en 2019.

Ignorez les forks sans aucun commit de la personne, et gardez en tête qu'un profil vide ne prouve rien : beaucoup d'excellents ingénieurs passent leurs meilleures années sur du code privé. Toute la méthode, de la recherche à l'antisèche, est dans [comment sourcer des développeurs sur GitHub](/blog/how-to-source-engineers-on-github).

## Le premier message

La plupart des messages de recrutement sont archivés sans être lus. Cinq règles pour un message qui obtient une réponse :

1. **Ouvrez sur quelque chose qu'elle a construit.** La première ligne est la seule dont vous êtes sûr qu'elle sera lue.
2. **Reliez-le au problème pour lequel vous recrutez,** en une phrase.
3. **Faites court :** trois ou quatre phrases, pas d'historique de l'entreprise, pas de liste d'avantages.
4. **Posez une seule question, facile,** à laquelle on répond en cinq secondes.
5. **Évitez ce qui finit archivé :** « opportunité passionnante », « je suis tombé sur ton profil » sans rien de précis derrière, votre levée de fonds en première ligne.

Faites-le signer par la personne avec qui il travaillera, pas par un service : elle saura répondre à la première question technique, et elle doit être là dès le premier appel.

Tout ensemble, ça donne :

> Salut Léa, ton moteur de matching lock-free dans rt-order-matching m'a tapé dans l'œil. On construit un système de trading avec des contraintes de latence proches et on cherche un ingénieur Rust. Ça t'intéresse ?

Il est court parce que la recherche a eu lieu avant de l'écrire. Trois autres exemples, inventés eux aussi, à adapter à ce que vous avez vraiment lu.

Pour un développeur backend, à partir d'une contribution :

> Bonjour Karim, j'ai lu ta pull request sur la reprise après échec dans queue-worker : tu as écrit le test avant le correctif. On reconstruit notre file de paiements et on cherche la personne qui la portera. Tu aurais 15 minutes pour en parler ?

Pour un data engineer, avec la fourchette :

> Bonjour Inès, ton adaptateur dbt gère les schémas qui changent en route, et c'est ce qui casse nos chargements chaque semaine. On cherche quelqu'un pour reprendre nos pipelines, à Paris, entre 60 et 70 k€. Ça peut t'intéresser ?

Pour un lead dev qui n'a pas de code public, à partir de son parcours :

> Bonjour Thomas, tu as fait passer ton équipe de 2 à 12 développeurs. On est trois, on doit être dix dans un an, et on cherche la personne qui portera ça en continuant à coder. Ça te parle ?

## L'entretien : cinq questions, et ce qu'il faut entendre

Un candidat fait répondre une IA à une question de procédure en 30 secondes. Ne demandez donc plus comment faire : demandez ce qui a cassé. Pour un ingénieur, la bonne question n'est plus « implémente un cache », c'est « raconte-moi la dernière fois qu'un cache t'a lâché en prod ». Seul quelqu'un qui a passé de vraies heures sur le problème sait répondre. Les autres récitent.

La lecture faite plus tôt sert ici : la réponse est souvent déjà écrite quelque part, dans une issue, une pull request ou un post-mortem public.

Posez les cinq mêmes à tous les candidats, et notez les réponses le jour même.

| Question | Une bonne réponse | Un signal d'alerte |
|---|---|---|
| Quel bug vous a pris le plus de temps cette année ? | Les fausses pistes, puis la cause, et ce qui l'empêche de revenir | C'était la faute d'un autre, ou aucun souvenir |
| Quelle partie de votre code écririez-vous autrement aujourd'hui ? | Un choix précis, qui avait une raison à l'époque | Tout était bien, ou tout était mauvais |
| Vous reprenez du code que personne ne comprend. Par quoi commencez-vous ? | Il le fait tourner, écrit un test, change une petite chose | « Je réécris tout » |
| Quand avez-vous livré moins que ce qu'on vous demandait, et pourquoi ? | Ce qu'il a enlevé, avec qui il en a parlé, ce que ça a fait gagner | Il ne discute jamais une demande |
| Un test passe chez vous et échoue ailleurs. Où cherchez-vous ? | Dans ce qui diffère : les versions, les données, l'ordre des tests | Il relance jusqu'à ce que ça passe |

Quand le candidat dit « nous », demandez ce que lui a fait. C'est la relance la plus simple, et celle qui vous en apprend le plus.

Si vous voulez un test, prenez du vrai travail, et court. Relire ensemble une pull request de votre code pendant une heure en dit plus qu'un exercice de six heures à la maison, que beaucoup de développeurs en poste refusent.

## Du oui au premier jour

1. **Envoyez l'offre par écrit sous deux jours :** le fixe, la date d'arrivée, le télétravail, et le nom de la personne avec qui il travaillera.
2. **Gardez le contact pendant le préavis.** Un déjeuner avec l'équipe, des nouvelles du projet. C'est là que tombent les contre-offres.
3. **Préparez le premier jour :** l'ordinateur, les accès, et un projet qui se lance en suivant votre documentation.
4. **Faites-lui livrer une petite chose la première semaine,** avec une personne désignée pour ses questions.
5. **Faites le point chaque mois jusqu'à la fin de l'essai.** Dites ce qui va et ce qui ne va pas, tant qu'il est temps de corriger.

## Le temps que ça prend

Bien fait, c'est long. Comptez 15 à 30 minutes par bon candidat entre la recherche de projets, la lecture du profil et un message qui ne soit pas générique. Pour un poste, ça fait un à deux jours pour une shortlist de vingt personnes.

Vingt ne suffiront pas toujours. Cet automne, sur six postes d'ingénieurs expérimentés, nous avons écrit à 1 141 personnes : 215 ont répondu et 53 ont pris un appel, soit un appel pour 22 personnes contactées.

Si vous avez ce temps et quelqu'un dans l'équipe qui sait lire du code, faites-le vous-même : vous saurez vite quelles recherches marchent pour votre stack. Sinon, c'est le moment de passer par un [cabinet de recrutement de développeurs](/cabinet-recrutement-developpeur). Azerit fait exactement ce travail : on trouve sur GitHub les développeurs qui ont déjà construit ce que vous recrutez, on lit leur code, on les contacte et on vous présente celui qui correspond. Les honoraires sont au succès, 20 % du salaire annuel, et rien n'est dû avant la signature.

## Questions fréquentes

**Combien de temps faut-il pour recruter un développeur ?** Comptez environ six mois jusqu'au premier jour. L'Apec mesure 12 semaines en moyenne pour recruter un cadre, et un ingénieur ou cadre qui démissionne doit trois mois de préavis dans la convention Syntec.

**Combien coûte un cabinet de recrutement ?** La plupart facturent 20 à 25 % du salaire annuel brut, au succès. Chez nous, c'est 20 % du fixe, payés seulement si vous recrutez : 12 000 € pour un fixe de 60 000 €.

**Peut-on recruter un développeur sans être technique ?** Oui, à condition d'emprunter des yeux. Faites lire son code par un ingénieur de confiance, une heure suffit, et demandez au candidat ce qui a cassé dans son dernier projet : les réponses vagues s'entendent, même sans savoir coder.

**Et s'il n'a rien sur GitHub ?** Ce n'est pas un mauvais signe : beaucoup de très bons développeurs travaillent sur du code privé. Partez de son parcours, et demandez-lui de raconter un système qu'il a construit.

**Senior, CTO, data : la méthode change-t-elle ?** Les étapes restent les mêmes, pas les signaux. Pour un senior, regardez ce qu'il a fait tenir en production. Pour un CTO, ce qu'il a décidé et qui il a recruté. Pour un data engineer, ce qui se passait quand un chargement tombait.
`,
  },
};

export default post;

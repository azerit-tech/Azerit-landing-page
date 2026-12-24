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
      "How to hire a developer in Paris: define the role, salaries, where to look, examples of first messages, the interview and the timeline, with our numbers.",
    body: `
Hiring a developer usually starts with a job description and a keyword search. The method below starts somewhere else: with the code. You look for people who have already built something close to what you're hiring for, you read that work, and you talk to them about it. Each step has its own article on this blog; this page puts them in order.

## Define the role

Write one sentence that says what the person will own. "Rebuild authentication and permissions, alone, in six months" says more than "React, Node, 5 years minimum".

Then three required criteria, no more. Whatever you would put after "ideally" should rule nobody out: it helps you choose whom to read first.

## What does a developer earn in Paris?

Gross base salary, per year:

| Level | Range | Where the figure comes from |
|---|---|---|
| Junior | €40k to €45k | Fed IT study, 2025 |
| Level not stated | €50k to €60k | 100 employers' postings, late 2026 |
| Senior | €60k to €75k | 77 postings |
| Lead, staff, manager | €70k to €85k | 93 postings |

The last three rows come from [our count of tech job postings in the Paris region](/blog/offres-emploi-tech-ile-de-france): the median of the low and high ends, among employers who show a salary. The detail by role and technology is in [tech salaries in Paris](/blog/salaire-informatique-paris). Two cases of their own: [what a data engineer earns](/blog/recruter-un-data-engineer) and [what a CTO earns](/blog/recruter-un-cto-startup).

Set your range before you start looking, and give it in the first exchange. A bill would even [require it in the posting](/blog/transparence-salariale-offre-emploi). Someone happy in their job won't take a call to find out it is €15k short.

## Where to look

Three places, which answer different questions.

- **LinkedIn** is a career summary written by its owner. Almost every engineer with a few years of experience has one. Its strongest signals are the companies and the trajectory; its weakest is the skills list.
- **GitHub** is a record of work: repositories, pull requests, code reviews, issues. The population is smaller, and many of these people are invisible to a LinkedIn keyword search. Its strongest signal is a pull request merged on someone else's project: another maintainer read the code and accepted it.
- **Referrals** from your own team and network come first when they exist. What follows is for when they run out.

Start on LinkedIn when the role is mostly about managing people or when the work is private by nature. Start on GitHub when the stack relies on open source libraries, or when you keep seeing the same twenty names on LinkedIn. The combination we recommend: find on GitHub, check the career context on LinkedIn, write about the work. More in [GitHub or LinkedIn](/blog/github-vs-linkedin-for-hiring-engineers).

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

Put together, it looks like this:

> Hi Léa, your lock-free matching engine in rt-order-matching caught my eye. We're building a trading system with similar latency challenges and looking for a Rust engineer. Interested?

It's short because the research happened before it was written. Three more examples, invented too, to adapt to what you have actually read.

For a backend developer, from a contribution:

> Hi Karim, I read your pull request on retries after failure in queue-worker: you wrote the test before the fix. We're rebuilding our payments queue and looking for the person who will own it. Would you have 15 minutes to talk?

For a data engineer, with the range:

> Hi Inès, your dbt adapter handles schemas that change along the way, which is what breaks our loads every week. We're looking for someone to take over our pipelines, in Paris, €60k to €70k. Could that interest you?

For a lead developer with no public code, from their career:

> Hi Thomas, you took your team from 2 to 12 developers. There are three of us, we need to be ten in a year, and we're looking for the person who will carry that while still writing code. Does that speak to you?

Details in [how to write a first email an engineer will answer](/blog/first-email-engineers-answer).

## The interview

A candidate can have an AI answer a how-to question in 30 seconds. So don't ask how to do something: ask what broke. For an engineer, the right question is no longer "implement a cache", it's "tell me about the last time a cache failed on you in production". Only someone who has spent real hours on the problem can answer. The others recite.

The reading you did earlier helps here: the answer is often already written down somewhere, in an issue, a pull request or a public post-mortem. More in [ask what breaks](/blog/ask-what-breaks).

If you want a test, use real work and keep it short. Reviewing a pull request from your own code together for an hour says more than a six-hour take-home exercise, which many employed developers turn down.

## How long it takes

Done properly, it takes time. Expect 15 to 30 minutes per good candidate between the project search, reading the profile and writing a message that isn't generic. For one role, that's a day or two to get a shortlist of twenty.

Twenty won't always be enough. This autumn, on six roles for experienced engineers, we wrote to 1,141 people: 215 replied and 53 took a call, one call for every 22 people contacted.

If you have that time and someone on the team who can read code, do it yourself: you'll learn which searches work for your stack. If you don't, that's when a [developer recruitment agency](/cabinet-recrutement-developpeur) makes sense. [Azerit](/) does exactly this work: we find on GitHub the developers who have already built what you're hiring for, read their code, contact them and present the one who fits. Fees are on success, 20% of the annual salary, and nothing is due before the hire is signed.

## Frequently asked questions

**How long does it take to hire a developer?** Allow about six months to the first day. Apec measures 12 weeks on average to hire a manager-level employee in France, and an engineer who resigns owes three months' notice under the Syntec agreement. Details in [how long it takes to hire a developer](/blog/delai-recrutement-developpeur).

**How much does a recruitment agency cost?** Most charge 20 to 25% of the gross annual salary, on success. What is included and what you can negotiate: [agency fees](/blog/prix-cabinet-recrutement-developpeur).

**Can you hire a developer without being technical?** Yes, if you borrow someone's eyes. Have an engineer you trust read their code, an hour is enough, and ask the candidate what broke in their last project: vague answers are easy to hear, even if you don't code.

**What if they have nothing on GitHub?** It isn't a bad sign: many very good developers work on private code. Start from their career, and ask them to walk you through a system they built.

**Senior, CTO, data: does the method change?** The steps stay the same, the signals don't. See [hiring a senior developer](/blog/recruter-un-developpeur-senior), [hiring a CTO](/blog/recruter-un-cto-startup) and [hiring a data engineer](/blog/recruter-un-data-engineer).

To start on one of your roles: [Find my engineer](/try).
`,
  },
  fr: {
    title: "Comment recruter un développeur : la méthode par le code",
    description:
      "Comment recruter un développeur : définir le poste, salaire à Paris, où chercher, exemples de premiers messages, entretien et délais, avec nos chiffres.",
    body: `
Recruter un développeur commence en général par une fiche de poste et une recherche par mots-clés. La méthode ci-dessous part d'ailleurs : du code. On cherche les personnes qui ont déjà construit quelque chose de proche de ce que vous recrutez, on lit ce travail, et on leur en parle. Chaque étape a son article sur ce blog ; cette page les met dans l'ordre.

## Définir le poste

Écrivez une phrase qui dit ce que la personne va porter. « Refaire l'authentification et les droits, seul, en six mois » en dit plus que « React, Node, 5 ans minimum ».

Puis trois critères obligatoires, pas plus. Ce que vous mettriez après « idéalement » ne doit écarter personne : ça sert à choisir qui lire en premier.

## Combien gagne un développeur à Paris ?

En fixe brut annuel :

| Niveau | Fourchette | D'où vient le chiffre |
|---|---|---|
| Junior | 40 à 45 k€ | Étude Fed IT, 2025 |
| Niveau non précisé | 50 à 60 k€ | 100 offres d'employeurs, fin 2026 |
| Senior | 60 à 75 k€ | 77 offres |
| Lead, staff, manager | 70 à 85 k€ | 93 offres |

Les trois dernières lignes viennent de [notre relevé des offres tech en Île-de-France](/blog/offres-emploi-tech-ile-de-france) : la médiane des bas et des hauts de fourchette, chez les employeurs qui affichent un salaire. Le détail par métier et par techno est dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris). Pour deux cas à part, voir [le salaire d'un data engineer](/blog/recruter-un-data-engineer) et [celui d'un CTO](/blog/recruter-un-cto-startup).

Fixez votre fourchette avant de chercher, et donnez-la dès le premier échange. Un projet de loi veut même [l'imposer dans l'offre](/blog/transparence-salariale-offre-emploi). Quelqu'un qui est bien dans son poste ne prendra pas un appel pour découvrir qu'il manque 15 k€.

## Où chercher

Trois endroits, qui répondent à des questions différentes.

- **LinkedIn** est un résumé de carrière écrit par son auteur. Presque tout ingénieur avec quelques années d'expérience en a un. Ses signaux les plus forts sont les entreprises et la trajectoire ; le plus faible est la liste de compétences.
- **GitHub** est un historique de travail : dépôts, pull requests, code reviews, issues. La population est plus petite, et beaucoup de ces personnes sont invisibles pour une recherche par mots-clés sur LinkedIn. Son signal le plus fort est une pull request fusionnée sur le projet de quelqu'un d'autre : un autre mainteneur a lu le code et l'a accepté.
- **La cooptation**, par votre équipe et votre réseau, passe en premier quand elle existe. Ce qui suit vaut pour le moment où elle ne suffit plus.

Commencez par LinkedIn quand le poste consiste surtout à manager des personnes, ou quand le travail est privé par nature. Commencez par GitHub quand la stack repose sur des bibliothèques open source, ou quand vous voyez passer les vingt mêmes noms sur LinkedIn. La combinaison qu'on recommande : trouver sur GitHub, vérifier le contexte de carrière sur LinkedIn, écrire sur le travail. La suite dans [GitHub ou LinkedIn](/blog/github-vs-linkedin-for-hiring-engineers).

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

Tout ensemble, ça donne :

> Salut Léa, ton moteur de matching lock-free dans rt-order-matching m'a tapé dans l'œil. On construit un système de trading avec des contraintes de latence proches et on cherche un ingénieur Rust. Ça t'intéresse ?

Il est court parce que la recherche a eu lieu avant de l'écrire. Trois autres exemples, inventés eux aussi, à adapter à ce que vous avez vraiment lu.

Pour un développeur backend, à partir d'une contribution :

> Bonjour Karim, j'ai lu ta pull request sur la reprise après échec dans queue-worker : tu as écrit le test avant le correctif. On reconstruit notre file de paiements et on cherche la personne qui la portera. Tu aurais 15 minutes pour en parler ?

Pour un data engineer, avec la fourchette :

> Bonjour Inès, ton adaptateur dbt gère les schémas qui changent en route, et c'est ce qui casse nos chargements chaque semaine. On cherche quelqu'un pour reprendre nos pipelines, à Paris, entre 60 et 70 k€. Ça peut t'intéresser ?

Pour un lead dev qui n'a pas de code public, à partir de son parcours :

> Bonjour Thomas, tu as fait passer ton équipe de 2 à 12 développeurs. On est trois, on doit être dix dans un an, et on cherche la personne qui portera ça en continuant à coder. Ça te parle ?

Le détail dans [écrire un premier email auquel un ingénieur répond](/blog/first-email-engineers-answer).

## L'entretien

Un candidat fait répondre une IA à une question de procédure en 30 secondes. Ne demandez donc plus comment faire : demandez ce qui a cassé. Pour un ingénieur, la bonne question n'est plus « implémente un cache », c'est « raconte-moi la dernière fois qu'un cache t'a lâché en prod ». Seul quelqu'un qui a passé de vraies heures sur le problème sait répondre. Les autres récitent.

La lecture faite plus tôt sert ici : la réponse est souvent déjà écrite quelque part, dans une issue, une pull request ou un post-mortem public. La suite dans [demandez ce qui casse](/blog/ask-what-breaks).

Si vous voulez un test, prenez du vrai travail, et court. Relire ensemble une pull request de votre code pendant une heure en dit plus qu'un exercice de six heures à la maison, que beaucoup de développeurs en poste refusent.

## Le temps que ça prend

Bien fait, c'est long. Comptez 15 à 30 minutes par bon candidat entre la recherche de projets, la lecture du profil et un message qui ne soit pas générique. Pour un poste, ça fait un à deux jours pour une shortlist de vingt personnes.

Vingt ne suffiront pas toujours. Cet automne, sur six postes d'ingénieurs expérimentés, nous avons écrit à 1 141 personnes : 215 ont répondu et 53 ont pris un appel, soit un appel pour 22 personnes contactées.

Si vous avez ce temps et quelqu'un dans l'équipe qui sait lire du code, faites-le vous-même : vous saurez vite quelles recherches marchent pour votre stack. Sinon, c'est le moment de passer par un [cabinet de recrutement de développeurs](/cabinet-recrutement-developpeur). [Azerit](/) fait exactement ce travail : on trouve sur GitHub les développeurs qui ont déjà construit ce que vous recrutez, on lit leur code, on les contacte et on vous présente celui qui correspond. Les honoraires sont au succès, 20 % du salaire annuel, et rien n'est dû avant la signature.

## Questions fréquentes

**Combien de temps faut-il pour recruter un développeur ?** Comptez environ six mois jusqu'au premier jour. L'Apec mesure 12 semaines en moyenne pour recruter un cadre, et un ingénieur ou cadre qui démissionne doit trois mois de préavis dans la convention Syntec. Le détail dans [combien de temps pour recruter un développeur](/blog/delai-recrutement-developpeur).

**Combien coûte un cabinet de recrutement ?** La plupart facturent 20 à 25 % du salaire annuel brut, au succès. Ce qui est inclus et ce qui se négocie : [le prix d'un cabinet](/blog/prix-cabinet-recrutement-developpeur).

**Peut-on recruter un développeur sans être technique ?** Oui, à condition d'emprunter des yeux. Faites lire son code par un ingénieur de confiance, une heure suffit, et demandez au candidat ce qui a cassé dans son dernier projet : les réponses vagues s'entendent, même sans savoir coder.

**Et s'il n'a rien sur GitHub ?** Ce n'est pas un mauvais signe : beaucoup de très bons développeurs travaillent sur du code privé. Partez de son parcours, et demandez-lui de raconter un système qu'il a construit.

**Senior, CTO, data : la méthode change-t-elle ?** Les étapes restent les mêmes, pas les signaux. Voir [recruter un développeur senior](/blog/recruter-un-developpeur-senior), [recruter un CTO](/blog/recruter-un-cto-startup) et [recruter un data engineer](/blog/recruter-un-data-engineer).

Pour commencer sur un de vos postes : [Trouver mon ingénieur](/try).
`,
  },
};

export default post;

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
  sources: [],
  en: {
    title: "How to hire a developer: the code-first method",
    description:
      "How to hire a developer by starting from the code: where to look, how to read a profile in five minutes, what to write first, what to ask in the interview, and how long it takes.",
    body: `
Hiring a developer usually starts with a job description and a keyword search. The method below starts somewhere else: with the code. You look for people who have already built something close to what you're hiring for, you read that work, and you talk to them about it. Each step has its own article on this blog; this page puts them in order.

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

It's short because the research happened before it was written. Details in [how to write a first email an engineer will answer](/blog/first-email-engineers-answer).

## The interview

A candidate can have an AI answer a how-to question in 30 seconds. So don't ask how to do something: ask what broke. For an engineer, the right question is no longer "implement a cache", it's "tell me about the last time a cache failed on you in production". Only someone who has spent real hours on the problem can answer. The others recite.

The reading you did earlier helps here: the answer is often already written down somewhere, in an issue, a pull request or a public post-mortem. More in [ask what breaks](/blog/ask-what-breaks).

## How long it takes

Done properly, it takes time. Expect 15 to 30 minutes per good candidate between the project search, reading the profile and writing a message that isn't generic. For one role, that's a day or two to get a shortlist of twenty.

If you have that time and someone on the team who can read code, do it yourself: you'll learn which searches work for your stack. If you don't, that's when a recruiting firm makes sense. [Azerit](/) does exactly this work: we find on GitHub the developers who have already built what you're hiring for, read their code, contact them and present the one who fits. Fees are on success, set on the first call, and nothing is due before the hire is signed.

To start on one of your roles: [Find my engineer](/try).
`,
  },
  fr: {
    title: "Comment recruter un développeur : la méthode par le code",
    description:
      "Pour recruter un développeur, partez de son code : où chercher, lire un profil en cinq minutes, écrire le premier message, mener l'entretien, et le temps que ça prend.",
    body: `
Recruter un développeur commence en général par une fiche de poste et une recherche par mots-clés. La méthode ci-dessous part d'ailleurs : du code. On cherche les personnes qui ont déjà construit quelque chose de proche de ce que vous recrutez, on lit ce travail, et on leur en parle. Chaque étape a son article sur ce blog ; cette page les met dans l'ordre.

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

Il est court parce que la recherche a eu lieu avant de l'écrire. Le détail dans [écrire un premier email auquel un ingénieur répond](/blog/first-email-engineers-answer).

## L'entretien

Un candidat fait répondre une IA à une question de procédure en 30 secondes. Ne demandez donc plus comment faire : demandez ce qui a cassé. Pour un ingénieur, la bonne question n'est plus « implémente un cache », c'est « raconte-moi la dernière fois qu'un cache t'a lâché en prod ». Seul quelqu'un qui a passé de vraies heures sur le problème sait répondre. Les autres récitent.

La lecture faite plus tôt sert ici : la réponse est souvent déjà écrite quelque part, dans une issue, une pull request ou un post-mortem public. La suite dans [demandez ce qui casse](/blog/ask-what-breaks).

## Le temps que ça prend

Bien fait, c'est long. Comptez 15 à 30 minutes par bon candidat entre la recherche de projets, la lecture du profil et un message qui ne soit pas générique. Pour un poste, ça fait un à deux jours pour une shortlist de vingt personnes.

Si vous avez ce temps et quelqu'un dans l'équipe qui sait lire du code, faites-le vous-même : vous saurez vite quelles recherches marchent pour votre stack. Sinon, c'est le moment de passer par un cabinet. [Azerit](/) fait exactement ce travail : on trouve sur GitHub les développeurs qui ont déjà construit ce que vous recrutez, on lit leur code, on les contacte et on vous présente celui qui correspond. Les honoraires sont au succès, fixés au premier appel, et rien n'est dû avant la signature.

Pour commencer sur un de vos postes : [Trouver mon ingénieur](/try).
`,
  },
};

export default post;

import type { Post } from "../posts";

// The figures: our own reading of the postings titled "forward deployed" in
// Île-de-France, Oct 4 to Dec 22, 2026 (company_jobs, app-azerit): 72 from
// direct employers, 62 of them with a full text, each read for travel, years,
// languages, equity and salary. No employer is named. Google Trends: France,
// 12 months, read on Dec 23, 2026.
const post: Post = {
  slug: "forward-deployed-engineer",
  date: "2026-12-23",
  author: "Jacques Mougeot",
  category: "ai-teams",
  cover: {
    figure: { en: "20–50%", fr: "20 à 50\u00a0%" },
    caption: {
      en: "of the time spent travelling, in the forward deployed engineer postings that say how much (Azerit, Paris region, late 2026)",
      fr: "du temps en déplacement, dans les annonces de forward deployed engineer qui le chiffrent (Azerit, Île-de-France, fin 2026)",
    },
  },
  sources: [
    {
      url: "https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers",
      en: "The Pragmatic Engineer, What are Forward Deployed Engineers (Aug 2025, updated Nov 2026)",
      fr: "The Pragmatic Engineer, What are Forward Deployed Engineers (août 2025, mis à jour en novembre 2026, en anglais)",
    },
    {
      url: "https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/",
      en: "First Round Review, So You Want to Hire a Forward Deployed Engineer (Feb 2026)",
      fr: "First Round Review, So You Want to Hire a Forward Deployed Engineer (février 2026, en anglais)",
    },
    {
      url: "https://trends.google.com/trends/explore?geo=FR&q=forward%20deployed%20engineer,tech%20lead",
      en: "Google Trends, France, past 12 months (read on Dec 23, 2026)",
      fr: "Google Trends, France, 12 derniers mois (consulté le 23 décembre 2026)",
    },
  ],
  en: {
    title: "Forward deployed engineer in France: the job, the pay, how to hire",
    description:
      "What a forward deployed engineer does, what 62 postings in the Paris region ask for, the salaries they show, and how to hire one.",
    body: `
A forward deployed engineer, or FDE, is a software engineer who works with the customer. They connect your product to the customer's systems, write the code that is missing and put it into production. We read 62 postings from employers in the Paris region in late 2026: here is what they ask for, and how to hire for the role.

## What does a forward deployed engineer do?

- **Understand the customer's work,** by watching the people who do it.
- **Connect the product** to the data and tools already in place.
- **Write what is missing:** an integration, an agent, a screen.
- **Put it into production,** then check that people use it.
- **Bring back what they learned** to the product team.

The role comes from Palantir, which until 2016 had [more FDEs than other software engineers](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers). What sets it apart from a consultant or a sales engineer is that an FDE [writes and debugs production code](https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/).

## Why is everyone hiring them?

Because of AI. A demo takes an afternoon; making it work on a large company's data takes weeks on site. Most companies hiring FDEs [sell an AI product](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers), and the same source counts four times as many postings as a year ago.

In France, almost nobody searched for the term a year ago. Over the past three months it has been searched [as often as "tech lead"](https://trends.google.com/trends/explore?geo=FR&q=forward%20deployed%20engineer,tech%20lead).

In the Paris region, we counted 132 postings between October 4 and December 22, 2026: 72 from employers hiring for themselves, the rest mostly from consultancies and recruitment agencies. This isn't only a job for giants: of the 50 employers whose size we know, 27 have fewer than 250 people.

## What the postings ask for

:: Share of the 62 postings that mention each subject
:: Generative AI, agents | 84
:: Python | 60
:: English required | 48
:: Work at the customer's site | 47
:: TypeScript, JavaScript | 35
:: SQL, data pipelines | 32
:: Equity | 24

**Experience.** 41 postings give a number of years. The median is 4. Nine accept two years or less, sixteen ask for three or four, sixteen for five or more.

**Travel.** 11 postings give a share of the time: between 20 and 50%.

**French.** 18 postings require it in so many words, often because the customers speak it.

**Four postings out of 62 describe another job:** an IT project manager, and three positions that serve internal teams rather than customers. Read the tasks, not the title.

## What does a forward deployed engineer earn in Paris?

Only 8 of the 72 postings show an amount. One is for a manager; here are the other seven, in gross pay per year:

| Employer | Range shown |
|---|---|
| Under 10 people | €60k to €100k |
| Under 10 people | €65k to €85k |
| 10 to 49 people | €50k to €75k |
| 10 to 49 people | €55k to €75k |
| 10 to 49 people | €60k to €100k |
| 50 to 249 people | €60k to €100k, bonus included |
| 50 to 249 people | €70k to €98k, bonus included |

Seven postings don't make a pay scale, and no large company is among them. For comparison, a senior AI engineer is offered [€70k to €80k](/blog/salaire-informatique-paris) in the same region.

## Do you need one?

Yes, if each new customer means connecting to their systems, and if a contract is large enough to pay for an engineer for several weeks.

No, if your product installs by itself. No either if you need someone to run demos before the sale: that is a sales engineer.

## How to hire one

- **Describe the first customer.** Their business, their tools, what will have to work after three months. It says more than a list of technologies.
- **Put a number on the travel.** About one posting in five does. The candidate will ask anyway.
- **Show the salary.** Few do, and [the law may soon require it](/blog/transparence-salariale-offre-emploi).
- **Look for people who already write code for others.** Connectors, integrations, tools with a clear guide and answered questions: all of it can be [read on GitHub](/blog/how-to-source-engineers-on-github).
- **In the interview, give a vague problem.** A real one, from one of your customers. Listen to the questions they ask before writing any code, then ask them to explain their solution to someone who doesn't code.
- **Don't promise that they will shape the product** if it isn't true. Many postings say it; in practice [few FDEs do](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers).

An opening that says the essentials:

> Forward deployed engineer, permanent contract, Paris. You connect our agent to our customers' management software, on their premises, two days a week. Python, SQL. Fixed pay: €65k to €80k gross a year.

The rest of the method is in [how to hire a developer](/blog/comment-recruter-un-developpeur). To start on one of your roles: [Find my engineer](/try).

## Becoming a forward deployed engineer

Employers mostly look for software or data engineers who like talking to users. Nine postings are open to people with two years of experience or less. To prepare, take a tool, plug it into the real problem of someone you know, and write down what you had to change. That is the job.

## Method and limits

- **The postings.** Title containing "forward deployed" or "FDE", Paris region, seen online between October 4 and December 22, 2026. The figures cover the 62 postings from direct employers whose full text we have, from about fifty companies.
- **One company can count more than once.** The largest ones publish several postings for the same role.
- **A subject not mentioned isn't a subject refused.** A posting may leave out travel or English and raise it in the interview.
`,
  },
  fr: {
    title: "Forward deployed engineer : métier, salaire et recrutement",
    description:
      "Ce que fait un forward deployed engineer (FDE), ce que demandent 62 annonces en Île-de-France, les salaires affichés et comment en recruter un.",
    body: `
Un forward deployed engineer, ou FDE, est un ingénieur logiciel qui travaille chez le client. Il branche votre produit sur ses outils, écrit le code qui manque et le met en production. Nous avons lu 62 annonces d'employeurs d'Île-de-France fin 2026 : voici ce qu'elles demandent, et comment recruter à ce poste.

## Que fait un forward deployed engineer ?

- **Comprendre le travail du client,** en regardant faire ceux qui le font.
- **Brancher le produit** sur les données et les outils déjà en place.
- **Écrire ce qui manque :** une intégration, un agent, un écran.
- **Mettre en production,** puis vérifier que les gens s'en servent.
- **Rapporter ce qu'il a appris** à l'équipe produit.

Le métier vient de Palantir, qui a eu jusqu'en 2016 [plus de FDE que d'autres ingénieurs logiciels](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers). Ce qui le sépare d'un consultant ou d'un avant-vente : il [écrit et corrige du code en production](https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/).

En français, on lit parfois « ingénieur déployé » : trois annonces sur 62 l'écrivent. Le titre anglais reste la règle.

## Pourquoi tout le monde en cherche

À cause de l'IA. Une démo prend un après-midi ; la faire marcher sur les données d'un grand groupe prend des semaines, sur place. La plupart des entreprises qui recrutent des FDE [vendent un produit d'IA](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers), et leurs annonces ont été multipliées par quatre en un an, selon la même source.

En France, presque personne ne cherchait ce terme il y a un an. Depuis trois mois, on le cherche [autant que « tech lead »](https://trends.google.com/trends/explore?geo=FR&q=forward%20deployed%20engineer,tech%20lead).

En Île-de-France, nous avons relevé 132 annonces entre le 4 octobre et le 22 décembre 2026 : 72 d'employeurs qui recrutent pour eux-mêmes, le reste surtout d'ESN, de cabinets de conseil et de recrutement. Ce n'est pas réservé aux géants : sur les 50 employeurs dont nous connaissons la taille, 27 ont moins de 250 salariés.

## Ce que demandent les annonces

:: Part des 62 annonces qui citent chaque sujet
:: IA générative, agents | 84
:: Python | 60
:: Anglais demandé | 48
:: Travail chez le client | 47
:: TypeScript, JavaScript | 35
:: SQL, flux de données | 32
:: Actions ou BSPCE | 24

**L'expérience.** 41 annonces donnent un nombre d'années. La médiane est de 4 ans. Neuf acceptent deux ans ou moins, seize demandent trois ou quatre ans, seize en demandent cinq ou plus.

**Les déplacements.** 11 annonces donnent une part du temps : entre 20 et 50 %.

**Le français.** 18 annonces l'exigent noir sur blanc, souvent parce que les clients le parlent.

**Quatre annonces sur 62 décrivent un autre métier :** un chef de projet informatique, et trois postes au service d'équipes internes plutôt que de clients. Lisez les missions, pas le titre.

## Quel salaire pour un forward deployed engineer à Paris ?

Seules 8 annonces sur 72 donnent un montant. L'une vise un manager ; voici les sept autres, en brut annuel :

| Employeur | Fourchette affichée |
|---|---|
| Moins de 10 salariés | 60 à 100\u00a0k€ |
| Moins de 10 salariés | 65 à 85\u00a0k€ |
| 10 à 49 salariés | 50 à 75\u00a0k€ |
| 10 à 49 salariés | 55 à 75\u00a0k€ |
| 10 à 49 salariés | 60 à 100\u00a0k€ |
| 50 à 249 salariés | 60 à 100\u00a0k€, variable compris |
| 50 à 249 salariés | 70 à 98\u00a0k€, variable compris |

Sept annonces ne font pas une grille, et aucune grande entreprise n'y figure. Pour comparer, un ingénieur IA senior se voit proposer [70 à 80 k€](/blog/salaire-informatique-paris) dans la même région.

## Vous en faut-il un ?

Oui, si chaque nouveau client demande de se brancher sur ses systèmes, et si un contrat est assez gros pour payer un ingénieur pendant plusieurs semaines.

Non, si votre produit s'installe tout seul. Non plus si vous cherchez quelqu'un pour les démonstrations avant la vente : c'est un ingénieur avant-vente.

## Comment recruter un forward deployed engineer

- **Décrivez le premier client.** Son métier, ses outils, ce qui devra marcher au bout de trois mois. Cela en dit plus qu'une liste de technos.
- **Chiffrez les déplacements.** Une annonce sur cinq environ le fait. Le candidat vous posera la question de toute façon.
- **Affichez le salaire.** Peu le font, et [la loi pourrait bientôt l'imposer](/blog/transparence-salariale-offre-emploi).
- **Cherchez ceux qui codent déjà pour les autres.** Des connecteurs, des intégrations, un outil avec un mode d'emploi clair et des réponses aux questions : tout cela [se lit sur GitHub](/blog/how-to-source-engineers-on-github).
- **En entretien, donnez un problème flou.** Un vrai, venu d'un de vos clients. Écoutez les questions posées avant la première ligne de code, puis faites expliquer la solution à quelqu'un qui ne code pas.
- **Ne promettez pas qu'il fera évoluer le produit** si ce n'est pas vrai. Beaucoup d'annonces l'écrivent ; en pratique, [peu de FDE le font](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers).

Un début d'annonce qui dit l'essentiel :

> Forward deployed engineer, CDI, Paris. Vous branchez notre agent sur le logiciel de gestion de nos clients, chez eux, deux jours par semaine. Python, SQL. Fixe : 65 à 80 k€ brut par an.

La suite de la méthode est dans [comment recruter un développeur](/blog/comment-recruter-un-developpeur). Pour un profil proche, voir notre page [cabinet de recrutement ingénieur IA](/cabinet-recrutement-ingenieur-ia). Pour commencer sur un de vos postes : [Trouver mon ingénieur](/try).

## Devenir forward deployed engineer

Les employeurs cherchent surtout des ingénieurs logiciels ou data qui aiment parler aux utilisateurs. Neuf annonces sont ouvertes à deux ans d'expérience ou moins. Pour vous préparer, prenez un outil, branchez-le sur le vrai problème de quelqu'un que vous connaissez, et notez ce qu'il a fallu changer. C'est ça, le métier.

## Méthode et limites

- **Les annonces.** Titre contenant « forward deployed » ou « FDE », en Île-de-France, vues en ligne entre le 4 octobre et le 22 décembre 2026. Les chiffres portent sur les 62 annonces d'employeurs directs dont nous avons le texte complet, publiées par une cinquantaine d'entreprises.
- **Une entreprise peut compter plusieurs fois.** Les plus grandes publient plusieurs annonces pour ce poste.
- **Un sujet absent n'est pas un sujet refusé.** Une annonce peut taire les déplacements ou l'anglais, et en parler en entretien.
`,
  },
};

export default post;

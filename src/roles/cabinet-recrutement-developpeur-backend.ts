import type { Role, RoleText } from "../roles";

const fr: RoleText = {
  title: "Cabinet de recrutement développeur backend · Azerit",
  desc: "Cabinet de recrutement de développeurs backend à Paris et à distance. Nous cherchons ceux qui ont déjà tenu un système en production. Honoraires au succès.",
  h1: ["Cabinet de recrutement de ", "développeurs backend", "."],
  lede: "Un backend se juge le jour où la charge monte et où quelque chose casse. Nous cherchons ceux qui ont déjà vécu ce jour-là.",
  body: `
## Quel backend vous faut-il ?

- **Le backend produit :** des API (les points d'accès dont se servent vos écrans et vos partenaires), un modèle de données, des règles métier qui changent souvent. Son code doit rester facile à modifier.
- **Le backend à fort volume :** des files de messages, des événements par millions, des traitements qui ne doivent rien perdre. Il doit avoir déjà vu un système saturer.
- **La plateforme :** des services que d'autres développeurs, ou des agents d'IA, utilisent toute la journée. Il doit savoir documenter, et ne rien casser chez ceux qui en dépendent.

Un excellent profil pour le premier peut s'ennuyer dans le deuxième. Nous tranchons avec vous avant de chercher.

## Est-ce bien un backend qu'il vous faut ?

Partez du symptôme :

| Ce que vous constatez | Qui recruter |
|---|---|
| Chaque changement de règle en casse une autre | Un backend produit |
| Des données se perdent, ou arrivent en double | Un backend à fort volume |
| Les mises en ligne échouent, la facture cloud grimpe | Un DevOps |
| Les API sont prêtes, les écrans ne suivent pas | Un full-stack ou un front-end |

## Ce que demandent les employeurs

:: Part des offres backend qui citent chaque techno, en Île-de-France
:: PostgreSQL | 43
:: Python | 31
:: TypeScript | 29
:: AWS | 27
:: Kubernetes | 25
:: Kafka | 16
:: Java | 15

Aucun langage ne domine. La base de données, elle, revient presque une fois sur deux. Une offre sur quatre cite aussi Kubernetes, qui fait tourner les services sur un groupe de serveurs. Si quelqu'un chez vous s'en charge déjà, retirez-le de vos critères : vous garderez de bons candidats.

- **Peu d'offres s'ouvrent aux débutants.** 96 chiffrent l'expérience : 68 demandent cinq ans ou plus, 22 trois ou quatre ans, 6 seulement deux ans ou moins.
- **L'anglais est fréquent.** 46 % des annonces sont rédigées en anglais. Vous travaillez en français ? Écrivez-le : vous parlerez à ceux que les autres écartent.
- **Le télétravail complet reste rare.** 11 offres sur les 84 dont le rythme est lisible. Parmi les 37 qui donnent un nombre de jours, 27 en proposent deux par semaine.

## Quel salaire pour un développeur backend à Paris ?

| Niveau écrit dans le titre | Salaire affiché, brut par an |
|---|---|
| Aucun | trop peu d'offres |
| Senior | 64 à 75 k€ |
| Lead | 70 à 93 k€ |

Tous niveaux confondus, la fourchette médiane va de 62 à 75 k€ brut par an ([les autres métiers](/blog/salaire-informatique-paris)). Ces chiffres portent sur 212 offres de 141 employeurs, dont 35 offres avec salaire, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france). Avec 35 offres, retenez l'ordre de grandeur, pas le millier d'euros près.

## Ce que demande une recherche

Pour un poste backend très expérimenté, en télétravail complet, nous avons écrit à 372 ingénieurs. 87 ont répondu, refus compris : près d'un sur quatre.

En tout, 1 207 profils sont entrés dans nos trois recherches backend depuis octobre 2026. 910 avaient un compte GitHub. Les 297 autres, nous les jugeons sur leur parcours : la taille du système qu'ils ont tenu, pendant combien de temps, et ce dont ils répondaient quand il tombait.

## Ce que nous lisons dans leur code

- **Ce qui se passe quand ça échoue :** la reprise, le doublon, le message perdu, la base qui ne répond plus.
- **Les contributions acceptées ailleurs :** une base de données, une file de messages, un framework. Le responsable du projet les a relues.
- **Les changements de structure :** comment une table déjà pleine a été modifiée, et si un retour en arrière était prévu.
- **Les discussions :** comment la personne défend un choix, et comment elle change d'avis.

## Trois questions pour l'entretien

- **« Un paiement arrive deux fois. Que fait votre système ? »** Une bonne réponse prévoit le doublon : un identifiant unique, un deuxième envoi reconnu et ignoré. « Ça ne peut pas arriver » est la mauvaise réponse.
- **« Une page est devenue lente du jour au lendemain. Par où commencez-vous ? »** Par une mesure, pas par une hypothèse. Puis ce qui a changé, la requête en cause, un index manquant (le sommaire qui évite à la base de tout relire).
- **« Comment modifiez-vous une table que tout le monde utilise ? »** En plusieurs étapes, pour que l'ancien code et le nouveau marchent en même temps, avec un moyen de revenir en arrière.

Si vous ne codez pas, notez une chose : la personne raconte-t-elle un cas vécu, ou un principe ?

## Les erreurs qui coûtent cher

- **Recruter pour un trafic que vous n'avez pas.** Un spécialiste des très gros volumes risque de compliquer un produit qui a cent clients.
- **Éliminer sur le langage.** Il s'apprend plus vite que la gestion d'une panne.
- **Taire l'astreinte.** 2 % seulement des offres backend en parlent. S'il faut répondre la nuit, dites-le dans l'annonce, avec la fréquence et la compensation.

## Comment ça se passe

1. **Votre système.** Ce qui casse aujourd'hui, ce qui grandit, et ce qui devra tenir dans un an.
2. **Ceux qui en ont tenu un pareil.** Nous cherchons la même taille et les mêmes contraintes, avant le même langage.
3. **La prise de contact.** Nous leur écrivons un par un, à propos d'un travail précis.
4. **L'entretien chez vous.** La personne connaît déjà vos problèmes, et c'est ce qui l'attire.

En CDI, chez vous, à Paris ou à distance. Nous sommes payés quand vous embauchez, et seulement là : [nos honoraires](/pricing).

## Pour aller plus loin

- [Demandez ce qui casse](/blog/ask-what-breaks) : la question que nous posons toujours, la dernière panne.
- [Recruter un développeur senior](/blog/recruter-un-developpeur-senior) : délais, réponses, erreurs.
- [Cabinet de recrutement DevOps et SRE](/cabinet-recrutement-devops-sre), si le sujet est l'infrastructure.
- [Cabinet de recrutement full-stack](/cabinet-recrutement-developpeur-full-stack), s'il faut aussi l'écran.
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Faut-il exiger le langage que nous utilisons ?",
      "Le plus souvent, non. Python apparaît dans 31 % des offres backend, TypeScript dans 29 %, Java dans 15 % : aucun ne s'impose, et un bon profil en change sans drame. Exigez plutôt ce qu'il doit avoir tenu, par exemple une base de données très sollicitée ou des paiements.",
    ],
    [
      "Quelle différence entre un backend et un DevOps ?",
      "Le backend écrit le logiciel qui tourne sur le serveur : règles, données, échanges. Le DevOps s'occupe de l'endroit où il tourne : déploiement, réseau, surveillance, coûts. Dans une petite équipe, le premier fait souvent un peu du second. Deux métiers à plein temps, en revanche, demandent deux personnes.",
    ],
    [
      "Comment juger un backend qui n'a rien de public ?",
      "Par ce qu'il a tenu. Demandez-lui de dessiner son dernier système, puis pointez une flèche : et si ce lien coupe ? Quelqu'un qui l'a exploité répond tout de suite, avec un souvenir. Ne pas avoir de code public n'est pas un défaut.",
    ],
    [
      "Peut-on recruter un backend débutant ?",
      "Oui, si un collègue expérimenté relit son travail tous les jours. Peu d'employeurs s'y risquent : 6 offres sur 96 demandent deux ans ou moins. Vous aurez donc sans doute moins de concurrence. S'il doit tenir seul la production, prenez quelqu'un qui l'a déjà fait.",
    ],
    [
      "Le télétravail complet aide-t-il à recruter un backend ?",
      "Il élargit la recherche au-delà de l'Île-de-France, et peu d'employeurs le proposent. Il demande en retour des décisions écrites et des accès bien réglés. Si vous hésitez, donnez au moins un nombre de jours précis : une offre tech sur deux ne dit rien du télétravail.",
    ],
    [
      "Combien d'années d'expérience faut-il demander ?",
      "Les offres demandent cinq ans en médiane. Le chiffre compte moins que ce qu'il recouvre : cinq ans sur un service peu utilisé n'apprennent pas ce qu'enseigne une seule année de vraie charge. Demandez une situation vécue, et gardez les années comme simple repère.",
    ],
  ],
};

const en: RoleText = {
  title: "Backend Developer Recruitment Agency in France · Azerit",
  desc: "Backend developer recruitment agency in France, for Paris and remote roles. We look for people who have already run a system in production. No hire, no fee.",
  h1: ["", "Backend developer", " recruitment agency."],
  lede: "A backend developer is judged on the day the load climbs and something breaks. We look for people who have already lived through that day.",
  body: `
## Which backend developer do you need?

- **The product backend:** APIs (the access points your screens and your partners use), a data model, business rules that change often. This developer's code has to stay easy to change.
- **The high-volume backend:** message queues, events by the million, processing that must not lose anything. This developer must already have seen a system reach its limits.
- **The platform:** services that other developers, or AI agents, use all day long. This developer has to know how to document, and how to break nothing for those who depend on the work.

An excellent candidate for the first may get bored in the second. We settle it with you before we search.

## Is a backend developer really what you need?

Start from the symptom:

| What you see | Who to hire |
|---|---|
| Every change to one rule breaks another | A product backend developer |
| Data gets lost, or arrives twice | A high-volume backend developer |
| Releases fail, the cloud bill climbs | A DevOps engineer |
| The APIs are ready, the screens do not keep up | A full-stack or front-end developer |

## What employers ask for

:: Share of backend postings that mention each technology, in the Paris region
:: PostgreSQL | 43
:: Python | 31
:: TypeScript | 29
:: AWS | 27
:: Kubernetes | 25
:: Kafka | 16
:: Java | 15

No language dominates. The database, on the other hand, comes up almost one time in two. One posting in four also mentions Kubernetes, which runs services across a group of servers. If someone on your side already looks after it, take it off your criteria: you will keep good candidates.

- **Few postings are open to beginners.** 96 put a number on experience: 68 ask for five years or more, 22 for three or four years, only 6 for two years or less.
- **English is common.** 46% of postings are written in English. You work in French? Say so: you will reach the people the others rule out.
- **Full remote work remains rare.** 11 postings out of the 84 whose arrangement is clear. Among the 37 that give a number of days, 27 offer two a week.

## What is the salary of a backend developer in Paris?

| Level stated in the title | Salary displayed, gross per year |
|---|---|
| None | too few postings |
| Senior | €64k to €75k |
| Lead | €70k to €93k |

All levels taken together, the median range runs from €62k to €75k gross per year ([the other roles](/blog/salaire-informatique-paris)). These figures cover 212 postings from 141 employers, including 35 postings with a salary, drawn from [our survey of late 2026](/blog/offres-emploi-tech-ile-de-france). With 35 postings, keep the order of magnitude in mind, not the nearest thousand euros.

## What a search takes

For one very experienced backend role, fully remote, we wrote to 372 engineers. 87 replied, refusals included: close to one in four.

In all, 1,207 people have entered our three backend searches since October 2026. 910 had a GitHub account. The other 297 we judge on their career: the size of the system they kept running, for how long, and what they answered for when it went down.

## What we read in their code

- **What happens when it fails:** the retry, the duplicate, the lost message, the database that no longer answers.
- **Contributions accepted elsewhere:** a database, a message queue, a framework. The person in charge of the project has reviewed them.
- **Changes of structure:** how a table that was already full was modified, and whether a way back was planned.
- **Discussions:** how the person defends a choice, and how they change their mind.

## Three questions for the interview

- **"A payment arrives twice. What does your system do?"** A good answer plans for the duplicate: a unique identifier, a second message recognised and ignored. "That cannot happen" is the wrong answer.
- **"A page has become slow overnight. Where do you start?"** With a measurement, not with a guess. Then what has changed, the query at fault, a missing index (the table of contents that saves the database from rereading everything).
- **"How do you modify a table that everyone uses?"** In several steps, so that the old code and the new code work at the same time, with a way to go back.

If you do not write code, note one thing: is the person telling you about a real case, or about a principle?

## The mistakes that cost a lot

- **Hiring for traffic you do not have.** A specialist in very high volumes may well complicate a product that has a hundred customers.
- **Ruling people out on the language.** It is learned faster than how to handle an outage.
- **Keeping quiet about on-call duty.** Only 2% of backend postings mention it. If someone has to answer at night, say so in the posting, with how often and how it is compensated.

## How it works

1. **Your system.** What breaks today, what is growing, and what will have to hold up a year from now.
2. **The people who have run one like it.** We look for the same size and the same constraints, before the same language.
3. **The first contact.** We write to them one by one, about a specific piece of work.
4. **The interview with you.** The person already knows your problems, and that is what draws them in.

On a permanent contract (CDI, in France), in your company, in Paris or remote. We are paid when you hire, and only then: [our fee](/pricing).

## Further reading

- [Ask what breaks](/blog/ask-what-breaks): the question we always ask, the last outage.
- [Hiring a senior developer](/blog/recruter-un-developpeur-senior): timelines, replies, mistakes.
- [DevOps and SRE recruitment agency](/cabinet-recrutement-devops-sre), if the subject is infrastructure.
- [Full-stack recruitment agency](/cabinet-recrutement-developpeur-full-stack), if you need the screen as well.
- [IT recruitment agency in Paris](/cabinet-recrutement-informatique-paris): all the roles we recruit for, and their salaries.
`,
  faq: [
    [
      "Should we insist on the programming language we use?",
      "Most of the time, no. Python appears in 31% of backend postings, TypeScript in 29%, Java in 15%: none stands out, and a good developer switches without any drama. Insist instead on what they must have kept running, for example a database under heavy load or payments.",
    ],
    [
      "What is the difference between a backend developer and a DevOps engineer?",
      "The backend developer writes the software that runs on the server: rules, data, exchanges. The DevOps engineer takes care of the place where it runs: deployment, network, monitoring, costs. In a small team, the first often does a little of the second. Two full-time jobs, however, call for two people.",
    ],
    [
      "How do you judge a backend developer who has nothing public?",
      "By what they have kept running. Ask them to draw their last system, then point at an arrow: what if this link goes down? Someone who has operated it answers straight away, with a memory. Having no public code is not a flaw.",
    ],
    [
      "Can you hire a junior backend developer?",
      "Yes, if an experienced colleague reviews their work every day. Few employers take the risk: 6 postings out of 96 ask for two years or less. So you will probably have less competition. If they have to look after production alone, take someone who has already done it.",
    ],
    [
      "Does full remote work help to hire a backend developer?",
      "It widens the search beyond the Paris region, and few employers offer it. In return, it calls for written decisions and well-managed access. If you are unsure, at least give a precise number of days: one tech posting in two says nothing about remote work.",
    ],
    [
      "How many years of experience should we ask for?",
      "The median among postings is five years. The number matters less than what lies behind it: five years on a service with little use do not teach what a single year of real load does. Ask for a situation they have lived through, and keep the years as a simple guide.",
    ],
  ],
};

const role: Role = { slug: "cabinet-recrutement-developpeur-backend", fr, en };

export default role;

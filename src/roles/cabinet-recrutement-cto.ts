import type { Role, RoleText } from "../roles";

const fr: RoleText = {
  title: "Cabinet de recrutement CTO pour startups à Paris · Azerit",
  desc: "Cabinet de recrutement de CTO pour startups à Paris. Nous cherchons ceux qui ont déjà construit et fait grandir un produit, et nous relisons leur code.",
  h1: ["Cabinet de recrutement de ", "CTO", " pour startups."],
  lede: "Un bon CTO parle bien, un mauvais aussi. Nous cherchons ceux qui ont déjà construit un produit, et nous vérifions ce qu'ils ont vraiment écrit.",
  body: `
## Quel CTO pour votre startup ?

Le titre recouvre trois métiers. La première chose que nous faisons avec vous, c'est de choisir lequel.

| Stade | Le CTO qu'il vous faut | Fixe brut annuel | Part du capital |
|---|---|---|---|
| Seed | Un bâtisseur : il a déjà construit un produit de bout en bout, et il code la plupart du temps | 60 à 90 k€ | 1 à 3 % |
| Série A | Un bâtisseur qui recrute : il code encore, mais son travail est de faire grandir l'équipe sans casser le produit | 90 à 150 k€ | 0,5 à 1,5 % |
| Série B | Un dirigeant : il gère des managers, un budget, une organisation | 130 à 190 k€ | 0,2 à 0,8 % |

Seed, série A et série B sont les premières levées de fonds. Les salaires et les parts viennent du baromètre du cabinet mad, mis à jour en juin 2026 à partir de 32 sources publiques. Ils valent à Paris, pour un CTO que vous recrutez : un cofondateur se paie en parts de fondateur. Ce sont des chiffres agrégés, à ajuster à votre cas.

## Avez-vous besoin d'un CTO ?

Trois autres titres règlent parfois mieux le problème :

- **Un lead dev** écrit l'essentiel du code et relit celui des autres. Si votre équipe compte trois personnes, commencez par lui, ou par un [founding engineer](/cabinet-recrutement-founding-engineer).
- **Un VP engineering** fait tourner les équipes : managers, recrutements, rythme de livraison. Il est utile à côté d'un cofondateur technique qui veut garder les choix d'architecture.
- **Un DSI** s'occupe de l'informatique dont vos salariés se servent : postes, réseau, logiciels achetés. Le CTO, lui, répond du logiciel que vous vendez.

Si l'un d'eux suffit, nous vous le dirons. Un titre de CTO donné trop tôt se reprend mal.

## Ce que demandent les annonces

Nous avons lu 38 offres de CTO et de direction technique, chez 36 employeurs d'Île-de-France, dans [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

- **L'expérience :** 13 offres la chiffrent. 12 demandent cinq ans ou plus, et la médiane est à dix ans.
- **L'anglais :** 53 % des annonces sont rédigées en anglais.
- **L'astreinte :** 11 % en parlent. Si votre CTO doit répondre la nuit, dites-le avant l'offre.

C'est peu d'annonces : prenez ces chiffres comme une indication. Et dix ans de métier ne disent pas si la personne a déjà vécu votre stade. Demandez-lui plutôt la taille de l'équipe à son arrivée, et à son départ.

## Un vivier petit, où tout le monde pêche

Pour un poste de CTO associé à Paris, nous sommes partis de plus de 47 000 comptes GitHub en Île-de-France et nous avons passé 4 759 CV au crible. 24 profils passaient la barre.

L'intitulé sur le CV ne suffit pas à les repérer. La trajectoire, si : des gens entrés tôt dans une startup, et qui l'ont fait grandir. C'est eux que nous allons chercher, avec les anciens fondateurs et les contributeurs de projets pointus dans votre domaine.

## Nous vérifions ce qui a été construit

Sur nos trois recherches de CTO de cet automne, relire le code des finalistes a changé le classement de 24 profils sur 82. Des contributions attribuées à la mauvaise personne, des modifications jamais acceptées présentées comme livrées, un test technique pris pour un produit.

Trois choses se contrôlent avant que vous ne passiez une heure avec quelqu'un :

- **Le code :** qui l'a écrit, quand, et s'il a servi à de vrais utilisateurs.
- **Le statut :** le registre des entreprises est public. Il dit si la personne dirige déjà une société.
- **La trajectoire :** à quel moment elle est arrivée, combien de temps elle est restée, ce qui a grandi entre les deux.

Si vous n'êtes pas technique, c'est la partie la plus difficile à faire seul. Nous sommes ingénieurs : [nous lisons le code](/cabinet-recrutement-code-github) et nous vous expliquons ce que nous y avons vu.

## Comment ça se passe

1. **Le cadrage.** Votre produit, votre équipe, et ce que cette personne devra décider ou construire dans les 18 prochains mois.
2. **Le tri.** Les parcours d'abord, le code ensuite.
3. **L'approche.** Nous écrivons à chacun, en partant de ce qu'il a bâti.
4. **La rencontre.** Votre projet l'intéresse déjà, et vous savez ce qu'il a vraiment fait.

Notre honoraire est de 20 % du salaire annuel, et vous ne le payez que si vous embauchez : [nos honoraires](/pricing).

## Pour aller plus loin

- [Comment recruter un CTO](/blog/recruter-un-cto-startup) : à quel moment, où chercher, les questions d'entretien, les erreurs classiques.
- [Lisez le code, pas le CV](/blog/read-the-code-not-the-cv), pour juger un profil technique.
- [VP engineering](/fiches-metier/vp-engineering) et [engineering manager](/fiches-metier/engineering-manager) : les postes qui dirigent les équipes, à côté du CTO ou sous lui.
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Combien coûte un cabinet pour recruter un CTO ?",
      "Le plus souvent, un pourcentage du salaire annuel. Chez nous, c'est 20 % du fixe brut, payés seulement si vous recrutez : 18 000 € pour un fixe de 90 000 €. La moitié à l'arrivée de la personne, l'autre à la fin de sa période d'essai si elle est encore là.",
    ],
    [
      "Un CTO doit-il encore écrire du code ?",
      "Autour de la seed, oui, la plupart du temps : il est souvent le seul à pouvoir le faire. En série A, il en écrit moins et recrute davantage. Ensuite, il doit surtout savoir lire celui des autres. Dites la part attendue dès le premier échange.",
    ],
    [
      "Un CTO à temps partagé, est-ce suffisant ?",
      "Pour une décision précise, oui : choisir une architecture, relire le travail d'une agence, préparer une levée. Pour faire avancer un produit chaque semaine, non. Une équipe a besoin de quelqu'un qui est là le jour où elle est bloquée, et qui reste responsable de ses choix.",
    ],
    [
      "Quel délai prévoir pour un CTO ?",
      "Nous n'avons pas de moyenne propre aux CTO. Pour un cadre, l'Apec compte 12 semaines en 2026. Ajoutez le préavis, trois mois sous convention Syntec. Prévoyez donc au moins six mois, et décidez qui tient la technique pendant ce temps.",
    ],
    [
      "Quel est le salaire d'un CTO de startup ?",
      "À Paris, de 60 à 90 k€ de fixe brut par an en seed, de 90 à 150 k€ en série A et de 130 à 190 k€ en série B, selon le baromètre du cabinet mad de juin 2026. S'y ajoute une part du capital : de 1 à 3 % en seed, moins ensuite. Ces chiffres valent pour un CTO que vous recrutez, pas pour un cofondateur.",
    ],
    [
      "Peut-on lui donner des BSPCE ?",
      "Cela dépend de votre société. Avec un BSPCE, il pourra acheter des actions plus tard, au prix fixé quand vous l'attribuez. Selon Bpifrance Création, il faut être une société par actions, comme une SAS, et avoir moins de quinze ans. D'autres conditions existent : voyez votre avocat avant de promettre.",
    ],
    [
      "Faut-il promouvoir notre lead dev ou recruter dehors ?",
      "Commencez par lui demander s'il en a envie : le poste contient moins de code, plus d'entretiens et de budget. S'il recrute déjà bien et explique ses choix aux autres équipes, essayez. S'il préfère le code, cherchez dehors, et dites-le-lui avant qu'il ne l'apprenne autrement.",
    ],
  ],
};

const en: RoleText = {
  title: "Startup CTO Recruitment Agency in Paris, France · Azerit",
  desc: "CTO recruitment agency for startups in Paris, France. We look for people who have already built a product and made it grow, and we read their code.",
  h1: ["", "CTO", " recruitment agency for startups."],
  lede: "A good CTO speaks well, and so does a bad one. We look for those who have already built a product, and we check what they really wrote.",
  body: `
## Which CTO for your startup?

The title covers three different jobs. The first thing we do with you is choose which one.

| Stage | The CTO you need | Gross annual fixed pay | Share of equity |
|---|---|---|---|
| Seed | A builder: they have already built a product end to end, and they code most of the time | €60k to €90k | 1% to 3% |
| Series A | A builder who hires: they still code, but their job is to grow the team without breaking the product | €90k to €150k | 0.5% to 1.5% |
| Series B | An executive: they manage managers, a budget, an organisation | €130k to €190k | 0.2% to 0.8% |

Seed, Series A and Series B are the first funding rounds. The salaries and the equity come from the barometer of the recruitment agency mad, updated in June 2026 from 32 public sources. They hold for Paris, for a CTO you recruit: a cofounder is paid in founder equity. These are aggregated figures, to be adjusted to your case.

## Do you need a CTO?

Three other titles sometimes solve the problem better:

- **A lead dev** writes most of the code and reviews everyone else's. If your team is three people, start with them, or with a [founding engineer](/cabinet-recrutement-founding-engineer).
- **A VP of engineering** keeps the teams running: managers, hiring, pace of delivery. They are useful alongside a technical cofounder who wants to keep the architecture choices.
- **A head of IT** looks after the IT your employees use: computers, network, purchased software. The CTO answers for the software you sell.

If one of them is enough, we will tell you. A CTO title given too early is hard to take back.

## What the postings ask for

We read 38 postings for CTOs and heads of technology, from 36 employers in the Paris region, in [our survey of late 2026](/blog/offres-emploi-tech-ile-de-france).

- **Experience:** 13 postings put a figure on it. 12 ask for five years or more, and the median is ten years.
- **English:** 53% of the postings are written in English.
- **On-call duty:** 11% mention it. If your CTO has to answer at night, say so before the offer.

That is a small number of postings: take these figures as an indication. And ten years in the job do not tell you whether the person has already lived through your stage. Ask them instead how big the team was when they joined, and when they left.

## A small pool, where everyone fishes

For a cofounder CTO role in Paris, we started from more than 47,000 GitHub accounts in the Paris region and we screened 4,759 CVs. 24 people cleared the bar.

The job title on the CV is not enough to spot them. What gives them away is their path: people who joined a startup early, and who made it grow. They are the ones we go and look for, along with former founders and contributors to specialised projects in your field.

## We check what was built

In our three CTO searches this autumn, reading the finalists' code changed the ranking of 24 candidates out of 82. Contributions credited to the wrong person, changes that were never accepted presented as delivered, a technical test mistaken for a product.

Three things can be checked before you spend an hour with someone:

- **The code:** who wrote it, when, and whether it served real users.
- **The status:** the French company register is public. It says whether the person already runs a company.
- **The path:** when they joined, how long they stayed, what grew in between.

If you are not technical, this is the hardest part to do alone. We are engineers: [we read the code](/cabinet-recrutement-code-github) and we explain to you what we saw in it.

## How it works

1. **The brief.** Your product, your team, and what this person will have to decide or build in the next 18 months.
2. **The screening.** Career paths first, code next.
3. **The approach.** We write to each person, starting from what they have built.
4. **The meeting.** Your project already interests them, and you know what they have really done.

Our fee is 20% of the gross annual salary. No hire, no fee: [how our fee works](/pricing).

## Further reading

- [How to hire a CTO](/blog/recruter-un-cto-startup): when, where to look, the interview questions, the classic mistakes.
- [Read the code, not the CV](/blog/read-the-code-not-the-cv), for judging a technical candidate.
- [VP engineering](/fiches-metier/vp-engineering) and [engineering manager](/fiches-metier/engineering-manager): the jobs that run the teams, next to the CTO or under them.
- [IT recruitment agency in Paris](/cabinet-recrutement-informatique-paris): all the roles we recruit for, and their salaries.
`,
  faq: [
    [
      "What does an agency charge to hire a CTO?",
      "Most often, a percentage of the annual salary. With us, it is 20% of the gross base, paid only if you hire: €18,000 for a base of €90,000. Half when the person starts, the other half at the end of their trial period if they are still there.",
    ],
    [
      "Should a CTO still write code?",
      "Around the seed round, yes, most of the time: they are often the only one who can. At Series A, they write less of it and hire more. After that, they mostly need to know how to read other people's. State the share you expect from the first conversation.",
    ],
    [
      "Is a fractional (part-time) CTO enough?",
      "For one precise decision, yes: choosing an architecture, reviewing the work of a software agency, preparing a funding round. To move a product forward every week, no. A team needs someone who is there the day it is stuck, and who stays responsible for their choices.",
    ],
    [
      "How long should you allow to hire a CTO?",
      "We have no average specific to CTOs. For an engineer or manager-level employee, Apec, France's executive employment agency, counts 12 weeks in 2026. Add the notice period, three months under the Syntec agreement, the one many tech companies apply. So allow at least six months, and decide who holds the technical side in the meantime.",
    ],
    [
      "What is the salary of a startup CTO?",
      "In Paris, €60k to €90k in gross annual fixed pay at seed, €90k to €150k at Series A and €130k to €190k at Series B, according to the June 2026 barometer of the recruitment agency mad. On top comes a share of the equity: 1% to 3% at seed, less afterwards. These figures hold for a CTO you recruit, not for a cofounder.",
    ],
    [
      "Can we give them BSPCE (French stock options)?",
      "That depends on your company. With a BSPCE, they will be able to buy shares later, at the price set when you grant it. According to Bpifrance Création, the French public investment bank's service for founders, you must be a company limited by shares, such as a French SAS, and be less than fifteen years old. Other conditions exist: see your lawyer before you promise anything.",
    ],
    [
      "Should we promote our lead dev or hire from outside?",
      "Start by asking them whether they want it: the job has less code in it, more interviews and more budget. If they already hire well and explain their choices to the other teams, try it. If they prefer code, look outside, and tell them before they find out some other way.",
    ],
  ],
};

const role: Role = { slug: "cabinet-recrutement-cto", fr, en };

export default role;

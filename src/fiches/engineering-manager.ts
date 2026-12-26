import type { Role, RoleText } from "../roles";

const fr: RoleText = {
  title: "Engineering manager : rôle, missions et salaire à Paris · Azerit",
  desc: "Ce que fait un engineering manager, ce qui le sépare du tech lead et du VP engineering, et ce que 141 offres d'Île-de-France demandent et paient.",
  h1: ["", "Engineering manager", " : le rôle, les missions, le salaire."],
  lede: "Un engineering manager dirige une équipe de développeurs : il recrute, fait progresser, et répond de ce que l'équipe livre. Il code peu, ou plus du tout.",
  body: `
## Ce que fait un engineering manager

Un engineering manager est le supérieur d'une équipe de développeurs. Son travail porte sur les personnes et sur ce qu'elles livrent, plus sur le code.

- **Les personnes.** Un point individuel avec chacun, souvent chaque semaine. Les objectifs, les entretiens annuels, les salaires.
- **Le recrutement.** Il écrit l'annonce, mène les entretiens et décide de l'embauche.
- **La livraison.** Avec le responsable du produit, il choisit ce que l'équipe fait ce trimestre, puis il tient le rythme.
- **L'entourage.** Il parle au nom de l'équipe, et il la protège des demandes qui arrivent de partout.

Les choix techniques restent au [tech lead](/fiches-metier/tech-lead). Dans beaucoup d'équipes, l'engineering manager était ce tech lead l'année d'avant.

## Engineering manager, tech lead ou VP engineering ?

| Titre | Ce dont il répond | Il code | Il encadre |
|---|---|---|---|
| [Tech lead](/fiches-metier/tech-lead) | Les choix techniques d'une équipe | Oui | Rarement |
| Engineering manager | Les personnes d'une équipe, et ce qu'elle livre | Peu | Une équipe |
| [VP engineering](/fiches-metier/vp-engineering) | Toutes les équipes, leurs managers, le budget | Non | Des managers |
| CTO | La technique de l'entreprise, devant la direction et les investisseurs | Selon la taille | Toute la technique |

Tech lead et engineering manager se partagent une équipe : l'un tranche sur le code, l'autre sur les personnes. Quand l'équipe est petite, une seule personne porte les deux, et c'est le code qui en souffre le premier.

## Ce que demandent les annonces

Nous avons relevé 141 offres d'engineering manager chez 87 employeurs directs d'Île-de-France, sans les sociétés de services ni les cabinets de recrutement, dans [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france). 120 ont un texte assez long pour être lu.

:: Part des offres d'engineering manager qui parlent de chaque sujet, en Île-de-France
:: Architecture | 72
:: Faire progresser l'équipe | 61
:: Feuille de route | 58
:: Travail avec le produit | 48
:: Écrire encore du code | 36

- **L'employeur.** 110 offres sur 140 viennent d'une entreprise de 250 salariés ou plus. 5 seulement viennent d'une entreprise de moins de 50 salariés.
- **L'équipe.** 15 offres donnent sa taille : 5 personnes en médiane, et de 4 à 7 dans 10 d'entre elles.
- **L'expérience.** 39 offres la chiffrent, avec une médiane de 5 ans. Elles se partagent : 16 demandent quatre ans ou moins, 12 huit ans ou plus.
- **Les technos.** Une annonce sur deux n'en cite aucune. Pour un tech lead, c'est une sur cinq.
- **L'anglais.** 49 % des annonces sont rédigées en anglais.
- **Le télétravail.** Sur les 22 offres qui donnent un nombre de jours, 13 en donnent deux par semaine.

Sept annonces sur dix parlent encore d'architecture, et une sur trois attend du code. Les employeurs ne cherchent pas un gestionnaire : ils cherchent un ancien développeur qui sait encore lire ce que son équipe écrit.

## Combien gagne un engineering manager ?

Dans notre relevé, 20 offres d'engineering manager affichent un salaire, chez 18 employeurs. Elles vont de 75 à 90 k€ brut par an, en fixe : c'est la médiane des bas de fourchette, puis celle des hauts. La moitié des offres commencent entre 70 et 80 k€.

Vingt offres, c'est peu : avec d'autres, ces chiffres bougeraient de quelques milliers d'euros.

Pour comparer, une offre de [tech lead](/fiches-metier/tech-lead) affiche 65 à 77 k€ et une offre de [staff engineer](/fiches-metier/staff-engineer) 80 à 115 k€ : [tous les salaires par métier et par niveau](/blog/salaire-informatique-paris).

## Comment devient-on engineering manager ?

Presque toujours en ayant été développeur, puis tech lead ou senior dans la même équipe. Ce n'est pas une promotion : c'est un autre métier. On passe ses journées à écouter, à recruter et à arbitrer, et l'on ne livre plus rien soi-même.

Avant d'accepter, posez-vous trois questions :

- **Aimez-vous les points individuels ?** Ils occuperont une bonne part de la semaine.
- **Saurez-vous dire à quelqu'un que son travail ne va pas ?** C'est la conversation que tout le monde repousse.
- **Accepterez-vous de ne plus coder ?** Garder un sujet technique pour soi, c'est le retirer à l'équipe.

Camille Fournier décrit ce passage, étape par étape, dans « The Manager's Path » (2017). Ensuite vient la direction de plusieurs équipes, puis le poste de [VP engineering](/fiches-metier/vp-engineering).

## Vous recrutez un engineering manager ?

Le besoin apparaît quand votre CTO ne peut plus suivre chacun. Les annonces qui donnent la taille de l'équipe parlent de quatre à sept personnes : au-delà, il en faut un deuxième.

Trois questions disent l'essentiel :

- **« Qui avez-vous recruté, et qui est parti ? »** Vous cherchez des noms, des raisons, et un regret.
- **« Racontez-moi quelqu'un qui n'allait pas bien. »** La bonne réponse parle de ce qu'il a dit à la personne, et à quel moment.
- **« Qu'avez-vous cessé de faire vous-même ? »** Un manager qui garde le code difficile n'a pas encore changé de métier.

Pour le reste, son passé de développeur se lit dans son code : [c'est par là que nous commençons](/cabinet-recrutement-code-github).
`,
  faq: [
    [
      "Un engineering manager code-t-il encore ?",
      "Peu. Dans 120 offres d'Île-de-France, une sur trois attend encore du code, et une sur deux ne cite aucune technologie. Il doit savoir lire ce que son équipe écrit et juger une architecture, mais son travail est ailleurs : les personnes et la livraison.",
    ],
    [
      "Quelle différence entre engineering manager et tech lead ?",
      "Le tech lead répond des choix techniques d'une équipe et code encore. L'engineering manager répond des personnes : embauches, progression, salaires, rythme de livraison. Dans une petite équipe, la même personne fait les deux.",
    ],
    [
      "Combien de personnes encadre un engineering manager ?",
      "Cinq en médiane, d'après les 15 offres qui donnent la taille de l'équipe. Dix d'entre elles parlent de quatre à sept personnes.",
    ],
    [
      "Quel est le salaire d'un engineering manager à Paris ?",
      "De 75 à 90 k€ brut par an en fixe, d'après 20 offres de 18 employeurs d'Île-de-France relevées fin 2026. C'est peu d'offres : prenez ces chiffres comme un ordre de grandeur.",
    ],
    [
      "Faut-il avoir été développeur pour devenir engineering manager ?",
      "Oui, en pratique. Sept annonces sur dix parlent d'architecture : on attend de lui qu'il comprenne les choix de son équipe et qu'il sache dire quand un délai est irréaliste. Un manager venu d'ailleurs dépend entièrement de son tech lead.",
    ],
    [
      "À partir de quelle taille faut-il un engineering manager ?",
      "Rarement avant 50 salariés : 5 offres sur 140 seulement viennent d'entreprises plus petites. En dessous, le CTO ou le tech lead encadre lui-même. Le poste se crée quand une personne ne peut plus suivre chacun, vers six ou sept développeurs.",
    ],
  ],
};

const en: RoleText = {
  title: "Engineering Manager in France: Role, Skills and Salary · Azerit",
  desc: "What an engineering manager does, how the job differs from tech lead and VP engineering, and what 141 job postings in the Paris region ask for and pay.",
  h1: ["", "Engineering manager", ": the role, the work, the salary."],
  lede: "An engineering manager runs a team of developers: they hire, help people grow, and answer for what the team ships. They write little code, or none.",
  body: `
## What an engineering manager does

An engineering manager is the boss of a team of developers. Their work is about people and what they ship, no longer about code.

- **People.** A one-to-one with each, often every week. Objectives, yearly reviews, pay.
- **Hiring.** They write the posting, run the interviews and decide on the hire.
- **Delivery.** With the product manager, they choose what the team does this quarter, then they keep the pace.
- **The surroundings.** They speak for the team, and shield it from the requests coming from everywhere.

Technical choices stay with the [tech lead](/fiches-metier/tech-lead). In many teams, the engineering manager was that tech lead the year before.

## Engineering manager, tech lead or VP engineering?

| Title | What they answer for | Writes code | Manages |
|---|---|---|---|
| [Tech lead](/fiches-metier/tech-lead) | A team's technical choices | Yes | Rarely |
| Engineering manager | A team's people, and what it ships | Little | One team |
| [VP engineering](/fiches-metier/vp-engineering) | All the teams, their managers, the budget | No | Managers |
| CTO | The company's technology, in front of the board and the investors | Depends on size | All of engineering |

Tech lead and engineering manager share a team: one makes the calls on code, the other on people. When the team is small, one person carries both, and code is the first to suffer.

## What the postings ask for

We counted 141 engineering manager postings from 87 direct employers in the Paris region, IT services firms and recruitment agencies left aside, in [our survey of late 2026](/blog/offres-emploi-tech-ile-de-france). 120 have a text long enough to be read.

:: Share of engineering manager postings that mention each topic, in the Paris region
:: Architecture | 72
:: Making the team better | 61
:: Roadmap | 58
:: Work with product | 48
:: Still writing code | 36

- **The employer.** 110 postings out of 140 come from a company of 250 employees or more. Only 5 come from a company of fewer than 50.
- **The team.** 15 postings give its size: a median of 5 people, and 4 to 7 in 10 of them.
- **Experience.** 39 postings give a number, with a median of 5 years. They are split: 16 ask for four years or less, 12 for eight or more.
- **Technologies.** One posting in two names none. For a tech lead, it is one in five.
- **English.** 49% of the postings are written in English.
- **Remote work.** Of the 22 postings that give a number of days, 13 give two a week.

Seven postings in ten still mention architecture, and one in three expects code. Employers are not looking for an administrator: they are looking for a former developer who can still read what the team writes.

## How much does an engineering manager earn?

In our survey, 20 engineering manager postings show a salary, from 18 employers. They run from €75k to €90k gross a year, in fixed pay: the median of the low ends, then the median of the high ends. Half of the postings start between €70k and €80k.

Twenty postings is few: with others, these figures would move by a few thousand euros.

For comparison, a [tech lead](/fiches-metier/tech-lead) posting shows €65k to €77k and a [staff engineer](/fiches-metier/staff-engineer) posting €80k to €115k: [all salaries by role and level](/blog/salaire-informatique-paris).

## How do you become an engineering manager?

Almost always by having been a developer, then a tech lead or a senior in the same team. It is not a promotion: it is another job. You spend your days listening, hiring and arbitrating, and you no longer ship anything yourself.

Before accepting, ask yourself three questions:

- **Do you like one-to-ones?** They will take up a good part of the week.
- **Can you tell someone their work is not good enough?** It is the conversation everybody puts off.
- **Will you accept not coding any more?** Keeping a technical subject for yourself takes it away from the team.

Camille Fournier describes this move, step by step, in "The Manager's Path" (2017). Next comes running several teams, then the job of [VP engineering](/fiches-metier/vp-engineering).

## Hiring an engineering manager?

The need appears when your CTO can no longer follow each person. The postings that give the size of the team speak of four to seven people: beyond that, you need a second one.

Three questions tell you most of it:

- **"Who did you hire, and who left?"** You are looking for names, reasons, and one regret.
- **"Tell me about someone who was not doing well."** The right answer is about what they said to the person, and when.
- **"What did you stop doing yourself?"** A manager who keeps the hard code has not changed jobs yet.

For the rest, their past as a developer can be read in their code: [that is where we start](/cabinet-recrutement-code-github).
`,
  faq: [
    [
      "Does an engineering manager still write code?",
      "Little. Out of 120 postings in the Paris region, one in three still expects code, and one in two names no technology. They must be able to read what the team writes and judge an architecture, but their work is elsewhere: people and delivery.",
    ],
    [
      "What is the difference between an engineering manager and a tech lead?",
      "The tech lead answers for a team's technical choices and still codes. The engineering manager answers for the people: hires, growth, pay, the pace of delivery. In a small team, the same person does both.",
    ],
    [
      "How many people does an engineering manager manage?",
      "Five at the median, from the 15 postings that give the size of the team. Ten of them speak of four to seven people.",
    ],
    [
      "What is an engineering manager's salary in Paris?",
      "From €75k to €90k gross a year in fixed pay, from 20 postings by 18 employers in the Paris region, counted in late 2026. That is few postings: read these figures as an order of magnitude.",
    ],
    [
      "Do you need to have been a developer to become an engineering manager?",
      "Yes, in practice. Seven postings in ten mention architecture: the manager is expected to understand the team's choices and to say when a deadline is unrealistic. A manager from elsewhere depends entirely on the tech lead.",
    ],
    [
      "From what size does a company need an engineering manager?",
      "Rarely before 50 employees: only 5 postings out of 140 come from smaller companies. Below that, the CTO or the tech lead manages people directly. The job is created when one person can no longer follow each developer, at around six or seven.",
    ],
  ],
};

const role: Role = { slug: "engineering-manager", fr, en };

export default role;

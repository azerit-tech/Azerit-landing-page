import type { Role, RoleText } from "../roles";

const fr: RoleText = {
  title: "Tech lead : rôle, missions et salaire à Paris · Azerit",
  desc: "Ce que fait un tech lead, ce qui le sépare du lead dev, du staff engineer et de l'engineering manager, et ce que 240 offres d'Île-de-France demandent et paient.",
  h1: ["", "Tech lead", " : le rôle, les missions, le salaire."],
  lede: "Un tech lead répond des choix techniques d'une équipe, et il continue d'écrire du code. Voici ce que le poste recouvre, et ce que 240 offres d'Île-de-France en disent.",
  body: `
## Ce que fait un tech lead

Un tech lead est le développeur qui répond des choix techniques d'une équipe. Il écrit encore du code, mais son travail est d'abord que celui des autres aille dans le même sens.

Sa semaine tient en quatre choses :

- **Décider.** Quelle architecture, quelle bibliothèque, quel code à reprendre ce trimestre. Il tranche, et il écrit pourquoi.
- **Relire.** Le code de l'équipe passe sous ses yeux avant d'arriver en production.
- **Découper.** Il transforme une demande du produit en tâches qu'un développeur finit en quelques jours.
- **Faire progresser.** Il explique ses choix, travaille à deux avec les plus jeunes, et laisse faire ce qu'il ferait plus vite lui-même.

Il n'est en général pas le supérieur de l'équipe. Les entretiens annuels, les salaires et les embauches reviennent à un engineering manager ou au CTO. Dans une petite équipe, la même personne fait souvent les deux.

## Tech lead, lead dev, staff engineer ou engineering manager ?

| Titre | Ce dont il répond | Il code | Il encadre |
|---|---|---|---|
| Tech lead | Les choix techniques d'une équipe | Oui | Rarement |
| Lead dev | La même chose : en France, les deux titres se confondent | Oui | Rarement |
| [Staff engineer](/fiches-metier/staff-engineer) | Les sujets techniques qui dépassent une équipe | Oui | Non |
| [Engineering manager](/fiches-metier/engineering-manager) | Les personnes d'une équipe, et ce qu'elle livre | Peu | Oui |

Dans notre relevé, 157 offres disent « tech lead » ou « lead tech », 48 « lead dev » ou « lead developer », et 35 un lead suivi d'une spécialité, comme « lead backend ». Les deux premiers demandent la même expérience, cinq ans en médiane, et parlent des mêmes sujets : lisez l'annonce, pas le titre.

## Ce que demandent les annonces

Nous avons relevé 240 offres de tech lead chez 139 employeurs directs d'Île-de-France, sans les sociétés de services ni les cabinets de recrutement, dans [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france). 212 ont un texte assez long pour être lu.

:: Part des offres de tech lead qui parlent de chaque sujet, en Île-de-France
:: Architecture | 79
:: Faire progresser l'équipe | 52
:: Intégration et déploiement continus | 45
:: Relecture de code | 25
:: Feuille de route | 25
:: Encadrement au sens strict | 17

L'encadrement au sens strict, ce sont les entretiens annuels, les points individuels, la gestion d'une équipe. Une annonce sur six en parle : le tech lead des annonces est d'abord un technicien.

- **L'équipe.** 15 offres donnent sa taille : trois ou quatre développeurs dans 13 d'entre elles.
- **L'expérience.** 98 offres la chiffrent, avec une médiane de 5 ans. 61 demandent de cinq à sept ans, 17 en demandent huit ou plus.
- **Les technos.** Python (27 %), TypeScript (26 %), Java et Docker (24 %), AWS (22 %), Kubernetes (21 %).
- **L'anglais.** 17 % des annonces sont rédigées en anglais.
- **Le télétravail.** Sur les 33 offres qui donnent un nombre de jours, 22 en donnent deux par semaine et 9 en donnent trois.
- **L'employeur.** Plus d'une offre sur deux vient d'une entreprise de plus de 1 000 salariés.

Les sociétés de services en publient encore plus : 329 offres de tech lead chez 152 d'entre elles, pour des missions chez leurs clients.

## Combien gagne un tech lead ?

Dans notre relevé, 42 offres de tech lead affichent un salaire, chez 30 employeurs. Elles vont de 65 à 77 k€ brut par an, en fixe : c'est la médiane des bas de fourchette, puis celle des hauts. La moitié des offres commencent entre 57 et 70 k€.

Les [grilles 2027 de Michael Page](https://www.michaelpage.fr/grilles-de-salaires/technology) donnent, pour un tech lead responsable d'une équipe de développement en région parisienne, 55 k€ en bas, 79,5 k€ en moyenne et 120 k€ en haut.

Pour comparer, une offre tech de niveau senior affiche 63 à 80 k€ : [tous les salaires par métier et par niveau](/blog/salaire-informatique-paris). Le titre de tech lead ne paie donc pas beaucoup plus que celui de senior. Les offres de staff engineer, elles, affichent 80 à 115 k€.

## Comment devient-on tech lead ?

Aucun diplôme n'y mène. On le devient dans une équipe, après avoir été le développeur à qui les autres demandent déjà leur avis. Les annonces le disent à leur façon : quand elles donnent un chiffre, quatre sur cinq demandent cinq ans de métier ou plus.

Trois habitudes préparent au poste :

- **Relire le code des autres**, et expliquer ses remarques plutôt que corriger soi-même.
- **Écrire ses décisions** : le problème, les options, celle qui est retenue et ce qu'elle coûte.
- **Finir les sujets ingrats** : une migration, une mise en production difficile, un incident jusqu'à sa cause.

Ensuite, deux voies s'ouvrent. La voie technique mène à [staff engineer](/fiches-metier/staff-engineer). Celle des personnes mène à [engineering manager](/fiches-metier/engineering-manager). Dans une startup, le tech lead d'une équipe de trois devient parfois le CTO d'une équipe de quinze.

## Vous recrutez un tech lead ?

Trois choses se vérifient avant l'entretien :

- **Une architecture qu'il a choisie**, et avec laquelle il a vécu assez longtemps pour en voir les défauts.
- **Ses relectures.** Sur un projet public de GitHub, elles se lisent : on y voit comment il parle à un collègue qui s'est trompé.
- **Son code récent.** Un tech lead qui n'a rien écrit depuis deux ans cherche en réalité un poste de manager.

C'est notre travail : [nous recrutons des développeurs et des lead dev](/cabinet-recrutement-developpeur) en lisant leur code avant de vous les présenter.
`,
  faq: [
    [
      "Quelle différence entre un tech lead et un lead dev ?",
      "En France, presque aucune. Dans 240 offres d'Île-de-France, 157 disent tech lead et 48 lead dev, pour le même travail : répondre des choix techniques d'une équipe et relire son code. Les deux annonces demandent la même expérience, cinq ans en médiane, et parlent des mêmes sujets.",
    ],
    [
      "Un tech lead est-il un manager ?",
      "En général non. Il dirige le travail technique, pas les personnes : une annonce sur six seulement parle d'entretiens annuels ou de gestion d'équipe. Les salaires, les embauches et les carrières reviennent à un engineering manager ou au CTO.",
    ],
    [
      "Un tech lead code-t-il encore ?",
      "Oui. Quand une annonce donne la taille de l'équipe, elle compte trois ou quatre développeurs. Ce n'est pas assez pour occuper quelqu'un à plein temps sans écrire de code. La part varie, mais un tech lead qui ne code plus perd vite le droit de relire les autres.",
    ],
    [
      "Combien d'années d'expérience faut-il pour devenir tech lead ?",
      "Cinq ans, d'après la médiane des 98 offres qui donnent un chiffre. 61 demandent de cinq à sept ans, 17 huit ans ou plus, et 3 seulement deux ans ou moins.",
    ],
    [
      "Quel est le salaire d'un tech lead à Paris ?",
      "De 65 à 77 k€ brut par an en fixe, d'après 42 offres de 30 employeurs d'Île-de-France relevées fin 2026. Michael Page donne 79,5 k€ en moyenne dans ses grilles 2027, avec un bas à 55 k€ et un haut à 120 k€.",
    ],
    [
      "Après tech lead, quel poste ?",
      "Deux voies. Staff engineer, si vous voulez rester technique et traiter des sujets qui dépassent une équipe. Engineering manager, si vous préférez recruter et faire progresser des personnes. La seconde change de métier : on y code peu.",
    ],
  ],
};

const en: RoleText = {
  title: "Tech Lead in France: Role, Skills and Salary · Azerit",
  desc: "What a tech lead does, how the role differs from lead dev, staff engineer and engineering manager, and what 240 job postings in the Paris region ask for and pay.",
  h1: ["", "Tech lead", ": the role, the work, the salary."],
  lede: "A tech lead answers for a team's technical choices, and still writes code. Here is what the job covers, and what 240 postings in the Paris region say about it.",
  body: `
## What a tech lead does

A tech lead is the developer who answers for a team's technical choices. They still write code, but their job is first to make everyone else's code go the same way.

Their week comes down to four things:

- **Deciding.** Which architecture, which library, which code to rewrite this quarter. They make the call, and write down why.
- **Reviewing.** The team's code passes in front of them before it reaches production.
- **Cutting up the work.** They turn a product request into tasks a developer finishes in a few days.
- **Making others better.** They explain their choices, pair with the younger ones, and let others do what they would do faster themselves.

They are usually not the team's boss. Yearly reviews, pay and hiring belong to an engineering manager or to the CTO. In a small team, the same person often does both.

## Tech lead, lead dev, staff engineer or engineering manager?

| Title | What they answer for | Writes code | Manages |
|---|---|---|---|
| Tech lead | A team's technical choices | Yes | Rarely |
| Lead dev | The same thing: in France the two titles overlap | Yes | Rarely |
| [Staff engineer](/fiches-metier/staff-engineer) | Technical subjects that go beyond one team | Yes | No |
| [Engineering manager](/fiches-metier/engineering-manager) | A team's people, and what it ships | Little | Yes |

In our survey, 157 postings say "tech lead" or "lead tech", 48 say "lead dev" or "lead developer", and 35 say lead followed by a specialty, such as "lead backend". The first two ask for the same experience, a median of five years, and mention the same topics: read the posting, not the title.

## What the postings ask for

We counted 240 tech lead postings from 139 direct employers in the Paris region, IT services firms and recruitment agencies left aside, in [our survey of late 2026](/blog/offres-emploi-tech-ile-de-france). 212 have a text long enough to be read.

:: Share of tech lead postings that mention each topic, in the Paris region
:: Architecture | 79
:: Making the team better | 52
:: Continuous integration and delivery | 45
:: Code review | 25
:: Roadmap | 25
:: Management in the strict sense | 17

Management in the strict sense means yearly reviews, one-to-ones, running a team. One posting in six mentions it: the tech lead of the postings is first a technician.

- **The team.** 15 postings give its size: three or four developers in 13 of them.
- **Experience.** 98 postings give a number, with a median of 5 years. 61 ask for five to seven years, 17 for eight or more.
- **Technologies.** Python (27%), TypeScript (26%), Java and Docker (24%), AWS (22%), Kubernetes (21%).
- **English.** 17% of the postings are written in English.
- **Remote work.** Of the 33 postings that give a number of days, 22 give two a week and 9 give three.
- **The employer.** More than one posting in two comes from a company of over 1,000 employees.

IT services firms (ESN, in France: they send consultants to work at their clients) publish even more: 329 tech lead postings from 152 of them.

## How much does a tech lead earn?

In our survey, 42 tech lead postings show a salary, from 30 employers. They run from €65k to €77k gross a year, in fixed pay: the median of the low ends, then the median of the high ends. Half of the postings start between €57k and €70k.

The [Michael Page 2027 salary grids](https://www.michaelpage.fr/grilles-de-salaires/technology) give, for a tech lead in charge of a development team in the Paris region, €55k at the low end, €79.5k on average and €120k at the high end.

For comparison, a senior tech posting shows €63k to €80k: [all salaries by role and level](/blog/salaire-informatique-paris). So the tech lead title does not pay much more than the senior one. Staff engineer postings, for their part, show €80k to €115k.

## How do you become a tech lead?

No degree leads to it. You become one inside a team, after being the developer the others already ask for advice. The postings say so in their own way: when they give a number, four in five ask for five years in the trade or more.

Three habits prepare for the job:

- **Reviewing other people's code**, and explaining your remarks instead of fixing it yourself.
- **Writing your decisions down**: the problem, the options, the one you keep and what it costs.
- **Finishing the thankless subjects**: a migration, a difficult release, an incident down to its cause.

Then two tracks open. The technical one leads to [staff engineer](/fiches-metier/staff-engineer). The people one leads to [engineering manager](/fiches-metier/engineering-manager). In a startup, the tech lead of a team of three sometimes becomes the CTO of a team of fifteen.

## Hiring a tech lead?

Three things can be checked before the interview:

- **An architecture they chose**, and lived with long enough to see its flaws.
- **Their reviews.** On a public GitHub project they can be read: you see how they talk to a colleague who got it wrong.
- **Their recent code.** A tech lead who has written nothing for two years is really looking for a manager's job.

That is our work: [we recruit developers and lead devs](/cabinet-recrutement-developpeur) by reading their code before introducing them to you.
`,
  faq: [
    [
      "What is the difference between a tech lead and a lead dev?",
      "In France, almost none. Out of 240 postings in the Paris region, 157 say tech lead and 48 say lead dev, for the same work: answering for a team's technical choices and reviewing its code. Both kinds of posting ask for the same experience, a median of five years, and mention the same topics.",
    ],
    [
      "Is a tech lead a manager?",
      "Usually not. They lead the technical work, not the people: only one posting in six mentions yearly reviews or running a team. Pay, hiring and careers belong to an engineering manager or to the CTO.",
    ],
    [
      "Does a tech lead still write code?",
      "Yes. When a posting gives the size of the team, it has three or four developers. That is not enough to keep someone busy full time without writing code. The share varies, but a tech lead who no longer codes soon loses the right to review others.",
    ],
    [
      "How many years of experience does it take to become a tech lead?",
      "Five years, by the median of the 98 postings that give a number. 61 ask for five to seven years, 17 for eight or more, and only 3 for two years or less.",
    ],
    [
      "What is a tech lead's salary in Paris?",
      "From €65k to €77k gross a year in fixed pay, from 42 postings by 30 employers in the Paris region, counted in late 2026. Michael Page gives €79.5k on average in its 2027 grids, with a low end at €55k and a high end at €120k.",
    ],
    [
      "What comes after tech lead?",
      "Two tracks. Staff engineer, if you want to stay technical and work on subjects that go beyond one team. Engineering manager, if you would rather hire people and help them grow. The second is a change of job: you write little code there.",
    ],
  ],
};

const role: Role = { slug: "tech-lead", fr, en };

export default role;

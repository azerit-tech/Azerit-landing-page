import type { Role, RoleText } from "../roles";

const fr: RoleText = {
  title: "Staff engineer : rôle, niveau et salaire à Paris · Azerit",
  desc: "Ce qu'est un staff engineer, ce qui le sépare du senior, du tech lead et du principal, et ce que 110 offres d'Île-de-France demandent et paient.",
  h1: ["", "Staff engineer", " : le rôle, le niveau, le salaire."],
  lede: "Un staff engineer est un ingénieur au-dessus du niveau senior, qui ne dirige personne. Il règle les problèmes techniques qui dépassent une seule équipe.",
  body: `
## Ce que fait un staff engineer

Dans une entreprise tech, un ingénieur passe de junior à confirmé, puis à senior. Ensuite, le chemin se sépare. D'un côté le management. De l'autre une voie technique, dont staff engineer est la première marche et principal engineer la suivante.

Un senior répond de son travail et de celui de son équipe. Un staff engineer répond de sujets que plusieurs équipes partagent, et que personne ne possède :

- **Les chantiers qui traversent l'entreprise.** Changer de base de données, découper un vieux logiciel, diviser par deux le temps de réponse.
- **Les décisions écrites.** Il rédige la proposition que les autres équipes lisent et critiquent avant qu'une ligne ne soit codée.
- **Le code difficile.** Il écrit le premier morceau, celui qui prouve que la voie choisie tient.
- **Les seniors.** Il les fait progresser, comme un tech lead le fait avec les plus jeunes.

Will Larson, dans son livre « Staff Engineer » (2021), en décrit quatre formes : celui qui guide une équipe, l'architecte d'un domaine, celui qu'on envoie sur le problème le plus dur, et le bras droit d'un dirigeant.

## Staff engineer, senior, tech lead ou principal ?

| Titre | Ce dont il répond | C'est |
|---|---|---|
| Senior | Son travail, et celui de son équipe proche | Un niveau |
| [Tech lead](/fiches-metier/tech-lead) | Les choix techniques d'une équipe | Un rôle, tenu par un senior ou par un staff |
| Staff engineer | Des sujets communs à plusieurs équipes | Un niveau, au-dessus de senior |
| Principal engineer | La technique de toute l'entreprise, ou d'un domaine entier | Le niveau suivant |
| [Engineering manager](/fiches-metier/engineering-manager) | Les personnes d'une équipe | L'autre voie, celle du management |

La confusion vient de là : tech lead est une fonction dans une équipe, staff est un grade. Un staff engineer peut être le tech lead d'une équipe, ou n'appartenir à aucune.

## Ce que demandent les annonces

Nous avons relevé 110 offres de staff et de principal engineer chez 60 employeurs directs d'Île-de-France, dans [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france). 102 disent « staff », 8 « principal ». 105 ont un texte assez long pour être lu.

:: Part des offres de staff engineer qui parlent de chaque sujet, en Île-de-France
:: Architecture | 69
:: Faire progresser les autres | 57
:: Écrire encore du code | 49
:: Vision technique, travail entre équipes | 47
:: Feuille de route | 30
:: Encadrement au sens strict | 3

- **L'employeur.** Presque jamais une société de services : 3 offres sur 124, tous employeurs confondus. Pour un tech lead, c'est près d'une sur deux. Et deux offres seulement viennent d'une entreprise de moins de 50 salariés.
- **L'anglais.** 85 % des annonces sont rédigées en anglais. Le titre n'a pas de traduction en usage.
- **L'expérience.** 49 offres la chiffrent, avec une médiane de 8 ans. Deux seulement demandent moins de cinq ans.
- **Les technos.** Python (41 %), AWS (30 %), TypeScript (29 %), Kubernetes (21 %), React (20 %).
- **La spécialité.** 42 offres n'en donnent pas dans leur titre. 30 sont en data ou en IA, 14 en backend, 12 en infrastructure.
- **Le télétravail.** Sur les 65 offres où il se lit, 11 sont en télétravail complet. Pour un tech lead, c'est 1 sur 61.

## Combien gagne un staff engineer ?

Dans notre relevé, 17 offres de staff engineer affichent un salaire, chez 14 employeurs. Elles vont de 80 à 115 k€ brut par an, en fixe : c'est la médiane des bas de fourchette, puis celle des hauts. Nous avons gardé deux offres au plus par employeur, et écarté les titres « senior ou staff ».

L'écart entre offres est grand. Le bas de fourchette va de 65 à 130 k€ selon l'employeur, le haut de 72 à 142 k€. Avec 17 offres, prenez la médiane comme un ordre de grandeur.

Le fixe ne dit pas tout : une annonce sur quatre parle d'une part du capital, en actions ou en BSPCE (un droit d'acheter des actions plus tard, à un prix fixé d'avance).

Pour comparer, une offre de [tech lead](/fiches-metier/tech-lead) affiche 65 à 77 k€, et une offre tech de niveau senior 63 à 80 k€ : [tous les salaires par métier et par niveau](/blog/salaire-informatique-paris).

## Comment devient-on staff engineer ?

On ne postule pas à ce niveau en sortant d'école : les annonces demandent huit ans de métier en médiane. Et le titre vient souvent après le travail. Trois choses le préparent :

- **Prendre un sujet que personne ne veut**, parce qu'il touche trois équipes, et le finir.
- **Écrire.** À ce niveau, on convainc par un document plus souvent que par du code.
- **Faire réussir les autres.** Le staff engineer se mesure à ce que les équipes livrent grâce à lui, pas à ce qu'il livre seul.

Ensuite vient principal engineer. Certains prennent la tête d'une équipe pour un temps, puis reviennent : passer d'une voie à l'autre est courant.

## Vous recrutez un staff engineer ?

Demandez-vous d'abord si le titre est à votre taille. Dans notre relevé, presque aucune entreprise de moins de 50 salariés n'en cherche. Avec une seule équipe, vous cherchez plutôt un [lead dev](/cabinet-recrutement-developpeur) ou un [founding engineer](/cabinet-recrutement-founding-engineer).

Si le poste est le bon, trois choses se vérifient :

- **Un chantier mené à travers plusieurs équipes**, avec ce qui a résisté et ce qu'il referait.
- **Ses écrits.** Une proposition technique publique, un article, une longue discussion sur un projet ouvert.
- **Son code.** À ce niveau il est souvent public, et il se lit : c'est par là que [nous commençons](/cabinet-recrutement-code-github).
`,
  faq: [
    [
      "Staff engineer, c'est quoi ?",
      "Un niveau de carrière, au-dessus d'ingénieur senior, pour ceux qui veulent rester techniques. Un staff engineer ne dirige pas d'équipe : il traite les sujets techniques communs à plusieurs équipes, il écrit les décisions et il fait progresser les seniors.",
    ],
    [
      "Un staff engineer dirige-t-il une équipe ?",
      "Non. Dans 105 offres d'Île-de-France, 3 % seulement parlent d'entretiens annuels ou de gestion d'équipe. Il a de l'influence sans autorité : il convainc par ses propositions et par son code.",
    ],
    [
      "Quelle différence entre staff engineer et tech lead ?",
      "Tech lead est un rôle dans une équipe : répondre de ses choix techniques. Staff engineer est un niveau : celui d'un ingénieur dont les sujets dépassent une équipe. Un staff engineer peut tenir le rôle de tech lead, mais beaucoup de tech leads sont des seniors.",
    ],
    [
      "Quelle différence entre staff engineer et principal engineer ?",
      "Principal est le niveau suivant. Le staff engineer travaille à l'échelle de quelques équipes, le principal à celle de l'entreprise ou d'un domaine entier. Les annonces en cherchent peu : 8 sur 110 dans notre relevé.",
    ],
    [
      "Combien d'années d'expérience faut-il ?",
      "Huit ans, d'après la médiane des 49 offres qui donnent un chiffre. 25 demandent huit ans ou plus, 22 de cinq à sept ans, et 2 seulement moins de cinq ans.",
    ],
    [
      "Quel est le salaire d'un staff engineer à Paris ?",
      "De 80 à 115 k€ brut par an en fixe, d'après 17 offres de 14 employeurs d'Île-de-France relevées fin 2026. L'écart est grand d'un employeur à l'autre, et une annonce sur quatre ajoute une part du capital.",
    ],
  ],
};

const en: RoleText = {
  title: "Staff Engineer in France: Role, Level and Salary · Azerit",
  desc: "What a staff engineer is, how the level differs from senior, tech lead and principal, and what 110 job postings in the Paris region ask for and pay.",
  h1: ["", "Staff engineer", ": the role, the level, the salary."],
  lede: "A staff engineer is an engineer above the senior level who manages nobody. They solve the technical problems that go beyond a single team.",
  body: `
## What a staff engineer does

In a tech company, an engineer goes from junior to mid-level, then to senior. After that the path splits. On one side, management. On the other, a technical track, where staff engineer is the first step and principal engineer the next.

A senior answers for their own work and their team's. A staff engineer answers for subjects that several teams share, and that nobody owns:

- **The projects that cross the company.** Changing database, splitting up an old piece of software, halving the response time.
- **The written decisions.** They write the proposal that the other teams read and criticise before a line is coded.
- **The hard code.** They write the first piece, the one that proves the chosen way holds.
- **The seniors.** They make them better, as a tech lead does with the younger ones.

Will Larson, in his book "Staff Engineer" (2021), describes four shapes: the one who guides a team, the architect of a domain, the one sent to the hardest problem, and the right hand of a leader.

## Staff engineer, senior, tech lead or principal?

| Title | What they answer for | It is |
|---|---|---|
| Senior | Their own work, and their close team's | A level |
| [Tech lead](/fiches-metier/tech-lead) | A team's technical choices | A role, held by a senior or by a staff engineer |
| Staff engineer | Subjects shared by several teams | A level, above senior |
| Principal engineer | The whole company's technology, or an entire domain | The next level |
| [Engineering manager](/fiches-metier/engineering-manager) | A team's people | The other track, management |

That is where the confusion comes from: tech lead is a function inside a team, staff is a grade. A staff engineer may be a team's tech lead, or belong to no team at all.

## What the postings ask for

We counted 110 staff and principal engineer postings from 60 direct employers in the Paris region, in [our survey of late 2026](/blog/offres-emploi-tech-ile-de-france). 102 say "staff", 8 say "principal". 105 have a text long enough to be read.

:: Share of staff engineer postings that mention each topic, in the Paris region
:: Architecture | 69
:: Making others better | 57
:: Still writing code | 49
:: Technical vision, work across teams | 47
:: Roadmap | 30
:: Management in the strict sense | 3

- **The employer.** Almost never an IT services firm: 3 postings out of 124, all employers together. For a tech lead, it is nearly one in two. And only two postings come from a company of fewer than 50 employees.
- **English.** 85% of the postings are written in English. The title has no French translation in use.
- **Experience.** 49 postings give a number, with a median of 8 years. Only two ask for less than five.
- **Technologies.** Python (41%), AWS (30%), TypeScript (29%), Kubernetes (21%), React (20%).
- **Specialty.** 42 postings give none in their title. 30 are in data or AI, 14 in backend, 12 in infrastructure.
- **Remote work.** Of the 65 postings where it can be read, 11 are fully remote. For a tech lead, it is 1 in 61.

## How much does a staff engineer earn?

In our survey, 17 staff engineer postings show a salary, from 14 employers. They run from €80k to €115k gross a year, in fixed pay: the median of the low ends, then the median of the high ends. We kept two postings at most per employer, and left out the "senior or staff" titles.

The gap between postings is wide. The low end runs from €65k to €130k depending on the employer, the high end from €72k to €142k. With 17 postings, read the median as an order of magnitude.

Fixed pay is not the whole story: one posting in four mentions a share of equity, in shares or in BSPCE (in France, a right to buy shares later at a price set in advance).

For comparison, a [tech lead](/fiches-metier/tech-lead) posting shows €65k to €77k, and a senior tech posting €63k to €80k: [all salaries by role and level](/blog/salaire-informatique-paris).

## How do you become a staff engineer?

Nobody applies at this level straight out of school: the postings ask for a median of eight years in the trade. And the title often comes after the work. Three things prepare for it:

- **Taking a subject nobody wants**, because it touches three teams, and finishing it.
- **Writing.** At this level you convince with a document more often than with code.
- **Making others succeed.** A staff engineer is measured by what the teams ship thanks to them, not by what they ship alone.

Principal engineer comes next. Some lead a team for a while, then come back: moving from one track to the other is common.

## Hiring a staff engineer?

First ask whether the title fits your size. In our survey, almost no company of fewer than 50 employees is looking for one. With a single team, you are rather looking for a [lead dev](/cabinet-recrutement-developpeur) or a [founding engineer](/cabinet-recrutement-founding-engineer).

If the job is the right one, three things can be checked:

- **A project led across several teams**, with what resisted and what they would do again.
- **Their writing.** A public technical proposal, an article, a long discussion on an open project.
- **Their code.** At this level it is often public, and it can be read: that is where [we start](/cabinet-recrutement-code-github).
`,
  faq: [
    [
      "What is a staff engineer?",
      "A career level, above senior engineer, for those who want to stay technical. A staff engineer does not run a team: they handle the technical subjects shared by several teams, write the decisions down and make the seniors better.",
    ],
    [
      "Does a staff engineer manage a team?",
      "No. Out of 105 postings in the Paris region, only 3% mention yearly reviews or running a team. They have influence without authority: they convince through their proposals and their code.",
    ],
    [
      "What is the difference between a staff engineer and a tech lead?",
      "Tech lead is a role inside a team: answering for its technical choices. Staff engineer is a level: that of an engineer whose subjects go beyond one team. A staff engineer can hold the tech lead role, but many tech leads are seniors.",
    ],
    [
      "What is the difference between a staff engineer and a principal engineer?",
      "Principal is the next level. A staff engineer works at the scale of a few teams, a principal at that of the company or of an entire domain. Few postings look for one: 8 out of 110 in our survey.",
    ],
    [
      "How many years of experience does it take?",
      "Eight years, by the median of the 49 postings that give a number. 25 ask for eight years or more, 22 for five to seven, and only 2 for less than five.",
    ],
    [
      "What is a staff engineer's salary in Paris?",
      "From €80k to €115k gross a year in fixed pay, from 17 postings by 14 employers in the Paris region, counted in late 2026. The gap is wide from one employer to the next, and one posting in four adds a share of equity.",
    ],
  ],
};

const role: Role = { slug: "staff-engineer", fr, en };

export default role;

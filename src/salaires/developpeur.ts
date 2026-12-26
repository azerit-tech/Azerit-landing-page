import type { Role, RoleText } from "../roles";

// Figures: the developer postings among the reviewed salaries of the offers
// study (276 postings of 165 direct employers in the Paris region, late 2026),
// cut by level, specialty, technology, employer size and what the posting
// says. Beginners' pay and the monthly net come from the sources named at the
// foot of the text. No employer is named.
const fr: RoleText = {
  title: "Salaire d'un développeur à Paris en 2027 : la grille · Azerit",
  desc: "Ce qu'affichent 276 offres de développeur en Île-de-France : le salaire par niveau, par spécialité, par techno et par taille d'employeur, en brut et en net.",
  h1: ["Le salaire d'un ", "développeur", " à Paris."],
  lede: "Une offre de développeur affiche 60 à 75 k€ brut par an en Île-de-France : 50 à 60 k€ sans niveau précisé, 60 à 75 k€ pour un senior, 70 à 85 k€ pour un lead. Relevé sur 276 offres de 165 employeurs, fin 2026.",
  body: `
## Combien gagne un développeur à Paris ?

En Île-de-France, une offre de développeur affiche 60 à 75 k€ brut par an, en fixe. C'est la fourchette médiane de 276 offres publiées par 165 employeurs, dans [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france). Le niveau écrit dans le titre la déplace :

| Niveau dans le titre de l'offre | Fourchette médiane | Offres |
|---|---|---|
| Sans niveau | 50 à 60 k€ | 100 |
| Senior | 60 à 75 k€ | 77 |
| Lead | 70 à 85 k€ | 93 |
| Tous niveaux | 60 à 75 k€ | 276 |

Chaque fourchette va de la médiane des bas à la médiane des hauts : la moitié des offres commencent plus bas, l'autre moitié plus haut. « Senior » comprend « confirmé », et « lead » comprend « staff » et « manager ». Six offres de junior seulement affichent un salaire : trop peu pour une ligne.

## Où se situent les offres

:: Part des offres de développeur selon le milieu de leur fourchette, en Île-de-France
:: Moins de 45 k€ | 2
:: 45 à 55 k€ | 18
:: 55 à 65 k€ | 21
:: 65 à 75 k€ | 20
:: 75 à 90 k€ | 25
:: 90 k€ et plus | 15

Quatre offres sur dix ont un milieu de fourchette à 75 k€ ou plus. Entre le bas et le haut d'une même offre, l'écart médian est de 15 k€.

## Selon la spécialité

| Niveau | Full-stack | Backend |
|---|---|---|
| Sans niveau | 50 à 60 k€ | trop peu |
| Senior | 60 à 75 k€ | 64 à 75 k€ |
| Lead | 73 à 88 k€ | 70 à 93 k€ |
| Tous niveaux | 55 à 70 k€ | 62 à 75 k€ |

La grille compte 77 offres de full-stack et 35 de backend. Le backend paraît mieux payé parce que ses offres visent plus souvent un senior ou un lead : 26 sur 35, contre 41 sur 77 pour le full-stack. À niveau égal, l'écart se réduit à quelques milliers d'euros.

Pour le frontend, le mobile et l'embarqué, trop peu d'offres affichent un salaire.

## Selon la techno

| Techno citée dans l'offre | Fourchette médiane | Offres |
|---|---|---|
| Rust | 70 à 95 k€ | 23 |
| Go | 68 à 85 k€ | 17 |
| TypeScript | 62 à 75 k€ | 113 |
| Python | 60 à 80 k€ | 67 |
| React | 60 à 80 k€ | 98 |
| Node.js | 60 à 75 k€ | 59 |
| C++ | 55 à 71 k€ | 17 |
| Java | 55 à 70 k€ | 40 |
| Vue | 55 à 70 k€ | 24 |
| Angular | 55 à 65 k€ | 23 |

Le langage n'explique pas tout. Rust et Go sont en tête, mais leurs offres visent surtout des gens d'expérience : 13 offres Rust sur 23 et 13 offres Go sur 17 demandent un senior ou un lead.

## Ce que l'offre dit d'autre

| Dans l'offre | Fourchette médiane | Offres |
|---|---|---|
| Rédigée en anglais | 70 à 90 k€ | 113 |
| Rédigée en français | 55 à 68 k€ | 155 |
| Des parts de l'entreprise sont citées | 70 à 90 k€ | 71 |
| Aucune part citée | 57 à 70 k€ | 205 |
| Tout à distance | 69 à 88 k€ | 28 |
| Télétravail partiel | 63 à 75 k€ | 103 |

L'écart entre les deux langues ne vient pas du niveau : 66 % des offres en anglais visent un senior ou un lead, contre 59 % de celles en français.

Les parts de l'entreprise, ce sont les BSPCE ou les actions. Quatre fois sur cinq, l'offre qui en parle vient d'une entreprise de moins de 250 salariés.

## Selon la taille de l'employeur

Pour comparer à niveau égal, voici les offres qui ne précisent pas de niveau :

| Salariés de l'employeur | Fourchette médiane | Offres |
|---|---|---|
| Moins de 50 | 50 à 65 k€ | 29 |
| 50 à 249 | 51 à 62 k€ | 36 |
| 250 à 999 | 52 à 67 k€ | 16 |
| 1 000 et plus | 45 à 52 k€ | 11 |

Les grands groupes affichent moins. Tous niveaux confondus, c'est 52 à 60 k€ au-dessus de 1 000 salariés (25 offres), contre 65 à 83 k€ entre 50 et 249 salariés (105 offres). Le fixe ne dit rien des primes ni de l'intéressement.

## Selon l'expérience demandée

136 offres sur 276 chiffrent l'expérience attendue.

| Expérience demandée | Fourchette médiane | Offres |
|---|---|---|
| 1 à 2 ans | 48 à 73 k€ | 12 |
| 3 à 4 ans | 53 à 65 k€ | 38 |
| 5 à 7 ans | 62 à 75 k€ | 67 |
| 8 ans et plus | 68 à 80 k€ | 19 |

La première ligne repose sur 12 offres : son haut de fourchette est fragile.

## Débuter

Les offres de junior n'affichent presque jamais de salaire. The Product Crew, un cabinet de recrutement, a interrogé 11 689 personnes en 2026 : un développeur full-stack débute autour de 42 k€ à Paris et touche 63 k€ après dix ans. En région, c'est 36 k€, puis 57,5 k€.

Ces montants sont plus bas que ceux des offres. Une enquête dit ce que touchent les gens en poste ; une offre dit ce qu'une entreprise propose pour attirer quelqu'un.

## En net par mois

| Brut par an | Net par mois, avant impôt |
|---|---|
| 50 k€ | 3 270 € |
| 60 k€ | 3 930 € |
| 70 k€ | 4 600 € |
| 80 k€ | 5 270 € |
| 90 k€ | 5 940 € |

Pour un cadre du privé payé sur douze mois, d'après le simulateur de l'Urssaf en décembre 2026.

## Comparé aux autres métiers

| Métier | Fourchette médiane, tous niveaux | Offres |
|---|---|---|
| Développeur | 60 à 75 k€ | 276 |
| [DevOps, SRE](/salaires/devops) | 64 à 76 k€ | 53 |
| [Ingénieur IA](/salaires/ingenieur-ia) | 64 à 80 k€ | 70 |
| [Data engineer](/salaires/data-engineer) | 60 à 70 k€ | 29 |

En [cybersécurité](/salaires/cybersecurite), trop peu d'offres affichent un salaire pour une fourchette. La grille de tous les métiers est dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

## D'où viennent ces chiffres

- **Les offres.** Celles que les employeurs publient eux-mêmes en Île-de-France, vues en ligne entre le 4 octobre et le 22 décembre 2026. Stages, alternances, CDD, freelance, cabinets de recrutement et ESN sont exclus. Le même poste chez le même employeur compte une fois.
- **Le salaire.** Lu dans le champ salaire de l'offre ou dans son texte, en fixe brut annuel, puis relu offre par offre.
- **La limite.** Ces chiffres décrivent ce qui est affiché, pas tout le marché : une offre sur cinq seulement donne un salaire, et ce sont surtout des entreprises de moins de 1 000 salariés. Aucune case ne repose sur moins de 10 offres.
- **Les autres sources.** [L'étude 2026 de The Product Crew](https://www.blogdumoderateur.com/salaires-tech-2026-comparer-remuneration/), présentée par le Blog du Modérateur, et le [simulateur de salaire de l'Urssaf](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net).

## Vous recrutez un développeur ?

Placez votre fourchette dans la grille avant de chercher, et écrivez-la dans l'offre. Si vous êtes en dessous, changez d'abord le niveau visé.

C'est notre travail : [nous recrutons des développeurs](/cabinet-recrutement-developpeur) en lisant leur code avant de vous les présenter.
`,
  faq: [
    [
      "Quel est le salaire d'un développeur à Paris ?",
      "Entre 60 et 75 k€ brut par an en fixe : c'est la fourchette médiane de 276 offres de développeur publiées par 165 employeurs d'Île-de-France fin 2026. Sans niveau précisé, l'offre affiche 50 à 60 k€ ; pour un senior, 60 à 75 k€ ; pour un lead, 70 à 85 k€.",
    ],
    [
      "Combien gagne un développeur senior en net ?",
      "Une offre de senior affiche 60 à 75 k€ brut par an. 60 k€ brut font environ 3 930 € net par mois avant impôt, et 70 k€ environ 4 600 €, pour un cadre payé sur douze mois.",
    ],
    [
      "Quel langage paie le mieux ?",
      "Dans notre relevé, Rust (70 à 95 k€) et Go (68 à 85 k€), devant TypeScript (62 à 75 k€) et Python (60 à 80 k€). Mais ces offres visent surtout des gens d'expérience : 13 offres Rust sur 23 demandent un senior ou un lead. Le niveau compte plus que le langage.",
    ],
    [
      "Combien gagne un développeur débutant ?",
      "Autour de 42 k€ brut par an à Paris pour un full-stack, et 36 k€ en région, selon l'enquête 2026 de The Product Crew auprès de 11 689 personnes. Les offres de junior, elles, n'affichent presque jamais de salaire : six seulement dans notre relevé.",
    ],
  ],
};

const en: RoleText = {
  title: "Developer Salary in Paris in 2027: the Pay Table · Azerit",
  desc: "What 276 developer job postings in the Paris region show: pay by level, by specialty, by technology and by employer size, gross and net.",
  h1: ["A ", "developer", "'s salary in Paris."],
  lede: "A developer job posting in the Paris region shows €60k to €75k gross a year: €50k to €60k with no level stated, €60k to €75k for a senior, €70k to €85k for a lead. Counted on 276 postings from 165 employers, late 2026.",
  body: `
## How much does a developer earn in Paris?

In the Paris region, a developer job posting shows €60k to €75k gross a year in fixed pay. That is the median range of 276 postings published by 165 employers, in [our late-2026 count](/blog/offres-emploi-tech-ile-de-france). The level written in the title moves it:

| Level in the job title | Median range | Postings |
|---|---|---|
| No level | €50k to €60k | 100 |
| Senior | €60k to €75k | 77 |
| Lead | €70k to €85k | 93 |
| All levels | €60k to €75k | 276 |

Each range runs from the median of the low ends to the median of the high ends: half of the postings start lower, half start higher. "Senior" includes "experienced", and "lead" includes "staff" and "manager". Only six junior postings show a salary: too few for a line.

## Where the postings sit

:: Share of developer postings by the middle of their range, in the Paris region
:: Under €45k | 2
:: €45k to €55k | 18
:: €55k to €65k | 21
:: €65k to €75k | 20
:: €75k to €90k | 25
:: €90k and over | 15

Four postings in ten have the middle of their range at €75k or more. Between the low and the high end of one posting, the median gap is €15k.

## By specialty

| Level | Full-stack | Backend |
|---|---|---|
| No level | €50k to €60k | too few |
| Senior | €60k to €75k | €64k to €75k |
| Lead | €73k to €88k | €70k to €93k |
| All levels | €55k to €70k | €62k to €75k |

The table counts 77 full-stack postings and 35 backend ones. Backend looks better paid because its postings more often ask for a senior or a lead: 26 out of 35, against 41 out of 77 for full-stack. At the same level, the gap shrinks to a few thousand euros.

For frontend, mobile and embedded, too few postings show a salary.

## By technology

| Technology named in the posting | Median range | Postings |
|---|---|---|
| Rust | €70k to €95k | 23 |
| Go | €68k to €85k | 17 |
| TypeScript | €62k to €75k | 113 |
| Python | €60k to €80k | 67 |
| React | €60k to €80k | 98 |
| Node.js | €60k to €75k | 59 |
| C++ | €55k to €71k | 17 |
| Java | €55k to €70k | 40 |
| Vue | €55k to €70k | 24 |
| Angular | €55k to €65k | 23 |

The language does not explain everything. Rust and Go come first, but their postings mostly ask for experienced people: 13 Rust postings out of 23 and 13 Go postings out of 17 ask for a senior or a lead.

## What else the posting says

| In the posting | Median range | Postings |
|---|---|---|
| Written in English | €70k to €90k | 113 |
| Written in French | €55k to €68k | 155 |
| Company shares are mentioned | €70k to €90k | 71 |
| No shares mentioned | €57k to €70k | 205 |
| Fully remote | €69k to €88k | 28 |
| Partly remote | €63k to €75k | 103 |

The gap between the two languages does not come from the level: 66% of the postings in English ask for a senior or a lead, against 59% of those in French.

Company shares mean BSPCE (the French startup stock warrants) or stock. Four times out of five, the posting that mentions them comes from a company of fewer than 250 employees.

## By employer size

To compare at the same level, here are the postings that state no level:

| Employees at the employer | Median range | Postings |
|---|---|---|
| Fewer than 50 | €50k to €65k | 29 |
| 50 to 249 | €51k to €62k | 36 |
| 250 to 999 | €52k to €67k | 16 |
| 1,000 and over | €45k to €52k | 11 |

Large groups show less. All levels together, it is €52k to €60k above 1,000 employees (25 postings), against €65k to €83k between 50 and 249 employees (105 postings). Fixed pay says nothing of bonuses or profit-sharing.

## By experience asked

136 postings out of 276 put a number on the experience expected.

| Experience asked | Median range | Postings |
|---|---|---|
| 1 to 2 years | €48k to €73k | 12 |
| 3 to 4 years | €53k to €65k | 38 |
| 5 to 7 years | €62k to €75k | 67 |
| 8 years and over | €68k to €80k | 19 |

The first line rests on 12 postings: its high end is fragile.

## Starting out

Junior postings almost never show a salary. The Product Crew, a recruiting firm, surveyed 11,689 people in 2026: a full-stack developer starts at around €42k in Paris and earns €63k after ten years. Outside Paris, it is €36k, then €57.5k.

These amounts are lower than the postings'. A survey tells what people in a job earn; a posting tells what a company offers to attract someone.

## Net per month

| Gross per year | Net per month, before income tax |
|---|---|
| €50k | €3,270 |
| €60k | €3,930 |
| €70k | €4,600 |
| €80k | €5,270 |
| €90k | €5,940 |

For a private-sector employee with "cadre" status paid over twelve months, from the simulator of Urssaf, the body that collects French payroll contributions, in December 2026.

## Compared with other roles

| Role | Median range, all levels | Postings |
|---|---|---|
| Developer | €60k to €75k | 276 |
| [DevOps, SRE](/salaires/devops) | €64k to €76k | 53 |
| [AI engineer](/salaires/ingenieur-ia) | €64k to €80k | 70 |
| [Data engineer](/salaires/data-engineer) | €60k to €70k | 29 |

In [cybersecurity](/salaires/cybersecurite), too few postings show a salary for a range. The table for every role is in [tech salaries in Paris](/blog/salaire-informatique-paris).

## Where these figures come from

- **The postings.** Those employers publish themselves in the Paris region, seen online between 4 October and 22 December 2026. Internships, apprenticeships, fixed-term contracts, freelance, recruiting firms and IT services companies are left out. The same job at the same employer counts once.
- **The salary.** Read in the posting's salary field or in its text, as gross annual fixed pay, then reviewed posting by posting.
- **The limit.** These figures describe what is shown, not the whole market: only one posting in five gives a salary, and mostly at companies of fewer than 1,000 employees. No cell rests on fewer than 10 postings.
- **The other sources.** [The Product Crew's 2026 study](https://www.blogdumoderateur.com/salaires-tech-2026-comparer-remuneration/), as reported by Blog du Modérateur, and [Urssaf's salary simulator](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net).

## Hiring a developer?

Place your range in the table before you search, and write it in the posting. If you are below it, change the level you aim for first.

That is our job: [we recruit developers](/cabinet-recrutement-developpeur) by reading their code before we introduce them to you.
`,
  faq: [
    [
      "What is a developer's salary in Paris?",
      "Between €60k and €75k gross a year in fixed pay: that is the median range of 276 developer postings published by 165 employers in the Paris region in late 2026. With no level stated, a posting shows €50k to €60k; for a senior, €60k to €75k; for a lead, €70k to €85k.",
    ],
    [
      "How much does a senior developer take home?",
      "A senior posting shows €60k to €75k gross a year. €60k gross is about €3,930 net a month before income tax, and €70k about €4,600, for an employee paid over twelve months.",
    ],
    [
      "Which language pays best?",
      "In our count, Rust (€70k to €95k) and Go (€68k to €85k), ahead of TypeScript (€62k to €75k) and Python (€60k to €80k). But those postings mostly ask for experienced people: 13 Rust postings out of 23 ask for a senior or a lead. The level matters more than the language.",
    ],
    [
      "How much does a junior developer earn?",
      "Around €42k gross a year in Paris for a full-stack developer, and €36k outside Paris, according to The Product Crew's 2026 survey of 11,689 people. Junior postings almost never show a salary: only six in our count.",
    ],
  ],
};

const page: Role = { slug: "developpeur", fr, en };

export default page;

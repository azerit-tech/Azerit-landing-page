import type { Role, RoleText } from "../roles";

// Figures: the data engineer postings among the reviewed salaries of the
// offers study (29 postings of 25 direct employers in the Paris region, late
// 2026), cut by level, language, employer size and remote work, with the data
// scientist postings of the same list (15) beside them. The developer column
// is the developer page's. The survey, the grid and the monthly net come from
// the sources named at the foot of the text. No employer is named.
const fr: RoleText = {
  title: "Salaire d'un data engineer à Paris en 2027 : la grille · Azerit",
  desc: "Ce qu'affichent 29 offres de data engineer en Île-de-France : le salaire par niveau, face au data scientist et à l'ingénieur IA, en brut et en net.",
  h1: ["Le salaire d'un ", "data engineer", " à Paris."],
  lede: "Une offre de data engineer affiche 60 à 70 k€ brut par an en Île-de-France : 50 à 60 k€ sans niveau précisé, 63 à 83 k€ pour un senior. Relevé sur 29 offres de 25 employeurs, fin 2026.",
  body: `
## Combien gagne un data engineer à Paris ?

En Île-de-France, une offre de data engineer affiche 60 à 70 k€ brut par an, en fixe. C'est la fourchette médiane de 29 offres publiées par 25 employeurs, dans [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

| Niveau dans le titre | Data engineer | Développeur |
|---|---|---|
| Sans niveau | 50 à 60 k€ | 50 à 60 k€ |
| Senior | 63 à 83 k€ | 60 à 75 k€ |
| Lead | trop peu | 70 à 85 k€ |
| Tous niveaux | 60 à 70 k€ | 60 à 75 k€ |

Chaque fourchette va de la médiane des bas à la médiane des hauts : la moitié des offres commencent plus bas, l'autre moitié plus haut. La grille compte 13 offres sans niveau, 10 de senior et 5 de lead.

Un data engineer se paie comme un [développeur](/salaires/developpeur). Sans niveau précisé, les deux fourchettes sont les mêmes. Pour un senior, le haut monte à 83 k€, sur 10 offres seulement.

## Data engineer, data scientist ou ingénieur IA ?

| Métier | Fourchette médiane, tous niveaux | Offres |
|---|---|---|
| Data scientist | 51 à 60 k€ | 15 |
| Data engineer | 60 à 70 k€ | 29 |
| [Ingénieur IA](/salaires/ingenieur-ia) | 64 à 80 k€ | 70 |

Dix des quinze offres de data scientist ne précisent pas de niveau : leur fourchette est celle d'un data engineer sans niveau. Pour le data analyst, trop peu d'offres de notre relevé affichent un salaire. La grille 2027 de Michael Page lui donne 40 k€ en bas, 57,5 k€ en moyenne et 80 k€ en haut, en région parisienne.

## Ce que l'offre dit d'autre

| Dans l'offre | Fourchette médiane | Offres |
|---|---|---|
| Rédigée en anglais | 66 à 92 k€ | 10 |
| Rédigée en français | 55 à 62 k€ | 18 |
| Employeur de 50 à 249 salariés | 63 à 74 k€ | 14 |
| Télétravail partiel | 58 à 70 k€ | 12 |

Une partie de l'écart entre les deux langues vient du niveau : 6 offres en anglais sur 10 visent un senior ou un lead, contre 8 sur 18 en français.

12 offres sur 29 citent une part variable ou une prime, en plus du fixe. Entre le bas et le haut d'une même offre, l'écart médian est de 10 k€.

## Ce que disent les autres sources

- **Michael Page, grille 2027.** Pour la ligne « data engineer - data scientist » en région parisienne : 45 k€ en bas, 59 k€ en moyenne, 80 k€ en haut, en fixe hors variable.
- **The Product Crew, étude 2026.** Sur 11 689 répondants, un data engineer de six à neuf ans d'expérience touche 68 k€ en médiane à Paris, contre 48,5 k€ en région.

Une enquête dit ce que touchent les gens en poste ; une offre dit ce qu'une entreprise propose pour attirer quelqu'un.

## En net par mois

| Brut par an | Net par mois, avant impôt |
|---|---|
| 50 k€ | 3 270 € |
| 60 k€ | 3 930 € |
| 70 k€ | 4 600 € |
| 80 k€ | 5 270 € |

Pour un cadre du privé payé sur douze mois, d'après le simulateur de l'Urssaf en décembre 2026.

## Les autres métiers de la tech

Une offre de [DevOps ou de SRE](/salaires/devops) affiche 64 à 76 k€, tous niveaux confondus. En [cybersécurité](/salaires/cybersecurite), trop peu d'offres affichent un salaire pour une fourchette. La grille de tous les métiers est dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

## D'où viennent ces chiffres

- **Les offres.** Celles que les employeurs publient eux-mêmes en Île-de-France, vues en ligne entre le 4 octobre et le 22 décembre 2026. Stages, alternances, CDD, freelance, cabinets de recrutement et ESN sont exclus. Le même poste chez le même employeur compte une fois.
- **Le salaire.** Lu dans le champ salaire de l'offre ou dans son texte, en fixe brut annuel, puis relu offre par offre.
- **La limite.** 29 offres, c'est peu : avec d'autres offres, ces fourchettes peuvent bouger de plusieurs milliers d'euros. Aucune case ne repose sur moins de 10 offres.
- **Les autres sources.** Les [grilles de salaires 2027 de Michael Page](https://www.michaelpage.fr/grilles-de-salaires/technology), [l'étude 2026 de The Product Crew](https://www.blogdumoderateur.com/salaires-tech-2026-comparer-remuneration/), présentée par le Blog du Modérateur, et le [simulateur de salaire de l'Urssaf](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net).

## Vous recrutez un data engineer ?

Prévoyez le budget d'un développeur, pas celui d'un analyste. Et regardez le chiffre parisien : une moyenne nationale ne vous dit pas grand-chose.

C'est notre travail : [nous recrutons des data engineers](/cabinet-recrutement-data-engineer) en lisant ce qu'ils ont construit avant de vous les présenter.
`,
  faq: [
    [
      "Quel est le salaire d'un data engineer à Paris ?",
      "Entre 60 et 70 k€ brut par an en fixe : c'est la fourchette médiane de 29 offres de data engineer publiées par 25 employeurs d'Île-de-France fin 2026. Sans niveau précisé, l'offre affiche 50 à 60 k€ ; pour un senior, 63 à 83 k€.",
    ],
    [
      "Combien gagne un data engineer senior ?",
      "Une offre de senior affiche 63 à 83 k€ brut par an, sur 10 offres. L'étude 2026 de The Product Crew donne 68 k€ en médiane à Paris pour un data engineer de six à neuf ans d'expérience. 70 k€ brut font environ 4 600 € net par mois avant impôt.",
    ],
    [
      "Data engineer ou data scientist : qui gagne le plus ?",
      "Dans les offres, le data engineer : 60 à 70 k€, contre 51 à 60 k€ pour le data scientist. Mais dix des quinze offres de data scientist ne précisent pas de niveau, et un data engineer sans niveau affiche lui aussi 50 à 60 k€. Michael Page range d'ailleurs les deux métiers sur la même ligne de sa grille.",
    ],
    [
      "Un data engineer gagne-t-il plus à Paris qu'en région ?",
      "Oui. Selon l'étude 2026 de The Product Crew, un data engineer de six à neuf ans d'expérience touche 68 k€ en médiane à Paris, contre 48,5 k€ en région : près de 20 k€ d'écart.",
    ],
  ],
};

const en: RoleText = {
  title: "Data Engineer Salary in Paris in 2027: the Pay Table · Azerit",
  desc: "What 29 data engineer job postings in the Paris region show: pay by level, next to the data scientist and the AI engineer, gross and net.",
  h1: ["A ", "data engineer", "'s salary in Paris."],
  lede: "A data engineer job posting in the Paris region shows €60k to €70k gross a year: €50k to €60k with no level stated, €63k to €83k for a senior. Counted on 29 postings from 25 employers, late 2026.",
  body: `
## How much does a data engineer earn in Paris?

In the Paris region, a data engineer job posting shows €60k to €70k gross a year in fixed pay. That is the median range of 29 postings published by 25 employers, in [our late-2026 count](/blog/offres-emploi-tech-ile-de-france).

| Level in the title | Data engineer | Developer |
|---|---|---|
| No level | €50k to €60k | €50k to €60k |
| Senior | €63k to €83k | €60k to €75k |
| Lead | too few | €70k to €85k |
| All levels | €60k to €70k | €60k to €75k |

Each range runs from the median of the low ends to the median of the high ends: half of the postings start lower, half start higher. The table counts 13 postings with no level, 10 senior and 5 lead.

A data engineer is paid like a [developer](/salaires/developpeur). With no level stated, the two ranges are the same. For a senior, the high end rises to €83k, on 10 postings only.

## Data engineer, data scientist or AI engineer?

| Role | Median range, all levels | Postings |
|---|---|---|
| Data scientist | €51k to €60k | 15 |
| Data engineer | €60k to €70k | 29 |
| [AI engineer](/salaires/ingenieur-ia) | €64k to €80k | 70 |

Ten of the fifteen data scientist postings state no level: their range is that of a data engineer with no level. For the data analyst, too few postings in our count show a salary. Michael Page's 2027 grid gives €40k at the low end, €57.5k on average and €80k at the high end, in the Paris region.

## What else the posting says

| In the posting | Median range | Postings |
|---|---|---|
| Written in English | €66k to €92k | 10 |
| Written in French | €55k to €62k | 18 |
| Employer of 50 to 249 employees | €63k to €74k | 14 |
| Partly remote | €58k to €70k | 12 |

Part of the gap between the two languages comes from the level: 6 postings in English out of 10 ask for a senior or a lead, against 8 out of 18 in French.

12 postings out of 29 mention a variable part or a bonus on top of fixed pay. Between the low and the high end of one posting, the median gap is €10k.

## What other sources say

- **Michael Page, 2027 grid.** For the "data engineer - data scientist" line in the Paris region: €45k at the low end, €59k on average, €80k at the high end, in fixed pay without bonus.
- **The Product Crew, 2026 study.** Out of 11,689 respondents, a data engineer with six to nine years of experience earns a median of €68k in Paris, against €48.5k outside Paris.

A survey tells what people in a job earn; a posting tells what a company offers to attract someone.

## Net per month

| Gross per year | Net per month, before income tax |
|---|---|
| €50k | €3,270 |
| €60k | €3,930 |
| €70k | €4,600 |
| €80k | €5,270 |

For a private-sector employee with "cadre" status paid over twelve months, from the simulator of Urssaf, the body that collects French payroll contributions, in December 2026.

## The other tech roles

A [DevOps or SRE](/salaires/devops) posting shows €64k to €76k, all levels together. In [cybersecurity](/salaires/cybersecurite), too few postings show a salary for a range. The table for every role is in [tech salaries in Paris](/blog/salaire-informatique-paris).

## Where these figures come from

- **The postings.** Those employers publish themselves in the Paris region, seen online between 4 October and 22 December 2026. Internships, apprenticeships, fixed-term contracts, freelance, recruiting firms and IT services companies are left out. The same job at the same employer counts once.
- **The salary.** Read in the posting's salary field or in its text, as gross annual fixed pay, then reviewed posting by posting.
- **The limit.** 29 postings is not many: with other postings, these ranges can move by several thousand euros. No cell rests on fewer than 10 postings.
- **The other sources.** [Michael Page's 2027 salary grids](https://www.michaelpage.fr/grilles-de-salaires/technology), [The Product Crew's 2026 study](https://www.blogdumoderateur.com/salaires-tech-2026-comparer-remuneration/), as reported by Blog du Modérateur, and [Urssaf's salary simulator](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net).

## Hiring a data engineer?

Budget for a developer, not for an analyst. And look at the Paris figure: a national average tells you little.

That is our job: [we recruit data engineers](/cabinet-recrutement-data-engineer) by reading what they have built before we introduce them to you.
`,
  faq: [
    [
      "What is a data engineer's salary in Paris?",
      "Between €60k and €70k gross a year in fixed pay: that is the median range of 29 data engineer postings published by 25 employers in the Paris region in late 2026. With no level stated, a posting shows €50k to €60k; for a senior, €63k to €83k.",
    ],
    [
      "How much does a senior data engineer earn?",
      "A senior posting shows €63k to €83k gross a year, on 10 postings. The Product Crew's 2026 study gives a median of €68k in Paris for a data engineer with six to nine years of experience. €70k gross is about €4,600 net a month before income tax.",
    ],
    [
      "Data engineer or data scientist: who earns more?",
      "In the postings, the data engineer: €60k to €70k, against €51k to €60k for the data scientist. But ten of the fifteen data scientist postings state no level, and a data engineer with no level also shows €50k to €60k. Michael Page puts both roles on the same line of its grid.",
    ],
    [
      "Does a data engineer earn more in Paris than elsewhere in France?",
      "Yes. According to The Product Crew's 2026 study, a data engineer with six to nine years of experience earns a median of €68k in Paris, against €48.5k outside Paris: a gap of almost €20k.",
    ],
  ],
};

const page: Role = { slug: "data-engineer", fr, en };

export default page;

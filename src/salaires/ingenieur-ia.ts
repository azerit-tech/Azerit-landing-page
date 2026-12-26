import type { Role, RoleText } from "../roles";

// Figures: the AI and machine learning postings among the reviewed salaries of
// the offers study (70 postings of 53 direct employers in the Paris region,
// late 2026), cut by level, employer size, language, shares and experience
// asked. The developer column is the developer page's. The machine learning
// engineer line and the monthly net come from the sources named at the foot of
// the text. No employer is named.
const fr: RoleText = {
  title: "Salaire d'un ingénieur IA à Paris en 2027 : la grille · Azerit",
  desc: "Ce qu'affichent 70 offres d'ingénieur IA et machine learning en Île-de-France : le salaire par niveau, par taille d'employeur et par langue de l'offre, en brut et en net.",
  h1: ["Le salaire d'un ", "ingénieur IA", " à Paris."],
  lede: "Une offre d'ingénieur IA affiche 64 à 80 k€ brut par an en Île-de-France : 50 à 73 k€ sans niveau précisé, 70 à 83 k€ pour un senior, 75 à 88 k€ pour un lead. Relevé sur 70 offres de 53 employeurs, fin 2026.",
  body: `
## Combien gagne un ingénieur IA à Paris ?

En Île-de-France, une offre d'ingénieur IA ou machine learning affiche 64 à 80 k€ brut par an, en fixe. C'est la fourchette médiane de 70 offres publiées par 53 employeurs, dans [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

| Niveau dans le titre | Ingénieur IA | Développeur |
|---|---|---|
| Sans niveau | 50 à 73 k€ | 50 à 60 k€ |
| Senior | 70 à 83 k€ | 60 à 75 k€ |
| Lead | 75 à 88 k€ | 70 à 85 k€ |
| Tous niveaux | 64 à 80 k€ | 60 à 75 k€ |

Chaque fourchette va de la médiane des bas à la médiane des hauts : la moitié des offres commencent plus bas, l'autre moitié plus haut. La grille compte 32 offres sans niveau, 16 de senior et 20 de lead.

Sans niveau précisé, l'offre commence comme celle d'un [développeur](/salaires/developpeur), à 50 k€. C'est le haut qui monte : 73 k€, contre 60 k€. Pour un senior, toute la fourchette est plus haute.

## Où se situent les offres

33 offres sur 70 ont un milieu de fourchette à 75 k€ ou plus, et 12 à 90 k€ ou plus. 10 sont sous 55 k€. Entre le bas et le haut d'une même offre, l'écart médian est de 15 k€.

## Selon la taille de l'employeur

| Effectif | Fourchette médiane | Offres |
|---|---|---|
| Moins de 50 salariés | 55 à 80 k€ | 22 |
| 50 à 249 | 70 à 84 k€ | 17 |
| 250 à 999 | 69 à 83 k€ | 18 |
| 1 000 et plus | 60 à 70 k€ | 11 |

Ce sont les entreprises de 50 à 999 salariés qui affichent le plus. Les plus petites commencent plus bas parce qu'elles visent moins souvent un senior ou un lead : 7 offres sur 22. Les grands groupes affichent moins, sur 11 offres seulement.

## Ce que l'offre dit d'autre

| Dans l'offre | Fourchette médiane | Offres |
|---|---|---|
| Rédigée en anglais | 70 à 90 k€ | 33 |
| Rédigée en français | 58 à 70 k€ | 32 |
| Des parts de l'entreprise sont citées | 75 à 90 k€ | 20 |
| Aucune part citée | 60 à 80 k€ | 50 |
| Télétravail partiel | 70 à 80 k€ | 20 |

L'écart entre les deux langues ne vient pas du niveau : 17 offres en anglais sur 33 visent un senior ou un lead, et 18 offres en français sur 32.

Les parts de l'entreprise, ce sont les BSPCE ou les actions. 16 des 20 offres qui en parlent viennent d'entreprises de moins de 250 salariés.

## Selon l'expérience demandée

38 offres sur 70 chiffrent l'expérience attendue.

| Expérience demandée | Fourchette médiane | Offres |
|---|---|---|
| 1 à 2 ans | 50 à 73 k€ | 10 |
| 5 à 7 ans | 65 à 80 k€ | 15 |

Trop peu d'offres demandent trois ou quatre ans, ou huit ans et plus, pour une ligne. Deux offres de junior seulement affichent un salaire.

## Ce que dit la grille de Michael Page

Pour un ingénieur machine learning en région parisienne, la grille 2027 de Michael Page donne 45 k€ en bas, 65 k€ en moyenne et 90 k€ en haut, en fixe hors variable. Les offres que nous avons lues se placent dans le haut de cette grille.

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
| Ingénieur IA | 64 à 80 k€ | 70 |
| [Développeur](/salaires/developpeur) | 60 à 75 k€ | 276 |
| [DevOps, SRE](/salaires/devops) | 64 à 76 k€ | 53 |
| [Data engineer](/salaires/data-engineer) | 60 à 70 k€ | 29 |

En [cybersécurité](/salaires/cybersecurite), trop peu d'offres affichent un salaire pour une fourchette. La grille de tous les métiers est dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

## D'où viennent ces chiffres

- **Les offres.** Celles que les employeurs publient eux-mêmes en Île-de-France, vues en ligne entre le 4 octobre et le 22 décembre 2026. Stages, alternances, CDD, freelance, cabinets de recrutement et ESN sont exclus. Le même poste chez le même employeur compte une fois.
- **Le salaire.** Lu dans le champ salaire de l'offre ou dans son texte, en fixe brut annuel, puis relu offre par offre.
- **La limite.** 70 offres affichent un salaire, sur les 596 offres d'IA que nous avons lues. Ces chiffres décrivent ce qui est affiché, pas tout le marché. Aucune case ne repose sur moins de 10 offres.
- **Les autres sources.** Les [grilles de salaires 2027 de Michael Page](https://www.michaelpage.fr/grilles-de-salaires/technology) et le [simulateur de salaire de l'Urssaf](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net).

## Vous recrutez un ingénieur IA ?

La moitié des offres de senior commencent à 70 k€ ou plus. Avec un budget de développeur, visez quelqu'un de moins expérimenté qui a déjà mis une fonction d'IA en service.

C'est notre travail : [nous recrutons des ingénieurs IA](/cabinet-recrutement-ingenieur-ia) en lisant ce qu'ils ont construit avant de vous les présenter.
`,
  faq: [
    [
      "Quel est le salaire d'un ingénieur IA à Paris ?",
      "Entre 64 et 80 k€ brut par an en fixe : c'est la fourchette médiane de 70 offres d'ingénieur IA et machine learning publiées par 53 employeurs d'Île-de-France fin 2026. Sans niveau précisé, l'offre affiche 50 à 73 k€ ; pour un senior, 70 à 83 k€ ; pour un lead, 75 à 88 k€.",
    ],
    [
      "Un ingénieur IA gagne-t-il plus qu'un développeur ?",
      "Dans les offres, oui. Tous niveaux confondus, une offre d'IA affiche 64 à 80 k€, contre 60 à 75 k€ pour un développeur. Pour un senior, c'est 70 à 83 k€ contre 60 à 75 k€.",
    ],
    [
      "Combien gagne un ingénieur IA débutant ?",
      "Les offres le disent mal : deux offres de junior seulement affichent un salaire. Celles qui demandent un ou deux ans d'expérience affichent 50 à 73 k€, sur 10 offres. La grille 2027 de Michael Page commence à 45 k€ pour un ingénieur machine learning en région parisienne.",
    ],
    [
      "Les startups paient-elles mieux en IA ?",
      "Pas les plus petites. Sous 50 salariés, l'offre affiche 55 à 80 k€ ; entre 50 et 249 salariés, 70 à 84 k€. Les offres qui citent des parts de l'entreprise affichent 75 à 90 k€, contre 60 à 80 k€ pour les autres.",
    ],
  ],
};

const en: RoleText = {
  title: "AI Engineer Salary in Paris in 2027: the Pay Table · Azerit",
  desc: "What 70 AI and machine learning engineer job postings in the Paris region show: pay by level, by employer size and by the posting's language, gross and net.",
  h1: ["An ", "AI engineer", "'s salary in Paris."],
  lede: "An AI engineer job posting in the Paris region shows €64k to €80k gross a year: €50k to €73k with no level stated, €70k to €83k for a senior, €75k to €88k for a lead. Counted on 70 postings from 53 employers, late 2026.",
  body: `
## How much does an AI engineer earn in Paris?

In the Paris region, an AI or machine learning engineer job posting shows €64k to €80k gross a year in fixed pay. That is the median range of 70 postings published by 53 employers, in [our late-2026 count](/blog/offres-emploi-tech-ile-de-france).

| Level in the title | AI engineer | Developer |
|---|---|---|
| No level | €50k to €73k | €50k to €60k |
| Senior | €70k to €83k | €60k to €75k |
| Lead | €75k to €88k | €70k to €85k |
| All levels | €64k to €80k | €60k to €75k |

Each range runs from the median of the low ends to the median of the high ends: half of the postings start lower, half start higher. The table counts 32 postings with no level, 16 senior and 20 lead.

With no level stated, the posting starts like a [developer](/salaires/developpeur)'s, at €50k. The high end is what rises: €73k, against €60k. For a senior, the whole range is higher.

## Where the postings sit

33 postings out of 70 have the middle of their range at €75k or more, and 12 at €90k or more. 10 are under €55k. Between the low and the high end of one posting, the median gap is €15k.

## By employer size

| Headcount | Median range | Postings |
|---|---|---|
| Fewer than 50 employees | €55k to €80k | 22 |
| 50 to 249 | €70k to €84k | 17 |
| 250 to 999 | €69k to €83k | 18 |
| 1,000 and over | €60k to €70k | 11 |

Companies of 50 to 999 employees show the most. The smallest start lower because they less often ask for a senior or a lead: 7 postings out of 22. Large groups show less, on 11 postings only.

## What else the posting says

| In the posting | Median range | Postings |
|---|---|---|
| Written in English | €70k to €90k | 33 |
| Written in French | €58k to €70k | 32 |
| Company shares are mentioned | €75k to €90k | 20 |
| No shares mentioned | €60k to €80k | 50 |
| Partly remote | €70k to €80k | 20 |

The gap between the two languages does not come from the level: 17 postings in English out of 33 ask for a senior or a lead, and 18 postings in French out of 32.

Company shares mean BSPCE (the French startup stock warrants) or stock. 16 of the 20 postings that mention them come from companies of fewer than 250 employees.

## By experience asked

38 postings out of 70 put a number on the experience expected.

| Experience asked | Median range | Postings |
|---|---|---|
| 1 to 2 years | €50k to €73k | 10 |
| 5 to 7 years | €65k to €80k | 15 |

Too few postings ask for three or four years, or for eight and over, for a line. Only two junior postings show a salary.

## What Michael Page's grid says

For a machine learning engineer in the Paris region, Michael Page's 2027 grid gives €45k at the low end, €65k on average and €90k at the high end, in fixed pay without bonus. The postings we read sit in the upper part of that grid.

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
| AI engineer | €64k to €80k | 70 |
| [Developer](/salaires/developpeur) | €60k to €75k | 276 |
| [DevOps, SRE](/salaires/devops) | €64k to €76k | 53 |
| [Data engineer](/salaires/data-engineer) | €60k to €70k | 29 |

In [cybersecurity](/salaires/cybersecurite), too few postings show a salary for a range. The table for every role is in [tech salaries in Paris](/blog/salaire-informatique-paris).

## Where these figures come from

- **The postings.** Those employers publish themselves in the Paris region, seen online between 4 October and 22 December 2026. Internships, apprenticeships, fixed-term contracts, freelance, recruiting firms and IT services companies are left out. The same job at the same employer counts once.
- **The salary.** Read in the posting's salary field or in its text, as gross annual fixed pay, then reviewed posting by posting.
- **The limit.** 70 postings show a salary, out of the 596 AI postings we read. These figures describe what is shown, not the whole market. No cell rests on fewer than 10 postings.
- **The other sources.** [Michael Page's 2027 salary grids](https://www.michaelpage.fr/grilles-de-salaires/technology) and [Urssaf's salary simulator](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net).

## Hiring an AI engineer?

Half of the senior postings start at €70k or more. With a developer's budget, aim for someone less experienced who has already put an AI feature into service.

That is our job: [we recruit AI engineers](/cabinet-recrutement-ingenieur-ia) by reading what they have built before we introduce them to you.
`,
  faq: [
    [
      "What is an AI engineer's salary in Paris?",
      "Between €64k and €80k gross a year in fixed pay: that is the median range of 70 AI and machine learning engineer postings published by 53 employers in the Paris region in late 2026. With no level stated, a posting shows €50k to €73k; for a senior, €70k to €83k; for a lead, €75k to €88k.",
    ],
    [
      "Does an AI engineer earn more than a developer?",
      "In the postings, yes. All levels together, an AI posting shows €64k to €80k, against €60k to €75k for a developer. For a senior, it is €70k to €83k against €60k to €75k.",
    ],
    [
      "How much does a junior AI engineer earn?",
      "The postings say little: only two junior postings show a salary. Those that ask for one or two years of experience show €50k to €73k, on 10 postings. Michael Page's 2027 grid starts at €45k for a machine learning engineer in the Paris region.",
    ],
    [
      "Do startups pay better in AI?",
      "Not the smallest ones. Under 50 employees, a posting shows €55k to €80k; between 50 and 249 employees, €70k to €84k. Postings that mention company shares show €75k to €90k, against €60k to €80k for the others.",
    ],
  ],
};

const page: Role = { slug: "ingenieur-ia", fr, en };

export default page;

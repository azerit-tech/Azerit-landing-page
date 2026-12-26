import type { Role, RoleText } from "../roles";

// Figures: the DevOps, SRE and cloud postings among the reviewed salaries of
// the offers study (53 postings of 36 direct employers in the Paris region,
// late 2026), cut by level, title, language, employer size and on-call. The
// developer column is the developer page's. The systems administrator line and
// the monthly net come from the sources named at the foot of the text. No
// employer is named.
const fr: RoleText = {
  title: "Salaire d'un DevOps à Paris en 2027 : la grille · Azerit",
  desc: "Ce qu'affichent 53 offres de DevOps, de SRE et de platform engineer en Île-de-France : le salaire par niveau, par intitulé et par taille d'employeur, en brut et en net.",
  h1: ["Le salaire d'un ", "DevOps", " à Paris."],
  lede: "Une offre de DevOps ou de SRE affiche 64 à 76 k€ brut par an en Île-de-France : 51 à 66 k€ sans niveau précisé, 70 à 97 k€ pour un senior. Relevé sur 53 offres de 36 employeurs, fin 2026.",
  body: `
## Combien gagne un DevOps à Paris ?

En Île-de-France, une offre de DevOps, de SRE ou d'ingénieur cloud affiche 64 à 76 k€ brut par an, en fixe. C'est la fourchette médiane de 53 offres publiées par 36 employeurs, dans [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

| Niveau dans le titre de l'offre | DevOps, SRE, cloud | Développeur |
|---|---|---|
| Sans niveau | 51 à 66 k€ | 50 à 60 k€ |
| Senior | 70 à 97 k€ | 60 à 75 k€ |
| Lead | 78 à 90 k€ | 70 à 85 k€ |
| Tous niveaux | 64 à 76 k€ | 60 à 75 k€ |

Chaque fourchette va de la médiane des bas à la médiane des hauts. La grille compte 24 offres sans niveau, 19 de senior et 10 de lead : ce sont des repères, pas un barème.

À niveau égal, un DevOps se voit proposer plus qu'un [développeur](/salaires/developpeur). Pour un senior, l'offre commence 10 k€ plus haut.

## DevOps, SRE, platform engineer : le titre compte

| Intitulé de l'offre | Fourchette médiane | Offres |
|---|---|---|
| « DevOps » seul | 58 à 68 k€ | 16 |
| « SRE » ou « platform » | 70 à 85 k€ | 33 |

Le niveau n'explique pas cet écart : 9 offres « DevOps » sur 16 visent un senior ou un lead, et 19 offres « SRE » ou « platform » sur 33. La langue va avec le titre : 23 de ces 33 offres sont rédigées en anglais, contre 3 des 16 offres « DevOps ».

## Ce que l'offre dit d'autre

| Dans l'offre | Fourchette médiane | Offres |
|---|---|---|
| Rédigée en anglais | 70 à 96 k€ | 26 |
| Rédigée en français | 60 à 68 k€ | 27 |
| Employeur de 50 à 249 salariés | 63 à 75 k€ | 20 |
| Employeur de 250 à 999 salariés | 70 à 85 k€ | 23 |
| Une astreinte est citée | 65 à 77 k€ | 20 |
| Aucune astreinte citée | 60 à 76 k€ | 33 |

Ces lignes reposent sur peu d'employeurs : les 26 offres en anglais viennent de 13 entreprises, et les 23 offres des employeurs de 250 à 999 salariés de 9 entreprises.

L'astreinte ne déplace presque pas la fourchette. Sa compensation n'est pas toujours comprise dans le fixe affiché : demandez sa fréquence et ce qu'elle paie.

## Une fourchette plus large qu'ailleurs

Entre le bas et le haut d'une même offre, l'écart médian est de 18,5 k€, contre 15 k€ pour un développeur. 22 offres sur 53 ont un milieu de fourchette à 75 k€ ou plus, et 13 sont sous 55 k€.

## Administrateur systèmes : une autre grille

Si le poste ressemble plus à celui d'un administrateur systèmes et réseaux, le budget change. La grille 2027 de Michael Page le situe entre 36 et 55 k€ en région parisienne, avec une moyenne à 44,5 k€.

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
| DevOps, SRE, cloud | 64 à 76 k€ | 53 |
| [Développeur](/salaires/developpeur) | 60 à 75 k€ | 276 |
| [Ingénieur IA](/salaires/ingenieur-ia) | 64 à 80 k€ | 70 |
| [Data engineer](/salaires/data-engineer) | 60 à 70 k€ | 29 |

En [cybersécurité](/salaires/cybersecurite), trop peu d'offres affichent un salaire pour une fourchette. La grille de tous les métiers est dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

## D'où viennent ces chiffres

- **Les offres.** Celles que les employeurs publient eux-mêmes en Île-de-France, vues en ligne entre le 4 octobre et le 22 décembre 2026. Stages, alternances, CDD, freelance, cabinets de recrutement et ESN sont exclus. Le même poste chez le même employeur compte une fois.
- **Le salaire.** Lu dans le champ salaire de l'offre ou dans son texte, en fixe brut annuel, puis relu offre par offre.
- **La limite.** 53 offres, c'est peu, et un employeur en publie six à lui seul. En comptant deux offres au plus par employeur, la fourchette tous niveaux devient 65 à 75 k€. Aucune case ne repose sur moins de 10 offres.
- **Les autres sources.** Les [grilles de salaires 2027 de Michael Page](https://www.michaelpage.fr/grilles-de-salaires/technology) et le [simulateur de salaire de l'Urssaf](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net).

## Vous recrutez un DevOps ?

Décidez d'abord ce que vous cherchez : quelqu'un qui tient une production, ou quelqu'un qui administre des serveurs. Ce n'est ni le même titre ni le même budget.

C'est notre travail : [nous recrutons des DevOps et des SRE](/cabinet-recrutement-devops-sre) en lisant ce qu'ils ont construit avant de vous les présenter.
`,
  faq: [
    [
      "Quel est le salaire d'un DevOps à Paris ?",
      "Entre 64 et 76 k€ brut par an en fixe : c'est la fourchette médiane de 53 offres de DevOps, de SRE et d'ingénieur cloud publiées par 36 employeurs d'Île-de-France fin 2026. Sans niveau précisé, l'offre affiche 51 à 66 k€ ; pour un senior, 70 à 97 k€ ; pour un lead, 78 à 90 k€.",
    ],
    [
      "Combien gagne un DevOps senior en net ?",
      "Une offre de senior affiche 70 à 97 k€ brut par an. 70 k€ brut font environ 4 600 € net par mois avant impôt, et 90 k€ environ 5 940 €, pour un cadre payé sur douze mois.",
    ],
    [
      "Un SRE gagne-t-il plus qu'un DevOps ?",
      "Dans les offres, oui. Celles qui disent SRE ou platform engineer affichent 70 à 85 k€ (33 offres), contre 58 à 68 k€ pour celles qui disent seulement DevOps (16 offres). Les deux groupes visent autant de seniors : c'est le titre, et l'entreprise qui l'emploie, qui font l'écart.",
    ],
    [
      "L'astreinte est-elle payée en plus ?",
      "Les offres ne le disent pas. Celles qui citent une astreinte affichent 65 à 77 k€, contre 60 à 76 k€ pour les autres : presque la même fourchette. Demandez sa fréquence et sa compensation avant d'accepter.",
    ],
  ],
};

const en: RoleText = {
  title: "DevOps Salary in Paris in 2027: the Pay Table · Azerit",
  desc: "What 53 DevOps, SRE and platform engineer job postings in the Paris region show: pay by level, by title and by employer size, gross and net.",
  h1: ["A ", "DevOps", " engineer's salary in Paris."],
  lede: "A DevOps or SRE job posting in the Paris region shows €64k to €76k gross a year: €51k to €66k with no level stated, €70k to €97k for a senior. Counted on 53 postings from 36 employers, late 2026.",
  body: `
## How much does a DevOps engineer earn in Paris?

In the Paris region, a DevOps, SRE or cloud engineer job posting shows €64k to €76k gross a year in fixed pay. That is the median range of 53 postings published by 36 employers, in [our late-2026 count](/blog/offres-emploi-tech-ile-de-france).

| Level in the job title | DevOps, SRE, cloud | Developer |
|---|---|---|
| No level | €51k to €66k | €50k to €60k |
| Senior | €70k to €97k | €60k to €75k |
| Lead | €78k to €90k | €70k to €85k |
| All levels | €64k to €76k | €60k to €75k |

Each range runs from the median of the low ends to the median of the high ends. The table counts 24 postings with no level, 19 senior and 10 lead: they are markers, not a pay scale.

At the same level, a DevOps engineer is offered more than a [developer](/salaires/developpeur). For a senior, the posting starts €10k higher.

## DevOps, SRE, platform engineer: the title matters

| Title of the posting | Median range | Postings |
|---|---|---|
| "DevOps" alone | €58k to €68k | 16 |
| "SRE" or "platform" | €70k to €85k | 33 |

The level does not explain this gap: 9 "DevOps" postings out of 16 ask for a senior or a lead, and 19 "SRE" or "platform" postings out of 33. The language goes with the title: 23 of those 33 postings are written in English, against 3 of the 16 "DevOps" ones.

## What else the posting says

| In the posting | Median range | Postings |
|---|---|---|
| Written in English | €70k to €96k | 26 |
| Written in French | €60k to €68k | 27 |
| Employer of 50 to 249 employees | €63k to €75k | 20 |
| Employer of 250 to 999 employees | €70k to €85k | 23 |
| On-call duty is mentioned | €65k to €77k | 20 |
| No on-call duty mentioned | €60k to €76k | 33 |

These lines rest on few employers: the 26 postings in English come from 13 companies, and the 23 postings from employers of 250 to 999 employees from 9 companies.

On-call duty hardly moves the range. Its compensation is not always part of the fixed pay shown: ask how often it comes and what it pays.

## A wider range than elsewhere

Between the low and the high end of one posting, the median gap is €18.5k, against €15k for a developer. 22 postings out of 53 have the middle of their range at €75k or more, and 13 are under €55k.

## Systems administrator: another pay table

If the job looks more like a systems and network administrator's, the budget changes. Michael Page's 2027 grid puts it between €36k and €55k in the Paris region, with an average of €44.5k.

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
| DevOps, SRE, cloud | €64k to €76k | 53 |
| [Developer](/salaires/developpeur) | €60k to €75k | 276 |
| [AI engineer](/salaires/ingenieur-ia) | €64k to €80k | 70 |
| [Data engineer](/salaires/data-engineer) | €60k to €70k | 29 |

In [cybersecurity](/salaires/cybersecurite), too few postings show a salary for a range. The table for every role is in [tech salaries in Paris](/blog/salaire-informatique-paris).

## Where these figures come from

- **The postings.** Those employers publish themselves in the Paris region, seen online between 4 October and 22 December 2026. Internships, apprenticeships, fixed-term contracts, freelance, recruiting firms and IT services companies are left out. The same job at the same employer counts once.
- **The salary.** Read in the posting's salary field or in its text, as gross annual fixed pay, then reviewed posting by posting.
- **The limit.** 53 postings is not many, and one employer alone publishes six of them. Counting two postings at most per employer, the range for all levels becomes €65k to €75k. No cell rests on fewer than 10 postings.
- **The other sources.** [Michael Page's 2027 salary grids](https://www.michaelpage.fr/grilles-de-salaires/technology) and [Urssaf's salary simulator](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net).

## Hiring a DevOps engineer?

Decide first what you are looking for: someone who keeps a production running, or someone who administers servers. It is neither the same title nor the same budget.

That is our job: [we recruit DevOps engineers and SREs](/cabinet-recrutement-devops-sre) by reading what they have built before we introduce them to you.
`,
  faq: [
    [
      "What is a DevOps engineer's salary in Paris?",
      "Between €64k and €76k gross a year in fixed pay: that is the median range of 53 DevOps, SRE and cloud engineer postings published by 36 employers in the Paris region in late 2026. With no level stated, a posting shows €51k to €66k; for a senior, €70k to €97k; for a lead, €78k to €90k.",
    ],
    [
      "How much does a senior DevOps engineer take home?",
      "A senior posting shows €70k to €97k gross a year. €70k gross is about €4,600 net a month before income tax, and €90k about €5,940, for an employee paid over twelve months.",
    ],
    [
      "Does an SRE earn more than a DevOps engineer?",
      "In the postings, yes. Those that say SRE or platform engineer show €70k to €85k (33 postings), against €58k to €68k for those that only say DevOps (16 postings). Both groups ask for as many seniors: the title, and the company that uses it, make the gap.",
    ],
    [
      "Is on-call duty paid on top?",
      "The postings do not say. Those that mention on-call duty show €65k to €77k, against €60k to €76k for the others: almost the same range. Ask how often it comes and how it is compensated before you accept.",
    ],
  ],
};

const page: Role = { slug: "devops", fr, en };

export default page;

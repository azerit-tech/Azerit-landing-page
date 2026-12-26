import type { Role, RoleText } from "../roles";

// Figures: the security postings of the offers study (333 of 202 employers in
// the Paris region, late 2026; 182 of them from direct employers, 133 with a
// text long enough to read). Seven show a reviewed salary: too few for a
// median, so each is given as it is, with no employer's name. The pay table
// by job is Michael Page's, the monthly net Urssaf's, both named at the foot
// of the text. The other roles' ranges are their pages'.
const fr: RoleText = {
  title: "Salaire en cybersécurité à Paris en 2027 : ingénieur, SOC, RSSI · Azerit",
  desc: "Sept offres de cybersécurité sur 182 affichent un salaire en Île-de-France : les montants un par un, la grille par métier, et ce que les offres demandent.",
  h1: ["Le salaire en ", "cybersécurité", " à Paris."],
  lede: "En cybersécurité, les employeurs n'affichent presque jamais le salaire : sept offres sur 182 en Île-de-France. Voici ces sept montants, la grille par métier, et ce que les offres demandent.",
  body: `
## Combien gagne-t-on en cybersécurité à Paris ?

Les employeurs le disent rarement. Dans [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france), 182 offres de cybersécurité viennent d'employeurs d'Île-de-France qui recrutent pour eux-mêmes. Sept affichent un salaire. Les voici, en fixe brut annuel :

| Poste | Fourchette affichée |
|---|---|
| Responsable infrastructure et sécurité | 45 à 50 k€ |
| Ingénieur risque cyber | 45 à 55 k€ |
| Ingénieur sécurité | 53 à 79 k€ |
| Ingénieur cybersécurité | 55 à 60 k€ |
| Ingénieur sécurité réseau | 55 à 70 k€ |
| Ingénieur cybersécurité | 60 à 70 k€ |
| Ingénieur sécurité | 75 à 110 k€ |

Cinq offres sur sept commencent entre 45 et 55 k€. Les deux fourchettes les plus larges, 53 à 79 k€ et 75 à 110 k€, viennent d'entreprises de 50 à 249 salariés ; les cinq autres, d'entreprises plus grandes. Sept offres ne font pas une médiane : prenez-les comme des exemples.

## La grille par métier

Michael Page publie une grille 2027 pour la région parisienne, en milliers d'euros de fixe brut annuel :

| Métier | Bas | Moyenne | Haut |
|---|---|---|---|
| Ingénieur cybersécurité, GRC | 45 | 59 | 75 |
| Auditeur sécurité | 45 | 59 | 80 |
| Analyste sécurité, SOC | 45 | 71 | 110 |
| RSSI | 70 | 86,5 | 110 |

GRC veut dire gouvernance, risques et conformité. Le SOC est l'équipe qui surveille les alertes. Le RSSI est le responsable de la sécurité des systèmes d'information.

Six de nos sept offres tiennent entre 45 et 79 k€ : c'est la ligne de l'ingénieur. La fourchette de l'analyste fait plus que doubler entre le bas et le haut : le niveau compte plus que le titre.

## Comparé aux autres métiers de la tech

| Métier | Fourchette médiane des offres | Offres avec salaire |
|---|---|---|
| [Développeur](/salaires/developpeur) | 60 à 75 k€ | 276 |
| [DevOps, SRE](/salaires/devops) | 64 à 76 k€ | 53 |
| [Ingénieur IA](/salaires/ingenieur-ia) | 64 à 80 k€ | 70 |
| [Data engineer](/salaires/data-engineer) | 60 à 70 k€ | 29 |
| Cybersécurité | trop peu d'offres | 7 |

La grille de tous les métiers est dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

## Ce que les offres demandent

133 de ces offres, chez 99 employeurs, ont un texte assez long pour être lu.

- **L'expérience.** 56 offres la chiffrent, avec une médiane de 5 ans. 33 demandent cinq ans ou plus, 8 seulement deux ans ou moins.
- **Les certifications.** 29 offres en citent une : la CISSP dans 9, l'OSCP dans 5. La norme ISO 27001 apparaît dans 31 offres.
- **L'anglais.** 43 % des annonces sont rédigées en anglais.
- **Le titre.** Sept offres sur dix portent un titre d'ingénieur. Les titres d'analyste SOC, de responsable et d'architecte sont rares : 17 offres sur 182 à eux trois.
- **L'employeur.** Près d'une offre sur deux vient d'une entreprise de plus de 1 000 salariés : 64 sur 133.

## Qui recrute

En comptant tous les employeurs, nous avons relevé 333 postes de cybersécurité en Île-de-France, chez 202 employeurs. 182 viennent d'entreprises qui recrutent pour elles-mêmes, 120 de sociétés de services et 27 de cabinets de recrutement.

Plus d'un poste sur trois passe donc par une société de services, pour des missions chez ses clients.

## En net par mois

| Brut par an | Net par mois, avant impôt |
|---|---|
| 45 k€ | 2 940 € |
| 50 k€ | 3 270 € |
| 60 k€ | 3 930 € |
| 70 k€ | 4 600 € |
| 80 k€ | 5 270 € |
| 90 k€ | 5 940 € |

Pour un cadre du privé payé sur douze mois, d'après le simulateur de l'Urssaf en décembre 2026.

## D'où viennent ces chiffres

- **Les offres.** Celles que les employeurs publient en Île-de-France, vues en ligne entre le 4 octobre et le 22 décembre 2026, sans les stages, les alternances, les CDD ni le freelance. Le même poste chez le même employeur compte une fois.
- **Le salaire.** Lu dans le champ salaire de l'offre ou dans son texte, en fixe brut annuel, puis relu offre par offre. Seules les offres des employeurs qui recrutent pour eux-mêmes sont retenues.
- **La limite.** Sept salaires ne décrivent pas un marché. Pour les fourchettes, la source est la grille de Michael Page.
- **Les autres sources.** Les [grilles de salaires 2027 de Michael Page](https://www.michaelpage.fr/grilles-de-salaires/technology) et le [simulateur de salaire de l'Urssaf](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net).

## Vous recrutez en cybersécurité ?

Écrivez la fourchette dans l'offre : presque aucun employeur ne le fait, vous serez l'un des seuls. Et décidez du niveau avant d'annoncer un montant.

C'est notre travail : [nous recrutons en cybersécurité](/cabinet-recrutement-cybersecurite), en cherchant ceux qui ont déjà géré de vrais incidents.
`,
  faq: [
    [
      "Quel est le salaire d'un ingénieur cybersécurité à Paris ?",
      "La grille 2027 de Michael Page donne 45 k€ en bas, 59 k€ en moyenne et 75 k€ en haut, en fixe brut annuel, pour la région parisienne. Dans notre relevé de fin 2026, sept offres seulement affichent un salaire : cinq commencent entre 45 et 55 k€, et la plus haute va de 75 à 110 k€.",
    ],
    [
      "Combien gagne un analyste SOC ?",
      "De 45 à 110 k€ brut par an en région parisienne, avec une moyenne à 71 k€, selon la grille 2027 de Michael Page. La fourchette fait plus que doubler entre le bas et le haut : tout dépend du niveau.",
    ],
    [
      "Combien gagne un RSSI ?",
      "De 70 à 110 k€ brut par an en région parisienne, avec une moyenne à 86,5 k€, selon la grille 2027 de Michael Page, en fixe hors variable.",
    ],
    [
      "La cybersécurité paie-t-elle mieux que le développement ?",
      "Les offres ne permettent pas de le dire : sept seulement affichent un salaire en cybersécurité, contre 276 pour les développeurs, dont la fourchette médiane va de 60 à 75 k€. La grille de Michael Page donne 59 k€ en moyenne à un ingénieur cybersécurité et 71 k€ à un analyste SOC.",
    ],
  ],
};

const en: RoleText = {
  title: "Cybersecurity Salary in Paris in 2027: Engineer, SOC, CISO · Azerit",
  desc: "Seven cybersecurity job postings out of 182 show a salary in the Paris region: the amounts one by one, the pay table by job, and what the postings ask for.",
  h1: ["A ", "cybersecurity", " salary in Paris."],
  lede: "In cybersecurity, employers almost never show the salary: seven postings out of 182 in the Paris region. Here are those seven amounts, the pay table by job, and what the postings ask for.",
  body: `
## How much do you earn in cybersecurity in Paris?

Employers rarely say. In [our late-2026 count](/blog/offres-emploi-tech-ile-de-france), 182 cybersecurity postings come from employers in the Paris region hiring for themselves. Seven show a salary. Here they are, in gross annual fixed pay:

| Job | Range shown |
|---|---|
| Head of infrastructure and security | €45k to €50k |
| Cyber risk engineer | €45k to €55k |
| Security engineer | €53k to €79k |
| Cybersecurity engineer | €55k to €60k |
| Network security engineer | €55k to €70k |
| Cybersecurity engineer | €60k to €70k |
| Security engineer | €75k to €110k |

Five postings out of seven start between €45k and €55k. The two widest ranges, €53k to €79k and €75k to €110k, come from companies of 50 to 249 employees; the five others, from larger companies. Seven postings do not make a median: take them as examples.

## The pay table by job

Michael Page publishes a 2027 grid for the Paris region, in thousands of euros of gross annual fixed pay:

| Job | Low | Average | High |
|---|---|---|---|
| Cybersecurity engineer, GRC | 45 | 59 | 75 |
| Security auditor | 45 | 59 | 80 |
| Security analyst, SOC | 45 | 71 | 110 |
| CISO | 70 | 86.5 | 110 |

GRC stands for governance, risk and compliance. The SOC is the team that watches the alerts. The CISO, "RSSI" in French, is the head of information security.

Six of our seven postings sit between €45k and €79k: that is the engineer's line. The analyst's range more than doubles between the low and the high end: the level matters more than the title.

## Compared with other tech roles

| Role | Median range in postings | Postings with a salary |
|---|---|---|
| [Developer](/salaires/developpeur) | €60k to €75k | 276 |
| [DevOps, SRE](/salaires/devops) | €64k to €76k | 53 |
| [AI engineer](/salaires/ingenieur-ia) | €64k to €80k | 70 |
| [Data engineer](/salaires/data-engineer) | €60k to €70k | 29 |
| Cybersecurity | too few postings | 7 |

The table for every role is in [tech salaries in Paris](/blog/salaire-informatique-paris).

## What the postings ask for

133 of those postings, at 99 employers, have a text long enough to read.

- **Experience.** 56 postings put a number on it, with a median of 5 years. 33 ask for five years or more, only 8 for two years or less.
- **Certifications.** 29 postings name one: CISSP in 9, OSCP in 5. The ISO 27001 standard appears in 31 postings.
- **English.** 43% of the postings are written in English.
- **The title.** Seven postings in ten carry an engineer's title. SOC analyst, head-of and architect titles are rare: 17 postings out of 182 between the three.
- **The employer.** Almost one posting in two comes from a company of more than 1,000 employees: 64 out of 133.

## Who is hiring

Counting every employer, we found 333 cybersecurity jobs in the Paris region, at 202 employers. 182 come from companies hiring for themselves, 120 from IT services companies and 27 from recruiting firms.

So more than one job in three goes through an IT services company ("ESN" in France), for assignments at its clients.

## Net per month

| Gross per year | Net per month, before income tax |
|---|---|
| €45k | €2,940 |
| €50k | €3,270 |
| €60k | €3,930 |
| €70k | €4,600 |
| €80k | €5,270 |
| €90k | €5,940 |

For a private-sector employee with "cadre" status paid over twelve months, from the simulator of Urssaf, the body that collects French payroll contributions, in December 2026.

## Where these figures come from

- **The postings.** Those employers publish in the Paris region, seen online between 4 October and 22 December 2026, without internships, apprenticeships, fixed-term contracts or freelance. The same job at the same employer counts once.
- **The salary.** Read in the posting's salary field or in its text, as gross annual fixed pay, then reviewed posting by posting. Only postings from employers hiring for themselves are kept.
- **The limit.** Seven salaries do not describe a market. For ranges, the source is Michael Page's grid.
- **The other sources.** [Michael Page's 2027 salary grids](https://www.michaelpage.fr/grilles-de-salaires/technology) and [Urssaf's salary simulator](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net).

## Hiring in cybersecurity?

Write the range in the posting: almost no employer does, you will be one of the few. And decide on the level before you announce an amount.

That is our job: [we recruit in cybersecurity](/cabinet-recrutement-cybersecurite), looking for those who have already handled real incidents.
`,
  faq: [
    [
      "What is a cybersecurity engineer's salary in Paris?",
      "Michael Page's 2027 grid gives €45k at the low end, €59k on average and €75k at the high end, in gross annual fixed pay, for the Paris region. In our late-2026 count, only seven postings show a salary: five start between €45k and €55k, and the highest runs from €75k to €110k.",
    ],
    [
      "How much does a SOC analyst earn?",
      "From €45k to €110k gross a year in the Paris region, with an average of €71k, according to Michael Page's 2027 grid. The range more than doubles between the low and the high end: it all depends on the level.",
    ],
    [
      "How much does a CISO earn?",
      "From €70k to €110k gross a year in the Paris region, with an average of €86.5k, according to Michael Page's 2027 grid, in fixed pay without bonus.",
    ],
    [
      "Does cybersecurity pay better than software development?",
      "The postings cannot tell: only seven show a salary in cybersecurity, against 276 for developers, whose median range runs from €60k to €75k. Michael Page's grid gives €59k on average to a cybersecurity engineer and €71k to a SOC analyst.",
    ],
  ],
};

const page: Role = { slug: "cybersecurite", fr, en };

export default page;

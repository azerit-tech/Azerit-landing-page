import type { Post } from "../posts";

// Our own reading of the salaries shown in the tech postings of direct
// employers in Île-de-France, Oct 4 to Dec 22, 2026 (company_jobs, app-azerit;
// same postings as offres-emploi-tech-ile-de-france): 449 postings, 225
// employers, each one reread by hand (501 before: 20 duplicates, 7 amounts
// taken from a neighbouring posting, 25 fixed-term, non-tech or abroad left
// out, 16 amounts corrected). Medians of the low and high ends; no cell under 10 postings. No
// employer is named. Net pay: the Urssaf simulator, private-sector "cadre".
const post: Post = {
  slug: "salaire-informatique-paris",
  date: "2026-12-23",
  author: "Jacques Mougeot",
  category: "hiring-signals",
  cover: {
    figure: { en: "€63k to €80k", fr: "63 à 80 k€" },
    caption: {
      en: "median range shown for a senior tech job in the Paris region (Azerit, 449 postings, late 2026)",
      fr: "fourchette médiane affichée pour un poste tech senior en Île-de-France (Azerit, 449 offres, fin 2026)",
    },
  },
  sources: [
    {
      url: "https://www.michaelpage.fr/grilles-de-salaires/technology",
      en: "Michael Page, 2027 salary grids, technology: fixed gross annual pay, Paris region (read on Dec 23, 2026)",
      fr: "Michael Page, grilles de salaires 2027, technology : fixe brut annuel en région parisienne (consultées le 23 décembre 2026)",
    },
    {
      url: "https://www.blogdumoderateur.com/salaires-tech-2026-comparer-remuneration/",
      en: "Blog du Modérateur, tech salaries in 2026 (The Product Crew study, 11,689 respondents)",
      fr: "Blog du Modérateur, les salaires dans la tech en 2026 (étude The Product Crew, 11 689 répondants)",
    },
    {
      url: "https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net",
      en: "Urssaf, gross to net pay simulator (December 2026)",
      fr: "Urssaf, simulateur de salaire brut et net (décembre 2026)",
    },
  ],
  en: {
    title: "Tech salaries in Paris in 2027: the pay table by role",
    description:
      "Developer, DevOps, data, AI, security: the salaries employers show in the Paris region, from 449 job postings, by role and level, gross and net.",
    body: `
In the Paris region, a tech job posting usually shows €50k to €60k gross a year when it states no level, €63k to €80k for a senior and €70k to €88k for a lead. These figures come from 449 postings by 225 employers, seen online between October and December 2026: the salaries that 2027 starts with.

## The pay table by role

Fixed gross annual pay, in thousands of euros:

| Role | No level | Senior | Lead |
|---|---|---|---|
| Full-stack developer | 50 to 60 | 60 to 75 | 73 to 88 |
| Backend developer | too few | 64 to 75 | 70 to 93 |
| DevOps, SRE, cloud | 51 to 66 | 70 to 97 | 78 to 90 |
| AI engineer | 50 to 73 | 70 to 83 | 75 to 88 |
| Data engineer | 50 to 60 | 63 to 83 | too few |
| All | 50 to 60 | 63 to 80 | 70 to 88 |

Each range runs from the median of the low ends to the median of the high ends: half of the postings start lower, half start higher. The level is the one in the job title: "senior" includes "experienced", and "lead" includes "staff" and "manager". The table counts 77 full-stack postings, 35 backend, 53 DevOps, 70 in AI and 29 for data engineers.

The bottom row is the reliable one: other postings would move most of its figures by €5k at most. No cell rests on fewer than 10 postings, but some come close, such as lead DevOps (10) and lead backend (10): those can move by €10k or more. Read them as orders of magnitude.

Each role has its own page, with what moves its range: [salaries role by role](/salaires/).

For forward deployed engineers, who install an AI product at the customer's, too few postings give an amount to fill a row: [here is what we found](/blog/forward-deployed-engineer).

CTO pay depends mostly on how much the company has raised: see [hiring a CTO](/blog/recruter-un-cto-startup).

## What is that in net pay per month?

| Gross per year | Net per month, before income tax |
|---|---|
| €45k | €2,940 |
| €50k | €3,270 |
| €60k | €3,930 |
| €70k | €4,600 |
| €80k | €5,270 |
| €90k | €5,940 |

Computed with the [Urssaf simulator](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net) in December 2026, for a private-sector employee with "cadre" status paid over twelve months.

## Security, systems and data analysis

Too few of the postings we read show a salary for these roles. Michael Page publishes a [2027 grid](https://www.michaelpage.fr/grilles-de-salaires/technology) for the Paris region, in thousands of euros:

| Role | Low | Average | High |
|---|---|---|---|
| Systems and network administrator | 36 | 44.5 | 55 |
| Data analyst, BI analyst | 40 | 57.5 | 80 |
| Cybersecurity / GRC engineer | 45 | 59 | 75 |
| Security analyst, SOC | 45 | 71 | 110 |

## Starting out: what postings don't say

Only seven junior postings show a salary, too few for a figure. The Product Crew, a recruitment firm, [surveyed 11,689 people](https://www.blogdumoderateur.com/salaires-tech-2026-comparer-remuneration/) in 2026:

- **Full-stack developer.** About €42k to start in Paris, €63k after ten years. Outside the Paris region: €36k, then €57.5k.
- **Data analyst.** €45k to start in Paris, €60k after ten years.
- **Lead developer.** Over €70k in Paris from six to nine years of experience.

These salaries are lower than the ones postings show. A survey says what people already in the job earn; a posting says what a company offers to attract someone, and only [one in five](/blog/offres-emploi-tech-ile-de-france) shows it.

## By technology

Developer postings only, all levels together:

| Technology in the posting | Median range | Postings |
|---|---|---|
| Rust | €70k to €95k | 23 |
| TypeScript | €62k to €75k | 113 |
| Python | €60k to €80k | 67 |
| React | €60k to €80k | 98 |
| C++ | €55k to €71k | 17 |
| Java | €55k to €70k | 40 |
| Angular | €55k to €65k | 23 |

The language doesn't explain everything. The Rust postings come from 15 employers, and more than half of them ask for a senior or a lead.

## Large companies show lower pay

Above 1,000 employees, a posting with no stated level shows €47k to €55k (26 postings), against €50k to €63k below (153 postings).

Handle this one with care. Only 7% of large companies' tech postings show a salary, and fixed pay says nothing about bonuses or profit sharing.

## If you are hiring

- **Place yourself in the table before you search.** Half of the senior full-stack postings start at €60k or more. At €55k, you are looking for someone else.
- **Below the range? Change the level first.** Someone with less experience whose code is already good exists: [juniors only have their code](/blog/juniors-only-have-their-code) to show for it.
- **Write the range in the posting and in the first message.** Four postings in five leave it out, and [the law may soon require it](/blog/transparence-salariale-offre-emploi).

The next steps are in [how to hire a developer](/blog/comment-recruter-un-developpeur). To start on one of your roles: [Find my engineer](/try).

## Method and limits

- **Source.** The postings published by employers themselves in the Paris region, seen online between October 4 and December 22, 2026. Internships, apprenticeships, fixed-term contracts, freelance work, recruitment agencies and IT services firms are left out. The same job at the same employer counts once.
- **Salary.** Read in the posting's salary field or in its text, in euros, fixed gross annual pay when the posting says so. We then reread the postings one by one to remove duplicates and correct misread amounts.
- **Who shows a salary.** Mostly companies under 1,000 employees. These figures describe what is shown, not the whole market.
- **Weight of large recruiters.** With each employer capped at two postings, the overall ranges by level move by €5k at most.
- **Overlaps.** A posting for a full-stack developer working on AI counts in both rows.
`,
  },
  fr: {
    title: "Salaire informatique à Paris en 2027 : la grille par métier",
    description:
      "Développeur, DevOps, data, IA, cybersécurité : les salaires affichés en Île-de-France dans 449 offres d'employeurs, par métier et par niveau, en brut et en net.",
    body: `
À Paris et en Île-de-France, une offre d'emploi tech affiche en général 50 à 60 k€ brut par an quand elle ne précise pas de niveau, 63 à 80 k€ pour un senior et 70 à 88 k€ pour un lead. Ces chiffres viennent de 449 offres de 225 employeurs, vues en ligne entre octobre et décembre 2026 : les salaires avec lesquels commence 2027.

## La grille des salaires par métier

En fixe brut annuel, en milliers d'euros :

| Métier | Sans niveau | Senior | Lead |
|---|---|---|---|
| Développeur full-stack | 50 à 60 | 60 à 75 | 73 à 88 |
| Développeur backend | trop peu | 64 à 75 | 70 à 93 |
| DevOps, SRE, cloud | 51 à 66 | 70 à 97 | 78 à 90 |
| Ingénieur IA | 50 à 73 | 70 à 83 | 75 à 88 |
| Data engineer | 50 à 60 | 63 à 83 | trop peu |
| Ensemble | 50 à 60 | 63 à 80 | 70 à 88 |

Chaque fourchette va de la médiane des bas à la médiane des hauts : la moitié des offres commencent plus bas, l'autre moitié plus haut. Le niveau est celui de l'intitulé : « senior » comprend « confirmé », et « lead » comprend « staff » et « manager ». La grille compte 77 offres de full-stack, 35 de backend, 53 de DevOps, 70 en IA et 29 de data engineer.

La ligne « Ensemble » est la plus fiable : avec d'autres offres, la plupart de ses chiffres bougeraient de 5 k€ au plus. Aucune case ne repose sur moins de 10 offres, mais certaines en sont proches, comme le DevOps lead (10) ou le backend lead (10) : celles-là peuvent bouger de 10 k€ ou plus. Prenez-les comme des ordres de grandeur.

Chaque métier a sa page, avec ce qui fait varier sa fourchette : [les salaires métier par métier](/salaires/).

Pour le forward deployed engineer, qui installe un produit d'IA chez le client, trop peu d'offres donnent un montant pour remplir une ligne : [voici ce que nous avons relevé](/blog/forward-deployed-engineer).

Le salaire d'un CTO dépend surtout de ce que l'entreprise a levé : voir [recruter un CTO](/blog/recruter-un-cto-startup).

## Combien ça fait en net par mois ?

| Brut par an | Net par mois, avant impôt |
|---|---|
| 45 k€ | 2 940 € |
| 50 k€ | 3 270 € |
| 60 k€ | 3 930 € |
| 70 k€ | 4 600 € |
| 80 k€ | 5 270 € |
| 90 k€ | 5 940 € |

Calculé avec le [simulateur de l'Urssaf](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net) en décembre 2026, pour un cadre du privé payé sur douze mois.

## Cybersécurité, systèmes et réseaux, data analyst

Pour ces métiers, trop peu des offres que nous avons lues affichent un salaire. Michael Page publie une [grille 2027](https://www.michaelpage.fr/grilles-de-salaires/technology) pour la région parisienne, en milliers d'euros :

| Métier | Bas | Moyenne | Haut |
|---|---|---|---|
| Administrateur systèmes et réseaux | 36 | 44,5 | 55 |
| Data analyst, analyste BI | 40 | 57,5 | 80 |
| Ingénieur cybersécurité / GRC | 45 | 59 | 75 |
| Analyste sécurité, SOC | 45 | 71 | 110 |

## Débuter : ce que les offres ne disent pas

Sept offres junior seulement affichent un salaire, trop peu pour en tirer un chiffre. The Product Crew, un cabinet de recrutement, a [interrogé 11 689 personnes](https://www.blogdumoderateur.com/salaires-tech-2026-comparer-remuneration/) en 2026 :

- **Développeur full-stack.** Environ 42 k€ pour débuter à Paris, 63 k€ après dix ans. En région : 36 k€, puis 57,5 k€.
- **Data analyst.** 45 k€ pour débuter à Paris, 60 k€ après dix ans.
- **Lead developer.** Plus de 70 k€ à Paris entre six et neuf ans d'expérience.

Ces salaires sont plus bas que ceux des offres. Une enquête dit ce que touchent les gens en poste ; une offre dit ce qu'une entreprise propose pour attirer quelqu'un, et [une sur cinq](/blog/offres-emploi-tech-ile-de-france) seulement le montre.

## Selon la techno

Offres de développeurs seulement, tous niveaux confondus :

| Techno citée dans l'offre | Fourchette médiane | Offres |
|---|---|---|
| Rust | 70 à 95 k€ | 23 |
| TypeScript | 62 à 75 k€ | 113 |
| Python | 60 à 80 k€ | 67 |
| React | 60 à 80 k€ | 98 |
| C++ | 55 à 71 k€ | 17 |
| Java | 55 à 70 k€ | 40 |
| Angular | 55 à 65 k€ | 23 |

Le langage n'explique pas tout. Les offres Rust viennent de 15 employeurs, et plus de la moitié demandent un senior ou un lead.

## Les grands groupes affichent moins

Au-dessus de 1 000 salariés, une offre sans niveau précisé affiche 47 à 55 k€ (26 offres), contre 50 à 63 k€ en dessous (153 offres).

À prendre avec prudence : seules 7 % des offres tech de ces groupes montrent un salaire, et le fixe ne dit rien des primes ni de l'intéressement.

## Si vous recrutez

- **Placez-vous dans la grille avant de chercher.** La moitié des offres de full-stack senior commencent à 60 k€ ou plus. À 55 k€, vous cherchez quelqu'un d'autre.
- **En dessous de la fourchette ? Changez d'abord le niveau.** Quelqu'un de moins expérimenté dont le code est déjà bon, ça existe : [un junior n'a que son code](/blog/juniors-only-have-their-code) pour le montrer.
- **Écrivez la fourchette dans l'offre et dans le premier message.** Quatre offres sur cinq ne la donnent pas, et [la loi pourrait bientôt l'imposer](/blog/transparence-salariale-offre-emploi).

La suite est dans [comment recruter un développeur](/blog/comment-recruter-un-developpeur). Pour commencer sur un de vos postes : [Trouver mon ingénieur](/try).

## Méthode et limites

- **Source.** Les offres publiées par les employeurs eux-mêmes en Île-de-France, vues en ligne entre le 4 octobre et le 22 décembre 2026. Stages, alternances, CDD, freelance, cabinets de recrutement et ESN sont exclus. Le même poste chez le même employeur compte une fois.
- **Salaire.** Lu dans le champ salaire de l'offre ou dans son texte, en euros, en fixe brut annuel quand l'offre le précise. Nous avons ensuite relu les offres une par une, pour retirer les doublons et corriger les montants mal lus.
- **Qui affiche un salaire.** Surtout des entreprises de moins de 1 000 salariés. Ces chiffres décrivent ce qui est affiché, pas tout le marché.
- **Poids des gros recruteurs.** En limitant chaque employeur à deux offres, les fourchettes générales par niveau bougent de 5 k€ au plus.
- **Recoupements.** L'offre d'un développeur full-stack qui travaille sur l'IA compte dans les deux lignes.
`,
  },
};

export default post;

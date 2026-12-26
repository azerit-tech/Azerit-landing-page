import type { Role, RoleText } from "../roles";

// The way in to all the role pages, for "cabinet de recrutement informatique
// à Paris" and "IT" (the French home keeps "tech", src/meta.ts). Postings by
// job: direct employers in Île-de-France whose text we have, Oct 4 to Dec 22,
// 2026 (the offers study); salaries: the salary page's.
const fr: RoleText = {
  title: "Cabinet de recrutement informatique et IT à Paris · Azerit",
  desc: "Cabinet de recrutement informatique et IT à Paris et en Île-de-France : développeurs, DevOps, data, IA, cybersécurité, ERP. Salaires, marché et méthode.",
  h1: ["Cabinet de recrutement ", "informatique", " à Paris."],
  lede: "Développeurs, data, DevOps, cybersécurité, ERP : nous recrutons en CDI les métiers de l'informatique, et rien d'autre. Dites-nous ce qui bloque, nous cherchons quelqu'un qui l'a déjà réglé ailleurs.",
  body: `
## Quel métier vous faut-il ?

Partez de ce qui se passe chez vous, pas de l'intitulé.

| Chez vous, en ce moment | Le métier |
|---|---|
| Les idées s'empilent, le produit avance lentement | [Développeur ou lead dev](/cabinet-recrutement-developpeur) |
| L'écran attend l'API, et l'API attend l'écran | [Développeur full-stack](/cabinet-recrutement-developpeur-full-stack) |
| Tout ralentit dès que les clients arrivent | [Développeur backend](/cabinet-recrutement-developpeur-backend) |
| Chaque mise en production fait peur | [DevOps ou SRE](/cabinet-recrutement-devops-sre) |
| Deux rapports donnent deux chiffres différents | [Data engineer](/cabinet-recrutement-data-engineer) |
| La démo d'IA plaît, mais aucun client ne s'en sert | [Ingénieur IA](/cabinet-recrutement-ingenieur-ia) |
| Votre logiciel doit tourner dans un appareil | [Ingénieur embarqué](/cabinet-recrutement-ingenieur-embarque) |
| Un client exige des preuves de votre sécurité | [Cybersécurité](/cabinet-recrutement-cybersecurite) |
| Personne ne sait qui a accès à quoi | [Administrateur Microsoft 365](/cabinet-recrutement-administrateur-microsoft-365) |
| L'ERP change, et l'activité ne peut pas s'arrêter | [Chef de projet ERP](/cabinet-recrutement-chef-de-projet-erp) |
| Il n'y a pas encore d'équipe technique | [Founding engineer](/cabinet-recrutement-founding-engineer) |
| L'équipe grandit, et personne ne tranche | [CTO](/cabinet-recrutement-cto) |

Vous hésitez entre deux lignes ? Racontez-nous le problème. Le métier se choisit au premier appel.

Un intitulé vous échappe ? Nos [fiches métier](/fiches-metier/) disent ce que chacun recouvre : [tech lead](/fiches-metier/tech-lead), [staff engineer](/fiches-metier/staff-engineer), [engineering manager](/fiches-metier/engineering-manager), [VP engineering](/fiches-metier/vp-engineering), [ingénieur QA](/fiches-metier/ingenieur-qa).

## Les salaires à Paris et en Île-de-France

| Métier | Niveau non précisé | Senior |
|---|---|---|
| Full-stack | 50 à 60 k€ | 60 à 75 k€ |
| Backend | trop peu d'offres | 64 à 75 k€ |
| DevOps, SRE, cloud | 51 à 66 k€ | 70 à 97 k€ |
| Ingénieur IA | 50 à 73 k€ | 70 à 83 k€ |
| Data engineer | 50 à 60 k€ | 63 à 83 k€ |

C'est le fixe brut annuel que les employeurs affichent : des fourchettes médianes, tirées de 449 offres lues fin 2026. Les leads, les technos et le net par mois sont dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

Pour la sécurité et les systèmes, trop peu d'offres montrent un montant. Michael Page donne, en région parisienne, 45 à 75 k€ pour un ingénieur cybersécurité et 36 à 55 k€ pour un administrateur systèmes et réseaux.

## Face à qui vous recrutez

| Métier | Offres d'employeurs lues en Île-de-France |
|---|---|
| Ingénieur IA | 596 |
| DevOps, SRE, cloud | 392 |
| Full-stack | 322 |
| Backend | 212 |
| Data engineer | 208 |
| Cybersécurité | 133 |
| Systèmes et réseaux | 73 |
| Embarqué | 68 |

C'était entre octobre et décembre 2026, et une offre peut compter dans deux métiers. S'y ajoutent celles des ESN et des cabinets, qui publient plus de la moitié des postes de [notre relevé](/blog/offres-emploi-tech-ile-de-france).

La moitié de ces annonces sont encore en ligne au bout de 57 jours. Les personnes que vous voudriez ont déjà un emploi : elles ne lisent pas les annonces, il faut aller leur parler.

## Cabinet, ESN ou recrutement direct ?

| Solution | Ce que vous obtenez | Quand la choisir |
|---|---|---|
| Cabinet spécialisé | Un salarié, chez vous | Le poste est durable, et difficile à juger |
| Cabinet généraliste | Un salarié, dans tous les métiers | Vous recrutez surtout hors de l'informatique |
| ESN | Le salarié d'une autre entreprise, en mission | Le besoin est court ou très urgent |
| Recrutement direct | Un salarié, sans honoraires | Quelqu'un chez vous sait juger, et a du temps |

Nous sommes sur la première ligne, et nous n'y sommes pas seuls : [treize cabinets comparés](/blog/cabinets-recrutement-tech-paris), avec leurs prix et leurs garanties.

## Comment nous cherchons

1. **Le problème.** Un appel, sans fiche de poste s'il le faut. Nous en sortons avec trois critères et une fourchette de salaire.
2. **La recherche.** Nous partons de ceux qui ont déjà fait ce travail. Pour un développeur, [nous lisons son code](/cabinet-recrutement-code-github). Pour un métier sans code public, nous jugeons les projets menés.
3. **L'approche.** Un message écrit pour chaque personne, puis un appel.
4. **La présentation.** Peu de monde : environ quatre personnes par poste sur nos six recherches de l'automne.

## Ce que nous ne faisons pas

- **Les missions et le freelance.** Nous recrutons des salariés, en CDI.
- **Les postes hors de l'informatique.** Vente, marketing, finance : d'autres le font mieux.
- **Le volume.** Pour quinze embauches en trois mois, prenez un recruteur à demeure.
`,
  faq: [
    [
      "Que fait un cabinet de recrutement informatique ?",
      "Il cherche pour vous des personnes qui ne répondent pas aux annonces, vérifie leur niveau et leur envie, puis vous présente les quelques-unes qui conviennent. Vous les recevez, vous choisissez, et vous signez le contrat de travail. La personne devient votre salariée, pas celle du cabinet.",
    ],
    [
      "Cabinet ou agence de recrutement informatique : quelle différence ?",
      "Le plus souvent, aucune : les deux mots désignent le même métier. « Agence » fait parfois penser à l'intérim, où la personne reste salariée de l'agence pendant sa mission. Nous n'en faisons pas : vous embauchez la personne en CDI, chez vous.",
    ],
    [
      "Cabinet de recrutement IT ou informatique : c'est la même chose ?",
      "Oui. « IT » est le mot anglais, « informatique » le mot français, et les deux couvrent les mêmes métiers : développement, données, infrastructure, sécurité, logiciels de gestion. « Tech » se dit plutôt dans les startups, pour les équipes qui construisent un logiciel. Nous recrutons les deux : l'équipe qui construit le logiciel, et celle qui fait tourner l'informatique de l'entreprise.",
    ],
    [
      "Combien coûte un cabinet de recrutement informatique à Paris ?",
      "Le plus souvent, entre 20 et 25 % du salaire brut annuel de la personne recrutée. Certains cabinets affichent un montant fixe. Chez nous, c'est 20 % du fixe : la moitié à l'arrivée de la personne, l'autre à la fin de sa période d'essai si elle est encore là.",
    ],
    [
      "Combien de temps prend un recrutement en informatique ?",
      "Comptez douze semaines en moyenne pour un cadre, d'après l'étude 2026 de l'Apec, puis le préavis : souvent trois mois. Pour gagner du temps, réservez les créneaux d'entretien avant de lancer la recherche, et décidez à l'avance qui a le dernier mot.",
    ],
    [
      "Recrutez-vous seulement à Paris ?",
      "Nous recrutons dans toute l'Île-de-France, et en région pour certains postes. Dites-nous dès le départ combien de jours se passent sur place, et où. Une annonce sur deux ne dit rien du télétravail : la vôtre se remarquera.",
    ],
    [
      "Nous sommes une PME sans service informatique. Pouvez-vous nous aider ?",
      "Oui. Un premier administrateur Microsoft 365 ou un chef de projet ERP arrive souvent dans une entreprise où personne ne parle son langage. Nous vous aidons à décrire le travail avec vos mots, et nous jugeons pour vous la partie technique.",
    ],
    [
      "Faut-il un cabinet spécialisé ou généraliste ?",
      "Demandez-leur ce qui distingue deux candidats au même CV. Si la réponse parle de technique, vous avez trouvé un spécialiste. Un généraliste reste un bon choix quand l'informatique n'est qu'une petite partie de vos embauches.",
    ],
  ],
};

// "IT" where the French page says "informatique": the word English buyers
// type, four times more than "tech" (Google Trends, 2026-12-24). The English
// home has neither "IT" nor "recruitment agency" in its title.
const en: RoleText = {
  title: "IT Recruitment Agency in Paris, France · Azerit",
  desc: "IT recruitment agency in Paris, France, for permanent hires: developers, DevOps, data, AI, cybersecurity, ERP. Salaries, market and method.",
  h1: ["", "IT recruitment", " agency in Paris, France."],
  lede: "Developers, data, DevOps, cybersecurity, ERP: we recruit IT people on permanent contracts, and nothing else. Tell us what is stuck, and we look for someone who has already fixed it elsewhere.",
  body: `
## Which role do you need?

Start from what is happening in your company, not from a job title.

| In your company, right now | The role |
|---|---|
| Ideas pile up, the product moves slowly | [Developer or lead dev](/cabinet-recrutement-developpeur) |
| The screen waits for the API, and the API waits for the screen | [Full-stack developer](/cabinet-recrutement-developpeur-full-stack) |
| Everything slows down as soon as customers arrive | [Backend developer](/cabinet-recrutement-developpeur-backend) |
| Every release is a scare | [DevOps or SRE](/cabinet-recrutement-devops-sre) |
| Two reports give two different figures | [Data engineer](/cabinet-recrutement-data-engineer) |
| The AI demo impresses, but no customer uses it | [AI engineer](/cabinet-recrutement-ingenieur-ia) |
| Your software has to run inside a device | [Embedded engineer](/cabinet-recrutement-ingenieur-embarque) |
| A customer demands proof of your security | [Cybersecurity](/cabinet-recrutement-cybersecurite) |
| Nobody knows who has access to what | [Microsoft 365 administrator](/cabinet-recrutement-administrateur-microsoft-365) |
| The ERP is changing, and the business cannot stop | [ERP project manager](/cabinet-recrutement-chef-de-projet-erp) |
| There is no technical team yet | [Founding engineer](/cabinet-recrutement-founding-engineer) |
| The team is growing, and nobody makes the calls | [CTO](/cabinet-recrutement-cto) |

Torn between two lines? Tell us the problem. The role gets chosen on the first call.

Not sure what a title means? Our [job descriptions](/fiches-metier/) say what each one covers: [tech lead](/fiches-metier/tech-lead), [staff engineer](/fiches-metier/staff-engineer), [engineering manager](/fiches-metier/engineering-manager), [VP engineering](/fiches-metier/vp-engineering), [QA engineer](/fiches-metier/ingenieur-qa).

## Salaries in Paris and the Paris region

| Role | No level stated | Senior |
|---|---|---|
| Full-stack | €50k to €60k | €60k to €75k |
| Backend | too few postings | €64k to €75k |
| DevOps, SRE, cloud | €51k to €66k | €70k to €97k |
| AI engineer | €50k to €73k | €70k to €83k |
| Data engineer | €50k to €60k | €63k to €83k |

This is the gross annual fixed pay that employers display: median ranges, drawn from 449 postings read in late 2026. Leads, technologies and monthly net pay are in [tech salaries in Paris](/blog/salaire-informatique-paris).

For security and systems, too few postings show an amount. Michael Page gives, for the Paris region, €45k to €75k for a cybersecurity engineer and €36k to €55k for a systems and network administrator.

## Who you are hiring against

| Role | Employer postings read in the Paris region |
|---|---|
| AI engineer | 596 |
| DevOps, SRE, cloud | 392 |
| Full-stack | 322 |
| Backend | 212 |
| Data engineer | 208 |
| Cybersecurity | 133 |
| Systems and networks | 73 |
| Embedded | 68 |

That was between October and December 2026, and one posting can count in two roles. On top come those of IT services firms (ESN, in French) and of agencies, which publish more than half of the jobs in [our survey](/blog/offres-emploi-tech-ile-de-france).

Half of these postings are still online after 57 days. The people you would want already have a job: they do not read postings, someone has to go and talk to them.

## Agency, IT services firm or hiring on your own?

| Option | What you get | When to choose it |
|---|---|---|
| Specialist agency | An employee of your own | The job is there to last, and hard to judge |
| Generalist agency | An employee, in any line of work | You mostly hire outside IT |
| IT services firm (ESN) | Another company's employee, on assignment | The need is short or very urgent |
| Hiring on your own | An employee, with no fee | Someone on your side can judge, and has the time |

We are on the first line, and we are not alone there: [thirteen agencies compared](/blog/cabinets-recrutement-tech-paris), with their prices and their guarantees.

## How we search

1. **The problem.** One call, without a job description if need be. We come out of it with three criteria and a salary range.
2. **The search.** We start from those who have already done this work. For a developer, [we read their code](/cabinet-recrutement-code-github). For a role with no public code, we judge the projects they have led.
3. **The approach.** A message written for each person, then a call.
4. **The introduction.** Few people: about four per role across our six searches this autumn.

## What we do not do

- **Contract work and freelancing.** We recruit employees, on permanent contracts (CDI, in France).
- **Jobs outside IT.** Sales, marketing, finance: others do it better.
- **Volume.** For fifteen hires in three months, take on an in-house recruiter.
`,
  faq: [
    [
      "What does an IT recruitment agency do?",
      "It looks, on your behalf, for people who do not answer job postings, checks their level and their interest, then introduces the few who fit. You meet them, you choose, and you sign the employment contract. The person becomes your employee, not the agency's.",
    ],
    [
      "Recruitment agency or staffing agency: what is the difference?",
      "The two often mean the same job. A staffing agency can also mean temporary work, where the person remains the agency's employee during the assignment. We do not do that: you hire the person yourself, on a permanent contract.",
    ],
    [
      "IT recruitment agency or tech recruitment agency: is it the same thing?",
      "Yes. IT, which the French call informatique, covers development, data, infrastructure, security and business software. Tech is the word startups use, for the teams that build a piece of software. We recruit both: the team that builds the software, and the one that runs the company's IT.",
    ],
    [
      "How much does an IT recruitment agency cost in Paris?",
      "Most often, between 20 and 25% of the gross annual salary of the person hired. Some agencies display a flat amount. With us, it is 20% of fixed pay: half when the person starts, the other half at the end of their trial period if they are still there.",
    ],
    [
      "How long does it take to hire in IT in France?",
      "Allow twelve weeks on average for an engineer or manager-level hire, according to the 2026 study by Apec, France's executive employment agency, then the notice period: often three months. To save time, book the interview slots before you start the search, and decide in advance who has the final say.",
    ],
    [
      "Do you only recruit in Paris?",
      "We recruit across the Paris region, and elsewhere in France for some roles. Tell us from the start how many days are spent on site, and where. One posting in two says nothing about remote work: yours will stand out.",
    ],
    [
      "We are an SME with no IT department. Can you help us?",
      "Yes. A first Microsoft 365 administrator or ERP project manager often joins a company where nobody speaks their language. We help you describe the work in your own words, and we judge the technical side for you.",
    ],
    [
      "Should we choose a specialist or a generalist agency?",
      "Ask them what separates two candidates with the same CV. If the answer is about technology, you have found a specialist. A generalist remains a good choice when IT is only a small share of your hires.",
    ],
  ],
};

const role: Role = { slug: "cabinet-recrutement-informatique-paris", fr, en };

export default role;

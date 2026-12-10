import type { Post } from "../posts";

const post: Post = {
  slug: "delai-recrutement-developpeur",
  date: "2026-12-10",
  author: "Jacques Mougeot",
  category: "sourcing",
  cover: {
    figure: { en: "≈ 6 months", fr: "≈ 6 mois" },
    caption: {
      en: "from opening the role to a senior developer's first day in France",
      fr: "entre l'ouverture du poste et l'arrivée d'un développeur cadre",
    },
  },
  sources: [
    {
      url: "https://www.banquedesterritoires.fr/sites/default/files/2026-05/210526%20-%20Etude%20Apec%20-%20Pratiques%20de%20recrutement%202026.pdf",
      en: "Apec, Pratiques de recrutement de cadres 2026 (survey of 1,150 French companies, May 2026)",
      fr: "Apec, Pratiques de recrutement de cadres 2026 (enquête auprès de 1 150 entreprises, mai 2026)",
    },
    {
      url: "https://www.ashbyhq.com/talent-trends-report/reports/recruiting-operations-benchmarks-talent-trends?view=full",
      en: "Ashby, Recruiting Operations Benchmarks, Talent Trends Report 2026",
      fr: "Ashby, Recruiting Operations Benchmarks, Talent Trends Report 2026",
    },
    {
      url: "https://code.travail.gouv.fr/contribution/1486-quelle-est-la-duree-du-preavis-en-cas-de-demission",
      en: "Code du travail numérique: resignation notice under the Syntec agreement (IDCC 1486)",
      fr: "Code du travail numérique : durée du préavis de démission, convention Syntec (IDCC 1486)",
    },
  ],
  fr: {
    title: "Combien de temps pour recruter un développeur ? Les vrais délais",
    description:
      "12 semaines pour recruter un cadre, puis jusqu'à 3 mois de préavis : près de 6 mois pour un développeur. Les délais étape par étape, et comment les réduire.",
    body: `
Réponse courte : pour un développeur confirmé en France, comptez environ trois mois pour signer, puis jusqu'à trois mois de préavis. Près de six mois entre le jour où vous ouvrez le poste et son premier commit chez vous.

La plupart des entreprises ne se trompent pas sur les trois premiers mois. Elles se trompent sur les trois suivants, qu'elles découvrent le jour où le candidat dit oui.

Voici d'où viennent ces chiffres, où passe le temps, et ce qu'on peut vraiment raccourcir. Avec, en plus des études, ce qu'on mesure sur nos propres recherches.

## Le délai moyen : 12 semaines, puis le préavis

L'Apec interroge chaque année plus de mille entreprises sur leurs recrutements de cadres. Dans son étude 2026, la durée moyenne du dernier recrutement de cadre est de **12 semaines**. Elle était de 9 semaines en 2020, et ne baisse plus depuis deux ans, alors même que les entreprises disent avoir moins de difficultés à recruter.

Pour les postes tech, les données d'Ashby (un logiciel de recrutement, 54 millions de candidatures analysées entre 2021 et 2026, pas seulement en France) vont dans le même sens : **75 jours** en médiane entre l'ouverture d'un poste technique et la première embauche, contre 60 jours pour un poste business. Tous métiers confondus, un poste senior prend 71 jours, un poste junior 52.

Ces deux chiffres s'arrêtent au recrutement. Ils ne comptent pas l'arrivée. Or un développeur que vous recrutez a presque toujours un emploi, et donc un préavis à faire.

Douze semaines pour signer, treize semaines de préavis pour un cadre : on arrive à six mois.

## Étape par étape

**1. Le sourcing : l'étape la plus longue, et la moins visible**

Ashby mesure environ **18 jours** entre le premier entretien et le dernier pour un poste technique. Sur 75 jours, il en reste donc plus de 50 qui ne sont pas des entretiens : trouver les candidats, les présélectionner, faire l'offre.

C'est là que tout se joue, et c'est là qu'on attend le plus. Selon l'Apec, l'offre d'emploi reste le canal le plus utilisé pour recruter un cadre (84 % des entreprises). Et parmi les entreprises qui ont eu du mal à recruter, 75 % citent le décalage entre les candidatures reçues et le profil cherché, 73 % le manque de candidatures. On publie, on attend, on trie des CV qui ne collent pas, on republie.

L'approche directe va plus vite, mais elle a un coût en volume qu'on sous-estime. Nos chiffres, sur six postes tech que nous menons pour des clients depuis octobre 2026 :

- 1 390 profils retenus après lecture de leur parcours et, quand il existe, de leur code, soit environ 230 par poste ;
- 1 141 personnes contactées ;
- 215 réponses, soit 19 %, refus compris ;
- 53 appels de qualification ;
- 25 candidats présentés au client.

Il faut donc contacter environ 46 développeurs bien choisis pour en présenter un. Et contacter n'est pas répondre : sur les réponses dont on connaît la date exacte du premier contact, la moitié arrive en moins de 3 jours, mais 14 % mettent plus de deux semaines. Et près de 4 réponses sur 10 ne viennent qu'après une relance. Une recherche menée sérieusement, c'est plusieurs semaines de messages et de relances avant d'avoir ses premiers appels.

Comment raccourcir : écrire à des gens dont vous avez lu le travail, pas à des intitulés de poste. Un message qui part de ce que la personne a construit obtient des réponses ([on a détaillé comment l'écrire ici](/blog/first-email-engineers-answer)). Et chercher là où le travail est visible, souvent GitHub plus que LinkedIn ([la méthode pas à pas](/blog/how-to-source-engineers-on-github)).

**2. Les entretiens : 18 jours, surtout des trous**

Trois ou quatre entretiens d'une heure ne prennent pas 18 jours. Ce sont les agendas qui les prennent. Ashby le dit sans détour : le vrai goulot n'est pas le temps de caler un créneau, c'est le délai avant le premier créneau libre.

Comment raccourcir :

- bloquer à l'avance des créneaux d'entretien dans l'agenda de chaque personne du jury ;
- caser toutes les étapes dans la même semaine quand c'est possible ;
- décider dans les 48 heures après le dernier entretien, et le dire au candidat ;
- supprimer l'étape qui ne vous a jamais fait changer d'avis.

Un bon développeur en recherche active a d'autres processus en cours. Chaque semaine d'attente est une semaine où quelqu'un d'autre lui fait une offre.

**3. L'offre : rapide, sauf quand elle est refusée**

Faire une offre prend quelques jours. Ce qui coûte cher, c'est le refus : tout recommence. Dans les données d'Ashby, un candidat tech approché directement accepte l'offre dans **76 %** des cas. Un sur quatre dit non à la fin.

Comment raccourcir : parler salaire au premier appel, pas au dernier. Avoir la fourchette validée avant d'ouvrir le poste. Une offre qui arrive sans surprise se signe vite.

**4. Le préavis : de 1 à 3 mois, fixé par la convention**

En France, la durée du préavis de démission est fixée par la convention collective du salarié, ou par son contrat. Beaucoup de développeurs relèvent de la convention Syntec (bureaux d'études, conseil, éditeurs de logiciels). Les durées y sont les suivantes :

- ingénieurs et cadres : **3 mois** ;
- ETAM : 1 mois avec moins de 2 ans d'ancienneté, 2 mois au-delà, et 2 mois dans tous les cas aux coefficients 400, 450 et 500.

L'employeur et le salarié peuvent se mettre d'accord sur un préavis plus court. Mais c'est un accord : l'employeur actuel peut refuser, et pour un bon développeur qu'il perd, il a toutes les raisons de le garder jusqu'au bout.

Comment raccourcir : demander dès le premier appel la convention, le statut et le préavis du candidat. Proposer une date d'arrivée réaliste plutôt qu'une date idéale. Et pendant ces trois mois, rester en contact : l'inviter à un déjeuner d'équipe, lui envoyer l'accès au dépôt, lui montrer la roadmap. Un candidat qui signe puis disparaît trois mois est un candidat que son employeur peut retenir.

## Où on perd vraiment du temps

En résumé, quatre trous, toujours les mêmes :

1. Attendre que les bonnes candidatures arrivent sur une annonce.
2. Laisser une à deux semaines entre deux entretiens.
3. Découvrir l'écart de salaire au moment de l'offre.
4. Apprendre le préavis de trois mois le jour de la signature.

Aucun de ces trous n'est technique. Ce sont des décisions qu'on peut prendre avant d'ouvrir le poste.

## Ce qu'il faut anticiper

Si vous avez besoin de quelqu'un en production en juin, il faut commencer à chercher en décembre. Ça paraît excessif tant qu'on n'a pas fait le calcul : 12 semaines plus 3 mois de préavis.

Et le coût de ce délai n'est pas le même pour tout le monde. Dans une équipe de trente, un poste vide se dilue. Dans une équipe de six, c'est un sixième de la capacité qui manque pendant six mois. C'est le point qu'on faisait à propos [des six ingénieurs d'AWS](/blog/six-engineers-76-days) : plus l'équipe est petite, plus chaque recrutement pèse, et plus son délai pèse aussi.

Concrètement, avant d'ouvrir un poste :

- écrire ce que la personne va construire dans ses six premiers mois, pas une liste de technologies ;
- valider la fourchette de salaire ;
- fixer le jury et ses créneaux ;
- compter le préavis dans la date d'arrivée.

## Ce qu'on fait chez Azerit

Le sourcing, l'étape la plus longue, c'est celle qu'on prend en charge. On cherche sur GitHub les développeurs qui ont déjà construit ce dont vous avez besoin, on lit leur code, on leur écrit à propos de leur travail, et vous rencontrez des gens déjà intéressés par votre poste. Vous payez quand vous recrutez, rien avant. [Voir comment on facture](/pricing).
`,
  },
  en: {
    title: "How long does it take to hire a developer in France? The real timeline",
    description:
      "12 weeks to hire a senior employee, then up to 3 months of notice: plan on close to 6 months for a developer in France. The timeline step by step, and how to cut it.",
    body: `
Short answer: for an experienced developer in France, count about three months to sign, then up to three months of notice. Close to six months between the day you open the role and their first commit with you.

Most companies get the first three months right. They get the next three wrong, and find out about them the day the candidate says yes.

Here is where those numbers come from, where the time goes, and what you can actually cut. With, on top of the studies, what we measure on our own searches.

## The average: 12 weeks, then the notice period

Every year, Apec (France's executive employment agency) surveys more than a thousand companies about how they hire "cadres", the French status most experienced developers have. In its 2026 study, the average duration of the last cadre hire is **12 weeks**. It was 9 weeks in 2020, and it hasn't come down for two years, even though companies say hiring has become less difficult.

For technical roles, data from Ashby (a recruiting software company, 54 million applications analysed between 2021 and 2026, not only in France) points the same way: a median of **75 days** between opening a technical role and the first hire, against 60 days for a business role. Across all functions, a senior role takes 71 days, a junior one 52.

Both figures stop at the hire. They don't count the arrival. And a developer you hire almost always has a job, so a notice period to serve.

Twelve weeks to sign, thirteen weeks of notice for a cadre: that makes six months.

## Step by step

**1. Sourcing: the longest step, and the least visible**

Ashby measures about **18 days** between the first and the last interview for a technical role. Out of 75 days, that leaves more than 50 that aren't interviews: finding candidates, screening them, making the offer.

That's where everything is decided, and that's where most of the waiting happens. According to Apec, the job posting is still the most used channel to hire a cadre (84% of companies). And among companies that struggled to hire, 75% cite the gap between the applications received and the profile they wanted, 73% a lack of applications. You post, you wait, you sort CVs that don't fit, you post again.

Direct outreach is faster, but its cost in volume is underestimated. Our numbers, on six tech roles we have been running for clients since October 2026:

- 1,390 profiles shortlisted after reading their background and, when there is one, their code, about 230 per role;
- 1,141 people contacted;
- 215 replies, 19%, refusals included;
- 53 screening calls;
- 25 candidates introduced to the client.

So you need to contact about 46 well-chosen developers to introduce one. And contacting isn't hearing back: among the replies where we know the exact date of first contact, half come within 3 days, but 14% take more than two weeks. And close to 4 replies in 10 only come after a follow-up. A search done properly is several weeks of messages and follow-ups before the first calls.

How to cut it: write to people whose work you have read, not to job titles. A message that starts from what the person built gets replies ([we detailed how to write it here](/blog/first-email-engineers-answer)). And search where the work is visible, often GitHub more than LinkedIn ([the step-by-step method](/blog/how-to-source-engineers-on-github)).

**2. Interviews: 18 days, mostly gaps**

Three or four one-hour interviews don't take 18 days. Calendars do. Ashby says it plainly: the real bottleneck isn't the time it takes to book a slot, it's the wait before the first free slot.

How to cut it:

- block interview slots in advance in the calendar of everyone on the panel;
- fit every stage into the same week when you can;
- decide within 48 hours of the last interview, and tell the candidate;
- drop the stage that has never changed your mind.

A good developer who is actively looking has other processes running. Every week of waiting is a week in which someone else makes them an offer.

**3. The offer: quick, unless it's turned down**

Making an offer takes a few days. What's expensive is a refusal: everything starts over. In Ashby's data, a tech candidate who was sourced directly accepts the offer **76%** of the time. One in four says no at the end.

How to cut it: talk salary on the first call, not the last. Have the range approved before opening the role. An offer with no surprises gets signed fast.

**4. Notice: 1 to 3 months, set by the collective agreement**

In France, the notice period for a resignation is set by the employee's collective agreement, or by their contract. Many developers fall under the Syntec agreement (engineering firms, consulting, software publishers). Its durations are:

- engineers and cadres: **3 months**;
- ETAM (technicians and supervisors): 1 month with under 2 years of seniority, 2 months beyond, and 2 months in all cases at coefficients 400, 450 and 500.

The employer and the employee can agree on a shorter notice. But it's an agreement: the current employer can refuse, and when it's losing a good developer, it has every reason to keep them until the end.

How to cut it: ask on the first call for the candidate's collective agreement, status and notice. Offer a realistic start date rather than an ideal one. And during those three months, stay in touch: invite them to a team lunch, give them access to the repository, show them the roadmap. A candidate who signs and then disappears for three months is a candidate their employer can win back.

## Where the time really goes

In short, four gaps, always the same:

1. Waiting for the right applications to come in on a job posting.
2. Leaving one or two weeks between two interviews.
3. Discovering the salary gap at offer time.
4. Learning about the three-month notice on signing day.

None of these gaps is technical. They are decisions you can make before opening the role.

## What to plan for

If you need someone in production in June, you need to start looking in December. It sounds excessive until you do the maths: 12 weeks plus 3 months of notice.

And the cost of that delay isn't the same for everyone. In a team of thirty, an empty seat gets diluted. In a team of six, a sixth of the capacity is missing for six months. It's the point we made about [AWS's six engineers](/blog/six-engineers-76-days): the smaller the team, the more each hire weighs, and the more its delay weighs too.

In practice, before opening a role:

- write down what the person will build in their first six months, not a list of technologies;
- get the salary range approved;
- set the panel and its slots;
- count the notice period in the start date.

## What we do at Azerit

Sourcing, the longest step, is the one we take on. We search GitHub for the developers who have already built what you need, we read their code, we write to them about their work, and you meet people who are already interested in your role. You pay when you hire, nothing before. [See how we charge](/pricing).
`,
  },
};

export default post;

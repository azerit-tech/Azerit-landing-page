import type { Role, RoleText } from "../roles";

const fr: RoleText = {
  title: "Cabinet de recrutement data engineer à Paris · Azerit",
  desc: "Cabinet de recrutement data à Paris : data engineers et analytics engineers. Nous lisons leurs pipelines avant de vous les présenter. Honoraires au succès.",
  h1: ["Cabinet de recrutement de ", "data engineers", " à Paris."],
  lede: "Derrière « data », il y a plusieurs métiers. Nous cherchons celui dont vous avez besoin, et nous lisons le code avant de vous présenter quelqu'un.",
  body: `
## Quel profil data vous faut-il ?

Partez de ce qui ne va pas aujourd'hui. Le titre vient après.

| Ce que vous entendez au bureau | Le métier à recruter |
|---|---|
| « Les chiffres d'hier ne sont pas arrivés » | Data engineer |
| « La finance et le marketing n'ont pas le même chiffre d'affaires » | Analytics engineer |
| « La facture de l'entrepôt a doublé, et tout le monde a accès à tout » | Data engineer orienté plateforme |
| « Il nous faudrait un tableau de bord » | Data analyst |
| « Nous voulons prévoir quels clients vont partir » | Data scientist ou ingénieur machine learning |

Voici ce que chacun doit savoir faire :

- **Le data engineer** amène les données jusqu'à l'entrepôt, la base où vous les réunissez, à l'heure et complètes. Il doit savoir relancer un chargement raté sans créer de doublons, et être prévenu avant vous quand une source change.
- **L'analytics engineer** en fait des tables propres et testées, que vos équipes utilisent seules. Il doit savoir écrire du SQL lisible, et mettre deux services d'accord sur une définition.
- **Le data engineer orienté plateforme** tient le socle : droits d'accès, coûts, environnements de test. C'est un métier proche de l'infrastructure.

Dans une petite équipe, les deux premiers rôles reviennent souvent à la même personne. Il faut alors savoir lequel compte vraiment : nous le tranchons avec vous au premier appel.

## Ce que disent les offres

[Notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france) compte 208 offres de data engineer que nous avons lues en entier, chez 163 employeurs d'Île-de-France.

- **L'expérience.** 97 offres la chiffrent, avec 5 ans en médiane : 50 demandent cinq ans ou plus, 30 trois ou quatre ans, 17 deux ans ou moins.
- **L'anglais.** Une annonce sur trois environ est rédigée en anglais (32 %).
- **Le télétravail.** Deux jours par semaine dans 20 offres, sur les 27 qui donnent un nombre.
- **L'astreinte.** 3 % seulement en parlent. Si vos chargements tournent la nuit et que les chiffres sont attendus à 8 heures, dites qui se lève quand ils échouent.

## Le salaire d'un data engineer à Paris

Nous avons relevé le salaire de 29 de ces offres. En fixe brut annuel, en milliers d'euros :

| Niveau dans le titre | Data engineer | Tous métiers tech |
|---|---|---|
| Non précisé | 50 à 60 | 50 à 60 |
| Senior | 63 à 83 | 63 à 80 |
| Lead | trop peu d'offres | 70 à 88 |

Un data engineer se paie donc comme un développeur. Michael Page, qui le range avec le data scientist, donne 45 k€ en bas, 59 k€ en moyenne et 80 k€ en haut pour la région parisienne (grille 2027). Les autres métiers et la conversion en net : [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

## Des ingénieurs que la recherche habituelle ne voit pas

Sur un poste data à Paris, nous avons trouvé 1 244 comptes GitHub à partir des mots du métier. 1 018 d'entre eux échappaient à la recherche classique, par ville et par langage.

Le métier repose sur des outils dont le code est public : Airflow, dbt, Spark, Dagster, Kafka, DuckDB. Ceux qui s'en servent tous les jours y laissent parfois un correctif, un connecteur, un adaptateur. C'est là que nous cherchons.

## Ce que nous vérifions, et comment

- **Une contribution acceptée** dans un outil qu'ils utilisent au travail : elle a été relue par ceux qui le maintiennent.
- **Le problème qu'elle règle.** Relancer un chargement interrompu, ne prendre que les nouveautés, encaisser une colonne qui change de nom : c'est le quotidien du métier.
- **La réaction à une mauvaise source.** Nous cherchons le contrôle qui arrête tout quand un fichier arrive à moitié vide. Quand les données sont bonnes, n'importe quel pipeline (la suite d'étapes qui les transporte) a l'air de marcher.
- **L'échelle.** Dix tables rechargées chaque nuit et un flux d'événements continu sont deux métiers. Nous demandons les volumes, la fréquence et le nombre de sources.
- **Ce qu'ils portaient seuls.** Avoir utilisé une plateforme montée par d'autres n'est pas l'avoir montée. Nous posons la question directement.

Beaucoup n'ont rien de public : leurs pipelines appartiennent à leur employeur. Pour eux, le parcours et l'échange font le travail.

## Les erreurs qui font échouer la recherche

- **Promettre du neuf quand il faut reprendre l'ancien.** Des scripts sans tests et un auteur parti : cela se dit au premier échange. Certains aiment remettre en ordre. Ceux qui l'apprennent en arrivant repartent.
- **Chercher un spécialiste du très gros volume.** Si vos données tiennent dans un entrepôt du marché, un ingénieur solide en SQL et en Python vous sera plus utile qu'un expert de Spark.
- **Ne pas dire qui décide.** Sans responsable pour trancher les priorités, votre recrue passera ses journées à sortir des chiffres pour chaque service.
- **Recruter « pour préparer l'IA », sans projet d'IA.** Nommez le premier usage : l'ingénieur saura quelles données amener d'abord.
- **Changer les critères après trois candidats.** Fixez avant de commencer ce qui est obligatoire et ce qui s'apprend sur place.

## Comment ça se passe

1. **Un premier appel.** D'où viennent vos données, qui s'en sert, et ce qui tombe en panne.
2. **La recherche.** Nous partons des outils proches des vôtres, puis des gens qui les corrigent.
3. **Le contact.** Chacun reçoit un message écrit pour lui, qui part de son travail et arrive à votre problème.
4. **La présentation.** Le candidat sait déjà dans quel état sont vos données, et il veut vous rencontrer.

Vous signez un CDI avec l'ingénieur, à Paris ou autour. Un honoraire à l'embauche, et rien à payer avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Recruter un data engineer](/blog/recruter-un-data-engineer) : salaire à Paris, délais, erreurs fréquentes.
- [Sourcer des développeurs sur GitHub](/blog/how-to-source-engineers-on-github), la méthode complète.
- [Cabinet de recrutement ingénieur IA](/cabinet-recrutement-ingenieur-ia), si le sujet est la prédiction ou les modèles de langage.
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Data engineer ou data analyst : par qui commencer ?",
      "Par le data analyst si vos données sont déjà réunies et justes, et qu'il manque quelqu'un pour les lire. Par le data engineer si chacun exporte des fichiers à la main ou si les chiffres arrivent en retard. Un analyste sans données fiables passe son temps à les réparer.",
    ],
    [
      "Un développeur backend peut-il faire le travail ?",
      "Au début, oui. Quelques sources, un entrepôt du marché et un chargement par nuit restent à sa portée. Recrutez quand il y passe plus de temps que sur votre produit, ou quand une erreur dans les chiffres vous fait prendre une mauvaise décision.",
    ],
    [
      "Le candidat doit-il connaître exactement nos outils ?",
      "Non, sauf si vous n'avez personne pour l'accompagner et très peu de temps. Passer d'Airflow à Dagster, ou de BigQuery à Snowflake, s'apprend sur le poste. Nous cherchons d'abord des gens qui ont réglé le même problème que vous, avec des volumes comparables.",
    ],
    [
      "Un data engineer peut-il travailler entièrement à distance ?",
      "Le métier s'y prête : tout se passe dans le code et dans l'entrepôt. Les offres proposent pourtant le plus souvent deux jours par semaine. Si vous acceptez davantage, écrivez-le dès l'annonce. Prévoyez seulement des moments avec les équipes qui utilisent les données, surtout les premiers mois.",
    ],
    [
      "Comment évaluer un data engineer si personne chez nous n'est du métier ?",
      "Demandez-lui de raconter un chargement qui a échoué : comment il l'a su, ce qu'il a fait, ce qui a changé ensuite. Une réponse précise se reconnaît sans être technique. De notre côté, nous vous disons ce que nous avons lu dans son code et ce qui reste à vérifier.",
    ],
    [
      "Que payons-nous si la recherche n'aboutit pas ?",
      "Rien. L'honoraire, 20 % du salaire annuel, est facturé seulement à l'embauche. Il n'y a ni acompte pour démarrer, ni abonnement. Vous pouvez aussi continuer à chercher de votre côté pendant ce temps : nous ne demandons pas d'exclusivité.",
    ],
  ],
};

const en: RoleText = {
  title: "Data Engineer Recruitment Agency in Paris, France · Azerit",
  desc: "Data engineer recruitment agency in Paris, France, for data and analytics engineers. We read their pipelines before we introduce them. No hire, no fee.",
  h1: ["", "Data engineer", " recruitment agency in Paris."],
  lede: "Behind the word data, there are several jobs. We look for the one you need, and we read the code before we introduce anyone to you.",
  body: `
## Which data role do you need?

Start from what is going wrong today. The job title comes after.

| What you hear in the office | The role to hire |
|---|---|
| "Yesterday's figures have not arrived" | Data engineer |
| "Finance and marketing do not have the same revenue figure" | Analytics engineer |
| "The data warehouse bill has doubled, and everyone has access to everything" | Platform-focused data engineer |
| "We could do with a dashboard" | Data analyst |
| "We want to predict which customers are going to leave" | Data scientist or machine learning engineer |

Here is what each one must be able to do:

- **The data engineer** brings the data to the warehouse, the database where you gather it, on time and complete. They must know how to rerun a failed load without creating duplicates, and be warned before you are when a source changes.
- **The analytics engineer** turns it into clean, tested tables that your teams use on their own. They must know how to write readable SQL, and get two departments to agree on one definition.
- **The platform-focused data engineer** looks after the foundation: access rights, costs, test environments. It is a job close to infrastructure.

In a small team, the first two roles often fall to the same person. You then need to know which one really matters: we settle it with you on the first call.

## What the postings say

[Our late 2026 survey](/blog/offres-emploi-tech-ile-de-france) counts 208 data engineer postings that we read in full, from 163 employers in the Paris region.

- **Experience.** 97 postings put a number on it, with a median of 5 years: 50 ask for five years or more, 30 for three or four years, 17 for two years or less.
- **English.** About one posting in three is written in English (32%).
- **Remote work.** Two days a week in 20 postings, out of the 27 that give a number.
- **On-call duty.** Only 3% mention it. If your loads run at night and the figures are expected at 8 am, say who gets up when they fail.

## The salary of a data engineer in Paris

We noted the salary in 29 of these postings. In gross annual fixed pay:

| Level in the title | Data engineer | All tech roles |
|---|---|---|
| Not stated | €50k to €60k | €50k to €60k |
| Senior | €63k to €83k | €63k to €80k |
| Lead | too few postings | €70k to €88k |

So a data engineer is paid like a developer. Michael Page, which groups the role with the data scientist, gives €45k at the low end, €59k on average and €80k at the high end for the Paris region (2027 salary grid). The other roles and the conversion to net pay: [tech salaries in Paris](/blog/salaire-informatique-paris).

## Engineers the usual search does not see

For one data role in Paris, we found 1,244 GitHub accounts starting from the words of the job. 1,018 of them were missed by the standard search, by city and by programming language.

The job relies on tools whose code is public: Airflow, dbt, Spark, Dagster, Kafka, DuckDB. Those who use them every day sometimes leave a fix, a connector or an adapter there. That is where we look.

## What we check, and how

- **An accepted contribution** to a tool they use at work: it was reviewed by the people who maintain it.
- **The problem it solves.** Restarting an interrupted load, picking up only what is new, coping with a column that changes name: this is the daily work of the job.
- **The reaction to a bad source.** We look for the check that stops everything when a file arrives half empty. When the data is good, any pipeline (the series of steps that carries it) looks as if it works.
- **Scale.** Ten tables reloaded every night and a continuous stream of events are two different jobs. We ask for the volumes, the frequency and the number of sources.
- **What they carried alone.** Having used a platform that others built is not the same as having built it. We ask the question directly.

Many have nothing public: their pipelines belong to their employer. For them, the career path and the conversation do the work.

## The mistakes that make the search fail

- **Promising something new when the job is to take over something old.** Scripts without tests and an author who has left: say so in the first conversation. Some people like putting things back in order. Those who find out when they arrive leave again.
- **Looking for a specialist in very large volumes.** If your data fits in an off-the-shelf warehouse, an engineer who is solid in SQL and Python will be more useful to you than a Spark expert.
- **Not saying who decides.** Without someone in charge to settle priorities, your new hire will spend their days pulling figures for every department.
- **Hiring "to prepare for AI", with no AI project.** Name the first use: the engineer will know which data to bring in first.
- **Changing the criteria after three candidates.** Before you start, set what is required and what can be learned on the job.

## How it works

1. **A first call.** Where your data comes from, who uses it, and what breaks down.
2. **The search.** We start from the tools close to yours, then from the people who fix them.
3. **The approach.** Each person receives a message written for them, which starts from their work and arrives at your problem.
4. **The introduction.** The candidate already knows what state your data is in, and wants to meet you.

You sign a permanent contract (CDI, in France) with the engineer, in Paris or nearby. One fee on hire, and nothing to pay before: [our fee](/pricing).

## Further reading

- [Hiring a data engineer](/blog/recruter-un-data-engineer): salary in Paris, time to hire, common mistakes.
- [Sourcing developers on GitHub](/blog/how-to-source-engineers-on-github), the full method.
- [AI engineer recruitment agency](/cabinet-recrutement-ingenieur-ia), if the subject is prediction or language models.
- [IT recruitment agency in Paris](/cabinet-recrutement-informatique-paris): all the roles we recruit, and their salaries.
`,
  faq: [
    [
      "Data engineer or data analyst: who should we start with?",
      "With the data analyst if your data is already gathered and correct, and what is missing is someone to read it. With the data engineer if everyone exports files by hand or if the figures arrive late. An analyst without reliable data spends their time repairing it.",
    ],
    [
      "Can a backend developer do the job?",
      "At the start, yes. A few sources, an off-the-shelf warehouse and one load per night remain within their reach. Hire when they spend more time on it than on your product, or when an error in the figures leads you to a bad decision.",
    ],
    [
      "Does the candidate have to know our exact tools?",
      "No, unless you have nobody to support them and very little time. Moving from Airflow to Dagster, or from BigQuery to Snowflake, is learned on the job. We look first for people who have solved the same problem as yours, with comparable volumes.",
    ],
    [
      "Can a data engineer work fully remotely?",
      "The job lends itself to it: everything happens in the code and in the warehouse. Yet postings most often offer two days a week. If you accept more, write it in the posting itself. Just plan some time with the teams who use the data, especially in the first months.",
    ],
    [
      "How do we assess a data engineer if nobody here does this job?",
      "Ask them to tell you about a load that failed: how they found out, what they did, what changed afterwards. A precise answer can be recognised without being technical. For our part, we tell you what we read in their code and what remains to be checked.",
    ],
    [
      "What do we pay if the search does not succeed?",
      "Nothing. The fee, 20% of the gross annual salary, is invoiced only when you hire. There is no retainer to start, and no subscription. You can also keep searching on your own in the meantime: we do not ask for exclusivity.",
    ],
  ],
};

const role: Role = { slug: "cabinet-recrutement-data-engineer", fr, en };

export default role;

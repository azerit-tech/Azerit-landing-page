import type { Post } from "../posts";

// The figures: our own reading of the AI and machine learning postings from
// direct employers in Île-de-France, Oct 4 to Dec 22, 2026 (596 postings with
// a full text, 311 employers, 70 kept for the salary), the same set as the role page
// (src/roles/cabinet-recrutement-ingenieur-ia.ts), where the bars are. The pay
// by level comes from salaire-informatique-paris; the 46 people contacted for
// one presented, from recruter-un-developpeur-senior. No client or candidate
// is named.
const post: Post = {
  slug: "recruter-un-ingenieur-ia",
  date: "2026-12-23",
  author: "Jacques Mougeot",
  category: "ai-teams",
  cover: {
    figure: { en: "48%", fr: "48\u00a0%" },
    caption: {
      en: "of AI and machine learning postings mention language models; 19% mention PyTorch, the tool for training models (Azerit, Paris region, late 2026)",
      fr: "des offres en IA et machine learning citent les modèles de langage ; 19\u00a0% citent PyTorch, l'outil de ceux qui entraînent des modèles (Azerit, Île-de-France, fin 2026)",
    },
  },
  sources: [
    {
      url: "https://hamel.dev/blog/posts/evals/",
      en: "Hamel Husain, Your AI Product Needs Evals (March 2024)",
      fr: "Hamel Husain, Your AI Product Needs Evals (mars 2024, en anglais)",
    },
    {
      url: "https://www.michaelpage.fr/grilles-de-salaires/technology/data-ia-machine-learning-engineer",
      en: "Michael Page, 2027 salary grids: machine learning engineer, Paris region, fixed gross annual salary (read on Dec 23, 2026)",
      fr: "Michael Page, grilles de salaires 2027 : machine learning engineer, région parisienne, fixe brut annuel (consultées le 23 décembre 2026)",
    },
    {
      url: "https://openai.com/index/chatgpt/",
      en: "OpenAI, Introducing ChatGPT (November 30, 2022)",
      fr: "OpenAI, Introducing ChatGPT (30 novembre 2022, en anglais)",
    },
    {
      url: "https://corporate.apec.fr/home/nos-etudes/toutes-nos-etudes/pratiques-de-recrutement-de-cadres-2026.html",
      en: "Apec, Pratiques de recrutement de cadres 2026 (survey of 1,150 French companies, May 2026)",
      fr: "Apec, Pratiques de recrutement de cadres 2026 (enquête auprès de 1 150 entreprises, mai 2026)",
    },
    {
      url: "https://code.travail.gouv.fr/contribution/1486-quelle-est-la-duree-du-preavis-en-cas-de-demission",
      en: "Code du travail numérique: resignation notice under the Syntec agreement (IDCC 1486)",
      fr: "Code du travail numérique : durée du préavis de démission, convention Syntec (IDCC 1486)",
    },
  ],
  en: {
    title: "How to hire an AI engineer: job post, questions, salaries",
    description:
      "How to hire an AI engineer: which profile you need, a job post to copy, interview questions, salaries in Paris, and how to tell a demo from a working system.",
    body: `
Before you hire an AI engineer, answer one question: do you need to plug in a model that already exists, or to train one? In the first case, the most common, look for a good developer who knows how to measure the quality of the answers. In the second, a machine learning engineer. Then judge what has run in front of real users, not a demo.

This guide draws on 596 employer postings we read in the Paris region in late 2026, and on our own searches.

## AI engineer, machine learning engineer, data scientist: which one?

| What you want | The profile | They have already |
|---|---|---|
| An assistant, a search through your documents, data extracted from files | AI engineer | shipped a feature built on an existing model, and counted its errors |
| To predict, rank or detect from your own data | Machine learning engineer | trained a model, then retrained it when the data changed |
| To know whether your data holds anything useful | Data scientist | settled a business question with an analysis |
| To keep many models running at a controlled cost | MLOps engineer | run the deployments, the monitoring and the compute servers (GPUs) |
| To invent a method nobody sells | Researcher | published, with code others have reused |

Postings mix these titles up, so read the content. In ours, 48% mention language models (LLMs, the kind that power ChatGPT) and 19% mention PyTorch, the tool for training models.

A simple test: write down what this person will have delivered in six months. If the sentence says "train", look for a machine learning engineer. If it says "connect", "extract" or "answer customers", an AI engineer.

## When a good developer is enough

A first attempt doesn't call for a hire. One of your developers can call an existing model and put a simple feature in front of a few users. Hire when one of these is true:

- A wrong answer costs you money, a customer or a lawsuit.
- Nobody can say whether yesterday's version answered better than today's.
- The model bill grows faster than usage.
- Several teams are each building their own assistant.

And if your data is scattered, wrong or late, start with a data engineer.

## A demo isn't a working system

A demo answers the five questions its author picked. A system takes your users' questions, badly written, incomplete or off topic, and does something sensible when it doesn't know.

| | A demo | A working system |
|---|---|---|
| Questions | Picked by the author | Asked by real users |
| Quality | "It answers well" | An error rate, tracked with every version |
| Errors | Try again | Caught, then flagged or handed to a person |
| Cost | Unknown | Known for each request |
| A new model | Adopted because it just came out | Adopted if it passes the tests |

What makes the difference is the test set: a list of real cases, with the expected answer for each, run again after every change. Engineers call these "evals". Hamel Husain, who led the team behind CodeSearchNet, a forerunner of GitHub Copilot, writes that failed LLM products almost always share one cause: no solid evaluation system.

So that is the first thing to look for in a candidate.

## The job post to copy

Replace the brackets, and delete what doesn't apply.

> **AI engineer, permanent contract, [city], [€Xk to €Yk fixed, gross a year]**

- **The problem.** [Our customers, our teams] spend [N hours] a week on [task]. You build the tool that takes it over.
- **What exists.** [A prototype, nothing yet], with [model or provider]. Our data: [type, volume, actual state]. The team: [N] developers, and [name] reviews your code.
- **In six months.** [N] people use [the feature] every day. A test set of [N] real cases runs before each release. We know the error rate and the cost of a request.
- **Required.** Production code in [Python or TypeScript]. An AI feature that people other than you have used. The way you measured its quality.
- **Nice to have.** [PyTorch, GPUs, knowledge of our industry].
- **Terms.** [N] days of remote work a week. English: [read, spoken daily, not needed].
- **Hiring process.** A call, a one-hour working session on a real case, a meeting with the team. An answer within [N] days.

Three details that matter:

- **Years.** 232 postings give a number, and the median is 5. Say five years of what. Of software development, that is clear. Of LLMs in a product, almost nobody has them: ChatGPT came out on November 30, 2022.
- **Salary.** Fewer than 80 postings out of 596 show it. Showing yours sets you apart.
- **Language.** More than half of the postings are written in English (56%). A team that speaks French is better off posting in French, with a line on the English it expects.

## Where to find an AI engineer

- **In your own team.** One of your developers may have built the prototype already. Ask whether they want the job before looking elsewhere.
- **Among backend developers** who have put an LLM into production. Their title doesn't say "AI". Also search for "LLM engineer", "applied AI engineer" and "software engineer".
- **On GitHub.** Look for people whose fixes were accepted in the libraries of the field: LangChain, LlamaIndex, vLLM, Transformers, Ragas. The searches to copy are in [how to source engineers on GitHub](/blog/how-to-source-engineers-on-github).
- **On Hugging Face,** where models and datasets are published. A good model page says what it was trained on, and where it fails.
- **In research papers,** for a researcher. Find out which of the authors wrote the code.

Then write to each of them about their work. Expect volume: across our six searches for experienced engineers this fall, it took about 46 people contacted to present one.

## Read their code in five minutes

You can do this first pass without knowing how to code.

1. **Look for a folder named "evals" or "tests".** Does it hold real examples, with the expected answer, failures included?
2. **Read the README,** the project's front page. If it says what doesn't work yet, that is a good sign.
3. **Look at their fixes in other people's projects.** In a well-known library, the "Merged" label means a maintainer accepted the code.
4. **Look at what came next.** A project corrected over six months has met real problems. A project written in a weekend and then dropped is still a demo.

Don't count the stars, and skip the "chat with your PDF" project copied from a tutorial. Nothing public? That isn't a flaw: code written for an employer almost always stays private. Have the person describe their system instead, with the questions below.

## Seven questions to ask in the interview

| Question | What you want to hear | What should worry you |
|---|---|---|
| How did you know the new version answered better? | Always the same real cases, a score before and after | "You could see it was better" |
| Tell me about a wrong answer that reached a user. | How they found out, the cause, the case added to the tests | "Models hallucinate, that's how it is" |
| Why this model rather than a smaller one? | Several tried on their own cases: quality, delay, cost | "It's first in the rankings" |
| How much did a request cost? | A figure, and what they did to bring it down | They don't know who was paying |
| The answer is in your documents, but the assistant misses it. Where do you start? | They look at which passages the search returned | They change the model straight away |
| A user asks the assistant to ignore its rules. What happens? | The assistant only has that user's rights, and a person confirms sensitive actions | "The prompt forbids it" |
| When did you advise against using AI? | A specific case where a plain rule was enough | Never |

For a machine learning engineer, add: "Your model was good in testing and bad in production. Why?" Expect test data too close to the training data, or data that has changed since. If they only ask for more data, dig deeper.

## The exercise: one hour on your own errors

Prepare one page: twenty real questions put to your prototype, its answers, several of them wrong, and the documents it had to work with. Remove personal data. No prototype yet? Do it with an off-the-shelf assistant and your documents.

1. **Fifteen minutes of reading.**
2. **"Is it ready for customers?"** A good candidate sorts the errors before answering: document not found, instruction misunderstood, answer made up.
3. **"You have two weeks. What do you do first?"** They grow the test set, fix the most frequent error, and say what they are leaving aside.
4. **"Explain to a customer why it still gets things wrong."** You will see whether they can talk to someone outside the field.

Let them use their own tools, AI included: they will at work. Watch what they check. Give every candidate the same case, and have each interviewer write down their view before you discuss it.

## What does an AI engineer earn in Paris?

Fixed gross pay per year, in thousands of euros, from the postings that show it:

| Level in the title | AI engineer | Full-stack developer |
|---|---|---|
| None given | 50 to 73 | 50 to 60 |
| Senior | 70 to 83 | 60 to 75 |
| Lead | 75 to 88 | 73 to 88 |

These are the median low and median high of 70 AI postings and 77 full-stack ones. The gap shows mostly at senior level; for a lead, it is almost gone. Other roles and monthly take-home pay are in [tech salaries in Paris](/blog/salaire-informatique-paris).

For a machine learning engineer in the Paris region, Michael Page's 2027 grid gives €45k at the low end, €65k on average and €90k at the top.

As for time, allow twelve weeks to sign, the average Apec measures for managers and professionals in France, then up to three months' notice under the Syntec agreement.

## The mistakes that sink the hire

1. **Asking for a PhD to plug in an existing model.** You turn away people who ship, and the one you hire gets bored. A PhD is for inventing a method.
2. **Hiring without a specific use.** "Doing AI" isn't a job. Name the task, who does it today and how long it takes them.
3. **Choosing on a demo.** Ask for the results of the latest version, and of the one before.
4. **Screening on tools.** Libraries change fast. Knowing how to measure and correct stays useful.
5. **Leaving them without data.** Set up their access before their first day.

## Frequently asked questions

**Junior or senior?** Of the 232 postings that give a number of years, 33 accept two or less. A junior works out if someone reviews their work every week. If the person will be alone on the subject, choose someone who has already shipped.

**Freelance or permanent?** A freelancer is right for checking, in a few weeks, that an idea holds up. Once customers use it, you need someone who stays: errors show up after launch.

**How do I assess them if I'm not technical?** Ask the first four questions in the table: the vague answers will stand out. For the exercise, bring in an engineer you trust.

**Can they work remotely?** When a posting gives a number of days, it is usually two a week (53 out of 87). Fully remote is rare: 9 out of 204.

Would you rather hand over the search? That is the work of our [AI engineer recruitment agency](/cabinet-recrutement-ingenieur-ia): we read the candidates' code, write to them one by one, and you pay when you hire.

## Method and limits

596 AI and machine learning postings from 311 employers hiring for themselves in the Paris region, seen online between October 4 and December 22, 2026. A subject a posting doesn't mention may still come up in the interview. Salaries come only from the employers that show them.
`,
  },
  fr: {
    title: "Recruter un ingénieur IA : fiche de poste, questions, salaire",
    description:
      "Recruter un ingénieur IA : le profil qu'il vous faut, une fiche de poste modèle, sept questions d'entretien, les salaires à Paris, et comment juger une démo.",
    body: `
Avant de recruter un ingénieur IA, répondez à une question : faut-il brancher un modèle qui existe déjà, ou en entraîner un ? Dans le premier cas, le plus courant, cherchez un bon développeur qui sait mesurer la qualité des réponses. Dans le second, un ingénieur machine learning. Puis jugez ce qui a tourné devant de vrais utilisateurs, pas une démo.

Ce guide s'appuie sur 596 offres d'employeurs lues en Île-de-France fin 2026, et sur les recherches que nous menons.

## Ingénieur IA, machine learning, data scientist : lequel vous faut-il ?

| Ce que vous voulez | Le profil | Il a déjà |
|---|---|---|
| Un assistant, une recherche dans vos documents, des données extraites de fichiers | Ingénieur IA (AI engineer) | mis en service une fonction bâtie sur un modèle existant, et compté ses erreurs |
| Prédire, classer ou détecter à partir de vos données | Ingénieur machine learning | entraîné un modèle, puis l'a réentraîné quand les données ont changé |
| Savoir si vos données contiennent quelque chose d'utile | Data scientist | tranché une question de l'entreprise par une analyse |
| Faire tourner beaucoup de modèles à un coût tenu | Ingénieur MLOps | tenu les déploiements, la surveillance et les serveurs de calcul (GPU) |
| Inventer une méthode que personne ne vend | Chercheur | publié, avec du code que d'autres ont repris |

Les annonces mélangent ces titres : fiez-vous au contenu. Dans les nôtres, 48 % citent les modèles de langage (les LLM, ceux qui font tourner ChatGPT) et 19 % citent PyTorch, l'outil de ceux qui entraînent des modèles.

Un test simple : écrivez ce que la personne aura livré dans six mois. Si la phrase dit « entraîner », cherchez un ingénieur machine learning. Si elle dit « brancher », « extraire » ou « répondre aux clients », un ingénieur IA.

## Quand un bon développeur suffit

Un premier essai ne demande pas d'embauche. Un de vos développeurs peut appeler un modèle du marché et mettre une fonction simple devant quelques utilisateurs. Recrutez quand l'une de ces phrases est vraie :

- Une mauvaise réponse vous coûte de l'argent, un client ou un procès.
- Personne ne sait dire si la version d'hier répondait mieux que celle d'aujourd'hui.
- La facture du modèle monte plus vite que l'usage.
- Plusieurs équipes construisent chacune leur assistant.

Et si vos données sont éparpillées, fausses ou en retard, commencez par un data engineer.

## Une démo n'est pas un système qui marche

Une démo répond aux cinq questions choisies par son auteur. Un système reçoit celles de vos utilisateurs, mal écrites, incomplètes ou hors sujet, et réagit correctement quand il ne sait pas.

| | Une démo | Un système qui marche |
|---|---|---|
| Les questions | Choisies par l'auteur | Posées par de vrais utilisateurs |
| La qualité | « Ça répond bien » | Un taux d'erreur, suivi à chaque version |
| L'erreur | On relance | Repérée, puis signalée ou confiée à une personne |
| Le coût | Inconnu | Connu pour chaque demande |
| Un nouveau modèle | Adopté parce qu'il vient de sortir | Adopté s'il passe les tests |

La différence tient au jeu de tests : une liste de cas réels, avec la réponse attendue pour chacun, repassée après chaque changement. Les ingénieurs disent « évaluations », ou « evals ». Hamel Husain, qui a dirigé l'équipe de CodeSearchNet, un précurseur de GitHub Copilot, écrit que les produits à base de LLM qui échouent ont presque toujours la même cause : pas de système d'évaluation solide.

C'est donc la première chose à chercher chez un candidat.

## La fiche de poste à copier

Remplacez les crochets, et supprimez ce qui ne vous concerne pas.

> **Ingénieur IA, CDI, [ville], [X à Y k€ de fixe brut par an]**

- **Le problème.** [Nos clients, nos équipes] passent [N heures] par semaine à [tâche]. Vous construisez l'outil qui s'en charge.
- **Ce qui existe.** [Un prototype, rien encore], avec [modèle ou fournisseur]. Nos données : [type, volume, état réel]. L'équipe : [N] développeurs, et [prénom] relit votre code.
- **Dans six mois.** [N] personnes se servent de [la fonction] chaque jour. Un jeu de tests de [N] cas réels passe avant chaque mise en service. Nous connaissons le taux d'erreur et le coût d'une demande.
- **Indispensable.** Du code en production, en [Python ou TypeScript]. Une fonction d'IA dont d'autres que vous se sont servis. La façon dont vous avez mesuré sa qualité.
- **Apprécié, sans plus.** [PyTorch, GPU, connaissance de notre secteur].
- **Conditions.** [N] jours de télétravail par semaine. Anglais : [lu, parlé chaque jour, inutile].
- **Le recrutement.** Un appel, une heure de travail ensemble sur un cas réel, une rencontre avec l'équipe. Réponse en [N] jours.

Trois détails qui comptent :

- **Les années.** 232 offres en donnent un nombre, 5 en médiane. Dites cinq ans de quoi. De développement, c'est clair. De LLM dans un produit, presque personne ne les a : ChatGPT est sorti le 30 novembre 2022.
- **Le salaire.** Moins de 80 offres sur 596 l'affichent. Montrer le vôtre vous distingue.
- **La langue.** Plus d'une offre sur deux est écrite en anglais (56 %). Une équipe qui parle français gagne à publier en français, avec une ligne sur l'anglais attendu.

## Où trouver un ingénieur IA

- **Chez vous.** Un de vos développeurs a peut-être déjà fait le prototype. Demandez-lui s'il veut le poste avant de chercher dehors.
- **Parmi les développeurs backend** qui ont mis un LLM en production. Leur titre ne dit pas « IA ». Cherchez aussi « LLM engineer », « applied AI engineer » et « software engineer ».
- **Sur GitHub.** Visez ceux dont les corrections ont été acceptées dans les bibliothèques du métier : LangChain, LlamaIndex, vLLM, Transformers, Ragas. Les recherches à copier sont dans [sourcer des développeurs sur GitHub](/blog/how-to-source-engineers-on-github).
- **Sur Hugging Face,** où se publient les modèles et les jeux de données. Une bonne fiche de modèle dit avec quoi il a été entraîné, et où il échoue.
- **Dans les articles de recherche,** pour un chercheur. Trouvez lequel des auteurs a écrit le code.

Écrivez ensuite à chacun, au sujet de son travail. Prévoyez du volume : sur nos six recherches d'ingénieurs expérimentés de l'automne, il a fallu contacter environ 46 personnes pour en présenter une.

## Lire son code en cinq minutes

Vous pouvez faire ce premier tri sans savoir coder.

1. **Cherchez un dossier « evals » ou « tests ».** Contient-il de vrais exemples, avec la réponse attendue, ratés compris ?
2. **Lisez le README,** la page d'accueil du projet. S'il dit ce qui ne marche pas encore, c'est bon signe.
3. **Regardez ses corrections chez les autres.** Dans une bibliothèque connue, l'étiquette « Merged » veut dire qu'un responsable du projet a accepté le code.
4. **Regardez la suite.** Un projet corrigé pendant six mois a rencontré de vrais problèmes. Un projet écrit en un week-end, puis abandonné, est resté une démo.

Ne comptez pas les étoiles, et passez sur le projet « discutez avec votre PDF » recopié d'un tutoriel. Rien de public ? Ce n'est pas un défaut : le code écrit pour un employeur reste presque toujours privé. Faites alors raconter son système à la personne, avec les questions qui suivent.

## Sept questions à poser en entretien

| Question | Ce qu'il faut entendre | Ce qui doit inquiéter |
|---|---|---|
| Comment saviez-vous que la nouvelle version répondait mieux ? | Toujours les mêmes cas réels, un score avant et un score après | « Ça se voyait » |
| Racontez une réponse fausse arrivée jusqu'à un utilisateur. | Comment il l'a su, la cause, le cas ajouté aux tests | « Un modèle hallucine, c'est comme ça » |
| Pourquoi ce modèle, et pas un plus petit ? | Plusieurs essayés sur ses propres cas : qualité, délai, coût | « C'est le premier du classement » |
| Combien coûtait une demande ? | Un chiffre, et ce qu'il a fait pour le baisser | Il ne sait pas qui payait |
| La réponse est dans vos documents, mais l'assistant ne la trouve pas. Par où commencez-vous ? | Il regarde quels passages la recherche a rapportés | Il change tout de suite de modèle |
| Un utilisateur demande à l'assistant d'ignorer ses règles. Que se passe-t-il ? | L'assistant n'a que les droits de cet utilisateur, une personne confirme les actions sensibles | « La consigne l'interdit » |
| Quand avez-vous déconseillé l'IA ? | Un cas précis, où une règle simple suffisait | Jamais |

Pour un ingénieur machine learning, ajoutez : « Votre modèle était bon en test et mauvais en production. Pourquoi ? » Attendez-vous à entendre parler de données de test trop proches de celles de l'entraînement, ou de données qui ont changé depuis. S'il réclame seulement plus de données, creusez.

## La mise en situation : une heure sur vos erreurs

Préparez une page : vingt vraies questions posées à votre prototype, ses réponses, dont plusieurs fausses, et les documents dont il disposait. Retirez les données personnelles. Pas encore de prototype ? Faites-le avec un assistant du marché et vos documents.

1. **Quinze minutes de lecture.**
2. **« Est-ce prêt pour les clients ? »** Un bon candidat trie les erreurs avant de répondre : document introuvable, consigne mal comprise, réponse inventée.
3. **« Vous avez deux semaines. Que faites-vous d'abord ? »** Il agrandit le jeu de tests, corrige l'erreur la plus fréquente, et dit ce qu'il laisse de côté.
4. **« Expliquez à un client pourquoi ça se trompe encore. »** Vous verrez s'il sait parler à quelqu'un qui n'est pas du métier.

Laissez-lui ses outils, IA comprise : il s'en servira chez vous. Regardez ce qu'il vérifie. Donnez le même cas à tous, et que chacun de vous note son avis avant d'en parler.

## Combien gagne un ingénieur IA à Paris ?

En fixe brut annuel, en milliers d'euros, dans les offres qui l'affichent :

| Niveau dans le titre | Ingénieur IA | Développeur full-stack |
|---|---|---|
| Non précisé | 50 à 73 | 50 à 60 |
| Senior | 70 à 83 | 60 à 75 |
| Lead | 75 à 88 | 73 à 88 |

Chaque fourchette va de la médiane des minimums à celle des maximums, sur 70 offres en IA et 77 de full-stack. L'écart se voit surtout chez les seniors ; pour un lead, il a presque disparu. Pour les autres métiers, et pour convertir en net : [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

Pour un ingénieur machine learning en région parisienne, la grille 2027 de Michael Page donne 45 k€ en bas, 65 k€ en moyenne et 90 k€ en haut.

Côté calendrier, comptez douze semaines pour signer, la moyenne que l'Apec mesure pour un cadre, puis jusqu'à trois mois de préavis sous la convention Syntec.

## Les erreurs qui font échouer l'embauche

1. **Demander un doctorat pour brancher un modèle existant.** Vous écartez ceux qui livrent, et celui que vous embauchez s'ennuie. Le doctorat sert à inventer une méthode.
2. **Embaucher sans usage précis.** « Faire de l'IA » n'est pas une mission. Nommez la tâche, qui la fait aujourd'hui et le temps qu'elle prend.
3. **Choisir sur une démo.** Demandez les résultats de la dernière version, et ceux de la précédente.
4. **Trier sur les outils.** Les bibliothèques changent vite. Savoir mesurer et corriger sert toujours.
5. **Le laisser sans données.** Préparez les accès avant son premier jour.

## Questions fréquentes

**Junior ou senior ?** Sur les 232 offres qui chiffrent l'expérience, 33 acceptent deux ans ou moins. Un junior convient si quelqu'un relit son travail chaque semaine. Si la personne est seule sur le sujet, prenez quelqu'un qui a déjà livré.

**Freelance ou CDI ?** Un freelance convient pour vérifier, en quelques semaines, qu'une idée tient. Dès que des clients s'en servent, il faut quelqu'un qui reste : les erreurs apparaissent après la mise en service.

**Comment l'évaluer sans être technique ?** Posez les quatre premières questions du tableau : les réponses vagues s'entendent. Pour la mise en situation, faites venir un ingénieur de confiance.

**Peut-il travailler à distance ?** Quand une offre donne un nombre de jours, c'est le plus souvent deux par semaine (53 sur 87). Le tout à distance est rare : 9 offres sur 204.

Vous préférez confier la recherche ? C'est le travail de notre [cabinet de recrutement d'ingénieurs IA](/cabinet-recrutement-ingenieur-ia) : nous lisons le code des candidats, nous leur écrivons un par un, et vous payez quand vous embauchez.

## Méthode et limites

596 offres en IA et machine learning, publiées par 311 employeurs qui recrutent pour eux-mêmes en Île-de-France, vues en ligne entre le 4 octobre et le 22 décembre 2026. Un sujet absent d'une offre peut revenir en entretien. Les salaires viennent des seuls employeurs qui les affichent.
`,
  },
};

export default post;

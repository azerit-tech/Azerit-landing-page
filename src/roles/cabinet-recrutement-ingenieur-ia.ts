import type { Role, RoleText } from "../roles";

const fr: RoleText = {
  title: "Cabinet de recrutement ingénieur IA à Paris · Azerit",
  desc: "Cabinet de recrutement d'ingénieurs IA et machine learning à Paris. Nous lisons leur code et leurs modèles avant de vous les présenter. Honoraires au succès.",
  h1: ["Cabinet de recrutement d'", "ingénieurs IA", " à Paris."],
  lede: "Une démo avec un modèle prend un après-midi. Nous cherchons ceux qui ont mis un système d'IA en production, ou entraîné un modèle eux-mêmes.",
  body: `
## Quel ingénieur IA vous faut-il ?

- **L'ingénieur IA appliquée** construit votre produit sur des modèles existants : agents, recherche dans vos documents, extraction. C'est d'abord un bon développeur. Il doit savoir mesurer la qualité des réponses, tenir un coût et prévoir le jour où le modèle se trompe.
- **L'ingénieur machine learning** entraîne ou ajuste des modèles sur vos données. Il doit savoir préparer ces données, vérifier qu'un bon score n'est pas un hasard, puis mettre le modèle en service.
- **L'ingénieur MLOps** fait tourner les modèles des autres : déploiements, surveillance, serveurs GPU (les processeurs qui font les calculs). Il devient utile quand plusieurs modèles sont déjà en service.
- **Le profil recherche** fait avancer la méthode : post-training (l'ajustement d'un modèle déjà entraîné), apprentissage par renforcement, publications. Il doit savoir refaire le résultat d'un autre avant d'inventer. Prévoyez-lui du temps et des machines.
- **Le forward deployed engineer** installe votre produit d'IA chez vos clients et écrit le code qui manque.

Une annonce décrit souvent le profil recherche pour un travail qui demande le premier. Elle écarte alors ceux qui le feraient très bien. Nous le vérifions avec vous au premier appel.

## Ce que demandent les employeurs

:: Part des offres IA et machine learning qui citent chaque sujet, en Île-de-France
:: Python | 60
:: Modèles de langage (LLM) | 48
:: Agents d'IA | 42
:: Recherche documentaire (RAG) | 23
:: PyTorch | 19
:: MLOps | 15
:: GPU | 14

Les modèles de langage et les agents passent loin devant PyTorch, l'outil de ceux qui entraînent les modèles. Ces chiffres portent sur 596 offres de 311 employeurs, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

Vous n'êtes pas seul à chercher : nous avons relevé 1 556 postes en IA et machine learning en Île-de-France, chez 670 employeurs.

Trois points à régler avant de publier :

- **L'expérience.** Parmi les 232 offres qui la chiffrent, 128 demandent cinq ans ou plus. 71 demandent trois ou quatre ans, et 33 acceptent deux ans ou moins. Si trois ans vous suffisent, dites-le : moins de la moitié des offres s'adressent à ces candidats.
- **L'anglais.** 56 % des annonces sont écrites en anglais, deux fois plus que pour un développeur full-stack. Décidez si votre équipe travaille vraiment dans cette langue. Sinon, vous perdez de bons candidats pour rien.
- **Le télétravail.** Deux jours par semaine, le plus souvent : 53 offres sur les 87 qui donnent un nombre. Le tout à distance reste rare, 9 offres sur les 204 dont le rythme est lisible.

## Combien payer un ingénieur IA à Paris ?

Tous niveaux confondus, la fourchette médiane va de 64 à 80 k€ brut par an, sur 70 offres qui affichent un salaire. Par niveau, en milliers d'euros de fixe :

| Niveau dans le titre | Ingénieur IA | Développeur backend |
|---|---|---|
| Non précisé | 50 à 73 | trop peu d'offres |
| Senior | 70 à 83 | 64 à 75 |
| Lead | 75 à 88 | 70 à 93 |

La moitié des offres senior commencent à 70 k€ ou plus. Avec un budget de développeur, visez quelqu'un de moins expérimenté qui a déjà mis une fonction d'IA en service. Pour le net par mois et les autres métiers : [notre grille des salaires](/blog/salaire-informatique-paris).

Chez Michael Page, la grille 2027 va de 45 à 90 k€ pour un ingénieur machine learning, avec une moyenne à 65 k€ (région parisienne, hors variable).

## Un métier où le travail se lit

Depuis octobre 2026, 329 profils sont entrés dans nos cinq recherches en IA, à Paris et à Londres. 306 avaient un compte GitHub. Du code d'entraînement, un modèle publié, un correctif dans une bibliothèque : on peut vérifier beaucoup de choses avant le premier entretien.

| Ce que nous vérifions | Où nous le lisons | Ce qui nous arrête |
|---|---|---|
| Il mesure ses résultats | Un jeu de tests, des scores d'une version à l'autre | « Ça marche mieux », sans rien pour le montrer |
| Le travail est à lui | L'historique du code, ses échanges avec les autres | Un dépôt copié d'un tutoriel |
| Cela a servi pour de vrai | Des utilisateurs, un coût, des erreurs traitées | Un prototype resté sur son ordinateur |
| D'autres l'ont relu | Des corrections acceptées dans un projet connu | Seulement des étoiles et des vues |
| Il peut avoir envie de bouger | Son parcours, puis notre échange | Un poste commencé il y a quelques semaines |

Si le code est privé, nous partons du parcours : ce que faisait le produit, combien de gens s'en servaient, et ce que la personne y portait elle-même.

## Ce qui fait échouer une recherche en IA

- **Un seul poste pour quatre métiers.** Entraîner le modèle, le déployer, dessiner l'écran et aller chez le client : presque personne ne fait tout cela bien. Choisissez ce qui occupera trois jours sur cinq.
- **Un sujet flou.** « Structurer notre stratégie IA » n'attire pas un ingénieur. « Trier 3 000 courriels de clients par jour sans en perdre un », si.
- **Des données que personne n'a ouvertes.** Un bon candidat demandera à les voir. Sachez où elles sont, qui y a droit et dans quel état elles sont.
- **Un exercice de plusieurs heures à la maison.** Quelqu'un qui a déjà un emploi le refuse souvent, et une IA peut le faire à sa place. Une heure ensemble sur un de vos cas en dit plus.
- **Une offre décidée trop tard.** Fixez le salaire maximum et le nom de celui qui tranche avant le premier entretien.

## Chercher vous-même, ou nous confier la recherche ?

Si un de vos ingénieurs sait lire ce code et peut y passer un ou deux jours par semaine, cherchez vous-même : notre guide pour [recruter un ingénieur IA](/blog/recruter-un-ingenieur-ia) donne la fiche de poste et les questions d'entretien. Nous sommes utiles dans deux cas : personne chez vous ne peut juger ces profils, ou personne n'a le temps de les lire et de leur écrire un par un.

## Comment ça se passe

1. **Un premier appel.** Ce que l'IA doit faire chez vous, et ce qui existe déjà. À la fin, le poste tient en un seul métier.
2. **La recherche.** Les projets, les modèles publiés et les articles d'abord, puis ceux qui les ont écrits.
3. **Le contact.** Nous écrivons à chaque ingénieur à propos de ce qu'il a construit, et du problème que vous voulez régler.
4. **La présentation.** Vous rencontrez quelqu'un que votre sujet intéresse. Vous savez déjà quelle part du travail était la sienne.

En CDI, chez vous. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Forward deployed engineer](/blog/forward-deployed-engineer) : le métier, les salaires, comment en recruter un.
- [Lisez le code, pas le CV](/blog/read-the-code-not-the-cv) : ce que le code dit d'un ingénieur, et ce qu'il ne dit pas.
- [Cabinet de recrutement data engineer](/cabinet-recrutement-data-engineer) : sans données propres, l'IA attendra.
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Quelle différence entre un ingénieur IA et un data scientist ?",
      "Le data scientist analyse vos données et teste des hypothèses : son résultat est souvent une étude ou un modèle à l'essai. L'ingénieur IA livre une fonction que vos clients ou vos équipes utilisent chaque jour, et la répare quand elle se trompe. Si vous attendez un produit, cherchez le second.",
    ],
    [
      "Faut-il un docteur pour un projet d'IA ?",
      "Rarement. Un doctorat compte pour inventer une méthode ou entraîner un modèle d'un genre nouveau. Pour construire un produit sur des modèles existants, l'expérience du développement compte davantage. Nous regardons ce que la personne a mis en service, puis son diplôme si le poste le demande vraiment.",
    ],
    [
      "Comment jugez-vous un ingénieur IA dont le code est privé ?",
      "Par son parcours et par notre échange. Nous lui demandons de décrire un système qu'il a construit : qui s'en servait, comment il repérait les erreurs, ce qu'il a changé ensuite. Celui qui l'a vraiment fait donne des détails. L'absence de code public n'écarte personne.",
    ],
    [
      "Que devons-nous préparer avant le premier appel ?",
      "Trois choses : la tâche que l'IA doit prendre en charge, les données que vous avez déjà, et la personne à qui l'ingénieur rendra compte. Pas besoin de choisir un modèle ni une bibliothèque. Si le bon métier n'est pas encore clair, nous le cherchons ensemble pendant l'appel.",
    ],
    [
      "Notre premier ingénieur IA doit-il être senior ?",
      "Oui, s'il sera seul sur le sujet : personne ne verra ses erreurs avant vos utilisateurs. Si un développeur expérimenté peut relire son travail et l'aider à mettre en service, un profil de deux ou trois ans convient, à condition d'avoir déjà livré quelque chose que des gens utilisent.",
    ],
    [
      "Proposez-vous des freelances ou des consultants en IA ?",
      "Non, nous recrutons des ingénieurs que vous embauchez en CDI. Pour vérifier une idée en quelques semaines, un freelance peut suffire. Dès que l'IA fait partie de votre produit, quelqu'un doit la suivre dans la durée : les modèles changent, les données aussi, et les erreurs avec eux.",
    ],
  ],
};

const en: RoleText = {
  title: "AI Engineer Recruitment Agency in Paris, France · Azerit",
  desc: "AI engineer recruitment agency in Paris, France. We read the code and models of AI and machine learning engineers before introducing them. No hire, no fee.",
  h1: ["", "AI engineer", " recruitment agency in Paris."],
  lede: "A demo with a model takes an afternoon. We look for those who have deployed an AI system to production, or trained a model themselves.",
  body: `
## Which AI engineer do you need?

- **The applied AI engineer** builds your product on existing models: agents, search across your documents, extraction. This is first of all a good developer. They must know how to measure the quality of the answers, keep to a cost and plan for the day the model gets it wrong.
- **The machine learning engineer** trains or adjusts models on your data. They must know how to prepare that data, check that a good score is not down to luck, then put the model into service.
- **The MLOps engineer** runs other people's models: deployments, monitoring, GPU servers (the processors that do the calculations). They become useful when several models are already in service.
- **The research engineer** moves the method forward: post-training (adjusting a model that is already trained), reinforcement learning, publications. They must be able to reproduce someone else's result before inventing. Set aside time and machines for them.
- **The forward deployed engineer** installs your AI product at your customers' sites and writes the code that is missing.

A posting often describes the research engineer for work that calls for the first one. It then turns away people who would do it very well. We check this with you on the first call.

## What employers ask for

:: Share of AI and machine learning postings that mention each topic, in the Paris region
:: Python | 60
:: Language models (LLM) | 48
:: AI agents | 42
:: Document retrieval (RAG) | 23
:: PyTorch | 19
:: MLOps | 15
:: GPU | 14

Language models and agents come far ahead of PyTorch, the tool of those who train models. These figures cover 596 postings from 311 employers, drawn from [our survey of late 2026](/blog/offres-emploi-tech-ile-de-france).

You are not the only one looking: we counted 1,556 jobs in AI and machine learning in the Paris region, at 670 employers.

Three points to settle before you publish:

- **Experience.** Of the 232 postings that put a number on it, 128 ask for five years or more. 71 ask for three or four years, and 33 accept two years or less. If three years is enough for you, say so: fewer than half of the postings are open to these candidates.
- **English.** 56% of the postings are written in English, twice as many as for a full-stack developer. Decide whether your team really works in that language. If not, you lose good candidates for nothing.
- **Remote work.** Two days a week, most often: 53 postings out of the 87 that give a number. Fully remote remains rare, 9 postings out of the 204 whose arrangement is clear.

## How much should you pay an AI engineer in Paris?

Across all levels, the median range runs from €64k to €80k gross per year, on 70 postings that display a salary. By level, in fixed pay:

| Level in the title | AI engineer | Backend developer |
|---|---|---|
| Not stated | €50k to €73k | too few postings |
| Senior | €70k to €83k | €64k to €75k |
| Lead | €75k to €88k | €70k to €93k |

Half of the senior postings start at €70k or more. With a developer's budget, aim for someone less experienced who has already put an AI feature into service. For monthly net pay and the other roles: [our salary table](/blog/salaire-informatique-paris).

At Michael Page, the 2027 salary grid runs from €45k to €90k for a machine learning engineer, with an average of €65k (Paris region, excluding variable pay).

## A role where the work can be read

Since October 2026, 329 people have entered our five searches for AI roles, in Paris and in London. 306 had a GitHub account. Training code, a published model, a fix in a library: a lot can be checked before the first interview.

| What we check | Where we read it | What stops us |
|---|---|---|
| They measure their results | A test set, scores from one version to the next | "It works better", with nothing to show for it |
| The work is their own | The history of the code, their exchanges with others | A repository copied from a tutorial |
| It was used for real | Users, a cost, errors dealt with | A prototype that never left their computer |
| Others have reviewed it | Fixes accepted into a well-known project | Only stars and views |
| They may feel like moving | Their career so far, then our conversation | A job started a few weeks ago |

If the code is private, we start from their career: what the product did, how many people used it, and what the person was responsible for themselves.

## What makes a search for an AI engineer fail

- **One job for four roles.** Training the model, deploying it, designing the screen and going to the customer: almost nobody does all of that well. Choose what will fill three days out of five.
- **A vague subject.** "Structure our AI strategy" does not attract an engineer. "Sort 3,000 customer emails a day without losing one" does.
- **Data that nobody has opened.** A good candidate will ask to see it. Know where it is, who has the right to it and what state it is in.
- **A take-home exercise of several hours.** Someone who already has a job often refuses it, and an AI can do it in their place. One hour together on one of your own cases says more.
- **An offer decided too late.** Set the maximum salary and the name of the person who decides before the first interview.

## Search on your own, or hand us the search?

If one of your engineers can read this code and can spend one or two days a week on it, search on your own: our guide to [hiring an AI engineer](/blog/recruter-un-ingenieur-ia) gives the job description and the interview questions. We are useful in two cases: nobody on your side can judge these candidates, or nobody has the time to read their work and write to them one by one.

## How it works

1. **A first call.** What the AI has to do in your company, and what already exists. By the end, the job comes down to a single role.
2. **The search.** Projects, published models and papers first, then the people who wrote them.
3. **The approach.** We write to each engineer about what they have built, and about the problem you want to solve.
4. **The introduction.** You meet someone who is interested in your subject. You already know which part of the work was theirs.

On a permanent contract (CDI, in France), in your company. You pay a fee when you hire, nothing before: [our fee](/pricing).

## Further reading

- [Forward deployed engineer](/blog/forward-deployed-engineer): the role, the salaries, how to hire one.
- [Read the code, not the CV](/blog/read-the-code-not-the-cv): what code says about an engineer, and what it does not say.
- [Data engineer recruitment agency](/cabinet-recrutement-data-engineer): without clean data, the AI will have to wait.
- [IT recruitment agency in Paris](/cabinet-recrutement-informatique-paris): all the roles we recruit, and their salaries.
`,
  faq: [
    [
      "What is the difference between an AI engineer and a data scientist?",
      "A data scientist analyses your data and tests hypotheses: the result is often a study or a trial model. An AI engineer delivers a feature that your customers or your teams use every day, and repairs it when it gets things wrong. If you expect a product, look for the second.",
    ],
    [
      "Do we need someone with a PhD for an AI project?",
      "Rarely. A PhD counts for inventing a method or training a new kind of model. To build a product on existing models, development experience counts for more. We look at what the person has put into service, then at their degree if the job really requires it.",
    ],
    [
      "How do you judge an AI engineer whose code is private?",
      "By their career and by our conversation. We ask them to describe a system they have built: who used it, how they spotted the errors, what they changed afterwards. Someone who has really done it gives details. Having no public code rules nobody out.",
    ],
    [
      "What should we prepare before the first call?",
      "Three things: the task the AI has to take on, the data you already have, and the person the engineer will report to. There is no need to choose a model or a library. If the right role is not clear yet, we look for it together during the call.",
    ],
    [
      "Does our first AI engineer have to be senior?",
      "Yes, if they will be alone on the subject: nobody will see their mistakes before your users do. If an experienced developer can review their work and help them put it into service, someone with two or three years of experience is suitable, provided they have already delivered something that people use.",
    ],
    [
      "Do you offer freelancers or consultants in AI?",
      "No, we recruit engineers whom you hire on a permanent contract. To check an idea in a few weeks, a freelancer may be enough. As soon as AI is part of your product, someone has to look after it over time: the models change, so does the data, and the errors change with them.",
    ],
  ],
};

const role: Role = { slug: "cabinet-recrutement-ingenieur-ia", fr, en };

export default role;

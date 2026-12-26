import type { Role, RoleText } from "../roles";

const fr: RoleText = {
  title: "Cabinet de recrutement développeur à Paris · Azerit",
  desc: "Cabinet de recrutement de développeurs à Paris : backend, full-stack, lead dev. Nous lisons leur code avant de vous les présenter. Honoraires au succès.",
  h1: ["Cabinet de recrutement de ", "développeurs", " à Paris."],
  lede: "Backend, full-stack, lead dev : nous cherchons ceux qui ont déjà construit ce que vous recrutez, et nous lisons leur code avant de vous les présenter.",
  body: `
## Quel développeur vous faut-il ?

| Ce qui vous manque | Le profil | Ce qu'il doit avoir déjà fait |
|---|---|---|
| Des fonctionnalités complètes, livrées vite | [Full-stack](/cabinet-recrutement-developpeur-full-stack) | Porté une fonctionnalité de la base de données à l'écran |
| Un service qui tient la charge et ne perd rien | [Backend](/cabinet-recrutement-developpeur-backend) | Tenu un service et sa base de données en production |
| Quelqu'un qui tranche et qui relit les autres | Lead dev | Choisi une architecture et relu une équipe, sans arrêter d'écrire du code |
| Un premier ingénieur, quand rien n'existe | [Founding engineer](/cabinet-recrutement-founding-engineer) | Construit un produit presque seul |

Vous hésitez entre deux lignes ? Regardez ce qui bloque votre équipe ce trimestre. Si les idées attendent d'être développées, prenez un full-stack. Si le produit ralentit ou tombe, un backend. Si trois développeurs attendent chaque jour une décision, un lead dev.

Nous recrutons en CDI, chez vous, à Paris et en Île-de-France. Nous ne plaçons pas de consultants.

## Quel salaire pour un développeur à Paris ?

Voici ce que les employeurs affichent en Île-de-France, en fixe brut annuel, selon le niveau écrit dans le titre de l'offre :

| Profil | Niveau non précisé | Senior | Lead |
|---|---|---|---|
| Full-stack | 50 à 60 k€ | 60 à 75 k€ | 73 à 88 k€ |
| Backend | trop peu d'offres | 64 à 75 k€ | 70 à 93 k€ |
| Tous métiers tech | 50 à 60 k€ | 63 à 80 k€ | 70 à 88 k€ |

La techno joue aussi. Ici, tous niveaux confondus :

| Techno citée dans l'offre | Fourchette médiane |
|---|---|
| Rust | 70 à 95 k€ |
| TypeScript | 62 à 75 k€ |
| Python | 60 à 80 k€ |
| React | 60 à 80 k€ |
| C++ | 55 à 71 k€ |
| Java | 55 à 70 k€ |
| Angular | 55 à 65 k€ |

Ces fourchettes sont des médianes, tirées de notre relevé de fin 2026 : 449 offres de 225 employeurs. Rust paraît très haut en partie parce que plus de la moitié de ses offres visent un senior ou un lead.

Pour parler au candidat, traduisez en net : 60 k€ brut font environ 3 930 € par mois avant impôt, 70 k€ environ 4 600 €.

Un budget trop court pour un senior ne se rattrape pas en entretien. Mieux vaut viser dès le départ un développeur moins expérimenté, si ce qu'il a écrit est déjà solide.

## Ce que demandent les autres employeurs

| Dans les offres | Full-stack | Backend | Lead dev |
|---|---|---|---|
| Offres lues | 322 | 212 | 212 |
| Chiffrent l'expérience | 142 | 96 | 98 |
| Dont 5 ans et plus | 76 | 68 | 78 |
| Dont 2 ans ou moins | 18 | 6 | 3 |
| Rédigées en anglais | 28 % | 46 % | 17 % |

Quand l'offre donne un nombre de jours de télétravail, c'est le plus souvent deux par semaine. Cinq ans d'expérience et deux jours chez soi : si votre annonce s'arrête là, elle ressemble à toutes les autres. Ce qui la distingue, c'est le travail à faire, et la fourchette de salaire : quatre offres sur cinq ne la donnent pas.

## Ce que nous vérifions avant de vous présenter quelqu'un

Deux développeurs peuvent avoir le même CV et ne pas avoir fait le même travail. Quand leur code est public, nous regardons :

- **Qui l'a accepté.** Une pull request est une modification proposée à un projet. Quand elle est acceptée chez quelqu'un d'autre, celui qui veille sur ce projet l'a déjà relue.
- **Comment ce code est fait :** la structure, les tests, la gestion des erreurs.
- **Comment la personne discute.** Sa réponse à une critique annonce les relectures dans votre équipe.
- **À qui il est, et de quand il date.** Un exercice recopié ne compte pas.

Le détail, et ce qui ne nous impressionne pas : [comment nous lisons le code](/cabinet-recrutement-code-github).

Beaucoup de bons développeurs n'ont rien de public, et ce n'est pas un mauvais signe. Nous jugeons alors leur parcours : ce qu'ils ont construit, avec qui, et la part qui leur revient.

## Trois questions à poser en entretien

Elles servent même si vous ne codez pas. Écoutez si la réponse contient des faits.

- **« Quel est le dernier changement que vous avez mis en production ? »** Une bonne réponse part du problème, cite une solution écartée, et dit ce qui a été vérifié avant la mise en ligne.
- **« Quelle remarque d'un collègue vous a fait réécrire votre code ? »** Vous cherchez un cas précis, et un argument qu'il reconnaît. « Ça n'arrive jamais » est une mauvaise nouvelle.
- **« Qu'est-ce qu'un agent d'IA écrit à votre place, et que refusez-vous de lui laisser ? »** Une bonne réponse décrit un contrôle : des tests, une relecture, des sujets qu'il ne délègue pas.

## Ce que demande une recherche

Cet automne, nous avons mené six recherches d'ingénieurs expérimentés :

| Étape | Ingénieurs |
|---|---|
| Contactés, un par un | 1 141 |
| Ont répondu | 215 |
| Ont pris un appel avec nous | 53 |
| Présentés au client | 25 |

Il faut donc écrire à environ 46 personnes bien choisies pour en présenter une. C'est ce travail que vous nous confiez.

## Ce qui fait échouer une recherche

- **Deux postes dans une annonce.** « Développeur, DevOps et un peu de data » écarte ceux qui font très bien l'un des trois.
- **Un critère ajouté en route.** Les personnes déjà contactées ne conviennent plus, et le travail repart de zéro.
- **Dix jours de silence après un entretien.** La personne a un emploi, et sans doute d'autres discussions en cours.
- **Un décideur qui arrive à la fin.** Celui qui a le dernier mot doit rencontrer le premier candidat, pour corriger la recherche tant qu'il est temps.

## Comment ça se passe

1. **Le poste.** Un appel pour comprendre ce que la personne va construire, et retenir trois critères, ceux qui comptent vraiment.
2. **La liste.** Nous cherchons, surtout sur GitHub, ceux qui ont déjà fait ce travail. Nous lisons leur code, et nous écartons beaucoup.
3. **Les messages.** Chacun reçoit le sien, écrit à partir de ce qu'il a construit.
4. **La rencontre.** Nous parlons d'abord à la personne. Vous la voyez quand elle connaît le poste et qu'elle a envie d'en discuter.

Vous payez un honoraire quand vous embauchez, rien avant. C'est 20 % du salaire annuel : [nos honoraires](/pricing).

## Pour aller plus loin

- [Comment recruter un développeur](/blog/comment-recruter-un-developpeur), si vous voulez le faire vous-même.
- [Recruter un développeur senior](/blog/recruter-un-developpeur-senior) : où le trouver, comment le faire répondre.
- [Les salaires informatiques à Paris](/blog/salaire-informatique-paris), par métier, par niveau et par techno.
- [Le prix d'un cabinet de recrutement](/blog/prix-cabinet-recrutement-developpeur) : ce que facture le marché, et ce qui se négocie.
- [Tech lead](/fiches-metier/tech-lead) et [staff engineer](/fiches-metier/staff-engineer) : ce que ces titres recouvrent, et ce que les annonces en demandent.
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Quand passer par un cabinet plutôt que recruter seul ?",
      "Recrutez seul si quelqu'un dans l'équipe sait lire du code et peut y passer plusieurs jours : trouver, lire, écrire, relancer. Passez par un cabinet quand ce temps manque, quand les candidatures reçues ne conviennent pas, ou quand personne chez vous ne peut juger le niveau technique.",
    ],
    [
      "Combien coûte un cabinet spécialisé en développeurs ?",
      "Sur le marché, c'est le plus souvent un pourcentage du brut annuel de la personne, dû à l'embauche. Chez nous, c'est 20 % du fixe, dont la moitié à la fin de la période d'essai, si la personne est encore là. Il n'y a ni acompte ni abonnement. Si vous n'embauchez personne, vous ne payez rien.",
    ],
    [
      "Combien de temps faut-il prévoir ?",
      "Près de six mois avant son premier jour chez vous. Un recrutement de cadre prend 12 semaines en moyenne, selon l'étude 2026 de l'Apec, et un cadre sous convention Syntec doit ensuite trois mois de préavis. Ce que vous pouvez raccourcir, c'est l'attente entre deux entretiens et le temps de décider.",
    ],
    [
      "Nous n'avons personne de technique. Est-ce un problème ?",
      "Non. Nous sommes ingénieurs : nous lisons le code et nous vous disons, avec des mots simples, ce qu'il montre et ce qu'il ne montre pas. Vous gardez ce que vous jugez mieux que nous : la clarté de la personne, son envie, et l'accord avec votre façon de travailler.",
    ],
    [
      "Combien de candidats allons-nous rencontrer ?",
      "Peu. Sur nos six recherches de l'automne, nous avons présenté 25 personnes, environ quatre par poste. Nous avons lu leur travail et nous leur avons parlé : vous ne triez pas une pile de CV. Si aucune ne convient, vous nous dites pourquoi, et la recherche continue avec cette information.",
    ],
    [
      "Quelle différence avec une ESN ?",
      "Une ESN vous envoie un de ses salariés, le temps d'une mission. Nous cherchons quelqu'un que vous embauchez en CDI, dans votre équipe. Ce qu'il apprend de votre produit reste donc chez vous, et c'est vous qui décidez de son travail.",
    ],
    [
      "Travaillez-vous en exclusivité ?",
      "Non. Vous pouvez chercher de votre côté, ou avec un autre cabinet, en même temps que nous. Veillez seulement à ce qu'un développeur ne reçoive pas deux messages pour le même poste : il y verrait un manque d'organisation, et répondrait moins volontiers.",
    ],
  ],
};

const en: RoleText = {
  title: "Developer Recruitment Agency in Paris, France · Azerit",
  desc: "Developer recruitment agency in Paris, France: backend, full-stack, lead dev. We read their code before introducing them to you. No hire, no fee.",
  h1: ["", "Developer", " recruitment agency in Paris."],
  lede: "Backend, full-stack, lead dev: we look for those who have already built what you are hiring for, and we read their code before introducing them to you.",
  body: `
## Which developer do you need?

| What you are missing | The person | What they should have done already |
|---|---|---|
| Complete features, delivered fast | [Full-stack](/cabinet-recrutement-developpeur-full-stack) | Taken a feature from the database to the screen |
| A service that holds the load and loses nothing | [Backend](/cabinet-recrutement-developpeur-backend) | Kept a service and its database running in production |
| Someone who makes the calls and reviews the others' work | Lead dev | Chosen an architecture and reviewed a team's work, while still writing code |
| A first engineer, when nothing exists yet | [Founding engineer](/cabinet-recrutement-founding-engineer) | Built a product almost alone |

Torn between two lines? Look at what is blocking your team this quarter. If ideas are waiting to be built, take a full-stack developer. If the product slows down or goes down, a backend developer. If three developers wait for a decision every day, a lead dev.

We recruit on permanent contracts (CDI, in France), for your own team, in Paris and the Paris region. We do not place consultants.

## How much does a developer earn in Paris?

Here is what employers display in the Paris region, in gross annual fixed pay, by the level written in the title of the posting:

| Role | No level stated | Senior | Lead |
|---|---|---|---|
| Full-stack | €50k to €60k | €60k to €75k | €73k to €88k |
| Backend | too few postings | €64k to €75k | €70k to €93k |
| All tech roles | €50k to €60k | €63k to €80k | €70k to €88k |

The technology matters too. Here, all levels together:

| Technology named in the posting | Median range |
|---|---|
| Rust | €70k to €95k |
| TypeScript | €62k to €75k |
| Python | €60k to €80k |
| React | €60k to €80k |
| C++ | €55k to €71k |
| Java | €55k to €70k |
| Angular | €55k to €65k |

These ranges are medians, drawn from our survey of late 2026: 449 postings from 225 employers. Rust looks very high partly because more than half of its postings are for a senior or a lead.

When you talk to the candidate, translate into net pay (after social contributions): €60k gross comes to about €3,930 a month before income tax, €70k to about €4,600.

A budget too small for a senior cannot be made up for in the interview. It is better to aim from the start for a less experienced developer, if what they have written is already solid.

## What other employers ask for

| In the postings | Full-stack | Backend | Lead dev |
|---|---|---|---|
| Postings read | 322 | 212 | 212 |
| Give a number of years of experience | 142 | 96 | 98 |
| Of which 5 years or more | 76 | 68 | 78 |
| Of which 2 years or less | 18 | 6 | 3 |
| Written in English | 28% | 46% | 17% |

When the posting gives a number of remote work days, it is most often two a week. Five years of experience and two days at home: if your posting stops there, it looks like all the others. What sets it apart is the work to be done, and the salary range: four postings in five do not give one.

## What we check before introducing someone to you

Two developers can have the same CV and not have done the same work. When their code is public, we look at:

- **Who accepted it.** A pull request is a change proposed to a project. When it is accepted in someone else's project, the person who looks after that project has already reviewed it.
- **How the code is built:** the structure, the tests, the error handling.
- **How the person discusses.** Their answer to a criticism tells you what code reviews will be like in your team.
- **Whose it is, and how old it is.** A copied exercise does not count.

The detail, and what does not impress us: [how we read code](/cabinet-recrutement-code-github).

Many good developers have nothing public, and that is not a bad sign. We then judge their career: what they have built, with whom, and which part of it is theirs.

## Three questions to ask in an interview

They are useful even if you do not code. Listen for facts in the answer.

- **"What is the last change you deployed to production?"** A good answer starts from the problem, names a solution that was ruled out, and says what was checked before going live.
- **"Which comment from a colleague made you rewrite your code?"** You are looking for a specific case, and an argument they acknowledge. "That never happens" is bad news.
- **"What does an AI agent write for you, and what do you refuse to leave to it?"** A good answer describes a form of control: tests, a review, subjects they do not delegate.

## What a search takes

This autumn, we ran six searches for experienced engineers:

| Step | Engineers |
|---|---|
| Contacted, one by one | 1,141 |
| Replied | 215 |
| Had a call with us | 53 |
| Introduced to the client | 25 |

So it takes writing to about 46 well-chosen people to introduce one. That is the work you hand over to us.

## What makes a search fail

- **Two jobs in one posting.** "Developer, DevOps and a bit of data" rules out those who do one of the three very well.
- **A criterion added along the way.** The people already contacted no longer fit, and the work starts again from zero.
- **Ten days of silence after an interview.** The person has a job, and probably other conversations under way.
- **A decision-maker who arrives at the end.** Whoever has the final say should meet the first candidate, to correct the search while there is still time.

## How it works

1. **The role.** A call to understand what the person will build, and to settle on three criteria, the ones that really matter.
2. **The list.** We look, mostly on GitHub, for those who have already done this work. We read their code, and we rule out many.
3. **The messages.** Each person receives their own, written from what they have built.
4. **The meeting.** We talk to the person first. You see them once they know the role and want to discuss it.

You pay a fee when you hire, nothing before. It is 20% of the gross annual salary: [our fee](/pricing).

## To go further

- [How to hire a developer](/blog/comment-recruter-un-developpeur), if you want to do it yourself.
- [Hiring a senior developer](/blog/recruter-un-developpeur-senior): where to find them, how to get them to reply.
- [Tech salaries in Paris](/blog/salaire-informatique-paris), by role, by level and by technology.
- [The price of a recruitment agency](/blog/prix-cabinet-recrutement-developpeur): what the market charges, and what can be negotiated.
- [Tech lead](/fiches-metier/tech-lead) and [staff engineer](/fiches-metier/staff-engineer): what these titles cover, and what the postings ask for.
- [IT recruitment agency in Paris](/cabinet-recrutement-informatique-paris): all the roles we recruit, and their salaries.
`,
  faq: [
    [
      "When should we use an agency rather than hire on our own?",
      "Hire on your own if someone on the team can read code and can spend several days on it: finding, reading, writing, following up. Use an agency when that time is missing, when the applications you receive do not fit, or when nobody on your side can judge the technical level.",
    ],
    [
      "How much does a specialist agency for developers cost?",
      "On the market, it is most often a percentage of the person's gross annual salary, due on hiring. With us, it is 20% of fixed pay, half of it at the end of the trial period, if the person is still there. There is no retainer and no subscription. No hire, no fee.",
    ],
    [
      "How much time should we allow?",
      "Nearly six months before the person's first day with you. Hiring an engineer or manager-level employee takes 12 weeks on average, according to the 2026 study by Apec, France's executive employment agency, and at that level, an employee under the Syntec agreement, the one many tech companies apply, then owes three months' notice. What you can shorten is the wait between two interviews and the time it takes to decide.",
    ],
    [
      "We have nobody technical. Is that a problem?",
      "No. We are engineers: we read the code and we tell you, in plain words, what it shows and what it does not show. You keep what you judge better than we do: how clear the person is, how much they want the job, and how well they fit your way of working.",
    ],
    [
      "How many candidates will we meet?",
      "Few. Across our six searches this autumn, we introduced 25 people, about four per role. We have read their work and talked to them: you do not sort through a pile of CVs. If none of them fits, you tell us why, and the search continues with that information.",
    ],
    [
      "How are you different from an IT services firm (ESN, in French)?",
      "An IT services firm sends you one of its employees, for the length of an assignment. We look for someone you hire on a permanent contract, in your team. What they learn about your product therefore stays with you, and you are the one who decides on their work.",
    ],
    [
      "Do you work on an exclusive basis?",
      "No. You can search on your own, or with another agency, at the same time as us. Just make sure that a developer does not receive two messages for the same role: they would see a lack of organisation in it, and would be less willing to reply.",
    ],
  ],
};

const role: Role = { slug: "cabinet-recrutement-developpeur", fr, en };

export default role;

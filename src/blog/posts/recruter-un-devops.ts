import type { Post } from "../posts";

// Our figures: the DevOps, SRE and cloud postings of direct employers in
// Île-de-France, Oct 4 to Dec 22, 2026 (company_jobs, app-azerit; same
// postings as offres-emploi-tech-ile-de-france): 392 with a full text, 238
// employers. Pay by level: salaire-informatique-paris. Outreach (1,141
// contacted, 25 presented): recruter-un-developpeur-senior. The GitHub count
// (98 accounts) is its public search, run on Dec 23, 2026. The company in the
// job description is made up. No client or candidate is named.
const post: Post = {
  slug: "recruter-un-devops",
  date: "2026-12-23",
  author: "Jacques Mougeot",
  category: "sourcing",
  cover: {
    figure: { en: "22%", fr: "22 %" },
    caption: {
      en: "of DevOps postings mention on-call duty (Azerit, 392 postings, Paris region, late 2026)",
      fr: "des offres DevOps parlent de l'astreinte (Azerit, 392 offres, Île-de-France, fin 2026)",
    },
  },
  sources: [
    {
      url: "https://code.travail.gouv.fr/code-du-travail/l3121-9",
      en: "French Labour Code, article L3121-9: what on-call duty is, and what it is owed (read on Dec 23, 2026)",
      fr: "Code du travail, article L3121-9 : l'astreinte et sa contrepartie (consulté le 23 décembre 2026)",
    },
    {
      url: "https://code.travail.gouv.fr/code-du-travail/l3121-10",
      en: "French Labour Code, article L3121-10: on-call duty and rest periods",
      fr: "Code du travail, article L3121-10 : l'astreinte et le repos",
    },
    {
      url: "https://code.travail.gouv.fr/code-du-travail/l3121-11",
      en: "French Labour Code, article L3121-11: on-call duty set up by agreement",
      fr: "Code du travail, article L3121-11 : l'astreinte mise en place par un accord",
    },
    {
      url: "https://code.travail.gouv.fr/code-du-travail/l3121-12",
      en: "French Labour Code, article L3121-12: on-call duty without an agreement, fifteen days' notice",
      fr: "Code du travail, article L3121-12 : l'astreinte sans accord, le délai de quinze jours",
    },
    {
      url: "https://code.travail.gouv.fr/code-du-travail/l1221-8",
      en: "French Labour Code, article L1221-8: telling candidates how they will be assessed",
      fr: "Code du travail, article L1221-8 : informer le candidat des méthodes d'évaluation",
    },
    {
      url: "https://sre.google/sre-book/being-on-call/",
      en: "Google, Site Reliability Engineering, chapter 11, Being On-Call",
      fr: "Google, Site Reliability Engineering, chapitre 11, Being On-Call (en anglais)",
    },
    {
      url: "https://sre.google/sre-book/accelerating-sre-on-call/",
      en: "Google, Site Reliability Engineering, chapter 28, Accelerating SREs to On-Call and Beyond",
      fr: "Google, Site Reliability Engineering, chapitre 28, Accelerating SREs to On-Call and Beyond (en anglais)",
    },
    {
      url: "https://cloudnativedays.fr/intervenants/2026",
      en: "Cloud Native Days France, speakers of the 2026 edition (in French)",
      fr: "Cloud Native Days France, intervenants de l'édition 2026",
    },
    {
      url: "https://www.michaelpage.fr/grilles-de-salaires/technology",
      en: "Michael Page, 2027 salary grids, technology: fixed gross annual pay, Paris region (in French)",
      fr: "Michael Page, grilles de salaires 2027, technology : fixe brut annuel en région parisienne",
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
    title: "How to hire a DevOps engineer in Paris: profile, pay, interview",
    description:
      "Hiring a DevOps engineer: which profile you need, a job description to copy, where to look, interview questions, the pay shown in Paris and on-call rules.",
    body: `
To hire a DevOps engineer, start with what goes wrong today. Painful releases, a service that goes down, servers nobody understands: each one calls for a different person. In late 2026 we read 392 DevOps, SRE and cloud postings from 238 employers in the Paris region. Here is what they ask for, what they pay, and how to choose.

## DevOps, SRE or systems administrator: which one do you need?

| What you live with | Who to hire | What they change |
|---|---|---|
| Releasing takes an evening, and everyone dreads it | DevOps engineer | The path from code to customers becomes automatic, and can be undone |
| Customers see the outages before you do | SRE, the engineer in charge of reliability | You decide how much downtime is acceptable, measure it, and fix the causes |
| Several teams wait for someone to create an environment for them | Platform engineer | Developers serve themselves, with in-house tools |
| Accounts, laptops and the office network cause trouble | Systems and network administrator | Everyday IT works, backups included |

Don't rely on titles: two companies put different things behind the same one. Go back over your last three months instead, and write down every time someone stopped coding to deal with a server. That list is your job description.

## When should you hire, and at what level?

- **Nobody looks after production, and it shows.** Hire someone who has already been down this road once, from manual releases to automatic ones. They will be alone, so they must know how to pick the simple tool.
- **A developer does it on top of everything else.** Look for someone who likes taking over what exists. And first ask that developer whether they want the job.
- **You already have a small team.** Hire what it lacks: networking, security, databases. Not one more copy of the same profile.
- **You have a single application, and your hosting provider runs the servers.** Wait. A short contract is often enough to automate the releases.

What about a junior? Out of 160 postings that put a number on experience, 14 accept two years or less. It can work if someone reviews their changes. Not for a first hire: nobody would see the mistakes coming.

## What employers ask for

- **Experience.** The median is 5 years. 42 postings ask for three or four years, 104 for five or more.
- **Tools.** Kubernetes, which runs applications across a group of servers, is in 58% of postings. Terraform, which describes the infrastructure in files, is in 50%. Then comes Python, 44%.
- **Remote work.** 69 postings give a number of days: two a week in 45 of them. Fully remote is rare: 8 postings out of the 147 whose rhythm is clear. If you can offer it, say so in the first line.
- **English.** Nearly one posting in three is written in English.

## A job description to copy

An example, for a made-up company. Replace each line with yours, and leave in what goes wrong: it is the reason you are hiring.

> **DevOps engineer, permanent contract, Paris.** We make booking software. Twelve developers, production on AWS, one Kubernetes cluster.

> **What you will find.** Two releases a week, always launched by the same person. Half of the infrastructure is in Terraform, the rest was created by hand. Daily backups that nobody has ever tried to restore.

> **A year from now.** Every developer ships alone, and rolls back alone when it goes wrong. Production can be rebuilt from the repository. Our alerts tell us about an outage before our customers do.

> **What you must already know.** You have run a production that customers depended on. Kubernetes and Terraform. The rest is learned here.

> **On-call.** One week in six, shared with the developers. [Amount] per week, and rest after a night spent fixing.

> **Terms.** €70k to €85k gross a year depending on experience, two days a week from home.

> **The steps.** A call, a technical hour with the CTO, a meeting with the team. An answer within a week.

Stop at two required tools. Someone who knows one infrastructure language soon learns another. Someone who has never been responsible for a production doesn't pick that up from the documentation.

## Where do you find a DevOps engineer?

Not by city. On December 23, 2026, GitHub returned 98 accounts for \`type:user location:Paris language:hcl\`, the people who say they are in Paris and write mostly HCL, the language of Terraform. Start from the projects instead.

A company's infrastructure stays private. The building blocks are public, and some of the people who use them fix them:

- **Terraform modules,** ready-made pieces of infrastructure: \`topic:terraform-module language:hcl pushed:>2026-06-01 stars:20..1000\`
- **Helm charts,** which install software on Kubernetes: \`topic:helm-chart pushed:>2026-06-01 stars:20..1000\`
- **Kubernetes operators,** programs that run software in place of a human: \`topic:kubernetes-operator language:go pushed:>2026-06-01 stars:20..1000\`
- **Fixes accepted in a well-known project,** such as Argo CD, Prometheus or cert-manager. Search the repository's pull requests for \`is:pr is:merged\`. When the author is an outsider, someone in charge of the project read the work and took it.
- **The Terraform providers of OVHcloud and Scaleway,** two French hosts. Fixing them from the outside means already using them: a good lead for finding someone in France.

Then open the code, and look at three things. **What the fix solves:** an update that cut the service, a password that ended up in the logs, a server destroyed by mistake. **The default settings:** cautious, with an example that works. **How changes are handled:** a version number, a note for those upgrading. People who think of their users will think of your production.

The rest of the method is in [how to source engineers on GitHub](/blog/how-to-source-engineers-on-github).

Many very good people have nothing public. For them, start from the employers whose service cannot stop: payments, ticketing, online games. Look for the neighbouring titles too, such as systems, cloud, infrastructure or production engineer. Conference programmes help as well: Cloud Native Days France publishes its speakers' names, often with their employer.

Aim wide: our six searches for experienced engineers this fall took 1,141 first messages to introduce 25 people. In yours, say what is broken, how on-call works and the pay range.

## The interview: six questions, and what to listen for

| Question | A good answer | A warning sign |
|---|---|---|
| Which outage taught you the most? | What they saw first, how the service came back, what is different since | They tell it like a spectator |
| Tell me about your last Kubernetes upgrade. | A dry run, an order, something that broke anyway | "The host takes care of it", without knowing what the host does |
| The cloud bill doubled in a month. Where do you start? | By service and by date, to find what changed, then a spending alert | Switching providers |
| Which alert did you delete, and why? | It fired for nothing, or nobody could act on it | They never deleted one |
| A developer wants to ship on a Friday at 5 pm. What do you say? | They ask what changes, and how fast it can be undone | Yes or no, on principle |
| How does a newcomer get access to production? | A named account, limited rights, a log, removal when they leave | A shared password |

You can hear the difference without being in the trade: someone who was there gives a time, a figure, a tool.

## The exercise: replay one of your outages

Google trains its SREs with a role play: a game master describes an outage, two people look for the cause, for 30 to 60 minutes. Borrow the idea, with an outage you really had.

1. **Pick an outage that is closed,** and remove the names and passwords.
2. **Give what you knew in the first minute:** the alert, a graph, a customer's message.
3. **Answer the candidate's questions** with what you could see at the time, nothing more.
4. **After 45 minutes, tell them how it really ended,** and ask what they would change.

Watch what comes first: getting the service back, or looking for the cause. A good candidate brings the service back, warns people, then investigates.

Use the same outage for everyone, with nothing to prepare at home. And describe the exercise beforehand: article L1221-8 of the French Labour Code requires you to tell candidates how they will be assessed.

## What should you pay?

Fixed gross annual pay shown by employers in the Paris region:

| Level in the title | Median range |
|---|---|
| DevOps, SRE or cloud, no level | €51k to €66k |
| Senior | €70k to €97k |
| Lead | €78k to €90k |

These ranges come from 53 postings that show a salary, 19 of them senior and 10 lead. That is too few to conclude that a lead earns less than a senior. [Tech salaries in Paris](/blog/salaire-informatique-paris) compares them with other jobs.

If your list looks more like a systems and network administrator's, the budget is different: Michael Page puts that job between €36k and €55k in its 2027 grid, for the same region.

## On-call: settle it before you post the job

On-call duty (astreinte in French) means staying reachable away from work, ready to step in if production goes down. Only 22% of the postings mention it. In the others, the candidate has to ask.

What the French Labour Code says, in articles L3121-9 to L3121-12:

- **It is compensated,** in money or in rest, even when the phone stays silent.
- **Stepping in is work.** That time counts as working time. The remaining hours count as rest.
- **It is set up by an agreement,** company-wide or, failing that, industry-wide. Without one, you set the rules yourself, after consulting the works council (CSE), if you have one, and informing the labour inspectorate.
- **Without an agreement, each person's schedule is given fifteen days ahead.** In exceptional circumstances it can be shorter, but never less than one clear day.

Check your collective agreement too: it may say more.

How many people should share the phone? Google counts at least eight to cover day and night from a single site, with two engineers on call at a time. Each one then takes a week a month. With fewer than eight, cover fewer hours, only wake someone for what stops your customers, and include the developers.

## The mistakes that sink the search

1. **Looking for an SRE at an administrator's salary.** The job was written from a list of tools, not from what goes wrong.
2. **Hiring so that developers no longer have to think about production.** They ship, someone else fixes, and that someone leaves.
3. **Mistaking a certification for experience.** It proves someone studied, not that they ever repaired anything.
4. **Hiding the state of things, or the on-call.** The candidate will ask in the end, just when you thought you were done.

## Frequently asked questions

**When can a DevOps engineer start?** About six months after you open the job. Apec counts 12 weeks for the average hire at engineer or manager level in France, and notice is three months for an engineer under the Syntec agreement.

**Contractor or permanent hire?** A contractor suits work with an end: a migration, a first release pipeline. Have everything written down, in your repository. On-call duty and daily maintenance need someone who stays.

**How do you assess a DevOps engineer when nobody on the team is technical?** Borrow an engineer you trust for the exercise. Do the outage question yourself, and keep asking "and then?". Someone who lived through it always has a next step to tell.

If you would rather hand over the search, that is our job: [DevOps and SRE recruitment agency](/cabinet-recrutement-devops-sre).

## Method and limits

- **The postings.** 392 DevOps, SRE and cloud jobs in the Paris region, whose full text we have. Direct employers only, October 4 to December 22, 2026.
- **What isn't written isn't refused.** A posting may leave out on-call duty or remote work, and raise it in the interview.
- **The law.** This is a summary of the articles, not legal advice. Have your on-call rules checked before you apply them.
`,
  },
  fr: {
    title: "Recruter un DevOps : quel profil, quel salaire, quelles questions",
    description:
      "Recruter un DevOps : choisir le bon profil, une fiche de poste à copier, où chercher, les questions d'entretien, les salaires affichés à Paris et l'astreinte.",
    body: `
Pour recruter un DevOps, partez de ce qui va mal aujourd'hui. Des mises en production pénibles, un service qui tombe, des serveurs que personne ne comprend : à chaque problème sa personne. Fin 2026, nous avons lu 392 offres DevOps, SRE et cloud de 238 employeurs d'Île-de-France. Voici ce qu'elles demandent, ce qu'elles paient, et comment choisir.

## DevOps, SRE ou administrateur système : lequel vous manque ?

| Ce que vous vivez | Qui recruter | Ce qu'il change |
|---|---|---|
| Mettre en production prend une soirée, et tout le monde la redoute | Ingénieur DevOps | Le chemin entre le code et les clients devient automatique, avec un retour en arrière possible |
| Vos clients voient les pannes avant vous | SRE, l'ingénieur chargé de la fiabilité | Vous fixez un niveau de pannes acceptable, vous le mesurez, vous traitez les causes |
| Plusieurs équipes attendent qu'on leur crée un environnement | Platform engineer | Les développeurs se servent seuls, avec des outils maison |
| Les comptes, les ordinateurs et le réseau du bureau posent problème | Administrateur systèmes et réseaux | L'informatique de tous les jours marche, sauvegardes comprises |

Ne vous fiez pas aux titres : deux entreprises ne mettent pas la même chose derrière le même mot. Reprenez plutôt vos trois derniers mois, et notez chaque fois que quelqu'un a arrêté de coder pour s'occuper d'un serveur. Cette liste est votre fiche de poste.

## Quand recruter, et à quel niveau ?

- **Personne ne s'occupe de la production, et ça se voit.** Prenez quelqu'un qui a déjà fait ce chemin une fois, des mises en production à la main jusqu'aux automatiques. Il sera seul : il doit savoir choisir l'outil simple.
- **Un développeur s'en charge en plus du reste.** Cherchez quelqu'un qui aime reprendre l'existant. Et demandez d'abord à ce développeur si le poste l'intéresse.
- **Vous avez déjà une petite équipe.** Recrutez ce qui lui manque : le réseau, la sécurité, les bases de données. Pas une copie de plus du même profil.
- **Vous n'avez qu'une application, et votre hébergeur s'occupe des serveurs.** Attendez. Un freelance, sur une courte période, suffit souvent pour automatiser les mises en production.

Et un junior ? Sur 160 offres qui chiffrent l'expérience, 14 acceptent deux ans ou moins. Cela peut marcher si quelqu'un relit ses changements. Pas pour un premier poste : personne ne verrait venir les erreurs.

## Ce que demandent les employeurs

- **L'expérience.** La médiane est de 5 ans. 42 offres demandent trois ou quatre ans, 104 en demandent cinq ou plus.
- **Les outils.** Kubernetes, qui fait tourner les applications sur un groupe de serveurs, est dans 58 % des offres. Terraform, qui décrit l'infrastructure dans des fichiers, dans 50 %. Puis Python, 44 %.
- **Le télétravail.** 69 offres donnent un nombre de jours : deux par semaine pour 45 d'entre elles. Le poste entièrement à distance est rare, 8 offres sur les 147 dont le rythme est clair. Si vous pouvez le proposer, dites-le dès la première ligne.
- **L'anglais.** Près d'une annonce sur trois est rédigée en anglais.

## Une fiche de poste à copier

Un exemple, pour une entreprise inventée. Remplacez chaque ligne par la vôtre, et laissez ce qui va mal : c'est la raison pour laquelle vous recrutez.

> **Ingénieur DevOps, CDI, Paris.** Nous éditons un logiciel de réservation. Douze développeurs, une production sur AWS, un cluster Kubernetes.

> **Ce que vous trouverez.** Deux mises en production par semaine, toujours lancées par la même personne. La moitié de l'infrastructure est dans Terraform, le reste a été créé à la main. Des sauvegardes chaque jour, que personne n'a jamais essayé de restaurer.

> **Dans un an.** Chaque développeur livre seul, et annule seul quand ça se passe mal. La production se reconstruit à partir du dépôt. Nos alertes nous préviennent d'une panne avant nos clients.

> **Ce qu'il faut déjà savoir faire.** Vous avez tenu une production dont des clients dépendaient. Kubernetes et Terraform. Le reste s'apprend ici.

> **L'astreinte.** Une semaine sur six, partagée avec les développeurs. [Montant] par semaine, et du repos après une nuit de dépannage.

> **Les conditions.** 70 à 85 k€ brut par an selon l'expérience, deux jours de télétravail par semaine.

> **Les étapes.** Un appel, une heure technique avec le CTO, une rencontre avec l'équipe. Une réponse sous une semaine.

Arrêtez-vous à deux outils obligatoires. Qui connaît un langage d'infrastructure en apprend vite un autre. Qui n'a jamais répondu d'une production ne l'apprendra pas dans une documentation.

## Où trouver un DevOps ?

Pas par ville. Le 23 décembre 2026, GitHub renvoyait 98 comptes pour \`type:user location:Paris language:hcl\`, soit les gens qui se disent à Paris et écrivent surtout en HCL, le langage de Terraform. Partez plutôt des projets.

L'infrastructure d'une entreprise reste privée. Les briques, elles, sont publiques, et certains de ceux qui s'en servent les réparent :

- **Les modules Terraform,** des morceaux d'infrastructure prêts à l'emploi : \`topic:terraform-module language:hcl pushed:>2026-06-01 stars:20..1000\`
- **Les charts Helm,** qui installent un logiciel sur Kubernetes : \`topic:helm-chart pushed:>2026-06-01 stars:20..1000\`
- **Les opérateurs Kubernetes,** des programmes qui gèrent un logiciel à la place d'un humain : \`topic:kubernetes-operator language:go pushed:>2026-06-01 stars:20..1000\`
- **Les corrections acceptées dans un projet connu,** comme Argo CD, Prometheus ou cert-manager. Cherchez \`is:pr is:merged\` dans les pull requests du dépôt. Quand l'auteur n'est pas de la maison, un responsable du projet l'a relu et accepté.
- **Les fournisseurs Terraform d'OVHcloud et de Scaleway,** deux hébergeurs français. Les corriger de l'extérieur, c'est déjà s'en servir : une bonne piste pour trouver quelqu'un en France.

Ouvrez ensuite le code, et regardez trois choses. **Ce que la correction règle :** une mise à jour qui coupait le service, un mot de passe qui finissait dans les journaux, un serveur détruit par erreur. **Les réglages par défaut :** prudents, avec un exemple qui marche. **La façon de traiter un changement :** un numéro de version, une note pour ceux qui mettent à jour. Qui pense à ses utilisateurs pensera à votre production.

La suite de la méthode est dans [sourcer des développeurs sur GitHub](/blog/how-to-source-engineers-on-github).

Beaucoup de très bons profils n'ont rien de public. Pour eux, partez des employeurs dont le service ne peut pas s'arrêter : paiement, billetterie, jeu en ligne. Cherchez aussi les titres voisins : ingénieur système, cloud, infrastructure, production. Les programmes de conférences aident : Cloud Native Days France publie le nom de ses intervenants, souvent avec leur employeur.

Visez large : cet automne, pour six postes d'ingénieurs expérimentés, 1 141 personnes contactées ont donné 25 présentations. Dès le premier message, dites ce qui ne marche pas, l'astreinte et la fourchette.

## L'entretien : six questions, et ce qu'il faut entendre

| Question | Une bonne réponse | Un signal d'alerte |
|---|---|---|
| Quelle panne vous a le plus appris ? | Ce qu'il a vu en premier, comment le service est revenu, ce qui a changé depuis | Il la raconte en spectateur |
| Racontez votre dernière montée de version de Kubernetes. | Une répétition à blanc, un ordre, quelque chose qui a cassé quand même | « L'hébergeur s'en occupe », sans savoir ce qu'il fait |
| La facture cloud a doublé en un mois. Par où commencez-vous ? | Par service et par date, pour trouver ce qui a changé, puis une alerte sur la dépense | Changer d'hébergeur |
| Quelle alerte avez-vous supprimée, et pourquoi ? | Elle sonnait pour rien, ou personne ne pouvait agir | Il n'en a jamais supprimé |
| Un développeur veut livrer un vendredi à 17 heures. Que dites-vous ? | Il demande ce qui change, et en combien de temps on peut l'annuler | Oui ou non, par principe |
| Comment un nouvel arrivant accède-t-il à la production ? | Un compte à son nom, des droits limités, une trace, un retrait au départ | Un mot de passe partagé |

La différence s'entend même sans être du métier : celui qui y était donne une heure, un chiffre, un outil.

## La mise en situation : rejouez une de vos pannes

Google entraîne ses SRE avec un jeu de rôle : un meneur décrit une panne, deux personnes en cherchent la cause, pendant 30 à 60 minutes. Reprenez l'idée, avec une panne que vous avez vraiment eue.

1. **Choisissez une panne terminée,** et retirez-en les noms et les mots de passe.
2. **Donnez ce que vous saviez à la première minute :** l'alerte, un graphique, le message d'un client.
3. **Répondez aux questions du candidat** avec ce que vous pouviez voir à ce moment-là, rien de plus.
4. **Au bout de 45 minutes, racontez la vraie fin,** et demandez ce qu'il changerait.

Regardez ce qui vient en premier : rétablir le service, ou chercher la cause. Un bon candidat rétablit, prévient, puis enquête.

Prenez la même panne pour tous, sans rien à préparer à la maison. Et décrivez l'exercice avant : l'article L1221-8 du Code du travail vous oblige à dire au candidat comment il sera évalué.

## Quel salaire pour un DevOps ?

En fixe brut annuel, ce qu'affichent les employeurs d'Île-de-France :

| Niveau dans le titre | Fourchette médiane |
|---|---|
| DevOps, SRE ou cloud, sans niveau | 51 à 66 k€ |
| Senior | 70 à 97 k€ |
| Lead | 78 à 90 k€ |

Ces fourchettes viennent de 53 offres qui montrent un salaire, dont 19 de senior et 10 de lead. C'est trop peu pour conclure qu'un lead gagne moins qu'un senior. [Les salaires informatiques à Paris](/blog/salaire-informatique-paris) les comparent aux autres métiers.

Si votre liste ressemble plus à celle d'un administrateur systèmes et réseaux, le budget change : Michael Page situe ce poste entre 36 et 55 k€ dans sa grille 2027, pour la même région.

## L'astreinte : réglez-la avant de publier

L'astreinte, c'est rester joignable hors du travail, prêt à intervenir si la production tombe. 22 % seulement des offres en parlent. Dans les autres, c'est au candidat de poser la question.

Ce que dit le Code du travail, aux articles L3121-9 à L3121-12 :

- **Elle se compense,** en argent ou en repos, même quand le téléphone ne sonne pas.
- **Intervenir, c'est travailler.** Ce temps-là est du temps de travail. Les autres heures comptent comme du repos.
- **Elle se met en place par un accord** d'entreprise ou, à défaut, de branche. Sans accord, vous fixez les règles vous-même, après avoir consulté le CSE, si vous en avez un, et informé l'inspection du travail.
- **Sans accord, chacun reçoit son planning quinze jours avant.** Des circonstances exceptionnelles peuvent raccourcir ce délai, jamais à moins d'un jour franc.

Lisez aussi votre convention collective : elle peut en dire plus.

Combien de personnes pour se partager le téléphone ? Google en compte au moins huit pour couvrir le jour et la nuit depuis un seul site, avec deux ingénieurs d'astreinte à la fois. Chacun prend alors une semaine par mois. À moins de huit, couvrez moins d'heures, ne réveillez quelqu'un que pour ce qui arrête vos clients, et incluez les développeurs.

## Les erreurs qui font échouer la recherche

1. **Chercher un SRE au salaire d'un administrateur.** Le poste a été écrit à partir d'une liste d'outils, pas de ce qui va mal.
2. **Recruter pour que les développeurs n'aient plus à penser à la production.** Ils livrent, un autre répare, et cet autre s'en va.
3. **Prendre une certification pour de l'expérience.** Elle prouve des études, pas des pannes réparées.
4. **Cacher l'état des lieux, ou l'astreinte.** Le candidat finira par poser la question, au moment où vous pensiez avoir terminé.

## Questions fréquentes

**Quand un DevOps peut-il arriver ?** Environ six mois après l'ouverture du poste. L'Apec compte 12 semaines pour un recrutement de cadre, et le préavis est de trois mois pour un cadre sous convention Syntec.

**Freelance ou CDI ?** Un freelance convient pour un chantier qui a une fin : une migration, une première chaîne de déploiement. Faites-lui tout écrire, dans votre dépôt. L'astreinte et l'entretien quotidien demandent quelqu'un qui reste.

**Comment évaluer un DevOps quand personne n'est technique dans l'équipe ?** Empruntez un ingénieur de confiance pour la mise en situation. Posez vous-même la question de la panne, et relancez avec « et ensuite ? ». Celui qui l'a vécue a toujours une suite à raconter.

Si vous préférez confier la recherche, c'est notre travail : [cabinet de recrutement DevOps et SRE](/cabinet-recrutement-devops-sre).

## Méthode et limites

- **Les offres.** 392 postes DevOps, SRE et cloud en Île-de-France, dont nous avons le texte complet. Employeurs directs seulement, du 4 octobre au 22 décembre 2026.
- **Un sujet absent n'est pas un refus.** Une offre peut taire l'astreinte ou le télétravail, et en parler en entretien.
- **Le droit.** C'est un résumé des articles, pas un avis juridique. Faites vérifier vos règles d'astreinte avant de les appliquer.
`,
  },
};

export default post;

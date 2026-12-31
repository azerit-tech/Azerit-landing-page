import type { Post } from "../posts";

const post: Post = {
  slug: "recruter-un-cto-startup",
  date: "2026-12-10",
  author: "Jacques Mougeot",
  category: "hiring-signals",
  cover: {
    figure: { en: "24 / 4,759", fr: "24 / 4 759" },
    caption: {
      en: "CVs read for one CTO search in Paris, and the profiles that cleared the bar",
      fr: "CV lus pour une recherche de CTO à Paris, et les profils qui passaient la barre",
    },
  },
  sources: [
    {
      url: "https://www.groupmad.com/blog/barometre-salaires-startup-france/",
      en: "mad, C-level startup salary barometer, Paris (June 2026 update, 32 public sources)",
      fr: "mad, baromètre des salaires C-level en startup, Paris (mise à jour de juin 2026, 32 sources publiques)",
    },
    {
      url: "https://carta.com/data/startup-compensation-h1-2026/",
      en: "Carta, State of Startup Compensation: H1 2026 (median first-hire equity grant)",
      fr: "Carta, State of Startup Compensation : H1 2026 (part médiane de la première embauche)",
    },
    {
      url: "https://carta.com/data/founder-ownership/",
      en: "Carta, Founder Ownership Report 2025 (equity splits in two-founder teams)",
      fr: "Carta, Founder Ownership Report 2025 (partage du capital entre deux fondateurs)",
    },
    {
      url: "https://bpifrance-creation.fr/encyclopedie/financements/recours-a-investisseurs/bons-souscription-parts-createur-dentreprise",
      en: "Bpifrance Création: what BSPCE are and which companies can issue them",
      fr: "Bpifrance Création : les BSPCE, et quelles sociétés peuvent en émettre",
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
    title: "Hiring a CTO for your startup: when, who, and for how much",
    description:
      "When to hire a CTO, CTO or lead developer, where to look, how to judge one without being technical, salary and equity. With figures from our own CTO searches.",
    body: `
Hiring a CTO is the most expensive hiring decision a non-technical founder will make. Not because of the salary: for two years, everything that gets built goes through that person, and a mistake shows up late, when the good engineers leave and everything has to be redone.

Short answer: first decide what this person will have to build or settle over the next 18 months. Then look for someone who has already lived through your stage, have an engineer read their code, and count six months until they start.

This autumn we ran three CTO searches. This guide starts from what we saw there, numbers included.

## When should you hire a CTO?

Later than you think, except in one case.

The case: your product is the technology. If the value of the company sits in something hard to build (a model, an infrastructure, an engine), you need a technical cofounder from day one, not an employee. That person takes founder equity and makes founder decisions.

Otherwise, the question isn't "when do I hire a CTO" but "who writes the code this quarter". Before product-market fit, giving the CTO title to someone who mostly needs to ship fast creates two problems: they code less, and the day you need a real head of technology, the seat is taken.

If you aren't technical, someone else writes your code until then: a cofounder, an agency, a freelancer. The person best placed to become your CTO is often the one who has already had their hands in your codebase.

## CTO or lead developer?

It's not a question of seniority. It's a question of the work.

- **A lead developer builds.** They write most of the code, make the day-to-day architecture calls, review the pull requests of the two or three people around them.
- **A CTO decides.** What gets built and what doesn't, who gets hired, when to pay down technical debt, how to explain all of it to investors and customers.

With three developers, both jobs fit in one person, and that person still codes most of the time. With fifteen, it no longer works.

The classic trap: hiring for a team of three a "CTO" who ran 40 people in a large company. They know how to organize a team that doesn't exist yet, not necessarily how to ship next week. On one of our searches, the brief fit in one sentence: with no lead on the team, we needed a crack engineer, someone who codes.

## Which profile for which stage

- **Before or around the seed round:** a builder. Someone who has already built a product end to end, ideally in a young startup: founding engineer, first technical employee, former cofounder.
- **Series A:** a builder who can hire. They still code, but their real job for the next 18 months is to take the team from 3 to 10 or 15 without breaking the product.
- **Series B and beyond:** an executive. They code little or not at all. They manage managers, a budget, an organization.

What taught us the most this autumn: on a search for a hands-on CTO, the title on the CV and the role's language did not separate the good profiles from the others. The trajectory did. Yes to people who joined a startup early and helped it grow. No to profiles settled for more than five years in an established company, to consulting careers, to a string of short stints.

And some profiles won't move: a VP of engineering at a bank with no startup experience won't leave for a Series A, nor will a sitting CTO at a well-funded scale-up.

## A CTO job description to copy

An example, for a made-up company at seed stage. Replace each line with yours, and leave in what goes wrong: a good candidate will find it in the first week.

> **CTO, permanent, Paris.** We make invoicing software for tradespeople. Three developers, 200 customers, €2M raised four months ago.

> **What you will find.** A product built by an agency, then taken over by our developers. It holds, but every new feature takes three times as long as planned. Nobody makes the technical calls.

> **In 18 months.** A team of eight, hired by you. Something new shipped every week. Technical choices written down, that the team can explain.

> **Your week.** Half the time in the code at first, less later. The rest: hiring, the roadmap with the founder, a few meetings with customers and investors.

> **What you decide.** The architecture, technical hires, the technical budget. The roadmap is decided together.

> **The terms.** €80k to €90k gross a year, 1.5% of the company in BSPCE (French stock options), vesting over four years.

> **The steps.** A call with the founder, a code review with an outside engineer, two paid days with the team. An answer within a week.

The line almost everyone forgets is "What you decide". Write it with your cofounders before you post the job: if you don't agree with each other, the candidate will see it.

## Where to find a CTO

The pool is small and everyone fishes in it. For a cofounder-CTO role in Paris, we started from more than 47,000 GitHub accounts in the Île-de-France region. We screened 4,759 CVs. Only 24 profiles cleared the bar. And of the 75 profiles on the final list, 42 had already been put forward for other roles, at other companies. The same names go around.

Three places do better than the rest:

1. **People who describe themselves as builders.** On GitHub, people who write their status in their bio (founder, former CTO, founding engineer) gave us about 5 good profiles per 1,000 accounts, against 0.6 per 1,000 when searching by city. Eight times more.
2. **Contributors to small, sharp projects in your field.** For CTO roles, repository contributors were worth it (3.4 good profiles per 1,000), where they gave under 1 per 1,000 on most other roles.
3. **Former founders.** A startup that shuts down frees a CTO who has done it all: hiring, shipping, raising, failing. Registers of closed companies are an underused lead.

And contrary to what people assume, these people reply. On our hands-on CTO search, 26 of the 176 people we contacted replied, 15%. Across our six engineering searches this autumn, it's 19% (215 replies out of 1,141 engineers contacted). Whenever we can, our first message opens on something the person has built, before it says a word about the job.

## How to assess a CTO when you aren't technical

A good CTO candidate speaks well. So does a bad one. Here is what works.

**Look at what they built, not what they say.** Ask them to show you a product they built and what they would do differently. If they have public code, have a trusted engineer read it. An hour is enough to know whether the person still codes, and how. Across our three CTO searches, reading the finalists' code changed the ranking of 24 profiles out of 82. Nearly one in three. Contributions credited to the wrong person, pull requests never merged presented as shipped, exercise code, a take-home test mistaken for a product. More on the method in [read the code, not the CV](/blog/read-the-code-not-the-cv).

**Check their status.** The company register is public. On one search, 4 of the 21 profiles presented as employees were in fact freelancers or running their own company. Not a dealbreaker, but worth knowing first.

**Ask what broke.** "Tell me about the last production outage, what you did in the first hour, and what you changed afterwards." Someone who really ran a system answers with details, the others with principles.

**Work together, paid.** Two or three paid days on a real problem in your product. You'll see how the person asks questions, breaks things down, makes calls.

## The interview: five questions, and what to listen for

You can ask these five without being technical. Use the same ones for every candidate, and write down the answers the same day.

| Question | A good answer | A warning sign |
|---|---|---|
| What did you refuse to build? | A real project, who wanted it, and what saying no made possible | They never had to refuse |
| Which technical debt did you leave on purpose? | Which one, why, and when they paid it back | "None" |
| Who did you have to tell that it wasn't working out? | Facts, a conversation, a decision | It was all the other person's fault |
| Explain your last big technical choice to me as you would to a customer. | You could repeat it to someone else | Jargon, then irritation |
| What are you not able to do? | A precise gap, and the person who covered it | A strength dressed up as a weakness |

## A CTO's salary and equity

The most recent figures we found for Paris come from a barometer updated in June 2026 by the recruiting firm mad, which aggregates 32 public sources. For a hired CTO (not a cofounder), in gross annual base salary:

- **Seed:** €60k to €90k, with 1% to 3% of the company in BSPCE (French stock options);
- **Series A:** €90k to €150k, with 0.5% to 1.5%;
- **Series B:** €130k to €190k, with 0.2% to 0.8%.

The firm notes that the median usually sits in the lower third of each range, and that vesting is four years with a one-year cliff in almost every case.

For comparison, Carta (mostly American startups) puts the median first hire at 1.75% of the company in H1 2026. A hired CTO at seed gets the top of what a first employee gets, not a partner's share.

A partner is something else. On Carta, two-founder teams that started a company in 2024 split the equity 51/49 at the median, and 44.6% split it down the middle. If your "CTO" arrives before the product and takes the same risk as you, they are a founder, and that is paid in founder equity, with vesting.

In France, a hired CTO's equity almost always goes through BSPCE, which only some companies can issue: check yours qualifies before you promise anything.

## Permanent, part-time or freelance?

| What you need | The arrangement | The limit |
|---|---|---|
| Someone who answers for the product and the team, every day | Permanent | Six months before they start |
| A decision: choosing an architecture, reviewing an agency, preparing a round | Part-time (fractional) CTO | They aren't there the day the team is stuck |
| A project with an end, or holding on until the right CTO | Freelance | They leave with what they know, unless they write it down |

The last two can lead to the first: a few months of working together say more than five interviews. Say so from the start if that is your idea.

## How long does it take to hire a CTO?

In France, about six months between opening the role and the first day. We have no average of our own for CTOs, but two markers: Apec counts 12 weeks on average to hire a senior employee ("cadre") in 2026, and the notice period for a cadre under the Syntec agreement is three months.

1. **Agree among cofounders.** The stage, who decides what, the base salary, the equity. It's the step people skip, and the one that makes them start over.
2. **Search and write.** The longest one. Good profiles have a job, and you often have to follow up.
3. **Meet.** Block the slots in advance, so that it all fits in two weeks.
4. **Check.** The code, their status, and two former colleagues you choose, not only the ones they suggest, with their agreement.
5. **Sign, then wait.** During the notice period, bring them into the decisions that will bind them. A CTO who signs and then hears nothing from you can change their mind.

Decide now who holds the technical side during those six months.

## The classic mistakes

1. **Giving the title too early.** A CTO title is hard to take back. Call your first technical hire lead or founding engineer, and make them CTO when the CTO job exists.
2. **Hiring the CV.** "Former CTO at a unicorn" doesn't say who wrote what.
3. **Mixing up partner and employee.** A partner doesn't negotiate a market salary, an employee doesn't take a founder's risk. Mixing the two ends in conflict.
4. **Judging alone.** If you aren't technical, borrow someone's eyes: the CTO of another startup, a senior engineer you know. One hour with someone who knows is worth every online test.
5. **Waiting for them to come.** Good CTOs don't apply. You have to go and find them, with something to say to them.
6. **Not agreeing between cofounders.** One wants a builder, the other an executive. The candidate soon notices, and it worries them.
7. **Hiding the state of the product.** Your CTO will read the code in the first week. Code that needs reworking is something you say before anyone signs.
8. **Never writing down who decides.** Who has the final say on the product, the hires, the budget? Answer before they ask.

## Frequently asked questions

**How long is a CTO's trial period in France?** Four months at most for a cadre, under article L1221-19 of the French Labour Code. It can be renewed once if an extended industry agreement allows it, the contract says so and the person agrees in writing.

**CTO or CIO?** The CTO answers for the software you sell. The CIO answers for the IT your employees use. A startup that sells software needs the first.

**Should the job post mention equity?** Yes, at least a range. Candidates compare a whole, base and equity, and they will ask anyway.

## What we do at Azerit

Azerit is a [recruitment agency for CTOs](/cabinet-recrutement-cto) and engineers at startups. We look on GitHub for the people who have already built what you need, we read their code before we talk to them, and we introduce you to the person with the projects that prove it. You pay when you hire, nothing before. [How the fee works](/pricing).
`,
  },
  fr: {
    title: "Comment recruter un CTO : quand, quel profil, combien",
    description:
      "Comment recruter un CTO de startup : à quel moment, quel profil, une fiche de poste à copier, où chercher, les questions d'entretien, le salaire et les délais.",
    body: `
Recruter un CTO est la décision de recrutement la plus chère qu'un fondateur non technique prendra. Pas à cause du salaire : pendant deux ans, tout ce qui sera construit passera par cette personne, et une erreur se voit tard, quand les bons ingénieurs partent et qu'il faut tout reprendre.

Réponse courte : décidez d'abord ce que cette personne devra construire ou trancher dans les 18 prochains mois. Cherchez ensuite quelqu'un qui a déjà vécu votre stade, faites lire son code par un ingénieur, et comptez six mois jusqu'à son arrivée.

Cet automne, on a mené trois recherches de CTO. Ce guide part de ce qu'on y a vu, chiffres compris.

## À quel moment recruter un CTO ?

Plus tard que vous ne le pensez, sauf dans un cas.

Le cas : votre produit, c'est la technologie. Si la valeur de la boîte tient dans quelque chose de difficile à construire (un modèle, une infra, un moteur), il vous faut un associé technique dès le départ, pas un salarié. Il prend des parts de fondateur et des décisions de fondateur.

Sinon, la question n'est pas « quand recruter un CTO » mais « qui écrit le code ce trimestre ». Avant d'avoir trouvé son marché, donner le titre de CTO à quelqu'un qui doit surtout livrer vite crée deux problèmes : il code moins, et le jour où il vous faudra un vrai directeur technique, la place sera prise.

Si vous n'êtes pas technique, d'ici là, quelqu'un d'autre écrit votre code : un associé, une agence, un freelance. La personne la mieux placée pour devenir votre CTO est souvent celle qui a déjà mis les mains dans votre code.

## CTO ou lead développeur ?

Ce n'est pas une question de niveau. C'est une question de travail.

- **Un lead développeur construit.** Il écrit l'essentiel du code, fait les choix d'architecture du quotidien, relit les pull requests des deux ou trois personnes autour de lui.
- **Un CTO décide.** Ce qu'on construit et ce qu'on ne construit pas, qui on recrute, quand on rembourse la dette technique, comment on explique tout ça aux investisseurs et aux clients.

À trois développeurs, les deux métiers tiennent dans une seule personne, et elle code encore la plupart du temps. À quinze, ça ne tient plus.

Le piège classique : recruter pour une équipe de trois un « CTO » qui a dirigé 40 personnes dans un grand groupe. Il sait organiser une équipe qui n'existe pas encore, pas forcément livrer la semaine prochaine. Sur une de nos recherches, la consigne tenait en une phrase : sans lead dans l'équipe, il faut un crack, quelqu'un qui code.

## Quel profil selon le stade

- **Avant ou autour de la seed :** un bâtisseur. Quelqu'un qui a déjà construit un produit de bout en bout, idéalement dans une startup jeune : founding engineer, premier salarié tech, ancien cofondateur.
- **Série A :** un bâtisseur qui sait recruter. Il code encore, mais son vrai travail des 18 prochains mois, c'est de faire passer l'équipe de 3 à 10 ou 15 sans casser le produit.
- **Série B et après :** un dirigeant. Il code peu, ou plus du tout. Il gère des managers, un budget, une organisation.

Ce qui nous a le plus appris cet automne : sur une recherche de CTO hands-on, l'intitulé sur le CV et le langage du poste ne séparaient pas les bons profils des autres. La trajectoire, si. Oui aux gens entrés tôt dans une startup et qui l'ont fait grandir. Non aux profils installés depuis plus de cinq ans dans une boîte établie, aux carrières de conseil, aux postes courts enchaînés.

Et certains profils ne bougeront pas : un VP engineering de banque sans passage en startup ne partira pas pour une série A, un CTO en poste dans une scale-up bien financée non plus.

## Une fiche de poste de CTO à copier

Un exemple, pour une entreprise inventée, au stade de la seed. Remplacez chaque ligne par la vôtre, et laissez ce qui va mal : un bon candidat le trouvera dès la première semaine.

> **CTO, CDI, Paris.** Nous éditons un logiciel de facturation pour les artisans. Trois développeurs, 200 clients, une levée de 2 M€ il y a quatre mois.

> **Ce que vous trouverez.** Un produit construit par une agence, puis repris par nos développeurs. Il tient, mais chaque nouveauté prend trois fois le temps prévu. Personne ne tranche les choix techniques.

> **Dans 18 mois.** Une équipe de huit, que vous aurez recrutée. Une nouveauté livrée chaque semaine. Des choix techniques écrits, que l'équipe sait expliquer.

> **Votre semaine.** La moitié du temps dans le code au début, moins ensuite. Le reste : les recrutements, la feuille de route avec la fondatrice, quelques rendez-vous avec les clients et les investisseurs.

> **Ce que vous décidez.** L'architecture, les embauches techniques, le budget technique. La feuille de route se décide à deux.

> **Les conditions.** 80 à 90 k€ brut par an, 1,5 % du capital en BSPCE, acquis sur quatre ans.

> **Les étapes.** Un appel avec la fondatrice, une lecture de code avec un ingénieur extérieur, deux jours payés avec l'équipe. Une réponse sous une semaine.

La ligne que presque tout le monde oublie est « Ce que vous décidez ». Écrivez-la avec vos associés avant de publier : si vous n'êtes pas d'accord entre vous, le candidat le verra.

## Où trouver un CTO

Le vivier est petit, et tout le monde y pêche. Pour un poste de CTO associé à Paris, on est parti de plus de 47 000 comptes GitHub en Île-de-France. On a passé 4 759 CV au crible. 24 profils seulement passaient la barre. Et sur les 75 profils de la liste finale, 42 avaient déjà été proposés pour d'autres postes, dans d'autres entreprises. Les mêmes noms circulent.

Trois endroits rendent mieux que les autres :

1. **Ceux qui se décrivent comme bâtisseurs.** Sur GitHub, les gens qui écrivent leur statut dans leur bio (fondateur, ex-CTO, founding engineer) nous ont donné environ 5 bons profils pour 1 000 comptes, contre 0,6 pour 1 000 en cherchant par ville. Huit fois plus.
2. **Les contributeurs de petits projets pointus de votre domaine.** Sur les postes de CTO, les contributeurs de dépôts valaient le détour (3,4 bons profils pour 1 000), alors qu'ils en donnaient moins de 1 pour 1 000 sur la plupart des autres postes.
3. **Les anciens fondateurs.** Une startup qui ferme libère un CTO qui a tout fait : recruter, livrer, lever, rater. Les registres d'entreprises fermées sont une piste sous-exploitée.

Et contrairement à ce qu'on croit, ces gens répondent. Sur notre recherche de CTO hands-on, 26 des 176 personnes contactées ont répondu, soit 15 %. Sur nos six recherches d'ingénieurs de cet automne, c'est 19 % (215 réponses pour 1 141 ingénieurs contactés). Dès qu'on le peut, notre premier message commence par quelque chose que la personne a construit, avant de parler du poste.

## Comment évaluer un CTO quand on n'est pas technique

Un bon candidat CTO parle bien. Un mauvais aussi. Voici ce qui marche.

**Regardez ce qu'il a construit, pas ce qu'il raconte.** Demandez-lui de vous montrer un produit qu'il a construit et ce qu'il referait autrement. S'il a du code public, faites-le lire par un ingénieur de confiance. Une heure suffit pour savoir si la personne code encore, et comment. Sur nos trois recherches de CTO, relire le code des finalistes a changé le classement de 24 profils sur 82. Presque un sur trois. Des contributions attribuées à la mauvaise personne, des pull requests jamais fusionnées présentées comme livrées, du code d'exercice, un test technique pris pour un produit. La méthode est dans [lisez le code, pas le CV](/blog/read-the-code-not-the-cv).

**Vérifiez le statut.** Le registre des entreprises est public. Sur une recherche, 4 des 21 profils présentés comme salariés étaient en fait indépendants ou dirigeants de leur propre société. Pas rédhibitoire, mais à savoir avant.

**Demandez ce qui a cassé.** « Racontez-moi la dernière panne en production, ce que vous avez fait dans la première heure, et ce que vous avez changé après. » Qui a vraiment tenu un système répond avec des détails, les autres avec des principes. 

**Travaillez ensemble, en payant.** Deux ou trois jours rémunérés sur un vrai problème de votre produit. Vous verrez comment la personne pose ses questions, découpe, tranche.

## L'entretien : cinq questions, et ce qu'il faut entendre

Vous pouvez poser ces cinq-là sans être technique. Prenez les mêmes pour tous les candidats, et notez les réponses le jour même.

| Question | Une bonne réponse | Un signal d'alerte |
|---|---|---|
| Qu'avez-vous refusé de construire ? | Un vrai projet, qui le demandait, et ce que ce refus a permis de faire | Il n'a jamais eu à refuser |
| Quelle dette technique avez-vous laissée exprès ? | Laquelle, pourquoi, et quand il l'a remboursée | « Aucune » |
| À qui avez-vous dû dire que ça n'allait pas ? | Des faits, une conversation, une décision | Tout est de la faute de l'autre |
| Expliquez-moi votre dernier grand choix technique comme à un client. | Vous pourriez le répéter à quelqu'un | Du jargon, puis de l'agacement |
| Que ne savez-vous pas faire ? | Un manque précis, et la personne qui le comblait | Une qualité déguisée en défaut |

## Salaire et parts d'un CTO

Les chiffres les plus récents qu'on ait trouvés pour Paris viennent d'un baromètre mis à jour en juin 2026 par le cabinet de recrutement mad, qui agrège 32 sources publiques. Pour un CTO recruté (pas cofondateur), en fixe brut annuel :

- **Seed :** 60 à 90 k€, avec 1 à 3 % du capital en BSPCE ;
- **Série A :** 90 à 150 k€, avec 0,5 à 1,5 % ;
- **Série B :** 130 à 190 k€, avec 0,2 à 0,8 %.

Le cabinet précise que la médiane se situe en général dans le tiers bas de chaque fourchette, et que le vesting est de quatre ans avec un an de cliff (rien n'est acquis avant un an) dans presque tous les cas.

Pour comparer, Carta (surtout des startups américaines) place la première embauche médiane à 1,75 % du capital au premier semestre 2026. Un CTO salarié en seed touche donc le haut de ce qu'on donne à un premier salarié, pas la part d'un associé.

Un associé, c'est autre chose. Chez Carta, les équipes de deux fondateurs qui ont créé leur société en 2024 se partagent le capital à 51/49 en médiane, et 44,6 % font moitié-moitié. Si votre « CTO » arrive avant le produit et prend le même risque que vous, c'est un fondateur, et ça se paie en parts de fondateur, avec vesting.

En France, les parts d'un CTO salarié passent presque toujours par des BSPCE, que toutes les sociétés ne peuvent pas émettre : vérifiez que la vôtre y a droit avant de promettre quoi que ce soit.

## CDI, temps partagé ou freelance ?

| Ce qu'il vous faut | La formule | La limite |
|---|---|---|
| Quelqu'un qui répond du produit et de l'équipe, chaque jour | CDI | Six mois avant son arrivée |
| Une décision : choisir une architecture, relire une agence, préparer une levée | CTO à temps partagé | Il n'est pas là le jour où l'équipe est bloquée |
| Un chantier qui a une fin, ou tenir en attendant le bon CTO | Freelance | Il part avec ce qu'il sait, sauf s'il l'écrit |

Les deux dernières formules peuvent mener à la première : quelques mois de travail ensemble en disent plus que cinq entretiens. Dites-le dès le départ si c'est votre idée.

## Combien de temps prévoir ?

Environ six mois entre l'ouverture du poste et le premier jour. On n'a pas de moyenne propre aux CTO, mais deux repères : l'Apec compte 12 semaines en moyenne pour recruter un cadre en 2026, et le préavis d'un cadre sous convention Syntec est de trois mois.

1. **Se mettre d'accord entre associés.** Le stade, le pouvoir de décision, le fixe, la part de capital. C'est l'étape qu'on saute, et celle qui fait tout reprendre.
2. **Chercher et écrire.** La plus longue. Les bons profils sont en poste, et il faut souvent les relancer.
3. **Rencontrer.** Bloquez les créneaux à l'avance, pour que tout tienne en deux semaines.
4. **Vérifier.** Le code, le statut, et deux anciens collègues que vous choisissez, pas seulement ceux qu'il propose, et avec son accord.
5. **Signer, puis attendre.** Pendant le préavis, invitez-le aux décisions qui l'engagent. Un CTO qui signe puis n'entend plus parler de vous peut changer d'avis.

Décidez dès maintenant qui tient la technique pendant ces six mois.

## Les erreurs classiques

1. **Donner le titre trop tôt.** Un titre de CTO se reprend mal. Appelez votre première recrue technique lead ou founding engineer, et nommez-la CTO quand le travail de CTO existe.
2. **Recruter le CV.** « Ex-CTO d'une licorne » ne dit pas qui a écrit quoi.
3. **Confondre associé et salarié.** Un associé ne négocie pas un salaire de marché, un salarié ne prend pas un risque de fondateur. Mélanger les deux finit en conflit.
4. **Juger seul.** Si vous n'êtes pas technique, empruntez des yeux : le CTO d'une autre startup, un ingénieur senior de votre entourage. Une heure avec quelqu'un qui sait vaut tous les tests en ligne.
5. **Attendre qu'ils viennent.** Les bons CTO ne postulent pas. Il faut aller les chercher, avec quelque chose à leur dire.
6. **Ne pas être d'accord entre associés.** L'un veut un bâtisseur, l'autre un dirigeant. Le candidat s'en aperçoit vite, et il s'inquiète.
7. **Cacher l'état du produit.** Votre CTO lira le code dès la première semaine. Du code à reprendre s'annonce avant la signature.
8. **Ne jamais écrire qui décide.** Qui tranche sur le produit, les embauches, le budget ? Répondez avant qu'il ne pose la question.

## Questions fréquentes

**Quelle période d'essai pour un CTO ?** Quatre mois au plus pour un cadre, selon l'article L1221-19 du Code du travail. Elle se renouvelle une fois si un accord de branche étendu le permet, si le contrat le prévoit et si la personne l'accepte par écrit.

**CTO ou DSI ?** Le CTO répond du logiciel que vous vendez. Le DSI répond de l'informatique dont vos salariés se servent. Une startup qui vend un logiciel a besoin du premier.

**Faut-il annoncer la part de capital dans l'offre ?** Oui, au moins une fourchette. Le candidat compare un tout, le fixe et le capital, et il posera la question de toute façon.

## Ce qu'on fait chez Azerit

Azerit est un [cabinet de recrutement de CTO](/cabinet-recrutement-cto) et d'ingénieurs pour les startups. On cherche sur GitHub les gens qui ont déjà construit ce dont vous avez besoin, on lit leur code avant de leur parler, et on vous présente la personne avec les projets qui le prouvent. Vous payez quand vous recrutez, rien avant. [Comment ça marche](/pricing).
`,
  },
};

export default post;

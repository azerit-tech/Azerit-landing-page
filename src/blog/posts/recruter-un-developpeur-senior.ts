import type { Post } from "../posts";

// Internal figures (Azerit app, read on 2026-12-09, pipelines of the six
// engineering roles whose sequences started between Oct 21 and Nov 25, 2026,
// interns excluded): 1,141 contacted, 215 replied, 53 calls, 25 presented to
// the client. The GitHub funnel comes from one senior full-stack search in
// Paris (Dec 2, 2026). The pay shown in postings comes from
// salaire-informatique-paris, the experience asked for (68 of 96) from the
// role page cabinet-recrutement-developpeur. No client or candidate is named.
const post: Post = {
  slug: "recruter-un-developpeur-senior",
  date: "2026-12-10",
  author: "Jacques Mougeot",
  category: "sourcing",
  cover: {
    figure: { en: "1 in 22", fr: "1 sur 22" },
    caption: {
      en: "experienced engineers we contact ends up on a call",
      fr: "ingénieurs expérimentés contactés finit en appel",
    },
  },
  sources: [
    {
      url: "https://corporate.apec.fr/home/nos-etudes/toutes-nos-etudes/pratiques-de-recrutement-de-cadres-2026.html",
      en: "Apec, Pratiques de recrutement de cadres 2026 (May 2026): hiring time, applications, channels, tests",
      fr: "Apec, Pratiques de recrutement de cadres 2026 (mai 2026) : délais, candidatures, canaux, tests",
    },
    {
      url: "https://www.blogdumoderateur.com/salaires-it-tech-paris-regions-2025/",
      en: "Blog du Modérateur, IT salaries in Paris and the regions in 2025 (Fed IT study)",
      fr: "Blog du Modérateur, les salaires dans l'IT à Paris et en régions en 2025 (étude Fed IT)",
    },
    {
      url: "https://payfit.com/fr/ccn/syntec/preavis-demission/",
      en: "PayFit, notice period on resignation under the Syntec agreement",
      fr: "PayFit, le préavis de démission dans la convention Syntec",
    },
    {
      url: "https://www.welcometothejungle.com/fr/articles/questions-entretiens-candidat",
      en: "Welcome to the Jungle, the questions a developer should ask in an interview (in French)",
      fr: "Welcome to the Jungle, les questions qu'un développeur doit poser en entretien",
    },
  ],
  en: {
    title: "Hiring a senior developer: method and real numbers",
    description:
      "How to hire a senior developer: what it costs in Paris, a job description to copy, five interview questions, and our numbers from 1,141 engineer outreaches.",
    body: `
We hire senior engineers for startups and tech SMEs, mostly in Paris. This fall, across six roles for experienced engineers, we reached out to engineers 1,141 times. Here is what it takes, with our numbers and the public ones.

The short answer: describe what the person will own rather than a number of years, show a range close to €60k to €75k, go to people who already have a job, and allow six months until the first day.

## What do you mean by "senior"?

Years are not enough. A "senior developer" title, or "lead", proves nothing on its own: we see eight-year profiles who have mostly maintained, and five-year profiles who have built a system from scratch and run it in production.

Define the role by what the person will own. "Rebuild auth and permissions, alone, within six months" says more than "React, Node, 5+ years". Then write three must-haves, no more. Everything you'd put after "ideally" or "a plus" should not filter anyone out: it orders who you read first.

## A senior developer job description to copy

An example, for a made-up company. Replace each line with yours.

> **Senior backend developer, permanent contract, Paris.** We make booking and payment software for campsites. Eight developers, Python and PostgreSQL.

> **What you will find.** A payment service that holds eleven months out of twelve and slows to a crawl in July, when everyone books. Only one person knows how to bring it back.

> **What you will own.** The reliability of payments, from the database schema to the alerts. You decide how, and you write it down for the others.

> **A year from now.** Summer goes by without a call at night. Two other developers can change this service without you.

> **What you must already have done.** Run a service in production that must not lose anything. Changed a large database without stopping it. Reviewed other people's code every week.

> **Terms.** €64k to €75k gross a year, two days a week from home.

> **The steps.** A call, an hour on one of our pull requests, a meeting with the team. Three weeks in all.

The word "senior" appears only in the title. The rest says what the person will have to hold, and that is what a good candidate recognises.

## How much does a senior developer cost in Paris?

According to the Fed IT study reported by the Blog du Modérateur, a junior developer in Paris earns 40 to 45 k€ gross a year, an experienced profile can reach 75 to 80 k€, and lead developers and CTOs often go past 80 k€.

Postings say much the same. In the ones we read in late 2026, employers in the Paris region show a median range of €60k to €75k for a senior full-stack developer, and €64k to €75k for a senior backend developer.

Two lessons from our searches:

- **Put the range in the first message.** In the Apec survey, 48% of companies that struggled to hire cite candidates' salary expectations. A senior who is not looking won't take a call to find out you're 15 k€ short.
- **Don't screen on a salary floor.** When we tried filtering profiles by an estimated salary range, the floor mostly cut out people the client would have wanted. A ceiling is enough; the rest gets checked on the call.

## How long does it take?

Apec puts the average length of the last executive hire at 12 weeks, stable for two years. Then add the notice period: under the Syntec collective agreement, the one many tech companies apply, an executive who resigns owes 3 months.

So expect about six months between opening the role and the first day. If you need someone in March, you start in September. A role opened "for next month" often ends up late, or with a freelancer.

## Where do you find a senior developer?

Not in your applicants, for the most part. Apec counts 15 applications on average for the last executive hire, and 75% of companies that struggled cite the gap between the applications received and the profile they wanted. The seniors you want are in a job, and they don't apply.

So you have to go to them. Here are our real numbers on the six engineering roles we ran this fall (senior full-stack, staff, data, CTO, founding engineer):

- **1,141 engineers contacted**, one at a time, by email and LinkedIn (counted per role: the same person can count on two roles);
- **215 replied** (19%), yes or no;
- **53 took a call** with us (4.6%), so one call for every 22 people contacted;
- **25 were presented to the client**, fewer than one in two of the people we called.

Rule of thumb: for one senior role, count on a hundred well-chosen people to get about five real conversations.

And before writing to them, you have to find those hundred. On one recent search for a senior full-stack developer in Paris, we started from 24,154 GitHub accounts around the right projects. 1,033 had a CV we could read, 455 were left after the role's criteria, we read the code of 18 in detail, and 3 cleared the bar. That is the real ratio between "people who match the keywords" and "people you'd want to hire".

For the method, read [how to hire a developer](/blog/comment-recruter-un-developpeur) and [how to source developers on GitHub](/blog/how-to-source-engineers-on-github).

## How do you get a senior to answer?

A senior gets recruiter messages every week, and they all look alike. The one that gets answered talks about their work: a project, a technical choice, something they shipped. Then the company's name, the role in one sentence, the range, and a 15-minute request.

Have a page ready for those who say yes: what the product does, your technical choices, including the one you regret, and who is on the team. They will read it before the call, and you will spend the call on them.

## Who is actually hireable?

When we sort profiles by hand, we rarely set someone aside because they're not good enough. We set them aside because they won't move: the creator of a well-known project, someone who joined three months ago, a staff engineer settled in a healthy company, a team just acquired with a retention package.

Conversely, a few signals open a window: an employer that's slowing down or being bought, someone doing the role's work on the side because their current job doesn't offer it, the move being a clear step up. Your outreach list should start with those signals, not with the twenty names everyone else is messaging.

## How do you assess a senior developer?

- **Read what they built before the interview.** The descriptions in their CV, and their public code when they have some. You'll ask better questions, and you won't spend the first half hour on the CV.
- **Ask what broke.** "Implement a cache" can be answered by an AI in thirty seconds. "Tell me about the last time a cache failed you in production" can only be answered by someone who has lived it.
- **Test on real work, kept short.** Apec says 29% of companies now use a job simulation. For a senior who already has a job, a six-hour take-home is often a no. Reviewing a real pull request from your codebase together, for an hour, says more.
- **Keep the process to three weeks.** The person is employed, has three months of notice ahead, and probably another process running. Book the slots before you start, and answer within a day after each step.

## The interview: five questions, and what to listen for

| Question | A good answer | A warning sign |
|---|---|---|
| Tell me about a system you looked after for more than a year. | How it aged, what gave way, what they changed | They only talk about the launch |
| Which of your decisions went wrong, and how did you get out of it? | A choice of their own, what it cost, the way out | The choice was always someone else's |
| Who did you disagree with on a technical choice? | The other side's arguments, well explained, then the decision | The other person had understood nothing |
| What did you teach a less experienced developer? | One person, one precise thing, what that person can do since | "They came to me when they were stuck" |
| What would you do in your first week with us? | Read, get the project running, ask questions, ship something small | They already have a list of what must be rebuilt |

Follow up with "and then?". Someone who was there always has a next step to tell.

## What a senior will ask you

They are choosing too. Prepare your answers as carefully as your questions.

| Their question | What they want to know | What to prepare |
|---|---|---|
| Why is this job open? | Whether someone left, and why | The real reason, even when it isn't flattering |
| Who decides what gets built? | Whether they will have a say | A recent example, and who made the call |
| What breaks at the moment? | Whether they will spend their days putting out fires | Your last three incidents, and what you changed |
| How does someone become a lead here? | Whether they will have to leave to move up | The last person promoted, and why them |
| What happens next? | Whether you know where you are going | The dates, and the names of the people they will meet |

Ask your colleagues the same questions first. If the answers differ, the candidate will hear it. And leave them fifteen minutes with the team, without you.

## The mistakes that cost the most

1. A job description written as keywords, which brings back everyone and no one.
2. Waiting for applications for a month before going out to find people.
3. Screening on the school or a big name on the CV, rather than on what the person did there.
4. Hiding the salary until the last interview.
5. Taking the "senior" in a title as proof.
6. A five-round process spread over two months.

## A realistic schedule

1. **Week 1:** the role in one sentence, three must-haves, the salary range.
2. **Weeks 1 to 3:** list a few hundred profiles, read them, write to the hundred best, one at a time.
3. **Weeks 3 to 6:** calls, then interviews built around their own work.
4. **Week 6 to 8:** an offer.
5. **Then three months:** the notice period. Stay in touch, it's when people get counter-offers.

## Frequently asked questions

**How many years make a senior?** There is no official threshold. Of the backend postings we read in late 2026 that put a number on experience, 68 out of 96 ask for five years or more. Years say how long someone has worked, not what they have owned.

**Senior or lead developer?** A senior answers for what they build. A lead also answers for what the others build: they decide, review and unblock. If three developers wait for a decision every day, you need a lead.

**One senior or two juniors?** The senior first, if nobody on the team can review the juniors' work. Without review, their mistakes go to production and nobody tells them why.

**What does an agency charge for a senior?** Most take 20 to 25% of the gross annual salary. With us it's 20% of the fixed salary, paid only if you hire: €14,000 for a salary of €70,000.

## If you'd rather not do it yourself

It's the job we do at Azerit, a [developer recruitment agency](/cabinet-recrutement-developpeur): find the engineers who have already built what you're hiring for, read their work, write to them about it, and only bring you people who are interested. You pay when you hire, nothing before.
`,
  },
  fr: {
    title: "Recruter un développeur senior : méthode et chiffres",
    description:
      "Recruter un développeur senior : combien il coûte à Paris, une fiche de poste à copier, cinq questions d'entretien, et nos chiffres sur 1 141 approches.",
    body: `
On recrute des ingénieurs seniors pour des startups et des PME tech, surtout à Paris. Cet automne, sur six postes d'ingénieurs expérimentés, on a approché 1 141 fois un ingénieur. Voici ce que ça demande, avec nos chiffres et les chiffres publics.

Réponse courte : décrivez ce que la personne va porter plutôt qu'un nombre d'années, affichez une fourchette proche de 60 à 75 k€, allez chercher des gens déjà en poste, et comptez six mois jusqu'au premier jour.

## C'est quoi, un développeur senior, pour vous ?

Les années ne suffisent pas. Un intitulé « développeur senior », ou « lead », ne prouve rien à lui seul : on voit des profils à huit ans d'expérience qui ont surtout maintenu, et des profils à cinq ans qui ont construit un système de zéro et l'ont fait tourner en production.

Définissez le poste par ce que la personne va porter. « Refaire l'authentification et les droits, seul, en six mois » en dit plus que « React, Node, 5 ans minimum ». Puis écrivez trois critères obligatoires, pas plus. Tout ce que vous mettriez après « idéalement » ou « un plus » ne doit écarter personne : ça sert à choisir qui lire en premier.

## Une fiche de poste de développeur senior à copier

Un exemple, pour une entreprise inventée. Remplacez chaque ligne par la vôtre.

> **Développeur backend senior, CDI, Paris.** Nous éditons un logiciel de réservation et de paiement pour les campings. Huit développeurs, Python et PostgreSQL.

> **Ce que vous trouverez.** Un service de paiement qui tient onze mois sur douze et rame en juillet, quand tout le monde réserve. Une seule personne sait le remettre d'aplomb.

> **Ce que vous porterez.** La fiabilité des paiements, du schéma de la base jusqu'aux alertes. Vous décidez comment, et vous l'écrivez pour les autres.

> **Dans un an.** L'été se passe sans appel la nuit. Deux autres développeurs savent modifier ce service sans vous.

> **Ce qu'il faut déjà avoir fait.** Tenu en production un service qui ne doit rien perdre. Fait évoluer une grosse base sans l'arrêter. Relu le code des autres chaque semaine.

> **Les conditions.** 64 à 75 k€ brut par an, deux jours de télétravail par semaine.

> **Les étapes.** Un appel, une heure sur une de nos pull requests, une rencontre avec l'équipe. Trois semaines en tout.

Le mot « senior » n'est que dans le titre. Le reste dit ce que la personne devra tenir, et c'est à ça qu'un bon candidat se reconnaît.

## Combien coûte un développeur senior à Paris ?

D'après l'étude Fed IT reprise par le Blog du Modérateur, un développeur junior à Paris se situe entre 40 et 45 k€ bruts annuels, un profil confirmé peut atteindre 75 à 80 k€, et les lead developers et CTO dépassent souvent 80 k€.

Les offres disent à peu près la même chose. Dans celles que nous avons lues fin 2026, les employeurs d'Île-de-France affichent une fourchette médiane de 60 à 75 k€ pour un full-stack senior, et de 64 à 75 k€ pour un backend senior.

Deux leçons de nos recherches :

- **Donnez la fourchette dès le premier message.** Dans l'enquête de l'Apec, 48 % des entreprises qui ont eu du mal à recruter citent les prétentions salariales des candidats. Un senior qui ne cherche pas ne prendra pas un appel pour découvrir qu'il vous manque 15 k€.
- **Ne triez pas sur un plancher de salaire.** Quand on a essayé de filtrer les profils sur une fourchette de salaire estimée, le plancher écartait surtout des gens que le client aurait voulus. Un plafond suffit, le reste se vérifie à l'appel.

## Combien de temps ça prend ?

L'Apec mesure 12 semaines en moyenne pour le dernier recrutement de cadre, un délai stable depuis deux ans. Ajoutez ensuite le préavis : dans la convention Syntec, celle de beaucoup d'entreprises du numérique, un cadre qui démissionne doit 3 mois.

Comptez donc environ six mois entre l'ouverture du poste et le premier jour. Si vous avez besoin de quelqu'un en mars, vous commencez en septembre. Un poste ouvert « pour le mois prochain » finit souvent en retard, ou avec un freelance.

## Où trouver un développeur senior ?

Pas dans vos candidatures, pour l'essentiel. L'Apec compte 15 candidatures en moyenne pour le dernier recrutement de cadre, et 75 % des entreprises en difficulté citent le décalage entre les candidatures reçues et le profil recherché. Les seniors que vous voulez sont en poste, et ils ne postulent pas.

Il faut donc aller les chercher. Voici nos chiffres réels sur les six postes d'ingénieurs qu'on a menés cet automne (senior full-stack, staff, data, CTO, founding engineer) :

- **1 141 ingénieurs contactés**, un par un, par email et LinkedIn (comptés par poste : une même personne peut l'être sur deux postes) ;
- **215 ont répondu** (19 %), oui ou non ;
- **53 ont pris un appel** avec nous (4,6 %), soit un appel pour 22 personnes contactées ;
- **25 ont été présentés au client**, moins d'un sur deux parmi ceux qu'on a appelés.

Ordre de grandeur : pour un poste senior, comptez une centaine de personnes bien choisies pour obtenir environ cinq vraies conversations.

Et avant de leur écrire, il faut trouver ces cent personnes. Sur une recherche récente de développeur senior full-stack à Paris, on est partis de 24 154 comptes GitHub autour des bons projets. 1 033 avaient un CV lisible, 455 restaient après les critères du poste, on a lu le code de 18 en détail, et 3 ont passé la barre. C'est le vrai rapport entre « les gens qui ont les bons mots-clés » et « les gens que vous voudriez recruter ».

Pour la méthode, lisez [comment recruter un développeur](/blog/comment-recruter-un-developpeur) et [comment sourcer des développeurs sur GitHub](/blog/how-to-source-engineers-on-github).

## Comment faire répondre un senior ?

Un senior reçoit des messages de recruteurs chaque semaine, et ils se ressemblent tous. Celui qui obtient une réponse parle de son travail : un projet, un choix technique, quelque chose qu'il a livré. Ensuite le nom de l'entreprise, le poste en une phrase, la fourchette, et une demande de 15 minutes.

Préparez une page pour ceux qui disent oui : ce que fait le produit, vos choix techniques, y compris celui que vous regrettez, et qui compose l'équipe. Ils la liront avant l'appel, et l'appel servira à parler d'eux.

## Qui est vraiment recrutable ?

Quand on trie des profils à la main, on écarte rarement quelqu'un parce qu'il n'est pas assez bon. On l'écarte parce qu'il ne bougera pas : le créateur d'un projet connu, quelqu'un arrivé il y a trois mois, un staff engineer installé dans une boîte en bonne santé, une équipe tout juste rachetée avec une prime de rétention.

À l'inverse, quelques signaux ouvrent une fenêtre : un employeur qui ralentit ou se fait racheter, quelqu'un qui fait le métier du poste à côté parce que son travail actuel ne le lui offre pas, un poste qui serait une vraie promotion. Votre liste d'approche doit partir de ces signaux, pas des vingt noms à qui tout le monde écrit.

## Comment évaluer un développeur senior ?

- **Lisez ce qu'il a construit avant l'entretien.** Les descriptions de son CV, et son code public quand il en a. Vous poserez de meilleures questions, et vous ne passerez pas la première demi-heure à relire le CV avec lui.
- **Demandez ce qui a cassé.** « Implémente un cache », une IA y répond en trente secondes. « Raconte-moi la dernière fois qu'un cache t'a lâché en prod », seul quelqu'un qui l'a vécu y répond.
- **Testez sur du vrai travail, court.** Selon l'Apec, 29 % des entreprises utilisent désormais une mise en situation. Pour un senior déjà en poste, un exercice de six heures à la maison, c'est souvent non. Relire ensemble une vraie pull request de votre code, pendant une heure, en dit plus.
- **Tenez le processus en trois semaines.** La personne est en poste, a trois mois de préavis devant elle, et a sans doute un autre processus en cours. Bloquez les créneaux avant de commencer, et répondez dans la journée après chaque étape.

## L'entretien : cinq questions, et ce qu'il faut entendre

| Question | Une bonne réponse | Un signal d'alerte |
|---|---|---|
| Racontez-moi un système dont vous vous êtes occupé plus d'un an. | Comment il a vieilli, ce qui a lâché, ce qu'il a changé | Il ne parle que du lancement |
| Laquelle de vos décisions a mal tourné, et comment en êtes-vous sorti ? | Un choix à lui, ce qu'il a coûté, la sortie | Le choix était toujours celui d'un autre |
| Avec qui n'étiez-vous pas d'accord sur un choix technique ? | Les arguments de l'autre, bien expliqués, puis la décision | L'autre n'avait rien compris |
| Qu'avez-vous appris à un développeur moins expérimenté ? | Une personne, un point précis, ce qu'elle sait faire depuis | « Ils venaient me voir quand ils bloquaient » |
| Que feriez-vous la première semaine chez nous ? | Lire, lancer le projet, poser des questions, livrer une petite chose | Il a déjà la liste de ce qu'il faut refaire |

Relancez avec « et ensuite ? ». Celui qui y était a toujours une suite à raconter.

## Ce qu'un senior va vous demander

Lui aussi choisit. Préparez vos réponses avec autant de soin que vos questions.

| Sa question | Ce qu'il veut savoir | À préparer |
|---|---|---|
| Pourquoi ce poste est-il ouvert ? | Si quelqu'un est parti, et pourquoi | La vraie raison, même si elle n'est pas flatteuse |
| Qui décide de ce qu'on construit ? | S'il aura son mot à dire | Un exemple récent, et qui a tranché |
| Qu'est-ce qui casse en ce moment ? | S'il passera ses journées à éteindre des incendies | Vos trois derniers incidents, et ce que vous avez changé |
| Comment devient-on lead chez vous ? | S'il devra partir pour évoluer | La dernière personne promue, et pourquoi elle |
| Quelle est la suite ? | Si vous savez où vous allez | Les dates, et le nom de ceux qu'il verra |

Posez d'abord ces questions à vos collègues. Si les réponses diffèrent, le candidat l'entendra. Et laissez-lui un quart d'heure avec l'équipe, sans vous.

## Les erreurs qui coûtent le plus

1. Une fiche de poste écrite en mots-clés, qui ramène tout le monde et personne.
2. Attendre les candidatures pendant un mois avant d'aller chercher.
3. Trier sur l'école ou un grand nom au CV, plutôt que sur ce que la personne y a fait.
4. Cacher le salaire jusqu'au dernier entretien.
5. Prendre le « senior » d'un intitulé pour une preuve.
6. Un processus en cinq tours étalé sur deux mois.

## Un calendrier réaliste

1. **Semaine 1 :** le poste en une phrase, trois critères obligatoires, la fourchette de salaire.
2. **Semaines 1 à 3 :** lister quelques centaines de profils, les lire, écrire aux cent meilleurs, un par un.
3. **Semaines 3 à 6 :** les appels, puis des entretiens construits sur leur propre travail.
4. **Semaines 6 à 8 :** une offre.
5. **Puis trois mois :** le préavis. Restez en contact, c'est là que tombent les contre-offres.

## Questions fréquentes

**À partir de combien d'années est-on senior ?** Il n'y a pas de seuil officiel. Parmi les offres de backend lues fin 2026 qui chiffrent l'expérience, 68 sur 96 demandent cinq ans ou plus. Les années disent depuis quand quelqu'un travaille, pas ce qu'il a porté.

**Senior ou lead développeur ?** Un senior répond de ce qu'il construit. Un lead répond aussi de ce que les autres construisent : il tranche, il relit, il débloque. Si trois développeurs attendent chaque jour une décision, c'est un lead qu'il vous faut.

**Un senior ou deux juniors ?** Le senior d'abord, si personne dans l'équipe ne peut relire le travail des juniors. Sans relecture, leurs erreurs partent en production et personne ne leur dit pourquoi.

**Combien prend un cabinet pour un senior ?** La plupart prennent 20 à 25 % du salaire annuel brut. Chez nous, c'est 20 % du fixe, payés seulement si vous recrutez : 14 000 € pour un fixe de 70 000 €.

## Si vous préférez ne pas le faire vous-même

C'est le travail qu'on fait chez Azerit, [cabinet de recrutement de développeurs](/cabinet-recrutement-developpeur) : trouver les ingénieurs qui ont déjà construit ce que vous recrutez, lire leur travail, leur écrire à ce sujet, et ne vous présenter que des gens intéressés. Vous payez à l'embauche, rien avant.
`,
  },
};

export default post;

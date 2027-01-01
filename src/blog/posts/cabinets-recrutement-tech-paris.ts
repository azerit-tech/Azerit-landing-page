import type { Post } from "../posts";

// Thirteen firms, us included, compared on what their own sites say (read on
// Dec 23, 2026). One ranking, for hiring a developer: a point for each of five
// criteria a reader can check. Factoriel and we have all five; in a tie we go
// second (Jacques, 2026-12-23), and the page says we wrote it. A fee or a guarantee is quoted from the page named in the sources; "not
// shown" means we did not find it there. What each says about testing code was
// read on Dec 31, 2026; Anakine, CO-CTO and Seyos were re-read on Jan 1, 2027.
// Re-read every page before changing the date.
const post: Post = {
  slug: "cabinets-recrutement-tech-paris",
  date: "2026-12-23",
  author: "Jacques Mougeot",
  category: "sourcing",
  cover: {
    figure: { en: "13 firms", fr: "13 cabinets" },
    caption: {
      en: "compared on the fees and guarantees their own sites show (December 2026)",
      fr: "comparés sur les prix et les garanties qu'affiche leur propre site (décembre 2026)",
    },
  },
  sources: [
    { url: "https://www.anakine.io/tarifs/", en: "Anakine, fees and FAQ", fr: "Anakine, tarifs et questions fréquentes" },
    { url: "https://www.anakine.io/faq/", en: "Anakine, technical tests", fr: "Anakine, tests techniques" },
    { url: "https://www.beyondskillsit.com/tarifs", en: "Beyond Skills, fees", fr: "Beyond Skills, tarifs" },
    {
      url: "https://www.bluecoders.com/recrutement-au-succes",
      en: "Bluecoders, success-fee recruitment and executive search",
      fr: "Bluecoders, recrutement au succès et executive search",
    },
    { url: "https://www.co-cto.fr/recrutement", en: "CO-CTO, hiring a CTO", fr: "CO-CTO, recrutement de CTO" },
    {
      url: "https://cybermatch.jobs/honoraires-garantie-delais/",
      en: "Cybermatch, fees, guarantee and timing",
      fr: "Cybermatch, honoraires, garantie et délais",
    },
    { url: "https://www.externatic.fr/entreprises/", en: "Externatic, for employers", fr: "Externatic, page entreprises" },
    {
      url: "https://www.factoriel.fr/combien-coute-un-cabinet-de-recrutement/",
      en: "Factoriel, what a recruitment firm costs",
      fr: "Factoriel, combien coûte un cabinet de recrutement",
    },
    {
      url: "https://www.factoriel.fr/recrutement-developpeur-informatique/",
      en: "Factoriel, hiring a developer",
      fr: "Factoriel, recrutement de développeurs",
    },
    {
      url: "https://www.factoriel.fr/evaluation-candidat/",
      en: "Factoriel, technical tests",
      fr: "Factoriel, tests techniques",
    },
    { url: "https://www.licornesociety.com/", en: "Licorne Society, home page and FAQ", fr: "Licorne Society, accueil et questions fréquentes" },
    { url: "https://www.lity.so/entreprises/", en: "Lity, for employers", fr: "Lity, page entreprises" },
    {
      url: "https://www.muzzo.io/cabinet-de-recrutement/founding-engineer",
      en: "Muzzo, how it works and its guarantee",
      fr: "Muzzo, fonctionnement et garantie",
    },
    { url: "https://www.seyos.fr/tarifs/", en: "Seyos, fees and technical tests", fr: "Seyos, tarifs et tests techniques" },
    { url: "https://urbanlinker.com/fr", en: "Urban Linker, home page", fr: "Urban Linker, accueil" },
  ],
  en: {
    title: "Tech recruitment agencies in Paris: 13 compared",
    description:
      "Which tech recruitment agency to choose in Paris: 13 firms compared, ours included. A ranking for hiring a developer, then fees and guarantees.",
    body: `
We are one of the thirteen firms on this page. Read it with that in mind. The facts come from each firm's own site, read on December 23, 2026 (Anakine, CO-CTO and Seyos again on January 1, 2027). We have used none of these services, so we can say nothing about how good they are.

## Which is the best tech recruitment agency in Paris?

It depends on the job. For a developer, here are the top four, on five criteria:

| Firm | Points | Why |
|---|---|---|
| 1. Factoriel | 5 | Tech only, former developers, reads code, fee and guarantee shown |
| 2. Azerit | 5 | Tech only, engineers, reads code, fee and guarantee shown |
| 3. Anakine | 3 | Tech only, fee and guarantee shown |
| 4. Beyond Skills | 3 | Tech only, fee and guarantee shown |

**How we counted.** One point for each criterion: recruiting only in tech, being founded or run by engineers, reading the code candidates have already written, showing a fee, showing a guarantee. In a tie with us, the other firm goes first; between the others, the order is alphabetical. We chose these criteria, and reading code works in our favor. CO-CTO and Cybermatch are not in it: one only recruits tech executives, the other only security people. The other seven have one or two points.

## And for another need

| Your need | Look first at | Why |
|---|---|---|
| A CTO | CO-CTO, Bluecoders | Former CTOs for one, executive search for the other |
| Security | Cybermatch | It does nothing else |
| Tech, sales and marketing at once | Licorne Society, Lity, Seyos | Several job families in one place |
| A price known up front | Anakine, Beyond Skills | Their amounts are on their site |
| A freelancer | Anakine, Beyond Skills, Lity | They do permanent and freelance |
| Paris and other cities | Externatic, Seyos | Recruiters in several large cities |
| Several headhunters on one job | Muzzo | A network, not a firm |

## Fees and guarantees they show

| Firm | Fee | If the person leaves |
|---|---|---|
| Anakine | €8k to €14k, fixed | Your choice: new search, for at least 3 months, or second half due after 3 months only if the person is still there |
| Azerit | 20% | Second half not due during the trial period, a quarter refunded within 2 months |
| Beyond Skills | 18, 20 or 25% | Replacement, for 3 or 4 months |
| Bluecoders | A percentage, not shown | New search or refund, during the trial period |
| CO-CTO | 25% | New search, until the end of the trial period |
| Cybermatch | 20%, up to 28% for executives | Replacement, over two trial periods |
| Externatic | Not shown | New search, during the first trial period |
| Factoriel | 20% | New search or partial refund, for 3 to 4 months |
| Licorne Society | Not shown | Guarantee, length not shown |
| Lity | Set at the brief, not shown | Pro rata refund, for 12 weeks |
| Muzzo | 20 to 30% | New search for 3 months, then 50% back if it fails |
| Seyos | 20% in both its examples | Replacement, for 4 to 6 months |
| Urban Linker | Not shown | Guarantee, length not shown |

Percentages are of the gross annual salary. "Not shown" means we did not find it on their site, not that it does not exist: ask. What these fees cover, and what can be negotiated, is in [our guide to agency fees](/blog/prix-cabinet-recrutement-developpeur).

One yardstick: in France a manager-level hire can have a four-month trial period, and up to eight with its renewal. Three months of guarantee end before that.

## Which firms have the most demanding coding tests?

Nobody can tell from outside. On the pages we read on December 31, 2026, no firm shows its exercises, or how many candidates pass them. Here is what six of them say they do:

| Firm | How it judges the technical level |
|---|---|
| Anakine | A technical interview for everyone, and a test for some jobs: theirs or yours |
| Azerit | No exercise: we read the code the person has already written |
| CO-CTO | A technical interview run by a CTO, with a written report |
| Cybermatch | A custom test, as an option |
| Factoriel | An interview with a former IT professional, and an optional test, on CodinGame or HackerRank for example |
| Seyos | An assessment on offer, with CodinGame or Central Test |

For the other seven, we found nothing about a coding test. And a hard test is not always a good one: someone who already has a job will not spend their weekend on it. Ask to see the exercise, and who marks it.

## The thirteen, in alphabetical order

- **Anakine.** In Paris since 2016. Developers and other tech profiles across France, on permanent contracts or for freelance work of three months and more. The price does not follow the salary.
- **Azerit.** That's us. Engineers who recruit engineers and other IT roles, on permanent contracts, mostly in the Paris region. We look for people through what they have already built.
- **Beyond Skills.** In Paris since 2020, for tech and AI. Three plans on display, and an offer for startups of up to 15 people: €5,000 per hire for the first two.
- **Bluecoders.** In Paris since 2016. Two fields: software, data and AI on one side; defense, industry and deeptech on the other. Payment when the person starts, or with a deposit for executives.
- **CO-CTO.** CTOs, and also CPOs and Chief AI Officers. An experienced CTO runs each search, with the help of a group of 700.
- **Cybermatch.** In Paris, security only, from the analyst to the CISO. A success fee for experts, payment in three parts for executives.
- **Externatic.** Fifteen years in IT, about thirty consultants, a site in Nantes and jobs in several cities, Paris included. No deposit, no exclusivity.
- **Factoriel.** In Paris since 2013, for IT and AI. The person you talk to is a former developer. The rate falls to 18% with an exclusive contract, from three hires a year.
- **Licorne Society.** In Paris since 2021. Startups and scale-ups, from junior to executive, in tech, product, sales and marketing. Mostly on success.
- **Lity.** In Paris. Nine families of jobs, from tech to finance and legal. The amount is fixed at the brief and paid when the candidate signs.
- **Muzzo.** A platform: you describe the job, it hands it to headhunters picked from a network of 2,800.
- **Seyos.** Twelve years in IT and digital, sales and marketing jobs included, in Paris and five other large cities. A deposit or a success fee, your choice.
- **Urban Linker.** Since 2009, for digital, data and tech jobs. You follow the candidates in an online space.

## When not to choose us

- **You also hire salespeople or marketers.** Licorne Society, Lity and Seyos cover those jobs.
- **You need a freelancer.** We only recruit employees.
- **You want reviews and a long record.** We are young, and have no online reviews yet.
- **You have ten jobs to fill at once.** We are a small team, and present few people for each job.

Call us when the job is technical, when the level matters more than the number of CVs, and when nobody on your side has time to read code. The jobs we recruit for, and their salaries, are on the page of [our IT recruitment agency in Paris](/cabinet-recrutement-informatique-paris).

## Five questions to ask before you sign

1. **Who judges the technical level, and how?** Ask for a real case: someone they turned down, and why.
2. **How many people will you contact for this job?** On our six searches this autumn, it took 46 to present one. A vague answer may mean they only look in their database.
3. **What triggers the invoice?** The start of the search, the signature or the first day at work: on this page, all three exist.
4. **Does the guarantee cover the whole trial period?** And does it give money back, or only a new search?
5. **What will you write to candidates in our name?** Read a message before it goes out.

## Where this list comes from

We asked Google's AI search nine questions such as "which firm to recruit a developer in Paris", and noted the firms it named. We kept those that came up most often. We then added firms whose speciality or displayed terms help you compare, and ourselves.

We also read four other comparisons, by Factoriel, Bluecoders, Licorne Society and Lity. Each includes the firm that wrote it. So does this one. To see what these firms do with AI, there is [our ranking of agencies that use it](/blog/cabinets-recrutement-ia).

Do you work at one of these firms, and is a line wrong? Write to us at the address at the bottom of the page and we will correct it.
`,
  },
  fr: {
    title: "Cabinet de recrutement tech à Paris : 13 cabinets comparés",
    description:
      "Quel est le meilleur cabinet de recrutement tech à Paris ? 13 cabinets comparés, dont le nôtre : le classement pour un développeur, les prix, les garanties.",
    body: `
Nous sommes l'un des treize cabinets de cette page. Lisez-la en le sachant. Les faits viennent du site de chacun, lu le 23 décembre 2026 (Anakine, CO-CTO et Seyos relus le 1er janvier 2027). Nous n'avons fait appel à aucun de ces services, nous ne pouvons donc rien dire de leur qualité.

## Quel est le meilleur cabinet de recrutement tech à Paris ?

Cela dépend du poste. Pour un développeur, voici les quatre premiers, sur cinq critères :

| Cabinet | Points | Pourquoi |
|---|---|---|
| 1. Factoriel | 5 | Que de la tech, d'anciens développeurs, lit le code, prix et garantie affichés |
| 2. Azerit | 5 | Que de la tech, des ingénieurs, lit le code, prix et garantie affichés |
| 3. Anakine | 3 | Que de la tech, prix et garantie affichés |
| 4. Beyond Skills | 3 | Que de la tech, prix et garantie affichés |

**Comment nous avons compté.** Un point par critère : ne recruter que dans la tech, être fondé ou tenu par des ingénieurs, lire le code que les candidats ont déjà écrit, afficher son prix, afficher sa garantie. À égalité avec nous, l'autre cabinet passe devant ; entre les autres, c'est l'ordre alphabétique. Nous avons choisi ces critères, et lire le code nous avantage. CO-CTO et Cybermatch n'y sont pas : l'un ne recrute que des dirigeants tech, l'autre que pour la cybersécurité. Les sept autres ont un ou deux points.

## Et pour un autre besoin

| Votre besoin | À regarder d'abord | Pourquoi |
|---|---|---|
| Un CTO | CO-CTO, Bluecoders | D'anciens CTO pour l'un, de l'executive search pour l'autre |
| La cybersécurité | Cybermatch | Il ne fait que ça |
| De la tech, de la vente et du marketing | Licorne Society, Lity, Seyos | Plusieurs familles de métiers au même endroit |
| Un prix connu d'avance | Anakine, Beyond Skills | Leurs montants sont sur leur site |
| Un freelance | Anakine, Beyond Skills, Lity | Ils font le CDI et le freelance |
| Paris et d'autres villes | Externatic, Seyos | Des postes dans plusieurs grandes villes |
| Plusieurs chasseurs sur un poste | Muzzo | Un réseau, pas un cabinet |

## Les honoraires et les garanties qu'ils affichent

| Cabinet | Honoraires | Si la personne part |
|---|---|---|
| Anakine | 8 à 14 k€ HT, fixes | Au choix : nouvelle recherche, pendant 3 mois au moins, ou seconde moitié due après 3 mois seulement si la personne est encore là |
| Azerit | 20 % | Seconde moitié non due pendant l'essai, un quart rendu avant 2 mois |
| Beyond Skills | 18, 20 ou 25 % | Remplacement, pendant 3 ou 4 mois |
| Bluecoders | Un pourcentage, non affiché | Nouvelle recherche ou remboursement, pendant l'essai |
| CO-CTO | 25 % | Nouvelle recherche, jusqu'à la fin de l'essai |
| Cybermatch | 20 %, jusqu'à 28 % pour un dirigeant | Remplacement, sur deux périodes d'essai |
| Externatic | Non affichés | Nouvelle recherche, pendant la première période d'essai |
| Factoriel | 20 % | Nouvelle recherche ou remboursement partiel, pendant 3 à 4 mois |
| Licorne Society | Non affichés | Garantie, durée non affichée |
| Lity | Fixés au brief, non affichés | Remboursement au prorata, pendant 12 semaines |
| Muzzo | 20 à 30 % | Nouvelle recherche pendant 3 mois, puis 50 % rendus si elle échoue |
| Seyos | 20 % dans ses deux exemples | Remplacement, pendant 4 à 6 mois |
| Urban Linker | Non affichés | Garantie, durée non affichée |

Les pourcentages portent sur le salaire brut annuel. « Non affiché » veut dire que nous ne l'avons pas trouvé sur leur site, pas que ça n'existe pas : demandez. Ce que ces honoraires recouvrent, et ce qui se négocie, est dans [le prix d'un cabinet de recrutement](/blog/prix-cabinet-recrutement-developpeur).

Un repère : la période d'essai d'un cadre peut durer quatre mois, et jusqu'à huit avec son renouvellement. Trois mois de garantie s'arrêtent avant.

## Quels cabinets ont les tests de code les plus exigeants ?

Personne ne peut le dire de l'extérieur. Sur les pages que nous avons lues le 31 décembre 2026, aucun cabinet ne montre ses exercices, ni combien de candidats les réussissent. Voici ce que six d'entre eux disent faire :

| Cabinet | Comment il juge le niveau technique |
|---|---|
| Anakine | Un entretien technique pour chacun, et un test selon le poste : le sien ou le vôtre |
| Azerit | Pas d'exercice : nous lisons le code que la personne a déjà écrit |
| CO-CTO | Un entretien technique mené par un CTO, avec un rapport écrit |
| Cybermatch | Un test sur mesure, en option |
| Factoriel | Un entretien avec un ancien de l'informatique, et un test en option, sur CodinGame ou HackerRank par exemple |
| Seyos | Une évaluation proposée avec CodinGame ou Central Test |

Pour les sept autres, nous n'avons rien trouvé sur un test de code. Et un test difficile n'est pas toujours un bon test : quelqu'un qui a déjà un emploi n'y passera pas son week-end. Demandez à voir l'exercice, et qui le corrige.

## Les treize, par ordre alphabétique

- **Anakine.** À Paris, depuis 2016. Des développeurs et d'autres profils tech dans toute la France, en CDI ou en freelance pour trois mois et plus. Le prix ne suit pas le salaire.
- **Azerit.** C'est nous. Des ingénieurs qui recrutent des ingénieurs et d'autres métiers de l'informatique, en CDI, surtout en Île-de-France. Nous cherchons les gens par ce qu'ils ont déjà construit.
- **Beyond Skills.** À Paris, depuis 2020, pour la tech et l'IA. Trois formules affichées, et une offre pour les startups de 15 salariés au plus : 5 000 € HT par embauche pour les deux premières.
- **Bluecoders.** À Paris, depuis 2016. Deux domaines : le logiciel, la data et l'IA d'un côté ; la défense, l'industrie et la deeptech de l'autre. Paiement à l'arrivée de la personne, ou avec un acompte pour les dirigeants.
- **CO-CTO.** Des CTO, et aussi des CPO et des Chief AI Officers. Un CTO expérimenté mène chaque recherche, avec l'aide d'un collectif de 700 membres.
- **Cybermatch.** À Paris, la cybersécurité seulement, de l'analyste au RSSI. Au succès pour les experts, en trois paiements pour les dirigeants.
- **Externatic.** Quinze ans dans l'informatique, une trentaine de consultants, des postes dans plusieurs villes dont Nantes et Paris. Ni acompte, ni exclusivité.
- **Factoriel.** À Paris, depuis 2013, pour l'informatique et l'IA. Votre interlocuteur est un ancien développeur. Le taux descend à 18 % avec un contrat exclusif, à partir de trois embauches par an.
- **Licorne Society.** À Paris, depuis 2021. Des startups et des scale-ups, du junior au dirigeant, en tech, produit, vente et marketing. Surtout au succès.
- **Lity.** À Paris. Neuf familles de métiers, de la tech à la finance et au juridique. Le montant est fixé au brief et payé à la signature du candidat.
- **Muzzo.** Une plateforme : vous décrivez le poste, elle le confie à des chasseurs de tête choisis dans un réseau de 2 800.
- **Seyos.** Douze ans dans l'informatique et le digital, vente et marketing compris, à Paris et dans cinq autres grandes villes. Acompte ou succès, au choix.
- **Urban Linker.** Depuis 2009, pour les métiers du digital, de la data et de la tech. Vous suivez les candidats dans un espace en ligne.

## Quand ne pas nous choisir

- **Vous recrutez aussi des commerciaux ou du marketing.** Licorne Society, Lity et Seyos couvrent ces métiers.
- **Vous cherchez un freelance.** Nous ne recrutons que des salariés.
- **Vous voulez des avis et un long passé.** Nous sommes récents, et nous n'avons pas encore d'avis en ligne.
- **Vous ouvrez dix postes d'un coup.** Nous sommes une petite équipe, et nous présentons peu de personnes par poste.

Appelez-nous quand le poste est technique, que le niveau compte plus que le nombre de CV, et que personne chez vous n'a le temps de lire du code. Les métiers que nous recrutons, et leurs salaires, sont sur la page de [notre cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris).

## Cinq questions à poser avant de signer

1. **Qui juge le niveau technique, et comment ?** Demandez un cas réel : quelqu'un d'écarté, et pourquoi.
2. **Combien de personnes allez-vous contacter pour ce poste ?** Sur nos six recherches de l'automne, il en a fallu 46 pour en présenter une. Une réponse vague peut vouloir dire que la recherche s'arrête à leur base.
3. **Qu'est-ce qui déclenche la facture ?** Le lancement, la signature ou le premier jour de travail : sur cette page, les trois existent.
4. **La garantie couvre-t-elle toute la période d'essai ?** Et rend-elle de l'argent, ou seulement une nouvelle recherche ?
5. **Qu'écrirez-vous aux candidats en notre nom ?** Lisez un message avant qu'il parte.

## D'où vient cette liste

Nous avons posé neuf questions à la recherche par IA de Google, comme « quel cabinet pour recruter un développeur à Paris », et relevé les cabinets cités. Nous avons gardé ceux qui revenaient le plus. Nous avons ajouté ceux dont la spécialité ou les conditions affichées aident à comparer, et nous-mêmes.

Nous avons aussi lu quatre autres comparatifs, ceux de Factoriel, Bluecoders, Licorne Society et Lity. Chacun comprend le cabinet qui l'a écrit. Celui-ci aussi. Pour savoir ce que ces cabinets font de l'IA, voyez [notre classement de ceux qui s'en servent](/blog/cabinets-recrutement-ia).

Vous travaillez dans l'un de ces cabinets, et une ligne est fausse ? Écrivez-nous à l'adresse en bas de page, nous la corrigerons.
`,
  },
};

export default post;

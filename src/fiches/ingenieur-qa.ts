import type { Role, RoleText } from "../roles";

const fr: RoleText = {
  title: "Ingénieur QA : rôle, outils et salaire à Paris · Azerit",
  desc: "Ce que fait un ingénieur QA, ce qui le sépare du testeur et du développeur, les outils que demandent 67 offres d'Île-de-France, et les salaires.",
  h1: ["", "Ingénieur QA", " : le rôle, les outils, le salaire."],
  lede: "Un ingénieur QA, ou testeur QA, vérifie qu'un logiciel fait ce qu'il doit faire avant qu'un client ne tombe sur le défaut. Aujourd'hui, il écrit surtout des tests automatiques.",
  body: `
## Ce que fait un ingénieur QA

QA veut dire « quality assurance », l'assurance qualité. L'ingénieur QA cherche les défauts d'un logiciel avant sa mise en ligne, et il fait en sorte qu'ils ne reviennent pas.

- **Choisir quoi tester.** On ne teste jamais tout. Il repère où un défaut coûterait le plus cher : le paiement, l'inscription, les données d'un client.
- **Écrire des tests automatiques.** Des programmes qui utilisent le logiciel comme le ferait une personne, et qui vérifient le résultat.
- **Les lancer à chaque changement.** Les tests tournent dès qu'un développeur modifie le code, et bloquent la livraison s'ils échouent.
- **Explorer à la main.** Il essaie ce que personne n'a prévu : un champ vide, un double clic, une connexion coupée.
- **Décrire les défauts.** Les étapes pour le reproduire, ce qui était attendu, ce qui s'est passé. Un défaut mal décrit n'est pas corrigé.

## Ingénieur QA, testeur ou développeur ?

| Titre | Ce qu'il fait | Il écrit du code |
|---|---|---|
| Testeur, recetteur | Déroule des scénarios à la main, souvent juste avant la livraison | Non |
| Ingénieur QA | Choisit ce qu'il faut tester, et l'automatise | Oui, des tests |
| Ingénieur en automatisation des tests, SDET | Construit les outils de test que toute l'équipe utilise | Oui, autant qu'un développeur |
| Développeur | Écrit le logiciel, et les tests de son propre code | Oui |

Sur les 98 offres de notre relevé, 55 disent « QA », 27 parlent d'automatisation dès le titre, et 16 disent « test », « recette » ou « validation ».

## Ce que demandent les annonces

Nous avons relevé 98 offres chez 83 employeurs d'Île-de-France, dans [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france) : 41 chez des employeurs directs, 45 dans des sociétés de services, 12 par des cabinets. 67 ont un texte assez long pour être lu.

:: Part des offres d'ingénieur QA qui parlent de chaque sujet, en Île-de-France
:: Automatisation des tests | 81
:: Intégration continue | 43
:: Plan ou stratégie de test | 40
:: Tests d'API | 33
:: Tests manuels | 27

Une seule annonce sur 67 parle de tests manuels sans parler d'automatisation. Le testeur qui ne code pas n'est presque plus recherché sous ce titre.

Les outils, eux, sont peu nombreux :

| Outil | À quoi il sert | Annonces qui le citent |
|---|---|---|
| Jira, Xray ou TestRail | Suivre les défauts et les campagnes de test | 37 % |
| Playwright | Automatiser un navigateur | 33 % |
| Selenium | Automatiser un navigateur, l'outil historique | 27 % |
| Cypress | Automatiser un navigateur | 25 % |
| Python | Écrire les tests | 24 % |
| Postman | Tester une API | 15 % |
| Cucumber | Écrire un test en phrases | 12 % |

- **L'expérience.** 37 offres la chiffrent, avec une médiane de 4 ans. 3 seulement demandent deux ans ou moins.
- **La certification ISTQB.** 6 annonces sur 67 la citent, dont 5 dans des sociétés de services.
- **L'anglais.** Chez les employeurs directs, 16 annonces sur 38 sont rédigées en anglais.
- **Le télétravail.** Sur les 11 offres qui donnent un nombre de jours, 8 en donnent deux par semaine.

## Combien gagne un ingénieur QA ?

Quatre de nos offres seulement affichent un salaire, entre 30 et 65 k€. C'est trop peu pour donner nos propres chiffres.

Les [grilles 2027 de Michael Page](https://www.michaelpage.fr/grilles-de-salaires/technology) donnent, pour un ingénieur QA en région parisienne, en fixe brut annuel : 38 k€ en bas, 46,5 k€ en moyenne et 60 k€ en haut.

Pour comparer, une offre tech sans niveau dans son titre affiche 50 à 60 k€ : [tous les salaires par métier et par niveau](/blog/salaire-informatique-paris).

## Comment devient-on ingénieur QA ?

Deux chemins y mènent :

- **Par le test.** On commence testeur ou recetteur, puis on apprend à automatiser. C'est le pas qui change le métier.
- **Par le développement.** Un développeur qui aime chercher ce qui casse y passe sans rien apprendre de nouveau, sauf la méthode.

Ce qu'il faut savoir faire, d'après les annonces :

- **Automatiser un navigateur.** Playwright est le plus cité.
- **Tester une API**, sans passer par l'écran.
- **Brancher ses tests sur l'intégration continue**, pour qu'ils tournent seuls.
- **Écrire dans un langage.** Python revient le plus souvent.

La certification ISTQB sert surtout pour entrer dans une société de services. Ailleurs, un dépôt public avec de vrais tests en dit plus.

Ensuite : responsable d'une équipe QA, ingénieur en automatisation, ou développeur.

## Vous recrutez un ingénieur QA ?

Trois choses se vérifient avant l'entretien :

- **Des tests qu'il a écrits.** Ils se lisent comme n'importe quel code : sont-ils clairs, et échouent-ils pour la bonne raison ?
- **Un défaut qu'il a décrit.** Demandez-lui un vrai rapport : un développeur doit pouvoir le reproduire sans poser de question.
- **Ce qu'il a choisi de ne pas tester**, et pourquoi.

C'est un ingénieur comme les autres : [nous lisons son code](/cabinet-recrutement-code-github) avant de vous le présenter. Voir aussi notre [cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris).
`,
  faq: [
    [
      "QA, ça veut dire quoi ?",
      "Quality assurance, l'assurance qualité. Dans le logiciel, c'est le travail de vérifier qu'un produit fait ce qu'il doit faire avant sa mise en ligne. Un ingénieur QA choisit ce qu'il faut tester, écrit des tests automatiques et décrit les défauts trouvés.",
    ],
    [
      "Quelle différence entre un testeur et un ingénieur QA ?",
      "Le testeur déroule des scénarios à la main. L'ingénieur QA choisit quoi tester et l'automatise : il écrit du code. Dans les annonces, les deux titres se mélangent, mais 81 % parlent d'automatisation.",
    ],
    [
      "Un ingénieur QA doit-il savoir coder ?",
      "Oui. Sur 67 annonces d'Île-de-France, 81 % demandent d'automatiser des tests, et une seule parle de tests manuels sans automatisation. Python est le langage le plus cité.",
    ],
    [
      "Quels outils faut-il apprendre ?",
      "Un outil pour automatiser un navigateur : Playwright est cité par 33 % des annonces, Selenium par 27 %, Cypress par 25 %. Un outil de suivi comme Jira, Xray ou TestRail (37 %). Et Postman pour tester une API (15 %).",
    ],
    [
      "La certification ISTQB est-elle utile ?",
      "Surtout pour entrer dans une société de services : 6 annonces sur 67 la citent, dont 5 dans ces sociétés. Chez un employeur direct, des tests que vous avez écrits et qu'on peut lire comptent davantage.",
    ],
    [
      "Quel est le salaire d'un ingénieur QA à Paris ?",
      "Michael Page donne dans ses grilles 2027, pour la région parisienne, 38 k€ en bas, 46,5 k€ en moyenne et 60 k€ en haut, en fixe brut annuel. Les quatre offres de notre relevé qui affichent un salaire vont de 30 à 65 k€.",
    ],
  ],
};

const en: RoleText = {
  title: "QA Engineer in France: Role, Tools and Salary · Azerit",
  desc: "What a QA engineer does, how the job differs from tester and developer, the tools that 67 job postings in the Paris region ask for, and the salaries.",
  h1: ["", "QA engineer", ": the role, the tools, the salary."],
  lede: "A QA engineer checks that software does what it should before a customer runs into the defect. Today, they mostly write automated tests.",
  body: `
## What a QA engineer does

QA stands for quality assurance. A QA engineer looks for the defects in a piece of software before it goes live, and makes sure they do not come back.

- **Choosing what to test.** Nobody tests everything. They find where a defect would cost the most: payment, sign-up, a customer's data.
- **Writing automated tests.** Programs that use the software as a person would, and check the result.
- **Running them on every change.** The tests run as soon as a developer changes the code, and block the release if they fail.
- **Exploring by hand.** They try what nobody planned for: an empty field, a double click, a dropped connection.
- **Describing defects.** The steps to reproduce it, what was expected, what happened. A badly described defect does not get fixed.

## QA engineer, tester or developer?

| Title | What they do | Writes code |
|---|---|---|
| Tester | Runs scenarios by hand, often just before the release | No |
| QA engineer | Chooses what to test, and automates it | Yes, tests |
| Test automation engineer, SDET | Builds the test tooling the whole team uses | Yes, as much as a developer |
| Developer | Writes the software, and the tests of their own code | Yes |

Of the 98 postings in our survey, 55 say "QA", 27 mention automation in the title itself, and 16 say "test" or "validation".

## What the postings ask for

We counted 98 postings from 83 employers in the Paris region, in [our survey of late 2026](/blog/offres-emploi-tech-ile-de-france): 41 from direct employers, 45 from IT services firms, 12 through agencies. 67 have a text long enough to be read.

:: Share of QA engineer postings that mention each topic, in the Paris region
:: Test automation | 81
:: Continuous integration | 43
:: Test plan or strategy | 40
:: API testing | 33
:: Manual testing | 27

Only one posting out of 67 mentions manual testing without mentioning automation. The tester who does not code is hardly looked for under this title any more.

The tools are few:

| Tool | What it is for | Postings that name it |
|---|---|---|
| Jira, Xray or TestRail | Tracking defects and test campaigns | 37% |
| Playwright | Automating a browser | 33% |
| Selenium | Automating a browser, the historic tool | 27% |
| Cypress | Automating a browser | 25% |
| Python | Writing the tests | 24% |
| Postman | Testing an API | 15% |
| Cucumber | Writing a test in sentences | 12% |

- **Experience.** 37 postings give a number, with a median of 4 years. Only 3 ask for two years or less.
- **The ISTQB certificate.** 6 postings out of 67 name it, 5 of them from IT services firms.
- **English.** Among direct employers, 16 postings out of 38 are written in English.
- **Remote work.** Of the 11 postings that give a number of days, 8 give two a week.

## How much does a QA engineer earn?

Only four of our postings show a salary, between €30k and €65k. That is too few to give figures of our own.

The [Michael Page 2027 salary grids](https://www.michaelpage.fr/grilles-de-salaires/technology) give, for a QA engineer in the Paris region, in gross annual fixed pay: €38k at the low end, €46.5k on average and €60k at the high end.

For comparison, a tech posting with no level in its title shows €50k to €60k: [all salaries by role and level](/blog/salaire-informatique-paris).

## How do you become a QA engineer?

Two paths lead to it:

- **Through testing.** You start as a tester, then learn to automate. That is the step that changes the job.
- **Through development.** A developer who likes looking for what breaks moves over with nothing new to learn, except the method.

What you need to be able to do, according to the postings:

- **Automate a browser.** Playwright is the most often named.
- **Test an API**, without going through the screen.
- **Plug your tests into continuous integration**, so they run on their own.
- **Write in a language.** Python comes up most often.

The ISTQB certificate mostly helps to get into an IT services firm. Elsewhere, a public repository with real tests says more.

After that: head of a QA team, test automation engineer, or developer.

## Hiring a QA engineer?

Three things can be checked before the interview:

- **Tests they have written.** They read like any code: are they clear, and do they fail for the right reason?
- **A defect they described.** Ask for a real report: a developer should be able to reproduce it without asking a question.
- **What they chose not to test**, and why.

They are an engineer like any other: [we read their code](/cabinet-recrutement-code-github) before introducing them to you. See also our [IT recruitment agency in Paris](/cabinet-recrutement-informatique-paris).
`,
  faq: [
    [
      "What does QA mean?",
      "Quality assurance. In software, it is the work of checking that a product does what it should before it goes live. A QA engineer chooses what to test, writes automated tests and describes the defects found.",
    ],
    [
      "What is the difference between a tester and a QA engineer?",
      "A tester runs scenarios by hand. A QA engineer chooses what to test and automates it: they write code. In the postings the two titles are mixed, but 81% mention automation.",
    ],
    [
      "Does a QA engineer need to code?",
      "Yes. Out of 67 postings in the Paris region, 81% ask for test automation, and only one mentions manual testing without automation. Python is the language most often named.",
    ],
    [
      "Which tools should you learn?",
      "A tool to automate a browser: Playwright is named by 33% of the postings, Selenium by 27%, Cypress by 25%. A tracking tool such as Jira, Xray or TestRail (37%). And Postman to test an API (15%).",
    ],
    [
      "Is the ISTQB certificate useful?",
      "Mostly to get into an IT services firm: 6 postings out of 67 name it, 5 of them from those firms. With a direct employer, tests you have written and that can be read count for more.",
    ],
    [
      "What is a QA engineer's salary in Paris?",
      "Michael Page gives in its 2027 grids, for the Paris region, €38k at the low end, €46.5k on average and €60k at the high end, in gross annual fixed pay. The four postings in our survey that show a salary run from €30k to €65k.",
    ],
  ],
};

const role: Role = { slug: "ingenieur-qa", fr, en };

export default role;

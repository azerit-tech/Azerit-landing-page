import type { Role, RoleText } from "../roles";

// Not a job but how we judge one: for the buyer who looks for a firm that
// reads the code. The shares by job are counted from our own searches (Azerit
// app, since October 2026), the same as on each role's page.
const fr: RoleText = {
  title: "Cabinet de recrutement qui lit le code GitHub · Azerit",
  desc: "Comment nous jugeons un développeur sur son code GitHub avant de vous le présenter : ce que nous lisons, ce que nous ignorons et comment faire sans code public.",
  h1: ["Un cabinet de recrutement qui ", "lit le code", "."],
  lede: "Un CV dit où quelqu'un a travaillé. Son code public montre ce qu'il a fait. Nous sommes ingénieurs : nous regardons les deux, et nous vous l'expliquons sans jargon.",
  body: `
## Ce que le code ajoute au CV

| Votre question | Sur le CV | Dans le code public |
|---|---|---|
| Qu'a-t-il construit ? | Un intitulé, une liste d'outils | Le projet lui-même, que chacun peut ouvrir |
| Quelle est sa part ? | « Participation à » | Son nom et une date sur chaque modification |
| Son travail tient-il ? | Rarement dit | Des tests, et d'autres projets qui l'ont accepté |
| Comment prend-il une critique ? | Rien | Ses réponses quand un autre le relit |

## Ce que nous lisons, dans l'ordre

1. **À qui est le travail.** Un projet copié apparaît sur le compte de celui qui l'a copié. Nous vérifions d'abord qui a écrit quoi.
2. **Qui l'a accepté.** Quand un projet connu accepte une modification venue de l'extérieur, quelqu'un qui ne devait rien à son auteur l'a relue.
3. **Comment c'est écrit.** Nous ouvrons quelques fichiers : l'organisation, les tests, ce qui se passe quand une opération échoue.
4. **Comment la personne relit les autres.** Une remarque précise et polie annonce un bon collègue. C'est aussi là que se voit un senior.
5. **De quand ça date.** Un beau projet de 2019 dit ce que la personne savait faire en 2019.

Puis nous comparons avec votre poste. Un excellent code d'interface ne prouve rien pour un poste de backend.

## Ce qui ne nous impressionne pas

- **Les étoiles d'un projet.** Elles mesurent sa popularité.
- **Les carrés verts du profil.** Ils comptent des contributions, sans dire ce qu'elles valent.
- **Un nom célèbre.** Mille contributions à une base de données peuvent n'avoir touché que son interface. Il faut ouvrir les fichiers.
- **Un test d'embauche présenté comme un produit.** Personne ne s'en est jamais servi.

## Ce que cette lecture change

Cet automne, sur trois recherches de CTO, nous avons relu le code de 82 finalistes. 24 ont changé de place dans notre classement. Pour certains, nous avions attribué à la personne le travail d'un autre. D'autres présentaient comme livrées des modifications que personne n'avait acceptées.

Sans cette relecture, vous auriez découvert l'écart en entretien, ou après l'embauche.

## Tout le monde n'a pas de code public

:: Part des profils de nos recherches qui ont un compte GitHub
:: Ingénieur IA | 93
:: Founding engineer | 90
:: Développeur backend | 75
:: SRE | 50
:: Linux embarqué | 24
:: Cybersécurité | 9
:: Chef de projet ERP | 5

Ces parts viennent de nos recherches depuis octobre 2026, de 22 profils en cybersécurité à 1 207 en backend. Nous trouvons beaucoup de développeurs par GitHub, ce qui gonfle les premières lignes.

Et un compte peut être vide : en entreprise, presque tout le code reste privé. Ce n'est pas un mauvais signe. Nous jugeons alors le parcours : ce qui a été construit, à quelle échelle, quelle part revient à la personne, combien de temps elle est restée. En [cybersécurité](/cabinet-recrutement-cybersecurite) ou pour un [projet ERP](/cabinet-recrutement-chef-de-projet-erp), c'est par là que nous commençons.

## Ce que vous recevez

Une page par candidat, qui se lit en une minute : ce qu'il a fait, ce qu'il cherche, son salaire, sa disponibilité, et les points à connaître avant de le rencontrer. Sur le code, une phrase que tout le monde comprend, et le lien vers son GitHub quand il en a un : votre équipe peut vérifier.

Nous lui avons parlé avant. Il connaît le poste, et il a accepté que nous vous le présentions.

## Pour le faire vous-même

- [Chercher des développeurs sur GitHub](/blog/how-to-source-engineers-on-github) : les recherches à copier, et comment lire un profil en cinq minutes.
- [GitHub ou LinkedIn](/blog/github-vs-linkedin-for-hiring-engineers) : qui on trouve où.
- [Comment recruter un développeur](/blog/comment-recruter-un-developpeur), du besoin à la signature.
`,
  faq: [
    [
      "Un développeur sans GitHub est-il moins bon ?",
      "Non. La plupart des entreprises gardent leur code pour elles, et beaucoup de bons développeurs n'ont ni le temps ni l'envie d'en publier le soir. Un compte vide nous prive d'une preuve, rien de plus. Nous la cherchons alors dans le parcours, puis dans la conversation.",
    ],
    [
      "L'IA écrit une partie du code. Le lire sert-il encore ?",
      "Oui, mais nous n'y cherchons plus la même chose. Produire beaucoup de code est devenu facile. Savoir lequel garder, le tester et refuser le reste ne l'est pas. Cela se voit dans les tests, dans les relectures, et dans la façon dont un projet évolue sur plusieurs mois.",
    ],
    [
      "Faut-il encore faire passer un test technique ?",
      "Pas toujours. Si la personne a publié un travail récent et proche du vôtre, une heure de discussion dessus vous en dira plus qu'un exercice. Si elle n'a rien de public, donnez un exercice court, tiré de votre quotidien. Quelqu'un qui a déjà un emploi n'y passera pas son week-end.",
    ],
    [
      "Quelle différence avec un outil qui note les profils GitHub ?",
      "Un outil compte : les étoiles, les contributions, les langages. Ces nombres aident à trouver des gens, pas à en choisir un. Nous utilisons aussi l'IA, pour chercher et pour un premier tri. Mais avant de vous présenter quelqu'un, nous avons ouvert son travail et nous lui avons parlé.",
    ],
    [
      "Le candidat sait-il que vous avez lu son code ?",
      "Oui : quand un projet nous a fait lui écrire, notre premier message le cite. Les ingénieurs y répondent mieux. Sur six de nos campagnes, 21 % ont répondu quand le message partait de leur code, contre 11 % quand il partait de leur parcours. Ce n'est pas une expérience contrôlée, mais l'écart est net.",
    ],
    [
      "Nous ne sommes pas techniques. Que ferons-nous de votre avis ?",
      "Vous vous en servirez pour décider qui rencontrer. Nous écrivons ce que le code montre et ce qu'il ne montre pas, avec des mots de tous les jours. Le reste vous appartient : l'envie de la personne, sa clarté, et l'entente avec votre équipe.",
    ],
  ],
};

const en: RoleText = {
  title: "Recruitment Agency That Reads GitHub Code · Azerit",
  desc: "How our recruitment agency in France judges developers on their GitHub code before introducing them: what we read, what we ignore, and how to do without it.",
  h1: ["A recruitment agency that ", "reads the code", "."],
  lede: "A CV says where someone has worked. Their public code shows what they have done. We are engineers: we look at both, and we explain it to you without jargon.",
  body: `
## What the code adds to the CV

| Your question | On the CV | In the public code |
|---|---|---|
| What have they built? | A job title, a list of tools | The project itself, which anyone can open |
| What was their share? | "Contributed to" | Their name and a date on every change |
| Does their work hold up? | Rarely stated | Tests, and other projects that have accepted it |
| How do they take criticism? | Nothing | Their replies when someone else reviews their work |

## What we read, in order

1. **Whose work it is.** A copied project appears on the account of the person who copied it. We first check who wrote what.
2. **Who accepted it.** When a well-known project accepts a change from outside, someone who owed its author nothing has reviewed it.
3. **How it is written.** We open a few files: the structure, the tests, what happens when an operation fails.
4. **How the person reviews others.** A precise and polite remark points to a good colleague. It is also where you can tell a senior engineer.
5. **How old it is.** A fine project from 2019 tells you what the person could do in 2019.

Then we compare with your role. Excellent interface code proves nothing for a backend role.

## What does not impress us

- **A project's stars.** They measure its popularity.
- **The green squares on a GitHub account.** They count contributions, without saying what they are worth.
- **A famous name.** A thousand contributions to a database may have touched only its interface. You have to open the files.
- **A hiring test presented as a product.** Nobody has ever used it.

## What this reading changes

This autumn, on three CTO searches, we read the code of 82 finalists a second time. 24 changed places in our ranking. For some, we had credited the person with someone else's work. Others presented changes as delivered when nobody had accepted them.

Without this second reading, you would have discovered the gap in an interview, or after the hire.

## Not everyone has public code

:: Share of the people in our searches who have a GitHub account
:: AI engineer | 93
:: Founding engineer | 90
:: Backend developer | 75
:: SRE | 50
:: Embedded Linux | 24
:: Cybersecurity | 9
:: ERP project manager | 5

These shares come from our searches since October 2026, from 22 people in cybersecurity to 1,207 in backend. We find many developers through GitHub, which inflates the first lines.

And an account can be empty: inside companies, almost all code stays private. That is not a bad sign. We then judge the career: what was built, at what scale, how much of it was the person's own work, how long they stayed. In [cybersecurity](/cabinet-recrutement-cybersecurite) or for an [ERP project](/cabinet-recrutement-chef-de-projet-erp), that is where we start.

## What you receive

One page per candidate, which takes a minute to read: what they have done, what they are looking for, their salary, their availability, and the points to know before meeting them. On the code, one sentence that everyone understands, and the link to their GitHub when they have one: your team can check.

We have spoken to them first. They know the role, and they have agreed to be introduced to you.

## To do it yourself

- [How to source developers on GitHub](/blog/how-to-source-engineers-on-github): the searches to copy, and how to read a GitHub account in five minutes.
- [GitHub or LinkedIn](/blog/github-vs-linkedin-for-hiring-engineers): who you find where.
- [How to hire a developer](/blog/comment-recruter-un-developpeur), from the need to the signature.
`,
  faq: [
    [
      "Is a developer without GitHub less good?",
      "No. Most companies keep their code to themselves, and many good developers have neither the time nor the wish to publish any in the evening. An empty account deprives us of one piece of evidence, nothing more. We then look for it in the person's career, and after that in the conversation.",
    ],
    [
      "AI writes part of the code. Is it still useful to read it?",
      "Yes, but we no longer look for the same thing in it. Producing a lot of code has become easy. Knowing which code to keep, testing it and refusing the rest has not. That shows in the tests, in the reviews, and in the way a project changes over several months.",
    ],
    [
      "Do we still need to give a technical test?",
      "Not always. If the person has published recent work that is close to yours, an hour of discussion about it will tell you more than an exercise. If they have nothing public, give a short exercise, taken from your day-to-day work. Someone who already has a job will not spend their weekend on it.",
    ],
    [
      "How is this different from a tool that scores GitHub accounts?",
      "A tool counts: stars, contributions, languages. These numbers help to find people, not to choose one. We use AI too, to search and for a first sort. But before we introduce someone to you, we have opened their work and we have spoken to them.",
    ],
    [
      "Does the candidate know that you have read their code?",
      "Yes: when a project is what made us write to them, our first message mentions it. Engineers reply to that more often. Across six of our campaigns, 21% replied when the message started from their code, against 11% when it started from their career. This is not a controlled experiment, but the gap is clear.",
    ],
    [
      "We are not technical. What will we do with your opinion?",
      "You will use it to decide who to meet. We write what the code shows and what it does not show, in everyday words. The rest is up to you: how much the person wants the job, how clearly they explain things, and how they get on with your team.",
    ],
  ],
};

const role: Role = { slug: "cabinet-recrutement-code-github", fr, en };

export default role;

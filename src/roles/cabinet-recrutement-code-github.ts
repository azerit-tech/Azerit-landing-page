import type { Role } from "../roles";

// Not a job but how we judge one: for the buyer who looks for a firm that
// reads the code. The shares by job are counted from our own searches (Azerit
// app, since October 2026), the same as on each role's page.
const role: Role = {
  slug: "cabinet-recrutement-code-github",
  title: "Cabinet de recrutement qui lit le code GitHub · Azerit",
  desc: "Comment nous jugeons un développeur sur son code GitHub avant de vous le présenter : ce que nous lisons, ce que nous ignorons, et comment faire sans code public.",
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

export default role;

// The pages by role, for the French buyer who searches for a firm that
// recruits that very role ("cabinet de recrutement développeur"): one URL
// each, in French, at /fr/<slug> (pages/Role). Every figure is one the blog
// already gives, from our own searches; as on the home, never a price or a
// delay of ours. `body` is written like a post (src/blog/Prose.tsx).
export type Role = {
  slug: string;
  title: string;
  desc: string;
  h1: [before: string, em: string, after: string];
  lede: string;
  body: string;
};

export const ROLES: Role[] = [
  {
    slug: "cabinet-recrutement-developpeur",
    title: "Cabinet de recrutement développeur à Paris · Azerit",
    desc: "Cabinet de recrutement de développeurs à Paris : backend, full-stack, lead dev. Nous lisons leur code avant de vous les présenter. Honoraires au succès.",
    h1: ["Cabinet de recrutement de ", "développeurs", " à Paris."],
    lede: "Backend, full-stack, lead dev : nous cherchons ceux qui ont déjà construit ce que vous recrutez, et nous lisons leur code avant de vous les présenter.",
    body: `
## Les développeurs que nous recrutons

- **Backend :** API, bases de données, systèmes qui doivent tenir la charge.
- **Full-stack :** quelqu'un qui porte une fonctionnalité de la base de données à l'écran.
- **Lead dev :** il écrit encore l'essentiel du code, fait les choix d'architecture et relit celui des autres.

En CDI, chez vous, à Paris et en Île-de-France. Nous ne plaçons pas de consultants.

## Pourquoi partir du code

Deux développeurs peuvent avoir le même CV et ne pas avoir fait le même travail. Une pull request acceptée sur le projet de quelqu'un d'autre, elle, a déjà été relue par un mainteneur exigeant.

Nous regardons ce que la personne a construit : la structure, les tests, la gestion des erreurs, la façon dont elle répond à une relecture. Et comme beaucoup de bons développeurs n'ont rien de public, nous lisons aussi leur parcours : ne pas avoir de code public n'est pas un mauvais signe.

## Ce que demande une recherche

Cet automne, nous avons mené six recherches d'ingénieurs expérimentés :

| Étape | Ingénieurs |
|---|---|
| Contactés, un par un | 1 141 |
| Ont répondu | 215 |
| Ont pris un appel avec nous | 53 |
| Présentés au client | 25 |

Il faut donc écrire à environ 46 personnes bien choisies pour en présenter une. C'est ce travail que vous nous confiez.

## Comment ça se passe

1. **Un premier appel.** Vous nous dites ce que la personne va construire, et les trois critères qui comptent vraiment.
2. **La recherche.** Nous trouvons sur GitHub ceux qui ont déjà fait ce travail, et nous lisons leur code.
3. **Le contact.** Nous leur écrivons un par un, au sujet de ce qu'ils ont construit.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste et qui veut vous parler.

Vous payez un honoraire quand vous embauchez, rien avant. Il est fixé au premier appel : [nos honoraires](/pricing).

## Pour aller plus loin

- [Comment recruter un développeur](/blog/comment-recruter-un-developpeur), si vous voulez le faire vous-même.
- [Recruter un développeur senior](/blog/recruter-un-developpeur-senior) : salaire à Paris, délais, chiffres.
- [Le prix d'un cabinet de recrutement](/blog/prix-cabinet-recrutement-developpeur) : ce que facture le marché, et ce qui se négocie.
`,
  },
  {
    slug: "cabinet-recrutement-cto",
    title: "Cabinet de recrutement CTO pour startups à Paris · Azerit",
    desc: "Cabinet de recrutement de CTO pour startups à Paris. Nous cherchons ceux qui ont déjà construit et fait grandir un produit, et nous relisons leur code.",
    h1: ["Cabinet de recrutement de ", "CTO", " pour startups."],
    lede: "Un bon CTO parle bien, un mauvais aussi. Nous cherchons ceux qui ont déjà construit un produit, et nous vérifions ce qu'ils ont vraiment écrit.",
    body: `
## Quel CTO pour votre startup ?

Le titre recouvre trois métiers. La première chose que nous faisons avec vous, c'est de choisir lequel.

- **Autour de la seed, un bâtisseur :** il a déjà construit un produit de bout en bout, et il code la plupart du temps.
- **En série A, un bâtisseur qui recrute :** il code encore, mais son travail est de faire grandir l'équipe sans casser le produit.
- **Après, un dirigeant :** il gère des managers, un budget, une organisation.

Si votre équipe compte trois personnes, vous avez peut-être besoin d'un lead dev. Nous vous le dirons.

## Un vivier petit, où tout le monde pêche

Pour un poste de CTO associé à Paris, nous sommes partis de plus de 47 000 comptes GitHub en Île-de-France et nous avons passé 4 759 CV au crible. 24 profils passaient la barre.

L'intitulé sur le CV ne suffit pas à les repérer. La trajectoire, si : des gens entrés tôt dans une startup, et qui l'ont fait grandir. C'est eux que nous allons chercher, avec les anciens fondateurs et les contributeurs de projets pointus dans votre domaine.

## Nous vérifions ce qui a été construit

Sur nos trois recherches de CTO de cet automne, relire le code des finalistes a changé le classement de 24 profils sur 82. Des contributions attribuées à la mauvaise personne, des pull requests jamais acceptées présentées comme livrées, un test technique pris pour un produit.

Si vous n'êtes pas technique, c'est la partie la plus difficile à faire seul. Nous sommes ingénieurs : nous lisons le code et nous vous expliquons ce que nous y avons vu.

## Comment ça se passe

1. **Un premier appel.** Votre produit, votre équipe, et ce que cette personne devra décider ou construire dans les 18 prochains mois.
2. **La recherche.** Les parcours d'abord, le code ensuite.
3. **Le contact.** Un message personnel à chacun, au sujet de son travail.
4. **La présentation.** Vous rencontrez quelqu'un que votre projet intéresse, et vous savez ce qu'il a vraiment fait.

Vous payez un honoraire quand vous embauchez, rien avant. Il est fixé au premier appel : [nos honoraires](/pricing).

## Pour aller plus loin

- [Recruter un CTO en startup](/blog/recruter-un-cto-startup) : à quel moment, quel profil, quel salaire et combien de parts.
- [Lisez le code, pas le CV](/blog/read-the-code-not-the-cv), pour juger un profil technique.
`,
  },
  {
    slug: "cabinet-recrutement-data-engineer",
    title: "Cabinet de recrutement data engineer à Paris · Azerit",
    desc: "Cabinet de recrutement data à Paris : data engineers et analytics engineers. Nous lisons leurs pipelines avant de vous les présenter. Honoraires au succès.",
    h1: ["Cabinet de recrutement de ", "data engineers", " à Paris."],
    lede: "Derrière « data », il y a plusieurs métiers. Nous cherchons celui dont vous avez besoin, et nous lisons le code avant de vous présenter quelqu'un.",
    body: `
## Quel profil data vous faut-il ?

- **Le data engineer** amène les données jusqu'à l'entrepôt, à l'heure et complètes, et répare quand ça casse.
- **L'analytics engineer** en fait des tables propres et testées, que vos équipes utilisent seules.

Dans une petite équipe, une seule personne fait souvent les deux. Il faut alors savoir lequel des deux compte vraiment : nous le tranchons avec vous au premier appel.

## Des ingénieurs que la recherche habituelle ne voit pas

Sur un poste data à Paris, nous avons trouvé 1 244 comptes GitHub à partir des mots du métier. 1 018 d'entre eux échappaient à la recherche classique, par ville et par langage.

Les outils du métier sont open source : Airflow, dbt, Spark, Dagster, Kafka, DuckDB. Ceux qui s'en servent tous les jours y laissent parfois un correctif, un connecteur, un adaptateur. C'est là que nous cherchons.

## Ce que nous lisons dans leur code

- **Une contribution acceptée** dans un outil qu'ils utilisent au travail : elle a été relue par ceux qui le maintiennent.
- **Ce qu'elle règle :** une reprise après un échec, un chargement incrémental, un schéma qui change. C'est le quotidien du métier.
- **Ce qui se passe quand une source renvoie des données incomplètes.** Un pipeline qui marche le jour de la démo, tout le monde sait l'écrire.

## Comment ça se passe

1. **Un premier appel.** Vos données, ce qui casse aujourd'hui, et ce que la personne devra porter.
2. **La recherche.** Les bons projets d'abord, puis ceux qui y contribuent.
3. **Le contact.** Un message personnel à chacun, au sujet de son travail.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste et qui veut vous parler.

En CDI, chez vous, à Paris et en Île-de-France. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Recruter un data engineer](/blog/recruter-un-data-engineer) : salaire à Paris, délais, erreurs fréquentes.
- [Sourcer des développeurs sur GitHub](/blog/how-to-source-engineers-on-github), la méthode complète.
`,
  },
];

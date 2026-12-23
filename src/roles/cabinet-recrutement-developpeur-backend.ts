import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-developpeur-backend",
  title: "Cabinet de recrutement développeur backend · Azerit",
  desc: "Cabinet de recrutement de développeurs backend à Paris et à distance. Nous cherchons ceux qui ont déjà tenu un système en production. Honoraires au succès.",
  h1: ["Cabinet de recrutement de ", "développeurs backend", "."],
  lede: "Un backend se juge le jour où la charge monte et où quelque chose casse. Nous cherchons ceux qui ont déjà vécu ce jour-là.",
  body: `
## Quel backend vous faut-il ?

- **Le backend produit :** des API, un modèle de données, des règles métier qui changent souvent.
- **Le backend à fort volume :** des files de messages, des événements par millions, des traitements qui ne doivent rien perdre.
- **La plateforme :** des services que d'autres développeurs, ou des agents d'IA, utilisent toute la journée.

Un excellent profil pour le premier peut s'ennuyer dans le deuxième. Nous tranchons avec vous avant de chercher.

## Ce que demandent les employeurs

:: Part des offres backend qui citent chaque techno, en Île-de-France
:: PostgreSQL | 43
:: Python | 31
:: TypeScript | 29
:: AWS | 27
:: Kubernetes | 25
:: Kafka | 16
:: Java | 15

Aucun langage ne domine. La base de données, elle, revient presque une fois sur deux. Quand un salaire est affiché, la fourchette médiane va de 62 à 73 k€ brut par an ([le détail par niveau](/blog/salaire-informatique-paris)). Ces chiffres portent sur 212 offres de 141 employeurs, dont 38 offres avec salaire, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

## Ce que demande une recherche

Pour un poste backend très expérimenté, en télétravail complet, nous avons écrit à 372 ingénieurs. 87 ont répondu, refus compris : près d'un sur quatre.

En tout, 1 207 profils sont entrés dans nos trois recherches backend depuis octobre 2026. 910 avaient un compte GitHub. Les 297 autres, nous les jugeons sur leur parcours.

## Ce que nous lisons dans leur code

- **Ce qui se passe quand ça échoue :** la reprise, le doublon, le message perdu, la base qui ne répond plus.
- **Les contributions acceptées ailleurs :** une base de données, une file de messages, un framework. Un mainteneur les a relues.
- **Les discussions :** comment la personne défend un choix, et comment elle change d'avis.

Et une question que nous posons toujours : [racontez-moi la dernière panne](/blog/ask-what-breaks).

## Comment ça se passe

1. **Un premier appel.** Votre système, ce qui casse aujourd'hui, et ce que la personne devra porter.
2. **La recherche.** Ceux qui ont tenu un système de la même taille.
3. **Le contact.** Un message personnel à chacun, au sujet de ce qu'il a construit.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste et qui veut vous parler.

En CDI, chez vous, à Paris ou à distance. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Recruter un développeur senior](/blog/recruter-un-developpeur-senior) : salaire à Paris, délais, chiffres.
- [Cabinet de recrutement DevOps et SRE](/cabinet-recrutement-devops-sre), si le sujet est l'infrastructure.
- [Cabinet de recrutement full-stack](/cabinet-recrutement-developpeur-full-stack), s'il faut aussi l'écran.
`,
  faq: [],
};

export default role;

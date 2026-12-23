import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-ingenieur-ia",
  title: "Cabinet de recrutement ingénieur IA à Paris · Azerit",
  desc: "Cabinet de recrutement d'ingénieurs IA et machine learning à Paris. Nous lisons leur code et leurs modèles avant de vous les présenter. Honoraires au succès.",
  h1: ["Cabinet de recrutement d'", "ingénieurs IA", " à Paris."],
  lede: "Une démo avec un modèle prend un après-midi. Nous cherchons ceux qui ont mis un système d'IA en production, ou entraîné un modèle eux-mêmes.",
  body: `
## Quel ingénieur IA vous faut-il ?

- **L'ingénieur IA appliquée** construit votre produit sur des modèles existants : agents, recherche dans vos documents, extraction, mesure de la qualité.
- **L'ingénieur machine learning** entraîne ou ajuste des modèles : données, boucle d'entraînement, déploiement.
- **Le profil recherche** fait avancer la méthode : post-training, apprentissage par renforcement, publications.
- **Le forward deployed engineer** installe votre produit d'IA chez vos clients et écrit le code qui manque : [le métier et les salaires](/blog/forward-deployed-engineer).

Une annonce décrit souvent le troisième pour un travail qui demande le premier. Elle écarte alors ceux qui le feraient très bien. Nous le vérifions avec vous au premier appel.

## Ce que demandent les employeurs

:: Part des offres IA et machine learning qui citent chaque sujet, en Île-de-France
:: Python | 60
:: Modèles de langage (LLM) | 48
:: Agents d'IA | 42
:: Recherche documentaire (RAG) | 23
:: PyTorch | 19
:: MLOps | 15
:: GPU | 14

Les modèles de langage et les agents passent loin devant PyTorch, l'outil de ceux qui entraînent les modèles. Quand un salaire est affiché, la fourchette médiane va de 60 à 80 k€ brut par an ([le détail par niveau](/blog/salaire-informatique-paris)). Ces chiffres portent sur 596 offres de 311 employeurs, dont 79 offres avec salaire, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

Vous n'êtes pas seul à chercher : nous avons relevé 1 556 postes en IA et machine learning en Île-de-France, chez 670 employeurs.

## Un métier où le travail se lit

Depuis octobre 2026, 329 profils sont entrés dans nos cinq recherches en IA, à Paris et à Londres. 306 avaient un compte GitHub. Du code d'entraînement, un modèle publié, un correctif dans une bibliothèque : on peut vérifier beaucoup de choses avant le premier entretien.

Nous regardons :

- **Comment ils mesurent.** Sans jeu de test, « ça marche mieux » ne veut rien dire.
- **Ce qui est à eux.** Un dépôt copié d'un tutoriel se reconnaît vite.
- **Ce qui a tourné pour de vrai :** des utilisateurs, un coût, des erreurs traitées.

## Comment ça se passe

1. **Un premier appel.** Ce que l'IA doit faire chez vous, et ce qui existe déjà.
2. **La recherche.** Les projets et les articles d'abord, puis ceux qui les ont écrits.
3. **Le contact.** Un message personnel à chacun, au sujet de son travail.
4. **La présentation.** Vous rencontrez quelqu'un que votre sujet intéresse, et vous savez ce qu'il a vraiment fait.

En CDI, chez vous. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Lisez le code, pas le CV](/blog/read-the-code-not-the-cv), pour juger un profil technique.
- [Cabinet de recrutement data engineer](/cabinet-recrutement-data-engineer) : sans données propres, l'IA attendra.
`,
  faq: [],
};

export default role;

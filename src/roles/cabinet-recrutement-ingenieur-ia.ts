import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-ingenieur-ia",
  title: "Cabinet de recrutement ingénieur IA à Paris · Azerit",
  desc: "Cabinet de recrutement d'ingénieurs IA et machine learning à Paris. Nous lisons leur code et leurs modèles avant de vous les présenter. Honoraires au succès.",
  h1: ["Cabinet de recrutement d'", "ingénieurs IA", " à Paris."],
  lede: "Une démo avec un modèle prend un après-midi. Nous cherchons ceux qui ont mis un système d'IA en production, ou entraîné un modèle eux-mêmes.",
  body: `
## Quel ingénieur IA vous faut-il ?

- **L'ingénieur IA appliquée** construit votre produit sur des modèles existants : agents, recherche dans vos documents, extraction. C'est d'abord un bon développeur. Il doit savoir mesurer la qualité des réponses, tenir un coût et prévoir le jour où le modèle se trompe.
- **L'ingénieur machine learning** entraîne ou ajuste des modèles sur vos données. Il doit savoir préparer ces données, vérifier qu'un bon score n'est pas un hasard, puis mettre le modèle en service.
- **L'ingénieur MLOps** fait tourner les modèles des autres : déploiements, surveillance, serveurs GPU (les processeurs qui font les calculs). Il devient utile quand plusieurs modèles sont déjà en service.
- **Le profil recherche** fait avancer la méthode : post-training (l'ajustement d'un modèle déjà entraîné), apprentissage par renforcement, publications. Il doit savoir refaire le résultat d'un autre avant d'inventer. Prévoyez-lui du temps et des machines.
- **Le forward deployed engineer** installe votre produit d'IA chez vos clients et écrit le code qui manque.

Une annonce décrit souvent le profil recherche pour un travail qui demande le premier. Elle écarte alors ceux qui le feraient très bien. Nous le vérifions avec vous au premier appel.

## Ce que demandent les employeurs

:: Part des offres IA et machine learning qui citent chaque sujet, en Île-de-France
:: Python | 60
:: Modèles de langage (LLM) | 48
:: Agents d'IA | 42
:: Recherche documentaire (RAG) | 23
:: PyTorch | 19
:: MLOps | 15
:: GPU | 14

Les modèles de langage et les agents passent loin devant PyTorch, l'outil de ceux qui entraînent les modèles. Ces chiffres portent sur 596 offres de 311 employeurs, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

Vous n'êtes pas seul à chercher : nous avons relevé 1 556 postes en IA et machine learning en Île-de-France, chez 670 employeurs.

Trois points à régler avant de publier :

- **L'expérience.** Parmi les 232 offres qui la chiffrent, 128 demandent cinq ans ou plus. 71 demandent trois ou quatre ans, et 33 acceptent deux ans ou moins. Si trois ans vous suffisent, dites-le : moins de la moitié des offres s'adressent à ces candidats.
- **L'anglais.** 56 % des annonces sont écrites en anglais, deux fois plus que pour un développeur full-stack. Décidez si votre équipe travaille vraiment dans cette langue. Sinon, vous perdez de bons candidats pour rien.
- **Le télétravail.** Deux jours par semaine, le plus souvent : 53 offres sur les 87 qui donnent un nombre. Le tout à distance reste rare, 9 offres sur les 204 dont le rythme est lisible.

## Combien payer un ingénieur IA à Paris ?

Tous niveaux confondus, la fourchette médiane va de 64 à 80 k€ brut par an, sur 70 offres qui affichent un salaire. Par niveau, en milliers d'euros de fixe :

| Niveau dans le titre | Ingénieur IA | Développeur backend |
|---|---|---|
| Non précisé | 50 à 73 | trop peu d'offres |
| Senior | 70 à 83 | 64 à 75 |
| Lead | 75 à 88 | 70 à 93 |

La moitié des offres senior commencent à 70 k€ ou plus. Avec un budget de développeur, visez quelqu'un de moins expérimenté qui a déjà mis une fonction d'IA en service. Pour le net par mois et les autres métiers : [notre grille des salaires](/blog/salaire-informatique-paris).

Chez Michael Page, la grille 2027 va de 45 à 90 k€ pour un ingénieur machine learning, avec une moyenne à 65 k€ (région parisienne, hors variable).

## Un métier où le travail se lit

Depuis octobre 2026, 329 profils sont entrés dans nos cinq recherches en IA, à Paris et à Londres. 306 avaient un compte GitHub. Du code d'entraînement, un modèle publié, un correctif dans une bibliothèque : on peut vérifier beaucoup de choses avant le premier entretien.

| Ce que nous vérifions | Où nous le lisons | Ce qui nous arrête |
|---|---|---|
| Il mesure ses résultats | Un jeu de tests, des scores d'une version à l'autre | « Ça marche mieux », sans rien pour le montrer |
| Le travail est à lui | L'historique du code, ses échanges avec les autres | Un dépôt copié d'un tutoriel |
| Cela a servi pour de vrai | Des utilisateurs, un coût, des erreurs traitées | Un prototype resté sur son ordinateur |
| D'autres l'ont relu | Des corrections acceptées dans un projet connu | Seulement des étoiles et des vues |
| Il peut avoir envie de bouger | Son parcours, puis notre échange | Un poste commencé il y a quelques semaines |

Si le code est privé, nous partons du parcours : ce que faisait le produit, combien de gens s'en servaient, et ce que la personne y portait elle-même.

## Ce qui fait échouer une recherche en IA

- **Un seul poste pour quatre métiers.** Entraîner le modèle, le déployer, dessiner l'écran et aller chez le client : presque personne ne fait tout cela bien. Choisissez ce qui occupera trois jours sur cinq.
- **Un sujet flou.** « Structurer notre stratégie IA » n'attire pas un ingénieur. « Trier 3 000 courriels de clients par jour sans en perdre un », si.
- **Des données que personne n'a ouvertes.** Un bon candidat demandera à les voir. Sachez où elles sont, qui y a droit et dans quel état elles sont.
- **Un exercice de plusieurs heures à la maison.** Quelqu'un qui a déjà un emploi le refuse souvent, et une IA peut le faire à sa place. Une heure ensemble sur un de vos cas en dit plus.
- **Une offre décidée trop tard.** Fixez le salaire maximum et le nom de celui qui tranche avant le premier entretien.

## Chercher vous-même, ou nous confier la recherche ?

Si un de vos ingénieurs sait lire ce code et peut y passer un ou deux jours par semaine, cherchez vous-même : notre guide pour [recruter un ingénieur IA](/blog/recruter-un-ingenieur-ia) donne la fiche de poste et les questions d'entretien. Nous sommes utiles dans deux cas : personne chez vous ne peut juger ces profils, ou personne n'a le temps de les lire et de leur écrire un par un.

## Comment ça se passe

1. **Un premier appel.** Ce que l'IA doit faire chez vous, et ce qui existe déjà. À la fin, le poste tient en un seul métier.
2. **La recherche.** Les projets, les modèles publiés et les articles d'abord, puis ceux qui les ont écrits.
3. **Le contact.** Nous écrivons à chaque ingénieur à propos de ce qu'il a construit, et du problème que vous voulez régler.
4. **La présentation.** Vous rencontrez quelqu'un que votre sujet intéresse. Vous savez déjà quelle part du travail était la sienne.

En CDI, chez vous. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Forward deployed engineer](/blog/forward-deployed-engineer) : le métier, les salaires, comment en recruter un.
- [Lisez le code, pas le CV](/blog/read-the-code-not-the-cv) : ce que le code dit d'un ingénieur, et ce qu'il ne dit pas.
- [Cabinet de recrutement data engineer](/cabinet-recrutement-data-engineer) : sans données propres, l'IA attendra.
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Quelle différence entre un ingénieur IA et un data scientist ?",
      "Le data scientist analyse vos données et teste des hypothèses : son résultat est souvent une étude ou un modèle à l'essai. L'ingénieur IA livre une fonction que vos clients ou vos équipes utilisent chaque jour, et la répare quand elle se trompe. Si vous attendez un produit, cherchez le second.",
    ],
    [
      "Faut-il un docteur pour un projet d'IA ?",
      "Rarement. Un doctorat compte pour inventer une méthode ou entraîner un modèle d'un genre nouveau. Pour construire un produit sur des modèles existants, l'expérience du développement compte davantage. Nous regardons ce que la personne a mis en service, puis son diplôme si le poste le demande vraiment.",
    ],
    [
      "Comment jugez-vous un ingénieur IA dont le code est privé ?",
      "Par son parcours et par notre échange. Nous lui demandons de décrire un système qu'il a construit : qui s'en servait, comment il repérait les erreurs, ce qu'il a changé ensuite. Celui qui l'a vraiment fait donne des détails. L'absence de code public n'écarte personne.",
    ],
    [
      "Que devons-nous préparer avant le premier appel ?",
      "Trois choses : la tâche que l'IA doit prendre en charge, les données que vous avez déjà, et la personne à qui l'ingénieur rendra compte. Pas besoin de choisir un modèle ni une bibliothèque. Si le bon métier n'est pas encore clair, nous le cherchons ensemble pendant l'appel.",
    ],
    [
      "Notre premier ingénieur IA doit-il être senior ?",
      "Oui, s'il sera seul sur le sujet : personne ne verra ses erreurs avant vos utilisateurs. Si un développeur expérimenté peut relire son travail et l'aider à mettre en service, un profil de deux ou trois ans convient, à condition d'avoir déjà livré quelque chose que des gens utilisent.",
    ],
    [
      "Proposez-vous des freelances ou des consultants en IA ?",
      "Non, nous recrutons des ingénieurs que vous embauchez en CDI. Pour vérifier une idée en quelques semaines, un freelance peut suffire. Dès que l'IA fait partie de votre produit, quelqu'un doit la suivre dans la durée : les modèles changent, les données aussi, et les erreurs avec eux.",
    ],
  ],
};

export default role;

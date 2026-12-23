import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-data-engineer",
  title: "Cabinet de recrutement data engineer à Paris · Azerit",
  desc: "Cabinet de recrutement data à Paris : data engineers et analytics engineers. Nous lisons leurs pipelines avant de vous les présenter. Honoraires au succès.",
  h1: ["Cabinet de recrutement de ", "data engineers", " à Paris."],
  lede: "Derrière « data », il y a plusieurs métiers. Nous cherchons celui dont vous avez besoin, et nous lisons le code avant de vous présenter quelqu'un.",
  body: `
## Quel profil data vous faut-il ?

Partez de ce qui ne va pas aujourd'hui. Le titre vient après.

| Ce que vous entendez au bureau | Le métier à recruter |
|---|---|
| « Les chiffres d'hier ne sont pas arrivés » | Data engineer |
| « La finance et le marketing n'ont pas le même chiffre d'affaires » | Analytics engineer |
| « La facture de l'entrepôt a doublé, et tout le monde a accès à tout » | Data engineer orienté plateforme |
| « Il nous faudrait un tableau de bord » | Data analyst |
| « Nous voulons prévoir quels clients vont partir » | Data scientist ou ingénieur machine learning |

Voici ce que chacun doit savoir faire :

- **Le data engineer** amène les données jusqu'à l'entrepôt, la base où vous les réunissez, à l'heure et complètes. Il doit savoir relancer un chargement raté sans créer de doublons, et être prévenu avant vous quand une source change.
- **L'analytics engineer** en fait des tables propres et testées, que vos équipes utilisent seules. Il doit savoir écrire du SQL lisible, et mettre deux services d'accord sur une définition.
- **Le data engineer orienté plateforme** tient le socle : droits d'accès, coûts, environnements de test. C'est un métier proche de l'infrastructure.

Dans une petite équipe, les deux premiers rôles reviennent souvent à la même personne. Il faut alors savoir lequel compte vraiment : nous le tranchons avec vous au premier appel.

## Ce que disent les offres

[Notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france) compte 208 offres de data engineer que nous avons lues en entier, chez 163 employeurs d'Île-de-France.

- **L'expérience.** 97 offres la chiffrent, avec 5 ans en médiane : 50 demandent cinq ans ou plus, 30 trois ou quatre ans, 17 deux ans ou moins.
- **L'anglais.** Une annonce sur trois environ est rédigée en anglais (32 %).
- **Le télétravail.** Deux jours par semaine dans 20 offres, sur les 27 qui donnent un nombre.
- **L'astreinte.** 3 % seulement en parlent. Si vos chargements tournent la nuit et que les chiffres sont attendus à 8 heures, dites qui se lève quand ils échouent.

## Le salaire d'un data engineer à Paris

Nous avons relevé le salaire de 29 de ces offres. En fixe brut annuel, en milliers d'euros :

| Niveau dans le titre | Data engineer | Tous métiers tech |
|---|---|---|
| Non précisé | 50 à 60 | 50 à 60 |
| Senior | 63 à 83 | 63 à 80 |
| Lead | trop peu d'offres | 70 à 88 |

Un data engineer se paie donc comme un développeur. Michael Page, qui le range avec le data scientist, donne 45 k€ en bas, 59 k€ en moyenne et 80 k€ en haut pour la région parisienne (grille 2027). Les autres métiers et la conversion en net : [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

## Des ingénieurs que la recherche habituelle ne voit pas

Sur un poste data à Paris, nous avons trouvé 1 244 comptes GitHub à partir des mots du métier. 1 018 d'entre eux échappaient à la recherche classique, par ville et par langage.

Le métier repose sur des outils dont le code est public : Airflow, dbt, Spark, Dagster, Kafka, DuckDB. Ceux qui s'en servent tous les jours y laissent parfois un correctif, un connecteur, un adaptateur. C'est là que nous cherchons.

## Ce que nous vérifions, et comment

- **Une contribution acceptée** dans un outil qu'ils utilisent au travail : elle a été relue par ceux qui le maintiennent.
- **Le problème qu'elle règle.** Relancer un chargement interrompu, ne prendre que les nouveautés, encaisser une colonne qui change de nom : c'est le quotidien du métier.
- **La réaction à une mauvaise source.** Nous cherchons le contrôle qui arrête tout quand un fichier arrive à moitié vide. Quand les données sont bonnes, n'importe quel pipeline (la suite d'étapes qui les transporte) a l'air de marcher.
- **L'échelle.** Dix tables rechargées chaque nuit et un flux d'événements continu sont deux métiers. Nous demandons les volumes, la fréquence et le nombre de sources.
- **Ce qu'ils portaient seuls.** Avoir utilisé une plateforme montée par d'autres n'est pas l'avoir montée. Nous posons la question directement.

Beaucoup n'ont rien de public : leurs pipelines appartiennent à leur employeur. Pour eux, le parcours et l'échange font le travail.

## Les erreurs qui font échouer la recherche

- **Promettre du neuf quand il faut reprendre l'ancien.** Des scripts sans tests et un auteur parti : cela se dit au premier échange. Certains aiment remettre en ordre. Ceux qui l'apprennent en arrivant repartent.
- **Chercher un spécialiste du très gros volume.** Si vos données tiennent dans un entrepôt du marché, un ingénieur solide en SQL et en Python vous sera plus utile qu'un expert de Spark.
- **Ne pas dire qui décide.** Sans responsable pour trancher les priorités, votre recrue passera ses journées à sortir des chiffres pour chaque service.
- **Recruter « pour préparer l'IA », sans projet d'IA.** Nommez le premier usage : l'ingénieur saura quelles données amener d'abord.
- **Changer les critères après trois candidats.** Fixez avant de commencer ce qui est obligatoire et ce qui s'apprend sur place.

## Comment ça se passe

1. **Un premier appel.** D'où viennent vos données, qui s'en sert, et ce qui tombe en panne.
2. **La recherche.** Nous partons des outils proches des vôtres, puis des gens qui les corrigent.
3. **Le contact.** Chacun reçoit un message écrit pour lui, qui part de son travail et arrive à votre problème.
4. **La présentation.** Le candidat sait déjà dans quel état sont vos données, et il veut vous rencontrer.

Vous signez un CDI avec l'ingénieur, à Paris ou autour. Un honoraire à l'embauche, et rien à payer avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Recruter un data engineer](/blog/recruter-un-data-engineer) : salaire à Paris, délais, erreurs fréquentes.
- [Sourcer des développeurs sur GitHub](/blog/how-to-source-engineers-on-github), la méthode complète.
- [Cabinet de recrutement ingénieur IA](/cabinet-recrutement-ingenieur-ia), si le sujet est la prédiction ou les modèles de langage.
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Data engineer ou data analyst : par qui commencer ?",
      "Par le data analyst si vos données sont déjà réunies et justes, et qu'il manque quelqu'un pour les lire. Par le data engineer si chacun exporte des fichiers à la main ou si les chiffres arrivent en retard. Un analyste sans données fiables passe son temps à les réparer.",
    ],
    [
      "Un développeur backend peut-il faire le travail ?",
      "Au début, oui. Quelques sources, un entrepôt du marché et un chargement par nuit restent à sa portée. Recrutez quand il y passe plus de temps que sur votre produit, ou quand une erreur dans les chiffres vous fait prendre une mauvaise décision.",
    ],
    [
      "Le candidat doit-il connaître exactement nos outils ?",
      "Non, sauf si vous n'avez personne pour l'accompagner et très peu de temps. Passer d'Airflow à Dagster, ou de BigQuery à Snowflake, s'apprend sur le poste. Nous cherchons d'abord des gens qui ont réglé le même problème que vous, avec des volumes comparables.",
    ],
    [
      "Un data engineer peut-il travailler entièrement à distance ?",
      "Le métier s'y prête : tout se passe dans le code et dans l'entrepôt. Les offres proposent pourtant le plus souvent deux jours par semaine. Si vous acceptez davantage, écrivez-le dès l'annonce. Prévoyez seulement des moments avec les équipes qui utilisent les données, surtout les premiers mois.",
    ],
    [
      "Comment évaluer un data engineer si personne chez nous n'est du métier ?",
      "Demandez-lui de raconter un chargement qui a échoué : comment il l'a su, ce qu'il a fait, ce qui a changé ensuite. Une réponse précise se reconnaît sans être technique. De notre côté, nous vous disons ce que nous avons lu dans son code et ce qui reste à vérifier.",
    ],
    [
      "Que payons-nous si la recherche n'aboutit pas ?",
      "Rien. L'honoraire, 20 % du salaire annuel, est facturé seulement à l'embauche. Il n'y a ni acompte pour démarrer, ni abonnement. Vous pouvez aussi continuer à chercher de votre côté pendant ce temps : nous ne demandons pas d'exclusivité.",
    ],
  ],
};

export default role;

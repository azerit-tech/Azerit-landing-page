import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-developpeur",
  title: "Cabinet de recrutement développeur à Paris · Azerit",
  desc: "Cabinet de recrutement de développeurs à Paris : backend, full-stack, lead dev. Nous lisons leur code avant de vous les présenter. Honoraires au succès.",
  h1: ["Cabinet de recrutement de ", "développeurs", " à Paris."],
  lede: "Backend, full-stack, lead dev : nous cherchons ceux qui ont déjà construit ce que vous recrutez, et nous lisons leur code avant de vous les présenter.",
  body: `
## Quel développeur vous faut-il ?

| Ce qui vous manque | Le profil | Ce qu'il doit avoir déjà fait |
|---|---|---|
| Des fonctionnalités complètes, livrées vite | [Full-stack](/cabinet-recrutement-developpeur-full-stack) | Porté une fonctionnalité de la base de données à l'écran |
| Un service qui tient la charge et ne perd rien | [Backend](/cabinet-recrutement-developpeur-backend) | Tenu un service et sa base de données en production |
| Quelqu'un qui tranche et qui relit les autres | Lead dev | Choisi une architecture et relu une équipe, sans arrêter d'écrire du code |
| Un premier ingénieur, quand rien n'existe | [Founding engineer](/cabinet-recrutement-founding-engineer) | Construit un produit presque seul |

Vous hésitez entre deux lignes ? Regardez ce qui bloque votre équipe ce trimestre. Si les idées attendent d'être développées, prenez un full-stack. Si le produit ralentit ou tombe, un backend. Si trois développeurs attendent chaque jour une décision, un lead dev.

Nous recrutons en CDI, chez vous, à Paris et en Île-de-France. Nous ne plaçons pas de consultants.

## Quel salaire pour un développeur à Paris ?

Voici ce que les employeurs affichent en Île-de-France, en fixe brut annuel, selon le niveau écrit dans le titre de l'offre :

| Profil | Niveau non précisé | Senior | Lead |
|---|---|---|---|
| Full-stack | 50 à 60 k€ | 60 à 75 k€ | 73 à 88 k€ |
| Backend | trop peu d'offres | 64 à 75 k€ | 70 à 93 k€ |
| Tous métiers tech | 50 à 60 k€ | 63 à 80 k€ | 70 à 88 k€ |

La techno joue aussi. Ici, tous niveaux confondus :

| Techno citée dans l'offre | Fourchette médiane |
|---|---|
| Rust | 70 à 95 k€ |
| TypeScript | 62 à 75 k€ |
| Python | 60 à 80 k€ |
| React | 60 à 80 k€ |
| C++ | 55 à 71 k€ |
| Java | 55 à 70 k€ |
| Angular | 55 à 65 k€ |

Ces fourchettes sont des médianes, tirées de notre relevé de fin 2026 : 449 offres de 225 employeurs. Rust paraît très haut en partie parce que plus de la moitié de ses offres visent un senior ou un lead.

Pour parler au candidat, traduisez en net : 60 k€ brut font environ 3 930 € par mois avant impôt, 70 k€ environ 4 600 €.

Un budget trop court pour un senior ne se rattrape pas en entretien. Mieux vaut viser dès le départ un développeur moins expérimenté, si ce qu'il a écrit est déjà solide.

## Ce que demandent les autres employeurs

| Dans les offres | Full-stack | Backend | Lead dev |
|---|---|---|---|
| Offres lues | 322 | 212 | 212 |
| Chiffrent l'expérience | 142 | 96 | 98 |
| Dont 5 ans et plus | 76 | 68 | 78 |
| Dont 2 ans ou moins | 18 | 6 | 3 |
| Rédigées en anglais | 28 % | 46 % | 17 % |

Quand l'offre donne un nombre de jours de télétravail, c'est le plus souvent deux par semaine. Cinq ans d'expérience et deux jours chez soi : si votre annonce s'arrête là, elle ressemble à toutes les autres. Ce qui la distingue, c'est le travail à faire, et la fourchette de salaire : quatre offres sur cinq ne la donnent pas.

## Ce que nous vérifions avant de vous présenter quelqu'un

Deux développeurs peuvent avoir le même CV et ne pas avoir fait le même travail. Quand leur code est public, nous regardons :

- **Qui l'a accepté.** Une pull request est une modification proposée à un projet. Quand elle est acceptée chez quelqu'un d'autre, celui qui veille sur ce projet l'a déjà relue.
- **Comment ce code est fait :** la structure, les tests, la gestion des erreurs.
- **Comment la personne discute.** Sa réponse à une critique annonce les relectures dans votre équipe.
- **À qui il est, et de quand il date.** Un exercice recopié ne compte pas.

Le détail, et ce qui ne nous impressionne pas : [comment nous lisons le code](/cabinet-recrutement-code-github).

Beaucoup de bons développeurs n'ont rien de public, et ce n'est pas un mauvais signe. Nous jugeons alors leur parcours : ce qu'ils ont construit, avec qui, et la part qui leur revient.

## Trois questions à poser en entretien

Elles servent même si vous ne codez pas. Écoutez si la réponse contient des faits.

- **« Quel est le dernier changement que vous avez mis en production ? »** Une bonne réponse part du problème, cite une solution écartée, et dit ce qui a été vérifié avant la mise en ligne.
- **« Quelle remarque d'un collègue vous a fait réécrire votre code ? »** Vous cherchez un cas précis, et un argument qu'il reconnaît. « Ça n'arrive jamais » est une mauvaise nouvelle.
- **« Qu'est-ce qu'un agent d'IA écrit à votre place, et que refusez-vous de lui laisser ? »** Une bonne réponse décrit un contrôle : des tests, une relecture, des sujets qu'il ne délègue pas.

## Ce que demande une recherche

Cet automne, nous avons mené six recherches d'ingénieurs expérimentés :

| Étape | Ingénieurs |
|---|---|
| Contactés, un par un | 1 141 |
| Ont répondu | 215 |
| Ont pris un appel avec nous | 53 |
| Présentés au client | 25 |

Il faut donc écrire à environ 46 personnes bien choisies pour en présenter une. C'est ce travail que vous nous confiez.

## Ce qui fait échouer une recherche

- **Deux postes dans une annonce.** « Développeur, DevOps et un peu de data » écarte ceux qui font très bien l'un des trois.
- **Un critère ajouté en route.** Les personnes déjà contactées ne conviennent plus, et le travail repart de zéro.
- **Dix jours de silence après un entretien.** La personne a un emploi, et sans doute d'autres discussions en cours.
- **Un décideur qui arrive à la fin.** Celui qui a le dernier mot doit rencontrer le premier candidat, pour corriger la recherche tant qu'il est temps.

## Comment ça se passe

1. **Le poste.** Un appel pour comprendre ce que la personne va construire, et retenir trois critères, ceux qui comptent vraiment.
2. **La liste.** Nous cherchons, surtout sur GitHub, ceux qui ont déjà fait ce travail. Nous lisons leur code, et nous écartons beaucoup.
3. **Les messages.** Chacun reçoit le sien, écrit à partir de ce qu'il a construit.
4. **La rencontre.** Nous parlons d'abord à la personne. Vous la voyez quand elle connaît le poste et qu'elle a envie d'en discuter.

Vous payez un honoraire quand vous embauchez, rien avant. C'est 20 % du salaire annuel : [nos honoraires](/pricing).

## Pour aller plus loin

- [Comment recruter un développeur](/blog/comment-recruter-un-developpeur), si vous voulez le faire vous-même.
- [Recruter un développeur senior](/blog/recruter-un-developpeur-senior) : où le trouver, comment le faire répondre.
- [Les salaires informatiques à Paris](/blog/salaire-informatique-paris), par métier, par niveau et par techno.
- [Le prix d'un cabinet de recrutement](/blog/prix-cabinet-recrutement-developpeur) : ce que facture le marché, et ce qui se négocie.
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Quand passer par un cabinet plutôt que recruter seul ?",
      "Recrutez seul si quelqu'un dans l'équipe sait lire du code et peut y passer plusieurs jours : trouver, lire, écrire, relancer. Passez par un cabinet quand ce temps manque, quand les candidatures reçues ne conviennent pas, ou quand personne chez vous ne peut juger le niveau technique.",
    ],
    [
      "Combien coûte un cabinet spécialisé en développeurs ?",
      "Sur le marché, c'est le plus souvent un pourcentage du brut annuel de la personne, dû à l'embauche. Chez nous, c'est 20 % du fixe, dont la moitié à la fin de la période d'essai, si la personne est encore là. Il n'y a ni acompte ni abonnement. Si vous n'embauchez personne, vous ne payez rien.",
    ],
    [
      "Combien de temps faut-il prévoir ?",
      "Près de six mois avant son premier jour chez vous. Un recrutement de cadre prend 12 semaines en moyenne, selon l'étude 2026 de l'Apec, et un cadre sous convention Syntec doit ensuite trois mois de préavis. Ce que vous pouvez raccourcir, c'est l'attente entre deux entretiens et le temps de décider.",
    ],
    [
      "Nous n'avons personne de technique. Est-ce un problème ?",
      "Non. Nous sommes ingénieurs : nous lisons le code et nous vous disons, avec des mots simples, ce qu'il montre et ce qu'il ne montre pas. Vous gardez ce que vous jugez mieux que nous : la clarté de la personne, son envie, et l'accord avec votre façon de travailler.",
    ],
    [
      "Combien de candidats allons-nous rencontrer ?",
      "Peu. Sur nos six recherches de l'automne, nous avons présenté 25 personnes, environ quatre par poste. Nous avons lu leur travail et nous leur avons parlé : vous ne triez pas une pile de CV. Si aucune ne convient, vous nous dites pourquoi, et la recherche continue avec cette information.",
    ],
    [
      "Quelle différence avec une ESN ?",
      "Une ESN vous envoie un de ses salariés, le temps d'une mission. Nous cherchons quelqu'un que vous embauchez en CDI, dans votre équipe. Ce qu'il apprend de votre produit reste donc chez vous, et c'est vous qui décidez de son travail.",
    ],
    [
      "Travaillez-vous en exclusivité ?",
      "Non. Vous pouvez chercher de votre côté, ou avec un autre cabinet, en même temps que nous. Veillez seulement à ce qu'un développeur ne reçoive pas deux messages pour le même poste : il y verrait un manque d'organisation, et répondrait moins volontiers.",
    ],
  ],
};

export default role;

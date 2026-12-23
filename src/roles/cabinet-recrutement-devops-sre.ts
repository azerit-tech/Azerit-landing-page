import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-devops-sre",
  title: "Cabinet de recrutement DevOps et SRE à Paris · Azerit",
  desc: "Cabinet de recrutement DevOps, SRE et platform engineers à Paris. Nous cherchons ceux qui ont tenu une production, astreinte comprise. Honoraires au succès.",
  h1: ["Cabinet de recrutement ", "DevOps et SRE", " à Paris."],
  lede: "Kubernetes est sur tous les CV. Nous cherchons ceux qui l'ont tenu en production, y compris la nuit où il est tombé.",
  body: `
## DevOps, SRE, platform engineer : les profils que nous cherchons

Les titres se mélangent dans les annonces. Le travail, lui, est différent.

| Profil | Ce qu'il prend en charge | Ce qu'il doit déjà savoir faire |
|---|---|---|
| Ingénieur DevOps | La livraison, du code du développeur jusqu'aux clients | Automatiser une mise en production, et l'annuler en quelques minutes |
| SRE | La fiabilité : objectifs de disponibilité, astreinte, incidents | Mener un dépannage, puis supprimer la cause |
| Platform engineer | Les outils des développeurs : environnements, déploiements | Construire un outil que d'autres équipes adoptent |
| Ingénieur infrastructure ou cloud | Le socle : migration, réseau, coûts, Terraform | Déplacer un service sans l'arrêter, faire baisser une facture |
| Ingénieur infrastructure IA | Les GPU, les processeurs qui font tourner les modèles : clusters, ordonnancement, performance | Partager les GPU entre équipes, repérer ceux qui ne servent à rien |

Dans une petite équipe, la même personne fait souvent les quatre premiers. Il faut alors choisir ce qu'elle doit déjà savoir faire en arrivant, et ce qu'elle apprendra chez vous. C'est le sujet de notre premier appel.

## Ce que demandent les employeurs

:: Part des offres DevOps et SRE qui citent chaque outil, en Île-de-France
:: Kubernetes | 58
:: Terraform | 50
:: Python | 44
:: AWS | 36
:: Ansible | 30
:: GCP | 26
:: Azure | 21
:: ArgoCD | 20

Ces chiffres portent sur 392 offres de 238 employeurs, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france). Les mêmes offres disent aussi comment on travaille :

| Sujet | Dans les offres | À décider avant de chercher |
|---|---|---|
| Expérience | 5 ans en médiane. 104 offres sur 160 demandent cinq ans ou plus, 14 acceptent deux ans ou moins | Un nombre d'années, ou une production déjà tenue ? |
| Télétravail | Deux jours par semaine dans 45 offres sur 69. Tout à distance dans 8 sur 147 | Le nombre de jours, et s'il se négocie |
| Astreinte | Citée dans 22 % des offres | Sa fréquence, sa prime, qui la partage |
| Anglais | 32 % des annonces sont rédigées en anglais | L'équipe travaille-t-elle vraiment en anglais ? |

L'astreinte est ce qui manque le plus souvent. Dites-la dès l'annonce. Sinon, le candidat la découvre en entretien.

## Combien gagne un DevOps à Paris ?

Quand un salaire est affiché, la fourchette médiane va de 64 à 76 k€ brut par an, tous niveaux confondus. Le niveau change tout :

| Niveau dans le titre | DevOps, SRE, cloud | Tous métiers tech |
|---|---|---|
| Sans niveau | 51 à 66 k€ | 50 à 60 k€ |
| Senior | 70 à 97 k€ | 63 à 80 k€ |
| Lead | 78 à 90 k€ | 70 à 88 k€ |

Un DevOps senior se voit donc proposer plus qu'un senior moyen de la tech. Ces montants viennent de 53 offres DevOps, dont 19 de senior et 10 de lead : prenez-les comme des repères. La méthode est dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

## Un métier qui laisse peu de traces publiques

L'infrastructure d'une entreprise ne se publie pas. Sur nos recherches de SRE en cours, un profil sur deux a un compte GitHub (121 sur 244). Une recherche qui ne regarde que le code en rate donc la moitié.

Nous cherchons des deux côtés : ceux qui publient, par leur code, et les autres, par les entreprises où ils ont travaillé.

## Ce que nous vérifions, et comment

- **En lisant ce qui est public.** Un module Terraform, un opérateur Kubernetes, un correctif dans un outil de supervision. Nous regardons quel problème il règle, et si d'autres que son auteur s'en servent.
- **En lisant le parcours.** La taille de ce qu'ils ont tenu, combien de temps, et avec qui. Avoir vu passer un cluster dans une équipe de quarante n'est pas l'avoir eu sur les bras.
- **En leur parlant du dernier incident sérieux.** Ce qui est tombé, qui a réparé, ce qui a changé ensuite.
- **En leur demandant ce qu'ils ont automatisé,** et ce qu'ils ont laissé à la main exprès. Savoir s'arrêter fait partie du métier.
- **En parlant d'astreinte.** Ce qu'ils ont connu, et ce qu'ils acceptent.

## Ce qui fait échouer une recherche de DevOps

- **Trois métiers dans une annonce.** Tenir la production, bâtir une plateforme et sécuriser les accès, le tout pour une personne. Ceux qui savent faire l'un des trois passent leur chemin.
- **L'outil exact, exigé.** Vous êtes sur GCP, et vous écartez quelqu'un qui a tenu cinq ans une production sur AWS. Les notions sont les mêmes, les noms changent.
- **La page blanche promise.** Le poste parle de tout construire, et il faut d'abord reprendre des années de scripts. Certains aiment cela : dites-le, ils viendront pour ça.
- **L'annonce seule.** Beaucoup de ceux que vous voulez ont un poste et ne la liront pas. Il faut aller les chercher, et ils sont peu à dire oui : environ 46 personnes contactées pour une présentée, sur nos six recherches d'ingénieurs expérimentés de l'automne 2026.

## Comment ça se passe

1. **Nous parlons de votre production.** Ce qui vous réveille la nuit, qui répond aujourd'hui, ce qui doit changer dans l'année.
2. **Nous cherchons** ceux qui ont tenu quelque chose de comparable, en taille et en contraintes.
3. **Nous leur écrivons un par un,** à partir de ce qu'ils ont fait.
4. **Vous rencontrez** quelqu'un qui sait déjà ce qui l'attend, les nuits comprises.

Le contrat est un CDI, dans votre équipe, à Paris et en Île-de-France. L'honoraire est dû à l'embauche, et sans embauche vous ne payez rien : [nos honoraires](/pricing).

## Pour aller plus loin

- [Recruter un DevOps soi-même](/blog/recruter-un-devops) : fiche de poste, questions d'entretien, règles de l'astreinte.
- [Demandez ce qui casse](/blog/ask-what-breaks), la question qui départage deux candidats.
- [Combien de temps pour recruter](/blog/delai-recrutement-developpeur) : les délais étape par étape.
- [Cabinet de recrutement backend](/cabinet-recrutement-developpeur-backend).
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Faut-il recruter d'abord un DevOps ou un SRE ?",
      "Regardez ce qui vous coûte le plus. Si sortir une nouvelle version est long et risqué, commencez par un DevOps. Si les versions sortent bien mais que le service tombe, commencez par un SRE. Dans une petite équipe, une seule personne fera les deux : choisissez-la sur ce qui vous manque le plus.",
    ],
    [
      "Quel budget prévoir pour un DevOps senior à Paris ?",
      "Entre 70 et 97 k€ brut par an : c'est la fourchette médiane affichée fin 2026 par les employeurs d'Île-de-France pour un DevOps ou un SRE senior. Ajoutez la compensation de l'astreinte, qui n'est pas toujours comprise. Si votre budget est nettement plus bas, visez plutôt quelqu'un de moins expérimenté.",
    ],
    [
      "Combien de temps prend le recrutement d'un DevOps ?",
      "Selon l'Apec, recruter un cadre prend 12 semaines en moyenne. Le préavis vient ensuite : trois mois quand un cadre relève de la convention Syntec. Si votre production repose sur une personne qui s'en va, n'attendez pas son départ pour lancer la recherche.",
    ],
    [
      "Comment jugez-vous un DevOps qui n'a rien sur GitHub ?",
      "Par son parcours et par ce qu'il raconte. Nous regardons la taille des systèmes qu'il a tenus et pendant combien de temps, puis nous lui demandons de raconter un incident du début à la fin. L'absence de code public n'est pas un défaut : celui des entreprises reste privé.",
    ],
    [
      "Un DevOps junior peut-il suffire ?",
      "Oui, si quelqu'un d'expérimenté relit ce qu'il change en production. Non, s'il est le premier et le seul : une erreur d'infrastructure peut arrêter tout le service, et personne ne serait là pour la voir venir. Dans les offres que nous avons lues, 14 sur 160 acceptent deux ans d'expérience ou moins.",
    ],
    [
      "Faut-il proposer du télétravail à un DevOps ?",
      "Deux jours par semaine, c'est ce que proposent la plupart des offres qui donnent un nombre : 45 sur 69. En dessous, vous partez avec un désavantage. Le poste entièrement à distance reste rare, 8 offres sur 147. Si vous l'acceptez, dites-le tôt : cela vous distingue.",
    ],
    [
      "Proposez-vous des DevOps en freelance ou en régie ?",
      "Non. Nous ne plaçons pas de consultants : la personne que nous vous présentons signe un CDI chez vous. Pour un chantier court, comme une migration, un freelance peut être le bon choix. Pour tenir une production et partager une astreinte, il vous faut quelqu'un qui reste.",
    ],
  ],
};

export default role;

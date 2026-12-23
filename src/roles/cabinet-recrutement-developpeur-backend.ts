import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-developpeur-backend",
  title: "Cabinet de recrutement développeur backend · Azerit",
  desc: "Cabinet de recrutement de développeurs backend à Paris et à distance. Nous cherchons ceux qui ont déjà tenu un système en production. Honoraires au succès.",
  h1: ["Cabinet de recrutement de ", "développeurs backend", "."],
  lede: "Un backend se juge le jour où la charge monte et où quelque chose casse. Nous cherchons ceux qui ont déjà vécu ce jour-là.",
  body: `
## Quel backend vous faut-il ?

- **Le backend produit :** des API (les points d'accès dont se servent vos écrans et vos partenaires), un modèle de données, des règles métier qui changent souvent. Son code doit rester facile à modifier.
- **Le backend à fort volume :** des files de messages, des événements par millions, des traitements qui ne doivent rien perdre. Il doit avoir déjà vu un système saturer.
- **La plateforme :** des services que d'autres développeurs, ou des agents d'IA, utilisent toute la journée. Il doit savoir documenter, et ne rien casser chez ceux qui en dépendent.

Un excellent profil pour le premier peut s'ennuyer dans le deuxième. Nous tranchons avec vous avant de chercher.

## Est-ce bien un backend qu'il vous faut ?

Partez du symptôme :

| Ce que vous constatez | Qui recruter |
|---|---|
| Chaque changement de règle en casse une autre | Un backend produit |
| Des données se perdent, ou arrivent en double | Un backend à fort volume |
| Les mises en ligne échouent, la facture cloud grimpe | Un DevOps |
| Les API sont prêtes, les écrans ne suivent pas | Un full-stack ou un front-end |

## Ce que demandent les employeurs

:: Part des offres backend qui citent chaque techno, en Île-de-France
:: PostgreSQL | 43
:: Python | 31
:: TypeScript | 29
:: AWS | 27
:: Kubernetes | 25
:: Kafka | 16
:: Java | 15

Aucun langage ne domine. La base de données, elle, revient presque une fois sur deux. Une offre sur quatre cite aussi Kubernetes, qui fait tourner les services sur un groupe de serveurs. Si quelqu'un chez vous s'en charge déjà, retirez-le de vos critères : vous garderez de bons candidats.

- **Peu d'offres s'ouvrent aux débutants.** 96 chiffrent l'expérience : 68 demandent cinq ans ou plus, 22 trois ou quatre ans, 6 seulement deux ans ou moins.
- **L'anglais est fréquent.** 46 % des annonces sont rédigées en anglais. Vous travaillez en français ? Écrivez-le : vous parlerez à ceux que les autres écartent.
- **Le télétravail complet reste rare.** 11 offres sur les 84 dont le rythme est lisible. Parmi les 37 qui donnent un nombre de jours, 27 en proposent deux par semaine.

## Quel salaire pour un développeur backend à Paris ?

| Niveau écrit dans le titre | Salaire affiché, brut par an |
|---|---|
| Aucun | trop peu d'offres |
| Senior | 64 à 75 k€ |
| Lead | 70 à 93 k€ |

Tous niveaux confondus, la fourchette médiane va de 62 à 75 k€ brut par an ([les autres métiers](/blog/salaire-informatique-paris)). Ces chiffres portent sur 212 offres de 141 employeurs, dont 35 offres avec salaire, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france). Avec 35 offres, retenez l'ordre de grandeur, pas le millier d'euros près.

## Ce que demande une recherche

Pour un poste backend très expérimenté, en télétravail complet, nous avons écrit à 372 ingénieurs. 87 ont répondu, refus compris : près d'un sur quatre.

En tout, 1 207 profils sont entrés dans nos trois recherches backend depuis octobre 2026. 910 avaient un compte GitHub. Les 297 autres, nous les jugeons sur leur parcours : la taille du système qu'ils ont tenu, pendant combien de temps, et ce dont ils répondaient quand il tombait.

## Ce que nous lisons dans leur code

- **Ce qui se passe quand ça échoue :** la reprise, le doublon, le message perdu, la base qui ne répond plus.
- **Les contributions acceptées ailleurs :** une base de données, une file de messages, un framework. Le responsable du projet les a relues.
- **Les changements de structure :** comment une table déjà pleine a été modifiée, et si un retour en arrière était prévu.
- **Les discussions :** comment la personne défend un choix, et comment elle change d'avis.

## Trois questions pour l'entretien

- **« Un paiement arrive deux fois. Que fait votre système ? »** Une bonne réponse prévoit le doublon : un identifiant unique, un deuxième envoi reconnu et ignoré. « Ça ne peut pas arriver » est la mauvaise réponse.
- **« Une page est devenue lente du jour au lendemain. Par où commencez-vous ? »** Par une mesure, pas par une hypothèse. Puis ce qui a changé, la requête en cause, un index manquant (le sommaire qui évite à la base de tout relire).
- **« Comment modifiez-vous une table que tout le monde utilise ? »** En plusieurs étapes, pour que l'ancien code et le nouveau marchent en même temps, avec un moyen de revenir en arrière.

Si vous ne codez pas, notez une chose : la personne raconte-t-elle un cas vécu, ou un principe ?

## Les erreurs qui coûtent cher

- **Recruter pour un trafic que vous n'avez pas.** Un spécialiste des très gros volumes risque de compliquer un produit qui a cent clients.
- **Éliminer sur le langage.** Il s'apprend plus vite que la gestion d'une panne.
- **Taire l'astreinte.** 2 % seulement des offres backend en parlent. S'il faut répondre la nuit, dites-le dans l'annonce, avec la fréquence et la compensation.

## Comment ça se passe

1. **Votre système.** Ce qui casse aujourd'hui, ce qui grandit, et ce qui devra tenir dans un an.
2. **Ceux qui en ont tenu un pareil.** Nous cherchons la même taille et les mêmes contraintes, avant le même langage.
3. **La prise de contact.** Nous leur écrivons un par un, à propos d'un travail précis.
4. **L'entretien chez vous.** La personne connaît déjà vos problèmes, et c'est ce qui l'attire.

En CDI, chez vous, à Paris ou à distance. Nous sommes payés quand vous embauchez, et seulement là : [nos honoraires](/pricing).

## Pour aller plus loin

- [Demandez ce qui casse](/blog/ask-what-breaks) : la question que nous posons toujours, la dernière panne.
- [Recruter un développeur senior](/blog/recruter-un-developpeur-senior) : délais, réponses, erreurs.
- [Cabinet de recrutement DevOps et SRE](/cabinet-recrutement-devops-sre), si le sujet est l'infrastructure.
- [Cabinet de recrutement full-stack](/cabinet-recrutement-developpeur-full-stack), s'il faut aussi l'écran.
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Faut-il exiger le langage que nous utilisons ?",
      "Le plus souvent, non. Python apparaît dans 31 % des offres backend, TypeScript dans 29 %, Java dans 15 % : aucun ne s'impose, et un bon profil en change sans drame. Exigez plutôt ce qu'il doit avoir tenu, par exemple une base de données très sollicitée ou des paiements.",
    ],
    [
      "Quelle différence entre un backend et un DevOps ?",
      "Le backend écrit le logiciel qui tourne sur le serveur : règles, données, échanges. Le DevOps s'occupe de l'endroit où il tourne : déploiement, réseau, surveillance, coûts. Dans une petite équipe, le premier fait souvent un peu du second. Deux métiers à plein temps, en revanche, demandent deux personnes.",
    ],
    [
      "Comment juger un backend qui n'a rien de public ?",
      "Par ce qu'il a tenu. Demandez-lui de dessiner son dernier système, puis pointez une flèche : et si ce lien coupe ? Quelqu'un qui l'a exploité répond tout de suite, avec un souvenir. Ne pas avoir de code public n'est pas un défaut.",
    ],
    [
      "Peut-on recruter un backend débutant ?",
      "Oui, si un collègue expérimenté relit son travail tous les jours. Peu d'employeurs s'y risquent : 6 offres sur 96 demandent deux ans ou moins. Vous aurez donc sans doute moins de concurrence. S'il doit tenir seul la production, prenez quelqu'un qui l'a déjà fait.",
    ],
    [
      "Le télétravail complet aide-t-il à recruter un backend ?",
      "Il élargit la recherche au-delà de l'Île-de-France, et peu d'employeurs le proposent. Il demande en retour des décisions écrites et des accès bien réglés. Si vous hésitez, donnez au moins un nombre de jours précis : une offre tech sur deux ne dit rien du télétravail.",
    ],
    [
      "Combien d'années d'expérience faut-il demander ?",
      "Les offres demandent cinq ans en médiane. Le chiffre compte moins que ce qu'il recouvre : cinq ans sur un service peu utilisé n'apprennent pas ce qu'enseigne une seule année de vraie charge. Demandez une situation vécue, et gardez les années comme simple repère.",
    ],
  ],
};

export default role;

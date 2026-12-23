import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-cybersecurite",
  title: "Cabinet de recrutement cybersécurité · Azerit",
  desc: "Cabinet de recrutement en cybersécurité : analystes et ingénieurs sécurité, en CDI, à Paris et en région. Nous vérifions les incidents qu'ils ont gérés.",
  h1: ["Cabinet de recrutement en ", "cybersécurité", "."],
  lede: "Un bon analyste sait dire quelle alerte compte, et pourquoi. Nous cherchons ceux qui ont déjà géré de vrais incidents.",
  body: `
## Quel profil vous faut-il ?

| Profil | Sa semaine | À recruter si |
|---|---|---|
| **Analyste SOC** (le SOC surveille les alertes) | Qualifie les alertes, suit les incidents jusqu'à leur clôture, fait corriger les vulnérabilités | Vous avez des outils de détection, ou un SOC externe à qui répondre |
| **Ingénieur sécurité** | Construit les protections : réseau, identités, cloud, serveurs réglés au plus strict | Vos systèmes grandissent plus vite que leurs protections |
| **Conformité** (GRC dans les annonces) | Tient la politique de sécurité, les audits et les preuves : ISO 27001 (une norme), NIS2 (la loi) | Un client, un assureur ou la loi vous demande des preuves |
| **RSSI** (responsable de la sécurité) | Fixe les priorités et le budget, répond devant la direction | Il y a déjà une équipe ou des prestataires à diriger |
| **Testeur d'intrusion** | Attaque vos systèmes avec votre accord, puis écrit le rapport | Vous avez de quoi l'occuper toute l'année |

Le premier poste sécurité d'une entreprise demande souvent les trois premiers. Dites lequel occupera la plus grande partie de la semaine : c'est lui qu'il faut recruter.

Pour le dernier, une PME a plutôt intérêt à acheter la mission quand elle en a besoin. L'ANSSI, l'agence publique de cybersécurité, qualifie des prestataires pour cela, sous le nom de PASSI.

## Ce que demandent les employeurs

:: Part des offres de cybersécurité qui citent chaque sujet, en Île-de-France
:: Cloud | 52
:: Vulnérabilités | 50
:: Gestion d'incidents | 48
:: Python | 33
:: SOC | 26
:: ISO 27001 | 23
:: SIEM | 23
:: Tests d'intrusion | 20

Un SIEM est l'outil qui rassemble les journaux (l'historique de ce qui se passe sur vos machines) et déclenche les alertes. Ces parts viennent de 133 offres de 99 employeurs, dans [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

- **L'expérience.** 56 offres la chiffrent, avec une médiane de 5 ans. 33 demandent cinq ans ou plus, 8 seulement deux ans ou moins.
- **L'anglais.** 43 % des annonces sont rédigées en anglais.
- **Le télétravail.** Sur les 14 offres qui donnent un nombre de jours, 10 en donnent deux par semaine.
- **L'astreinte.** 5 % des offres en parlent. Si votre poste en a une, dites sa fréquence dès l'annonce.

## Quel salaire en cybersécurité ?

Trop peu d'offres en affichent un pour que nous donnions nos chiffres. Voici ceux des [grilles 2027 de Michael Page](https://www.michaelpage.fr/grilles-de-salaires/technology), en k€ brut par an, fixe, en région parisienne :

| Métier | Bas | Moyen | Haut |
|---|---|---|---|
| Ingénieur cybersécurité, GRC | 45 | 59 | 75 |
| Analyste sécurité, SOC | 45 | 71 | 110 |
| Auditeur sécurité | 45 | 59 | 80 |
| RSSI | 70 | 86,5 | 110 |

La fourchette de l'analyste fait plus que doubler entre le bas et le haut. Décidez du niveau avant d'annoncer un montant.

## NIS2 : êtes-vous concerné ?

Le Parlement a adopté le 15 décembre 2026 la loi qui applique la directive NIS2 en France. Ses décrets d'application restent à publier.

L'ANSSI annonce 18 secteurs, dont l'industrie manufacturière, l'alimentaire, la santé, les transports et les services informatiques aux entreprises. Le seuil courant est de 50 salariés, ou de plus de 10 millions d'euros de chiffre d'affaires et de bilan. Le texte voté impose de signaler un incident important sous 24 heures, et demande à la direction d'approuver et de superviser les mesures de sécurité.

Pour votre recrutement, cela change deux choses. Il vous faut quelqu'un qui écrit et relance, pas seulement qui configure. Et cette personne doit parler à votre direction, qui reste responsable.

La directive n'apparaît pourtant que dans 5 % des offres. Si elle fait partie du poste, écrivez-le : les candidats qui la connaissent vous repéreront.

## Juger un métier dont on ne parle pas en public

Personne ne publie les incidents de son employeur. Sur notre recherche d'analyste en cours, 2 profils sur 22 ont un compte GitHub. Nous partons donc du parcours, puis nous posons les questions auxquelles on ne répond pas sans l'avoir vécu. Vous pouvez les reposer :

| La question | Ce que contient une bonne réponse |
|---|---|
| **Votre dernière alerte sérieuse :** comment avez-vous su que c'en était une ? | L'indice de départ, ce qui a été vérifié d'abord, qui a été prévenu et quand |
| **Une fausse alerte :** qu'avez-vous changé ensuite ? | Le temps perdu, puis la règle de détection corrigée |
| **Une vulnérabilité que personne ne voulait corriger :** comment avez-vous convaincu l'équipe ? | Le risque dit avec les mots de l'équipe, une date, une protection en attendant |

Un candidat qui refuse de nommer l'entreprise touchée vous donne un bon signe. Celui qui raconte tout fera pareil avec vous.

## Ce qui fait échouer la recherche

- **Tout mettre dans un poste.** Surveiller, bâtir et rédiger la politique de sécurité, c'est trois semaines de travail en une.
- **Recruter un analyste sans journaux à lire.** Sans outil de détection, commencez par un ingénieur.
- **Trier sur les certifications.** Elles montrent ce qu'une personne a étudié, pas ce qu'elle a fait le soir d'un incident.
- **Donner la responsabilité sans le pouvoir.** Qui peut faire arrêter un serveur ? Le candidat posera la question.

## Comment ça se passe

1. **Vous décrivez ce qui vous inquiète.** Un audit, un incident récent, un client exigeant, et ce que fait déjà votre prestataire.
2. **Nous cherchons le parcours.** Des gens qui ont tenu ce poste dans une entreprise de votre taille, près de chez vous.
3. **Nous les contactons un par un.** Le message parle de leur parcours et du poste, pas d'un « environnement stimulant ».
4. **Vous en parlez ensemble.** La personne connaît déjà vos outils, vos contraintes et l'astreinte.

L'embauche se fait en CDI, à Paris comme en région. Rien à payer avant l'embauche : [notre façon de facturer](/pricing).

## Pour aller plus loin

- [Demandez ce qui casse](/blog/ask-what-breaks) : pourquoi les questions de procédure ne testent plus rien.
- [Les salaires informatiques à Paris](/blog/salaire-informatique-paris), métier par métier.
- [Recruter un DevOps ou un SRE](/cabinet-recrutement-devops-sre), si le besoin est d'abord l'infrastructure.
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Faut-il recruter un RSSI ou un ingénieur sécurité en premier ?",
      "Un ingénieur, tant qu'il y a surtout des protections à mettre en place. Un RSSI décide, arbitre et rend compte : il lui faut une équipe, des prestataires ou un budget à diriger. Seul et sans moyens, il écrira des documents que personne n'applique.",
    ],
    [
      "Un SOC externe suffit-il pour une PME ?",
      "Il surveille et il prévient. Il ne connaît pas votre activité et ne corrige pas tout à votre place. Il faut chez vous quelqu'un qui comprend l'alerte, décide et fait réparer. Ce peut être une partie du poste d'un administrateur, si le volume reste faible.",
    ],
    [
      "NIS2 m'oblige-t-elle à recruter ?",
      "Non. Le texte voté en décembre 2026 demande des mesures, pas une embauche, et des prestataires peuvent en réaliser une partie. Le référentiel provisoire de l'ANSSI demande toutefois aux plus grandes entités de désigner une personne qui conseille le dirigeant sur la sécurité.",
    ],
    [
      "Peut-on confier la sécurité à un profil junior ?",
      "Oui, à côté de quelqu'un d'expérimenté ou d'un bon prestataire. Seul, non : personne ne lui dira quelle alerte peut attendre. Dans notre relevé, 8 offres sur les 56 qui chiffrent l'expérience demandent deux ans ou moins.",
    ],
    [
      "Quelles certifications demander à un candidat ?",
      "Le moins possible. Une certification rassure un client ou un auditeur, et c'est une bonne raison d'en citer une. Pour juger la personne, un incident raconté en détail en dit plus. Mettez-la en atout, sauf si un contrat l'exige.",
    ],
    [
      "Faut-il parler d'un incident passé aux candidats ?",
      "Oui, avant la signature, sans donner les détails techniques. Dites ce qui s'est passé, ce qui a été fait et ce qui reste à faire. Un bon profil préfère un problème reconnu à une façade parfaite. S'il l'apprend après son arrivée, il doutera de tout le reste.",
    ],
    [
      "Combien de temps prévoir pour ce recrutement ?",
      "Environ trois mois pour trouver et signer : la moyenne de l'Apec est de 12 semaines pour un cadre en 2026. Ajoutez le préavis, jusqu'à trois mois sous convention Syntec. Si un audit approche, un prestataire peut tenir jusqu'à l'arrivée.",
    ],
  ],
};

export default role;

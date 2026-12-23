import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-cybersecurite",
  title: "Cabinet de recrutement cybersécurité · Azerit",
  desc: "Cabinet de recrutement en cybersécurité : analystes et ingénieurs sécurité, en CDI, à Paris et en région. Nous vérifions les incidents qu'ils ont gérés.",
  h1: ["Cabinet de recrutement en ", "cybersécurité", "."],
  lede: "Un bon analyste sait dire quelle alerte compte, et pourquoi. Nous cherchons ceux qui ont déjà géré de vrais incidents.",
  body: `
## Quel profil vous faut-il ?

- **L'analyste** qualifie les alertes, suit les incidents jusqu'à leur clôture et fait corriger les vulnérabilités. Il travaille souvent avec un SOC externe.
- **L'ingénieur sécurité** construit les protections : réseau, identités, cloud, durcissement des serveurs.
- **Le profil conformité** tient la politique de sécurité, les audits et les preuves : ISO 27001, NIS2.

Le premier poste sécurité d'une entreprise demande souvent les trois. Dites lequel occupera la plus grande partie de la semaine : c'est lui qu'il faut recruter.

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

La directive NIS2, elle, n'apparaît que dans 5 % des offres. Si elle fait partie du poste, écrivez-le : les candidats qui la connaissent vous repéreront. Ces chiffres portent sur 133 offres de 99 employeurs, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

## Un travail dont on ne parle pas en public

Personne ne publie les incidents de son employeur. Sur notre recherche d'analyste en cours, 2 profils sur 22 ont un compte GitHub. Nous partons donc du parcours, puis nous posons les questions auxquelles on ne répond pas sans l'avoir vécu :

- **Votre dernière alerte sérieuse.** Comment avez-vous su que c'en était une ?
- **Une fausse alerte.** Combien de temps vous a-t-elle pris, et qu'avez-vous changé ensuite ?
- **Une vulnérabilité que personne ne voulait corriger.** Comment avez-vous convaincu l'équipe ?

## Comment ça se passe

1. **Un premier appel.** Vos outils, votre SOC s'il y en a un, et ce que la personne portera seule.
2. **La recherche.** Ceux qui ont tenu ce poste dans une entreprise comparable, près de chez vous.
3. **Le contact.** Un message personnel à chacun, au sujet de son parcours.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste et ses contraintes, astreinte comprise.

En CDI, chez vous, à Paris comme en région. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Demandez ce qui casse](/blog/ask-what-breaks), la question d'entretien à poser.
- [Les salaires informatiques à Paris](/blog/salaire-informatique-paris), cybersécurité comprise.
- [Cabinet de recrutement DevOps et SRE](/cabinet-recrutement-devops-sre), pour l'infrastructure.
`,
  faq: [],
};

export default role;

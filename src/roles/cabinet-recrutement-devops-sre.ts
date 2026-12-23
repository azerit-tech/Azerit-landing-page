import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-devops-sre",
  title: "Cabinet de recrutement DevOps et SRE à Paris · Azerit",
  desc: "Cabinet de recrutement DevOps, SRE et platform engineers à Paris. Nous cherchons ceux qui ont tenu une production, astreinte comprise. Honoraires au succès.",
  h1: ["Cabinet de recrutement ", "DevOps et SRE", " à Paris."],
  lede: "Kubernetes est sur tous les CV. Nous cherchons ceux qui l'ont tenu en production, y compris la nuit où il est tombé.",
  body: `
## DevOps, SRE, platform engineer : lequel ?

Les trois titres se mélangent dans les annonces. Le travail, lui, est différent.

- **Le SRE** tient la fiabilité : objectifs de disponibilité, astreinte, incidents, et ce qu'on change après.
- **Le platform engineer** outille les développeurs : déploiements, environnements, chaîne de livraison.
- **L'ingénieur infrastructure ou cloud** construit le socle : migration, réseau, coûts, Terraform.
- **L'ingénieur infrastructure IA** fait tourner des GPU : clusters, ordonnancement, performance.

Dans une petite équipe, une seule personne fait souvent les trois premiers. Il faut alors choisir ce qu'elle doit déjà savoir faire en arrivant.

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

Quand un salaire est affiché, la fourchette médiane va de 65 à 76 k€ brut par an ([le détail par niveau](/blog/salaire-informatique-paris)). Ces chiffres portent sur 392 offres de 238 employeurs, dont 56 offres avec salaire, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

Une chose manque souvent : l'astreinte. 22 % seulement des offres en parlent. Dites-la dès l'annonce, avec sa fréquence et sa prime. Sinon, le candidat la découvre en entretien.

## Un métier qui laisse peu de traces publiques

L'infrastructure d'une entreprise ne se publie pas. Sur nos recherches de SRE en cours, un profil sur deux a un compte GitHub (121 sur 244). Une recherche qui ne regarde que le code en rate donc la moitié.

Nous lisons ce qui existe : un module Terraform, un opérateur Kubernetes, un correctif dans un outil de supervision. Et pour les autres, le parcours : la taille de ce qu'ils ont tenu, combien de temps, et avec qui.

## Ce que nous demandons avant de vous les présenter

- **Le dernier incident sérieux.** Ce qui est tombé, qui a réparé, ce qui a changé ensuite.
- **Ce qu'ils ont automatisé**, et ce qu'ils ont laissé à la main exprès.
- **L'astreinte.** Ce qu'ils ont connu, et ce qu'ils acceptent.

## Comment ça se passe

1. **Un premier appel.** Votre infrastructure, ce qui vous réveille la nuit, ce qui doit changer dans l'année.
2. **La recherche.** Ceux qui ont tenu une production comparable.
3. **Le contact.** Un message personnel à chacun, au sujet de son travail.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste, astreinte comprise.

En CDI, chez vous, à Paris et en Île-de-France. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Demandez ce qui casse](/blog/ask-what-breaks), la question d'entretien à poser.
- [Combien de temps pour recruter](/blog/delai-recrutement-developpeur) : les délais étape par étape.
- [Cabinet de recrutement backend](/cabinet-recrutement-developpeur-backend).
`,
  faq: [],
};

export default role;

import type { Role } from "../roles";

// The way in to all the role pages, for "cabinet de recrutement informatique
// à Paris" and "IT" (the French home keeps "tech", src/meta.ts). Postings by
// job: direct employers in Île-de-France whose text we have, Oct 4 to Dec 22,
// 2026 (the offers study); salaries: the salary page's.
const role: Role = {
  slug: "cabinet-recrutement-informatique-paris",
  title: "Cabinet de recrutement informatique et IT à Paris · Azerit",
  desc: "Cabinet de recrutement informatique et IT à Paris et en Île-de-France : développeurs, DevOps, data, IA, cybersécurité, ERP. Salaires, marché et méthode.",
  h1: ["Cabinet de recrutement ", "informatique", " à Paris."],
  lede: "Développeurs, data, DevOps, cybersécurité, ERP : nous recrutons en CDI les métiers de l'informatique, et rien d'autre. Dites-nous ce qui bloque, nous cherchons quelqu'un qui l'a déjà réglé ailleurs.",
  body: `
## Quel métier vous faut-il ?

Partez de ce qui se passe chez vous, pas de l'intitulé.

| Chez vous, en ce moment | Le métier |
|---|---|
| Les idées s'empilent, le produit avance lentement | [Développeur ou lead dev](/cabinet-recrutement-developpeur) |
| L'écran attend l'API, et l'API attend l'écran | [Développeur full-stack](/cabinet-recrutement-developpeur-full-stack) |
| Tout ralentit dès que les clients arrivent | [Développeur backend](/cabinet-recrutement-developpeur-backend) |
| Chaque mise en production fait peur | [DevOps ou SRE](/cabinet-recrutement-devops-sre) |
| Deux rapports donnent deux chiffres différents | [Data engineer](/cabinet-recrutement-data-engineer) |
| La démo d'IA plaît, mais aucun client ne s'en sert | [Ingénieur IA](/cabinet-recrutement-ingenieur-ia) |
| Votre logiciel doit tourner dans un appareil | [Ingénieur embarqué](/cabinet-recrutement-ingenieur-embarque) |
| Un client exige des preuves de votre sécurité | [Cybersécurité](/cabinet-recrutement-cybersecurite) |
| Personne ne sait qui a accès à quoi | [Administrateur Microsoft 365](/cabinet-recrutement-administrateur-microsoft-365) |
| L'ERP change, et l'activité ne peut pas s'arrêter | [Chef de projet ERP](/cabinet-recrutement-chef-de-projet-erp) |
| Il n'y a pas encore d'équipe technique | [Founding engineer](/cabinet-recrutement-founding-engineer) |
| L'équipe grandit, et personne ne tranche | [CTO](/cabinet-recrutement-cto) |

Vous hésitez entre deux lignes ? Racontez-nous le problème. Le métier se choisit au premier appel.

## Les salaires à Paris et en Île-de-France

| Métier | Niveau non précisé | Senior |
|---|---|---|
| Full-stack | 50 à 60 k€ | 60 à 75 k€ |
| Backend | trop peu d'offres | 64 à 75 k€ |
| DevOps, SRE, cloud | 51 à 66 k€ | 70 à 97 k€ |
| Ingénieur IA | 50 à 73 k€ | 70 à 83 k€ |
| Data engineer | 50 à 60 k€ | 63 à 83 k€ |

C'est le fixe brut annuel que les employeurs affichent : des fourchettes médianes, tirées de 449 offres lues fin 2026. Les leads, les technos et le net par mois sont dans [les salaires informatiques à Paris](/blog/salaire-informatique-paris).

Pour la sécurité et les systèmes, trop peu d'offres montrent un montant. Michael Page donne, en région parisienne, 45 à 75 k€ pour un ingénieur cybersécurité et 36 à 55 k€ pour un administrateur systèmes et réseaux.

## Face à qui vous recrutez

| Métier | Offres d'employeurs lues en Île-de-France |
|---|---|
| Ingénieur IA | 596 |
| DevOps, SRE, cloud | 392 |
| Full-stack | 322 |
| Backend | 212 |
| Data engineer | 208 |
| Cybersécurité | 133 |
| Systèmes et réseaux | 73 |
| Embarqué | 68 |

C'était entre octobre et décembre 2026, et une offre peut compter dans deux métiers. S'y ajoutent celles des ESN et des cabinets, qui publient plus de la moitié des postes de [notre relevé](/blog/offres-emploi-tech-ile-de-france).

La moitié de ces annonces sont encore en ligne au bout de 57 jours. Les personnes que vous voudriez ont déjà un emploi : elles ne lisent pas les annonces, il faut aller leur parler.

## Cabinet, ESN ou recrutement direct ?

| Solution | Ce que vous obtenez | Quand la choisir |
|---|---|---|
| Cabinet spécialisé | Un salarié, chez vous | Le poste est durable, et difficile à juger |
| Cabinet généraliste | Un salarié, dans tous les métiers | Vous recrutez surtout hors de l'informatique |
| ESN | Le salarié d'une autre entreprise, en mission | Le besoin est court ou très urgent |
| Recrutement direct | Un salarié, sans honoraires | Quelqu'un chez vous sait juger, et a du temps |

Nous sommes sur la première ligne, et nous n'y sommes pas seuls : [treize cabinets comparés](/blog/cabinets-recrutement-tech-paris), avec leurs prix et leurs garanties.

## Comment nous cherchons

1. **Le problème.** Un appel, sans fiche de poste s'il le faut. Nous en sortons avec trois critères et une fourchette de salaire.
2. **La recherche.** Nous partons de ceux qui ont déjà fait ce travail. Pour un développeur, [nous lisons son code](/cabinet-recrutement-code-github). Pour un métier sans code public, nous jugeons les projets menés.
3. **L'approche.** Un message écrit pour chaque personne, puis un appel.
4. **La présentation.** Peu de monde : environ quatre personnes par poste sur nos six recherches de l'automne.

## Ce que nous ne faisons pas

- **Les missions et le freelance.** Nous recrutons des salariés, en CDI.
- **Les postes hors de l'informatique.** Vente, marketing, finance : d'autres le font mieux.
- **Le volume.** Pour quinze embauches en trois mois, prenez un recruteur à demeure.
`,
  faq: [
    [
      "Que fait un cabinet de recrutement informatique ?",
      "Il cherche pour vous des personnes qui ne répondent pas aux annonces, vérifie leur niveau et leur envie, puis vous présente les quelques-unes qui conviennent. Vous les recevez, vous choisissez, et vous signez le contrat de travail. La personne devient votre salariée, pas celle du cabinet.",
    ],
    [
      "Cabinet ou agence de recrutement informatique : quelle différence ?",
      "Le plus souvent, aucune : les deux mots désignent le même métier. « Agence » fait parfois penser à l'intérim, où la personne reste salariée de l'agence pendant sa mission. Nous n'en faisons pas : vous embauchez la personne en CDI, chez vous.",
    ],
    [
      "Cabinet de recrutement IT ou informatique : c'est la même chose ?",
      "Oui. « IT » est le mot anglais, « informatique » le mot français, et les deux couvrent les mêmes métiers : développement, données, infrastructure, sécurité, logiciels de gestion. « Tech » se dit plutôt dans les startups, pour les équipes qui construisent un logiciel. Nous recrutons les deux : l'équipe qui construit le logiciel, et celle qui fait tourner l'informatique de l'entreprise.",
    ],
    [
      "Combien coûte un cabinet de recrutement informatique à Paris ?",
      "Le plus souvent, entre 20 et 25 % du salaire brut annuel de la personne recrutée. Certains cabinets affichent un montant fixe. Chez nous, c'est 20 % du fixe : la moitié à l'arrivée de la personne, l'autre à la fin de sa période d'essai si elle est encore là.",
    ],
    [
      "Combien de temps prend un recrutement en informatique ?",
      "Comptez douze semaines en moyenne pour un cadre, d'après l'étude 2026 de l'Apec, puis le préavis : souvent trois mois. Pour gagner du temps, réservez les créneaux d'entretien avant de lancer la recherche, et décidez à l'avance qui a le dernier mot.",
    ],
    [
      "Recrutez-vous seulement à Paris ?",
      "Nous recrutons dans toute l'Île-de-France, et en région pour certains postes. Dites-nous dès le départ combien de jours se passent sur place, et où. Une annonce sur deux ne dit rien du télétravail : la vôtre se remarquera.",
    ],
    [
      "Nous sommes une PME sans service informatique. Pouvez-vous nous aider ?",
      "Oui. Un premier administrateur Microsoft 365 ou un chef de projet ERP arrive souvent dans une entreprise où personne ne parle son langage. Nous vous aidons à décrire le travail avec vos mots, et nous jugeons pour vous la partie technique.",
    ],
    [
      "Faut-il un cabinet spécialisé ou généraliste ?",
      "Demandez-leur ce qui distingue deux candidats au même CV. Si la réponse parle de technique, vous avez trouvé un spécialiste. Un généraliste reste un bon choix quand l'informatique n'est qu'une petite partie de vos embauches.",
    ],
  ],
};

export default role;

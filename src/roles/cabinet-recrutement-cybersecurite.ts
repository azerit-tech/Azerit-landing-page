import type { Role, RoleText } from "../roles";

const fr: RoleText = {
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

const en: RoleText = {
  title: "Cybersecurity Recruitment Agency in France · Azerit",
  desc: "Cybersecurity recruitment agency in France: security analysts and engineers on permanent contracts, in Paris and beyond. We check the incidents they handled.",
  h1: ["", "Cybersecurity", " recruitment agency."],
  lede: "A good analyst can tell you which alert matters, and why. We look for those who have already handled real incidents.",
  body: `
## Which role do you need?

| Role | Their week | Hire if |
|---|---|---|
| **SOC analyst** (the SOC watches the alerts) | Assesses alerts, follows incidents until they are closed, gets vulnerabilities fixed | You have detection tools, or an external SOC that needs someone to answer it |
| **Security engineer** | Builds the protections: network, identities, cloud, servers set as strictly as possible | Your systems are growing faster than their protections |
| **Compliance** (GRC in postings) | Looks after the security policy, the audits and the evidence: ISO 27001 (a standard), NIS2 (the law) | A customer, an insurer or the law asks you for proof |
| **CISO** (head of security) | Sets the priorities and the budget, answers to management | There is already a team or service providers to manage |
| **Penetration tester** | Attacks your systems with your consent, then writes the report | You have enough to keep them busy all year |

A company's first security job often calls for the first three. Say which one will take up most of the week: that is the one to hire.

For the last one, an SME is usually better off buying the assignment when it needs one. ANSSI, the French cybersecurity agency, qualifies service providers for this, under the name PASSI.

## What employers ask for

:: Share of cybersecurity postings that mention each topic, in the Paris region
:: Cloud | 52
:: Vulnerabilities | 50
:: Incident management | 48
:: Python | 33
:: SOC | 26
:: ISO 27001 | 23
:: SIEM | 23
:: Penetration testing | 20

A SIEM is the tool that gathers the logs (the history of what happens on your machines) and raises the alerts. These shares come from 133 postings by 99 employers, in [our survey of late 2026](/blog/offres-emploi-tech-ile-de-france).

- **Experience.** 56 postings put a number on it, with a median of 5 years. 33 ask for five years or more, only 8 for two years or less.
- **English.** 43% of the postings are written in English.
- **Remote work.** Of the 14 postings that give a number of days, 10 give two per week.
- **On-call duty.** 5% of the postings mention it. If your role includes it, say how often in the posting itself.

## What are the salaries in cybersecurity?

Too few postings show one for us to give figures of our own. Here are those of the [Michael Page 2027 salary grids](https://www.michaelpage.fr/grilles-de-salaires/technology), in gross annual fixed pay, for the Paris region:

| Role | Low | Middle | High |
|---|---|---|---|
| Cybersecurity engineer, GRC | €45k | €59k | €75k |
| Security analyst, SOC | €45k | €71k | €110k |
| Security auditor | €45k | €59k | €80k |
| CISO | €70k | €86.5k | €110k |

The analyst's range more than doubles from low to high. Decide on the level before you announce an amount.

## NIS2: does it apply to you?

On 15 December 2026, the French Parliament passed the law that applies the NIS2 directive in France. Its implementing decrees are still to be published.

ANSSI lists 18 sectors, including manufacturing, food, healthcare, transport and IT services to businesses. The usual threshold is 50 employees, or more than €10 million in turnover and in balance sheet total. The law as passed requires a significant incident to be reported within 24 hours, and asks management to approve and oversee the security measures.

For your hire, this changes two things. You need someone who writes and follows up, not only someone who configures. And that person has to talk to your management, which remains responsible.

Yet the directive appears in only 5% of the postings. If it is part of the job, write it down: the candidates who know it will spot you.

## Judging a job nobody talks about in public

Nobody publishes their employer's incidents. In our current search for an analyst, 2 candidates out of 22 have a GitHub account. So we start from their career, then we ask the questions nobody can answer without having lived through it. You can ask them again:

| The question | What a good answer contains |
|---|---|
| **Your last serious alert:** how did you know it was one? | The first clue, what was checked first, who was told and when |
| **A false alarm:** what did you change afterwards? | The time lost, then the detection rule corrected |
| **A vulnerability nobody wanted to fix:** how did you convince the team? | The risk put in the team's own words, a date, a protection in the meantime |

A candidate who refuses to name the company affected is giving you a good sign. One who tells you everything will do the same with you.

## What makes the search fail

- **Putting everything into one job.** Monitoring, building and writing the security policy is three weeks of work in one.
- **Hiring an analyst with no logs to read.** Without a detection tool, start with an engineer.
- **Sorting by certifications.** They show what a person has studied, not what they did on the evening of an incident.
- **Giving the responsibility without the power.** Who can have a server shut down? The candidate will ask.

## How it works

1. **You describe what worries you.** An audit, a recent incident, a demanding customer, and what your service provider already does.
2. **We look for the right career.** People who have held this job in a company of your size, near you.
3. **We contact them one by one.** The message is about their career and the job, not about a "stimulating environment".
4. **You talk it over together.** The person already knows your tools, your constraints and the on-call duty.

The hire is made on a permanent contract (CDI, in France), in Paris or elsewhere in the country. Nothing to pay before the hire: [how we charge](/pricing).

## Going further

- [Ask what breaks](/blog/ask-what-breaks): why questions about procedure no longer test anything.
- [Tech salaries in Paris](/blog/salaire-informatique-paris), role by role.
- [Hiring a DevOps engineer or an SRE](/cabinet-recrutement-devops-sre), if the need is infrastructure first.
- [IT recruitment agency in Paris](/cabinet-recrutement-informatique-paris): all the roles we recruit for, and their salaries.
`,
  faq: [
    [
      "Should we hire a CISO or a security engineer first?",
      "An engineer, as long as the work is mostly about putting protections in place. A CISO decides, settles trade-offs and reports back: they need a team, service providers or a budget to manage. Alone and without means, they will write documents that nobody applies.",
    ],
    [
      "Is an external SOC enough for an SME?",
      "It watches and it warns. It does not know your business, and it does not fix everything for you. You need someone in your company who understands the alert, decides and gets things repaired. It can be part of an administrator's job, if the volume stays low.",
    ],
    [
      "Does NIS2 oblige us to hire?",
      "No. The law passed in December 2026 asks for measures, not for a hire, and service providers can carry out some of them. ANSSI's provisional framework does, however, ask the largest entities to appoint a person who advises the chief executive on security.",
    ],
    [
      "Can we entrust security to a junior?",
      "Yes, alongside someone experienced or a good service provider. Alone, no: nobody will tell them which alert can wait. In our survey, 8 of the 56 postings that put a number on experience ask for two years or less.",
    ],
    [
      "Which certifications should we ask a candidate for?",
      "As few as possible. A certification reassures a customer or an auditor, and that is a good reason to name one. To judge the person, an incident told in detail says more. List it as a plus, unless a contract requires it.",
    ],
    [
      "Should we tell candidates about a past incident?",
      "Yes, before they sign, without giving the technical details. Say what happened, what was done and what remains to be done. A good candidate prefers a problem that is acknowledged to a perfect facade. If they find out after they start, they will doubt everything else.",
    ],
    [
      "How long should we allow for this hire?",
      "About three months to find someone and sign: the average given by Apec, France's executive employment agency, is 12 weeks for an engineer or manager-level employee in 2026. Add the notice period, up to three months under the Syntec agreement, the one many tech companies apply. If an audit is coming up, a service provider can cover until the person arrives.",
    ],
  ],
};

const role: Role = { slug: "cabinet-recrutement-cybersecurite", fr, en };

export default role;

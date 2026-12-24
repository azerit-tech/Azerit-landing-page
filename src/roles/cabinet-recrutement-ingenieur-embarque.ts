import type { Role, RoleText } from "../roles";

const fr: RoleText = {
  title: "Cabinet de recrutement ingénieur embarqué · Azerit",
  desc: "Cabinet de recrutement d'ingénieurs logiciel embarqué : Linux embarqué, C et C++, temps réel. Nous cherchons ceux qui ont déjà livré un produit.",
  h1: ["Cabinet de recrutement d'", "ingénieurs embarqués", "."],
  lede: "Un bug embarqué ne se corrige pas d'un clic. Nous cherchons ceux qui ont déjà livré un produit qui tourne chez ses utilisateurs.",
  body: `
## Quel ingénieur embarqué vous faut-il ?

Le logiciel embarqué tourne dans un objet : un capteur, une machine, un véhicule. Quatre métiers se partagent ce travail.

| Profil | Son travail | À choisir si |
|---|---|---|
| **Firmware** | Le programme d'un microcontrôleur, une puce avec très peu de mémoire. Souvent avec un RTOS, un petit système qui garantit les délais | Votre produit est un capteur, une commande de moteur, un objet sur batterie |
| **Linux embarqué** | L'image Linux, le noyau, les drivers, le démarrage sécurisé, les mises à jour sur le terrain | Votre carte a un écran, une caméra ou un réseau, et fait tourner Linux |
| **Applicatif** | Les fonctions du produit en C ou C++, les protocoles, les échanges avec les capteurs | La carte fonctionne, il manque des fonctions |
| **Architecte système** | Le choix de la puce, ce qui se fait en électronique et ce qui se fait en logiciel | Vous partez de zéro, ou vous préparez la génération suivante |

Une seule annonce demande souvent les trois premiers. Très peu de gens les font bien, et ceux-là ont le choix. Mieux vaut décider lequel vous manque.

Vous hésitez ? Demandez à votre électronicien ou à votre sous-traitant quelle puce est sur la carte, et si elle fait tourner Linux. Sa réponse sépare déjà les deux premières lignes.

## Ce que demandent les employeurs

:: Part des offres de logiciel embarqué qui citent chaque sujet, en Île-de-France
:: C++ | 53
:: Linux | 53
:: Python | 38
:: Temps réel (RTOS) | 25
:: Yocto | 13
:: Rust | 10

Nous avons lu 68 offres de 51 employeurs pour [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

- **L'expérience.** 28 offres la chiffrent : 5 ans en médiane. Trois seulement demandent deux ans ou moins.
- **L'anglais.** 37 % des annonces sont rédigées en anglais.
- **L'astreinte.** Aucune n'en parle.

## Quel salaire pour un ingénieur embarqué ?

Huit de ces offres seulement affichent un salaire : trop peu pour en tirer une fourchette, et nous préférons vous le dire.

Le repère public le plus proche vient de Michael Page. Ses [grilles 2027](https://www.michaelpage.fr/grilles-de-salaires/ing%C3%A9nieurs-techniciens/m%C3%A9tiers-p%C3%A9nuriques-ing%C3%A9nieur-%C3%A9lectronique-embarqu%C3%A9e) placent l'ingénieur en électronique embarquée entre 35 et 75 k€ brut par an en région parisienne, 55 k€ en moyenne, hors variable. Elles retirent 15 % en Bretagne, en Occitanie ou en Nouvelle-Aquitaine. C'est de l'électronique, pas du logiciel : gardez-le comme ordre de grandeur.

## Quatre contraintes à poser avant de chercher

- **La norme.** DO-178C pour un logiciel d'avion, ISO 26262 pour une voiture, IEC 62304 pour un dispositif médical. Celui qui en a suivi une sait écrire des preuves autant que du code. Si votre produit doit être certifié, c'est le premier critère. Sinon, ne l'exigez pas.
- **L'habilitation.** Elle ouvre l'accès aux informations classifiées, et seulement pour un poste qui l'exige. L'employeur la demande, l'État la délivre, et elle prend fin quand la personne quitte son poste. Un candidat « déjà habilité » devra donc passer par une nouvelle demande, la vôtre.
- **Les mises à jour de sécurité.** Un règlement européen, le Cyber Resilience Act, oblige déjà les fabricants d'objets connectés à signaler sous 24 heures une faille exploitée. À partir du 11 décembre 2027, ils devront aussi traiter les failles d'un nouveau produit pendant au moins cinq ans, sauf s'il est prévu pour durer moins. Le médical, l'automobile et l'aviation ont leurs propres règles.
- **Le lieu.** La carte et le banc de test sont chez vous. Dites combien de jours sur place, et si une carte peut partir à la maison.

## Peu de code public, mais il compte

Sur notre recherche en Linux embarqué, 8 profils sur 34 avaient un compte GitHub. Le reste du travail est dans des produits fermés, et c'est normal.

Nous partons donc du parcours : quel produit, à combien d'exemplaires, ce qui était à eux et ce qui venait d'un fournisseur. Et quand une trace publique existe, elle vaut cher : un correctif accepté dans le noyau Linux, Yocto, Buildroot ou Zephyr a été relu par des gens difficiles.

## Trois questions à poser, même sans être ingénieur

Nous les posons avant de vous présenter quelqu'un. Reposez-les : la réponse doit être un récit, pas un cours.

| Votre question | Une bonne réponse contient | Méfiez-vous si |
|---|---|---|
| Racontez-moi la première mise sous tension d'une carte neuve | Ce qui ne démarrait pas, l'appareil de mesure utilisé, la cause trouvée | Tout a marché du premier coup |
| Que se passe-t-il quand une mise à jour échoue chez un client ? | Le produit revient seul à la version d'avant, et une coupure de courant au milieu a été testée | Il faut renvoyer le produit |
| Combien d'exemplaires sont en service, et qu'est-ce qui est revenu en panne ? | Un nombre, une panne précise, ce qui a changé ensuite | Le produit est resté un prototype |

## Ce qui fait échouer la recherche

- **Vouloir l'électronicien et le développeur en une personne.** Dessiner la carte et écrire le système sont deux métiers.
- **Exiger votre puce exacte.** Celui qui en a déjà pratiqué deux familles apprendra la troisième. Le type de produit compte davantage.
- **Taire le site.** S'il est loin d'une gare, le candidat doit le savoir au premier message.
- **Faire passer un test de développeur web.** Montrez plutôt votre produit et demandez par où il commencerait.

## Comment ça se passe

1. **Vous nous montrez le produit.** La carte, ce qui marche, ce qui bloque, la norme s'il y en a une.
2. **Nous dressons la liste.** Les entreprises qui fabriquent des objets proches du vôtre, et les projets open source du domaine.
3. **Nous écrivons à chacun.** Le message parle du produit sur lequel il a travaillé, pas d'un « poste passionnant ».
4. **Vous le rencontrez.** Il connaît déjà la carte, le lieu et les jours de présence.

La personne est embauchée en CDI, chez vous. Notre honoraire n'est dû qu'à ce moment-là : [nos honoraires](/pricing).

## Pour aller plus loin

- [Comment recruter un développeur](/blog/comment-recruter-un-developpeur) : définir le poste, chercher, mener l'entretien.
- [Combien de temps pour recruter](/blog/delai-recrutement-developpeur) : ce qui prend du temps, et ce qu'on peut raccourcir.
- [Cabinet de recrutement informatique à Paris](/cabinet-recrutement-informatique-paris) : tous les métiers que nous recrutons, et leurs salaires.
`,
  faq: [
    [
      "Combien de temps dure une recherche en embarqué ?",
      "Comptez plusieurs mois. En 2026, l'Apec compte 12 semaines en moyenne pour embaucher un cadre, et le préavis s'ajoute : trois mois pour un cadre sous convention Syntec. Une norme, une habilitation ou un site isolé réduisent la liste des candidats, donc allongent la recherche.",
    ],
    [
      "Un bon développeur C++ peut-il passer à l'embarqué ?",
      "Oui pour la partie applicative, surtout si la carte tourne sous Linux et qu'un collègue connaît déjà le matériel. Beaucoup moins pour du firmware : il faut savoir lire un schéma, mesurer un signal et chercher une panne qui ne vient pas forcément du code.",
    ],
    [
      "Faut-il demander C, C++ ou Rust ?",
      "Demandez le langage de votre code actuel. C++ est cité dans 53 % des offres que nous avons lues, Rust dans 10 %. Si vous démarrez un produit et que Rust vous attire, écrivez que c'est ouvert aux personnes qui l'apprennent : l'exiger réduit beaucoup la liste.",
    ],
    [
      "Vaut-il mieux recruter ou passer par un bureau d'études ?",
      "Un bureau d'études convient pour une carte unique, avec une fin claire. Recrutez si le produit doit vivre : corriger, mettre à jour et préparer la suite demandent quelqu'un qui sait pourquoi chaque choix a été fait. Les deux se combinent, si le code et les schémas vous appartiennent.",
    ],
    [
      "Un ingénieur embarqué peut-il télétravailler ?",
      "En partie. Écrire du code se fait partout, essayer une carte neuve ou utiliser un banc de test se fait sur place. Beaucoup dépend de votre matériel : s'il tient dans un sac, une carte peut partir à la maison. Donnez un nombre de jours précis dès l'annonce.",
    ],
    [
      "Comment juger un candidat si personne chez nous ne connaît l'embarqué ?",
      "Restez sur le produit : ce qu'il faisait, combien d'exemplaires ont été vendus, ce qui est tombé en panne. Demandez à votre électronicien ou à votre sous-traitant de participer trente minutes. Nous vérifions le reste avant, avec les questions de cette page.",
    ],
  ],
};

const en: RoleText = {
  title: "Embedded Engineer Recruitment Agency in France · Azerit",
  desc: "Embedded engineer recruitment agency in France: embedded Linux, C and C++, real time. We look for people who have already shipped a product.",
  h1: ["", "Embedded engineer", " recruitment agency."],
  lede: "An embedded bug is not fixed with one click. We look for people who have already shipped a product that runs in the hands of its users.",
  body: `
## Which embedded engineer do you need?

Embedded software runs inside an object: a sensor, a machine, a vehicle. Four roles share this work.

| Role | Their work | Choose them if |
|---|---|---|
| **Firmware** | The program of a microcontroller, a chip with very little memory. Often with an RTOS, a small system that guarantees timing | Your product is a sensor, a motor control, a battery-powered device |
| **Embedded Linux** | The Linux image, the kernel, the drivers, secure boot, updates in the field | Your board has a screen, a camera or a network connection, and runs Linux |
| **Application** | The product's features in C or C++, the protocols, the exchanges with the sensors | The board works, features are missing |
| **System architect** | The choice of chip, what is done in electronics and what is done in software | You are starting from scratch, or preparing the next generation |

A single posting often asks for the first three. Very few people do them all well, and those people have their pick of jobs. It is better to decide which one you are missing.

Not sure? Ask your electronics engineer or your subcontractor which chip is on the board, and whether it runs Linux. Their answer already separates the first two lines.

## What employers ask for

:: Share of embedded software postings that mention each topic, in the Paris region
:: C++ | 53
:: Linux | 53
:: Python | 38
:: Real time (RTOS) | 25
:: Yocto | 13
:: Rust | 10

We read 68 postings from 51 employers for [our late 2026 survey](/blog/offres-emploi-tech-ile-de-france).

- **Experience.** 28 postings put a number on it: a median of 5 years. Only three ask for two years or less.
- **English.** 37% of the postings are written in English.
- **On-call duty.** None of them mentions it.

## What salary for an embedded engineer?

Only eight of these postings display a salary: too few to draw a range from, and we would rather tell you so.

The closest public benchmark comes from Michael Page. Its [2027 salary grids](https://www.michaelpage.fr/grilles-de-salaires/ing%C3%A9nieurs-techniciens/m%C3%A9tiers-p%C3%A9nuriques-ing%C3%A9nieur-%C3%A9lectronique-embarqu%C3%A9e) put the embedded electronics engineer between €35k and €75k gross a year in the Paris region, €55k on average, excluding variable pay. They take off 15% in Brittany, Occitanie or Nouvelle-Aquitaine. This is electronics, not software: treat it as an order of magnitude.

## Four constraints to settle before you search

- **The standard.** DO-178C for aircraft software, ISO 26262 for a car, IEC 62304 for a medical device. Someone who has worked under one of them knows how to write evidence as well as code. If your product has to be certified, this is the first criterion. If not, do not require it.
- **Security clearance.** It opens access to classified information, and only for a job that requires it. The employer applies for it, the French state grants it, and it ends when the person leaves the job. A candidate who is "already cleared" will therefore need a new application, yours.
- **Security updates.** A European regulation, the Cyber Resilience Act, already requires makers of connected devices to report an exploited flaw within 24 hours. From 11 December 2027, they will also have to deal with the flaws of a new product for at least five years, unless it is meant to last less. Medical devices, cars and aviation have their own rules.
- **The place.** The board and the test bench are on your premises. Say how many days are spent on site, and whether a board can be taken home.

## Little public code, but it counts

In our embedded Linux search, 8 people out of 34 had a GitHub account. The rest of the work is inside closed products, and that is normal.

So we start from their career: which product, how many units, which part was theirs and which part came from a supplier. And when a public trace exists, it is worth a lot: a fix accepted into the Linux kernel, Yocto, Buildroot or Zephyr has been reviewed by people who are hard to please.

## Three questions to ask, even if you are not an engineer

We ask them before we introduce anyone to you. Ask them again: the answer should be a story, not a lecture.

| Your question | A good answer contains | Be wary if |
|---|---|---|
| Tell me about the first time you powered up a new board | What would not start, the measuring instrument used, the cause they found | Everything worked first time |
| What happens when an update fails at a customer's site? | The product goes back to the previous version by itself, and a power cut halfway through has been tested | The product has to be sent back |
| How many units are in service, and what came back faulty? | A number, a specific failure, what changed afterwards | The product never went beyond a prototype |

## What makes the search fail

- **Wanting the electronics engineer and the developer in one person.** Designing the board and writing the system are two different jobs.
- **Requiring your exact chip.** Someone who has already worked with two families will learn the third. The type of product matters more.
- **Keeping quiet about the site.** If it is far from a train station, the candidate must know it from the first message.
- **Setting a web developer's test.** Show your product instead, and ask where they would start.

## How it works

1. **You show us the product.** The board, what works, what is stuck, the standard if there is one.
2. **We draw up the list.** The companies that make devices close to yours, and the open source projects in the field.
3. **We write to each person.** The message talks about the product they worked on, not about an "exciting role".
4. **You meet them.** They already know about the board, the place and the days on site.

The person is hired on a permanent contract (CDI, in France), as your own employee. Our fee is only due at that point: [our fees](/pricing).

## Further reading

- [How to hire a developer](/blog/comment-recruter-un-developpeur): define the role, search, run the interview.
- [How long it takes to hire](/blog/delai-recrutement-developpeur): what takes time, and what can be shortened.
- [IT recruitment agency in Paris](/cabinet-recrutement-informatique-paris): all the roles we recruit for, and their salaries.
`,
  faq: [
    [
      "How long does a search for an embedded engineer take?",
      "Allow several months. In 2026, Apec, France's executive employment agency, counts 12 weeks on average to hire an engineer or manager-level employee, and the notice period comes on top: three months for an employee of that level under the Syntec agreement, the one many tech companies apply. A standard, a security clearance or an isolated site shortens the list of candidates, and so lengthens the search.",
    ],
    [
      "Can a good C++ developer move to embedded software?",
      "Yes for the application side, especially if the board runs Linux and a colleague already knows the hardware. Much less so for firmware: you have to know how to read a schematic, measure a signal and track down a failure that does not necessarily come from the code.",
    ],
    [
      "Should we ask for C, C++ or Rust?",
      "Ask for the language of your current code. C++ is mentioned in 53% of the postings we read, Rust in 10%. If you are starting a product and Rust appeals to you, write that the job is open to people who are learning it: requiring it shortens the list a great deal.",
    ],
    [
      "Is it better to hire or to use an engineering design firm?",
      "An engineering design firm suits a one-off board, with a clear end. Hire if the product has to live on: fixing it, updating it and preparing what comes next take someone who knows why each choice was made. The two can be combined, if the code and the schematics belong to you.",
    ],
    [
      "Can an embedded engineer work remotely?",
      "In part. Writing code can be done anywhere, trying out a new board or using a test bench is done on site. Much depends on your hardware: if it fits in a bag, a board can be taken home. Give a precise number of days in the posting itself.",
    ],
    [
      "How do we judge a candidate if nobody here knows embedded software?",
      "Stay with the product: what it did, how many units were sold, what broke down. Ask your electronics engineer or your subcontractor to join for thirty minutes. We check the rest beforehand, with the questions on this page.",
    ],
  ],
};

const role: Role = { slug: "cabinet-recrutement-ingenieur-embarque", fr, en };

export default role;

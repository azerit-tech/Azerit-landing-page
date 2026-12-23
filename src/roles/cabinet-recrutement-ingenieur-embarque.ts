import type { Role } from "../roles";

const role: Role = {
  slug: "cabinet-recrutement-ingenieur-embarque",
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

export default role;

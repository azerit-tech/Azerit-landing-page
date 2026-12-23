// The pages by role, for the French buyer who searches for a firm that
// recruits that very role ("cabinet de recrutement développeur"): one URL
// each, in French, at /fr/<slug> (pages/Role), one per kind of job we have
// recruited for (Azerit's base, Dec 2026). Every figure is from our own
// searches or from the offers study on the blog, cut by role; as on the home,
// never a price or a delay of ours. `body` is written like a post
// (src/blog/Prose.tsx).
export type Role = {
  slug: string;
  title: string;
  desc: string;
  h1: [before: string, em: string, after: string];
  lede: string;
  body: string;
};

export const ROLES: Role[] = [
  {
    slug: "cabinet-recrutement-developpeur",
    title: "Cabinet de recrutement développeur à Paris · Azerit",
    desc: "Cabinet de recrutement de développeurs à Paris : backend, full-stack, lead dev. Nous lisons leur code avant de vous les présenter. Honoraires au succès.",
    h1: ["Cabinet de recrutement de ", "développeurs", " à Paris."],
    lede: "Backend, full-stack, lead dev : nous cherchons ceux qui ont déjà construit ce que vous recrutez, et nous lisons leur code avant de vous les présenter.",
    body: `
## Les développeurs que nous recrutons

- [Backend](/cabinet-recrutement-developpeur-backend) : API, bases de données, systèmes qui doivent tenir la charge.
- [Full-stack](/cabinet-recrutement-developpeur-full-stack) : quelqu'un qui porte une fonctionnalité de la base de données à l'écran.
- **Lead dev :** il écrit encore l'essentiel du code, fait les choix d'architecture et relit celui des autres.

En CDI, chez vous, à Paris et en Île-de-France. Nous ne plaçons pas de consultants.

## Pourquoi partir du code

Deux développeurs peuvent avoir le même CV et ne pas avoir fait le même travail. Une pull request acceptée sur le projet de quelqu'un d'autre, elle, a déjà été relue par un mainteneur exigeant.

Nous regardons ce que la personne a construit : la structure, les tests, la gestion des erreurs, la façon dont elle répond à une relecture. Et comme beaucoup de bons développeurs n'ont rien de public, nous lisons aussi leur parcours : ne pas avoir de code public n'est pas un mauvais signe.

## Ce que demande une recherche

Cet automne, nous avons mené six recherches d'ingénieurs expérimentés :

| Étape | Ingénieurs |
|---|---|
| Contactés, un par un | 1 141 |
| Ont répondu | 215 |
| Ont pris un appel avec nous | 53 |
| Présentés au client | 25 |

Il faut donc écrire à environ 46 personnes bien choisies pour en présenter une. C'est ce travail que vous nous confiez.

## Comment ça se passe

1. **Un premier appel.** Vous nous dites ce que la personne va construire, et les trois critères qui comptent vraiment.
2. **La recherche.** Nous trouvons sur GitHub ceux qui ont déjà fait ce travail, et nous lisons leur code.
3. **Le contact.** Nous leur écrivons un par un, au sujet de ce qu'ils ont construit.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste et qui veut vous parler.

Vous payez un honoraire quand vous embauchez, rien avant. Il est fixé au premier appel : [nos honoraires](/pricing).

## Pour aller plus loin

- [Comment recruter un développeur](/blog/comment-recruter-un-developpeur), si vous voulez le faire vous-même.
- [Recruter un développeur senior](/blog/recruter-un-developpeur-senior) : salaire à Paris, délais, chiffres.
- [Les salaires informatiques à Paris](/blog/salaire-informatique-paris), par métier, par niveau et par techno.
- [Le prix d'un cabinet de recrutement](/blog/prix-cabinet-recrutement-developpeur) : ce que facture le marché, et ce qui se négocie.
`,
  },
  {
    slug: "cabinet-recrutement-developpeur-full-stack",
    title: "Cabinet de recrutement développeur full-stack · Azerit",
    desc: "Cabinet de recrutement de développeurs full-stack à Paris. Nous lisons les deux côtés de leur code avant de vous les présenter. Honoraires au succès.",
    h1: ["Cabinet de recrutement de ", "développeurs full-stack", "."],
    lede: "« Full-stack » veut tout dire. Nous cherchons ceux qui ont livré des fonctionnalités entières, de la base de données à l'écran.",
    body: `
## Quel full-stack vous faut-il ?

Le même intitulé couvre des postes très différents. Voici ceux qu'on nous confie le plus :

- **Le premier développeur d'une petite équipe :** il livre seul, de l'idée à la mise en production.
- **Le développeur d'une équipe produit :** il travaille avec un designer et un product manager, et porte une fonctionnalité de bout en bout.
- **Le développeur d'une équipe plateforme :** comptes, droits d'accès, déploiements, outils des autres développeurs.
- **Celui qui modernise :** il sort une application ancienne vers une stack récente, sans arrêter le service.

Presque tous penchent d'un côté, l'écran ou le serveur. Dites-nous lequel compte pour vous : c'est la première question que nous posons.

## Ce que demandent les employeurs

:: Part des offres full-stack qui citent chaque techno, en Île-de-France
:: TypeScript | 53
:: React | 52
:: Node.js | 36
:: Python | 31
:: Java | 19
:: Angular | 16
:: Vue | 13

Quand un salaire est affiché, la fourchette médiane va de 55 à 70 k€ brut par an ([le détail par niveau](/blog/salaire-informatique-paris)). Ces chiffres portent sur 322 offres de 235 employeurs, dont 82 offres avec salaire, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

Exiger votre stack exacte réduit surtout le vivier. Un bon développeur Vue peut écrire du React. Ce qui se rattrape moins bien, c'est de n'avoir jamais livré.

## Ce que demande une recherche

Entre octobre et le 22 décembre 2026, sur cinq recherches full-stack, nous avons écrit à 592 développeurs. 99 ont répondu, refus compris : un sur six.

## Ce que nous lisons dans leur code

- **Les deux côtés :** la même personne a-t-elle écrit l'API et l'écran qui l'utilise, ou seulement l'un des deux ?
- **Les cas pénibles :** l'erreur réseau, la liste vide, l'utilisateur qui n'a pas le droit.
- **Les tests**, et ce qu'ils vérifient vraiment.
- **Le travail avec les agents de code :** ce que la personne garde, ce qu'elle corrige, ce qu'elle refuse.

Beaucoup n'ont rien de public. Nous lisons alors leur parcours, et ce n'est pas un mauvais signe.

## Comment ça se passe

1. **Un premier appel.** Ce que la personne va construire, et de quel côté elle doit être la plus forte.
2. **La recherche.** Ceux qui ont déjà livré un produit proche du vôtre.
3. **Le contact.** Un message personnel à chacun, au sujet de son travail.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste et qui veut vous parler.

Vous payez un honoraire quand vous embauchez, rien avant. Il est fixé au premier appel : [nos honoraires](/pricing).

## Pour aller plus loin

- [Comment recruter un développeur](/blog/comment-recruter-un-developpeur), le guide complet.
- [Cabinet de recrutement backend](/cabinet-recrutement-developpeur-backend), si le serveur compte plus que l'écran.
- [Cabinet de recrutement founding engineer](/cabinet-recrutement-founding-engineer), si c'est votre première embauche technique.
`,
  },
  {
    slug: "cabinet-recrutement-developpeur-backend",
    title: "Cabinet de recrutement développeur backend · Azerit",
    desc: "Cabinet de recrutement de développeurs backend à Paris et à distance. Nous cherchons ceux qui ont déjà tenu un système en production. Honoraires au succès.",
    h1: ["Cabinet de recrutement de ", "développeurs backend", "."],
    lede: "Un backend se juge le jour où la charge monte et où quelque chose casse. Nous cherchons ceux qui ont déjà vécu ce jour-là.",
    body: `
## Quel backend vous faut-il ?

- **Le backend produit :** des API, un modèle de données, des règles métier qui changent souvent.
- **Le backend à fort volume :** des files de messages, des événements par millions, des traitements qui ne doivent rien perdre.
- **La plateforme :** des services que d'autres développeurs, ou des agents d'IA, utilisent toute la journée.

Un excellent profil pour le premier peut s'ennuyer dans le deuxième. Nous tranchons avec vous avant de chercher.

## Ce que demandent les employeurs

:: Part des offres backend qui citent chaque techno, en Île-de-France
:: PostgreSQL | 43
:: Python | 31
:: TypeScript | 29
:: AWS | 27
:: Kubernetes | 25
:: Kafka | 16
:: Java | 15

Aucun langage ne domine. La base de données, elle, revient presque une fois sur deux. Quand un salaire est affiché, la fourchette médiane va de 62 à 73 k€ brut par an ([le détail par niveau](/blog/salaire-informatique-paris)). Ces chiffres portent sur 212 offres de 141 employeurs, dont 38 offres avec salaire, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

## Ce que demande une recherche

Pour un poste backend très expérimenté, en télétravail complet, nous avons écrit à 372 ingénieurs. 87 ont répondu, refus compris : près d'un sur quatre.

En tout, 1 207 profils sont entrés dans nos trois recherches backend depuis octobre 2026. 910 avaient un compte GitHub. Les 297 autres, nous les jugeons sur leur parcours.

## Ce que nous lisons dans leur code

- **Ce qui se passe quand ça échoue :** la reprise, le doublon, le message perdu, la base qui ne répond plus.
- **Les contributions acceptées ailleurs :** une base de données, une file de messages, un framework. Un mainteneur les a relues.
- **Les discussions :** comment la personne défend un choix, et comment elle change d'avis.

Et une question que nous posons toujours : [racontez-moi la dernière panne](/blog/ask-what-breaks).

## Comment ça se passe

1. **Un premier appel.** Votre système, ce qui casse aujourd'hui, et ce que la personne devra porter.
2. **La recherche.** Ceux qui ont tenu un système de la même taille.
3. **Le contact.** Un message personnel à chacun, au sujet de ce qu'il a construit.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste et qui veut vous parler.

En CDI, chez vous, à Paris ou à distance. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Recruter un développeur senior](/blog/recruter-un-developpeur-senior) : salaire à Paris, délais, chiffres.
- [Cabinet de recrutement DevOps et SRE](/cabinet-recrutement-devops-sre), si le sujet est l'infrastructure.
- [Cabinet de recrutement full-stack](/cabinet-recrutement-developpeur-full-stack), s'il faut aussi l'écran.
`,
  },
  {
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
  },
  {
    slug: "cabinet-recrutement-cto",
    title: "Cabinet de recrutement CTO pour startups à Paris · Azerit",
    desc: "Cabinet de recrutement de CTO pour startups à Paris. Nous cherchons ceux qui ont déjà construit et fait grandir un produit, et nous relisons leur code.",
    h1: ["Cabinet de recrutement de ", "CTO", " pour startups."],
    lede: "Un bon CTO parle bien, un mauvais aussi. Nous cherchons ceux qui ont déjà construit un produit, et nous vérifions ce qu'ils ont vraiment écrit.",
    body: `
## Quel CTO pour votre startup ?

Le titre recouvre trois métiers. La première chose que nous faisons avec vous, c'est de choisir lequel.

- **Autour de la seed, un bâtisseur :** il a déjà construit un produit de bout en bout, et il code la plupart du temps.
- **En série A, un bâtisseur qui recrute :** il code encore, mais son travail est de faire grandir l'équipe sans casser le produit.
- **Après, un dirigeant :** il gère des managers, un budget, une organisation.

Si votre équipe compte trois personnes, vous avez peut-être besoin d'un lead dev, ou d'un [founding engineer](/cabinet-recrutement-founding-engineer). Nous vous le dirons.

## Un vivier petit, où tout le monde pêche

Pour un poste de CTO associé à Paris, nous sommes partis de plus de 47 000 comptes GitHub en Île-de-France et nous avons passé 4 759 CV au crible. 24 profils passaient la barre.

L'intitulé sur le CV ne suffit pas à les repérer. La trajectoire, si : des gens entrés tôt dans une startup, et qui l'ont fait grandir. C'est eux que nous allons chercher, avec les anciens fondateurs et les contributeurs de projets pointus dans votre domaine.

## Nous vérifions ce qui a été construit

Sur nos trois recherches de CTO de cet automne, relire le code des finalistes a changé le classement de 24 profils sur 82. Des contributions attribuées à la mauvaise personne, des pull requests jamais acceptées présentées comme livrées, un test technique pris pour un produit.

Si vous n'êtes pas technique, c'est la partie la plus difficile à faire seul. Nous sommes ingénieurs : nous lisons le code et nous vous expliquons ce que nous y avons vu.

## Comment ça se passe

1. **Un premier appel.** Votre produit, votre équipe, et ce que cette personne devra décider ou construire dans les 18 prochains mois.
2. **La recherche.** Les parcours d'abord, le code ensuite.
3. **Le contact.** Un message personnel à chacun, au sujet de son travail.
4. **La présentation.** Vous rencontrez quelqu'un que votre projet intéresse, et vous savez ce qu'il a vraiment fait.

Vous payez un honoraire quand vous embauchez, rien avant. Il est fixé au premier appel : [nos honoraires](/pricing).

## Pour aller plus loin

- [Recruter un CTO en startup](/blog/recruter-un-cto-startup) : à quel moment, quel profil, quel salaire et combien de parts.
- [Lisez le code, pas le CV](/blog/read-the-code-not-the-cv), pour juger un profil technique.
`,
  },
  {
    slug: "cabinet-recrutement-data-engineer",
    title: "Cabinet de recrutement data engineer à Paris · Azerit",
    desc: "Cabinet de recrutement data à Paris : data engineers et analytics engineers. Nous lisons leurs pipelines avant de vous les présenter. Honoraires au succès.",
    h1: ["Cabinet de recrutement de ", "data engineers", " à Paris."],
    lede: "Derrière « data », il y a plusieurs métiers. Nous cherchons celui dont vous avez besoin, et nous lisons le code avant de vous présenter quelqu'un.",
    body: `
## Quel profil data vous faut-il ?

- **Le data engineer** amène les données jusqu'à l'entrepôt, à l'heure et complètes, et répare quand ça casse.
- **L'analytics engineer** en fait des tables propres et testées, que vos équipes utilisent seules.

Dans une petite équipe, une seule personne fait souvent les deux. Il faut alors savoir lequel des deux compte vraiment : nous le tranchons avec vous au premier appel.

## Des ingénieurs que la recherche habituelle ne voit pas

Sur un poste data à Paris, nous avons trouvé 1 244 comptes GitHub à partir des mots du métier. 1 018 d'entre eux échappaient à la recherche classique, par ville et par langage.

Les outils du métier sont open source : Airflow, dbt, Spark, Dagster, Kafka, DuckDB. Ceux qui s'en servent tous les jours y laissent parfois un correctif, un connecteur, un adaptateur. C'est là que nous cherchons.

## Ce que nous lisons dans leur code

- **Une contribution acceptée** dans un outil qu'ils utilisent au travail : elle a été relue par ceux qui le maintiennent.
- **Ce qu'elle règle :** une reprise après un échec, un chargement incrémental, un schéma qui change. C'est le quotidien du métier.
- **Ce qui se passe quand une source renvoie des données incomplètes.** Un pipeline qui marche le jour de la démo, tout le monde sait l'écrire.

## Comment ça se passe

1. **Un premier appel.** Vos données, ce qui casse aujourd'hui, et ce que la personne devra porter.
2. **La recherche.** Les bons projets d'abord, puis ceux qui y contribuent.
3. **Le contact.** Un message personnel à chacun, au sujet de son travail.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste et qui veut vous parler.

En CDI, chez vous, à Paris et en Île-de-France. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Recruter un data engineer](/blog/recruter-un-data-engineer) : salaire à Paris, délais, erreurs fréquentes.
- [Les salaires informatiques à Paris](/blog/salaire-informatique-paris), par métier et par niveau.
- [Sourcer des développeurs sur GitHub](/blog/how-to-source-engineers-on-github), la méthode complète.
`,
  },
  {
    slug: "cabinet-recrutement-ingenieur-ia",
    title: "Cabinet de recrutement ingénieur IA à Paris · Azerit",
    desc: "Cabinet de recrutement d'ingénieurs IA et machine learning à Paris. Nous lisons leur code et leurs modèles avant de vous les présenter. Honoraires au succès.",
    h1: ["Cabinet de recrutement d'", "ingénieurs IA", " à Paris."],
    lede: "Une démo avec un modèle prend un après-midi. Nous cherchons ceux qui ont mis un système d'IA en production, ou entraîné un modèle eux-mêmes.",
    body: `
## Quel ingénieur IA vous faut-il ?

- **L'ingénieur IA appliquée** construit votre produit sur des modèles existants : agents, recherche dans vos documents, extraction, mesure de la qualité.
- **L'ingénieur machine learning** entraîne ou ajuste des modèles : données, boucle d'entraînement, déploiement.
- **Le profil recherche** fait avancer la méthode : post-training, apprentissage par renforcement, publications.
- **Le forward deployed engineer** installe votre produit d'IA chez vos clients et écrit le code qui manque : [le métier et les salaires](/blog/forward-deployed-engineer).

Une annonce décrit souvent le troisième pour un travail qui demande le premier. Elle écarte alors ceux qui le feraient très bien. Nous le vérifions avec vous au premier appel.

## Ce que demandent les employeurs

:: Part des offres IA et machine learning qui citent chaque sujet, en Île-de-France
:: Python | 60
:: Modèles de langage (LLM) | 48
:: Agents d'IA | 42
:: Recherche documentaire (RAG) | 23
:: PyTorch | 19
:: MLOps | 15
:: GPU | 14

Les modèles de langage et les agents passent loin devant PyTorch, l'outil de ceux qui entraînent les modèles. Quand un salaire est affiché, la fourchette médiane va de 60 à 80 k€ brut par an ([le détail par niveau](/blog/salaire-informatique-paris)). Ces chiffres portent sur 596 offres de 311 employeurs, dont 79 offres avec salaire, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

Vous n'êtes pas seul à chercher : nous avons relevé 1 556 postes en IA et machine learning en Île-de-France, chez 670 employeurs.

## Un métier où le travail se lit

Depuis octobre 2026, 329 profils sont entrés dans nos cinq recherches en IA, à Paris et à Londres. 306 avaient un compte GitHub. Du code d'entraînement, un modèle publié, un correctif dans une bibliothèque : on peut vérifier beaucoup de choses avant le premier entretien.

Nous regardons :

- **Comment ils mesurent.** Sans jeu de test, « ça marche mieux » ne veut rien dire.
- **Ce qui est à eux.** Un dépôt copié d'un tutoriel se reconnaît vite.
- **Ce qui a tourné pour de vrai :** des utilisateurs, un coût, des erreurs traitées.

## Comment ça se passe

1. **Un premier appel.** Ce que l'IA doit faire chez vous, et ce qui existe déjà.
2. **La recherche.** Les projets et les articles d'abord, puis ceux qui les ont écrits.
3. **Le contact.** Un message personnel à chacun, au sujet de son travail.
4. **La présentation.** Vous rencontrez quelqu'un que votre sujet intéresse, et vous savez ce qu'il a vraiment fait.

En CDI, chez vous. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Lisez le code, pas le CV](/blog/read-the-code-not-the-cv), pour juger un profil technique.
- [Cabinet de recrutement data engineer](/cabinet-recrutement-data-engineer) : sans données propres, l'IA attendra.
`,
  },
  {
    slug: "cabinet-recrutement-ingenieur-embarque",
    title: "Cabinet de recrutement ingénieur embarqué · Azerit",
    desc: "Cabinet de recrutement d'ingénieurs logiciel embarqué : Linux embarqué, C et C++, temps réel. Nous cherchons ceux qui ont déjà livré un produit.",
    h1: ["Cabinet de recrutement d'", "ingénieurs embarqués", "."],
    lede: "Un bug embarqué ne se corrige pas d'un clic. Nous cherchons ceux qui ont déjà livré un produit qui tourne chez ses utilisateurs.",
    body: `
## Quel ingénieur embarqué vous faut-il ?

- **Le profil système :** l'image Linux, le noyau, les drivers, le démarrage sécurisé, les mises à jour sur le terrain.
- **Le profil applicatif :** les fonctions du produit en C ou C++, les protocoles, les échanges avec les capteurs.
- **Le profil temps réel :** des microcontrôleurs, un RTOS, des délais à tenir à chaque fois.

Une seule annonce demande souvent les trois. Très peu de gens les font bien, et ceux-là ont le choix. Mieux vaut décider lequel vous manque.

## Ce que demandent les employeurs

:: Part des offres de logiciel embarqué qui citent chaque sujet, en Île-de-France
:: C++ | 53
:: Linux | 53
:: Python | 38
:: Temps réel (RTOS) | 25
:: Yocto | 13
:: Rust | 10

Ces chiffres portent sur 68 offres de 51 employeurs, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france). Huit offres seulement affichent un salaire : trop peu pour en tirer une fourchette.

## Peu de code public, mais il compte

Sur notre recherche en Linux embarqué, 8 profils sur 34 avaient un compte GitHub. Le reste du travail est dans des produits fermés, et c'est normal.

Nous partons donc du parcours : quel produit, à combien d'exemplaires, et qui l'a porté jusqu'au bout. Et quand une trace publique existe, elle vaut cher : un correctif accepté dans le noyau Linux, Yocto, Buildroot ou Zephyr a été relu par des gens difficiles.

## Ce que nous demandons avant de vous les présenter

- **Le produit livré.** Ce qui était à eux, et ce qui venait d'un fournisseur.
- **La mise au point d'une carte neuve.** Ce qui ne démarrait pas, et comment ils l'ont trouvé.
- **Les mises à jour.** Ce qui se passe quand l'une d'elles échoue chez un client.

## Comment ça se passe

1. **Un premier appel.** Votre produit, votre carte, et où vous en êtes.
2. **La recherche.** Les entreprises qui fabriquent des produits proches, et les projets open source du domaine.
3. **Le contact.** Un message personnel à chacun, au sujet de son travail.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste et qui veut vous parler.

En CDI, chez vous. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Comment recruter un développeur](/blog/comment-recruter-un-developpeur), le guide complet.
- [Combien de temps pour recruter](/blog/delai-recrutement-developpeur) : les délais étape par étape.
`,
  },
  {
    slug: "cabinet-recrutement-founding-engineer",
    title: "Cabinet de recrutement founding engineer · Azerit",
    desc: "Cabinet de recrutement de founding engineers pour startups. Nous cherchons ceux qui ont déjà construit un produit presque seuls. Honoraires au succès.",
    h1: ["Cabinet de recrutement de ", "founding engineers", "."],
    lede: "Votre premier ingénieur décidera de la stack, de la qualité et des recrutements suivants. Nous cherchons ceux qui ont déjà construit un produit presque seuls.",
    body: `
## Founding engineer ou CTO ?

- **Le founding engineer** construit. Il est salarié, il a des parts, et il passe ses journées dans le produit.
- [Le CTO](/cabinet-recrutement-cto) construit aussi au début, mais il répond en plus de l'équipe, du budget et des choix à trois ans.

Si vous avez une idée claire du produit et personne pour l'écrire, c'est souvent un founding engineer qu'il vous faut. Il pourra devenir CTO plus tard.

## Les trois profils que nous cherchons

- **Le full-stack :** il livre l'application entière, et la garde en vie.
- **Le product engineer :** proche du design, il sait ce qu'il faut construire et ce que ça doit donner à l'écran.
- **L'ingénieur IA :** votre produit repose sur des modèles, et il sait mesurer si ça marche.

## Un titre rare

Entre octobre et décembre 2026, nous avons relevé 52 postes de founding engineer en Île-de-France, chez 35 employeurs. C'est peu, face aux 881 postes de développeur full-stack du [même relevé](/blog/offres-emploi-tech-ile-de-france). Ne comptez pas sur l'annonce seule : beaucoup de bons candidats ne cherchent pas ce titre, il faut aller les trouver.

C'est ce que nous faisons. 523 profils sont entrés dans nos quatre recherches de founding engineers, à Paris, à Londres et à San Francisco. 469 avaient un compte GitHub.

## Ce qui nous fait retenir quelqu'un

- **Un produit livré, avec des utilisateurs.** Pas une maquette.
- **Une très petite équipe :** l'un des dix premiers employés, ou sa propre entreprise, même si elle a échoué.
- **L'envie de décider.** Quelqu'un qui attend une spécification sera malheureux chez vous.
- **Le soin.** Ce qu'il écrit la première année, les suivants vivront avec.

## Ce qu'il vous demandera

Combien de mois de trésorerie, combien de parts et sous quelle forme, qui décide du produit. Préparez vos réponses : un bon candidat pose ces questions dès le premier appel, et nous aussi.

## Comment ça se passe

1. **Un premier appel.** Votre produit, votre financement, et ce qui doit exister dans six mois.
2. **La recherche.** Les produits proches du vôtre, et ceux qui les ont construits.
3. **Le contact.** Un message personnel à chacun, au sujet de son travail.
4. **La présentation.** Vous rencontrez quelqu'un que votre projet intéresse, et qui en connaît les risques.

Vous payez un honoraire quand vous embauchez, rien avant. Il est fixé au premier appel : [nos honoraires](/pricing).

## Pour aller plus loin

- [Recruter un CTO en startup](/blog/recruter-un-cto-startup) : à quel moment, quel profil, combien de parts.
- [Cabinet de recrutement full-stack](/cabinet-recrutement-developpeur-full-stack).
- [Cabinet de recrutement ingénieur IA](/cabinet-recrutement-ingenieur-ia).
`,
  },
  {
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
  },
  {
    slug: "cabinet-recrutement-administrateur-microsoft-365",
    title: "Cabinet de recrutement administrateur Microsoft 365 · Azerit",
    desc: "Cabinet de recrutement d'administrateurs Microsoft 365 : messagerie, Teams, identités, sécurité. En CDI, à Paris et en région. Honoraires au succès.",
    h1: ["Cabinet de recrutement d'", "administrateurs Microsoft 365", "."],
    lede: "Messagerie, Teams, droits d'accès : quand ça marche, personne n'en parle. Nous cherchons ceux qui l'ont déjà tenu pour toute une entreprise.",
    body: `
## Ce que couvre vraiment le poste

- **Les services :** Exchange Online, Teams, SharePoint, OneDrive, et les licences.
- **Les identités :** Entra ID, Active Directory, double authentification, arrivées et départs.
- **La protection des données :** qui partage quoi, avec qui, et pendant combien de temps.
- **Les nouveaux usages :** Copilot, qui montre à chacun tout ce à quoi il a déjà accès. Les droits doivent être propres avant.

Le quotidien de l'un peut être le support, celui de l'autre la sécurité. Nous tranchons avec vous avant de chercher.

## Un métier caché dans un autre

:: Part des offres d'administrateur systèmes et réseaux qui citent chaque sujet, en Île-de-France
:: Windows | 56
:: Linux | 56
:: Pare-feu | 44
:: Active Directory | 36
:: Microsoft 365 | 33
:: PowerShell | 32
:: VMware | 30
:: Entra ID | 26

Une offre d'administrateur sur trois cite Microsoft 365, au milieu des serveurs et du réseau. Si vous cherchez quelqu'un qui s'y consacre, mettez-le dans l'intitulé : sinon vous recevrez des profils réseau. Ces chiffres portent sur 73 offres de 59 employeurs, tirées de [notre relevé de fin 2026](/blog/offres-emploi-tech-ile-de-france).

## Ce que nous vérifions avant de vous les présenter

Il n'y a pas de code public à lire : aucun des 15 premiers profils de notre recherche en cours n'a de compte GitHub. Nous partons du parcours, puis nous demandons :

- **La taille.** Combien de comptes, combien de sites, et seul ou à plusieurs ?
- **Le ménage.** Qui avait trop de droits à votre arrivée, et comment les avez-vous retirés ?
- **L'automatisation.** Qu'est-ce que vous ne faites plus à la main grâce à PowerShell ?
- **La panne.** Le jour où la messagerie ne marchait plus, qu'avez-vous dit aux équipes ?

## Comment ça se passe

1. **Un premier appel.** Votre environnement, votre équipe, et ce qui reste chez le prestataire.
2. **La recherche.** Ceux qui ont tenu un environnement de la même taille, près de chez vous.
3. **Le contact.** Un message personnel à chacun, au sujet de son parcours.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste, son lieu et la part de présentiel.

En CDI, chez vous, à Paris comme en région. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Les salaires informatiques à Paris](/blog/salaire-informatique-paris), administrateurs compris.
- [Cabinet de recrutement cybersécurité](/cabinet-recrutement-cybersecurite), si la sécurité est le cœur du poste.
- [Le prix d'un cabinet de recrutement](/blog/prix-cabinet-recrutement-developpeur) : ce que facture le marché.
`,
  },
  {
    slug: "cabinet-recrutement-chef-de-projet-erp",
    title: "Cabinet de recrutement chef de projet ERP · Azerit",
    desc: "Cabinet de recrutement de chefs de projet ERP : SAP, Oracle, Dynamics, Infor. En CDI, à Paris et en région. Nous vérifions les déploiements qu'ils ont menés.",
    h1: ["Cabinet de recrutement de ", "chefs de projet ERP", "."],
    lede: "Un déploiement d'ERP se joue sur les sites, pas dans les réunions. Nous cherchons ceux qui en ont déjà mené un jusqu'au bout.",
    body: `
## Quel chef de projet ERP vous faut-il ?

- **Pour un premier ERP :** quelqu'un qui sait choisir, cadrer un intégrateur et faire décider les métiers.
- **Pour un déploiement sur plusieurs sites :** quelqu'un qui a déjà construit un modèle commun, et qui sait quand accepter une exception.
- **Pour un projet qui a mal tourné :** quelqu'un qui remet à plat, dit ce qu'on arrête, et tient le reste.

Ce ne sont pas les mêmes personnes. Nous choisissons avec vous au premier appel.

## Le même ERP, ou le même métier ?

SAP, Oracle, Dynamics, Infor : exiger votre logiciel exact réduit vite la liste. C'est justifié si la personne doit le paramétrer elle-même. Si elle pilote un intégrateur, avoir déployé dans un secteur proche du vôtre compte souvent plus.

L'industrie en est le meilleur exemple : la production, les stocks et la qualité ne s'apprennent pas en trois semaines.

## Nous lisons les projets, pas le code

Sur les 65 profils de notre recherche en cours, 3 ont un compte GitHub. Pour ce métier, notre méthode habituelle ne sert à rien, et nous partons du parcours : quels sites, quel budget, mené jusqu'où. Puis nous demandons :

- **Le site difficile.** Où le déploiement s'est-il mal passé, et qu'avez-vous changé pour le suivant ?
- **L'exception.** Racontez-nous une demande d'un métier que vous avez refusée.
- **La bascule.** Le premier matin, qu'est-ce qui ne marchait pas, et qui l'a réparé ?
- **L'intégrateur.** Qu'avez-vous gardé chez vous, et pourquoi ?

## Ce que l'annonce oublie souvent

Les déplacements entre les sites, la part de présentiel, et la date de la prochaine bascule. Un bon candidat les demande dès le premier échange. Nous les réglons avec vous avant d'écrire à qui que ce soit.

## Comment ça se passe

1. **Un premier appel.** Votre ERP, vos sites, votre intégrateur, et où en est le projet.
2. **La recherche.** Ceux qui ont mené ce type de projet dans une entreprise comparable.
3. **Le contact.** Un message personnel à chacun, au sujet de son parcours.
4. **La présentation.** Vous rencontrez quelqu'un qui connaît votre poste, son lieu et ses déplacements.

En CDI, chez vous, à Paris comme en région. Vous payez un honoraire quand vous embauchez, rien avant : [nos honoraires](/pricing).

## Pour aller plus loin

- [Combien de temps pour recruter](/blog/delai-recrutement-developpeur) : les délais d'un recrutement de cadre, préavis compris.
- [Le prix d'un cabinet de recrutement](/blog/prix-cabinet-recrutement-developpeur) : ce que facture le marché.
`,
  },
];

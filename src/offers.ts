import type { MenuGroups } from "./roleLinks";

// The jobs we are recruiting for, one page each, in French, at
// /fr/offres/<slug> (pages/Offer), listed at /fr/offres (pages/Offers).
// This repository is public: never the client's name, here or in a commit,
// nor what gives it away (a small town, a headcount, a number of sites, a
// rare tool, a sentence taken from the client's own advert). An offer is
// removed from this list the day its job closes: Google refuses expired ones.
// `body` is written like a post (src/blog/Prose.tsx).
export type Offer = {
  slug: string;
  title: string;
  role: string; // the page of its kind of job (src/roles.ts), which lists it
  // the town, or only the area when the town would give the client away
  city?: string;
  region: string;
  place: string;
  employer: string;
  remote?: string;
  studies: string;
  posted: string;
  hint: string; // a few words on the job, in the bar's menu
  lede: string;
  body: string;
};

export const OFFERS: Offer[] = [
  {
    slug: "sre-kubernetes-aws-paris",
    title: "SRE Kubernetes et AWS",
    role: "cabinet-recrutement-devops-sre",
    city: "Paris",
    region: "Île-de-France",
    place: "Paris",
    employer: "Un éditeur de logiciel",
    remote: "Jusqu'à trois jours par semaine, selon l'équipe",
    studies: "Aucun diplôme demandé",
    posted: "2026-12-23",
    hint: "Disponibilité, alertes, coûts",
    lede: "Vous tenez en production un logiciel professionnel, et vous le rendez plus simple à exploiter.",
    body: `
## Ce que vous ferez

- Fixer avec les équipes produit un niveau de disponibilité, et le tenir.
- Faire grandir une plateforme Kubernetes sur AWS, sans laisser filer les coûts.
- Mettre en place des mesures et des alertes qui servent vraiment.
- Prendre votre part d'astreinte et, après un incident, traiter la cause.
- Automatiser ce qui se fait encore à la main, et tester les reprises.

## Ce qu'il faut savoir faire

- Exploiter Kubernetes en production : vous l'avez déjà fait, à un niveau senior.
- Décrire une infrastructure avec Terraform et livrer en continu.
- Travailler à l'aise avec AWS, Linux et le réseau.
- Écrire du code testé, en Python ou en Node.js.
- Parler anglais couramment.
`,
  },
  {
    slug: "sre-google-cloud-paris",
    title: "SRE Google Cloud",
    role: "cabinet-recrutement-devops-sre",
    city: "Paris",
    region: "Île-de-France",
    place: "Paris",
    employer: "Un éditeur de logiciel",
    remote: "Jusqu'à trois jours par semaine, selon l'équipe",
    studies: "Aucun diplôme demandé",
    posted: "2026-12-23",
    hint: "Une architecture à construire",
    lede: "Presque tout reste à décider : vous proposez l'architecture sur Google Cloud, puis vous la construisez.",
    body: `
## Ce que vous ferez

- Dessiner l'architecture, la défendre, puis la mettre en place du début à la fin.
- Avancer avec d'autres SRE expérimentés.
- Ensuite, automatiser les outils des développeurs et la livraison du code.
- Prendre votre part d'astreinte et réparer ce qui casse.

## Ce qu'il faut savoir faire

- Déployer sur Google Cloud avec Terraform : vous l'avez déjà fait, à un niveau confirmé.
- Travailler avec Docker et Kubernetes.
- Écrire des scripts et du code testé.
- Garder la tête froide sur un système complexe en production.
- Parler anglais couramment.

De bonnes bases en réseau et en Linux feront la différence.
`,
  },
  {
    slug: "developpeur-full-stack-typescript-plateforme-paris",
    title: "Développeur full-stack TypeScript, équipe plateforme",
    role: "cabinet-recrutement-developpeur-full-stack",
    city: "Paris",
    region: "Île-de-France",
    place: "Paris",
    employer: "Un éditeur de logiciel",
    remote: "Jusqu'à trois jours par semaine",
    studies: "Aucun diplôme demandé",
    posted: "2026-12-23",
    hint: "Comptes, accès, déploiements",
    lede: "Vous construisez ce dont les autres équipes ont besoin : les comptes, les droits d'accès, les outils et les déploiements.",
    body: `
## Ce que vous ferez

- Porter la connexion et les droits d'accès : comptes, organisations, connexion unique (SSO).
- Faire évoluer l'architecture du logiciel, et choisir ses outils.
- Rendre les déploiements automatiques, pour que chaque équipe livre seule.
- Faire gagner du temps aux autres développeurs.
- Relire du code, écrire des tests et prendre votre part d'astreinte.

## Ce qu'il faut savoir faire

- Construire des interfaces et des API : c'est votre métier depuis plusieurs années.
- Écrire du TypeScript des deux côtés, avec Node.js et React.
- Manier SQL sans hésiter.
- Vous intéresser à l'infrastructure, même sans en être spécialiste.
`,
  },
  {
    slug: "developpeur-full-stack-typescript-ia-paris",
    title: "Développeur full-stack TypeScript, produit IA",
    role: "cabinet-recrutement-developpeur-full-stack",
    city: "Paris",
    region: "Île-de-France",
    place: "Paris",
    employer: "Un éditeur de logiciel",
    remote: "Jusqu'à trois jours par semaine",
    studies: "Aucun diplôme demandé",
    posted: "2026-12-23",
    hint: "Assistant, outils de rédaction",
    lede: "Vous mettez des modèles de langage dans un outil de travail que des professionnels ouvrent tous les jours.",
    body: `
## Ce que vous ferez

- Construire un assistant et des outils de rédaction qui s'appuient sur des modèles de langage.
- Amener ces fonctions là où les utilisateurs travaillent déjà.
- Concevoir chaque écran avec les designers et les responsables produit.
- Créer des composants que les autres équipes réutilisent.

## Ce qu'il faut savoir faire

- Écrire du TypeScript des deux côtés, avec Node.js et React, à un niveau senior.
- Livrer du code testé et fiable.
- Penser à la personne qui utilise l'écran, pas seulement au code.
- Expliquer vos choix et accepter ceux des autres.

Connaître le machine learning est un plus, pas une condition.
`,
  },
  {
    slug: "developpeur-dotnet-vue-saint-etienne",
    title: "Développeur full-stack .NET et Vue.js",
    role: "cabinet-recrutement-developpeur-full-stack",
    city: "Saint-Étienne",
    region: "Auvergne-Rhône-Alpes",
    place: "Saint-Étienne",
    employer: "Un groupe industriel",
    remote: "Non, poste sur place",
    studies: "Aucun diplôme demandé",
    posted: "2026-12-23",
    hint: "API, applications à refaire",
    lede: "Vous remplacez peu à peu des applications anciennes par des outils modernes, à côté de ceux qui s'en servent.",
    body: `
## Ce que vous ferez

- Développer des API en .NET et des interfaces en Vue.js.
- Reprendre des applications plus anciennes, les entretenir, puis les refaire.
- Donner votre avis sur l'architecture et relire le code des autres.
- Installer de bonnes habitudes : tests, conteneurs, livraison continue.

## Ce qu'il faut savoir faire

- Développer pour le web : vous le faites depuis cinq ans au moins.
- Travailler en C# et .NET.
- Construire une interface moderne, avec Vue.js si possible.
- Concevoir une API et une base de données relationnelle.
- Parler avec les métiers autant qu'avec les développeurs.
`,
  },
  {
    slug: "administrateur-microsoft-365-saint-etienne",
    title: "Administrateur Microsoft 365",
    role: "cabinet-recrutement-administrateur-microsoft-365",
    city: "Saint-Étienne",
    region: "Auvergne-Rhône-Alpes",
    place: "Saint-Étienne",
    employer: "Un groupe industriel",
    studies: "Formation en informatique",
    posted: "2026-12-23",
    hint: "Messagerie, Teams, accès",
    lede: "Messagerie, Teams, fichiers, accès : vous avez la charge de Microsoft 365 pour tout le groupe.",
    body: `
## Ce que vous ferez

- Faire tourner la messagerie, Teams, SharePoint et OneDrive.
- Gérer les comptes et les accès : double authentification, règles de connexion, droits d'administration.
- Protéger les données avec l'équipe sécurité.
- Préparer l'arrivée de Copilot, en vérifiant d'abord qui voit quoi.
- Automatiser les tâches répétitives et prendre les incidents difficiles.

## Ce qu'il faut savoir faire

- Administrer Microsoft 365 au quotidien : vous le faites depuis cinq ans environ.
- Gérer des identités entre Active Directory et Entra ID.
- Écrire des scripts PowerShell.
- Expliquer un sujet technique à quelqu'un qui ne l'est pas.
- Lire l'anglais technique.
`,
  },
  {
    slug: "analyste-cybersecurite-saint-etienne",
    title: "Analyste cybersécurité",
    role: "cabinet-recrutement-cybersecurite",
    city: "Saint-Étienne",
    region: "Auvergne-Rhône-Alpes",
    place: "Saint-Étienne",
    employer: "Un groupe industriel",
    studies: "Bac +3 à bac +5 en informatique",
    posted: "2026-12-23",
    hint: "Alertes, failles, NIS2",
    lede: "Vous dites si une alerte est grave ou non, et vous veillez à ce que les failles soient vraiment corrigées.",
    body: `
## Ce que vous ferez

- Trier les alertes, enquêter, et prévenir quand c'est sérieux.
- Suivre les failles jusqu'à leur correction, avec les équipes techniques.
- Vérifier que les protections sont en place et le restent.
- Tenir les indicateurs et les preuves que demande la directive NIS2.

## Ce qu'il faut savoir faire

- Travailler en sécurité, ou comme administrateur avec une part de sécurité : de deux à cinq ans d'expérience.
- Lire des journaux et reconnaître un vrai incident.
- Comprendre un problème de réseau ou de pare-feu.
- Écrire clairement ce que vous savez et ce que vous ne savez pas encore.
- Lire l'anglais technique.
`,
  },
  {
    slug: "chef-de-projet-erp-loire",
    title: "Chef de projet ERP",
    role: "cabinet-recrutement-chef-de-projet-erp",
    region: "Auvergne-Rhône-Alpes",
    place: "Près de Saint-Étienne",
    employer: "Un groupe industriel",
    remote: "Non, poste sur place",
    studies: "Bac +4 ou +5 en informatique",
    posted: "2026-12-23",
    hint: "Un modèle commun, site par site",
    lede: "Un seul ERP pour tous les sites : vous construisez le modèle commun, puis vous l'installez site par site.",
    body: `
## Ce que vous ferez

- Définir avec les métiers une façon commune de travailler dans l'ERP.
- Préparer le déploiement sur chaque site, et tenir compte de ses particularités.
- Suivre le planning, le budget et les prestataires.
- Former les utilisateurs et rester à leurs côtés après le démarrage.

## Ce qu'il faut savoir faire

- Mener des projets ERP : vous avez au moins dix ans d'expérience.
- Connaître un ERP de l'industrie, comme SAP, Oracle, Dynamics ou Infor.
- Avoir déjà déployé un modèle commun sur plusieurs sites.
- Décider vite, et négocier.
- Travailler en anglais quand il le faut.

Quelques déplacements dans la région sont à prévoir.
`,
  },
];

export const OFFERS_META = {
  title: "Offres d'emploi tech · Développeur, SRE, cybersécurité · Azerit",
  desc: "Les postes tech que nous recrutons en ce moment, à Paris et en région : développeurs, SRE, cybersécurité, Microsoft 365, ERP. Une vraie personne vous répond.",
} as const;

// French adverts must be open to everyone: "H/F" on each
// its facts, on its page and in its JobPosting data, where Google wants the
// hours and the studies asked for
export const offerFacts = (o: Offer): [name: string, value: string][] => [
  ["Entreprise", o.employer],
  ["Lieu", o.place],
  ["Contrat", "CDI, temps plein"],
  ...(o.remote ? [["Télétravail", o.remote] as [string, string]] : []),
  ["Formation", o.studies],
];
export const offerName = (o: Offer) => `${o.title} (H/F)`;
export const offerTitle = (o: Offer) => `${o.title} H/F, ${o.city ?? "Loire"} · Azerit`;
export const offerDesc = (o: Offer) => `${o.employer} recrute en CDI, ${o.place.replace(/^P(?=rès)/, "p")}. ${o.lede}`;

// the open jobs by town, for their list and for the bar's menu
const town = (o: Offer) => o.place.replace("Près de ", "");
export const OFFERS_BY_TOWN: [town: string, offers: Offer[]][] = [...new Set(OFFERS.map(town))].map((t) => [
  t,
  OFFERS.filter((o) => town(o) === t),
]);
export const OFFER_GROUPS: MenuGroups = OFFERS_BY_TOWN.map(([t, offers]) => [
  t,
  offers.map((o) => [o.title, `/offres/${o.slug}`, o.hint]),
]);

import type { MenuGroups } from "../roleLinks";

// The articles the French bar's menu shows, a few words on each; the blog's
// index has them all. Apart from the articles' text, which only the blog loads.
export const BLOG_GROUPS: MenuGroups = [
  [
    "Recruter",
    [
      ["Un développeur", "/blog/comment-recruter-un-developpeur", "La méthode par le code"],
      ["Un développeur senior", "/blog/recruter-un-developpeur-senior", "Où le trouver, à quel prix"],
      ["Un CTO", "/blog/recruter-un-cto-startup", "Quand, quel profil, combien"],
      ["Un data engineer", "/blog/recruter-un-data-engineer", "Salaire, délais, méthode"],
      ["Un ingénieur IA", "/blog/recruter-un-ingenieur-ia", "Juger autre chose qu'une démo"],
      ["Un DevOps", "/blog/recruter-un-devops", "Fiche de poste, astreinte"],
      ["Un forward deployed engineer", "/blog/forward-deployed-engineer", "Le métier et les salaires"],
    ],
  ],
  [
    "Salaires et marché",
    [
      ["Salaires à Paris", "/blog/salaire-informatique-paris", "La grille par métier"],
      ["Transparence salariale", "/blog/transparence-salariale-offre-emploi", "Que mettre dans l'offre"],
      ["Offres tech en Île-de-France", "/blog/offres-emploi-tech-ile-de-france", "Salaires, technos, télétravail"],
    ],
  ],
  [
    "Méthode et budget",
    [
      ["Prix d'un cabinet", "/blog/prix-cabinet-recrutement-developpeur", "Ce que ça coûte vraiment"],
      ["Cabinets comparés", "/blog/cabinets-recrutement-tech-paris", "13 cabinets, prix et garanties"],
      ["Cabinets et IA", "/blog/cabinets-recrutement-ia", "Le classement de huit cabinets"],
      ["Délais de recrutement", "/blog/delai-recrutement-developpeur", "Étape par étape"],
      ["Chercher sur GitHub", "/blog/how-to-source-engineers-on-github", "Les requêtes à copier"],
      ["Comment nous lisons le code", "/cabinet-recrutement-code-github", "Ce qui compte, ce qui trompe"],
      ["GitHub ou LinkedIn", "/blog/github-vs-linkedin-for-hiring-engineers", "Qui on trouve où"],
    ],
  ],
];

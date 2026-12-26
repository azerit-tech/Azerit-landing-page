import type { Section } from "./sections";
import developpeur from "./salaires/developpeur";
import devops from "./salaires/devops";
import ingenieurIa from "./salaires/ingenieur-ia";
import dataEngineer from "./salaires/data-engineer";
import cybersecurite from "./salaires/cybersecurite";

// The salary pages, for someone who searches what a job pays ("salaire
// développeur", "salaire devops"): what the postings of the offers study show
// for that very job, by level and by what moves it, with the monthly net. One
// page per job, never two jobs together; the table of all jobs stays the
// blog's (salaire-informatique-paris). Written like a page by role, with the
// same rules on figures: a range rests on ten postings or more, or is not
// given.
const section: Section = {
  dir: "salaires",
  pages: [developpeur, devops, ingenieurIa, dataEngineer, cybersecurite],
  en: {
    title: "Tech Salaries in Paris in 2027, Role by Role · Azerit",
    desc: "What job postings in the Paris region show for each tech role: the range by level, what moves it, and the monthly net.",
    h1: ["Tech ", "salaries", " in Paris, role by role."],
    all: "All salaries",
  },
  fr: {
    title: "Salaires de la tech à Paris en 2027, métier par métier · Azerit",
    desc: "Ce que les offres d'emploi d'Île-de-France affichent pour chaque métier de la tech : la fourchette par niveau, ce qui la fait varier, et le net par mois.",
    h1: ["Les ", "salaires", " de la tech, métier par métier."],
    all: "Tous les salaires",
  },
};

export default section;

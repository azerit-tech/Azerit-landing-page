import type { Section } from "./sections";
import techLead from "./fiches-metier/tech-lead";
import staffEngineer from "./fiches-metier/staff-engineer";
import engineeringManager from "./fiches-metier/engineering-manager";
import vpEngineering from "./fiches-metier/vp-engineering";
import ingenieurQa from "./fiches-metier/ingenieur-qa";

// The job descriptions ("fiches métier"), for someone who searches a job
// title itself ("tech lead", "staff engineer"): what the job is, what sets it
// apart from the titles next to it, and what the postings of the offers study
// ask and pay for that very title. Only for a title no page by role
// (src/roles.ts) already tells: a second page on the same job would repeat
// the first. Written like a page by role, with the same rules on figures.
const section: Section = {
  dir: "fiches-metier",
  pages: [techLead, staffEngineer, engineeringManager, vpEngineering, ingenieurQa],
  en: {
    title: "Tech Job Descriptions in France: Roles and Salaries · Azerit",
    desc: "What each tech job title covers, what sets it apart from the titles next to it, and what job postings in the Paris region ask for and pay.",
    h1: ["Tech ", "job descriptions", "."],
    all: "All job descriptions",
  },
  fr: {
    title: "Fiches métier de la tech : rôles, missions et salaires · Azerit",
    desc: "Ce que recouvre chaque titre de la tech, ce qui le sépare des titres voisins, et ce que les offres d'Île-de-France demandent et paient.",
    h1: ["Les ", "fiches métier", " de la tech."],
    all: "Toutes les fiches métier",
  },
};

export default section;

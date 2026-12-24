import informatiqueParis from "./roles/cabinet-recrutement-informatique-paris";
import codeGithub from "./roles/cabinet-recrutement-code-github";
import developpeur from "./roles/cabinet-recrutement-developpeur";
import developpeurFullStack from "./roles/cabinet-recrutement-developpeur-full-stack";
import developpeurBackend from "./roles/cabinet-recrutement-developpeur-backend";
import devopsSre from "./roles/cabinet-recrutement-devops-sre";
import cto from "./roles/cabinet-recrutement-cto";
import dataEngineer from "./roles/cabinet-recrutement-data-engineer";
import ingenieurIa from "./roles/cabinet-recrutement-ingenieur-ia";
import ingenieurEmbarque from "./roles/cabinet-recrutement-ingenieur-embarque";
import foundingEngineer from "./roles/cabinet-recrutement-founding-engineer";
import cybersecurite from "./roles/cabinet-recrutement-cybersecurite";
import administrateurMicrosoft365 from "./roles/cabinet-recrutement-administrateur-microsoft-365";
import chefDeProjetErp from "./roles/cabinet-recrutement-chef-de-projet-erp";

// The pages by role, for the buyer who searches for a firm that recruits that
// very role ("cabinet de recrutement développeur"): one per kind of job we
// have recruited for (Azerit's base, Dec 2026), after the one that leads to
// them all and the one on how we read code. Each in French at /fr/<slug>, and
// in English at its own slug (src/roleLinks.ts) for a company abroad that
// hires in France: the same page, with what a foreign reader does not know
// (CDI, ESN, Apec) said in a few words (pages/Role). A figure is from our own searches,
// from the offers study on the blog, cut by role, or from a source named next
// to it; the price is the site's (src/fees.ts), never a delay of ours. `body` is written like a post
// (src/blog/Prose.tsx); the questions are plain text, on the page and in its
// FAQPage data (scripts/prerender.mjs). One file per role under roles/.
export type RoleText = {
  title: string;
  desc: string;
  h1: [before: string, em: string, after: string];
  lede: string;
  body: string;
  faq: [question: string, answer: string][];
};

export type Role = { slug: string; fr: RoleText; en: RoleText };

export const ROLES: Role[] = [
  informatiqueParis,
  codeGithub,
  developpeur,
  developpeurFullStack,
  developpeurBackend,
  devopsSre,
  cto,
  dataEngineer,
  ingenieurIa,
  ingenieurEmbarque,
  foundingEngineer,
  cybersecurite,
  administrateurMicrosoft365,
  chefDeProjetErp,
];

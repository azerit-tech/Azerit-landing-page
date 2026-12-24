import type { Lang } from "./lang";

// what a menu of the bar shows: columns, each a title and its links
export type MenuGroups = [title: string, links: [name: string, path: string, hint: string][]][];

// A page by role (src/roles.ts) has a slug per language. The French one names
// its file and stands for the role everywhere, in a link's path too; the
// English one is here, with the words English buyers type (Google Trends,
// 2026-12-24): "recruitment agency", and "IT" before "tech". href()
// (src/lang.ts) turns either into the page's address in each language.
export const ROLE_EN_SLUGS: Record<string, string> = {
  "cabinet-recrutement-informatique-paris": "it-recruitment-agency-paris",
  "cabinet-recrutement-code-github": "recruitment-agency-github-code",
  "cabinet-recrutement-developpeur": "developer-recruitment-agency",
  "cabinet-recrutement-developpeur-full-stack": "full-stack-developer-recruitment-agency",
  "cabinet-recrutement-developpeur-backend": "backend-developer-recruitment-agency",
  "cabinet-recrutement-devops-sre": "devops-sre-recruitment-agency",
  "cabinet-recrutement-cto": "cto-recruitment-agency",
  "cabinet-recrutement-data-engineer": "data-engineer-recruitment-agency",
  "cabinet-recrutement-ingenieur-ia": "ai-engineer-recruitment-agency",
  "cabinet-recrutement-ingenieur-embarque": "embedded-engineer-recruitment-agency",
  "cabinet-recrutement-founding-engineer": "founding-engineer-recruitment-agency",
  "cabinet-recrutement-cybersecurite": "cybersecurity-recruitment-agency",
  "cabinet-recrutement-administrateur-microsoft-365": "microsoft-365-administrator-recruitment-agency",
  "cabinet-recrutement-chef-de-projet-erp": "erp-project-manager-recruitment-agency",
};

// The pages by role, by family: the bar's menu shows the families, each role
// with a few words on it; the home lists the names in one line. Apart from
// the pages' text, which only their own route loads.
const FR: MenuGroups = [
  [
    "Développement",
    [
      ["Développeur et lead dev", "/cabinet-recrutement-developpeur", "Pour construire le produit"],
      ["Full-stack", "/cabinet-recrutement-developpeur-full-stack", "De l'écran à la base"],
      ["Backend", "/cabinet-recrutement-developpeur-backend", "API, données, charge"],
      ["Embarqué", "/cabinet-recrutement-ingenieur-embarque", "C, C++, Linux"],
    ],
  ],
  [
    "Data et IA",
    [
      ["Data engineer", "/cabinet-recrutement-data-engineer", "Pipelines et entrepôts"],
      ["Ingénieur IA", "/cabinet-recrutement-ingenieur-ia", "LLM, agents, modèles"],
    ],
  ],
  [
    "Infra et sécurité",
    [
      ["DevOps et SRE", "/cabinet-recrutement-devops-sre", "Cloud, Kubernetes, Terraform"],
      ["Cybersécurité", "/cabinet-recrutement-cybersecurite", "Alertes, incidents, audits"],
      ["Microsoft 365", "/cabinet-recrutement-administrateur-microsoft-365", "Messagerie, Teams, accès"],
    ],
  ],
  [
    "Direction et projet",
    [
      ["CTO", "/cabinet-recrutement-cto", "Le premier ou le suivant"],
      ["Founding engineer", "/cabinet-recrutement-founding-engineer", "Le premier ingénieur"],
      ["Chef de projet ERP", "/cabinet-recrutement-chef-de-projet-erp", "SAP, Oracle, Dynamics"],
    ],
  ],
];

const EN: MenuGroups = [
  [
    "Development",
    [
      ["Developer and lead dev", "/cabinet-recrutement-developpeur", "To build the product"],
      ["Full-stack", "/cabinet-recrutement-developpeur-full-stack", "From the screen to the database"],
      ["Backend", "/cabinet-recrutement-developpeur-backend", "APIs, data, load"],
      ["Embedded", "/cabinet-recrutement-ingenieur-embarque", "C, C++, Linux"],
    ],
  ],
  [
    "Data and AI",
    [
      ["Data engineer", "/cabinet-recrutement-data-engineer", "Pipelines and warehouses"],
      ["AI engineer", "/cabinet-recrutement-ingenieur-ia", "LLMs, agents, models"],
    ],
  ],
  [
    "Infra and security",
    [
      ["DevOps and SRE", "/cabinet-recrutement-devops-sre", "Cloud, Kubernetes, Terraform"],
      ["Cybersecurity", "/cabinet-recrutement-cybersecurite", "Alerts, incidents, audits"],
      ["Microsoft 365", "/cabinet-recrutement-administrateur-microsoft-365", "Email, Teams, access"],
    ],
  ],
  [
    "Leadership and projects",
    [
      ["CTO", "/cabinet-recrutement-cto", "The first one or the next"],
      ["Founding engineer", "/cabinet-recrutement-founding-engineer", "The first engineer"],
      ["ERP project manager", "/cabinet-recrutement-chef-de-projet-erp", "SAP, Oracle, Dynamics"],
    ],
  ],
];

export const ROLE_GROUPS: Record<Lang, MenuGroups> = { en: EN, fr: FR };

const links = (groups: MenuGroups) => groups.flatMap(([, roles]) => roles.map(([name, path]): [string, string] => [name, path]));
export const ROLE_LINKS: Record<Lang, [name: string, path: string][]> = { en: links(EN), fr: links(FR) };

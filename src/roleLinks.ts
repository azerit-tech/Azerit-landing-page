// what a menu of the bar shows: columns, each a title and its links
export type MenuGroups = [title: string, links: [name: string, path: string, hint: string][]][];

// The pages by role (src/roles.ts), by family: the bar's menu shows the
// families, each role with a few words on it; the French home lists the
// names in one line. Apart from the pages' text, which only their own route
// loads.
export const ROLE_GROUPS: MenuGroups = [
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

export const ROLE_LINKS = ROLE_GROUPS.flatMap(([, roles]) => roles.map(([name, path]): [string, string] => [name, path]));

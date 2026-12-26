// The site's sections: a set of pages under a folder named in each language,
// with their list at the folder's root. /fr/fiches-metier/<slug> and
// /job-descriptions/<slug>, /fr/salaires/<slug> and /salaries/<slug>.
//
// A section is known by its French folder, and a page by its French slug:
// together they name the page's file (src/<folder>/<slug>.ts) and stand for it
// in a link's path ("/fiches-metier/tech-lead", "/salaires/developpeur").
// href() (src/lang.ts) turns that path into the page's address in each
// language, with the folder's English name and the slug's English one, given
// here when it differs.
//
// A new section: its line here, its pages and its words in src/<folder>.ts,
// and that file's name in src/sections.ts. Routes, prerendered files,
// sitemap, breadcrumb and footer link follow.
export const SECTION_LINKS = {
  "fiches-metier": {
    en: "job-descriptions",
    name: { en: "Job descriptions", fr: "Fiches métier" },
    slugs: { "ingenieur-qa": "qa-engineer" },
  },
  salaires: {
    en: "salaries",
    name: { en: "Salaries", fr: "Salaires" },
    slugs: { developpeur: "developer", cybersecurite: "cybersecurity", "ingenieur-ia": "ai-engineer" },
  },
} as const;

export type SectionDir = keyof typeof SECTION_LINKS;

export const SECTION_DIRS = Object.keys(SECTION_LINKS) as SectionDir[];

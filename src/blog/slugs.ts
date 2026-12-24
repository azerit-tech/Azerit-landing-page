import type { Lang } from "../lang";

// A post's file and its French URL are named after its slug. The posts written
// for French searches have a French slug: their English version gets its own
// slug here, so no page sits at an address in the other language. href()
// (src/lang.ts) turns /blog/<slug> into the right one for each language, and
// the build keeps a redirect file at each former English URL
// (scripts/prerender.mjs).
export const EN_SLUGS: Record<string, string> = {
  "comment-recruter-un-developpeur": "how-to-hire-a-developer",
  "prix-cabinet-recrutement-developpeur": "recruitment-agency-fees-for-developers",
  "recruter-un-developpeur-senior": "hiring-a-senior-developer",
  "recruter-un-cto-startup": "hiring-a-cto-for-your-startup",
  "delai-recrutement-developpeur": "how-long-to-hire-a-developer",
  "recruter-un-data-engineer": "hiring-a-data-engineer",
  "offres-emploi-tech-ile-de-france": "tech-job-postings-paris-region",
  "salaire-informatique-paris": "tech-salaries-paris",
  "transparence-salariale-offre-emploi": "pay-transparency-france-job-postings",
  "forward-deployed-engineer": "hiring-a-forward-deployed-engineer",
  "recruter-un-ingenieur-ia": "hiring-an-ai-engineer",
  "recruter-un-devops": "hiring-a-devops-engineer",
  "cabinets-recrutement-tech-paris": "tech-recruitment-agencies-paris",
  "cabinets-recrutement-ia": "ai-recruitment-agencies-france",
};

// a page's slug in the given language, from either of its slugs: a post's,
// or a role's with the roles' table (src/roleLinks.ts)
export function slugIn(lang: Lang, slug: string, en = EN_SLUGS) {
  const id = Object.keys(en).find((k) => en[k] === slug) ?? slug;
  return lang === "en" ? (en[id] ?? id) : id;
}

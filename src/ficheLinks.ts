// The job descriptions (src/fiches.ts) have a section of their own, named in
// each language: /fr/fiches-metier/<slug> and /job-descriptions/<slug>, with
// its list at the section's root. A fiche's French slug names its file and
// stands for it in a link's path ("/fiches-metier/tech-lead"); its English
// one is here when it differs. href() (src/lang.ts) turns either into the
// page's address in each language.
export const FICHES_DIR = { en: "job-descriptions", fr: "fiches-metier" } as const;

export const FICHE_EN_SLUGS: Record<string, string> = {
  "ingenieur-qa": "qa-engineer",
};

import { href, type Lang } from "../lang";

// The blog's own words and paths. The language itself (which one a URL is in,
// the browser's pick, links that stay in it) belongs to the whole site: see
// src/lang.ts.
export type { Lang };

// "/blog/", "/blog/<slug>", "/blog/?category=<id>" in the given language
export function blogPath(lang: Lang, rest = "") {
  return href(lang, `/blog/${rest}`);
}

export const UI = {
  en: {
    // the index's title, in three pieces: before, the word set in teal italic, after
    heading: ["Hiring engineers from their ", "code", "."],
    back: "← Blog",
    all: "All",
    categories: "Topics",
    readNext: "Read next",
    minRead: "min read",
    by: "By",
    sources: "Sources",
    empty: "No posts in this topic yet.",
    // the final call, the link of the band that ends every blog page (PageEnd)
    boxTitle: "Find the engineers who have already built it",
  },
  fr: {
    heading: ["Recruter des ingénieurs sur leur ", "code", "."],
    back: "← Blog",
    all: "Tous",
    categories: "Rubriques",
    readNext: "À lire aussi",
    minRead: "min de lecture",
    by: "Par",
    sources: "Sources",
    empty: "Pas encore d'article dans cette rubrique.",
    boxTitle: "Trouvez les ingénieurs qui l'ont déjà construit",
  },
} as const;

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
    back: "Blog",
    all: "All",
    contents: "Contents",
    categories: "Topics",
    readNext: "Read next",
    minRead: "min read",
    by: "By",
    sources: "Sources",
    empty: "No posts in this topic yet.",
  },
  fr: {
    heading: ["Recruter des ingénieurs sur leur ", "code", "."],
    back: "Blog",
    all: "Tous",
    contents: "Sommaire",
    categories: "Rubriques",
    readNext: "À lire aussi",
    minRead: "min de lecture",
    by: "Par",
    sources: "Sources",
    empty: "Pas encore d'article dans cette rubrique.",
  },
} as const;

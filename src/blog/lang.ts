import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// The blog is bilingual: each post exists in English, under /blog/, and in
// French, under /fr/blog/. Each version has its own URL so search engines
// index both (they read one language per URL). No switch on the page: the
// reader's browser picks the version (see useLang). The rest of the site
// stays English.
export type Lang = "en" | "fr";

export function langOf(pathname: string): Lang {
  return pathname.startsWith("/fr/") ? "fr" : "en";
}

// "/blog/", "/blog/<slug>", "/blog/?category=<id>" in the given language
export function blogPath(lang: Lang, rest = "") {
  return `${lang === "fr" ? "/fr" : ""}/blog/${rest}`;
}

// the same page in the other language
export function switchPath(pathname: string, to: Lang) {
  const bare = pathname.replace(/^\/fr(?=\/)/, "");
  return to === "fr" ? `/fr${bare}` : bare;
}

function browserPrefersFr() {
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  // the first of the two we publish wins, so "de, fr" reads French and "en, fr" English
  const first = langs.find((l) => /^(en|fr)\b/i.test(l ?? ""));
  return !!first?.toLowerCase().startsWith("fr");
}

export function useLang() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const lang = langOf(pathname);

  // French browsers land on the French version. Nothing ever leaves a
  // French URL: crawlers browse in English, so they must stay on whichever
  // URL they asked for, or the French pages would never be indexed.
  useEffect(() => {
    if (lang === "en" && browserPrefersFr()) {
      navigate(switchPath(pathname, "fr") + search, { replace: true });
    }
  }, [pathname]);

  useEffect(() => {
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = "en";
    };
  }, [lang]);

  return lang;
}

export const UI = {
  en: {
    // the index's title, in three pieces: before, the word set in teal italic, after
    heading: ["Hiring engineers from their ", "code", "."],
    back: "← Blog",
    all: "All",
    categories: "Rubriques",
    readNext: "Read next",
    minRead: "min read",
    by: "By",
    sources: "Sources",
    empty: "No posts in this rubrique yet.",
    boxTitle: "Find the engineers who have already built it",
    boxText:
      "Azerit reads GitHub for the developers who have shipped what you're hiring for, and sends you the one who fits: skills proven by their code, a verified email, and a first message written about their own work.",
    ctaTry: "Find My Engineer",
    ctaDemo: "book a call",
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
    boxText:
      "Azerit lit GitHub pour trouver les développeurs qui ont déjà livré ce que vous recrutez, et vous envoie celui qui correspond : des compétences prouvées par son code, un email vérifié, et un premier message écrit sur son propre travail.",
    ctaTry: "Trouver mon ingénieur",
    ctaDemo: "réserver un appel",
  },
} as const;

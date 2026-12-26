import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { slugIn } from "./blog/slugs";
import { ROLE_EN_SLUGS } from "./roleLinks";
import { SECTION_DIRS, SECTION_LINKS, type SectionDir } from "./sectionLinks";

// The site is bilingual: every page exists in English at its own URL ("/",
// "/about", "/blog/<slug>") and in French under /fr ("/fr/", "/fr/about",
// "/fr/blog/<slug>"; an article may have its own slug in each language,
// see src/blog/slugs.ts, and a page by role always has, see
// src/roleLinks.ts; a section's folder has a name per language, see
// src/sectionLinks.ts), but for the open jobs, in French only (src/offers.ts).
// Each version has its own URL so search engines index
// both (they read one language per URL). No switch on the page: the
// visitor's browser picks the version (see useLang), and every internal link
// stays in the page's language (see href).
export type Lang = "en" | "fr";

// Legal texts are not translated without validation: these pages have one
// URL, in English, with the English bar and footer, and never redirect.
const ENGLISH_ONLY = ["/legal", "/terms"];

// a section under either of its folder's names: its root, with or without its
// last slash, or one of its pages
const SECTION_PATH = new RegExp(
  `^/(${SECTION_DIRS.flatMap((dir) => [dir, SECTION_LINKS[dir].en]).join("|")})(?:/([^/?#]*))?(?=[?#]|$)`
);

// "/fr" and "/fr/" are the French home
export function langOf(pathname: string): Lang {
  return /^\/fr(\/|$)/.test(pathname) ? "fr" : "en";
}

// An internal link in the given language: href("fr", "/about") is
// "/fr/about", href("fr", "/") is "/fr/". Write the English path, with its
// query or hash if it has one; a post, a role's page or a section's page by
// either of its slugs.
export function href(lang: Lang, path: string) {
  path = path
    .replace(/^\/blog\/([^/?#]+)/, (_, slug: string) => `/blog/${slugIn(lang, slug)}`)
    .replace(SECTION_PATH, (_, folder: string, slug?: string) => {
      const dir = SECTION_DIRS.find((d) => d === folder || SECTION_LINKS[d].en === folder) as SectionDir;
      const page = slug === undefined ? "" : `/${slugIn(lang, slug, SECTION_LINKS[dir].slugs)}`;
      return `/${lang === "fr" ? dir : SECTION_LINKS[dir].en}${page}`;
    })
    .replace(/^\/([^/?#]+)/, (_, slug: string) => `/${slugIn(lang, slug, ROLE_EN_SLUGS)}`);
  if (lang === "en" || ENGLISH_ONLY.includes(path.split(/[?#]/)[0])) return path;
  return path === "/" ? "/fr/" : `/fr${path}`;
}

// the same page in the other language
export function switchPath(pathname: string, to: Lang) {
  return href(to, pathname.replace(/^\/fr(?=\/|$)/, "") || "/");
}

function browserPrefersFr() {
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  // the first of the two we publish wins, so "de, fr" reads French and "en, fr" English
  const first = langs.find((l) => /^(en|fr)\b/i.test(l ?? ""));
  return !!first?.toLowerCase().startsWith("fr");
}

// The language of the page being shown, for every bilingual page to call.
export function useLang() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const lang = langOf(pathname);

  // French browsers land on the French version. Nothing ever leaves a
  // French URL: crawlers browse in English, so they must stay on whichever
  // URL they asked for, or the French pages would never be indexed.
  useEffect(() => {
    if (lang === "en" && browserPrefersFr()) {
      const to = switchPath(pathname, "fr");
      if (to !== pathname) navigate(to + search, { replace: true });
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

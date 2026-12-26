import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { slugIn } from "./blog/slugs";
import { ROLE_EN_SLUGS } from "./roleLinks";
import { FICHES_DIR, FICHE_EN_SLUGS } from "./ficheLinks";

// The site is bilingual: every page exists in English at its own URL ("/",
// "/about", "/blog/<slug>") and in French under /fr ("/fr/", "/fr/about",
// "/fr/blog/<slug>"; an article may have its own slug in each language,
// see src/blog/slugs.ts, and a page by role always has, see
// src/roleLinks.ts; the job descriptions' section has a name per language,
// see src/ficheLinks.ts), but for the open jobs, in French only (src/offers.ts).
// Each version has its own URL so search engines index
// both (they read one language per URL). No switch on the page: the
// visitor's browser picks the version (see useLang), and every internal link
// stays in the page's language (see href).
export type Lang = "en" | "fr";

// Legal texts are not translated without validation: these pages have one
// URL, in English, with the English bar and footer, and never redirect.
const ENGLISH_ONLY = ["/legal", "/terms"];

// the job descriptions' section, under either of its names: its root, with or
// without its last slash, or one of its pages
const FICHES_PATH = new RegExp(`^/(?:${FICHES_DIR.en}|${FICHES_DIR.fr})(?:/([^/?#]*))?(?=[?#]|$)`);

// "/fr" and "/fr/" are the French home
export function langOf(pathname: string): Lang {
  return /^\/fr(\/|$)/.test(pathname) ? "fr" : "en";
}

// An internal link in the given language: href("fr", "/about") is
// "/fr/about", href("fr", "/") is "/fr/". Write the English path, with its
// query or hash if it has one; a post, a role's page or a job description by
// either of its slugs.
export function href(lang: Lang, path: string) {
  path = path
    .replace(/^\/blog\/([^/?#]+)/, (_, slug: string) => `/blog/${slugIn(lang, slug)}`)
    .replace(FICHES_PATH, (_, slug?: string) => `/${FICHES_DIR[lang]}${slug === undefined ? "" : `/${slugIn(lang, slug, FICHE_EN_SLUGS)}`}`)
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

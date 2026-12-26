import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { Routes, Route } from "react-router-dom";
import { App } from "./App";
import { Try } from "./pages/Try";
import { Legal } from "./pages/Legal";
import { Terms } from "./pages/Terms";
import { Pricing } from "./pages/Pricing";
import { About } from "./pages/About";
import { Engineers } from "./pages/Engineers";
import { Blog } from "./pages/Blog";
import { BlogPost } from "./pages/BlogPost";
import { Role } from "./pages/Role";
import { SectionList } from "./pages/SectionList";
import { SectionPage } from "./pages/SectionPage";
import { Offers } from "./pages/Offers";
import { Offer } from "./pages/Offer";
import { Prose } from "./blog/Prose";
import { POSTS } from "./blog/posts";
import { EN_SLUGS } from "./blog/slugs";
import { COMPANY_LINKEDIN, FOUNDERS } from "./links";
import { BLOG_META, HOME_FR, HOME_TITLE, PAGES, PAGES_FR, SITE_URL, postTitle } from "./meta";
import { href, langOf, type Lang } from "./lang";
import { FAQ } from "./faq";
import { ROLES } from "./roles";
import { SECTIONS } from "./sections";
import { SECTION_LINKS } from "./sectionLinks";
import { OFFERS, OFFERS_META, offerDesc, offerTitle } from "./offers";

// prerender.mjs reads the post list to emit one file per article, the pages'
// titles and descriptions to write into each file's <head>, and where a
// page's French twin lives
export { POSTS, ROLES, SECTIONS, SECTION_LINKS, OFFERS, OFFERS_META, offerDesc, offerTitle, EN_SLUGS, COMPANY_LINKEDIN, FOUNDERS, BLOG_META, HOME_FR, HOME_TITLE, PAGES, PAGES_FR, SITE_URL, postTitle, href };

// the words of a piece of copy, without its markup
function text(node: React.ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(text).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return text(node.props.children);
  return "";
}

// the home's questions and answers as plain text, for its FAQPage data
export function faqText(lang: Lang) {
  return FAQ[lang].items.map(({ q, a }) => ({ q, a: text(a).replace(/\s+/g, " ").trim() }));
}

// a job's text as plain HTML, for its JobPosting data
export function offerHtml(body: string) {
  return renderToString(<Prose source={body} lang="fr" />);
}

// Built with `vite build --ssr`, then invoked by scripts/prerender.mjs to
// bake each route's markup into a static HTML file so crawlers that don't
// execute JavaScript still see the content — and so GitHub Pages serves
// these routes with HTTP 200 instead of the 404 fallback.
//
// Only the home ("/" and its French twin "/fr/") hydrates in main.tsx, so
// only it must match the client tree exactly. Other routes are rendered directly (their components are lazy in
// App, which renderToString would output as an empty Suspense fallback);
// the client discards that markup and renders fresh.
export function render(path: string): string {
  if (path === "/" || path === "/fr/") {
    return renderToString(
      <React.StrictMode>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </React.StrictMode>
    );
  }
  // the blog, in English under /blog/ and in French under /fr/blog/: the
  // pages read their language from the URL and the slug from the route
  if (/^(\/fr)?\/blog\//.test(path)) {
    return renderToString(
      <StaticRouter location={path}>
        <Routes>
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/fr/blog" element={<Blog />} />
          <Route path="/fr/blog/:slug" element={<BlogPost />} />
        </Routes>
      </StaticRouter>
    );
  }
  // the open jobs and their list
  if (/^\/fr\/offres(\/|$)/.test(path)) {
    return renderToString(
      <StaticRouter location={path}>
        <Routes>
          <Route path="/fr/offres" element={<Offers />} />
          <Route path="/fr/offres/:slug" element={<Offer />} />
        </Routes>
      </StaticRouter>
    );
  }
  // a section's list and pages, under its folder in each language
  const section = SECTIONS.find((s) => path.startsWith(href(langOf(path), `/${s.dir}/`)));
  if (section) {
    const { dir } = section;
    return renderToString(
      <StaticRouter location={path}>
        <Routes>
          <Route path={`/${SECTION_LINKS[dir].en}`} element={<SectionList dir={dir} />} />
          <Route path={`/${SECTION_LINKS[dir].en}/:slug`} element={<SectionPage dir={dir} />} />
          <Route path={`/fr/${dir}`} element={<SectionList dir={dir} />} />
          <Route path={`/fr/${dir}/:slug`} element={<SectionPage dir={dir} />} />
        </Routes>
      </StaticRouter>
    );
  }
  // the pages by role read their slug from the route too
  if (ROLES.some((r) => path === href(langOf(path), `/${r.slug}`))) {
    return renderToString(
      <StaticRouter location={path}>
        <Routes>
          <Route path="/:slug" element={<Role />} />
          <Route path="/fr/:slug" element={<Role />} />
        </Routes>
      </StaticRouter>
    );
  }
  const page = {
    "/try": <Try />,
    "/legal": <Legal />,
    "/terms": <Terms />,
    "/pricing": <Pricing />,
    "/about": <About />,
    "/engineers": <Engineers />,
    // the French pages are the same components: they read their language
    // from the URL (src/lang.ts)
  }[path.replace(/^\/fr(?=\/)/, "")];
  if (!page) throw new Error(`No prerender component for route ${path}`);
  return renderToString(<StaticRouter location={path}>{page}</StaticRouter>);
}

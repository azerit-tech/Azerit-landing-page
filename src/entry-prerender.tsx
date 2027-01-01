import React from "react";
import { renderToString } from "react-dom/server";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router";
import { App } from "./App";
import { Prose } from "./blog/Prose";
import { POSTS } from "./blog/posts";
import { PICTURE, artOf, pictureOf } from "./blog/art";
import { EN_SLUGS } from "./blog/slugs";
import { COMPANY_LINKEDIN, FOUNDERS } from "./links";
import { BLOG_META, HOME_FR, HOME_TITLE, PAGES, PAGES_FR, SITE_URL, postTitle } from "./meta";
import { href, type Lang } from "./lang";
import { FAQ } from "./faq";
import { ROLES } from "./roles";
import { SECTIONS } from "./sections";
import { SECTION_LINKS } from "./sectionLinks";
import { OFFERS, OFFERS_META, offerDesc, offerFacts, offerTitle } from "./offers";

// prerender.mjs reads the post list to emit one file per article, the pages'
// titles and descriptions to write into each file's <head>, and where a
// page's French twin lives
export { POSTS, PICTURE, artOf, pictureOf, ROLES, SECTIONS, SECTION_LINKS, OFFERS, OFFERS_META, offerDesc, offerFacts, offerTitle, EN_SLUGS, COMPANY_LINKEDIN, FOUNDERS, BLOG_META, HOME_FR, HOME_TITLE, PAGES, PAGES_FR, SITE_URL, postTitle, href };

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
// The same tree as main.tsx, which hydrates it: the page shown before the
// code arrives stays on screen. `prerenderToNodeStream` waits for App's lazy
// pages, which renderToString would leave empty; no chunk size, or React would
// put a long page in a hidden block that only a script can show.
export async function render(path: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <React.StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
    { progressiveChunkSize: Infinity }
  );
  let html = "";
  for await (const chunk of prelude) html += chunk;
  return html;
}

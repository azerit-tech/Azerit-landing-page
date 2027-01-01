// Injects server-rendered markup into static HTML files, one per route, and
// writes the sitemap. Runs after `vite build` (client) and `vite build --ssr`
// (dist-ssr).
//
// GitHub Pages resolves /try to try.html (no redirect), so each route gets
// a real file served with HTTP 200 — required for search engines to index
// anything beyond "/". 404.html (copied from index.html in CI) keeps
// handling genuinely unknown paths.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, rmSync, mkdirSync } from "node:fs";
import {
  render,
  POSTS,
  PICTURE,
  artOf,
  pictureOf,
  ROLES,
  SECTIONS,
  SECTION_LINKS,
  OFFERS,
  OFFERS_META,
  offerDesc,
  offerFacts,
  offerHtml,
  offerTitle,
  EN_SLUGS,
  COMPANY_LINKEDIN,
  FOUNDERS,
  BLOG_META,
  HOME_FR,
  HOME_TITLE,
  PAGES,
  PAGES_FR,
  SITE_URL,
  postTitle,
  href,
  faqText,
} from "../dist-ssr/entry-prerender.js";

// The day files were last committed: the sitemap's lastmod and the posts'
// dateModified. CI checks out the whole history for it (deploy.yml).
function lastCommit(...paths) {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", ...paths], { encoding: "utf8" }).trim() || undefined;
  } catch {
    return undefined;
  }
}
const latest = (...dates) => dates.filter(Boolean).sort().at(-1);

const LOCALE = { en: "en_US", fr: "fr_FR" };
// "/blog/" or a post's URL in the given language, with its slug in that language (src/lang.ts)
const blogPath = (lang, slug = "") => href(lang, `/blog/${slug}`);
// a section's list or one of its pages (src/sectionLinks.ts), written with its French folder and slug
const sectionPath = (dir, slug = "") => `/${dir}/${slug}`;
// a page and its French twin under /fr (src/lang.ts; the home's is "/fr/", a
// directory index; a role's page has a slug per language)
const twins = (path) => ({ en: href("en", path), fr: href("fr", path) });

// the pages, each with the files whose last commit dates it
const SOURCES = {
  "/": ["src/pages/Landing.tsx", "src/components"],
  "/try": ["src/pages/Try.tsx"],
  "/pricing": ["src/pages/Pricing.tsx"],
  "/about": ["src/pages/About.tsx", "src/components/Founders.tsx"],
  "/engineers": ["src/pages/Engineers.tsx"],
  "/legal": ["src/pages/Legal.tsx"],
  "/terms": ["src/pages/Terms.tsx"],
};

const posts = POSTS.map((post) => ({
  post,
  modified: latest(post.date, lastCommit(`src/blog/posts/${post.slug}.ts`)),
}));

for (const { slug } of POSTS) {
  if (!artOf(slug) || !existsSync(`public${pictureOf(slug)}`)) {
    throw new Error(`No illustration for the post ${slug}: see src/blog/art.ts`);
  }
}

const ROUTES = [
  { path: "/", out: "index.html", lang: "en", alternates: twins("/"), lastmod: lastCommit(...SOURCES["/"]) },
  ...Object.entries(PAGES).map(([path, { title, desc }]) => ({
    path,
    out: `${path.slice(1)}.html`,
    title,
    desc,
    lang: "en",
    // legal and terms have no French twin
    alternates: PAGES_FR[path] && twins(path),
    lastmod: lastCommit(...SOURCES[path]),
  })),
  // the same pages in French, under fr/
  { path: "/fr/", out: "fr/index.html", ...HOME_FR, lang: "fr", alternates: twins("/"), lastmod: lastCommit(...SOURCES["/"]) },
  ...Object.entries(PAGES_FR).map(([path, { title, desc }]) => ({
    path: href("fr", path),
    out: `fr${path}.html`,
    title,
    desc,
    lang: "fr",
    alternates: twins(path),
    lastmod: lastCommit(...SOURCES[path]),
  })),
  // the pages by role, once per language (src/roles.ts)
  ...ROLES.flatMap((role) =>
    ["en", "fr"].map((lang) => ({
      path: href(lang, `/${role.slug}`),
      out: `${href(lang, `/${role.slug}`).slice(1)}.html`,
      title: role[lang].title,
      desc: role[lang].desc,
      lang,
      alternates: twins(`/${role.slug}`),
      lastmod: lastCommit(`src/roles/${role.slug}.ts`),
      role,
    }))
  ),
  // the sections (src/sections.ts): each one's list and pages, once per
  // language; the list is a directory index, like the blog's
  ...SECTIONS.flatMap(({ dir, pages, ...words }) => [
    ...["en", "fr"].map((lang) => ({
      path: href(lang, sectionPath(dir)),
      out: `${href(lang, sectionPath(dir)).slice(1)}index.html`,
      title: words[lang].title,
      desc: words[lang].desc,
      lang,
      alternates: twins(sectionPath(dir)),
      lastmod: lastCommit(`src/${dir}.ts`, `src/${dir}`),
    })),
    ...pages.flatMap((page) =>
      ["en", "fr"].map((lang) => ({
        path: href(lang, sectionPath(dir, page.slug)),
        out: `${href(lang, sectionPath(dir, page.slug)).slice(1)}.html`,
        title: page[lang].title,
        desc: page[lang].desc,
        lang,
        alternates: twins(sectionPath(dir, page.slug)),
        lastmod: lastCommit(`src/${dir}/${page.slug}.ts`),
        role: page,
        list: { name: SECTION_LINKS[dir].name[lang], path: href(lang, sectionPath(dir)) },
      }))
    ),
  ]),
  // the open jobs and their list, in French only (src/offers.ts)
  { path: href("fr", "/offres"), out: "fr/offres.html", ...OFFERS_META, lang: "fr", lastmod: lastCommit("src/offers.ts") },
  ...OFFERS.map((offer) => ({
    path: href("fr", `/offres/${offer.slug}`),
    out: `fr/offres/${offer.slug}.html`,
    title: offerTitle(offer),
    desc: offerDesc(offer),
    lang: "fr",
    lastmod: lastCommit("src/offers.ts"),
    offer,
  })),
  // the blog, once per language. The front pages are directory indexes, not
  // blog.html: the posts live under blog/, and a blog.html next to a blog/
  // folder is ambiguous for GitHub Pages
  ...["en", "fr"].map((lang) => ({
    path: blogPath(lang),
    out: `${blogPath(lang).slice(1)}index.html`,
    ...BLOG_META[lang],
    lang,
    alternates: { en: blogPath("en"), fr: blogPath("fr") },
    lastmod: latest(...posts.map((p) => p.modified)),
    blog: true,
  })),
  ...posts.flatMap(({ post, modified }) =>
    ["en", "fr"].map((lang) => ({
      path: blogPath(lang, post.slug),
      out: `${blogPath(lang, post.slug).slice(1)}.html`,
      title: postTitle(post[lang].title),
      desc: post[lang].description,
      lang,
      alternates: { en: blogPath("en", post.slug), fr: blogPath("fr", post.slug) },
      lastmod: modified,
      post,
    }))
  ),
];

// Former URLs, each with where it now lives. Azerit used to ship a
// lead-generation product alongside sourcing, on its own page; both product
// URLs now fold into "/". The posts with a French slug used to serve their
// English version at /blog/<French slug>; it now has its own (src/blog/slugs.ts).
// GitHub Pages can't return a 301, so each old path keeps a file whose only job
// is to send visitors and crawlers on — canonical + meta-refresh is what Google
// reads as a redirect here. No robots noindex on these: Google obeys it over
// the refresh and drops the URL ("Excluded by noindex") instead of folding it
// into the new one.
const REDIRECTS = [
  ["/prospection", "/"],
  ["/hiring", "/"],
  ...Object.keys(EN_SLUGS).map((slug) => [`/blog/${slug}`, blogPath("en", slug)]),
];

// ---- structured data ----

const ORG_ID = `${SITE_URL}/#organization`;
const personId = (name) => `${SITE_URL}/about#${name.toLowerCase().replace(/\s+/g, "-")}`;

// the site's descriptions, in the page's language
const SITE_DESC = {
  en: "Azerit recruits engineers from their code: it finds on GitHub the developers who have already built what you are hiring for, reads their work, reaches out, and sends you the one who fits.",
  fr: "Azerit recrute vos ingénieurs logiciels à Paris et en Île-de-France. Nous cherchons sur GitHub les développeurs qui ont déjà construit ce que vous recrutez, lisons leur code et vous présentons celui qui correspond. Honoraires au succès.",
};
const SERVICE_TYPE = {
  en: "Software engineer recruitment",
  fr: "Recrutement d'ingénieurs logiciels",
};
const OFFER_DESC = {
  en: "20% of the gross annual salary, half of it at the end of the trial period. No hire, no fee.",
  fr: "20 % du salaire brut annuel, dont la moitié à la fin de la période d'essai. Sans embauche, rien à payer.",
};

// on every page: who publishes the site, and what the product is
const siteGraph = (lang) => [
  {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Azerit",
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.png`, width: 192, height: 192 },
    description: SITE_DESC[lang],
    sameAs: [COMPANY_LINKEDIN],
    founder: FOUNDERS.map((f) => ({ "@id": personId(f.name) })),
  },
  ...FOUNDERS.map((f) => ({
    "@type": "Person",
    "@id": personId(f.name),
    name: f.name,
    url: `${SITE_URL}/about`,
    sameAs: [f.linkedin],
    worksFor: { "@id": ORG_ID },
  })),
  {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Azerit",
    url: `${SITE_URL}/`,
    inLanguage: ["en", "fr"],
    publisher: { "@id": ORG_ID },
  },
  {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#service`,
    name: "Azerit",
    url: `${SITE_URL}/`,
    description: SITE_DESC[lang],
    serviceType: SERVICE_TYPE[lang],
    areaServed: [
      { "@type": "City", name: "Paris" },
      { "@type": "AdministrativeArea", name: "Île-de-France" },
    ],
    // a share of the salary: no fixed price to publish
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      url: `${SITE_URL}/pricing`,
      description: OFFER_DESC[lang],
    },
    provider: { "@id": ORG_ID },
  },
];

const faqPage = (items) => ({
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

function pageGraph({ url, path, lang, title, desc, post, blog, role, list, offer, lastmod }) {
  const graph = siteGraph(lang);
  if (path === "/" || path === "/fr/") {
    // the home's questions, word for word (src/faq.tsx)
    graph.push(faqPage(faqText(lang)));
  }
  if (role) {
    const crumbs = [
      ["Azerit", `${SITE_URL}${href(lang, "/")}`],
      // a section's page sits under its section's list
      ...(list ? [[list.name, `${SITE_URL}${list.path}`]] : []),
      [role[lang].h1.join("").replace(/\.$/, ""), url],
    ];
    graph.push(faqPage(role[lang].faq.map(([q, a]) => ({ q, a }))), {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
    });
  }
  if (blog) {
    graph.push({
      "@type": "Blog",
      "@id": `${url}#blog`,
      name: lang === "fr" ? "Le blog d'Azerit" : "The Azerit blog",
      description: desc,
      url,
      inLanguage: lang,
      publisher: { "@id": ORG_ID },
    });
  }
  if (post) {
    const v = post[lang];
    const author = FOUNDERS.find((f) => f.name === post.author);
    const blogUrl = `${SITE_URL}${blogPath(lang)}`;
    graph.push(
      {
        // articles: search engines show the date and author from this
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: v.title,
        description: v.description,
        inLanguage: lang,
        datePublished: post.date,
        dateModified: lastmod,
        author: author
          ? { "@id": personId(author.name), "@type": "Person", name: author.name, url: `${SITE_URL}/about` }
          : { "@type": "Person", name: post.author },
        publisher: { "@id": ORG_ID },
        image: `${SITE_URL}${pictureOf(post.slug)}`,
        mainEntityOfPage: url,
        isPartOf: { "@id": `${blogUrl}#blog` },
        articleSection: post.category,
      },
      {
        "@type": "BreadcrumbList",
        name: v.title,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Azerit", item: `${SITE_URL}${href(lang, "/")}` },
          { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
          { "@type": "ListItem", position: 3, name: v.title, item: url },
        ],
      }
    );
  }
  if (offer) {
    // Google's job search. "confidential" is the word it asks for when a
    // recruiter does not name the employer.
    graph.push({
      "@type": "JobPosting",
      "@id": `${url}#job`,
      title: offer.title,
      description: `<p>${offer.lede}</p><ul>${offerFacts(offer).map(([name, value]) => `<li>${name} : ${value}</li>`).join("")}</ul>${offerHtml(offer.body)}`,
      identifier: { "@type": "PropertyValue", name: "Azerit", value: offer.slug },
      datePosted: offer.posted,
      employmentType: "FULL_TIME",
      hiringOrganization: { "@type": "Organization", name: "confidential" },
      jobLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: offer.city,
          addressRegion: offer.region,
          addressCountry: "FR",
        },
      },
      directApply: true,
      url,
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

// ---- pages ----

const base = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const marker = '<div id="root"></div>';
if (!base.includes(marker)) {
  throw new Error("Empty #root div not found in dist/index.html");
}

for (const dir of ["blog", "offres"]) mkdirSync(new URL(`../dist/fr/${dir}/`, import.meta.url), { recursive: true });
for (const { dir } of SECTIONS)
  for (const lang of ["en", "fr"]) mkdirSync(new URL(`../dist${href(lang, sectionPath(dir))}`, import.meta.url), { recursive: true });

// titles and descriptions land in HTML attributes: escape them, and pass the
// replacements as functions so a "$" in the copy is never read as a pattern
const attr = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// JSON inside <script>: a "</script>" in the copy must not close the tag
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

for (const route of ROUTES) {
  const { path, out, lang, alternates, post } = route;
  const title = attr(route.title ?? HOME_TITLE);
  const desc = route.desc && attr(route.desc);
  const url = `${SITE_URL}${path}`;
  const markup = await render(path);
  // main.tsx hydrates this markup only at its own address
  let html = base.replace(marker, () => `<div id="root" data-path="${path}">${markup}</div>`);
  html = html
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`)
    .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
    .replace(/<meta property="og:title" content="[^"]*"/, () => `<meta property="og:title" content="${title}"`)
    .replace(/<meta name="twitter:title" content="[^"]*"/, () => `<meta name="twitter:title" content="${title}"`);
  if (desc) {
    // the three description tags span multiple lines in index.html, so the
    // pattern must cross newlines between attributes
    html = html
      .replace(/<meta\s+name="description"\s+content="[^"]*"/, () => `<meta name="description" content="${desc}"`)
      .replace(/<meta\s+property="og:description"\s+content="[^"]*"/, () => `<meta property="og:description" content="${desc}"`)
      .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"/, () => `<meta name="twitter:description" content="${desc}"`);
  }
  if (post) {
    // share previews show the article's own picture instead of the site card
    const img = `${SITE_URL}${pictureOf(post.slug)}`;
    html = html
      .replace(/<meta property="og:image" content="[^"]*"/, () => `<meta property="og:image" content="${img}"`)
      .replace(/<meta property="og:image:width" content="[^"]*"/, () => `<meta property="og:image:width" content="${PICTURE.width}"`)
      .replace(/<meta property="og:image:height" content="[^"]*"/, () => `<meta property="og:image:height" content="${PICTURE.height}"`)
      .replace(/<meta name="twitter:image" content="[^"]*"/, () => `<meta name="twitter:image" content="${img}"`);
    html = html.replace('<meta property="og:type" content="website"', '<meta property="og:type" content="article"');
  }

  const head = [`<meta property="og:locale" content="${LOCALE[lang]}" />`];
  if (alternates) {
    // each language version names the other, and English answers everyone else
    for (const [l, p] of Object.entries(alternates)) {
      head.push(`<link rel="alternate" hreflang="${l}" href="${SITE_URL}${p}" />`);
      if (l !== lang) head.push(`<meta property="og:locale:alternate" content="${LOCALE[l]}" />`);
    }
    head.push(`<link rel="alternate" hreflang="x-default" href="${SITE_URL}${alternates.en}" />`);
  }
  if (post) {
    head.push(`<meta property="article:published_time" content="${post.date}" />`);
    head.push(`<meta property="article:modified_time" content="${route.lastmod}" />`);
    head.push(`<meta property="article:author" content="${attr(post.author)}" />`);
  }
  head.push(`<script type="application/ld+json">${json(pageGraph({ ...route, url, desc: route.desc }))}</script>`);
  html = html.replace("</head>", () => `${head.map((h) => `  ${h}\n`).join("")}  </head>`);

  writeFileSync(new URL(`../dist/${out}`, import.meta.url), html);
  console.log(`Prerendered ${path} into dist/${out}`);
}

for (const [from, to] of REDIRECTS) {
  const out = `${from.slice(1)}.html`;
  const url = `${SITE_URL}${to}`;
  writeFileSync(
    new URL(`../dist/${out}`, import.meta.url),
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0; url=${url}" />
    <link rel="canonical" href="${url}" />
    <title>Azerit</title>
  </head>
  <body>
    <p>This page has moved to <a href="${url}">${url}</a>.</p>
  </body>
</html>
`
  );
  console.log(`Redirect stub ${from} -> ${to} in dist/${out}`);
}

// ---- sitemap ----
// Every prerendered route, with its other-language version, so a new post
// is listed the moment it is added to src/blog/posts.ts.
const urls = ROUTES.map(({ path, lastmod, alternates }) => {
  const lines = [`    <loc>${SITE_URL}${path}</loc>`];
  if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
  if (alternates) {
    for (const [l, p] of [...Object.entries(alternates), ["x-default", alternates.en]]) {
      lines.push(`    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${p}" />`);
    }
  }
  return `  <url>\n${lines.join("\n")}\n  </url>`;
});
writeFileSync(
  new URL("../dist/sitemap.xml", import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`
);
console.log(`Sitemap with ${urls.length} URLs in dist/sitemap.xml`);

// ---- llms.txt ----
// The llmstxt.org format: an H1, a one-paragraph summary in a blockquote,
// then sections of "- [title](url): description" links. Built from the same
// page and post data as the sitemap, so it stays current.
const llmsPage = (path, title, desc) => `- [${title}](${SITE_URL}${path}): ${desc}`;
// every section's pages in a language, a line each
const sectionPages = (lang) =>
  SECTIONS.flatMap(({ dir, pages }) =>
    pages.map((page) => llmsPage(href(lang, sectionPath(dir, page.slug)), page[lang].title, page[lang].desc))
  ).join("\n");
const llms = `# Azerit

> Azerit is a recruiting service for software engineers. Tell it the role you're hiring for; it searches GitHub for the developers who have already built what you need, reads their code (commits, pull requests, reviews), contacts them about their own work, and sends you the one who fits and wants to talk, with skills proven by their work. Built by two engineers from Centrale, Paris. The fee is 20% of the gross annual salary (fixed pay), half when the person starts and half at the end of the trial period if they are still there: no hire, no fee, nothing to start a search.

Azerit does not rank CVs or keywords: it starts from public code. Every match comes with the projects and contributions behind it. Azerit does the outreach itself: candidates are contacted by email and on LinkedIn, with a personal message about their own work. Across six of its engineering campaigns, 21% replied when the first message opened on their code, 11% when it opened on their career history. The client meets the engineer who answered.

## Pages

${llmsPage("/", "Home", "How Azerit finds, reads, matches and contacts engineers from GitHub.")}
${Object.entries(PAGES)
  .filter(([path]) => !["/legal", "/terms"].includes(path))
  .map(([path, { title, desc }]) => llmsPage(path, title, desc))
  .join("\n")}
${ROLES.map((role) => llmsPage(href("en", `/${role.slug}`), role.en.title, role.en.desc)).join("\n")}
${sectionPages("en")}
${llmsPage("/blog/", "Blog (English)", "Guides and notes on hiring engineers from their code.")}
${llmsPage("/fr/blog/", "Blog (French)", "The same articles in French.")}

## Guides and articles

${posts.map(({ post }) => llmsPage(blogPath("en", post.slug), post.en.title, post.en.description)).join("\n")}

## Optional

${llmsPage("/terms", "Terms of sale", "What the subscription includes, price, cancellation, use of candidate data.")}
${llmsPage("/legal", "Legal notice and privacy policy", "Publisher, data collected and why, retention, your rights.")}
${llmsPage("/fr/", HOME_FR.title, HOME_FR.desc)}
${Object.entries(PAGES_FR)
  .map(([path, { title, desc }]) => llmsPage(href("fr", path), title, desc))
  .join("\n")}
${ROLES.map((role) => llmsPage(href("fr", `/${role.slug}`), role.fr.title, role.fr.desc)).join("\n")}
${sectionPages("fr")}
${posts.map(({ post }) => llmsPage(blogPath("fr", post.slug), post.fr.title, post.fr.description)).join("\n")}
`;
writeFileSync(new URL("../dist/llms.txt", import.meta.url), llms);
console.log(`llms.txt with ${posts.length} posts in dist/llms.txt`);

rmSync(new URL("../dist-ssr/", import.meta.url), { recursive: true, force: true });

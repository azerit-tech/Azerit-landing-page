import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, Navigate, useLocation, useNavigationType } from "react-router-dom";
import { Landing } from "./pages/Landing";
import { SITE_URL } from "./meta";
import { SECTION_DIRS, SECTION_LINKS } from "./sectionLinks";

// Only the landing page is needed for the initial paint; split the rest.
const Try = lazy(() => import("./pages/Try").then((m) => ({ default: m.Try })));
const NotFound = lazy(() =>
  import("./pages/NotFound").then((m) => ({ default: m.NotFound }))
);
const Legal = lazy(() => import("./pages/Legal").then((m) => ({ default: m.Legal })));
const Terms = lazy(() => import("./pages/Terms").then((m) => ({ default: m.Terms })));
const Pricing = lazy(() =>
  import("./pages/Pricing").then((m) => ({ default: m.Pricing }))
);
const About = lazy(() => import("./pages/About").then((m) => ({ default: m.About })));
const Engineers = lazy(() =>
  import("./pages/Engineers").then((m) => ({ default: m.Engineers }))
);
const Blog = lazy(() => import("./pages/Blog").then((m) => ({ default: m.Blog })));
const BlogPost = lazy(() =>
  import("./pages/BlogPost").then((m) => ({ default: m.BlogPost }))
);

const Role = lazy(() => import("./pages/Role").then((m) => ({ default: m.Role })));
const SectionList = lazy(() => import("./pages/SectionList").then((m) => ({ default: m.SectionList })));
const SectionPage = lazy(() => import("./pages/SectionPage").then((m) => ({ default: m.SectionPage })));
const Offers = lazy(() => import("./pages/Offers").then((m) => ({ default: m.Offers })));
const Offer = lazy(() => import("./pages/Offer").then((m) => ({ default: m.Offer })));

// GitHub Pages serves the same index.html for every route (404 fallback),
// so the canonical URL must be kept in sync with the current route.
function CanonicalSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    // the French home's address ends with a slash, as its file is fr/index.html
    if (link) link.href = `${SITE_URL}${pathname === "/fr" ? "/fr/" : pathname}`;
  }, [pathname]);
  return null;
}

// A page reached by a link opens at its top, not where the last one was left
// (an article opened from the foot of the blog's index showed its last lines).
// Going back, the browser puts the page where it was. At once: the page
// scrolls smoothly (styles.css), and this is not a journey to show. The
// blog's filters change the address's query and its last slash, not the page.
function ScrollToTop() {
  const page = useLocation().pathname.replace(/\/$/, "");
  const type = useNavigationType();
  useEffect(() => {
    if (type !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);
  return null;
}

// Shared between the browser entry (main.tsx) and the build-time prerender
// entry (entry-prerender.tsx); the router lives outside so each can pick its own.
export function App() {
  return (
    <>
      <CanonicalSync />
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Landing />} />
          {/* Azerit used to ship two products on two pages; one recruiting
              service remains, so both old product URLs fold back into "/". The build
              also emits meta-refresh stubs for them (scripts/prerender.mjs) —
              these routes catch visitors who arrive client-side. */}
          <Route path="/hiring" element={<Navigate to="/" replace />} />
          <Route path="/prospection" element={<Navigate to="/" replace />} />
          <Route path="/try" element={<Try />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/engineers" element={<Engineers />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          {/* the sections (src/sections.ts): each one's list and pages, under
              its folder's English name (src/sectionLinks.ts) */}
          {SECTION_DIRS.flatMap((dir) => [
            <Route key={dir} path={`/${SECTION_LINKS[dir].en}`} element={<SectionList dir={dir} />} />,
            <Route key={`${dir}/`} path={`/${SECTION_LINKS[dir].en}/:slug`} element={<SectionPage dir={dir} />} />,
          ])}
          {/* the pages by role (src/roles.ts), each at its English slug */}
          <Route path="/:slug" element={<Role />} />
          {/* the same pages in French, see src/lang.ts: each reads its
              language from the URL. Legal and terms have one URL, in English */}
          <Route path="/fr" element={<Landing />} />
          <Route path="/fr/try" element={<Try />} />
          <Route path="/fr/pricing" element={<Pricing />} />
          <Route path="/fr/about" element={<About />} />
          <Route path="/fr/engineers" element={<Engineers />} />
          <Route path="/fr/blog" element={<Blog />} />
          <Route path="/fr/blog/:slug" element={<BlogPost />} />
          {SECTION_DIRS.flatMap((dir) => [
            <Route key={dir} path={`/fr/${dir}`} element={<SectionList dir={dir} />} />,
            <Route key={`${dir}/`} path={`/fr/${dir}/:slug`} element={<SectionPage dir={dir} />} />,
          ])}
          {/* the open jobs, in French only (src/offers.ts) */}
          <Route path="/fr/offres" element={<Offers />} />
          <Route path="/fr/offres/:slug" element={<Offer />} />
          <Route path="/fr/:slug" element={<Role />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

import { Link, useParams } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { PageEnd } from "../components/PageEnd";
import { Seam } from "../components/Seam";
import { DemoLink } from "../components/DemoLink";
import { Prose, typo } from "../blog/Prose";
import { Toc } from "../blog/Toc";
import { NotFound } from "./NotFound";
import { NOT_FOUND_TITLE, usePageTitle } from "../meta";
import { href, useLang } from "../lang";
import { slugIn } from "../blog/slugs";
import { OfferList } from "../components/OfferList";
import { OFFERS } from "../offers";
import { FAQ } from "../faq";
import { ROLES } from "../roles";
import { ROLE_EN_SLUGS } from "../roleLinks";

const T = {
  en: { cta: "Find My Engineer", talk: "Talk to Us" },
  fr: { cta: "Trouver mon ingénieur", talk: "Échanger avec nous" },
} as const;

// A role's page (src/roles.ts), in the language of its URL: the home's stage
// with the promise and the two ways in, the words in the blog's reading
// column with their contents beside it, the open jobs of that kind (French
// pages, so on the French one), the role's questions in the home's tiles,
// then the home's page end.
export function Role() {
  const { slug } = useParams();
  const lang = useLang();
  const role = ROLES.find((r) => slugIn(lang, r.slug, ROLE_EN_SLUGS) === slug);
  usePageTitle(role ? role[lang].title : NOT_FOUND_TITLE[lang]);

  if (!role) return <NotFound />;

  const t = T[lang];
  const page = role[lang];
  const open = lang === "fr" ? OFFERS.filter((o) => o.role === role.slug) : [];

  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <Hero
          title={
            <>
              {page.h1[0]}
              <em>{page.h1[1]}</em>
              {page.h1[2]}
            </>
          }
        >
          <p className="sub">{page.lede}</p>
          <div className="hero-cta">
            <Link to={href(lang, "/try")} className="btn-hero">
              {t.cta}
            </Link>
            <DemoLink className="btn-hero-outline" lang={lang}>
              {t.talk}
            </DemoLink>
          </div>
        </Hero>
        <div className="story-wrap">
          <Toc source={page.body} lang={lang} />
          <div className="story-col">
            <div className="story-body">
              <Prose source={page.body} lang={lang} />
              {open.length > 0 && <h2>Nos offres pour ce métier</h2>}
            </div>
            {open.length > 0 && <OfferList offers={open} />}
          </div>
        </div>
        <Seam />
        <section className="band">
          <div className="container sell">
            <h2>{FAQ[lang].title}</h2>
            <ul className="sell-grid sell-faq">
              {page.faq.map(([q, a]) => (
                <li key={q} className="bento-tile bento-why">
                  <h3>{typo(q)}</h3>
                  <p>{typo(a)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <PageEnd lang={lang} seam={false} />
      </main>
      <Footer lang={lang} />
    </>
  );
}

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
import { OfferList } from "../components/OfferList";
import { OFFERS } from "../offers";
import { ROLES } from "../roles";

// A role's page (src/roles.ts), in French only: the home's stage with the
// promise and the two ways in, the words in the blog's reading column with
// their contents beside it, the open jobs of that kind, the role's questions
// in the home's tiles, then the home's page end.
export function Role() {
  const { slug } = useParams();
  const lang = useLang();
  const role = ROLES.find((r) => r.slug === slug);
  usePageTitle(role ? role.title : NOT_FOUND_TITLE[lang]);

  if (!role) return <NotFound />;

  const open = OFFERS.filter((o) => o.role === role.slug);

  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <Hero
          title={
            <>
              {role.h1[0]}
              <em>{role.h1[1]}</em>
              {role.h1[2]}
            </>
          }
        >
          <p className="sub">{role.lede}</p>
          <div className="hero-cta">
            <Link to={href(lang, "/try")} className="btn-hero">
              Trouver mon ingénieur
            </Link>
            <DemoLink className="btn-hero-outline" lang={lang}>
              Échanger avec nous
            </DemoLink>
          </div>
        </Hero>
        <div className="story-wrap">
          <Toc source={role.body} lang={lang} />
          <div className="story-col">
            <div className="story-body">
              <Prose source={role.body} lang={lang} />
              {open.length > 0 && <h2>Nos offres pour ce métier</h2>}
            </div>
            {open.length > 0 && <OfferList offers={open} />}
          </div>
        </div>
        <Seam />
        <section className="band">
          <div className="container sell">
            <h2>Questions fréquentes</h2>
            <ul className="sell-grid sell-faq">
              {role.faq.map(([q, a]) => (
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

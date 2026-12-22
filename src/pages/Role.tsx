import { Link, useParams } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { PageEnd } from "../components/PageEnd";
import { DemoLink } from "../components/DemoLink";
import { Prose } from "../blog/Prose";
import { NotFound } from "./NotFound";
import { NOT_FOUND_TITLE, usePageTitle } from "../meta";
import { href, useLang } from "../lang";
import { ROLES } from "../roles";

// A role's page (src/roles.ts), in French only: the home's stage with the
// promise and the two ways in, the words in the blog's reading column, then
// the home's page end.
export function Role() {
  const { slug } = useParams();
  const lang = useLang();
  const role = ROLES.find((r) => r.slug === slug);
  usePageTitle(role ? role.title : NOT_FOUND_TITLE[lang]);

  if (!role) return <NotFound />;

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
        <div className="story-col">
          <div className="story-body">
            <Prose source={role.body} lang={lang} />
          </div>
        </div>
        <PageEnd lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}

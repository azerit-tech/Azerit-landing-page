import type { ReactNode } from "react";
import { TopBar, Footer } from "./Nav";
import { Hero } from "./Hero";
import { PageEnd } from "./PageEnd";
import { Seam } from "./Seam";
import { OfferList } from "./OfferList";
import { Prose, typo } from "../blog/Prose";
import { Toc } from "../blog/Toc";
import { FAQ } from "../faq";
import type { Lang } from "../lang";
import type { Offer } from "../offers";
import type { RoleText } from "../roles";

// What a page by role (pages/Role) and a section's page (pages/SectionPage) share:
// the home's stage with the promise and the page's own ways in, the words in
// the blog's reading column with their contents beside it, the open jobs the
// page is given, its questions in the home's tiles, then the home's page end.
export function RolePage({ page, lang, cta, offers = [] }: { page: RoleText; lang: Lang; cta: ReactNode; offers?: Offer[] }) {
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
          <p className="sub">{typo(page.lede)}</p>
          <div className="hero-cta">{cta}</div>
        </Hero>
        <div className="story-wrap">
          <Toc source={page.body} lang={lang} />
          <div className="story-col">
            <div className="story-body">
              <Prose source={page.body} lang={lang} />
              {offers.length > 0 && <h2>Nos offres pour ce métier</h2>}
            </div>
            {offers.length > 0 && <OfferList offers={offers} />}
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

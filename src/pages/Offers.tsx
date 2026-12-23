import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { typo } from "../blog/Prose";
import { usePageTitle } from "../meta";
import { href, useLang } from "../lang";
import { OFFERS, OFFERS_META, offerName } from "../offers";

// The jobs open at the moment (src/offers.ts), in French only: one line each,
// leading to its page.
export function Offers() {
  const lang = useLang();
  usePageTitle(OFFERS_META.title);
  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <Hero
          title={
            <>
              Nos <em>offres d'emploi</em>.
            </>
          }
        >
          <p className="sub">
            Les postes que nous recrutons en ce moment. Nous vous disons quelle entreprise recrute dès notre premier
            échange.
          </p>
        </Hero>
        <div className="story-col offer-col">
          <ul className="offers">
            {OFFERS.map((o) => (
              <li key={o.slug}>
                <Link to={href(lang, `/offres/${o.slug}`)}>
                  <b>{typo(offerName(o))}</b>
                  <span>{typo(`${o.place} · CDI · ${o.employer}`)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}

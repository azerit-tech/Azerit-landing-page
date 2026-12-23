import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { Seam } from "../components/Seam";
import { OfferList } from "../components/OfferList";
import { usePageTitle } from "../meta";
import { useLang } from "../lang";
import { OFFERS_BY_TOWN, OFFERS_META } from "../offers";

// The jobs open at the moment (src/offers.ts), in French only: the home's
// stage, then the bridge panel with the jobs town by town, one row each,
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
        <section className="bridge">
          <div className="bridge-panel">
            <div className="offer-towns">
              {OFFERS_BY_TOWN.map(([town, offers]) => (
                <section key={town}>
                  <h2>
                    {town}
                    <span>{offers.length > 1 ? `${offers.length} postes` : "1 poste"}</span>
                  </h2>
                  <OfferList offers={offers} />
                </section>
              ))}
            </div>
          </div>
        </section>
        <Seam />
      </main>
      <Footer lang={lang} />
    </>
  );
}

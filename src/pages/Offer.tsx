import { Link, useParams } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { Email } from "../components/Email";
import { Prose, typo } from "../blog/Prose";
import { NotFound } from "./NotFound";
import { NOT_FOUND_TITLE, usePageTitle } from "../meta";
import { href, useLang } from "../lang";
import { OFFERS, offerName, offerTitle } from "../offers";

// One job (src/offers.ts), in French only: what it is, where, and how to
// apply. A closed job is no longer in the list: its page says not found.
export function Offer() {
  const { slug } = useParams();
  const lang = useLang();
  const offer = OFFERS.find((o) => o.slug === slug);
  usePageTitle(offer ? offerTitle(offer) : NOT_FOUND_TITLE[lang]);

  if (!offer) return <NotFound />;

  const facts = [
    ["Entreprise", offer.employer],
    ["Lieu", offer.place],
    ["Contrat", "CDI"],
    ...(offer.remote ? [["Télétravail", offer.remote]] : []),
  ];
  const apply = (words: string, className?: string) => (
    <Email user="lumine" domain="azerit.tech" subject={`Candidature · ${offer.title}, ${offer.place}`} className={className}>
      {words}
    </Email>
  );
  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <Hero title={typo(offerName(offer))}>
          <p className="sub">{typo(offer.lede)}</p>
          <div className="hero-cta">{apply("Postuler par email", "btn-hero")}</div>
        </Hero>
        <div className="story-col offer-col">
          <div className="story-body">
            <dl className="offer-facts">
              {facts.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{typo(value)}</dd>
                </div>
              ))}
            </dl>
            <Prose source={offer.body} lang={lang} />
            <h2>Pour postuler</h2>
            <p>
              Envoyez-nous {apply("par email")} votre CV ou votre profil LinkedIn, avec un lien vers votre code si vous en
              avez un. Nous vous donnons le nom de l'entreprise et la fourchette de salaire dès notre premier échange.
            </p>
            <p>
              <Link to={href(lang, "/offres")}>Toutes nos offres</Link>
            </p>
          </div>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}

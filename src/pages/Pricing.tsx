import { usePageTitle, pageTitle } from "../meta";
import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { Seam } from "../components/Seam";
import { DemoLink } from "../components/DemoLink";
import { href, useLang, type Lang } from "../lang";
import { FEES } from "../fees";

// The page's words, in its two languages. `title` and `quote` are lines with
// an emphasised word or a link in them, cut around it. The three points
// themselves are FEES (src/fees.ts), shared with the home.
type Words = {
  title: [before: string, em: string, after: string];
  promise: string;
  alt: string;
  cta: string;
  quote: [before: string, link: string, after: string];
};

const T: Record<Lang, Words> = {
  en: {
    title: ["Pricing: no hire, no ", "fee", "."],
    promise: "You pay when you hire, nothing before.",
    alt: "Voxel figures: a recruiter and a founder shake hands beside an engineer at a laptop",
    cta: "Find My Engineer",
    quote: ["Or ", "book 30 minutes", " and we'll quote the fee on your role."],
  },
  fr: {
    // "honoraires": the word French buyers type (SEO audit, 2026-12-09)
    title: ["Honoraires : sans embauche, ", "rien", " à payer."],
    promise: "Vous payez quand vous recrutez, rien avant.",
    alt: "Personnages voxels : une recruteuse et un fondateur se serrent la main, à côté d'un ingénieur devant son ordinateur",
    cta: "Trouver mon ingénieur",
    quote: ["Ou ", "réservez 30 minutes", " et nous chiffrons l'honoraire pour votre poste."],
  },
};

// Azerit is a recruiting service: the fee comes with the hire, not before.
// The amount depends on the role and is set on the first call, so this page
// says how we charge, not how much, and nothing else: the home's stage (Hero,
// the handshake where the home has its words), then the bridge panel with the
// three points and the way in. It replaced a card with a feature list that
// repeated the home (2026-12-10). (The page stays at /pricing for the links
// already out there; it is not in the nav.)
export function Pricing() {
  const lang = useLang();
  const t = T[lang];
  const fees = FEES[lang];
  usePageTitle(pageTitle(lang, "/pricing"));

  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <Hero
          title={
            <>
              {t.title[0]}
              <em>{t.title[1]}</em>
              {t.title[2]}
            </>
          }
        >
          <img className="hero-pic" src="/home/fees.webp" alt={t.alt} width={648} height={648} fetchPriority="high" />
        </Hero>

        <section className="bridge">
          <div className="bridge-panel">
            <h2>{t.promise}</h2>
            <ul className="price-points">
              {fees.points.map((point) => (
                <li key={point.lead} className="bento-tile bento-why">
                  <b>{point.lead}</b>
                  <p>{point.text}</p>
                </li>
              ))}
            </ul>
            <div className="price-cta">
              <Link to={href(lang, "/try")} className="btn-try">
                {t.cta}
              </Link>
              <p>
                {t.quote[0]}
                <DemoLink className="demo-link" lang={lang}>
                  {t.quote[1]}
                </DemoLink>
                {t.quote[2]}
              </p>
            </div>
          </div>
        </section>
        <Seam />
      </main>
      <Footer lang={lang} />
    </>
  );
}

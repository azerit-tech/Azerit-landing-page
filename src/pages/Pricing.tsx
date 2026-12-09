import type { ReactNode } from "react";
import { usePageTitle, pageTitle } from "../meta";
import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { ContribBg } from "../components/ContribBg";
import { LogoMark } from "../components/Logo";
import { DemoLink } from "../components/DemoLink";
import { href, useLang, type Lang } from "../lang";

// The page's words, in its two languages. `included` and `quote` are lines
// with a strong part or a link in them, cut around it.
type Words = {
  title: string;
  card: string;
  sub: string;
  amount: string;
  included: [strong: string, rest: string][];
  billed: string;
  features: string[];
  cta: string;
  quote: [before: string, link: string, after: string];
};

const T: Record<Lang, Words> = {
  en: {
    title: "Pricing",
    card: "Per hire",
    sub: "We find the engineer, read the code, make the introduction. You pay when you hire, nothing before.",
    amount: "No hire, no fee",
    included: [
      ["One fee", " per engineer hired, set on our first call from the role"],
      ["Nothing", " to start a search, no retainer, no subscription"],
    ],
    billed: "Invoiced when the engineer signs · VAT not applicable",
    features: [
      "A search across the GitHub developers who have already built what you need",
      "Their code read: commits, pull requests and reviews, not a CV",
      "The one who fits, with the projects behind each skill in the role",
      "Already contacted about their work, already interested when you meet",
      "The founders on the call, from the job description to the signature",
    ],
    cta: "Find My Engineer",
    quote: ["Or ", "book 30 minutes", " and we'll quote the fee on your role."],
  },
  fr: {
    title: "Tarifs",
    card: "À l'embauche",
    sub: "Nous trouvons l'ingénieur, lisons son code et vous le présentons. Vous payez quand vous recrutez, rien avant.",
    amount: "Sans embauche, rien à payer",
    included: [
      ["Un honoraire", " par ingénieur embauché, fixé à notre premier appel selon le poste"],
      ["Rien", " pour lancer une recherche, ni acompte, ni abonnement"],
    ],
    billed: "Facturé à la signature de l'ingénieur · TVA non applicable",
    features: [
      "Une recherche parmi les développeurs GitHub qui ont déjà construit ce dont vous avez besoin",
      "Leur code lu\u00a0: commits, pull requests et relectures de code, pas un CV",
      "Celui qu'il vous faut, avec les projets derrière chaque compétence du poste",
      "Déjà contacté à propos de son travail, déjà intéressé quand vous le rencontrez",
      "Les fondateurs au téléphone, de la fiche de poste à la signature",
    ],
    cta: "Trouver mon ingénieur",
    quote: ["Ou ", "réservez 30 minutes", " et nous chiffrons l'honoraire pour votre poste."],
  },
};

const strong = ([lead, rest]: [string, string]): ReactNode => (
  <p key={lead}>
    <strong>{lead}</strong>
    {rest}
  </p>
);

// Azerit is a recruiting service: the fee comes with the hire, not before.
// The amount depends on the role and is set on the first call, so this page
// says how we charge, not how much. (The page stays at /pricing for the
// links already out there; it is no longer in the nav.)
export function Pricing() {
  const lang = useLang();
  const t = T[lang];
  usePageTitle(pageTitle(lang, "/pricing"));

  return (
    <>
      <TopBar lang={lang} />
      <div className="hero-zone">
        <ContribBg />
        <main className="pricing-wrap">
          <h1 className="pricing-title">
            <span className="pricing-title-text">
              <span className="pricing-logo">
                <LogoMark size={40} />
              </span>
              {t.title}
            </span>
          </h1>

          <div className="price-grid price-grid-single">
            <div className="price-card price-card-pro">
              <h2>{t.card}</h2>
              <p className="price-sub">{t.sub}</p>

              <div className="price-amount">
                <span className="amount amount-text">{t.amount}</span>
              </div>
              <div className="price-included">{t.included.map(strong)}</div>
              <p className="price-billed">{t.billed}</p>

              <ul className="price-features">
                {t.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <div className="price-cta">
                <Link to={href(lang, "/try")} className="btn-try" style={{ display: "block", textAlign: "center" }}>
                  {t.cta}
                </Link>
                <p className="price-nocard">
                  {t.quote[0]}
                  <DemoLink className="demo-link" lang={lang}>
                    {t.quote[1]}
                  </DemoLink>
                  {t.quote[2]}
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer lang={lang} />
    </>
  );
}

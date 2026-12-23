import { NOT_FOUND_TITLE, usePageTitle } from "../meta";
import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { href, useLang } from "../lang";

const T = {
  en: {
    check: "404 · page not found",
    title: "This page doesn't exist.",
    text: "The link may be outdated, or the address mistyped. Here's where you probably want to go:",
    home: "Back Home",
    cta: "Find My Engineer",
  },
  fr: {
    check: "404 · page introuvable",
    title: "Cette page n'existe pas.",
    text: "Le lien est peut-être périmé, ou l'adresse mal saisie. Voici où vous vouliez sans doute aller\u00a0:",
    home: "Retour à l'accueil",
    cta: "Trouver mon ingénieur",
  },
} as const;

// An address that leads nowhere (and a role, a job or an article that is no
// longer there): the home's stage, with the two ways out where a role's page
// has its buttons.
export function NotFound() {
  const lang = useLang();
  const t = T[lang];
  usePageTitle(NOT_FOUND_TITLE[lang]);

  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <Hero title={t.title}>
          <p className="hero-note">{t.check}</p>
          <p className="sub">{t.text}</p>
          <div className="hero-cta">
            <Link to={href(lang, "/try")} className="btn-hero">
              {t.cta}
            </Link>
            <Link to={href(lang, "/")} className="btn-hero-outline">
              {t.home}
            </Link>
          </div>
        </Hero>
      </main>
      <Footer lang={lang} />
    </>
  );
}

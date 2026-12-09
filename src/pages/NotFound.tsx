import { NOT_FOUND_TITLE, usePageTitle } from "../meta";
import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { href, useLang } from "../lang";

const T = {
  en: {
    check: "404 · page not found",
    title: "This page doesn't exist.",
    text: "The link may be outdated, or the address mistyped. Here's where you probably want to go:",
    home: "Back Home",
    cta: "Find My Candidates",
  },
  fr: {
    check: "404 · page introuvable",
    title: "Cette page n'existe pas.",
    text: "Le lien est peut-être périmé, ou l'adresse mal saisie. Voici où vous vouliez sans doute aller\u00a0:",
    home: "Retour à l'accueil",
    cta: "Trouver mon ingénieur",
  },
} as const;

export function NotFound() {
  const lang = useLang();
  const t = T[lang];
  usePageTitle(NOT_FOUND_TITLE[lang]);

  return (
    <>
      <TopBar lang={lang} />
      <main className="try-wrap">
        <div className="confirm">
          <div className="check" style={{ color: "var(--text-dim)" }}>
            {t.check}
          </div>
          <h1>{t.title}</h1>
          <p>{t.text}</p>
          <p style={{ marginTop: 20 }}>
            <Link to={href(lang, "/")} className="btn-ghost" style={{ display: "inline-block", marginRight: 12 }}>
              {t.home}
            </Link>
            <Link to={href(lang, "/try")} className="btn-try" style={{ display: "inline-block" }}>
              {t.cta}
            </Link>
          </p>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}

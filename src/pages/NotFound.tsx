import { useEffect, useState } from "react";
import { NOT_FOUND_TITLE, usePageTitle } from "../meta";
import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { href, useLang } from "../lang";
import { Mascot, type Point } from "../mascot/Mascot";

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
// longer there): the logo's character asleep over the words, as Alan's bear is
// (Jacques, 2026-12-31), with the two ways out under them. A pointer on it, or
// a tap, wakes it with a start; left alone, it goes back to sleep.
export function NotFound() {
  const lang = useLang();
  const t = T[lang];
  usePageTitle(NOT_FOUND_TITLE[lang]);
  // the last place the pointer touched it, null while it sleeps
  const [awake, setAwake] = useState<Point | null>(null);
  useEffect(() => {
    if (!awake) return;
    const nap = setTimeout(() => setAwake(null), 5000);
    return () => clearTimeout(nap);
  }, [awake]);
  const wake = (e: React.PointerEvent) => setAwake({ x: e.clientX, y: e.clientY });

  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <Hero narrow>
          <div className="lost">
            <div className="lost-mascot" onPointerDown={wake} onPointerMove={wake}>
              <Mascot still="asleep" mood={awake ? "Surprise" : "Sommeil"} turn={0.28} look={awake} />
            </div>
            <p className="hero-note">{t.check}</p>
            <h1 className="story-title">{t.title}</h1>
            <p className="sub">{t.text}</p>
            <div className="hero-cta">
              <Link to={href(lang, "/try")} className="btn-hero">
                {t.cta}
              </Link>
              <Link to={href(lang, "/")} className="btn-hero-outline">
                {t.home}
              </Link>
            </div>
          </div>
        </Hero>
      </main>
      <Footer lang={lang} />
    </>
  );
}

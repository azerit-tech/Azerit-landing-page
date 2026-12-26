import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { typo } from "../blog/Prose";
import { FICHES_META, usePageTitle } from "../meta";
import { href, useLang } from "../lang";
import { FICHES } from "../fiches";

const HEADING = {
  en: ["Tech ", "job descriptions", "."],
  fr: ["Les ", "fiches métier", " de la tech."],
} as const;

// The job descriptions' list (src/fiches.ts), in the language of its URL: the
// home's stage, then one sheet in the reading column, a row per fiche with
// its name and its first words, leading to its page.
export function Fiches() {
  const lang = useLang();
  usePageTitle(FICHES_META[lang].title);
  const [before, word, after] = HEADING[lang];
  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <Hero
          title={
            <>
              {before}
              <em>{word}</em>
              {after}
            </>
          }
        >
          <p className="sub">{typo(FICHES_META[lang].desc)}</p>
        </Hero>
        <div className="story-col story-end">
          <ul className="offers">
            {FICHES.map((fiche) => (
              <li key={fiche.slug}>
                <Link to={href(lang, `/fiches-metier/${fiche.slug}`)}>
                  <b>{fiche[lang].h1[1]}</b>
                  <span className="offers-facts">{typo(fiche[lang].lede)}</span>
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

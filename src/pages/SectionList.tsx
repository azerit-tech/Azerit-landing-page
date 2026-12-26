import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { typo } from "../blog/Prose";
import { usePageTitle } from "../meta";
import { href, useLang } from "../lang";
import { sectionOf } from "../sections";
import type { SectionDir } from "../sectionLinks";

// A section's list (src/sections.ts), in the language of its URL: the home's
// stage, then one sheet in the reading column, a row per page with its name
// (its title's emphasised words, with a capital) and its first words, leading
// to it.
export function SectionList({ dir }: { dir: SectionDir }) {
  const lang = useLang();
  const section = sectionOf(dir);
  const { title, desc, h1 } = section[lang];
  usePageTitle(title);
  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <Hero
          title={
            <>
              {h1[0]}
              <em>{h1[1]}</em>
              {h1[2]}
            </>
          }
        >
          <p className="sub">{typo(desc)}</p>
        </Hero>
        <div className="story-col story-end">
          <ul className="offers">
            {section.pages.map((page) => {
              const name = page[lang].h1[1];
              return (
                <li key={page.slug}>
                  <Link to={href(lang, `/${dir}/${page.slug}`)}>
                    <b>{name[0].toUpperCase() + name.slice(1)}</b>
                    <span className="offers-facts">{typo(page[lang].lede)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}

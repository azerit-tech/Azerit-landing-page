import { Link, useParams } from "react-router-dom";
import { RolePage } from "../components/RolePage";
import { NotFound } from "./NotFound";
import { NOT_FOUND_TITLE, usePageTitle } from "../meta";
import { href, useLang } from "../lang";
import { slugIn } from "../blog/slugs";
import { sectionOf } from "../sections";
import { SECTION_LINKS, type SectionDir } from "../sectionLinks";

// A section's page (src/sections.ts), in the language of its URL: the sheet
// of a page by role (components/RolePage), with the way to the section's list
// where that page has its two ways in. Its reader came for the subject, not
// for a firm: what we do comes at the end of its text.
export function SectionPage({ dir }: { dir: SectionDir }) {
  const { slug } = useParams();
  const lang = useLang();
  const section = sectionOf(dir);
  const page = section.pages.find((p) => slugIn(lang, p.slug, SECTION_LINKS[dir].slugs) === slug);
  usePageTitle(page ? page[lang].title : NOT_FOUND_TITLE[lang]);

  if (!page) return <NotFound />;

  return (
    <RolePage
      page={page[lang]}
      lang={lang}
      cta={
        <Link to={href(lang, `/${dir}/`)} className="btn-hero-outline">
          {section[lang].all}
        </Link>
      }
    />
  );
}

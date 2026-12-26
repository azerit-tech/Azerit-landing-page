import { Link, useParams } from "react-router-dom";
import { RolePage } from "../components/RolePage";
import { NotFound } from "./NotFound";
import { NOT_FOUND_TITLE, usePageTitle } from "../meta";
import { href, useLang } from "../lang";
import { slugIn } from "../blog/slugs";
import { FICHES } from "../fiches";
import { FICHE_EN_SLUGS } from "../ficheLinks";

const ALL = { en: "All job descriptions", fr: "Toutes les fiches métier" } as const;

// A job description (src/fiches.ts), in the language of its URL: the sheet of
// a page by role (components/RolePage), with the way to the section's list
// where that page has its two ways in. Its reader came for the job, not for
// a firm: what we do comes at the end of its text.
export function Fiche() {
  const { slug } = useParams();
  const lang = useLang();
  const fiche = FICHES.find((f) => slugIn(lang, f.slug, FICHE_EN_SLUGS) === slug);
  usePageTitle(fiche ? fiche[lang].title : NOT_FOUND_TITLE[lang]);

  if (!fiche) return <NotFound />;

  return (
    <RolePage
      page={fiche[lang]}
      lang={lang}
      cta={
        <Link to={href(lang, "/fiches-metier/")} className="btn-hero-outline">
          {ALL[lang]}
        </Link>
      }
    />
  );
}

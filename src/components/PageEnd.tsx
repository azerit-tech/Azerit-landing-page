import { Link } from "react-router-dom";
import { Seam } from "./Seam";
import { href, type Lang } from "../lang";

const T = {
  en: "Find the engineer who'll build it with you",
  fr: "Trouvez l'ingénieur qui le construira avec vous",
} as const;

// How a page ends, above the footer: a seam, then the final call as a bare
// mono link in its own cell of the rule grid, to the request form in the
// page's language. The home's words by default; the blog passes its own.
export function PageEnd({ lang, text = T[lang] }: { lang: Lang; text?: string }) {
  return (
    <>
      <Seam />
      <section className="band band-bleed">
        <div className="container cta-final">
          <div className="cta-row">
            <span aria-hidden />
            <Link to={href(lang, "/try")} className="cta-link">
              {text}
            </Link>
            <span aria-hidden />
          </div>
        </div>
      </section>
    </>
  );
}

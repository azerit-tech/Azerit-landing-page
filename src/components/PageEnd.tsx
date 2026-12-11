import { Link } from "react-router-dom";
import { Seam } from "./Seam";
import { href, type Lang } from "../lang";

// the four engineers of the home's people section (components/People), and
// a fifth place left empty: the reader's
const CREW = ["founder", "medalist", "github", "datadog"];

const T = {
  en: { lead: "The fifth one, ", mark: "is yours", go: "Find my engineer" },
  fr: { lead: "Le cinquième, ", mark: "c'est le vôtre", go: "Trouver mon ingénieur" },
} as const;

// How a page ends, above the footer: a seam, then the final call in its own
// cell of the rule grid, the whole cell one link to the request form in the
// page's language. The four engineers float on their islands beside an empty
// fifth place, then "find my engineer" as a big button, the page's own; the
// plain mono line it replaces was flat (Jacques, 2026-12-11). The seam is air under a rounded panel; the home ends on a
// framed panel and drops it, so the two touch.
export function PageEnd({ lang, seam = true }: { lang: Lang; seam?: boolean }) {
  const t = T[lang];
  return (
    <>
      {seam && <Seam />}
      <section className="band band-bleed">
        <div className="container cta-final">
          <Link to={href(lang, "/try")} className="cta-crew">
            <span className="cta-crew-row" aria-hidden>
              {CREW.map((id) => (
                <img key={id} src={`/people/${id}.webp`} alt="" width={429} height={760} loading="lazy" />
              ))}
              <span className="cta-crew-slot">?</span>
            </span>
            <span className="cta-crew-title">
              {t.lead}
              <em>{t.mark}</em>.
            </span>
            <span className="btn-try cta-crew-go">{t.go}</span>
          </Link>
        </div>
      </section>
    </>
  );
}

import { Link } from "react-router-dom";
import { Seam } from "./Seam";

// How a page ends, above the footer: a seam, then the final call as a bare
// mono link in its own cell of the rule grid. The home's words by default;
// the blog passes its own.
export function PageEnd({
  text = "Find the engineer who'll build it with you",
  to = "/try",
}: {
  text?: string;
  to?: string;
}) {
  return (
    <>
      <Seam />
      <section className="band band-bleed">
        <div className="container cta-final">
          <div className="cta-row">
            <span aria-hidden />
            <Link to={to} className="cta-link">
              {text}
            </Link>
            <span aria-hidden />
          </div>
        </div>
      </section>
    </>
  );
}

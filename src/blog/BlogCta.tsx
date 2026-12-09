import { Link } from "react-router-dom";
import { DemoLink } from "../components/DemoLink";
import type { Lang } from "./lang";
import { UI } from "./lang";

// What closes the index and every article: what Azerit does, and the two ways
// in. Set like the about page's contact block.
export function BlogCta({ lang }: { lang: Lang }) {
  const t = UI[lang];
  return (
    <section className="blog-cta">
      <h2>{t.boxTitle}</h2>
      <p>{t.boxText}</p>
      <div className="page-cta-row">
        <Link to="/try" className="btn-try">
          {t.ctaTry}
        </Link>
        <DemoLink className="demo-link">{t.ctaDemo}</DemoLink>
      </div>
    </section>
  );
}

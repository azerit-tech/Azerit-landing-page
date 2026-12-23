import { useEffect, useState } from "react";
import { UI, type Lang } from "./lang";
import { anchor, headings, typo } from "./Prose";

// The contents of a long text (a role's page, an article), beside its reading
// column on a wide screen, after Stripe's guides: a line per heading, the one
// being read lit. A text with fewer than three headings has none; neither
// has a screen too narrow to hold it beside the column (styles.css).
export function Toc({ source, lang }: { source: string; lang: Lang }) {
  const ids = headings(source).map(anchor);
  const [current, setCurrent] = useState("");

  // opened on a section's address: go to it (the page is drawn once loaded,
  // after the browser looked for the section)
  useEffect(() => {
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
  }, []);

  // the heading being read: the last one to have passed under the bar
  useEffect(() => {
    const onScroll = () => {
      const passed = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 140);
      setCurrent(passed.at(-1) ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [source]);

  if (ids.length < 3) return null;
  return (
    <nav className="toc" aria-label={UI[lang].contents}>
      <p>{UI[lang].contents}</p>
      {headings(source).map((title, i) => (
        <a key={ids[i]} href={`#${ids[i]}`} className={ids[i] === current ? "active" : undefined}>
          {typo(title)}
        </a>
      ))}
    </nav>
  );
}

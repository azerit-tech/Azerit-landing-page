import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { blogPath, type Lang } from "./lang";
import { href as inLang } from "../lang";

// Posts are written as plain text with a few markdown marks, so a post file is
// just its words. Blocks are separated by a blank line:
//   ## Heading · - bullet lines · 1. numbered lines · > quote · | table | rows |
//   (first row = header, an optional |---| row under it is skipped) ·
//   :: bars, in percent (first line = caption | a name per series when there
//   are two, then label | value | value) · anything else is a paragraph
// A heading carries an anchor made of its own words (`anchor`), which the
// page's contents link to (blog/Toc.tsx).
// Inside a block: [label](url) links (internal when the url starts with "/";
// write /blog/<slug> in both versions, the French one is sent to /fr/blog/<slug>),
// **bold** and `code` (a search query to copy, kept as typed). Single line
// breaks inside a paragraph are joined with a space.

// French typography: keep "1 000", "68 %", "60 k€", "mot :" and « guillemets »
// from breaking across lines. A no-op on English text, which has none of these.
export function typo(text: string) {
  return text
    .replace(/(\d) (?=\d{3}\b|k?€)/g, "$1\u00a0")
    .replace(/ ([%:;?!»])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0");
}

// a table cell that holds only an amount or a range of amounts ("50 à 60 k€",
// "€50k to €60k", "3 930 €"): kept on one line, a figure cut in two reads badly
const AMOUNT = /^€?\d[\d,. ]*k?(?: k?€)?(?: (?:à|to) €?\d[\d,. ]*k?(?: k?€)?)?$/;

// a block's lines, and whether they are a heading: shared with `headings`
const blocksOf = (source: string) => source.trim().split(/\n\s*\n/).map((block) => block.split("\n").map((l) => l.trim()));
const isHeading = (lines: string[]) => lines[0].startsWith("## ");
// a heading's words without their marks
const plain = (lines: string[]) =>
  lines.join(" ").slice(3).replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\*\*|`/g, "");

// the id of a heading on the page, from its words: "Quel salaire prévoir ?" is "quel-salaire-prevoir"
export function anchor(heading: string) {
  return heading
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// the headings of a text, in order, as plain words
export function headings(source: string) {
  return blocksOf(source).filter(isHeading).map(plain);
}

function inline(raw: string, lang: Lang): ReactNode[] {
  const out: ReactNode[] = [];
  // code is matched first, on the raw text, so typo() never touches a query
  const re = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  const text = raw;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(typo(text.slice(last, m.index)));
    if (m[1] !== undefined) {
      out.push(<code key={m.index}>{m[1]}</code>);
    } else if (m[2] !== undefined) {
      const href = m[3].startsWith("/blog/") ? blogPath(lang, m[3].slice("/blog/".length)) : m[3];
      out.push(
        href.startsWith("/") ? (
          <Link key={m.index} to={href}>
            {typo(m[2])}
          </Link>
        ) : (
          <a key={m.index} href={href} target="_blank" rel="noreferrer">
            {typo(m[2])}
          </a>
        )
      );
    } else {
      out.push(<b key={m.index}>{typo(m[4])}</b>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(typo(text.slice(last)));
  return out;
}

export function Prose({ source, lang }: { source: string; lang: Lang }) {
  // every internal link stays in the article's language, whatever page it
  // leads to (/try as much as /blog/<slug>): src/lang.ts decides
  const local = source.replace(/\]\((\/[^)\s]*)\)/g, (_, path: string) => `](${inLang(lang, path)})`);
  return (
    <>
      {blocksOf(local).map((lines, i) => {
        if (isHeading(lines)) {
          return (
            <h2 key={i} id={anchor(plain(lines))}>
              {inline(lines.join(" ").slice(3), lang)}
            </h2>
          );
        }
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.slice(2), lang)}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\. /.test(l))) {
          return (
            <ol key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.replace(/^\d+\. /, ""), lang)}</li>
              ))}
            </ol>
          );
        }
        if (lines.every((l) => l.startsWith("|"))) {
          const cells = (l: string) => l.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
          const [head, ...rows] = lines.filter((l) => !/^\|[\s|:-]+\|$/.test(l));
          return (
            <div key={i} className="story-table">
              <table>
                <thead>
                  <tr>
                    {cells(head).map((c, j) => (
                      <th key={j}>{inline(c, lang)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, k) => (
                    <tr key={k}>
                      {cells(r).map((c, j) => (
                        <td key={j}>{inline(AMOUNT.test(c) ? c.replace(/ /g, "\u00a0") : c, lang)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (lines.every((l) => l.startsWith(":: "))) {
          const [[caption, ...series], ...rows] = lines.map((l) => l.slice(3).split("|").map((c) => c.trim()));
          const max = Math.max(...rows.flatMap((r) => r.slice(1).map(Number)));
          return (
            <figure key={i} className="story-bars">
              <figcaption>{typo(caption)}</figcaption>
              {series.length > 0 && (
                <p>
                  {series.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </p>
              )}
              <dl>
                {rows.map(([label, ...values]) => (
                  <div key={label}>
                    <dt>{typo(label)}</dt>
                    {values.map((v, j) => (
                      <dd key={j}>
                        <i style={{ width: `${(Number(v) / max) * 74}%` }} />
                        {lang === "fr" ? typo(`${v} %`) : `${v}%`}
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </figure>
          );
        }
        if (lines.every((l) => l.startsWith(">"))) {
          return (
            <blockquote key={i}>{inline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "), lang)}</blockquote>
          );
        }
        return <p key={i}>{inline(lines.join(" "), lang)}</p>;
      })}
    </>
  );
}

export function readingMinutes(source: string) {
  return Math.max(1, Math.round(source.trim().split(/\s+/).length / 200));
}

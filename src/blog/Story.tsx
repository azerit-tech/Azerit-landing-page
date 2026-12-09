import { Link } from "react-router-dom";
import type { Lang } from "./lang";
import { blogPath } from "./lang";
import { artOf } from "./art";
import { categoryLabel, formatDate, type Post } from "./posts";
import { typo } from "./Prose";

// One post in a list (the index, "read next" under an article): a single
// link with the date and the rubrique, the serif headline and the standfirst,
// and the post's illustration on the right when it has one. `lead` is the
// first entry of the index: bigger headline, bigger picture.
export function Story({ post, lang, lead = false }: { post: Post; lang: Lang; lead?: boolean }) {
  const v = post[lang];
  const art = artOf(post.slug);
  const size = lead ? 200 : 132;
  return (
    <Link to={blogPath(lang, post.slug)} className={lead ? "entry entry-lead" : "entry"}>
      <span className="entry-text">
        <span className="entry-meta">
          <time dateTime={post.date}>{formatDate(post.date, lang)}</time> ·{" "}
          <span className="entry-cat">{categoryLabel(post.category, lang)}</span>
        </span>
        <span className="headline">{typo(v.title)}</span>
        <span className="standfirst">{typo(v.description)}</span>
      </span>
      {/* decorative: the headline next to it says what the post is */}
      {art && <img src={art} alt="" width={size} height={size} loading="lazy" />}
    </Link>
  );
}

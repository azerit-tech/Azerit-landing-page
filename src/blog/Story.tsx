import { Link } from "react-router-dom";
import type { Lang } from "./lang";
import { blogPath } from "./lang";
import { artOf } from "./art";
import { categoryLabel, formatDate, type Post } from "./posts";
import { typo } from "./Prose";

// One post in a grid (the index, "read next" under an article): a tile like
// the home's bento, one link. The post's illustration on top when it has
// one, then the rubrique and the date, the serif title and the standfirst.
// `lead` is the first tile of the index: it runs the grid's full width, the
// words on the left and the picture on the right.
export function Story({ post, lang, lead = false }: { post: Post; lang: Lang; lead?: boolean }) {
  const v = post[lang];
  const art = artOf(post.slug);
  const size = lead ? 260 : 168;
  return (
    <li className={lead ? "post-cell post-cell-lead" : "post-cell"}>
      <Link to={blogPath(lang, post.slug)} className="bento-tile post-tile">
        {/* decorative: the title under it says what the post is */}
        {art && <img src={art} alt="" width={size} height={size} loading="lazy" />}
        <span className="post-tile-text">
          <span className="post-tile-meta">
            <span className="post-tile-cat">{categoryLabel(post.category, lang)}</span>
            <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
          </span>
          <span className="post-tile-title">{typo(v.title)}</span>
          <span className="post-tile-lede">{typo(v.description)}</span>
        </span>
      </Link>
    </li>
  );
}

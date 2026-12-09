import type { Lang } from "./lang";
import type { Post } from "./posts";

// The article's picture, credited and linking back to where it comes from.
// A post without one has no figure.
export function PostVisual({ post, lang }: { post: Post; lang: Lang }) {
  const { image } = post;
  if (!image) return null;
  return (
    <figure className="story-figure">
      <img src={image.src} alt={image.alt[lang]} width={image.width} height={image.height} />
      <figcaption>
        {lang === "fr" ? "Image : " : "Image: "}
        <a href={image.href} target="_blank" rel="noreferrer">
          {image.credit}
        </a>
      </figcaption>
    </figure>
  );
}

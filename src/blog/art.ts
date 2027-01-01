// Every post has its own illustration, in two files named after its slug:
// art/<slug>.webp, the scene alone, in the lists; public/blog/art/<slug>.jpg,
// the scene on the site's colours, in the article, share previews and Google.
// Nothing to declare in the post file; the build stops on a post without them.
//
// How they are made, so the next ones match: Nano Banana, image editing mode,
// with the about picture (public/team/review.webp, on white) as the only style
// reference, ratio 1:1, and a prompt that asks for the same voxel look (a small
// scene on a floating square of grass, plain white background, no text, no
// logo) followed by the scene, one idea per post. Then
// scripts/post-picture.mjs cuts the scene out and writes both files.
const ART = import.meta.glob<string>("./art/*.webp", { eager: true, query: "?url", import: "default" });

export function artOf(slug: string): string {
  return ART[`./art/${slug}.webp`];
}

export const PICTURE = { width: 1200, height: 675 };

export function pictureOf(slug: string): string {
  return `/blog/art/${slug}.jpg`;
}

// The list's illustrations: one square picture on white per post, dropped in
// art/ and named after the post's slug (art/<slug>.webp). Nothing to declare
// in the post file; a post without one is listed without a picture.
//
// How they are made (2026-12-09), so the next ones match: Nano Banana, image
// editing mode, with the about picture (public/team/review.webp) as the only
// style reference, ratio 1:1, and a prompt that asks for the same voxel look
// (a small scene on a floating square of grass, plain white background, no
// text, no logo) followed by the scene, one idea per post. Then the white is
// pushed to pure white, the margins trimmed to the scene, and the picture
// saved as a 480px WebP.
const ART = import.meta.glob<string>("./art/*.webp", { eager: true, query: "?url", import: "default" });

export function artOf(slug: string): string | undefined {
  return ART[`./art/${slug}.webp`];
}

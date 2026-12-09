// The list's illustrations: one square picture on white per post, dropped in
// art/ and named after the post's slug (art/<slug>.webp). Nothing to declare
// in the post file; a post without one is listed without a picture.
const ART = import.meta.glob<string>("./art/*.webp", { eager: true, query: "?url", import: "default" });

export function artOf(slug: string): string | undefined {
  return ART[`./art/${slug}.webp`];
}

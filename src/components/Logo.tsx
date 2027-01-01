// The Azerit mascot, a stone screen with a turquoise glass (public/logo.png,
// 228 × 256, cut at the drawing's edge; here at 60 × 67, three times its size on
// the page), the app's own mark: copied from
// app-azerit ui/public (2026-12-11). It replaced the two-facet gem.
export function LogoMark({ size = 20 }: { size?: number }) {
  return (
    <img
      src="/logo-small.png"
      width={size}
      height={Math.round((size * 256) / 228)}
      alt=""
      aria-hidden
      style={{ display: "block" }}
    />
  );
}

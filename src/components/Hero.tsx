import type { ReactNode } from "react";

// The top of a page, under the glass bar (<TopBar sky />, which lies over it):
// one stage for the whole site, so the home, the blog and /about open the
// same way.
// - with a `picture` (the home): the picture full width, the title bottom
//   left, the words and the buttons bottom right;
// - without one (the blog's index, /about): the same box and the same title
//   on a flat wash of the picture's two colours, its sky coming down to the
//   sage floor;
// - `narrow` (an article): the same wash over one reading column, melting
//   into the page's white; the page passes everything that goes in it.
type Wide = { narrow?: false; picture?: ReactNode; title: ReactNode; children: ReactNode };
type Narrow = { narrow: true; children: ReactNode };

export function Hero(props: Wide | Narrow) {
  if (props.narrow) {
    return (
      <header className="hero-narrow">
        <div className="hero-narrow-col">{props.children}</div>
      </header>
    );
  }
  const { picture, title, children } = props;
  return (
    <header className={picture ? "hero-stage" : "hero-stage hero-flat"}>
      {picture}
      <div className="hero-stage-text">
        <h1>{title}</h1>
        <div className="hero-stage-side">{children}</div>
      </div>
    </header>
  );
}

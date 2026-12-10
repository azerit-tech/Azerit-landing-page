import type { ReactNode } from "react";
import { usePageTitle, pageTitle } from "../meta";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { PageEnd } from "../components/PageEnd";
import { Founders } from "../components/Founders";
import { DemoLink } from "../components/DemoLink";
import { Email } from "../components/Email";
import { useLang, type Lang } from "../lang";

// The page's words, in its two languages: the title, the letter, the way to
// reach us.
type Words = {
  title: ReactNode;
  alt: string;
  letter: ReactNode;
  talk: string;
  talkText: string;
  book: string;
  email: string;
};

const T: Record<Lang, Words> = {
  en: {
    title: (
      <>
        We read their <em>code</em> first.
      </>
    ),
    alt: "The two founders as voxel figures, reviewing code on a laptop",
    letter: (
      <>
        <p>Azerit was founded by Centrale engineers.</p>
        <p>
          We've shipped products, reviewed pull requests and run technical interviews, and that
          taught us where to look for a good engineer: in what they've built.
        </p>
        <p>
          So that is where we start. For each role, we look on GitHub for the people who have
          already built what you're looking for.
        </p>
      </>
    ),
    talk: "Talk to us",
    talkText: "An open role you'd like us to try, a question, a partnership.",
    book: "Book a Call",
    email: "or email us",
  },
  fr: {
    title: (
      <>
        Nous lisons leur <em>code</em> d'abord.
      </>
    ),
    alt: "Les deux fondateurs en personnages voxels, en train de relire du code sur un ordinateur portable",
    letter: (
      <>
        <p>Azerit a été fondé par des ingénieurs Centraliens.</p>
        <p>
          Nous avons livré des produits, relu des pull requests et mené des entretiens
          techniques. Cela nous a appris où chercher un bon ingénieur&nbsp;: dans ce qu'il a
          construit.
        </p>
        <p>
          C'est donc par là que nous commençons. Pour chaque poste, nous cherchons sur GitHub les
          personnes qui ont déjà construit ce que vous recherchez.
        </p>
      </>
    ),
    talk: "Contactez-nous",
    talkText: "Un poste ouvert sur lequel vous aimeriez nous essayer, une question, un partenariat.",
    book: "Réserver un appel",
    email: "ou écrivez-nous",
  },
};

// A letter from the founders, in the home's language: the glass bar over the
// stage (Hero, without the home's picture), the title on the left and the
// voxel picture of us reviewing code on the right (public/team/review.webp,
// the one the landing's team panel uses); then the bridge panel with the
// letter in one serif reading column, signed with the founder cards, and a
// way to reach us under a hairline; then the home's page end. It replaced a
// plain white page with a grey contact box (2026-12-09), which itself had
// replaced a hero and three columns of grey sales copy nobody wanted to read
// (2026-11-04). The letter was cut to three short paragraphs on 2026-12-10
// (Jacques's text): no more "two engineers", no paragraph on the software.
export function About() {
  const lang = useLang();
  const t = T[lang];
  usePageTitle(pageTitle(lang, "/about"));

  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <Hero title={t.title}>
          <img
            className="hero-pic"
            src="/team/review.webp"
            alt={t.alt}
            width={600}
            height={588}
            fetchPriority="high"
          />
        </Hero>

        <section className="bridge">
          <article className="bridge-panel">
            <div className="about-body">{t.letter}</div>

            <div className="about-sign">
              <Founders lang={lang} />
            </div>

            <div className="about-contact">
              <h2>{t.talk}</h2>
              <p>{t.talkText}</p>
              <div className="page-cta-row">
                <DemoLink className="btn-try" lang={lang}>
                  {t.book}
                </DemoLink>
                <Email user="jacques" domain="azerit.tech" className="demo-link">
                  {t.email}
                </Email>
              </div>
            </div>
          </article>
        </section>

        <PageEnd lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}

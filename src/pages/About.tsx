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
        <p>
          Azerit is two engineers from Centrale, Lumine and Jacques. We've shipped products,
          reviewed pull requests and run technical interviews, and that taught us where to look
          for a good engineer: in what they've built.
        </p>
        <p>
          So that is where we start. For each role, we look on GitHub for the people who have
          already built something like it, and we read their code before anyone talks to them.
          When we send you an engineer, you can open the projects that got them there.
        </p>
        <p>
          Software we built does the searching: it finds the repositories, reads them at scale
          and drafts each first message, with AI on the heavy lifting. Deciding who fits your
          role stays with us, because it takes an engineer to tell a strong repository from a
          polished profile.
        </p>
        <p>
          That is how two people do the work of an agency. We write to the engineer about their
          own work, and we're on the call with you from the brief to the signed offer.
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
        <p>
          Azerit, ce sont deux ingénieurs de Centrale, Lumine et Jacques. Nous avons livré des
          produits, relu des pull requests et mené des entretiens techniques. Cela nous a appris
          où chercher un bon ingénieur&nbsp;: dans ce qu'il a construit.
        </p>
        <p>
          C'est donc par là que nous commençons. Pour chaque poste, nous cherchons sur GitHub les
          personnes qui ont déjà construit quelque chose de proche, et nous lisons leur code avant
          que quiconque leur parle. Quand nous vous présentons un ingénieur, vous pouvez ouvrir
          les projets qui l'ont amené jusqu'à vous.
        </p>
        <p>
          Un logiciel que nous avons écrit se charge de la recherche&nbsp;: il trouve les dépôts,
          les lit à grande échelle et prépare le brouillon de chaque premier message, l'IA faisant
          le gros du travail. Décider qui convient à votre poste reste notre travail, car il faut
          un ingénieur pour distinguer un dépôt solide d'un profil soigné.
        </p>
        <p>
          C'est ainsi que deux personnes font le travail d'un cabinet. Nous écrivons à
          l'ingénieur à propos de son propre travail, et c'est nous que vous avez au téléphone,
          du brief à l'offre signée.
        </p>
      </>
    ),
    talk: "Contactez-nous",
    talkText: "Un poste ouvert sur lequel vous aimeriez nous essayer, une question, un partenariat.",
    book: "Réserver un appel",
    email: "ou écrivez-nous",
  },
};

// A letter from the two of us, in the home's language: the glass bar over the
// stage (Hero, without the home's picture), the title on the left and the
// voxel picture of us reviewing code on the right (public/team/review.webp,
// the one the landing's team panel uses); then the bridge panel with the
// letter in one serif reading column, signed with the founder cards, and a
// way to reach us under a hairline; then the home's page end. It replaced a
// plain white page with a grey contact box (2026-12-09), which itself had
// replaced a hero and three columns of grey sales copy nobody wanted to read
// (2026-11-04).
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

import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { DemoLink } from "../components/DemoLink";
import { HowLoop } from "../components/HowLoop";
import { Seam } from "../components/Seam";
import { Founders } from "../components/Founders";
import { HeroLoop } from "../components/HeroLoop";
import { People } from "../components/People";
import { Hero } from "../components/Hero";
import { PageEnd } from "../components/PageEnd";
import { href, useLang, type Lang } from "../lang";
import { homeTitle, usePageTitle } from "../meta";
import { FAQ } from "../faq";
import { FEES } from "../fees";

// The page's words, in its two languages. Under each key the notes say what
// the piece is for; the French says the same thing, not more.
type Words = {
  title: ReactNode;
  sub: string;
  cta: string;
  talk: string;
  bridge: string;
  why: { lead: string; text: string; href?: string; more?: string }[];
  quote: string;
  quoteRole: string;
  how: string;
  steps: { title: string; text: string }[];
  hireTitle: string;
  hire: { day: string; text: string }[];
  teamAlt: string;
  team: string;
  // the sales sections (Jacques's SEO audit, 2026-12-09): who we work for,
  // the roles, the fees (src/fees.ts), the questions (src/faq.tsx). Nothing
  // here that the site or Jacques has not already said, and no figure: no
  // price, no percentage, no delay
  forWhom: { title: string; text: string; guide: string; guideLink: string; alt: string };
  // the title of the people's section, and the roles in one line under it,
  // each with its page when it has one (src/roles.ts, in French only)
  roles: { title: string; list: [name: string, path?: string][] };
  feesAlt: string;
};

const T: Record<Lang, Words> = {
  en: {
    title: (
      <>
        A company is the people who build it. We find <em>yours</em>.
      </>
    ),
    sub: "Engineer recruiting for tech companies. We find them on GitHub, read their work, and bring you the one who fits.",
    cta: "Find My Engineer",
    talk: "Talk to Us",
    bridge: "Engineers, found by engineers.",
    // Why hire through us: three columns of the bridge panel, one promise each, in plain sentences (labels and
    // "X, not Y" lines read as a template, 2026-11-04). Where we look and what we read are shown for real further
    // down, so only what the two proof panels don't say lives here. "Already interested in your role" was cut
    // (2026-11-04): any agency can say it, and step 4 already shows the outreach.
    why: [
      { lead: "We send you one engineer.", text: "If it isn't them, we keep looking." },
      { lead: "We've done the job.", text: "Shipped products, reviewed pull requests, run technical interviews." },
      { lead: "You pay when you hire.", text: "One fee, set on the first call from the role.", href: "/pricing", more: "how the fee works" },
    ],
    // DRAFT: the sentence is our suggestion, to be validated or rewritten by
    // Gauthier Favier (CEO, Auditoo) before it ships
    quote: "They didn't send us a pile of CVs. They sent us one engineer, and we hired him.",
    quoteRole: "CEO, Auditoo",
    how: "How it works",
    // The four steps of a search, the four stations of the picture: an
    // explicit title, one line on what it means for the hire. Azerit does the
    // whole run, the client meets the result. On desktop they sit on the
    // clouds under the islands, in one evenly spaced row (HowLoop).
    steps: [
      { title: "Find them on GitHub", text: "The developers who already build what you're hiring for." },
      { title: "Read their code", text: "Commits, pull requests and reviews." },
      { title: "Match them to the role", text: "Their work against what you're hiring for, skill by skill." },
      { title: "Reach out about their work", text: "The kind of message engineers answer." },
    ],
    hireTitle: "A hire at Auditoo",
    // One real hire, told in three dates: the proof between the people we find
    // and the two of us. DRAFT: the role and the days are invented, filled in to
    // see the section, until Jacques gives Auditoo's real ones.
    hire: [
      { day: "Day 0", text: "Gauthier briefs us on the role: a senior full-stack engineer." },
      { day: "Day 6", text: "First call with the engineer we found on GitHub." },
      { day: "Day 21", text: "The offer is signed." },
    ],
    teamAlt: "The two founders as voxel figures, reviewing code on a laptop",
    team: "Who we are",
    forWhom: {
      title: "A recruiting firm for startups and tech SMEs",
      text: "We recruit software engineers for startups and small and mid-sized tech companies, in Paris and the Île-de-France region. Tech recruiting done by engineers: we read the code before we introduce anyone.",
      // the home's link to the hiring guide (SEO audit, 2026-12-09)
      guide: "Hiring on your own?",
      guideLink: "Our guide: how to hire a developer",
      alt: "A voxel startup office on a patch of grass, two engineers at the door, the Eiffel Tower behind",
    },
    roles: {
      title: "The engineers we recruit",
      list: [
        ["Backend"],
        ["Full-stack"],
        ["Lead developer"],
        ["DevOps and SRE"],
        ["Data"],
        ["AI"],
        ["Embedded"],
        ["Founding engineer"],
        ["CTO"],
        ["ERP and cybersecurity"],
      ],
    },
    feesAlt: "Voxel figures: a recruiter and a founder shake hands beside an engineer at a laptop",
  },
  fr: {
    // not the English title in French: the words a French buyer searches for
    // (Jacques's SEO audit, 2026-12-09)
    title: (
      <>
        Le cabinet de recrutement tech qui lit le <em>code</em> avant le CV.
      </>
    ),
    sub: "Recrutement d'ingénieurs pour les entreprises tech. Nous les trouvons sur GitHub, lisons leur travail et vous présentons celui qu'il vous faut.",
    cta: "Trouver mon ingénieur",
    talk: "Échanger avec nous",
    bridge: "Des ingénieurs, trouvés par des ingénieurs.",
    why: [
      { lead: "Nous vous présentons un seul ingénieur.", text: "Si ce n'est pas le bon, nous continuons à chercher." },
      { lead: "Ce métier, nous l'avons fait.", text: "Produits livrés, pull requests relues, entretiens techniques menés." },
      { lead: "Vous payez quand vous recrutez.", text: "Un honoraire au succès, fixé au premier appel selon le poste.", href: "/pricing", more: "comment fonctionnent nos honoraires" },
    ],
    // HELD: no words under Gauthier Favier's name in French until he has
    // validated them (the English sentence is a draft of ours, see T.en.quote).
    // An empty quote leaves the whole section out. The draft, for the day he
    // says yes: "Ils ne nous ont pas envoyé une pile de CV. Ils nous ont
    // envoyé un seul ingénieur, et nous l'avons recruté."
    quote: "",
    quoteRole: "CEO, Auditoo",
    how: "Notre méthode",
    steps: [
      { title: "Les trouver sur GitHub", text: "Les développeurs qui construisent déjà ce pour quoi vous recrutez." },
      { title: "Lire leur code", text: "Commits, pull requests et relectures de code." },
      { title: "Les comparer au poste", text: "Leur travail face à ce que vous cherchez, compétence par compétence." },
      { title: "Leur parler de leur travail", text: "Le genre de message auquel un ingénieur répond." },
    ],
    hireTitle: "Un recrutement chez Auditoo",
    hire: [
      { day: "Jour 0", text: "Gauthier nous présente le poste\u00a0: un ingénieur full-stack senior." },
      { day: "Jour 6", text: "Premier appel avec l'ingénieur que nous avons trouvé sur GitHub." },
      { day: "Jour 21", text: "L'offre est signée." },
    ],
    teamAlt: "Les deux fondateurs en personnages voxels, en train de relire du code sur un ordinateur portable",
    team: "Qui nous sommes",
    forWhom: {
      // "IT" and "informatique": the words French buyers type
      title: "Un cabinet de recrutement IT pour startups et PME tech",
      text: "Nous recrutons des ingénieurs logiciels pour les startups et les PME tech, à Paris et en Île-de-France. Du recrutement informatique fait par des ingénieurs\u00a0: nous lisons le code avant de vous présenter quelqu'un.",
      guide: "Vous recrutez seul\u00a0?",
      guideLink: "Notre guide\u00a0: comment recruter un développeur",
      alt: "Un bureau de startup en voxels sur un carré d'herbe, deux ingénieurs devant la porte, la tour Eiffel derrière",
    },
    roles: {
      title: "Les ingénieurs que nous recrutons",
      list: [
        ["Backend", "/cabinet-recrutement-developpeur-backend"],
        ["Full-stack", "/cabinet-recrutement-developpeur-full-stack"],
        ["Lead dev", "/cabinet-recrutement-developpeur"],
        ["DevOps et SRE", "/cabinet-recrutement-devops-sre"],
        ["Data", "/cabinet-recrutement-data-engineer"],
        ["IA", "/cabinet-recrutement-ingenieur-ia"],
        ["Embarqué", "/cabinet-recrutement-ingenieur-embarque"],
        ["Founding engineer", "/cabinet-recrutement-founding-engineer"],
        ["CTO", "/cabinet-recrutement-cto"],
        ["ERP et cybersécurité", "/cabinet-recrutement-erp-cybersecurite"],
      ],
    },
    feesAlt: "Personnages voxels\u00a0: une recruteuse et un fondateur se serrent la main, à côté d'un ingénieur devant son ordinateur",
  },
};

// Local brand assets. Aurel source: https://www.agilitesolutions.com/projects/a-multi-purpose-space-for-aurel-bgc/
// Iterate and Auditoo marks come from https://iterate.inc/ and https://www.auditoo.eco/.
// Doctrine and GoCanopy marks come from https://www.doctrine.fr/ and https://www.gocanopy.tech/.
// Auditoo's tile points down to its hire, like Clay's case-study tiles.
// Doctrine is the row's big tile, GoCanopy a small one (Jacques, 2026-12-10);
// Doctrine arrives at the right edge, to cross the whole row (2026-12-14).
const CLIENTS = [
  { name: "Doctrine", logo: "/clients/doctrine.svg", id: "doctrine", width: 206, height: 44, wordmark: true },
  { name: "Aurel BGC", logo: "/clients/aurel-bgc.png", id: "aurel", width: 140, height: 50, wordmark: true },
  { name: "Iterate.inc", logo: "/clients/iterate.png", id: "iterate", width: 48, height: 21, wordmark: false },
  { name: "Auditoo", logo: "/clients/auditoo.svg", id: "auditoo", width: 103, height: 23, wordmark: true, href: "#hire" },
  { name: "GoCanopy", logo: "/clients/gocanopy.svg", id: "gocanopy", width: 110, height: 20, wordmark: true },
];

export function Landing() {
  const lang = useLang();
  const t = T[lang];
  const faq = FAQ[lang];
  const fees = FEES[lang];
  usePageTitle(homeTitle(lang));

  return (
    <>
      <TopBar sky lang={lang} />

      <main>
      {/* hero: one full-width picture under the bar, the promise written
          on it. The picture (2:1, Jacques generates it): a tech campus seen
          from above, the central building being finished with cubes from a
          "github" warehouse, the one teal cube on the plaza; the lower third
          an empty plaza the words sit on. It moves: see HeroLoop. The stage
          itself is Hero, shared with the blog and /about. */}
      <Hero
        picture={
          <>
            <HeroLoop />
            <div className="hero-stage-shade" aria-hidden />
          </>
        }
        title={t.title}
      >
        <p className="sub">{t.sub}</p>
        <div className="hero-cta">
          <Link to={href(lang, "/try")} className="btn-hero">
            {t.cta}
          </Link>
          <DemoLink className="btn-hero-outline" lang={lang}>
            {t.talk}
          </DemoLink>
        </div>
      </Hero>
      {/* the bridge: one rounded panel set half on the hero's sage, which
          melts into the page's white behind it. A bento, Clay-style: the
          clients in one row of tiles that slides by, slowly, under the
          panel's faded edges, then what we promise in three tiles. The
          clients were tiles of the grid until there were six of them: a
          third row made the panel too tall, so they scroll (Jacques,
          2026-12-10). The row is written four times to loop without a gap;
          the copies are hidden from readers and from the keyboard */}
      <section className="bridge">
        <div className="bridge-panel">
          <h2>{t.bridge}</h2>
          <div className="bento">
            <div className="bento-marquee">
              <div className="bento-track">
                {[0, 1, 2, 3].map((copy) =>
                  CLIENTS.map((client) => {
                    const mark = (
                      <>
                        <img src={client.logo} alt={client.wordmark ? client.name : ""} width={client.width} height={client.height} />
                        {!client.wordmark && <span>{client.name}</span>}
                      </>
                    );
                    const className = `bento-tile bento-logo client-${client.id}`;
                    const key = `${copy}-${client.id}`;
                    return client.href ? (
                      <a key={key} href={client.href} className={className} aria-hidden={copy > 0 || undefined} tabIndex={copy > 0 ? -1 : undefined}>
                        {mark}
                        <span className="bento-arrow" aria-hidden>↗</span>
                      </a>
                    ) : (
                      <div key={key} className={className} aria-hidden={copy > 0 || undefined}>
                        {mark}
                      </div>
                    );
                  }),
                )}
              </div>
            </div>
            {[2, 4].map((n) => (
              <div key={n} className={`bento-tile bento-ghost ghost-${n}`} aria-hidden />
            ))}
            {t.why.map((cell, i) => (
              <div key={cell.lead} className={`bento-tile bento-why why-${i}`}>
                <b>{cell.lead}</b>
                <p>{cell.text}</p>
                {cell.href && (
                  <Link to={href(lang, cell.href)} className="why-link">
                    {cell.more} <span aria-hidden>→</span>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* a client's own words, alone on the white: the air between the
          bridge panel and How it works (inside the panel it was cramped,
          2026-11-04). DRAFT, see T.quote */}
      {t.quote && (
      <section className="quote">
        <figure className="container quote-inner">
          <img src="/clients/auditoo.svg" alt="Auditoo" width={103} height={23} />
          <blockquote>
            <p>{t.quote}</p>
          </blockquote>
          <figcaption>
            {/* DRAFT: initials until the CEO's portrait comes in */}
            <span className="quote-face" aria-hidden>GF</span>
            <span className="quote-who">
              <b>Gauthier Favier</b>
              <span>{t.quoteRole}</span>
            </span>
          </figcaption>
        </figure>
      </section>
      )}

      {/* the rule grid starts here: from the first panel down the rails run
          unbroken to the footer. The only seam of the home: below it the
          panels touch, one rule between two, no empty strip (Jacques,
          2026-12-11) */}
      <Seam />

      {/* who we work for and where: the words on the left, a startup's
          office in Paris on the right, the way "Who we are" sets its picture
          beside its words */}
      <section className="band">
        <div className="container duo">
          <div className="duo-side">
            <h2>{t.forWhom.title}</h2>
            <p className="duo-lede">{t.forWhom.text}</p>
            <p className="duo-more">
              {t.forWhom.guide}{" "}
              <Link to={href(lang, "/blog/comment-recruter-un-developpeur")}>{t.forWhom.guideLink}</Link>
            </p>
          </div>
          <img className="duo-pic" src="/home/for-whom.webp" alt={t.forWhom.alt} width={840} height={840} loading="lazy" />
        </div>
      </section>

      {/* the engineers we recruit: the roles in one line, then four of the
          kinds we find, as people of the hero's world (People). No lede:
          "already interested in your role" was tried and dropped, every
          agency can say it (2026-11-04). The roles had a band of five tiles
          to themselves, a name each: empty (2026-12-10) */}
      <section className="band">
        <div className="container people">
          <h2>{t.roles.title}</h2>
          <p className="people-roles">
            {t.roles.list.map(([name, path], i) => (
              <Fragment key={name}>
                {i > 0 && " · "}
                {path ? <Link to={href(lang, path)}>{name}</Link> : name}
              </Fragment>
            ))}
          </p>
          <People lang={lang} />
        </div>
      </section>

      {/* how it works: a hire, from the code up. No lede: the Auditoo
          timeline below tells the days (2026-11-04) */}
      <section className="band band-head how-head">
        <div className="container how-title">
          <h2>{t.how}</h2>
        </div>
      </section>
      <section className="band how-band">
        <div className="container how">
          {/* the search as four islands on a cable: a cube out of the
              github towers, read in the ring, set in the wall's one gap, on
              to the post office (HowLoop) */}
          <HowLoop steps={t.steps} />
        </div>
      </section>

      {/* one hire, start to finish: words and dates only, the break
          between the two sections of figures */}
      <section className="band" id="hire">
        <div className="container hire">
          <h2>{t.hireTitle}</h2>
          <ol className="hire-days">
            {t.hire.map((step, i) => (
              <li key={i}>
                <b>{step.day}</b>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* team — framed like every other panel so the rails stay unbroken.
          No "engineers read" title here: the bridge panel says it (2026-11-04) */}
      <section className="band">
        <div className="container team">
          {/* the two of us in the voxel world, reviewing code together, on
              the left; the real faces beside it, under the title */}
          <img
            className="team-pic"
            src="/team/review.webp"
            alt={t.teamAlt}
            width={600}
            height={588}
            loading="lazy"
          />
          <div className="team-side">
            <h2>{t.team}</h2>
            <Founders lang={lang} />
          </div>
        </div>
      </section>

      {/* the fees: three points (src/fees.ts, shared with the pricing page)
          beside the handshake; how much is never written */}
      <section className="band">
        <div className="container duo">
          <div className="duo-side">
            <h2>{fees.title}</h2>
            <ul className="duo-points">
              {fees.points.map((point) => (
                <li key={point.lead}>
                  <b>{point.lead}</b>
                  <span>{point.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <img className="duo-pic" src="/home/fees.webp" alt={t.feesAlt} width={648} height={648} loading="lazy" />
        </div>
      </section>

      {/* the questions, all open: two columns of tiles, one on phones */}
      <section className="band">
        <div className="container sell">
          <h2>{faq.title}</h2>
          <ul className="sell-grid sell-faq">
            {faq.items.map((item) => (
              <li key={item.q} className="bento-tile bento-why">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* the final call (PageEnd, shared with the blog and /about), glued to
          the questions: no seam */}
      <PageEnd lang={lang} seam={false} />
      </main>

      <Footer lang={lang} />
    </>
  );
}

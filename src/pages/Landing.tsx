import type { ReactNode } from "react";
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
  people: string;
  how: string;
  steps: { title: string; text: string }[];
  hireTitle: string;
  hire: { day: string; text: string }[];
  teamAlt: string;
  team: string;
  // the four sales sections (Jacques's SEO audit, 2026-12-09): who we work
  // for, the roles, the fees, the questions. Nothing here that the site or
  // Jacques has not already said, and no figure: no price, no percentage,
  // no delay
  forWhom: { title: string; text: string };
  roles: { title: string; list: string[] };
  fees: { title: string; tiles: { lead: string; text?: string }[]; more: string };
  faq: { title: string; items: { q: string; a: ReactNode }[] };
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
    people: "The kinds of engineers we find",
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
    },
    roles: {
      title: "The engineers we recruit",
      list: ["Backend engineer", "Full-stack engineer", "Data engineer", "Lead developer", "CTO"],
    },
    fees: {
      title: "Fees",
      tiles: [
        { lead: "One fee per engineer hired.", text: "Set on the first call, from the role." },
        { lead: "Invoiced when you hire.", text: "Nothing to pay to start the search." },
        { lead: "No subscription." },
      ],
      more: "the details on the pricing page",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "How is the fee calculated?", a: "One fee per engineer hired, set on the first call, based on the role." },
        { q: "What if we don't hire anyone?", a: "No hire, no fee." },
        {
          q: "How long until the first profile?",
          a: (
            <>
              It depends on the role. <a href="#hire">The hire at Auditoo</a>, further up this page, shows one search
              day by day.
            </>
          ),
        },
        {
          q: "How is this different from an IT services firm?",
          a: "We don't place consultants. We recruit engineers you hire as permanent employees, on your own team.",
        },
      ],
    },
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
    people: "Le genre d'ingénieurs que nous trouvons",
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
    },
    roles: {
      title: "Les ingénieurs que nous recrutons",
      list: ["Ingénieur backend", "Ingénieur full-stack", "Ingénieur data", "Lead dev", "CTO"],
    },
    fees: {
      title: "Honoraires",
      tiles: [
        { lead: "Un honoraire par ingénieur embauché.", text: "Fixé au premier appel, à partir du poste." },
        { lead: "Facturé à l'embauche.", text: "Rien à payer pour lancer la recherche." },
        { lead: "Pas d'abonnement." },
      ],
      more: "le détail sur la page Tarifs",
    },
    faq: {
      title: "Questions fréquentes",
      items: [
        { q: "Comment sont calculés vos honoraires\u00a0?", a: "Un honoraire par ingénieur embauché, fixé au premier appel, selon le poste." },
        { q: "Et si nous n'embauchons personne\u00a0?", a: "Sans embauche, rien à payer." },
        {
          q: "En combien de temps arrive le premier profil\u00a0?",
          a: (
            <>
              Cela dépend du poste. <a href="#hire">Le recrutement chez Auditoo</a>, plus haut sur cette page, montre
              une recherche jour par jour.
            </>
          ),
        },
        {
          q: "Quelle différence avec une ESN\u00a0?",
          a: "Nous ne plaçons pas de consultants. Nous recrutons des ingénieurs que vous embauchez en CDI, chez vous.",
        },
      ],
    },
  },
};

// Local brand assets. Aurel source: https://www.agilitesolutions.com/projects/a-multi-purpose-space-for-aurel-bgc/
// Iterate, RAGLogic and Auditoo marks come from https://iterate.inc/, https://www.raglogic.com/ and https://www.auditoo.eco/.
// Auditoo's tile points down to its hire, like Clay's case-study tiles.
const CLIENTS = [
  { name: "Aurel BGC", logo: "/clients/aurel-bgc.png", id: "aurel", width: 140, height: 50, wordmark: true },
  { name: "Iterate.inc", logo: "/clients/iterate.png", id: "iterate", width: 48, height: 21, wordmark: false },
  { name: "RAGLogic", logo: "/clients/raglogic.svg", id: "raglogic", width: 32, height: 32, wordmark: false },
  { name: "Auditoo", logo: "/clients/auditoo.svg", id: "auditoo", width: 103, height: 23, wordmark: true, href: "#hire" },
];

export function Landing() {
  const lang = useLang();
  const t = T[lang];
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
          clients and what we promise in tiles of mixed widths, the wall
          running on past the panel's edges in empty tiles that fade out
          (we have four clients, the edges never pretend to more) */}
      <section className="bridge">
        <div className="bridge-panel">
          <h2>{t.bridge}</h2>
          <div className="bento">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className={`bento-tile bento-ghost ghost-${n}`} aria-hidden />
            ))}
            {CLIENTS.map((client) => {
              const mark = (
                <>
                  <img src={client.logo} alt={client.wordmark ? client.name : ""} width={client.width} height={client.height} />
                  {!client.wordmark && <span>{client.name}</span>}
                </>
              );
              const className = `bento-tile bento-logo client-${client.id}`;
              return client.href ? (
                <a key={client.id} href={client.href} className={className}>
                  {mark}
                  <span className="bento-arrow" aria-hidden>↗</span>
                </a>
              ) : (
                <div key={client.id} className={className}>
                  {mark}
                </div>
              );
            })}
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
          unbroken to the footer */}
      <Seam />

      {/* who we work for and where, in one short paragraph; then the roles,
          a tile each (the sales sections, see T) */}
      <section className="band">
        <div className="container sell">
          <h2>{t.forWhom.title}</h2>
          <p className="sell-lede">{t.forWhom.text}</p>
        </div>
      </section>

      <Seam />

      <section className="band">
        <div className="container sell">
          <h2>{t.roles.title}</h2>
          <ul className="sell-grid sell-roles">
            {t.roles.list.map((role) => (
              <li key={role} className="bento-tile">
                {role}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Seam />

      {/* the kinds of engineers we find, as people of the hero's world
          (People). No lede: "already interested in your role" was tried and
          dropped, every agency can say it (2026-11-04) */}
      <section className="band">
        <div className="container people">
          <h2>{t.people}</h2>
          <People lang={lang} />
        </div>
      </section>

      <Seam />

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

      <Seam />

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

      <Seam />

      {/* the fees, in the bridge's tiles and other words than its "you pay
          when you hire" tile; how much is never written, the pricing page
          says how */}
      <section className="band">
        <div className="container sell">
          <h2>{t.fees.title}</h2>
          <ul className="sell-grid sell-fees">
            {t.fees.tiles.map((tile, i) => (
              <li key={tile.lead} className="bento-tile bento-why">
                <b>{tile.lead}</b>
                {tile.text && <p>{tile.text}</p>}
                {i === t.fees.tiles.length - 1 && (
                  <Link to={href(lang, "/pricing")} className="why-link">
                    {t.fees.more} <span aria-hidden>→</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Seam />

      {/* the questions, all open: two columns of tiles, one on phones */}
      <section className="band">
        <div className="container sell">
          <h2>{t.faq.title}</h2>
          <ul className="sell-grid sell-faq">
            {t.faq.items.map((item) => (
              <li key={item.q} className="bento-tile bento-why">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* a seam, then the final call (PageEnd, shared with the blog and /about) */}
      <PageEnd lang={lang} />
      </main>

      <Footer lang={lang} />
    </>
  );
}

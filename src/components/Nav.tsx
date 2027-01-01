import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { LogoMark } from "./Logo";
import { Email } from "./Email";
import { href, switchPath, type Lang } from "../lang";
import { ROLE_GROUPS, type MenuGroups } from "../roleLinks";
import { SECTION_DIRS, SECTION_LINKS } from "../sectionLinks";
import { BLOG_GROUPS } from "../blog/links";
import { OFFER_GROUPS } from "../offers";

// The bar's and the footer's words. A page passes its language (useLang);
// the pages with one URL, in English (legal, terms), leave it out.
const T = {
  en: {
    home: "Home",
    roles: "Roles",
    allRoles: "All roles",
    blog: "Blog",
    about: "About",
    cta: "Find My Engineer",
    proof: "the proof is already on GitHub.",
    footAbout: "about",
    footBlog: "blog",
    footEngineers: "for engineers",
    footTerms: "terms",
    footLegal: "legal & privacy",
  },
  fr: {
    home: "Accueil",
    roles: "Métiers",
    allRoles: "Tous les métiers",
    blog: "Blog",
    about: "À propos",
    cta: "Trouver mon ingénieur",
    proof: "la preuve est déjà sur GitHub.",
    footAbout: "à propos",
    footBlog: "blog",
    footEngineers: "pour les ingénieurs",
    footOffers: "offres",
    footTerms: "conditions",
    footLegal: "mentions légales, vie privée",
  },
} as const;

// A menu of the bar: a <details>, so the links are in the page's HTML, for
// search engines, while the menu is closed. A mouse opens it by passing over
// it, and has a moment to come back before it closes; a finger or the
// keyboard opens it by its name. Any other click closes it, and Escape;
// opening another one too (they share a `name`). `base` is how the French
// addresses of its pages start; `all` is the page with the whole list: the
// panel's last line leads there, and so does a mouse's click on the name.
function Menu(props: {
  lang: Lang;
  label: string;
  base: string;
  groups: MenuGroups;
  all: [name: string, path: string];
  className?: string;
}) {
  const { lang, label, base, groups, all, className = "" } = props;
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const menu = useRef<HTMLDetailsElement>(null);
  const hovered = useRef(false);
  const closing = useRef(0);
  const toggle = (open: boolean) => menu.current?.toggleAttribute("open", open);
  const onHover = (over: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovered.current = over;
    clearTimeout(closing.current);
    if (over) toggle(true);
    else closing.current = window.setTimeout(toggle, 180, false);
  };
  useEffect(() => {
    const onClick = (e: Event) => {
      if (!menu.current?.firstElementChild?.contains(e.target as Node)) toggle(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(closing.current);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  return (
    <details
      name="nav"
      className={`nav-menu ${className}`.trim()}
      ref={menu}
      onPointerEnter={onHover(true)}
      onPointerLeave={onHover(false)}
    >
      <summary
        className={`nav-link${switchPath(pathname, "fr").startsWith(href("fr", base)) ? " active" : ""}`}
        onClick={(e) => {
          // already open under the mouse: its click must not close it (detail is 0 from the keyboard)
          if (!hovered.current || e.detail === 0) return;
          e.preventDefault();
          navigate(href(lang, all[1]));
        }}
      >
        {label}
      </summary>
      <div className="nav-menu-panel">
        <div className="nav-menu-groups">
          {groups.map(([title, links]) => (
            <div key={title}>
              <p>{title}</p>
              {links.map(([name, path, hint]) => (
                <NavLink key={path} to={href(lang, path)}>
                  {name}
                  <span>{hint}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </div>
        <NavLink to={href(lang, all[1])} end className="nav-menu-all">
          {all[0]}
        </NavLink>
      </div>
    </details>
  );
}

// `sky` (the landing): a thin frosted-glass bar laid over the hero picture,
// Apple-style, so bar and picture read as one. `blog={false}` (the landing
// too): no blog in the bar, the footer has it.
export function TopBar({ sky = false, lang = "en", blog = true }: { sky?: boolean; lang?: Lang; blog?: boolean }) {
  const t = T[lang];
  return (
    <div className={sky ? "topbar topbar-sky" : "topbar"}>
      <div className="topbar-inner">
        <Link to={href(lang, "/")} className="logo">
          <LogoMark size={18} /> azerit
        </Link>
        <div className="topbar-nav">
          <NavLink
            to={href(lang, "/")}
            end
            className={({ isActive }) => `nav-link nav-secondary nav-home${isActive ? " active" : ""}`}
          >
            {t.home}
          </NavLink>
          <Menu
            lang={lang}
            label={t.roles}
            base="/cabinet-recrutement-"
            groups={ROLE_GROUPS[lang]}
            all={[t.allRoles, "/cabinet-recrutement-informatique-paris"]}
          />
          {lang === "fr" ? (
            <>
              <Menu lang={lang} label="Nos offres" base="/offres" groups={OFFER_GROUPS} all={["Toutes nos offres", "/offres"]} className="nav-offers" />
              {blog && (
                <Menu lang={lang} label={t.blog} base="/blog/" groups={BLOG_GROUPS} all={["Tous les articles", "/blog/"]} className="nav-blog" />
              )}
            </>
          ) : blog && (
            <NavLink
              to={href(lang, "/blog/")}
              className={({ isActive }) => `nav-link nav-secondary${isActive ? " active" : ""}`}
            >
              {t.blog}
            </NavLink>
          )}
          <NavLink
            to={href(lang, "/about")}
            className={({ isActive }) => `nav-link nav-secondary${isActive ? " active" : ""}`}
          >
            {t.about}
          </NavLink>
          <Link to={href(lang, "/try")} className="try-link">
            {t.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}

// The footer carries the address: a recruiting firm you can't write to is
// one you don't trust with a hire. "for engineers" is for the developers we
// contact, who look us up before they answer. Terms and legal have one URL,
// in English, whatever the page's language (href knows). Who we are on one
// side, the links on the other, each its own word group: in mono a word space
// is as wide as the gap between two words, and the links read as one sentence.
// The proof is a span of its own: a phone has no room for it and drops it.
export function Footer({ lang = "en" }: { lang?: Lang }) {
  const t = T[lang];
  return (
    <footer className="footer band">
      <div className="container">
        {/* the year may have turned since the build */}
        <span className="footer-id" suppressHydrationWarning>
          <LogoMark size={13} /> azerit © {new Date().getFullYear()}
          <span className="footer-proof">· {t.proof}</span>
        </span>
        <Email user="jacques" domain="azerit.tech" />
        <nav className="footer-links">
          <Link to={href(lang, "/about")}>{t.footAbout}</Link>
          <Link to={href(lang, "/blog/")}>{t.footBlog}</Link>
          <Link to={href(lang, "/engineers")}>{t.footEngineers}</Link>
          {SECTION_DIRS.map((dir) => (
            <Link key={dir} to={href(lang, `/${dir}/`)}>
              {SECTION_LINKS[dir].name[lang].toLowerCase()}
            </Link>
          ))}
          {"footOffers" in t && <Link to={href(lang, "/offres")}>{t.footOffers}</Link>}
          <Link to={href(lang, "/terms")}>{t.footTerms}</Link>
          <Link to={href(lang, "/legal")}>{t.footLegal}</Link>
        </nav>
      </div>
    </footer>
  );
}

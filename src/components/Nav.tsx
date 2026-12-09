import { Link, NavLink } from "react-router-dom";
import { LogoMark } from "./Logo";
import { Email } from "./Email";
import { href, type Lang } from "../lang";

// The bar's and the footer's words. A page passes its language (useLang);
// the pages with one URL, in English (legal, terms, admin), leave it out.
const T = {
  en: {
    home: "Home",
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
    blog: "Blog",
    about: "À propos",
    cta: "Trouver mon ingénieur",
    proof: "la preuve est déjà sur GitHub.",
    footAbout: "à propos",
    footBlog: "blog",
    footEngineers: "pour les ingénieurs",
    footTerms: "conditions",
    footLegal: "mentions légales et confidentialité",
  },
} as const;

// `sky` (the landing): a thin frosted-glass bar laid over the hero picture,
// Apple-style, so bar and picture read as one.
export function TopBar({ sky = false, lang = "en" }: { sky?: boolean; lang?: Lang }) {
  const t = T[lang];
  // the French bar is longer: on phones it drops links the English one keeps (styles.css)
  const bar = `${sky ? "topbar topbar-sky" : "topbar"}${lang === "fr" ? " topbar-fr" : ""}`;
  return (
    <div className={bar}>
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
          <NavLink
            to={href(lang, "/blog/")}
            className={({ isActive }) => `nav-link nav-secondary${isActive ? " active" : ""}`}
          >
            {t.blog}
          </NavLink>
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

// `plain` is for the pages without rails (/engineers): no rails or crossings,
// just a hairline above the line of links.
// The footer carries the address: a recruiting firm you can't write to is
// one you don't trust with a hire. "for engineers" is for the developers we
// contact, who look us up before they answer. Terms and legal have one URL,
// in English, whatever the page's language (href knows).
export function Footer({ plain = false, lang = "en" }: { plain?: boolean; lang?: Lang }) {
  const t = T[lang];
  return (
    <footer className={plain ? "footer footer-plain" : "footer band"}>
      <div className="container" style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <LogoMark size={13} /> azerit © {new Date().getFullYear()}
        {` · ${t.proof}`}
        <Email user="jacques" domain="azerit.tech" className="footer-mail" />
        <Link to={href(lang, "/about")} style={{ marginLeft: "auto", color: "inherit" }}>
          {t.footAbout}
        </Link>
        <Link to={href(lang, "/blog/")} style={{ color: "inherit" }}>
          {t.footBlog}
        </Link>
        <Link to={href(lang, "/engineers")} style={{ color: "inherit" }}>
          {t.footEngineers}
        </Link>
        <Link to={href(lang, "/terms")} style={{ color: "inherit" }}>
          {t.footTerms}
        </Link>
        <Link to={href(lang, "/legal")} style={{ color: "inherit" }}>
          {t.footLegal}
        </Link>
      </div>
    </footer>
  );
}

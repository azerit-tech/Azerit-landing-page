import { Link, useParams } from "react-router-dom";
import { RolePage } from "../components/RolePage";
import { DemoLink } from "../components/DemoLink";
import { NotFound } from "./NotFound";
import { NOT_FOUND_TITLE, usePageTitle } from "../meta";
import { href, useLang } from "../lang";
import { slugIn } from "../blog/slugs";
import { OFFERS } from "../offers";
import { ROLES } from "../roles";
import { ROLE_EN_SLUGS } from "../roleLinks";

const T = {
  en: { cta: "Find My Engineer", talk: "Talk to Us" },
  fr: { cta: "Trouver mon ingénieur", talk: "Échanger avec nous" },
} as const;

// A role's page (src/roles.ts), in the language of its URL: the sheet it
// shares with a job description (components/RolePage), with the two ways in
// next to the promise and the open jobs of that kind (French pages, so on the
// French one).
export function Role() {
  const { slug } = useParams();
  const lang = useLang();
  const role = ROLES.find((r) => slugIn(lang, r.slug, ROLE_EN_SLUGS) === slug);
  usePageTitle(role ? role[lang].title : NOT_FOUND_TITLE[lang]);

  if (!role) return <NotFound />;

  const t = T[lang];
  return (
    <RolePage
      page={role[lang]}
      lang={lang}
      cta={
        <>
          <Link to={href(lang, "/try")} className="btn-hero">
            {t.cta}
          </Link>
          <DemoLink className="btn-hero-outline" lang={lang}>
            {t.talk}
          </DemoLink>
        </>
      }
      offers={lang === "fr" ? OFFERS.filter((o) => o.role === role.slug) : []}
    />
  );
}

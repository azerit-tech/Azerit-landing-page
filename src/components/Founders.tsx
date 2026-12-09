import { Email } from "./Email";
import { FOUNDERS } from "../links";
import luminePhoto from "../assets/lumine.webp";
import jacquesPhoto from "../assets/jacques.webp";
import type { Lang } from "../lang";

const T = {
  en: {
    lumine: "Co-founder. Centrale Supélec engineer, ex-sales.",
    jacques: "Co-founder. Centrale engineer, computer science research.",
    email: "email",
  },
  fr: {
    lumine: "Cofondatrice. Ingénieure CentraleSupélec, ancienne commerciale.",
    jacques: "Cofondateur. Ingénieur de Centrale, recherche en informatique.",
    email: "email",
  },
} as const;

// The two founder cards, shared by the landing's team panel and /about.
export function Founders({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <div className="team-grid">
      <div className="member">
        <img src={luminePhoto} alt="Lumine Trentelivres" width="84" height="84" loading="lazy" />
        <div className="name">Lumine Trentelivres</div>
        <div className="bio">{t.lumine}</div>
        <div className="links">
          <a href={FOUNDERS[0].linkedin} target="_blank" rel="noreferrer">
            linkedin
          </a>{" "}
          · <Email user="lumine" domain="azerit.tech">{t.email}</Email>
        </div>
      </div>
      <div className="member">
        <img src={jacquesPhoto} alt="Jacques Mougeot" width="84" height="84" loading="lazy" />
        <div className="name">Jacques Mougeot</div>
        <div className="bio">{t.jacques}</div>
        <div className="links">
          <a href={FOUNDERS[1].linkedin} target="_blank" rel="noreferrer">
            linkedin
          </a>{" "}
          · <Email user="jacques" domain="azerit.tech">{t.email}</Email>
        </div>
      </div>
    </div>
  );
}

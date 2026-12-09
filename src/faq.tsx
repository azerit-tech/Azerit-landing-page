import type { ReactNode } from "react";
import type { Lang } from "./lang";

// The home's frequently asked questions, in its two languages. One source
// for the page (Landing) and for its FAQPage structured data
// (scripts/prerender.mjs, through faqText in entry-prerender).
export const FAQ: Record<Lang, { title: string; items: { q: string; a: ReactNode }[] }> = {
  en: {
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
  fr: {
    title: "Questions fréquentes",
    items: [
      { q: "Comment sont calculés vos honoraires ?", a: "Un honoraire par ingénieur embauché, fixé au premier appel, selon le poste." },
      { q: "Et si nous n'embauchons personne ?", a: "Sans embauche, rien à payer." },
      {
        q: "En combien de temps arrive le premier profil ?",
        a: (
          <>
            Cela dépend du poste. <a href="#hire">Le recrutement chez Auditoo</a>, plus haut sur cette page, montre
            une recherche jour par jour.
          </>
        ),
      },
      {
        q: "Quelle différence avec une ESN ?",
        a: "Nous ne plaçons pas de consultants. Nous recrutons des ingénieurs que vous embauchez en CDI, chez vous.",
      },
    ],
  },
};

import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { href, type Lang } from "./lang";

// The home's frequently asked questions, in its two languages. One source
// for the page (Landing) and for its FAQPage structured data
// (scripts/prerender.mjs, through faqText in entry-prerender). When the fee
// is due and the non-exclusivity are /terms (§ 5 and 6) in plain words.
export const FAQ: Record<Lang, { title: string; items: { q: string; a: ReactNode }[] }> = {
  en: {
    title: "Frequently asked questions",
    items: [
      { q: "How is the fee calculated?", a: "20% of the gross annual salary of the person you hire, fixed pay only." },
      {
        q: "When is the fee due?",
        a: (
          <>
            When you hire a candidate we presented to you, within six months of that presentation. You pay half
            when they start, and half at the end of their trial period. What recruitment agencies charge in general:{" "}
            <Link to={href("en", "/blog/prix-cabinet-recrutement-developpeur")}>our guide to agency fees</Link>.
          </>
        ),
      },
      { q: "What if we don't hire anyone?", a: "No hire, no fee." },
      {
        q: "What if the person leaves during the trial period?",
        a: "You don't pay the second half. If they leave in the first two months, we also refund half of the first.",
      },
      {
        q: "How long until the first profile?",
        a: (
          <>
            It depends on the role. <a href="#hire">The hire at Auditoo</a>, further up this page, shows one search
            day by day, and{" "}
            <Link to={href("en", "/blog/delai-recrutement-developpeur")}>our guide to hiring timelines</Link> gives
            the usual delays.
          </>
        ),
      },
      {
        q: "Do you work on an exclusive basis?",
        a: "No. You remain free to work with other recruitment firms or to hire directly.",
      },
      {
        q: "Which engineers do you recruit?",
        a: (
          <>
            Software engineers for startups and tech SMEs: backend, full-stack, data, lead developers and CTOs. For a
            CTO, read <Link to={href("en", "/blog/recruter-un-cto-startup")}>our guide to hiring a CTO</Link>.
          </>
        ),
      },
      { q: "Where do you recruit?", a: "Mostly in Paris and the Île-de-France region, and elsewhere in France for some roles." },
      {
        q: "How is this different from an IT services firm?",
        a: "We don't place consultants. We recruit engineers you hire as permanent employees, on your own team.",
      },
    ],
  },
  fr: {
    title: "Questions fréquentes",
    items: [
      { q: "Comment sont calculés vos honoraires ?", a: "20 % du salaire brut annuel de la personne embauchée, sur le fixe seulement." },
      {
        q: "Quand l'honoraire est-il dû ?",
        a: (
          <>
            Quand vous embauchez un candidat que nous vous avons présenté, dans les six mois qui suivent sa
            présentation. Vous payez la moitié à son arrivée, et l'autre à la fin de sa période d'essai. Ce que coûte un cabinet en général :{" "}
            <Link to={href("fr", "/blog/prix-cabinet-recrutement-developpeur")}>notre guide des prix</Link>.
          </>
        ),
      },
      { q: "Et si nous n'embauchons personne ?", a: "Sans embauche, rien à payer." },
      {
        q: "Et si la personne part pendant la période d'essai ?",
        a: "Vous ne payez pas la seconde moitié. Si elle part dans les deux premiers mois, nous vous remboursons aussi la moitié de la première.",
      },
      {
        q: "En combien de temps arrive le premier profil ?",
        a: (
          <>
            Cela dépend du poste. <a href="#hire">Le recrutement chez Auditoo</a>, plus haut sur cette page, montre
            une recherche jour par jour, et{" "}
            <Link to={href("fr", "/blog/delai-recrutement-developpeur")}>notre guide des délais</Link> donne les
            durées habituelles.
          </>
        ),
      },
      {
        q: "Travaillez-vous en exclusivité ?",
        a: "Non. Vous restez libre de travailler avec d'autres cabinets ou de recruter en direct.",
      },
      {
        q: "Quels ingénieurs recrutez-vous ?",
        a: (
          <>
            Des ingénieurs logiciels pour les startups et les PME tech : backend, full-stack, data, lead dev et CTO.
            Pour un CTO, lisez <Link to={href("fr", "/blog/recruter-un-cto-startup")}>notre guide pour recruter un CTO</Link>.
          </>
        ),
      },
      { q: "Où recrutez-vous ?", a: "Surtout à Paris et en Île-de-France, et en région pour certains postes." },
      {
        q: "Quelle différence avec une ESN ?",
        a: "Nous ne plaçons pas de consultants. Nous recrutons des ingénieurs que vous embauchez en CDI, chez vous.",
      },
    ],
  },
};

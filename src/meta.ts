import { useEffect } from "react";
import type { Lang } from "./lang";

// Every page's title and meta description, in one place: the build bakes them
// into each prerendered HTML file (scripts/prerender.mjs) and the pages set
// the same title in the browser. Search engines render the JavaScript, so a
// different title here would replace the prerendered one in their results.

export const SITE_URL = "https://www.azerit.tech";

export const HOME_TITLE = "Azerit · We Find the Engineer Your Company Needs";

export const PAGES = {
  "/try": {
    title: "Try Azerit on Your Role · Engineer Recruiting from GitHub",
    desc: "Tell us the role you are hiring for. We find on GitHub the engineer who has already built it, read their code and send you the one who fits. No hire, no fee.",
  },
  "/legal": {
    title: "Legal Notice & Privacy Policy · Azerit",
    desc: "Legal notice and privacy policy for Azerit: who publishes the service, what data we collect, why we collect it, how long we keep it and your rights.",
  },
  "/terms": {
    title: "Terms of Sale · Azerit",
    desc: "Terms of sale for Azerit: what the service includes, price and payment, term and cancellation, liability and use of candidate data.",
  },
  "/pricing": {
    title: "Pricing · Azerit · A Fee per Hire, Nothing Before",
    desc: "Azerit charges one fee per engineer hired, set on the first call from the role. No retainer, no subscription, nothing to start a search: no hire, no fee.",
  },
  "/engineers": {
    title: "Got a Message from Azerit? · For Engineers",
    desc: "Why Azerit wrote to you about your code, what we looked at on GitHub, what happens if you answer, and how to never hear from us again.",
  },
  "/about": {
    title: "About · Azerit",
    desc: "Azerit is two engineers from Centrale who read a developer's code before writing to them. Software searches; deciding who fits your role stays with us.",
  },
} as const;

// The same pages in French, under /fr (src/lang.ts). Legal and terms have one
// URL, in English. The English home's description is the one in index.html.
export const HOME_FR = {
  title: "Cabinet de recrutement tech et IT à Paris · Azerit",
  desc: "Azerit recrute vos ingénieurs logiciels à Paris et en Île-de-France. Nous lisons leur code sur GitHub et vous présentons celui qui correspond. Honoraires au succès.",
} as const;

export const PAGES_FR = {
  "/try": {
    title: "Essayez Azerit sur votre poste · Recrutement d'ingénieurs sur GitHub",
    desc: "Décrivez-nous votre poste. Nous trouvons sur GitHub l'ingénieur qui l'a déjà construit, lisons son code et vous le présentons. Sans embauche, rien à payer.",
  },
  "/pricing": {
    // "honoraires", "cabinet de recrutement": the words French buyers type (SEO audit, 2026-12-09)
    title: "Honoraires · Cabinet de recrutement tech au succès · Azerit",
    desc: "Les honoraires d'Azerit, cabinet de recrutement tech : un honoraire par ingénieur embauché, fixé au premier appel selon le poste. Ni acompte, ni abonnement : sans embauche, rien à payer.",
  },
  "/engineers": {
    title: "Vous avez reçu un message d'Azerit ? · Pour les ingénieurs",
    desc: "Pourquoi Azerit vous a écrit à propos de votre code, ce que nous avons regardé sur GitHub, la suite si vous répondez, et comment ne plus recevoir de message.",
  },
  "/about": {
    title: "À propos · Azerit",
    desc: "Azerit, ce sont deux ingénieurs de Centrale qui lisent le code d'un développeur avant de lui écrire. Un logiciel cherche ; nous décidons qui convient à votre poste.",
  },
} as const;

export const homeTitle = (lang: Lang) => (lang === "fr" ? HOME_FR.title : HOME_TITLE);
export const pageTitle = (lang: Lang, path: keyof typeof PAGES_FR) =>
  (lang === "fr" ? PAGES_FR : PAGES)[path].title;

export const NOT_FOUND_TITLE = {
  en: "Page not found · Azerit",
  fr: "Page introuvable · Azerit",
} as const;

export const BLOG_META = {
  en: {
    title: "Blog · Hiring Engineers from Their Code · Azerit",
    desc: "Notes on hiring engineers from their code: sourcing on GitHub, writing outreach engineers answer, and what public code says about a developer.",
  },
  fr: {
    title: "Blog · Recruter des ingénieurs sur leur code · Azerit",
    desc: "Recruter des ingénieurs sur leur code : sourcer sur GitHub, écrire des messages auxquels les développeurs répondent, et ce que le code public dit d'eux.",
  },
} as const;

export const postTitle = (title: string) => `${title} · Azerit`;

// the tab title while the page is open, back to the home one when it leaves
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
    return () => {
      document.title = HOME_TITLE;
    };
  }, [title]);
}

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
    desc: "Azerit charges 20% of the gross annual salary of the engineer you hire, half of it at the end of the trial period. No hire, no fee.",
  },
  "/engineers": {
    title: "Got a Message from Azerit? · For Engineers",
    desc: "Why Azerit wrote to you about your code, what we looked at on GitHub, what happens if you answer, and how to never hear from us again.",
  },
  "/about": {
    title: "About · Azerit",
    desc: "Azerit was founded by Centrale engineers. For each role, we look on GitHub for the people who have already built what you're looking for.",
  },
} as const;

// The same pages in French, under /fr (src/lang.ts). Legal and terms have one
// URL, in English. The English home's description is the one in index.html.
// One page per search: the French home holds "cabinet de recrutement tech",
// the Paris page (src/roles/cabinet-recrutement-informatique-paris.ts) holds
// "informatique" and "IT". With both on the two, Google has to pick one.
export const HOME_FR = {
  title: "Cabinet de recrutement tech à Paris · Azerit",
  desc: "Agence de recrutement tech à Paris et en Île-de-France : nous lisons le code des ingénieurs sur GitHub et vous présentons le bon. Honoraires au succès.",
} as const;

export const PAGES_FR = {
  "/try": {
    title: "Essayez Azerit sur votre poste · Recrutement d'ingénieurs sur GitHub",
    desc: "Décrivez-nous votre poste. Nous trouvons sur GitHub l'ingénieur qui l'a déjà construit, lisons son code et vous le présentons. Sans embauche, rien à payer.",
  },
  "/pricing": {
    // "honoraires", "cabinet de recrutement": the words French buyers type (SEO audit, 2026-12-09)
    title: "Honoraires · Cabinet de recrutement tech au succès · Azerit",
    desc: "Les honoraires d'Azerit, cabinet de recrutement tech : 20 % du salaire brut annuel, dont la moitié à la fin de la période d'essai. Sans embauche, rien à payer.",
  },
  "/engineers": {
    title: "Vous avez reçu un message d'Azerit ? · Pour les ingénieurs",
    desc: "Pourquoi Azerit vous a écrit à propos de votre code, ce que nous avons regardé sur GitHub, la suite si vous répondez, et comment ne plus recevoir de message.",
  },
  "/about": {
    title: "À propos · Azerit",
    desc: "Azerit a été fondé par des ingénieurs Centraliens. Pour chaque poste, nous cherchons sur GitHub les personnes qui ont déjà construit ce que vous recherchez.",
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

// the job descriptions' list (pages/Fiches): what the section is, said under its title too
export const FICHES_META = {
  en: {
    title: "Tech Job Descriptions in France: Roles and Salaries · Azerit",
    desc: "What each tech job title covers, what sets it apart from the titles next to it, and what job postings in the Paris region ask for and pay.",
  },
  fr: {
    title: "Fiches métier de la tech : rôles, missions et salaires · Azerit",
    desc: "Ce que recouvre chaque titre de la tech, ce qui le sépare des titres voisins, et ce que les offres d'Île-de-France demandent et paient.",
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

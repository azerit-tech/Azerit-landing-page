import type { Lang } from "./lang";
import readTheCode from "./posts/read-the-code-not-the-cv";
import firstEmail from "./posts/first-email-engineers-answer";
import degreesProveNothing from "./posts/degrees-prove-nothing-work-does";
import cursorHiresPeople from "./posts/cursor-hires-people-not-roles";
import turbopufferLevels from "./posts/turbopuffer-levels-below-abstraction";
import degreeFilters from "./posts/degree-filters-never-see-their-mistakes";
import sixEngineers from "./posts/six-engineers-76-days";
import aiWidensGap from "./posts/ai-widens-the-engineer-gap";
import tokenKpi from "./posts/token-kpi-manager-is-right";
import exStripe from "./posts/ex-stripe-proves-nothing";
import vcNotRecruiter from "./posts/your-vc-is-not-your-recruiter";
import morePrs from "./posts/more-prs-no-more-features";
import askWhatBreaks from "./posts/ask-what-breaks";
import juniorsCode from "./posts/juniors-only-have-their-code";
import candidatesOutbound from "./posts/candidates-discovered-ai-outbound";
import reviewing from "./posts/reviewing-is-the-skill-to-hire-for";
import searchIsFree from "./posts/search-is-free-context-is-not";
import sourceOnGithub from "./posts/how-to-source-engineers-on-github";
import githubVsLinkedin from "./posts/github-vs-linkedin-for-hiring-engineers";
import recruterDev from "./posts/comment-recruter-un-developpeur";
import prixCabinet from "./posts/prix-cabinet-recrutement-developpeur";
import recruterSenior from "./posts/recruter-un-developpeur-senior";
import recruterUnCto from "./posts/recruter-un-cto-startup";
import delaiRecrutement from "./posts/delai-recrutement-developpeur";
import recruterDataEngineer from "./posts/recruter-un-data-engineer";
import offresTechIdf from "./posts/offres-emploi-tech-ile-de-france";
import cabinetsIa from "./posts/cabinets-recrutement-ia";
import cabinetsParis from "./posts/cabinets-recrutement-tech-paris";
import salaireInfo from "./posts/salaire-informatique-paris";
import transparence from "./posts/transparence-salariale-offre-emploi";
import forwardDeployed from "./posts/forward-deployed-engineer";
import recruterIngenieurIa from "./posts/recruter-un-ingenieur-ia";
import recruterDevops from "./posts/recruter-un-devops";

// To publish a post: write it in a new file under posts/ named after its slug
// (copy one next to it) and import it below. The build prerenders
// /blog/<slug> and /fr/blog/<slug> from this list and adds both to the sitemap.
// A French slug gets its English one in slugs.ts.

export const CATEGORIES = [
  { id: "hiring-signals", en: "Hiring signals", fr: "Signaux de recrutement" },
  { id: "interviews", en: "Interviews", fr: "Entretiens" },
  { id: "ai-teams", en: "AI & engineering teams", fr: "IA et équipes tech" },
  { id: "sourcing", en: "Sourcing & outreach", fr: "Sourcing et approche" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export type Version = {
  title: string;
  // shown in the index and used as the meta description: one sentence
  description: string;
  body: string; // see Prose.tsx for the markup
};

export type Post = {
  slug: string;
  date: string; // YYYY-MM-DD
  author: string;
  category: CategoryId;
  // a picture from the original source, shown with its credit at the top of
  // the article; posts without one have no figure
  image?: {
    src: string; // under public/blog/img/
    width: number;
    height: number;
    alt: { en: string; fr: string };
    credit: string;
    href: string; // the source page the picture comes from
  };
  // the key figure and what it counts. No longer displayed (the drawn cover
  // tile is gone); kept so the post files stay as they are
  cover: {
    figure: { en: string; fr: string };
    caption: { en: string; fr: string };
  };
  sources: { url: string; en: string; fr: string }[];
  en: Version;
  fr: Version;
};

// the hiring guide first, then newest first; posts of the same day keep the
// order below
export const POSTS: Post[] = [
  recruterDev,
  ...[
    cabinetsParis,
    cabinetsIa,
    salaireInfo,
    recruterIngenieurIa,
    recruterDevops,
    forwardDeployed,
    transparence,
    offresTechIdf,
    prixCabinet,
    recruterSenior,
    recruterUnCto,
    delaiRecrutement,
    recruterDataEngineer,
    sourceOnGithub,
    githubVsLinkedin,
    degreesProveNothing,
    cursorHiresPeople,
    turbopufferLevels,
    degreeFilters,
    readTheCode,
    firstEmail,
    sixEngineers,
    aiWidensGap,
    tokenKpi,
    exStripe,
    vcNotRecruiter,
    morePrs,
    askWhatBreaks,
    juniorsCode,
    candidatesOutbound,
    reviewing,
    searchIsFree,
  ].sort((a, b) => b.date.localeCompare(a.date)),
];

export function categoryLabel(id: CategoryId, lang: Lang) {
  return CATEGORIES.find((c) => c.id === id)![lang];
}

export function formatDate(date: string, lang: Lang) {
  // fixed locale and UTC so the date never shifts with the reader's time zone
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

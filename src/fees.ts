import type { Lang } from "./lang";

// How we charge, in three points and the site's two languages. One source
// for the home's fees section (pages/Landing) and the pricing page
// (pages/Pricing); /terms says the same in a contract's words. Never an
// amount, a percentage or a delay: the fee is set on the first call.
export const FEES: Record<Lang, { title: string; points: { lead: string; text: string }[] }> = {
  en: {
    title: "Fees",
    points: [
      { lead: "One fee per engineer hired.", text: "Set on the first call, from the role." },
      { lead: "Invoiced when you hire.", text: "Nothing to pay to start the search." },
      { lead: "No retainer, no subscription.", text: "No hire, no fee." },
    ],
  },
  fr: {
    title: "Honoraires",
    points: [
      { lead: "Un honoraire par ingénieur embauché.", text: "Fixé au premier appel, selon le poste." },
      { lead: "Facturé à l'embauche.", text: "Rien à payer pour lancer la recherche." },
      { lead: "Ni acompte, ni abonnement.", text: "Sans embauche, rien à payer." },
    ],
  },
};

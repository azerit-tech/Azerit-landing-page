import type { Lang } from "./lang";

// How we charge, in three points and the site's two languages. One source
// for the home's fees section (pages/Landing) and the pricing page
// (pages/Pricing). The rate and the guarantee are shown since 2026-12-23
// (Jacques); they are the recruitment agreement's own terms, so change both together.
export const FEES: Record<Lang, { title: string; points: { lead: string; text: string }[] }> = {
  en: {
    title: "Fees",
    points: [
      { lead: "20% of the gross annual salary.", text: "Fixed pay only, once per engineer hired." },
      {
        lead: "Guaranteed until the end of the trial period.",
        text: "Half when the person starts, half at the end of the trial period if they are still there. If they leave in the first two months, we refund half of the first payment.",
      },
      { lead: "No retainer, no subscription.", text: "No hire, no fee." },
    ],
  },
  fr: {
    title: "Honoraires",
    points: [
      { lead: "20 % du salaire brut annuel.", text: "Sur le fixe seulement, une fois par ingénieur embauché." },
      {
        lead: "Garanti jusqu'à la fin de l'essai.",
        text: "La moitié à l'arrivée de la personne, l'autre à la fin de sa période d'essai si elle est encore là. Si elle part dans les deux premiers mois, nous remboursons la moitié du premier versement.",
      },
      { lead: "Ni acompte, ni abonnement.", text: "Sans embauche, rien à payer." },
    ],
  },
};

import type { ReactNode } from "react";
import { BOOKING_URL } from "../links";
import { Email } from "./Email";
import type { Lang } from "../lang";

const SUBJECT = {
  en: "Azerit · a call about a role",
  fr: "Azerit · un appel au sujet d'un poste",
} as const;

// "Book a call" link: opens the booking page when one is configured,
// otherwise falls back to a pre-filled email.
export function DemoLink({
  className,
  children,
  lang = "en",
}: {
  className?: string;
  children: ReactNode;
  lang?: Lang;
}) {
  if (BOOKING_URL) {
    return (
      <a href={BOOKING_URL} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Email user="lumine" domain="azerit.tech" subject={SUBJECT[lang]} className={className}>
      {children}
    </Email>
  );
}

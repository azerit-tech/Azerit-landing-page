import type { Role } from "./roles";
import type { SectionDir } from "./sectionLinks";
import fichesMetier from "./fiches-metier";
import salaires from "./salaires";

// what a section's list says: its tab title and description, its heading
// around the emphasised words, and the words of the way back to it that each
// of its pages carries
type SectionText = {
  title: string;
  desc: string;
  h1: [before: string, em: string, after: string];
  all: string;
};

// A section (src/sectionLinks.ts): its pages, each written like a page by
// role (src/roles.ts) in src/<dir>/<slug>.ts, and its list's words. The name
// in a page's emphasised title is its name in the list.
export type Section = { dir: SectionDir; pages: Role[]; en: SectionText; fr: SectionText };

export const SECTIONS: Section[] = [fichesMetier, salaires];

export const sectionOf = (dir: SectionDir) => SECTIONS.find((s) => s.dir === dir)!;

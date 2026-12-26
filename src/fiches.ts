import type { Role } from "./roles";
import techLead from "./fiches/tech-lead";
import staffEngineer from "./fiches/staff-engineer";
import engineeringManager from "./fiches/engineering-manager";
import vpEngineering from "./fiches/vp-engineering";
import ingenieurQa from "./fiches/ingenieur-qa";

// The job descriptions ("fiches métier"), for someone who searches a job
// title itself ("tech lead", "staff engineer"): what the job is, what sets it
// apart from the titles next to it, and what the postings of the offers study
// ask and pay for that very title. Only for a title no page by role
// (src/roles.ts) already tells: a second page on the same job would repeat
// the first. Written like a page by role, with the same rules on figures, in
// a section of their own (src/ficheLinks.ts): the name in the title's
// emphasis is the fiche's name in the section's list. One file per fiche
// under fiches/.
export const FICHES: Role[] = [techLead, staffEngineer, engineeringManager, vpEngineering, ingenieurQa];

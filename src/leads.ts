export type Lead = { email: string; phone: string; role: string };

// Azerit's app keeps the request, shows it in Prospecting and notifies us
// (platform/apps/api/src/public/site-requests.ts of its repository). Sent as a
// plain form, which a browser posts to another site without asking it first.
const REQUESTS = "https://app.azerit.tech/api/site-requests";

/** Sends the request; true once the app has it, never before. */
export async function sendLead(lead: Lead): Promise<boolean> {
  try {
    return (await fetch(REQUESTS, { method: "POST", body: new URLSearchParams(lead) })).ok;
  } catch {
    return false;
  }
}

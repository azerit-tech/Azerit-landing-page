import { useState } from "react";
import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { sendLead } from "../leads";
import { Email } from "../components/Email";
import { pageTitle, usePageTitle } from "../meta";
import { Hero } from "../components/Hero";
import { Seam } from "../components/Seam";
import { href, useLang } from "../lang";
import { Mascot, type Point } from "../mascot/Mascot";

// The request form, in the home's language: the glass bar over the flat stage
// (Hero) with the ask as its title, then the bridge panel holding the form in
// a white tile beside what we promise, in the home's own tiles. No final call
// under it: it would point back here. The logo's character stands on the
// panel's edge, as Alan's bear leans out of its cards (Jacques, 2026-12-31):
// it waves, reads along while the visitor types, and jumps for joy once the
// request is in.
const T = {
  en: {
    // each title in three pieces: before, the word set in teal italic, after
    title: ["Find my ", "engineer", "."],
    sub: "Tell us who you're hiring. We search GitHub, read code, and come back with the one who fits.",
    email: "work email",
    emailHint: "you@company.com",
    phone: "phone",
    phoneHint: "+33 6 12 34 56 78",
    role: "the role you're hiring for",
    roleHint: "senior backend eng, real-time systems",
    submit: "Find My Engineer",
    sending: "Sending Your Request…",
    // before our address
    failed: "Your request didn't go through. Try again, or write to us:",
    promises: [
      { lead: "No fee until you hire." },
      { lead: "Not the one?", text: "We keep searching." },
      { lead: "We reply within one business day." },
    ] as { lead: string; text?: string }[],
    doneTitle: ["We're on your ", "role", "."],
    // around the visitor's address
    doneSub: ["One of us writes back to ", " within one business day to go through the role with you."],
    received: "✓ request received",
    back: "Back",
  },
  fr: {
    title: ["Trouver mon ", "ingénieur", "."],
    sub: "Dites-nous qui vous cherchez. Nous fouillons GitHub, lisons le code et revenons avec celui qu'il vous faut.",
    email: "email professionnel",
    emailHint: "vous@entreprise.com",
    phone: "téléphone",
    phoneHint: "06 12 34 56 78",
    role: "le poste à pourvoir",
    roleHint: "ingénieur backend senior, systèmes temps réel",
    submit: "Trouver mon ingénieur",
    sending: "Envoi de votre demande…",
    failed: "Votre demande n'est pas partie. Réessayez, ou écrivez-nous\u00a0:",
    promises: [
      { lead: "Aucun honoraire avant l'embauche." },
      { lead: "Ce n'est pas le bon\u00a0?", text: "Nous continuons à chercher." },
      { lead: "Nous répondons sous un jour ouvré." },
    ] as { lead: string; text?: string }[],
    doneTitle: ["Nous nous occupons de votre ", "poste", "."],
    doneSub: ["L'un de nous vous répond à ", " sous un jour ouvré pour parcourir le poste avec vous."],
    received: "✓ demande reçue",
    back: "Retour",
  },
} as const;

// where the visitor is writing: about the end of the words in the field
function caret(field: HTMLInputElement): Point {
  const box = field.getBoundingClientRect();
  return { x: Math.min(box.left + 14 + field.value.length * 8, box.right), y: box.top + box.height / 2 };
}

export function Try() {
  const lang = useLang();
  const t = T[lang];
  usePageTitle(pageTitle(lang, "/try"));
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reading, setReading] = useState<Point | null>(null);
  const read = (e: React.SyntheticEvent) => {
    if (e.target instanceof HTMLInputElement) setReading(caret(e.target));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setFailed(false);
    const sent = await sendLead({ email, phone, role });
    setDone(sent);
    if (sent) setReading(null);
    setFailed(!sent);
    setSubmitting(false);
  };

  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        {done ? (
          <Hero
            title={
              <>
                {t.doneTitle[0]}
                <em>{t.doneTitle[1]}</em>
                {t.doneTitle[2]}
              </>
            }
          >
            <p className="sub">
              {t.doneSub[0]}
              <strong>{email}</strong>
              {t.doneSub[1]}
            </p>
          </Hero>
        ) : (
          <Hero
            title={
              <>
                {t.title[0]}
                <em>{t.title[1]}</em>
                {t.title[2]}
              </>
            }
          >
            <p className="sub">{t.sub}</p>
          </Hero>
        )}
        <section className="bridge">
          <div className={"bridge-panel try-panel" + (done ? " try-done" : "")}>
            <Mascot still="hello" mood={done ? "Saut" : "Coucou"} turn={-0.32} look={reading} />
            {done ? (
              <>
                <div className="check">{t.received}</div>
                <Link to={href(lang, "/")} className="btn-ghost">
                  {t.back}
                </Link>
              </>
            ) : (
              <div className="try-grid">
                <form
                  className="bento-tile try-form"
                  onSubmit={submit}
                  onFocus={read}
                  onInput={read}
                  onBlur={() => setReading(null)}
                >
                  <div className="field">
                    <label htmlFor="email">{t.email}</label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder={t.emailHint}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">{t.phone}</label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      // digits, spaces and the usual separators, at least eight of them
                      pattern="[\d\s\+\.\(\)\-]{8,}"
                      placeholder={t.phoneHint}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="role">{t.role}</label>
                    <input
                      id="role"
                      type="text"
                      required
                      placeholder={t.roleHint}
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn-try" disabled={submitting}>
                    {submitting ? t.sending : t.submit}
                  </button>
                  {failed && (
                    <p className="try-failed" role="alert">
                      {t.failed} <Email user="jacques" domain="azerit.tech" />
                    </p>
                  )}
                </form>
                <ul className="try-promises">
                  {t.promises.map((promise) => (
                    <li key={promise.lead} className="bento-tile bento-why">
                      <b>{promise.lead}</b>
                      {promise.text && <p>{promise.text}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
        <Seam />
      </main>
      <Footer lang={lang} />
    </>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { saveLead } from "../leads";
import { PAGES, usePageTitle } from "../meta";
import { Hero } from "../components/Hero";
import { Seam } from "../components/Seam";

// The request form, in the home's language: the glass bar over the flat stage
// (Hero) with the ask as its title, then the bridge panel holding the form in
// a white tile beside what we promise, in the home's own tiles. No final call
// under it: it would point back here.
const PROMISES: { lead: string; text?: string }[] = [
  { lead: "No fee until you hire." },
  { lead: "Not the one?", text: "We keep searching." },
  { lead: "We reply within one business day." },
];

export function Try() {
  usePageTitle(PAGES["/try"].title);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    await saveLead({ email, role, event: "try_requested" });
    await new Promise((r) => setTimeout(r, 700));
    setDone(true);
    setSubmitting(false);
  };

  return (
    <>
      <TopBar sky />
      <main>
        {done ? (
          <>
            <Hero
              title={
                <>
                  We're on your <em>role</em>.
                </>
              }
            >
              <p className="sub">
                One of us writes back to <strong>{email}</strong> within one business day to go
                through the role with you.
              </p>
            </Hero>
            <section className="bridge">
              <div className="bridge-panel try-done">
                <div className="check">✓ request received</div>
                <Link to="/" className="btn-ghost">
                  Back
                </Link>
              </div>
            </section>
          </>
        ) : (
          <>
            <Hero
              title={
                <>
                  Find my <em>engineer</em>.
                </>
              }
            >
              <p className="sub">
                Tell us who you're hiring. We search GitHub, read code, and come back with the one
                who fits.
              </p>
            </Hero>
            <section className="bridge">
              <div className="bridge-panel">
                <div className="try-grid">
                  <form className="bento-tile try-form" onSubmit={submit}>
                    <div className="field">
                      <label htmlFor="email">work email</label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="role">the role you're hiring for</label>
                      <input
                        id="role"
                        type="text"
                        required
                        placeholder="senior backend eng, real-time systems"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                      />
                    </div>
                    <button type="submit" className="btn-try" disabled={submitting}>
                      {submitting ? "Sending Your Request…" : "Find My Engineer"}
                    </button>
                  </form>
                  <ul className="try-promises">
                    {PROMISES.map((promise) => (
                      <li key={promise.lead} className="bento-tile bento-why">
                        <b>{promise.lead}</b>
                        {promise.text && <p>{promise.text}</p>}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </>
        )}
        <Seam />
      </main>
      <Footer />
    </>
  );
}

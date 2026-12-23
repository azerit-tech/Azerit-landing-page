import { usePageTitle, PAGES } from "../meta";
import { Link } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { Email } from "../components/Email";

export function Terms() {
  usePageTitle(PAGES["/terms"].title);

  return (
    <>
      <TopBar sky />
      <main>
        <Hero narrow>
          <h1 className="story-title">Terms of sale</h1>
        </Hero>
        <div className="story-col story-end legal">
          <p>Last updated: December 9, 2026.</p>

          <h2>1. Scope</h2>
          <p>
            These terms apply to the recruitment assignments Azerit carries out for professional
            clients. Each assignment is covered by a signed recruitment agreement that sets out the
            role, the fees and the party that invoices them. Where the agreement and these terms
            differ, the agreement prevails. For the publisher of this website, see the{" "}
            <Link to="/legal">legal notice</Link>.
          </p>

          <h2>2. The service</h2>
          <p>
            For each role, Azerit identifies candidates, in particular by reading their code,
            approaches them, and holds a first qualification conversation with them. We then present
            each selected candidate to the client as a written profile with our analysis, only with
            the candidate's explicit consent. The date we send that profile is the date of
            presentation.
          </p>
          <p>The decision to hire belongs to the client alone.</p>

          <h2>3. Fees and payment</h2>
          <p>
            The client pays one fee per engineer hired. The fee is set in the recruitment agreement,
            based on the role. It is invoiced upon hiring, following the schedule set in the
            agreement, and is payable within 30 days of the invoice date. VAT is not applicable
            (art. 293 B of the French Tax Code).
          </p>
          <p>
            Late payments bear interest at three times the French legal interest rate, plus a fixed
            €40 recovery fee (French Commercial Code, art. L. 441-10).
          </p>

          <h2>4. Client's commitments</h2>
          <p>The client undertakes to:</p>
          <ul>
            <li>give feedback on each presented candidate within 5 business days;</li>
            <li>
              tell Azerit within 10 business days if a presented candidate was already in its
              hiring process or had been presented by another intermediary, with dated proof;
            </li>
            <li>inform Azerit of any hire of a presented candidate.</li>
          </ul>

          <h2>5. Presentation and fees</h2>
          <p>
            The fee is due if the client hires a candidate presented by Azerit within 6 months of
            that candidate's presentation.
          </p>

          <h2>6. Non-exclusivity</h2>
          <p>
            The client remains free to work with other recruitment firms or to recruit directly.
          </p>

          <h2>7. Confidentiality</h2>
          <p>
            Azerit keeps the client's information confidential during the assignment and for 2 years
            after it ends. The client uses the information it receives about candidates only for the
            recruitment concerned.
          </p>

          <h2>8. Candidate personal data</h2>
          <p>
            Azerit processes candidates' personal data in accordance with the GDPR: it collects it
            lawfully and informs candidates of the processing, as required by article 14 of the GDPR
            when the data was not obtained from them. The client does not keep the data of candidates
            it does not hire beyond the end of the hiring process.
          </p>

          <h2>9. Liability</h2>
          <p>
            Azerit is bound by a best-efforts obligation. Its liability is limited to direct,
            foreseeable damage proven by the client, and capped at the fees paid under the
            assignment concerned. Azerit is not liable for indirect losses such as lost revenue,
            a missed hire, or damage to reputation, nor for events beyond its reasonable control.
          </p>

          <h2>10. Personal data</h2>
          <p>
            The data we process about you as a client (contact details, billing information) is
            handled as described in our <Link to="/legal">privacy policy</Link>.
          </p>

          <h2>11. Changes to these terms</h2>
          <p>
            We may update these terms. Changes do not apply to assignments already covered by a
            signed recruitment agreement, unless both parties agree otherwise in writing.
          </p>

          <h2>12. Governing law and disputes</h2>
          <p>
            These terms are governed by French law. Before any legal action, we will try to settle
            any dispute amicably: write to us and we will reply within 30 days. Failing an amicable
            settlement, disputes between professionals fall under the exclusive jurisdiction of the
            courts of Paris, France.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms: <Email user="lumine" domain="azerit.tech" />.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

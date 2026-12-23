import { Link } from "react-router-dom";
import { typo } from "../blog/Prose";
import { href, useLang } from "../lang";
import { offerName, type Offer } from "../offers";

// Open jobs (src/offers.ts) as the rows of one sheet, each row a link to its
// page, after Linear's and Attio's lists: the job, then who hires, where and
// on what contract, in columns when the sheet is wide enough.
export function OfferList({ offers }: { offers: Offer[] }) {
  const lang = useLang();
  return (
    <ul className="offers">
      {offers.map((o) => (
        <li key={o.slug}>
          <Link to={href(lang, `/offres/${o.slug}`)}>
            <b>{typo(offerName(o))}</b>
            <span className="offers-facts">
              <span>{o.employer}</span>
              <span>{o.place}</span>
              <span>CDI</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

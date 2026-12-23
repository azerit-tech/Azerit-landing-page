import { Link } from "react-router-dom";
import { typo } from "../blog/Prose";
import { href, useLang } from "../lang";
import { offerName, type Offer } from "../offers";

// open jobs (src/offers.ts), one line each, leading to their page
export function OfferList({ offers }: { offers: Offer[] }) {
  const lang = useLang();
  return (
    <ul className="offers">
      {offers.map((o) => (
        <li key={o.slug}>
          <Link to={href(lang, `/offres/${o.slug}`)}>
            <b>{typo(offerName(o))}</b>
            <span>{typo(`${o.place} · CDI · ${o.employer}`)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

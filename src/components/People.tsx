import { useState, type ReactNode } from "react";
import type { Lang } from "../lang";

// "You get the one who fits your role": four of the kinds of engineers we
// find, as figures of the hero's voxel world (one Nano Banana picture cut in
// four, public/people), each on its own little island like How it works'.
// A tag above each says what stands out; hovering (or focusing, or tapping)
// one swaps the figure for a card in its place, under the same tag: the
// proof as it looks and one line on why it matters. On phones the line sits
// under each figure instead. Names, numbers and repos are made up; Datadog
// is real, a name buyers know (it replaced "maintains a 10k★ repo", which
// said little, 2026-11-04). Beside a proof, only a real mark (public/proofs:
// IOI's from Wikimedia, public domain; Datadog's from Simple Icons, in its
// purple): drawn monograms and a drawn medal looked fake (2026-11-05).

type Person = { id: string; tag: string; alt: string; line: string; proof: ReactNode };

const GREENS = ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"];
function seeded(n: number) {
  const x = Math.sin(n * 91.7 + 45.3) * 24634.6345;
  return x - Math.floor(x);
}

const graph = (
  <div className="pp-cells">
    {Array.from({ length: 22 * 7 }, (_, i) => (
      <i key={i} style={{ background: GREENS[seeded(i) > 0.25 ? 1 + Math.floor(seeded(i + 0.5) * 4) : 0] }} />
    ))}
  </div>
);

// the same four people in each language, in the same order
const PEOPLE: Record<Lang, Person[]> = {
  en: [
    {
      id: "founder",
      tag: "ex-founder",
      alt: "A voxel figure in a cream hoodie holding a coffee",
      line: "Has built a product from nothing: ships, picks what matters, talks to users.",
      proof: (
        <div className="pp-co">
          <span>
            <b>Kova</b>
            <small>founder & CTO · 2019–2024</small>
            <em>acquired</em>
          </span>
        </div>
      ),
    },
    {
      id: "medalist",
      tag: "olympiad medalist",
      alt: "A voxel figure with round glasses and a gold medal",
      line: "Solves hard problems fast and knows the algorithms cold.",
      proof: (
        <div className="pp-rank">
          <img className="pp-mark pp-mark-ioi" src="/proofs/ioi.png" alt="IOI" width={44} height={24} />
          <span>
            <b>IOI · gold</b>
            <small>rank 7 of 342</small>
          </span>
        </div>
      ),
    },
    {
      id: "github",
      tag: "top 1% on GitHub",
      alt: "A voxel figure in a denim jacket and a yellow beanie, a laptop under her arm",
      line: "Writes code every day, in the open, so we can read how she works.",
      proof: (
        <div className="pp-graph">
          {graph}
          <small>2,914 contributions this year</small>
        </div>
      ),
    },
    {
      id: "datadog",
      tag: "ex-Datadog",
      alt: "A voxel figure with a grey beard and a work vest, holding a mug",
      line: "Joined early and grew with the company: knows what breaks at scale.",
      proof: (
        <div className="pp-co">
          <img className="pp-mark" src="/proofs/datadog.svg" alt="" width={30} height={30} />
          <span>
            <b>Datadog</b>
            <small>engineer #12 · 2011–2017</small>
            <em>20 → 1,000 people</em>
          </span>
        </div>
      ),
    },
  ],
  fr: [
    {
      id: "founder",
      tag: "ex-fondateur",
      alt: "Un personnage en voxels en sweat à capuche crème, un café à la main",
      line: "A construit un produit à partir de rien\u00a0: livre, choisit ce qui compte, parle aux utilisateurs.",
      proof: (
        <div className="pp-co">
          <span>
            <b>Kova</b>
            <small>fondateur et CTO · 2019–2024</small>
            <em>rachetée</em>
          </span>
        </div>
      ),
    },
    {
      id: "medalist",
      tag: "médaillé aux olympiades",
      alt: "Un personnage en voxels avec des lunettes rondes et une médaille d'or",
      line: "Résout vite des problèmes difficiles et connaît les algorithmes sur le bout des doigts.",
      proof: (
        <div className="pp-rank">
          <img className="pp-mark pp-mark-ioi" src="/proofs/ioi.png" alt="IOI" width={44} height={24} />
          <span>
            <b>IOI · or</b>
            <small>7ᵉ sur 342</small>
          </span>
        </div>
      ),
    },
    {
      id: "github",
      tag: "top 1\u00a0% sur GitHub",
      alt: "Un personnage en voxels en veste en jean et bonnet jaune, un ordinateur portable sous le bras",
      line: "Écrit du code tous les jours, en public\u00a0: nous pouvons lire comment elle travaille.",
      proof: (
        <div className="pp-graph">
          {graph}
          <small>{"2\u00a0914 contributions cette année"}</small>
        </div>
      ),
    },
    {
      id: "datadog",
      tag: "ex-Datadog",
      alt: "Un personnage en voxels à la barbe grise, en gilet de travail, une tasse à la main",
      line: "Arrivé tôt, a grandi avec l'entreprise\u00a0: sait ce qui casse à grande échelle.",
      proof: (
        <div className="pp-co">
          <img className="pp-mark" src="/proofs/datadog.svg" alt="" width={30} height={30} />
          <span>
            <b>Datadog</b>
            <small>{"ingénieur n°\u00a012 · 2011–2017"}</small>
            <em>{"20 → 1\u00a0000 personnes"}</em>
          </span>
        </div>
      ),
    },
  ],
};

export function People({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ul className="pp" onMouseLeave={() => setOpen(null)}>
      {PEOPLE[lang].map((p) => (
        <li key={p.id} className={`pp-one${open === p.id ? " open" : ""}`}>
          <button
            type="button"
            className="pp-fig"
            aria-expanded={open === p.id}
            aria-describedby={`pp-${p.id}`}
            onMouseEnter={() => setOpen(p.id)}
            onFocus={() => setOpen(p.id)}
            onBlur={() => setOpen(null)}
            onClick={() => setOpen(open === p.id ? null : p.id)}
          >
            <span className="pp-tag">{p.tag}</span>
            <img src={`/people/${p.id}.webp`} alt={p.alt} width={429} loading="lazy" />
          </button>
          <div className="pp-card" id={`pp-${p.id}`} role="tooltip">
            {p.proof}
            <p>{p.line}</p>
          </div>
          <p className="pp-line">{p.line}</p>
        </li>
      ))}
    </ul>
  );
}

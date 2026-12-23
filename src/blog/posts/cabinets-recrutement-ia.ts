import type { Post } from "../posts";

// Seven firms ranked on what their own sites say their AI does (read on Dec 23,
// 2026): one point per step of a search handed to it. Ties: tech specialists
// first, then those who show a fee. We wrote it, so we are outside the ranking,
// and the page says so. The funnel is from recruter-un-developpeur-senior.
const post: Post = {
  slug: "cabinets-recrutement-ia",
  date: "2026-12-23",
  author: "Jacques Mougeot",
  category: "ai-teams",
  cover: {
    figure: { en: "7 firms", fr: "7 cabinets" },
    caption: {
      en: "ranked on what their sites say their AI does (December 2026)",
      fr: "classés sur ce que leur site dit de leur IA (décembre 2026)",
    },
  },
  sources: [
    { url: "https://www.factoriel.fr/", en: "Factoriel, how it uses AI", fr: "Factoriel, sa méthode avec l'IA" },
    {
      url: "https://www.opensourcing.com/expertises/agent-ia-recrutement",
      en: "OpenSourcing, its AI agent",
      fr: "OpenSourcing, son agent IA",
    },
    {
      url: "https://www.leonar.app/fr/features/ai-agents/",
      en: "Leonar, the AI agents of Licorne Society's software",
      fr: "Leonar, les agents IA du logiciel de Licorne Society",
    },
    {
      url: "https://www.abbeal.com/fr/recrutement-tech-paris",
      en: "Abbeal, tech recruitment in Paris",
      fr: "Abbeal, recrutement tech à Paris",
    },
    { url: "https://www.muzzo.io/", en: "Muzzo, home page", fr: "Muzzo, accueil" },
    { url: "https://www.hunteed.com/", en: "Hunteed, home page", fr: "Hunteed, accueil" },
    { url: "https://www.anakine.io/", en: "Anakine, home page", fr: "Anakine, accueil" },
    {
      url: "https://digital-strategy.ec.europa.eu/fr/news/ai-omnibus-enters-force",
      en: "European Commission, the new dates of the AI Act",
      fr: "Commission européenne, les nouvelles dates du règlement sur l'IA",
    },
  ],
  en: {
    title: "Recruitment agencies that use AI in France: the ranking",
    description:
      "Seven French recruitment firms ranked on what they really hand to AI, what stays human, and Azerit's approach: an AI that also reads developers' code.",
    body: `
Many recruitment firms say they use AI. Few say what for. We read their sites on December 23, 2026 and ranked seven of them on one question: which steps of a search do they hand to AI?

We are Azerit, a recruitment firm that uses AI too. We did not rank ourselves: our approach has its own section, after the table.

## The ranking

| Firm | What the AI does | What stays human |
|---|---|---|
| 1. Factoriel | Studies the job, targets, sorts CVs, prepares interviews | First contact and the decision |
| 2. OpenSourcing | Searches, sorts, writes first messages, prequalifies | Steering and the final choice |
| 3. Licorne Society | Searches, scores profiles, drafts messages | Approval before anything is sent |
| 4. Abbeal | Spots the people who fit | Contact, meeting, choice |
| 5. Muzzo | Picks the headhunter for your job | The whole search |
| 6. Hunteed | Checks that a candidate fits the job | The search and the interviews |
| 7. Anakine | Not detailed: "in-house AI tools" | Finding, assessing and presenting |

**How we counted.** One point for each step the site says it hands to AI. In a tie, firms that only recruit in tech come first, then those that show a fee. Muzzo and Hunteed are platforms: they hand your job to headhunters or firms. This ranks what they explain, not how good they are: we have used none of them.

## What sets the first three apart

- **Factoriel** builds its own agents, for IT and AI jobs only. No bot writes to candidates, and nobody is turned down without a consultant's review. The fee is on display: 20% on success.
- **OpenSourcing** goes furthest: its agent also writes to candidates and follows up. The firm recruits in every line of work, not only tech, and quotes on request.
- **Licorne Society** develops Leonar, a recruitment software that other firms use too. Its agents wait for a human's approval before each message.

## The innovative one: an AI that also reads code

This is us, so judge for yourself. On the pages we read, none of the seven says its AI reads code. It works from CVs and profiles, which means from what people say about themselves. At Factoriel, the consultant is the one who opens GitHub.

For a developer, we add what they have built. Here is one of our searches, for a senior full-stack developer in Paris:

| Step | People left |
|---|---|
| GitHub accounts around the right projects | 24,154 |
| With a CV we could read | 1,033 |
| Who met the job's criteria | 455 |
| Whose code was read in detail | 18 |
| Who cleared the bar | 3 |

Nobody can open 24,154 accounts by hand. Our software searches, compares each career with the job's criteria and reads code. We approve what gets sent, we call every person, and we decide who you meet.

Two limits. We did not train a model of our own: we built the software around existing ones. And for a job that leaves no public code, such as security or ERP, only the career is left to read.

## Four questions to ask a firm that says it uses AI

1. **Which step does it handle?** "We use AI" can mean a full search or a meeting summary.
2. **Who reviews the people it sets aside?** A good profile with a badly written CV is easily lost.
3. **Does it write to candidates on its own?** The message carries your company's name. Ask to read one.
4. **Can you explain why this person was picked?** If the answer is a score, ask what it is made of.

## What the law will change

In Europe, an AI that sorts or assesses candidates is classed as "high-risk". The rules that come with it apply from December 2, 2027, after a postponement decided in 2026. Until then, personal data law already applies: ask who takes the decision, and whether candidates are told.

If you want to compare firms on price and guarantees instead, here are [thirteen tech recruitment agencies in Paris](/blog/cabinets-recrutement-tech-paris).

Do you work at one of these firms, and is a line wrong? Write to us at the address at the bottom of the page and we will correct it.
`,
  },
  fr: {
    title: "Cabinets de recrutement qui utilisent l'IA : le classement",
    description:
      "Sept cabinets de recrutement classés sur ce qu'ils confient vraiment à l'IA, ce qui reste humain, et l'approche d'Azerit : une IA qui lit aussi le code.",
    body: `
Beaucoup de cabinets de recrutement disent utiliser l'IA. Peu disent pour quoi faire. Nous avons lu leurs sites le 23 décembre 2026, et nous en avons classé sept sur une seule question : quelles étapes d'une recherche confient-ils à l'IA ?

Nous sommes Azerit, un cabinet qui s'en sert aussi. Nous ne nous sommes pas classés : notre approche a sa propre partie, après le tableau.

## Le classement

| Cabinet | Ce que fait l'IA | Ce qui reste humain |
|---|---|---|
| 1. Factoriel | Étudie le poste, cible, trie les CV, prépare les entretiens | Le premier contact et la décision |
| 2. OpenSourcing | Cherche, trie, écrit les premiers messages, préqualifie | Le pilotage et le choix final |
| 3. Licorne Society | Cherche, note les profils, rédige les messages | L'accord avant chaque envoi |
| 4. Abbeal | Repère les personnes qui correspondent | Le contact, la rencontre, le choix |
| 5. Muzzo | Choisit le chasseur de tête pour votre poste | Toute la recherche |
| 6. Hunteed | Vérifie qu'un candidat correspond au poste | La recherche et les entretiens |
| 7. Anakine | Non détaillé : des « outils IA propriétaires » | Trouver, évaluer et présenter |

**Comment nous avons compté.** Un point par étape que le site dit confier à l'IA. À égalité, ceux qui ne recrutent que dans la tech passent devant, puis ceux qui affichent un prix. Muzzo et Hunteed sont des plateformes : elles confient votre poste à des chasseurs ou à des cabinets. Ce classement note ce qu'ils expliquent, pas leur qualité : nous n'avons fait appel à aucun d'eux.

## Ce qui distingue les trois premiers

- **Factoriel** construit ses propres agents, pour l'informatique et l'IA seulement. Aucun robot n'écrit aux candidats, et personne n'est écarté sans la relecture d'un consultant. Le prix est affiché : 20 % au succès.
- **OpenSourcing** va le plus loin : son agent écrit aussi aux candidats et les relance. Le cabinet recrute dans tous les secteurs, pas seulement la tech, et fait un devis sur demande.
- **Licorne Society** développe Leonar, un logiciel de recrutement que d'autres cabinets utilisent. Ses agents attendent l'accord d'un humain avant chaque message.

## La solution innovante : une IA qui lit aussi le code

C'est nous, alors jugez par vous-même. Sur les pages que nous avons lues, aucun des sept ne dit que son IA lit du code. Elle part des CV et des profils, donc de ce que les gens disent d'eux-mêmes. Chez Factoriel, c'est le consultant qui ouvre GitHub.

Pour un développeur, nous ajoutons ce qu'il a construit. Voici une de nos recherches, pour un développeur full-stack senior à Paris :

| Étape | Personnes restantes |
|---|---|
| Comptes GitHub autour des bons projets | 24 154 |
| Avec un CV lisible | 1 033 |
| Qui remplissaient les critères du poste | 455 |
| Dont le code a été lu en détail | 18 |
| Qui ont passé la barre | 3 |

Personne ne peut ouvrir 24 154 comptes à la main. Notre logiciel cherche, compare chaque parcours aux critères du poste et lit du code. Nous validons ce qui part, nous appelons chaque personne, et nous décidons qui vous rencontrez. Le détail est dans [comment nous lisons le code](/cabinet-recrutement-code-github).

Deux limites. Nous n'avons pas entraîné notre propre modèle : nous avons construit le logiciel autour de modèles existants. Et pour un métier qui ne laisse pas de code public, comme la cybersécurité ou l'ERP, il ne reste que le parcours à lire.

## Quatre questions à poser à un cabinet qui dit utiliser l'IA

1. **De quelle étape s'occupe-t-elle ?** « Nous utilisons l'IA » peut désigner une recherche entière ou un simple compte rendu de réunion.
2. **Qui revoit les personnes qu'elle écarte ?** Un bon profil au CV mal écrit se perd facilement.
3. **Écrit-elle seule aux candidats ?** Le message porte le nom de votre entreprise. Demandez à en lire un.
4. **Pouvez-vous m'expliquer pourquoi cette personne ?** Si la réponse est une note, demandez de quoi elle est faite.

## Ce que la loi va changer

En Europe, une IA qui trie ou évalue des candidats est classée « à haut risque ». Les règles qui vont avec s'appliquent à partir du 2 décembre 2027, après un report décidé en 2026. D'ici là, le droit des données personnelles s'applique déjà : demandez qui prend la décision, et si les candidats sont prévenus.

Pour comparer plutôt les prix et les garanties, voici [treize cabinets de recrutement tech à Paris](/blog/cabinets-recrutement-tech-paris). Et si c'est un spécialiste de l'IA que vous voulez embaucher, lisez [recruter un ingénieur IA](/blog/recruter-un-ingenieur-ia).

Vous travaillez dans l'un de ces cabinets, et une ligne est fausse ? Écrivez-nous à l'adresse en bas de page, nous la corrigerons.
`,
  },
};

export default post;

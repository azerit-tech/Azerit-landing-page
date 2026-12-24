import type { Post } from "../posts";

// Internal figures (the six roles): counted from the Azerit app's pipeline
// (get_pipeline: outreach.contacted, counts.replied / interview / sent) on
// 2026-12-09, for the six senior engineering roles worked since October 2026.
// Aggregates only, no client or candidate named.

const post: Post = {
  slug: "prix-cabinet-recrutement-developpeur",
  date: "2026-12-10",
  author: "Jacques Mougeot",
  category: "sourcing",
  cover: {
    figure: { en: "20–25 %", fr: "20–25 %" },
    caption: {
      en: "of the annual gross salary: what most agencies charge per hire",
      fr: "du salaire annuel brut : ce que facturent la plupart des cabinets",
    },
  },
  sources: [
    {
      url: "https://www.licornesociety.com/blog/combien-coute-cabinet-recrutement-tarif",
      en: "Licorne Society, how much a recruitment agency costs (fees, deposit, flat fee, RPO day rate, guarantees, LinkedIn Recruiter)",
      fr: "Licorne Society, combien coûte un cabinet de recrutement (honoraires, acompte, forfait, TJM RPO, garanties, LinkedIn Recruiter)",
    },
    {
      url: "https://www.jedha.co/financement-formations/cabinet-de-recrutement-informatique",
      en: "Jedha, IT recruitment agencies in France (success fees, monthly flat fee, replacement guarantees)",
      fr: "Jedha, les cabinets de recrutement informatique (honoraires au succès, forfait mensuel, garanties de remplacement)",
    },
    {
      url: "https://kitalent.com/fr/executive-search-fees",
      en: "KiTalent, executive search fees and the payment in thirds",
      fr: "KiTalent, les honoraires d'executive search et le paiement en trois tiers",
    },
    {
      url: "https://www.blogdumoderateur.com/combien-gagnent-developpeurs-france-2025/",
      en: "Blog du Modérateur, developer salaries in France from the Stack Overflow 2025 survey",
      fr: "Blog du Modérateur, les salaires des développeurs en France d'après l'enquête Stack Overflow 2025",
    },
    {
      url: "https://www.entreprises.cci-paris-idf.fr/web/rh/periodes-d-essai-et-probatoire",
      en: "CCI Paris Île-de-France, trial periods (French Labour Code, article L1221-19)",
      fr: "CCI Paris Île-de-France, périodes d'essai (Code du travail, article L1221-19)",
    },
  ],
  en: {
    title: "Recruitment agency fees for developers: the real costs",
    description:
      "What a recruitment agency costs to hire a developer in France: 20 to 25% of gross salary, retainer, flat fee, RPO, guarantees, and what to negotiate.",
    body: `
You have a developer to hire, an agency sends you its terms, and the line that matters says "20% of the annual gross salary". Is that expensive? It depends on what's behind it, and on three clauses most people sign without reading.

Here are the market figures, sourced, then ours: what a search actually takes, counted over six engineering roles.

## How much does an agency cost for a developer?

In France, most agencies bill **a percentage of the hired person's annual gross salary**, paid on success. Licorne Society puts most agencies between 20 and 27%, Jedha between 16 and 25% for IT recruiting. The two overlap on **20 to 25%**: that's the range to expect.

In euros, using the medians of the Stack Overflow 2025 survey for France:

- a full-stack developer, about €50,000 a year: **€10,000 to €12,500** in fees;
- a back-end developer, about €61,800 a year: **€12,400 to €15,500**.

These are medians. On a senior or a lead, the salary goes up and the fee follows, mechanically.

## The pricing models

**Success fee.** You pay only if someone is hired. It's the most common model for developers. The catch: the agency is paid for a signature, not for a good hire. When several agencies work the same role, the first CV through the door wins, and speed beats fit.

**Retainer, or deposit.** Some agencies ask for a deposit at launch, usually a quarter to a third of the total fee according to Licorne Society. In executive search, the range rises to 25 to 35% of annual cash compensation (KiTalent), paid in thirds: one at signature, one at the shortlist or after 30 days, one at hire. KiTalent itself notes that two thirds can then be due on calendar milestones, even if the shortlist is weak.

**Flat fee.** An amount set in advance, independent of the final salary: between €10,000 and €30,000 according to Licorne Society. It's worth it when the salary is high, less so on a junior.

**RPO, or outsourced recruiting.** A recruiter works for you, paid by the day or the month, whether the role is filled or not. Licorne Society puts the day rate between €450 and €650. Full time, around twenty days a month, that's €9,000 to €13,000 a month. It makes sense if you have several roles to fill over several months, rarely for one.

**Freelance recruiter.** Each sets their own rates, often on success as well. Same reading grid as an agency: what's included, which base, which guarantee.

## What's actually included

A 20% fee can pay for very different work. Ask the agency to describe, for your role:

- where it looks (its own pool, LinkedIn, GitHub, referrals);
- who reads the profiles, and whether anyone can judge code;
- how many candidates you'll see, and with what in hand: a CV, or the reasons each one fits;
- who handles scheduling, references and the offer.

To give an idea of the volume, here are our numbers. Across six senior engineering roles worked since October 2026, we wrote to **1,141 engineers**. **215 replied** (19%, "no thanks" included). **53** had a call with us. **25** were presented to the client.

So it takes about **46 engineers contacted, 9 replies and 2 calls for every candidate presented.** That's what a success fee pays for when the work is done properly. An agency that sends you five CVs three days after the brief didn't do that work: it went through its database.

## Replacement guarantees

Almost every agency offers one: if the person leaves or is let go during the trial period, the agency finds a replacement for free, or refunds part of the fee. The usual length is **3 months** (Licorne Society), sometimes 3 to 4 months (Jedha).

That's where you need to look closely. For an executive on a permanent contract, French law allows **a 4-month trial period, renewable up to 8 months** if the industry agreement allows it (Labour Code, article L1221-19). A 3-month guarantee therefore ends before the trial period does. The fourth month, and the renewal if there is one, aren't covered.

Also check the form: a free replacement, a refund pro rata to the time worked, or a full refund. They're not worth the same if you no longer trust the agency.

## Agency, in-house or job board?

**A job board** costs little to publish on, but it only reaches people who are looking. Good developers who are happy where they are rarely read job posts. You'll get applications, often many, rarely the ones you would have picked.

**In-house recruiting** has no fee, but it has a cost. A LinkedIn Recruiter seat runs around €6,000 a year per recruiter (Licorne Society). And above all there's time: from our numbers above, 46 personal messages per candidate presented, each written after reading the person's work. On GitHub, count [15 to 30 minutes per good candidate](/blog/how-to-source-engineers-on-github). For a CTO who also has to ship, that's weeks.

**An agency** is worth it when that time costs you more than the fee, and when it finds people you wouldn't have reached yourself. If it only gives you a LinkedIn search you could have run, you're paying 20% for a search.

## How to negotiate

1. **The calculation base.** Fixed salary only, or fixed plus variable, or the full package? Write it down. On equal percentages, the base changes the bill.
2. **The guarantee length.** Ask for it to cover the whole trial period, renewal included, not just 3 months.
3. **The form of the guarantee.** A pro-rata refund rather than a replacement only, especially if the first search went badly.
4. **The deposit.** No deposit on a non-exclusive search. If you give exclusivity, ask for a deadline and commitments on volume in return.
5. **The percentage.** It moves more than you think when you have several roles, or when the salary is high. A cap in euros is also negotiable.
6. **The proof.** Ask what the agency will send you for each candidate. A CV alone isn't enough to judge a developer: you want to know what they built.

Last tip: when an agency writes to candidates, its messages carry your company's name. Ask to see them. A generic message burns the people you'd most like to hire. On that point, see [the first email engineers answer](/blog/first-email-engineers-answer).

## And Azerit?

We're a recruiting firm too, [for developers](/cabinet-recrutement-developpeur). We charge per hire: nothing to start a search, no retainer, no subscription, and 20% of the fixed annual salary per engineer hired: half when they start, half at the end of the trial period if they are still there. Everything is on [our pricing page](/pricing).
`,
  },
  fr: {
    title: "Prix d'un cabinet de recrutement développeur : les vrais coûts",
    description:
      "Ce que coûte un cabinet pour recruter un développeur : 20 à 25 % du brut annuel, retainer, forfait, RPO, garanties de remplacement, et ce qu'il faut négocier.",
    body: `
Vous avez un développeur à recruter, un cabinet vous envoie ses conditions, et la ligne qui compte dit « 20 % du salaire annuel brut ». C'est cher ? Ça dépend de ce qu'il y a derrière, et de trois clauses que la plupart des gens signent sans les lire.

Voici les chiffres du marché, sourcés, puis les nôtres : ce que demande vraiment une recherche, compté sur six postes d'ingénieurs.

## Combien coûte un cabinet pour un développeur ?

En France, la plupart des cabinets facturent **un pourcentage du salaire annuel brut de la personne recrutée**, payé au succès. Licorne Society situe la majorité des cabinets entre 20 et 27 %, Jedha entre 16 et 25 % pour le recrutement informatique. Les deux se recoupent sur **20 à 25 %** : c'est la fourchette à attendre.

En euros, avec les médianes de l'enquête Stack Overflow 2025 pour la France :

- un développeur full-stack, autour de 50 000 € par an : **10 000 à 12 500 €** d'honoraires ;
- un développeur back-end, autour de 61 800 € par an : **12 400 à 15 500 €**.

Ce sont des médianes. Sur un senior ou un lead, le salaire monte et les honoraires suivent, mécaniquement.

## Les modèles de facturation

**Au succès.** Vous ne payez que si quelqu'un est embauché. C'est le modèle le plus courant pour les développeurs. Le revers : le cabinet est payé pour une signature, pas pour un bon recrutement. Quand plusieurs cabinets travaillent le même poste, le premier CV arrivé gagne, et la vitesse passe avant la justesse.

**Retainer, ou acompte.** Certains cabinets demandent un acompte au lancement, en général un quart à un tiers des honoraires totaux selon Licorne Society. En executive search, la fourchette monte à 25 à 35 % de la rémunération annuelle (KiTalent), payés en trois tiers : un à la signature, un à la shortlist ou à 30 jours, un à l'embauche. KiTalent relève lui-même que deux tiers peuvent alors être dus sur des jalons de calendrier, même si la shortlist est faible.

**Forfait.** Un montant fixé d'avance, indépendant du salaire final : entre 10 000 et 30 000 € selon Licorne Society. Intéressant quand le salaire est élevé, moins sur un junior.

**RPO, ou recrutement externalisé.** Un recruteur travaille pour vous, payé à la journée ou au mois, que le poste soit pourvu ou non. Licorne Society situe le tarif journalier entre 450 et 650 €. À temps plein, une vingtaine de jours par mois, ça fait 9 000 à 13 000 € par mois. Ça se défend si vous avez plusieurs postes à pourvoir sur plusieurs mois, rarement pour un seul.

**Recruteur freelance.** Chacun fixe ses tarifs, souvent au succès lui aussi. Même grille de lecture qu'un cabinet : ce qui est inclus, quelle base, quelle garantie.

## Ce qui est vraiment inclus

Des honoraires de 20 % peuvent payer des travaux très différents. Demandez au cabinet de décrire, pour votre poste :

- où il cherche (son vivier, LinkedIn, GitHub, la cooptation) ;
- qui lit les profils, et si quelqu'un sait juger du code ;
- combien de candidats vous verrez, et avec quoi en main : un CV, ou les raisons pour lesquelles chacun colle au poste ;
- qui gère les agendas, les références et l'offre.

Pour donner une idée du volume, voici nos chiffres. Sur six postes d'ingénieurs confirmés ou seniors menés depuis octobre 2026, nous avons écrit à **1 141 ingénieurs**. **215 ont répondu** (19 %, « non merci » compris). **53** ont eu un appel avec nous. **25** ont été présentés au client.

Il faut donc environ **46 ingénieurs contactés, 9 réponses et 2 appels pour chaque candidat présenté.** C'est ça que paient des honoraires au succès quand le travail est fait. Un cabinet qui vous envoie cinq CV trois jours après le brief n'a pas fait ce travail : il a ouvert sa base.

## Les garanties de remplacement

Presque tous les cabinets en proposent une : si la personne part ou est remerciée pendant la période d'essai, le cabinet relance la recherche gratuitement, ou rembourse une partie des honoraires. La durée habituelle est de **3 mois** (Licorne Society), parfois 3 à 4 mois (Jedha).

C'est là qu'il faut regarder de près. Pour un cadre en CDI, la loi permet **une période d'essai de 4 mois, renouvelable jusqu'à 8 mois** si l'accord de branche le prévoit (Code du travail, article L1221-19). Une garantie de 3 mois s'arrête donc avant la fin de l'essai. Le quatrième mois, et le renouvellement s'il y en a un, ne sont pas couverts.

Vérifiez aussi la forme : remplacement gratuit, remboursement au prorata du temps passé, ou remboursement intégral. Ça ne vaut pas la même chose si vous n'avez plus confiance dans le cabinet.

## Cabinet, recrutement en interne ou job board ?

**Un job board** coûte peu à publier, mais ne touche que ceux qui cherchent. Les bons développeurs bien installés lisent rarement les annonces. Vous aurez des candidatures, souvent beaucoup, rarement celles que vous auriez choisies.

**Le recrutement en interne** n'a pas d'honoraires, mais il a un coût. Une licence LinkedIn Recruiter, c'est environ 6 000 € par an et par recruteur (Licorne Society). Et surtout du temps : d'après nos chiffres plus haut, 46 messages personnels par candidat présenté, chacun écrit après avoir lu le travail de la personne. Sur GitHub, comptez [15 à 30 minutes par bon candidat](/blog/how-to-source-engineers-on-github). Pour un CTO qui doit aussi livrer, ça fait des semaines.

**Un cabinet** vaut le coup quand ce temps vous coûte plus cher que ses honoraires, et quand il trouve des gens que vous n'auriez pas atteints seul. S'il vous apporte une recherche LinkedIn que vous auriez pu faire, vous payez 20 % pour une recherche.

## Comment négocier

1. **La base de calcul.** Fixe seul, fixe et variable, ou package complet ? Écrivez-le. À pourcentage égal, la base change la facture.
2. **La durée de la garantie.** Demandez qu'elle couvre toute la période d'essai, renouvellement compris, pas seulement 3 mois.
3. **La forme de la garantie.** Un remboursement au prorata plutôt qu'un simple remplacement, surtout si la première recherche s'est mal passée.
4. **L'acompte.** Pas d'acompte sur une recherche non exclusive. Si vous donnez l'exclusivité, demandez en échange un délai et des engagements de volume.
5. **Le pourcentage.** Il bouge plus qu'on ne croit quand vous avez plusieurs postes, ou quand le salaire est élevé. Un plafond en euros se négocie aussi.
6. **La preuve.** Demandez ce que le cabinet vous enverra pour chaque candidat. Un CV seul ne suffit pas à juger un développeur : vous voulez savoir ce qu'il a construit.

Dernier conseil : quand un cabinet écrit aux candidats, ses messages portent le nom de votre entreprise. Demandez à les voir. Un message générique grille les gens que vous voudriez le plus recruter. Sur ce point, voir [le premier email auquel les ingénieurs répondent](/blog/first-email-engineers-answer).

## Et Azerit ?

Nous sommes aussi un cabinet, [pour les développeurs](/cabinet-recrutement-developpeur). Nous facturons au recrutement : rien pour lancer une recherche, ni acompte ni abonnement, et 20 % du salaire fixe annuel par ingénieur recruté : la moitié à son arrivée, l'autre à la fin de sa période d'essai s'il est encore là. Tout est sur [notre page tarifs](/pricing).
`,
  },
};

export default post;

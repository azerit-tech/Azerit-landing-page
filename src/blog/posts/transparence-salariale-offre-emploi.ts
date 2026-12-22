import type { Post } from "../posts";

// The law: read in the bill as tabled (Senate no. 944, Sep 10, 2026), articles
// 1, 3, 4 and 21; progress file checked on Dec 23, 2026. To update when the
// bill moves. The figures: our own reading of the tech postings of direct
// employers in Île-de-France, Oct 4 to Dec 22, 2026 (company_jobs, app-azerit;
// same postings as offres-emploi-tech-ile-de-france). No employer is named.
const post: Post = {
  slug: "transparence-salariale-offre-emploi",
  date: "2026-12-23",
  author: "Jacques Mougeot",
  category: "hiring-signals",
  cover: {
    figure: { en: "€15k", fr: "15 k€" },
    caption: {
      en: "median width of the pay ranges shown in tech postings in the Paris region (Azerit, late 2026)",
      fr: "largeur médiane des fourchettes affichées dans les offres tech en Île-de-France (Azerit, fin 2026)",
    },
  },
  sources: [
    {
      url: "https://www.senat.fr/leg/pjl25-944.html",
      en: "French Senate, bill no. 944 transposing directive (EU) 2023/970, as tabled on Sep 10, 2026 (articles 1, 3, 4 and 21)",
      fr: "Sénat, projet de loi n° 944 transposant la directive (UE) 2023/970, texte déposé le 10 septembre 2026 (articles 1er, 3, 4 et 21)",
    },
    {
      url: "https://www.senat.fr/dossier-legislatif/pjl25-944.html",
      en: "French Senate, progress of the bill (checked on Dec 23, 2026)",
      fr: "Sénat, dossier législatif du projet de loi (consulté le 23 décembre 2026)",
    },
    {
      url: "https://eur-lex.europa.eu/eli/dir/2023/970/oj",
      en: "Directive (EU) 2023/970 on pay transparency",
      fr: "Directive (UE) 2023/970 sur la transparence des rémunérations",
    },
  ],
  en: {
    title: "Pay transparency in France in 2027: what to put in a job posting",
    description:
      "The bill, the companies concerned, the penalties: what is planned for job postings in France, and how tech employers write pay today.",
    body: `
Showing a salary in a job posting is not mandatory in France yet. A bill tabled in the Senate in September 2026 would make it so, for companies of every size. Here is what it says about hiring, and what tech employers write today.

## Is it already mandatory?

No. The [European directive](https://eur-lex.europa.eu/eli/dir/2023/970/oj) was due in French law by June 7, 2026. The [bill](https://www.senat.fr/leg/pjl25-944.html) that transposes it was tabled on September 10. On December 23, its [progress file](https://www.senat.fr/dossier-legislatif/pjl25-944.html) shows neither a debate nor a vote.

Until the law is passed, nothing changes for a private employer. And Parliament can still amend the text.

## Who would be concerned?

Every employer, for anything that touches hiring. The article on job postings sets no headcount: a company of ten would have to show a range just like a large group. The threshold of 50 employees applies to other duties.

| What the bill plans | Companies |
|---|---|
| A pay range in every job posting | All |
| No question about current or past pay | All |
| No clause forbidding employees to talk about their pay | All |
| Telling employees who ask the average pay in their category, by gender | All |
| Reporting pay gaps between women and men | 50\u00a0employees and over |

## What would the posting have to say?

Two things: a range for the pay offered and, where one applies, the provisions of the collective agreement used to set it.

If you hire without a posting, by referral or direct approach, you would give the same information in writing, before or during the interview.

And you could no longer ask "what do you earn today?". The text bans questions about current and past pay. It says nothing about expectations: "what range are you looking for?" remains possible.

## When, and with what penalty?

For employee information and pay gap reporting, the bill gives companies a year at most, and longer for part of the calculation when they have fewer than 150 employees. The article on job postings has no such delay: as written, it would apply as soon as the law is published.

An employer who doesn't give candidates this information would risk up to €450 per breach, and twice that if it happens again within five years. That penalty sits in the part of the text that may wait a year.

## What tech employers write today

We read the postings of tech employers in the Paris region in late 2026. The gap with the bill is wide:

- **One posting in five shows a salary.** [19% of them](/blog/offres-emploi-tech-ile-de-france), and 7% in companies above 1,000 employees.
- **13% of the postings with no figure put words instead:** "competitive salary", "depending on profile". That would no longer be enough.
- **Fewer than 1% name their collective agreement.**

When there is a range, its two ends are €15k apart, at the median. Half of the ranges are between €10k and €25k wide.

:: Width of the ranges shown, share of postings
:: €10k or less | 43
:: €10k to €20k | 30
:: Over €20k | 27

That is 456 postings from 224 employers. The bill sets no maximum width. But a range from €50k to €90k tells the reader nothing, except that you haven't decided on the level.

## Preparing your next posting

- **Set the level, then the range.** A senior and a lead don't earn the same. For the figures, see [tech salaries in Paris](/blog/salaire-informatique-paris).
- **Stay within €15k.** If you are torn between two levels, write two postings.
- **Separate fixed pay from the rest.** Bonuses, shares and profit sharing go on their own line.
- **Look at your own team first.** They will read the posting too. If someone in the same job earns less than the low end, deal with that before publishing.

A pay line that ticks both boxes:

> Senior backend developer, permanent contract, Paris. Fixed pay: €62k to €75k gross a year, depending on experience. Syntec collective agreement.

The rest of the method is in [how to hire a developer](/blog/comment-recruter-un-developpeur). To start on one of your roles: [Find my engineer](/try).

## Method and limits

- **The law.** Read in the bill as tabled, on December 23, 2026. We are recruiters, not lawyers: for your own case, ask your counsel.
- **The figures.** 3,486 tech postings published by 1,132 employers in the Paris region, seen online between October 4 and December 22, 2026. Internships, fixed-term contracts, freelance work, recruitment agencies and IT services firms are left out.
- **The 19%.** Our automatic reading finds a salary in 15% of postings. We opened 376 pages at random to measure what it misses, hence 19%.
- **Range width.** Of the 501 postings whose salary we recorded, 45 give a single amount and are not counted here. With each employer capped at two postings, the median width is €12k.
`,
  },
  fr: {
    title: "Transparence salariale 2027 : que mettre dans l'offre d'emploi",
    description:
      "Projet de loi, entreprises concernées, sanctions : ce qui est prévu pour les offres d'emploi, et comment les employeurs tech écrivent le salaire aujourd'hui.",
    body: `
Afficher un salaire dans une offre d'emploi n'est pas encore obligatoire en France. Un projet de loi déposé au Sénat en septembre 2026 l'imposerait, quelle que soit la taille de l'entreprise. Voici ce qu'il prévoit pour le recrutement, et ce que les employeurs tech écrivent aujourd'hui.

## Est-ce déjà obligatoire ?

Non. La [directive européenne](https://eur-lex.europa.eu/eli/dir/2023/970/oj) devait passer dans le droit français avant le 7 juin 2026. Le [projet de loi](https://www.senat.fr/leg/pjl25-944.html) qui la transpose a été déposé le 10 septembre. Au 23 décembre, son [dossier au Sénat](https://www.senat.fr/dossier-legislatif/pjl25-944.html) ne mentionne ni débat ni vote.

Tant que la loi n'est pas votée, rien ne change pour un employeur privé. Et le Parlement peut encore modifier le texte.

## Qui est concerné ? Même les moins de 50 salariés

Tous les employeurs, pour ce qui touche au recrutement. L'article sur les offres d'emploi ne fixe aucun effectif : une entreprise de dix personnes devrait afficher une fourchette comme un grand groupe. Le seuil de 50 salariés vaut pour d'autres obligations.

| Ce que prévoit le projet de loi | Entreprises |
|---|---|
| Une fourchette de salaire dans chaque offre d'emploi | Toutes |
| Aucune question sur le salaire actuel ou passé | Toutes |
| Aucune clause qui interdit à un salarié de parler de sa paie | Toutes |
| Donner au salarié qui le demande le salaire moyen de sa catégorie, par sexe | Toutes |
| Déclarer les écarts de salaire entre femmes et hommes | Dès 50\u00a0salariés |

## Que faudrait-il écrire dans l'offre ?

Deux choses : une fourchette de la rémunération proposée et, s'il y en a une, les règles de la convention collective qui servent à la fixer.

Si vous recrutez sans annonce, par cooptation ou par approche directe, vous donneriez les mêmes informations par écrit, avant ou pendant l'entretien.

Et vous ne pourriez plus demander « combien gagnez-vous aujourd'hui ? ». Le texte interdit les questions sur le salaire actuel et passé. Il ne dit rien des attentes : « quelle fourchette cherchez-vous ? » reste possible.

## Quand, et avec quelle sanction ?

Pour l'information des salariés et la déclaration des écarts, le projet de loi laisse un an au plus, et davantage aux entreprises de moins de 150 salariés pour une partie du calcul. L'article sur les offres d'emploi n'a pas ce délai : tel qu'il est écrit, il s'appliquerait dès la publication de la loi.

L'employeur qui ne donne pas ces informations aux candidats risquerait jusqu'à 450 € par manquement, et le double s'il recommence dans les cinq ans. Cette pénalité figure dans la partie du texte qui peut attendre un an.

## Ce que les employeurs tech écrivent aujourd'hui

Nous avons lu les offres des employeurs tech d'Île-de-France fin 2026. On est loin du projet de loi :

- **Une offre sur cinq affiche un salaire.** [19 % d'entre elles](/blog/offres-emploi-tech-ile-de-france), et 7 % au-dessus de 1 000 salariés.
- **13 % des offres sans chiffre le remplacent par des mots :** « rémunération attractive », « selon profil ». Cela ne suffirait plus.
- **Moins de 1 % citent leur convention collective.**

Quand il y a une fourchette, 15 k€ séparent le bas du haut, en médiane. La moitié des fourchettes font entre 10 et 25 k€ de large.

:: Largeur des fourchettes affichées, en part des offres
:: 10 k€ ou moins | 43
:: De 10 à 20 k€ | 30
:: Plus de 20 k€ | 27

Cela fait 456 offres de 224 employeurs. Le projet de loi ne fixe pas de largeur maximale. Mais une fourchette de 50 à 90 k€ n'apprend rien à celui qui la lit, sinon que vous n'avez pas choisi le niveau.

## Préparer votre prochaine offre

- **Fixez le niveau, puis la fourchette.** Un senior et un lead ne gagnent pas la même chose. Pour les montants, voir [les salaires informatiques à Paris](/blog/salaire-informatique-paris).
- **Restez dans 15 k€.** Si vous hésitez entre deux niveaux, écrivez deux offres.
- **Séparez le fixe du reste.** Primes, actions et intéressement vont sur leur propre ligne.
- **Regardez d'abord votre équipe.** Elle lira l'offre aussi. Si quelqu'un au même poste gagne moins que le bas de la fourchette, réglez ça avant de publier.

Une ligne de salaire qui coche les deux cases :

> Développeur backend senior, CDI, Paris. Fixe : 62 à 75 k€ brut par an, selon l'expérience. Convention collective Syntec.

La suite de la méthode est dans [comment recruter un développeur](/blog/comment-recruter-un-developpeur). Pour commencer sur un de vos postes : [Trouver mon ingénieur](/try).

## Méthode et limites

- **La loi.** Lue dans le projet de loi tel que déposé, le 23 décembre 2026. Nous sommes recruteurs, pas avocats : pour votre cas, voyez votre conseil.
- **Les chiffres.** 3 486 offres tech publiées par 1 132 employeurs en Île-de-France, vues en ligne entre le 4 octobre et le 22 décembre 2026. Stages, CDD, freelance, cabinets de recrutement et ESN sont exclus.
- **Les 19 %.** Notre lecture automatique trouve un salaire dans 15 % des offres. Nous avons ouvert 376 pages au hasard pour mesurer ce qu'elle rate, d'où 19 %.
- **Largeur des fourchettes.** Sur les 501 offres dont nous avons relevé le salaire, 45 donnent un montant unique et ne comptent pas ici. En limitant chaque employeur à deux offres, la largeur médiane est de 12 k€.
`,
  },
};

export default post;

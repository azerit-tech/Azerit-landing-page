import type { Post } from "../posts";

const post: Post = {
  slug: "how-to-source-engineers-on-github",
  date: "2026-10-21",
  author: "Jacques Mougeot",
  category: "sourcing",
  cover: {
    figure: { en: "21%", fr: "21 %" },
    caption: {
      en: "of engineers replied when the first message opened on their code",
      fr: "des ingénieurs ont répondu quand le premier message partait de leur code",
    },
  },
  sources: [
    {
      url: "https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/",
      en: "GitHub Octoverse 2026: developer accounts, worldwide and by country",
      fr: "GitHub Octoverse 2026 : nombre de développeurs, monde et par pays",
    },
    {
      url: "https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories",
      en: "GitHub Docs: searching for repositories",
      fr: "Documentation GitHub : rechercher des dépôts",
    },
    {
      url: "https://docs.github.com/en/search-github/searching-on-github/searching-users",
      en: "GitHub Docs: searching for users",
      fr: "Documentation GitHub : rechercher des utilisateurs",
    },
    {
      url: "https://docs.github.com/en/search-github/searching-on-github/searching-issues-and-pull-requests",
      en: "GitHub Docs: searching issues and pull requests",
      fr: "Documentation GitHub : rechercher des issues et des pull requests",
    },
    {
      url: "https://docs.github.com/en/search-github/github-code-search/about-github-code-search",
      en: "GitHub Docs: about code search (sign-in required)",
      fr: "Documentation GitHub : la recherche de code (connexion requise)",
    },
    {
      url: "https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-a-projects-contributors",
      en: "GitHub Docs: viewing a project's contributors (top 100)",
      fr: "Documentation GitHub : les contributeurs d'un dépôt (100 premiers)",
    },
    {
      url: "https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/exploring-the-dependencies-of-a-repository",
      en: "GitHub Docs: exploring a repository's dependents",
      fr: "Documentation GitHub : les dépendants d'un dépôt",
    },
    {
      url: "https://docs.github.com/en/account-and-profile/how-tos/account-settings/set-your-hiring-status",
      en: "GitHub Docs: setting your hiring status",
      fr: "Documentation GitHub : indiquer sa disponibilité pour un poste",
    },
    {
      url: "https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api",
      en: "GitHub Docs: REST API rate limits",
      fr: "Documentation GitHub : limites de l'API REST",
    },
    {
      url: "https://docs.github.com/en/rest/search/search",
      en: "GitHub Docs: search API limits",
      fr: "Documentation GitHub : limites de l'API de recherche",
    },
    {
      url: "https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies",
      en: "GitHub Acceptable Use Policies, section 7: information usage restrictions",
      fr: "Règles d'utilisation acceptable de GitHub, section 7 : usage des informations",
    },
    {
      url: "https://www.cnil.fr/fr/le-guide-du-recrutement",
      en: "CNIL recruitment guide (2023), sheet 14 and candidate information",
      fr: "Guide du recrutement de la CNIL (2023), fiche 14 et information du candidat",
    },
    {
      url: "https://www.gharchive.org/",
      en: "GH Archive",
      fr: "GH Archive",
    },
    {
      url: "https://juicebox.ai/pricing",
      en: "Juicebox pricing",
      fr: "Tarifs Juicebox",
    },
    {
      url: "https://www.seekout.com/pricing",
      en: "SeekOut pricing",
      fr: "Tarifs SeekOut",
    },
    {
      url: "https://hireez.com/pricing/",
      en: "hireEZ pricing",
      fr: "Tarifs hireEZ",
    },
    {
      url: "https://recruiter.daily.dev/pricing",
      en: "daily.dev Recruiter pricing",
      fr: "Tarifs daily.dev Recruiter",
    },
    {
      url: "https://www.gem.com/pricing",
      en: "Gem pricing",
      fr: "Tarifs Gem",
    },
    {
      url: "https://business.linkedin.com/talent-solutions/recruiter-lite",
      en: "LinkedIn Recruiter Lite",
      fr: "LinkedIn Recruiter Lite",
    },
    {
      url: "https://hunter.io/pricing",
      en: "Hunter pricing",
      fr: "Tarifs Hunter",
    },
    {
      url: "https://www.lusha.com/pricing/",
      en: "Lusha pricing",
      fr: "Tarifs Lusha",
    },
    {
      url: "https://fullenrich.com/pricing",
      en: "FullEnrich pricing",
      fr: "Tarifs FullEnrich",
    },
    {
      url: "https://www.kaspr.io/pricing",
      en: "Kaspr pricing",
      fr: "Tarifs Kaspr",
    },
  ],
  en: {
    title: "GitHub sourcing: how to find engineers through their code",
    description:
      "A practical GitHub sourcing guide: copy-ready search queries, reading a profile in five minutes, reaching out within the rules, and our real reply rates.",
    body: `
GitHub sourcing means finding engineers by what they have built rather than by what they say about themselves. GitHub reports more than 225 million accounts. We have sourced there every day since August 2026, for CTO, data, full-stack and staff engineer roles. This is the method as we run it: queries you can paste, the mistakes we made, and our own numbers. Why code tells you more than a CV is in [read the code, not the CV](/blog/read-the-code-not-the-cv). This is the how.

One lesson first, learned the hard way: **GitHub finds people, it doesn't decide.** It surfaces engineers no LinkedIn search will show you. The hiring call still rests on the whole picture.

## 1. Turn the role into code

GitHub doesn't index job titles. "Senior backend engineer" means nothing to it. Before searching, rewrite the job description as three lists:

- **Languages and frameworks:** Go, Python, TypeScript, NestJS, PySpark.
- **Libraries** your codebase depends on: the ORM, the queue client, the test framework, the warehouse adapter.
- **The problem:** a payments ledger, a merge queue, an ingestion pipeline. Problems show up in repository names, topics and READMEs.

"Data engineer to rebuild our platform on Databricks" becomes PySpark, Delta Lake, dbt, Dagster, and repositories about ingestion or data quality. That list is your search, not the title.

Add a fourth list: the **employers** whose alumni you want, and the ones you can't compete with on pay.

## 2. Start with repositories, not people

Everyone starts with user search. It's the wrong entry point. Find the projects first, then the people who write them.

**Find the repositories.** In repository search, stack qualifiers:

- \`topic:data-pipeline language:python pushed:>2026-06-01\`: projects tagged with the topic, in the right language, still alive.
- \`stars:20..1000\`: drops empty repos and the giants with thousands of contributors.
- \`dagster in:readme language:python\`: the word in the README, when nobody set a topic.

**Read the contributors.** On each repository, Insights then Contributors ranks people by commits (top 100 only). Two rules from the field:

- On a **community project**, skip the top three. They're the creators: famous, heavily courted, rarely hireable. The value is in the second tier.
- On a **company's own open source** (its CLI, SDK or core product), it flips: ranks 1 to 3 are often the founders, ranks 4 to 15 the first engineers. Those are the people you want.

**Read pull requests and issues.** In the repository's search bar, \`is:pr is:merged\` lists accepted work. A merged pull request on someone else's project is a strong signal: a maintainer read the code and took it. People who file precise issues with a reproduction are practitioners.

**Follow the dependents.** Insights, then Dependency graph, then Dependents lists the public repositories that use a library. A library's contributors are its maintainers; its dependents are its users, which is who your future teammates look like. Pick specific, demanding libraries, not the most popular ones.

On our roles, contributors to small, specialised repositories in the domain got 79% positive ratings from the hiring company (22 of 28 rated candidates), our best GitHub source. The smaller and sharper the repository, the better the ratio.

## 3. User search comes last

Once you know the terrain, user search fills in by location:

- \`type:user location:Berlin language:go followers:>10\`: accounts listing Berlin whose repositories are mostly Go.
- \`type:user location:London repos:>5 created:<2020-01-01\`: accounts active for several years.
- \`site:github.com "data engineer" London\` in Google: GitHub's user search has no documented bio filter, a web search reads bios for you.

Limits: location is free text (London, London UK and United Kingdom are different strings), language only counts a person's own repositories, and many strong accounts list no city at all.

It's the method with the most volume and the least output. Location plus language brought 956 profiles into our pipeline and 3 candidates out of it. On a data role in Paris, 1,018 of the 1,244 accounts we found through job words in bios were missed by \`location:Paris language:python repos:>=5\`. Bios do much better: 1 to 8 shortlisted profiles per 1,000 accounts read, depending on the role, two to thirty times location alone. A bio states a status (founding engineer, former CTO, freelance) that repositories don't.

Plan for volume: roughly 1,000 accounts read to keep a handful.

## 4. Read a profile in five minutes

Our order:

1. **Bio, company, website:** who they are today, and often a link to LinkedIn.
2. **Pinned repositories:** what they chose to show. Open one, read the README, then two files.
3. **Work on other people's projects:** \`is:pr is:merged author:LOGIN -user:LOGIN\` lists their merged pull requests on repositories they don't own.
4. **Reviews:** \`is:pr reviewed-by:LOGIN\` shows what they review. A senior skill that shows up almost nowhere else: see [the skill to hire for is reviewing](/blog/reviewing-is-the-skill-to-hire-for).
5. **Dates:** the last few months of activity. Older work counts, but cite it with its date.

The false signals that fooled us:

- **Stars** measure popularity, not skill.
- **The green graph** fills up with tiny commits, faster still with a coding agent. See [the green graph no longer means anything](/blog/more-prs-no-more-features).
- **Contribution counts** hide what the work was. A thousand commits on a database can be the whole front end of its admin UI. Open three commits and check the file extensions.
- **Volume** only compares within one repository: 40 merged commits in a small, sharp project beat thousands in a giant.
- **Showcase accounts:** every repository pushed the same month, keyword-stuffed descriptions. Ambiguous keywords bite too: \`DPO\` returns data protection officers, \`LoRA\` returns people named Lora.

## 5. What the profile won't tell you

Public code is evidence, not a portrait.

- **An empty profile proves nothing.** Most professional code is private. GitHub can count private contributions on the graph, without details, if the person turns it on. Most don't.
- **GitHub isn't the only place.** Many teams live on GitLab or self-hosted servers. For machine learning, check Hugging Face and Kaggle.
- **Their current situation isn't there.** A bio can be fresher than LinkedIn, or understate: "developer" for a technical co-founder. A commit email can reveal an employer the profile doesn't name, or one they left four years ago.

Our rule: one minute of web search on every finalist before reaching out. It's the cheapest step with the best return. In about 70 checks, around fifteen profiles we had rated well were requalified or dropped.

This is where the CV comes back. On a recent role we screened 385 profiles on their background, checked about twenty on GitHub, and kept 6. How much the code should weigh depends on the last two employers: from a consultancy or a large corporate, we expect a strong GitHub; from a startup, an average one is fine; from a startup known for a high hiring bar, we don't ask for one.

## 6. Good, and hireable

In our first sessions, manual review cut 200 of 250 profiles, almost all because they weren't hireable, almost never for skill. The right profile is good enough for the role **and** has a reason to say yes.

Cut early: the creator of the project your job post mentions, celebrity maintainers, current employees of companies you can't outbid, and people who joined a new job a few weeks ago. Look for windows: an employer slowing down or just acquired, an interview-prep repository, a bio that says "open to opportunities". GitHub also has an "available for hire" setting, rarely ticked by accident.

## 7. Get in touch, the right way

In this order: the email or website the person published on their profile, then LinkedIn, then an address from an enrichment tool. Don't pull emails out of commits to feed a sequence.

- **GitHub's rules.** Its [Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) forbid using information from the site, scraped, collected through the API or obtained otherwise, "for spamming purposes", including unsolicited emails or selling personal information "to recruiters, headhunters, and job boards". Recruiters are named. A bulk campaign to addresses lifted from GitHub is exactly what it targets.
- **GDPR, if you hire in Europe.** France's regulator, the CNIL, covers this in its [recruitment guide](https://www.cnil.fr/fr/le-guide-du-recrutement): looking at what someone publishes online, code included, is processing personal data. It's allowed to look for new profiles if you stick to content strictly related to their professional activity, and the platform's rules count in the assessment. The person must be told as soon as possible, typically at first contact, and within a month at the latest.

In practice: one message at a time, say where you found them, keep only what the role needs, and stop at the first no.

## 8. The first message

Open on their work. One sentence, one repository, one thing a person notices after a few minutes in the project: "I saw your X repository on GitHub, with a test for every bug fix." No function names or specific commits: a detail that's too precise reads as automated. Then the role in three lines, the salary, and one question: "Open to a 15-minute chat?" More in [the first email engineers answer](/blog/first-email-engineers-answer).

What it changes, across six of our engineering campaigns: **21% reply rate** when the first message opened on the person's code (148 of 719 contacted), **11%** when it opened on their career history (62 of 569). This isn't an A/B test: we only open on the CV when the GitHub has nothing usable, and some of those contacts never received the message. Counting only messages received, the gap holds: 23% against 17%. A reply can be a "no thanks".

## 9. Tools, free and paid

GitHub is enough to start. Paid tools save time on volume and on finding emails, not on reading. Prices from the official pricing pages on December 9, 2026.

| Tool | What it does | Entry price |
|---|---|---|
| GitHub search | Repositories, users, pull requests; code search requires sign-in | Free |
| GitHub API | The same, scripted: 5,000 requests an hour, search capped at 30 a minute and 1,000 results | Free |
| GH Archive on BigQuery | GitHub's full public event history, in SQL | 1 TB processed free each month |
| Juicebox | Natural-language people search | Limited free tier, then $99 per seat a month (annual) |
| SeekOut | Multi-source candidate search | $179 a month (Self-Serve) |
| hireEZ | Multi-source candidate search and outreach | From $494 a month |
| daily.dev Recruiter | Reaching developers who use daily.dev | $350 a month per role |
| Gem | Recruiting CRM and sequences | $130 a month billed yearly (1 to 10 employees) |
| LinkedIn Recruiter Lite | LinkedIn search and InMail | Price not listed, free trial |
| Hunter, Lusha, FullEnrich | Finding a work email | Free tiers; Hunter €34 a month billed yearly, Lusha $37.45 a month billed yearly, FullEnrich $29 a month for 500 credits |

## Cheat sheet

- Projects on your problem: \`topic:TOPIC language:LANG pushed:>2026-06-01 stars:20..1000\`
- A word in the README: \`WORD in:readme language:LANG\`
- Accepted work in a repository: \`is:pr is:merged\` in that repository
- Someone's work on other projects: \`is:pr is:merged author:LOGIN -user:LOGIN\`
- What someone reviews: \`is:pr reviewed-by:LOGIN\`
- By location: \`type:user location:CITY language:LANG followers:>10\`
- By job, in Google: \`site:github.com "JOB TITLE" CITY\`
- Teams using a library: Insights, then Dependency graph, then Dependents

## Frequently asked questions

**Is GitHub sourcing allowed?** Yes, within limits. GitHub forbids spam and selling user data to recruiters; one personal message about someone's work is not that, a bulk campaign is. In Europe, GDPR adds: professional content only, and tell the person at first contact.

**Do I need to code?** Not to find and shortlist: a clear README, tests and merged pull requests are visible to anyone. For the skill call, have someone on the team read the finalists' code.

**What about candidates with no GitHub?** Hold nothing against them. Most professional code is private. Judge them on their background, as in [GitHub or LinkedIn](/blog/github-vs-linkedin-for-hiring-engineers).

**How do I find a developer's email?** What they published first (profile, website), otherwise an enrichment tool from their LinkedIn.

**How long does it take?** 15 to 30 minutes per good candidate, search, reading and message included: one to two days for twenty names.

For the steps after sourcing, up to the interview, see [how to hire a developer](/blog/comment-recruter-un-developpeur).

Everything above is what Azerit does for you, from the job description to an interested engineer, and you only pay when you hire ([pricing](/pricing)). To see it on one of your roles: [try Azerit](/try).
`,
  },
  fr: {
    title: "Sourcing GitHub : trouver des développeurs par leur code",
    description:
      "Sourcing GitHub : les requêtes à copier, lire un profil en cinq minutes, contacter dans les règles du RGPD, et nos taux de réponse sur 1 288 ingénieurs.",
    body: `
Le sourcing GitHub, c'est chercher des développeurs par ce qu'ils ont construit plutôt que par ce qu'ils déclarent. GitHub revendique plus de 225 millions de comptes, dont 4,75 millions en France. On y source tous les jours depuis août 2026. Voici la méthode telle qu'on l'applique, avec les requêtes à copier, nos erreurs et nos chiffres. Pourquoi le code dit plus qu'un CV, on l'a expliqué dans [lisez le code, pas le CV](/blog/read-the-code-not-the-cv). Ici, c'est le comment.

Une chose d'abord, apprise à nos dépens : **GitHub trouve, il ne décide pas.** Il fait remonter des gens qu'aucune recherche LinkedIn ne montre. La décision se prend sur le dossier complet.

## 1. Traduire le poste en code

GitHub n'indexe pas des intitulés. « Senior backend » ne veut rien dire pour lui. Avant de chercher, réécrivez l'offre en trois listes :

- **Les langages et frameworks** : Go, Python, TypeScript, NestJS, PySpark.
- **Les bibliothèques** dont dépend votre code : l'ORM, le client de file de messages, le framework de tests, l'adaptateur de votre entrepôt de données.
- **Le problème** : un registre de paiements, une file de fusion de pull requests, un pipeline d'ingestion. C'est ce qui se lit dans les noms de dépôts, les topics et les README.

Exemple : « data engineer pour reconstruire notre plateforme sur Databricks » devient PySpark, Delta Lake, dbt, Dagster, et des dépôts qui parlent d'ingestion ou de qualité de données.

Ajoutez les **employeurs** dont vous voulez les anciens, et ceux contre lesquels vous ne rivalisez pas sur le salaire.

## 2. Partir des dépôts, pas des personnes

La recherche d'utilisateurs est le réflexe de tout le monde, et le mauvais point de départ. Cherchez d'abord les projets, puis qui les écrit.

**Trouver les dépôts.** Dans la recherche de dépôts, combinez les filtres :

- \`topic:data-pipeline language:python pushed:>2026-06-01\` : les projets tagués sur le sujet, dans le bon langage, encore vivants.
- \`stars:20..1000\` : écarte les dépôts vides et les géants.
- \`dagster in:readme language:python\` : le mot dans le README, quand le topic n'est pas posé.

**Lire les contributeurs.** Sur chaque dépôt retenu, Insights puis Contributors classe les gens par commits (les 100 premiers seulement). Deux règles tirées du terrain :

- Sur un **dépôt communautaire**, écartez les trois premiers. Ce sont les créateurs, connus de tous et rarement recrutables. La valeur est au second rang.
- Sur le **dépôt produit d'une entreprise** (son outil open source, son CLI, son SDK), c'est l'inverse : les rangs 1 à 3 sont souvent les fondateurs, les rangs 4 à 15 les premiers ingénieurs.

**Lire les pull requests et les issues.** Dans la barre de recherche du dépôt, \`is:pr is:merged\` liste le travail accepté. Une pull request fusionnée sur un projet qu'on ne possède pas est un signal fort : un mainteneur a lu le code et l'a pris. Les auteurs d'issues précises, avec une reproduction, sont des praticiens.

**Remonter les dépendants.** Insights, puis Dependency graph, puis Dependents liste les dépôts publics qui utilisent une bibliothèque. Ses contributeurs sont ses mainteneurs, ses dépendants ses praticiens. Prenez des bibliothèques précises, pas les plus populaires.

Sur nos postes, les contributeurs de petits dépôts pointus du domaine ont fait 79 % d'avis favorables chez le client (22 sur 28 candidats notés). Plus le dépôt est petit et spécialisé, meilleur est le ratio.

## 3. La recherche d'utilisateurs, en dernier

Une fois le terrain repéré, la recherche d'utilisateurs complète par zone :

- \`type:user location:Paris language:go followers:>10\` : les comptes qui indiquent Paris et dont les dépôts sont surtout en Go.
- \`type:user location:France repos:>5 created:<2020-01-01\` : des comptes actifs depuis plusieurs années.
- \`site:github.com "data engineer" Paris\` dans Google : la recherche de GitHub n'a pas de filtre documenté sur la bio, un moteur de recherche la lit.

Limites : la localisation est un texte libre (Paris, Île-de-France et France sont des chaînes différentes), le langage ne compte que les dépôts de la personne, et beaucoup de bons comptes n'indiquent aucune ville.

C'est la méthode qui fait le plus de volume et le moins de résultats : la recherche par ville et langage a fait entrer 956 profils, pour 3 candidats présentés au final. Sur un poste data à Paris, 1 018 des 1 244 comptes trouvés par les mots du métier dans la bio échappaient à \`location:Paris language:python repos:>=5\`. Les bios rendent nettement mieux : de 1 à 8 profils retenus pour 1 000 comptes lus selon le poste, deux à trente fois la ville seule. Une bio dit un statut (founding engineer, ancien CTO, freelance) que les dépôts ne disent pas.

Comptez large : de l'ordre de 1 000 comptes lus pour en garder une poignée.

## 4. Lire un profil en cinq minutes

L'ordre qu'on suit pour décider vite :

1. **La bio, l'entreprise, le site** : qui est la personne aujourd'hui, et souvent un lien vers son LinkedIn.
2. **Les dépôts épinglés** : ce qu'elle a choisi de montrer. Ouvrez-en un, lisez le README, puis deux fichiers.
3. **Le travail chez les autres** : \`is:pr is:merged author:LOGIN -user:LOGIN\` liste ses pull requests fusionnées sur des dépôts qui ne sont pas à elle.
4. **Les reviews** : \`is:pr reviewed-by:LOGIN\` montre ce qu'elle relit. Une compétence de senior, invisible ailleurs : voir [la compétence à recruter, c'est savoir relire](/blog/reviewing-is-the-skill-to-hire-for).
5. **La date** : l'activité des derniers mois. Un travail ancien compte, mais il se cite avec sa date.

Les faux signaux, ceux qui nous ont trompés :

- **Les étoiles** mesurent la popularité, pas le niveau.
- **Le graphe vert** se remplit de micro-commits, et encore plus vite avec un agent de code. Voir [le graphe vert ne veut plus rien dire](/blog/more-prs-no-more-features).
- **Le compteur de contributions** ment sur la nature du travail. Un millier de commits sur une base de données peut être tout le front-end de son interface. Ouvrez trois commits et regardez les extensions des fichiers touchés.
- **Le volume** ne se compare qu'à dépôt égal : 40 commits fusionnés dans un petit projet pointu valent plus que des milliers sur un géant.
- **Les comptes vitrine** : tous les dépôts poussés le même mois, des descriptions saturées de mots-clés. Méfiez-vous aussi des mots-clés ambigus : \`DPO\` ramène des délégués à la protection des données, \`LoRA\` des personnes prénommées Lora.

## 5. Ce que le profil ne dit pas

Le code public est une preuve, pas un portrait.

- **Un profil vide ne prouve rien.** L'essentiel du travail en entreprise est privé. GitHub peut compter les contributions privées sur le graphe, sans détail, si la personne l'a activé. Beaucoup ne l'activent pas.
- **GitHub n'est pas le seul endroit.** Beaucoup d'équipes travaillent sur GitLab, en interne ou sur gitlab.com. Pour l'IA, regardez aussi Hugging Face et Kaggle.
- **La situation réelle n'y est pas.** La bio peut être plus fraîche que LinkedIn, ou minimiser : « développeur » pour un cofondateur technique. Un email de commit peut révéler un employeur que le profil tait, ou un employeur quitté depuis quatre ans.

Notre règle : avant de contacter un finaliste, une minute de recherche web. C'est l'étape la moins chère et la plus rentable. Sur environ 70 vérifications, une quinzaine de profils jugés bons ont été requalifiés ou écartés.

Et c'est là que le CV reprend sa place. Sur un poste récent, on a trié 385 profils sur leur parcours, contrôlé une vingtaine sur GitHub, et retenu 6 candidats. Pour savoir combien peser le code, on regarde les deux derniers employeurs : en ESN ou en grand groupe, on attend un bon GitHub ; en startup, un GitHub moyen suffit ; dans une startup connue pour sa barre d'embauche, on n'en demande pas.

## 6. Bon, et recrutable

Lors de nos premières sessions, le tri à la main a écarté 200 profils sur 250, presque tous parce qu'ils n'étaient pas recrutables, presque jamais pour leur niveau. Le bon profil est assez bon pour le poste **et** a une raison de dire oui.

Écartez tôt le créateur du projet que votre offre cite, les mainteneurs vedettes, les salariés actuels des employeurs contre lesquels vous ne rivalisez pas, et les personnes arrivées il y a quelques semaines. Cherchez les fenêtres : un employeur qui ralentit ou vient d'être racheté, un dépôt de préparation d'entretiens, une bio qui dit « open to opportunities ». GitHub a aussi un statut « disponible pour un poste » dans les réglages du profil, rarement coché par hasard.

## 7. Trouver le contact, dans les règles

Dans l'ordre : l'email ou le site que la personne a publiés sur son profil, puis son LinkedIn, puis une adresse trouvée par un outil d'enrichissement. N'extrayez pas des emails de commits pour les verser dans une séquence.

Deux textes s'appliquent.

- **Les règles de GitHub.** Ses [règles d'utilisation acceptable](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) interdisent d'utiliser les informations du site, qu'elles soient collectées à la main, par robot ou par l'API, « à des fins de spam », y compris pour envoyer des emails non sollicités ou vendre des données personnelles à des recruteurs, chasseurs de têtes et sites d'emploi. Le texte nomme les recruteurs. Une campagne de masse vers des adresses tirées de GitHub est exactement ce qu'il vise.
- **Le RGPD.** Le [guide du recrutement de la CNIL](https://www.cnil.fr/fr/le-guide-du-recrutement) traite le cas (fiche 14) : consulter ce qu'une personne publie en ligne, « texte, code », est un traitement de données. Il est admis pour chercher de nouveaux profils, à condition de s'en tenir aux contenus « strictement en lien avec l'activité professionnelle ». Le respect des règles de la plateforme compte dans l'appréciation. La personne doit être informée « dès que possible (notamment lors du premier contact) », et au plus tard dans un délai d'un mois. Pour garder quelqu'un dans un vivier, la CNIL recommande désormais son consentement, et pas plus de deux ans après le dernier contact.

En pratique : un message à la fois, la source dans le premier message (« j'ai vu ton dépôt sur GitHub »), rien de plus que ce qu'il faut pour le poste, et on s'arrête au premier « non ».

## 8. Le premier message

Ouvrez sur le travail de la personne. Une phrase, un dépôt, un point qu'un humain remarque en parcourant le projet quelques minutes : « J'ai vu ton dépôt X sur GitHub, avec des tests pour chaque correctif. » Pas de nom de fonction ni de commit précis : un détail trop pointu trahit une lecture automatique. Puis le poste en trois lignes, le salaire, et une question : « Ça te dit d'en parler 15 minutes ? » Le détail est dans [le premier email auquel les ingénieurs répondent](/blog/first-email-engineers-answer).

Ce que ça change, sur six de nos campagnes pour des postes d'ingénieurs : **21 % de réponses** quand le premier message ouvrait sur le code de la personne (148 sur 719 contactés), **11 %** quand il ouvrait sur son parcours (62 sur 569). Ce n'est pas un test A/B : on n'ouvre sur le parcours que faute de GitHub exploitable, et une partie de ces contacts n'a jamais reçu le message. En ne comptant que les messages reçus, l'écart reste net : 23 % contre 17 %. Une réponse peut être un « non merci ».

## 9. Les outils, gratuits et payants

GitHub suffit pour commencer. Les outils payants font gagner du temps sur le volume et l'email, pas sur la lecture. Prix relevés sur les pages officielles le 9 décembre 2026.

| Outil | Ce qu'il fait | Prix d'entrée |
|---|---|---|
| Recherche GitHub | Dépôts, utilisateurs, pull requests ; la recherche de code demande d'être connecté | Gratuit |
| API GitHub | La même chose en script : 5 000 requêtes par heure, recherche limitée à 30 par minute et 1 000 résultats | Gratuit |
| GH Archive sur BigQuery | Tout l'historique des événements publics de GitHub, en SQL | 1 To analysé gratuit par mois |
| Juicebox | Recherche de profils en langage naturel | Gratuit limité, puis 99 $ par siège et par mois (annuel) |
| SeekOut | Recherche de candidats multi-sources | 179 $ par mois (Self-Serve) |
| hireEZ | Recherche et approche de candidats multi-sources | À partir de 494 $ par mois |
| daily.dev Recruiter | Approche des développeurs inscrits sur daily.dev | 350 $ par mois et par poste |
| Gem | CRM et séquences de recrutement | 130 $ par mois en annuel (1 à 10 salariés) |
| LinkedIn Recruiter Lite | Recherche et InMails sur LinkedIn | Prix non affiché, essai gratuit |
| Hunter, Kaspr, FullEnrich | Trouver un email professionnel | Paliers gratuits ; Hunter 34 € par mois en annuel, FullEnrich 29 $ par mois pour 500 crédits |

## L'antisèche

- Projets sur votre problème : \`topic:SUJET language:LANGAGE pushed:>2026-06-01 stars:20..1000\`
- Le mot dans le README : \`MOT in:readme language:LANGAGE\`
- Travail accepté dans un dépôt : \`is:pr is:merged\` dans ce dépôt
- Travail d'une personne chez les autres : \`is:pr is:merged author:LOGIN -user:LOGIN\`
- Ce qu'une personne relit : \`is:pr reviewed-by:LOGIN\`
- Par zone : \`type:user location:VILLE language:LANGAGE followers:>10\`
- Par métier, dans Google : \`site:github.com "MÉTIER" VILLE\`
- Équipes qui utilisent une lib : Insights, puis Dependency graph, puis Dependents

## Questions fréquentes

**Le sourcing GitHub est-il légal ?** Oui, dans un cadre : contenus professionnels seulement, la personne informée au premier contact, et pas de spam, que GitHub interdit. Un message personnel, oui ; une campagne de masse, non.

**Faut-il savoir coder ?** Pas pour trouver et trier : un README clair, des tests, des pull requests acceptées se voient sans être ingénieur. Pour le niveau, faites relire les finalistes par l'équipe.

**Que faire d'un candidat sans GitHub ?** Rien de négatif. La plupart du code en entreprise est privé. Jugez-le sur son parcours, comme on le décrit dans [GitHub ou LinkedIn](/blog/github-vs-linkedin-for-hiring-engineers).

**Comment trouver l'email d'un développeur ?** Ce qu'il a publié lui-même d'abord (profil, site), sinon un outil d'enrichissement depuis son LinkedIn.

**Combien de temps ça prend ?** 15 à 30 minutes par bon candidat, recherche, lecture et message compris : un à deux jours pour vingt noms.

Pour les étapes qui suivent le sourcing, jusqu'à l'entretien, voir [comment recruter un développeur](/blog/comment-recruter-un-developpeur).

Tout ce qui précède, c'est le travail qu'Azerit fait pour vous, de l'offre jusqu'à l'ingénieur intéressé, et vous ne payez qu'à l'embauche ([nos tarifs](/pricing)). Pour le voir sur un de vos postes : [essayez Azerit](/try).
`,
  },
};

export default post;

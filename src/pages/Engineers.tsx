import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { usePageTitle, pageTitle } from "../meta";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { Email } from "../components/Email";
import { href, useLang, type Lang } from "../lang";

// The page, in its two languages: a text to read, so each version is written
// whole: its title, its first words, the rest. The privacy policy it links to
// has one URL, in English.
const T: Record<Lang, { title: ReactNode; lede: ReactNode; body: ReactNode }> = {
  en: {
    title: "Got a message from us?",
    lede: (
      <>
        Then a company is hiring for a role, and your public work on GitHub looks like what
        they need. This page says who we are, what we looked at, and what happens next. The
        short version: we write to you about your work, you decide, and a "no" ends it.
      </>
    ),
    body: (
      <>
        <h2>Who we are</h2>
        <p>
          Azerit is two engineers in Paris, Lumine Trentelivres and Jacques Mougeot. We recruit
          software engineers for companies that are hiring. Companies pay us when they hire; you
          never pay anything. More on the <Link to="/about">about page</Link>.
        </p>

        <h2>Why we wrote to you</h2>
        <p>
          We don't send a job to a list. For each role we look, on GitHub and LinkedIn, for the
          people who have already built something close to it, and we read that work:
          repositories, commits, pull requests, reviews. If we wrote to you, it is because of
          something specific in your code or your career, and the message says what.
        </p>
        <p>
          We write by email and on LinkedIn: one email, one invitation, then three more messages
          at most, over about two weeks. If you don't answer, we stop there.
        </p>

        <h2>What we looked at</h2>
        <ul>
          <li>Your public GitHub profile and the public repositories you contributed to.</li>
          <li>Your public commits, pull requests and code reviews on those repositories.</li>
          <li>Your public LinkedIn profile: the jobs you have held and your skills.</li>
          <li>
            A professional email address, from your public profile, your commits, or a
            professional-contact provider.
          </li>
        </ul>
        <p>
          Nothing private: no private repositories, no private messages. We only read what you
          have made public.
        </p>

        <h2>What happens if you answer</h2>
        <p>
          We tell you who the company is, the role, the stack, the salary range and where they
          are, and you say whether you want to talk. If you do, we introduce you and stay on
          the line through the process. We present you to the company only after you've told us
          you're interested: before that, nobody outside Azerit has seen your name next to the
          role.
        </p>

        <h2>Not interested, or not looking?</h2>
        <p>
          Reply "no" to our message, or write to <Email user="jacques" domain="azerit.tech" />.
          We delete what we hold about you within 30 days and don't contact you again. Silence
          works too: after those few messages, we stop.
        </p>

        <h2>Your data</h2>
        <p>
          We keep the profile we built about you while the role is open and for 12 months at
          most, so that we don't come back to you about the same role. You can ask at any time
          what we hold, have it corrected, or have it deleted. The legal basis for reading your
          public work and writing to you is our legitimate interest in recruiting for the role;
          you can object at any time and we'll stop. The full{" "}
          <Link to="/legal">privacy policy</Link> has the details, including how to complain to
          the CNIL.
        </p>
        <p>
          A note on AI: we use models to search and to read code at scale. The decision to write
          to you, and the message itself, is checked by one of us. No one is ranked, rejected or
          introduced by a model alone.
        </p>
      </>
    ),
  },
  fr: {
    title: <>Vous avez reçu un message de nous&nbsp;?</>,
    lede: (
      <>
        C'est qu'une entreprise recrute, et que votre travail public sur GitHub ressemble à ce
        qu'elle cherche. Cette page dit qui nous sommes, ce que nous avons regardé et ce qui se
        passe ensuite. En bref&nbsp;: nous vous écrivons à propos de votre travail&nbsp;; vous
        décidez, et un «&nbsp;non&nbsp;» y met fin.
      </>
    ),
    body: (
      <>
        <h2>Qui nous sommes</h2>
        <p>
          Azerit, ce sont deux ingénieurs à Paris, Lumine Trentelivres et Jacques Mougeot. Nous
          recrutons des ingénieurs logiciel pour des entreprises qui embauchent. Ce sont elles qui
          nous paient, quand elles recrutent&nbsp;; vous ne payez jamais rien. Plus de détails sur
          la <Link to={href("fr", "/about")}>page à propos</Link>.
        </p>

        <h2>Pourquoi nous vous avons écrit</h2>
        <p>
          Nous n'envoyons pas une offre à une liste. Pour chaque poste, nous cherchons sur GitHub
          et LinkedIn les personnes qui ont déjà construit quelque chose de proche, et nous lisons
          ce travail&nbsp;: dépôts, commits, pull requests, relectures de code. Si nous vous avons
          écrit, c'est pour quelque chose de précis dans votre code ou votre parcours, et le
          message dit quoi.
        </p>
        <p>
          Nous écrivons par email et sur LinkedIn&nbsp;: un email, une invitation, puis trois
          messages de plus au maximum, en deux semaines environ. Sans réponse de votre part, nous
          nous arrêtons là.
        </p>

        <h2>Ce que nous avons regardé</h2>
        <ul>
          <li>Votre profil GitHub public et les dépôts publics auxquels vous avez contribué.</li>
          <li>Vos commits, pull requests et relectures de code publics sur ces dépôts.</li>
          <li>Votre profil LinkedIn public&nbsp;: les postes occupés et vos compétences.</li>
          <li>
            Une adresse email professionnelle, tirée de votre profil public, de vos commits ou
            d'un fournisseur de contacts professionnels.
          </li>
        </ul>
        <p>
          Rien de privé&nbsp;: aucun dépôt privé, aucun message privé. Nous ne lisons que ce que
          vous avez rendu public.
        </p>

        <h2>Ce qui se passe si vous répondez</h2>
        <p>
          Nous vous disons qui est l'entreprise, le poste, la stack, la fourchette de salaire et
          où elle se trouve, et vous nous dites si vous voulez en parler. Si oui, nous vous
          présentons et restons à vos côtés pendant tout le processus. Nous ne vous présentons à
          l'entreprise qu'une fois que vous nous avez dit être intéressé&nbsp;: avant cela,
          personne en dehors d'Azerit n'a vu votre nom à côté du poste.
        </p>

        <h2>Pas intéressé, ou pas en recherche&nbsp;?</h2>
        <p>
          Répondez «&nbsp;non&nbsp;» à notre message, ou écrivez à{" "}
          <Email user="jacques" domain="azerit.tech" />. Nous supprimons ce que nous détenons sur
          vous sous 30&nbsp;jours et ne vous recontactons plus. Le silence marche aussi&nbsp;:
          après ces quelques messages, nous nous arrêtons.
        </p>

        <h2>Vos données</h2>
        <p>
          Nous conservons le profil que nous avons constitué sur vous tant que le poste est
          ouvert, et 12&nbsp;mois au plus, pour ne pas revenir vers vous au sujet du même
          poste. Vous pouvez à tout moment demander ce que nous détenons, le faire corriger ou le
          faire supprimer. La base légale pour lire votre travail public et vous écrire est
          notre intérêt légitime à recruter pour le poste&nbsp;; vous pouvez vous y opposer à tout
          moment, et nous arrêtons. La{" "}
          <Link to={href("fr", "/legal")}>politique de confidentialité</Link> complète donne les
          détails, y compris comment saisir la CNIL.
        </p>
        <p>
          Un mot sur l'IA&nbsp;: nous utilisons des modèles pour chercher et pour lire du code à
          grande échelle. La décision de vous écrire, comme le message lui-même, est vérifiée par
          l'un de nous. Personne n'est classé, écarté ou présenté par un modèle seul.
        </p>
      </>
    ),
  },
};

// For the developers we write to. They get a message about their own work,
// look us up, and land here: who we are, what we read, what happens if they
// answer, and how to never hear from us again. It is also the notice the GDPR
// asks for when data was not collected from the person (art. 14). Dressed as
// an article: the narrow stage with the title and the first words, then the
// reading column.
export function Engineers() {
  const lang = useLang();
  const t = T[lang];
  usePageTitle(pageTitle(lang, "/engineers"));

  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <article>
          <Hero narrow>
            <h1 className="story-title">{t.title}</h1>
            <p className="story-standfirst">{t.lede}</p>
          </Hero>
          <div className="story-col story-end">
            <div className="story-body">{t.body}</div>
          </div>
        </article>
      </main>
      <Footer lang={lang} />
    </>
  );
}

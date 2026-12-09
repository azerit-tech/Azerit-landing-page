import { usePageTitle, BLOG_META } from "../meta";
import { Link, useSearchParams } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { PageEnd } from "../components/PageEnd";
import { CATEGORIES, POSTS, type CategoryId } from "../blog/posts";
import { UI, blogPath } from "../blog/lang";
import { useLang } from "../lang";
import { Story } from "../blog/Story";
import { typo } from "../blog/Prose";

// The blog's index, built like the home: the glass bar over the stage (Hero,
// without the picture), the title on the left and what the blog is about on
// the right; then the bridge panel, with the rubriques as tags where the
// home's panel has its title, and every post once, newest first, as tiles;
// then the home's page end. ?category=<id> keeps only one rubrique's posts.
export function Blog() {
  const lang = useLang();
  const t = UI[lang];
  const [params] = useSearchParams();
  const active = CATEGORIES.find((c) => c.id === params.get("category"))?.id as CategoryId | undefined;
  const posts = active ? POSTS.filter((p) => p.category === active) : POSTS;
  const [before, word, after] = t.heading;

  usePageTitle(BLOG_META[lang].title);

  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <Hero
          title={
            <>
              {before}
              <em>{word}</em>
              {after}
            </>
          }
        >
          <p className="sub">{typo(BLOG_META[lang].desc)}</p>
        </Hero>
        <section className="bridge">
          <div className="bridge-panel">
            <nav className="rubriques" aria-label={t.categories}>
              <Link to={blogPath(lang)} className={active ? "pp-tag" : "pp-tag active"}>
                {t.all}
              </Link>
              {CATEGORIES.map((c) => (
                <Link
                  key={c.id}
                  to={blogPath(lang, `?category=${c.id}`)}
                  className={active === c.id ? "pp-tag active" : "pp-tag"}
                >
                  {c[lang]}
                </Link>
              ))}
            </nav>
            {posts.length === 0 ? (
              <p className="blog-empty">{t.empty}</p>
            ) : (
              <ul className="post-grid">
                {posts.map((post, i) => (
                  <Story key={post.slug} post={post} lang={lang} lead={i === 0} />
                ))}
              </ul>
            )}
          </div>
        </section>
        <PageEnd lang={lang} text={t.boxTitle} />
      </main>
      <Footer lang={lang} />
    </>
  );
}

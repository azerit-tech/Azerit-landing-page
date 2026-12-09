import { usePageTitle, BLOG_META } from "../meta";
import { Link, useSearchParams } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { CATEGORIES, POSTS, type CategoryId } from "../blog/posts";
import { UI, blogPath, useLang } from "../blog/lang";
import { LangSwitch } from "../blog/LangSwitch";
import { Story } from "../blog/Story";
import { BlogCta } from "../blog/BlogCta";

// The blog's index, in the manner of the about page: one column, the title,
// a row with the rubriques and the language switch, then every post once,
// newest first, and the call to action. ?category=<id> keeps only one
// rubrique's posts.
export function Blog() {
  const [lang, setLang] = useLang();
  const t = UI[lang];
  const [params] = useSearchParams();
  const active = CATEGORIES.find((c) => c.id === params.get("category"))?.id as CategoryId | undefined;
  const posts = active ? POSTS.filter((p) => p.category === active) : POSTS;
  const [before, word, after] = t.heading;

  usePageTitle(BLOG_META[lang].title);

  return (
    <>
      <TopBar />
      <main className="page">
        <div className="blog-col">
          <h1 className="blog-title">
            {before}
            <em>{word}</em>
            {after}
          </h1>
          <div className="blog-bar">
            <nav className="rubriques" aria-label={t.categories}>
              <Link to={blogPath(lang)} className={active ? undefined : "active"}>
                {t.all}
              </Link>
              {CATEGORIES.map((c) => (
                <Link
                  key={c.id}
                  to={blogPath(lang, `?category=${c.id}`)}
                  className={active === c.id ? "active" : undefined}
                >
                  {c[lang]}
                </Link>
              ))}
            </nav>
            <LangSwitch lang={lang} onChange={setLang} />
          </div>
          {posts.length === 0 ? (
            <p className="blog-empty">{t.empty}</p>
          ) : (
            <ul className="entries">
              {posts.map((post, i) => (
                <li key={post.slug}>
                  <Story post={post} lang={lang} lead={i === 0} />
                </li>
              ))}
            </ul>
          )}
          <BlogCta lang={lang} />
        </div>
      </main>
      <Footer plain />
    </>
  );
}

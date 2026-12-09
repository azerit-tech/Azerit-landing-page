import { Link, useParams } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { POSTS, categoryLabel, formatDate } from "../blog/posts";
import { UI, blogPath, useLang } from "../blog/lang";
import { LangSwitch } from "../blog/LangSwitch";
import { Story } from "../blog/Story";
import { BlogCta } from "../blog/BlogCta";
import { Prose, readingMinutes, typo } from "../blog/Prose";
import { PostVisual } from "../blog/PostVisual";
import { NotFound } from "./NotFound";
import { postTitle, usePageTitle } from "../meta";

// An article page, one reading column: a row with the way back to the index
// and the language switch, the story, three more posts, the call to action.
export function BlogPost() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);
  const [lang, setLang] = useLang();
  const t = UI[lang];
  const v = post?.[lang];

  usePageTitle(v ? postTitle(v.title) : "Page not found · Azerit");

  if (!post || !v) return <NotFound />;

  // the same rubrique first, then the newest of the others, three in all
  const next = [
    ...POSTS.filter((p) => p.category === post.category && p.slug !== post.slug),
    ...POSTS.filter((p) => p.category !== post.category),
  ].slice(0, 3);

  return (
    <>
      <TopBar />
      <main className="page">
        <div className="blog-col blog-col-read">
          <div className="blog-bar">
            <Link to={blogPath(lang)} className="blog-back">
              {t.back}
            </Link>
            <LangSwitch lang={lang} onChange={setLang} />
          </div>

          <article className="story">
            <span className="kicker">
              <Link to={blogPath(lang, `?category=${post.category}`)}>{categoryLabel(post.category, lang)}</Link>
            </span>
            <h1 className="story-title">{typo(v.title)}</h1>
            <p className="story-standfirst">{typo(v.description)}</p>
            <p className="story-byline">
              <span>
                {t.by} <b>{post.author}</b>
              </span>
              <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
              <span>
                {readingMinutes(v.body)} {t.minRead}
              </span>
            </p>
            <PostVisual post={post} lang={lang} />
            <div className="story-body">
              <Prose source={v.body} lang={lang} />
              {post.sources.length > 0 && (
                <aside className="story-sources">
                  <h2>{t.sources}</h2>
                  <ul>
                    {post.sources.map((s) => (
                      <li key={s.url}>
                        <a href={s.url} target="_blank" rel="noreferrer">
                          {s[lang]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </article>

          <section className="read-next">
            <h2>{t.readNext}</h2>
            <ul className="entries">
              {next.map((p) => (
                <li key={p.slug}>
                  <Story post={p} lang={lang} />
                </li>
              ))}
            </ul>
          </section>

          <BlogCta lang={lang} />
        </div>
      </main>
      <Footer plain />
    </>
  );
}

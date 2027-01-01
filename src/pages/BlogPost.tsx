import { Link, useParams } from "react-router-dom";
import { TopBar, Footer } from "../components/Nav";
import { Hero } from "../components/Hero";
import { PageEnd } from "../components/PageEnd";
import { POSTS, categoryLabel, formatDate } from "../blog/posts";
import { UI, blogPath } from "../blog/lang";
import { slugIn } from "../blog/slugs";
import { useLang } from "../lang";
import { Story } from "../blog/Story";
import { Prose, readingMinutes, typo } from "../blog/Prose";
import { PICTURE, pictureOf } from "../blog/art";
import { Toc } from "../blog/Toc";
import { NotFound } from "./NotFound";
import { NOT_FOUND_TITLE, postTitle, usePageTitle } from "../meta";

// An article page, in the home's family: the glass bar over the narrow stage
// (Hero) with the way back, the rubrique, the title, the standfirst and the
// byline; the story in one reading column on white, its contents beside it on
// a wide screen; three more posts as tiles in a rounded panel; then the
// home's page end.
export function BlogPost() {
  const { slug } = useParams();
  const lang = useLang();
  const post = POSTS.find((p) => slugIn(lang, p.slug) === slug);
  const t = UI[lang];
  const v = post?.[lang];

  usePageTitle(v ? postTitle(v.title) : NOT_FOUND_TITLE[lang]);

  if (!post || !v) return <NotFound />;

  // the same rubrique first, then the newest of the others, three in all
  const next = [
    ...POSTS.filter((p) => p.category === post.category && p.slug !== post.slug),
    ...POSTS.filter((p) => p.category !== post.category),
  ].slice(0, 3);

  return (
    <>
      <TopBar sky lang={lang} />
      <main>
        <article>
          <Hero narrow>
            <p className="story-crumbs">
              <Link to={blogPath(lang)} className="blog-back">
                {t.back}
              </Link>
              <Link to={blogPath(lang, `?category=${post.category}`)} className="pp-tag">
                {categoryLabel(post.category, lang)}
              </Link>
            </p>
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
          </Hero>
          <div className="story-wrap">
            <Toc source={v.body} lang={lang} />
            <div className="story-col">
              {/* decorative: the title above says what the post is */}
              <img className="story-picture" src={pictureOf(post.slug)} alt="" {...PICTURE} fetchPriority="high" />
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
            </div>
          </div>
        </article>

        <section className="read-next">
          <div className="bridge-panel">
            <h2>{t.readNext}</h2>
            <ul className="post-grid">
              {next.map((p) => (
                <Story key={p.slug} post={p} lang={lang} />
              ))}
            </ul>
          </div>
        </section>

        <PageEnd lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}

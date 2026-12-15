import React, { Fragment, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Calendar, Check, User } from "lucide-react";
import Header from "../../components/Header/Header";
import Footer from "../../components/footer/Footer";
import Scrollbar from "../../components/scrollbar/scrollbar";
import { featuredBlogPost, siteBlogPosts } from "../../config/blogs";
import { blogArticles } from "../BlogPage/blogArticles";
import { postUrl } from "../BlogPage/BlogPage";
import { Btn } from "../HomePage/ui";
import ContactBlock from "../ServicePages/ContactBlock";
import { serviceLinks } from "../ServicePages/serviceLinks";
import "../HomePage/home.css";
import "../ServicePages/service-page.css";
import "../BlogPage/blog.css";

const BlogDetails: React.FC = () => {
  const [params] = useSearchParams();
  const slug = params.get("post");
  const post = siteBlogPosts.find((p) => p.slug === slug) ?? featuredBlogPost;
  const article = blogArticles[post.slug];
  const others = siteBlogPosts.filter((p) => p.id !== post.id);
  const title = post.title.replace(/\.+$/, "");

  useEffect(() => {
    document.title = `${title} | WebTech Blog`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <Fragment>
      <div className="ai-agency">
        <div className="body_wrap o-clip">
          <Header />
          <main className="wt-home wt-svc wt-accent--blue wt-blog-page">
            {/* ---------- Header ---------- */}
            <section className="wt-hero wt-svc-hero wt-article-hero">
              <div className="container">
                <nav className="wt-crumbs" aria-label="Breadcrumb">
                  <Link to="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link to="/blog">Blog</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{post.category}</span>
                </nav>
                <div className="wt-article-hero__head">
                  <span className="wt-blog-tag">{post.category}</span>
                  <h1 className="wt-article-title">{title}</h1>
                  <p className="wt-hero__text">{post.excerpt}</p>
                  <div className="wt-blog-meta">
                    <span>
                      <User size={15} /> {post.author}
                    </span>
                    <span>
                      <Calendar size={15} /> {post.date}
                    </span>
                  </div>
                </div>
                <div className="wt-article-cover">
                  <img src={post.image} alt={title} />
                </div>
              </div>
            </section>

            {/* ---------- Body + sidebar ---------- */}
            <section className="wt-section wt-article">
              <div className="container">
                <div className="wt-article__grid">
                  <article className="wt-article__body">
                    {article ? (
                      article.blocks.map((b, i) => {
                        if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
                        if (b.type === "p") return <p key={i}>{b.text}</p>;
                        const List = b.ordered ? "ol" : "ul";
                        return (
                          <List key={i} className={b.ordered ? "wt-article__ol" : "wt-article__ul"}>
                            {b.items.map((it) => (
                              <li key={it}>
                                {!b.ordered && <Check size={16} />}
                                <span>{it}</span>
                              </li>
                            ))}
                          </List>
                        );
                      })
                    ) : (
                      <div className="wt-card wt-article__soon">
                        <p>
                          The full article is on its way. Want advice on this topic now? Our team
                          is happy to talk it through.
                        </p>
                        <Btn to="/contact">Ask our team</Btn>
                      </div>
                    )}

                    {article && article.tags.length > 0 && (
                      <ul className="wt-chips wt-article__tags">
                        {article.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}

                    <div className="wt-card wt-article__author">
                      <span className="wt-article__avatar">WT</span>
                      <div>
                        <strong>{post.author}</strong>
                        <p>
                          We help businesses build websites and apps that look professional,
                          perform well and convert visitors into customers.
                        </p>
                      </div>
                    </div>
                  </article>

                  <aside className="wt-article__aside">
                    <div className="wt-card wt-article__box">
                      <span className="wt-eyebrow">More articles</span>
                      <ul className="wt-article__more">
                        {others.map((p) => (
                          <li key={p.id}>
                            <Link to={postUrl(p.slug)}>
                              <img src={p.image} alt="" />
                              <span>
                                <small>{p.date}</small>
                                {p.title.replace(/\.+$/, "")}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="wt-card wt-article__box">
                      <span className="wt-eyebrow">Our services</span>
                      <ul className="wt-article__links">
                        {serviceLinks.slice(0, 6).map((s) => (
                          <li key={s.path}>
                            <Link to={s.path}>
                              {s.name} <ArrowUpRight size={15} />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </aside>
                </div>
              </div>
            </section>

            <ContactBlock
              title="Want this done for your business?"
              text="Tell us about your website or app. We'll reply promptly with ideas, a timeline and a clear quote."
            />
          </main>
          <Footer />
          <Scrollbar />
        </div>
      </div>
    </Fragment>
  );
};

export default BlogDetails;

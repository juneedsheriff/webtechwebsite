import React, { Fragment, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Header from "../../components/Header/Header";
import Footer from "../../components/footer/Footer";
import Scrollbar from "../../components/scrollbar/scrollbar";
import { featuredBlogPost, siteBlogPosts } from "../../config/blogs";
import ContactBlock from "../ServicePages/ContactBlock";
import "../HomePage/home.css";
import "../ServicePages/service-page.css";
import "./blog.css";

export const postUrl = (slug: string) => `/blog-details?post=${encodeURIComponent(slug)}`;

const BlogPage: React.FC = () => {
  const [category, setCategory] = useState("all");

  useEffect(() => {
    document.title = "Blog | WebTech Software Solutions, Bangalore";
    window.scrollTo(0, 0);
  }, []);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(siteBlogPosts.map((p) => p.category)))],
    []
  );
  const showFeatured = category === "all" || featuredBlogPost.category === category;
  const posts = siteBlogPosts.filter(
    (p) => p.id !== featuredBlogPost.id && (category === "all" || p.category === category)
  );

  return (
    <Fragment>
      <div className="ai-agency">
        <div className="body_wrap o-clip">
          <Header />
          <main className="wt-home wt-svc wt-accent--blue wt-blog-page">
            {/* ---------- Hero ---------- */}
            <section className="wt-hero wt-svc-hero wt-blog-hero">
              <div className="container">
                <nav className="wt-crumbs" aria-label="Breadcrumb">
                  <Link to="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">Blog</span>
                </nav>
                <div className="wt-blog-hero__row">
                  <div>
                    <span className="wt-pill">
                      <span className="wt-pill__dot" /> WebTech blog
                    </span>
                    <h1 className="wt-hero__title">
                      Insights for <em>growing online</em>
                    </h1>
                    <p className="wt-hero__text">
                      Practical guides on web design, mobile apps and e-commerce from the team
                      that builds them.
                    </p>
                  </div>
                  <ul className="wt-blog-filters" role="tablist" aria-label="Filter by category">
                    {categories.map((c) => (
                      <li key={c}>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={category === c}
                          className={category === c ? "is-active" : ""}
                          onClick={() => setCategory(c)}
                        >
                          {c === "all" ? "All posts" : c}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* ---------- Posts ---------- */}
            <section className="wt-section wt-blog-list">
              <div className="container">
                {showFeatured && (
                  <Link to={postUrl(featuredBlogPost.slug)} className="wt-card wt-blog-featured">
                    <div className="wt-blog-featured__img">
                      <img src={featuredBlogPost.image} alt={featuredBlogPost.title} />
                    </div>
                    <div className="wt-blog-featured__body">
                      <span className="wt-blog-tag">Featured · {featuredBlogPost.category}</span>
                      <h2>{featuredBlogPost.title.replace(/\.+$/, "")}</h2>
                      <p>{featuredBlogPost.excerpt}</p>
                      <div className="wt-blog-meta">
                        <span>{featuredBlogPost.author}</span>
                        <span>{featuredBlogPost.date}</span>
                      </div>
                      <span className="wt-blog-more">
                        Read article <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </Link>
                )}

                {posts.length > 0 && (
                  <div className="wt-blog-grid">
                    {posts.map((post) => (
                      <Link to={postUrl(post.slug)} className="wt-card wt-post" key={post.id}>
                        <div className="wt-post__img">
                          <img src={post.image} alt={post.title} loading="lazy" />
                        </div>
                        <div className="wt-post__body">
                          <span className="wt-post__meta">
                            {post.category} · {post.date}
                          </span>
                          <h3>{post.title.replace(/\.+$/, "")}</h3>
                          <p className="wt-blog-excerpt">{post.excerpt}</p>
                          <span className="wt-post__more">
                            Read article <ArrowUpRight size={16} />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </section>

            <ContactBlock
              title="Have a project in mind?"
              text="Talk to the team behind these articles. We'll reply promptly with ideas, a timeline and a clear quote."
            />
          </main>
          <Footer />
          <Scrollbar />
        </div>
      </div>
    </Fragment>
  );
};

export default BlogPage;

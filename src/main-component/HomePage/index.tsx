import React, { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Marquee from "react-fast-marquee";
import {
  ArrowUpRight,
  BadgeIndianRupee,
  Clock,
  Mail,
  MapPin,
  Palette,
  Phone,
  Star,
  Target,
  Users,
  Zap,
} from "lucide-react";
import Header from "../../components/Header/Header";
import Footer from "../../components/footer/Footer";
import Scrollbar from "../../components/scrollbar/scrollbar";
import ContactForm from "../../components/ContactFrom/ContactForm";
import aboutImg1 from "../../images/webtechhome/about1.jpg";
import aboutImg2 from "../../images/webtechhome/about2.jpg";
import { siteBlogPosts } from "../../config/blogs";
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
} from "../../config/contact";
import {
  brandLogos,
  industries,
  products,
  reasons,
  ReasonIcon,
  services,
  stats,
  testimonials,
} from "./homeData";
import "./home.css";

const reasonIcons: Record<ReasonIcon, React.ReactNode> = {
  zap: <Zap size={22} />,
  palette: <Palette size={22} />,
  rupee: <BadgeIndianRupee size={22} />,
  users: <Users size={22} />,
  clock: <Clock size={22} />,
  target: <Target size={22} />,
};

const SectionHead: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  center?: boolean;
  action?: React.ReactNode;
}> = ({ eyebrow, title, text, center, action }) => (
  <div className={`wt-head ${center ? "wt-head--center" : ""}`}>
    <div>
      <span className="wt-eyebrow">{eyebrow}</span>
      <h2 className="wt-h2">{title}</h2>
      {text && <p className="wt-lead">{text}</p>}
    </div>
    {action}
  </div>
);

const Btn: React.FC<{ to: string; children: React.ReactNode; ghost?: boolean }> = ({
  to,
  children,
  ghost,
}) => (
  <Link className={`wt-btn ${ghost ? "wt-btn--ghost" : ""}`} to={to}>
    <span>{children}</span>
    <ArrowUpRight size={18} />
  </Link>
);

/** Counts up once when scrolled into view. */
const CountUp: React.FC<{ end: number; suffix: string }> = ({ end, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(end >= 1000 ? end : 0);

  useEffect(() => {
    if (end >= 1000 || !ref.current) return; // years are shown as-is
    const el = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1400, 1);
          setVal(Math.round(end * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
};

const HomePage: React.FC = () => {
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    document.title = "WebTech Software Solutions | Website Development Company in Bangalore";
  }, []);

  const blogPosts = siteBlogPosts.slice(0, 3);

  return (
    <Fragment>
      <div className="ai-agency">
        <div className="body_wrap o-clip">
          <Header />
          <main className="wt-home">
            {/* ---------- Hero ---------- */}
            <section className="wt-hero">
              <div className="container">
                <div className="wt-hero__grid">
                  <div className="wt-hero__copy">
                    <span className="wt-pill">
                      <span className="wt-pill__dot" /> Website & app development · Bangalore
                    </span>
                    <h1 className="wt-hero__title">
                      Build fast, mobile-ready websites that <em>grow your business</em>
                    </h1>
                    <p className="wt-hero__text">
                      WebTech Software Solutions delivers custom web design, mobile apps, and
                      e-commerce platforms — affordable, responsive, and built for results.
                    </p>
                    <div className="wt-hero__actions">
                      <Btn to="/contact">Get started today</Btn>
                      <Btn to="/project" ghost>
                        See our work
                      </Btn>
                    </div>
                  </div>

                  <div className="wt-hero__visual" aria-hidden="true">
                    <img className="wt-hero__img wt-hero__img--a" src={aboutImg1} alt="" />
                    <img className="wt-hero__img wt-hero__img--b" src={aboutImg2} alt="" />
                    <div className="wt-hero__badge">
                      <Star size={16} fill="currentColor" />
                      <div>
                        <strong>4.9 / 5</strong>
                        <span>Clutch & GoodFirms</span>
                      </div>
                    </div>
                  </div>
                </div>

                <ul className="wt-stats">
                  {stats.map((s) => (
                    <li key={s.label}>
                      <strong>
                        <CountUp end={s.value} suffix={s.suffix} />
                      </strong>
                      <span>{s.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* ---------- Clients ---------- */}
            <section className="wt-brands">
              <div className="container">
                <p className="wt-brands__label">
                  Trusted by <span>120+ businesses</span> across India
                </p>
              </div>
              <Marquee speed={40} gradient={false} pauseOnHover>
                {[...brandLogos, ...brandLogos].map((logo, i) => (
                  <div className="wt-brands__item" key={i}>
                    <img src={logo} alt={`Client logo ${(i % brandLogos.length) + 1}`} />
                  </div>
                ))}
              </Marquee>
            </section>

            {/* ---------- Services ---------- */}
            <section className="wt-section">
              <div className="container">
                <SectionHead
                  eyebrow="What we do"
                  title="Full-stack web solutions for modern businesses"
                  action={<Btn to="/service" ghost>All services</Btn>}
                />
                <div className="wt-services">
                  <ul className="wt-services__list">
                    {services.map((s, i) => (
                      <li key={s.title}>
                        <Link
                          to={s.link}
                          className={`wt-services__row ${activeService === i ? "is-active" : ""}`}
                          onMouseEnter={() => setActiveService(i)}
                          onFocus={() => setActiveService(i)}
                        >
                          <span className="wt-services__num">0{i + 1}</span>
                          <span className="wt-services__body">
                            <span className="wt-services__title">{s.title}</span>
                            <span className="wt-services__desc">{s.desc}</span>
                          </span>
                          <ArrowUpRight className="wt-services__arrow" size={22} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="wt-services__preview" aria-hidden="true">
                    {services.map((s, i) => (
                      <img
                        key={s.title}
                        src={s.img}
                        alt=""
                        loading="lazy"
                        className={activeService === i ? "is-active" : ""}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ---------- Why choose us ---------- */}
            <section className="wt-section wt-section--tint">
              <div className="container">
                <SectionHead
                  center
                  eyebrow="Why WebTech"
                  title="Your online success is our mission"
                  text="One trusted partner for design, development, maintenance and marketing since 2015."
                />
                <div className="wt-reasons">
                  {reasons.map((r) => (
                    <div className="wt-card wt-reason" key={r.title}>
                      <span className="wt-reason__icon">{reasonIcons[r.icon]}</span>
                      <h3>{r.title}</h3>
                      <p>{r.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ---------- Products + industries ---------- */}
            <section className="wt-section">
              <div className="container">
                <SectionHead
                  eyebrow="Our products"
                  title="Ready-to-deploy software, customised for you"
                  text="Launch faster with proven platforms we tailor to your brand and workflow."
                />
                <div className="wt-products">
                  {products.map((p, i) => (
                    <Link to={p.link} className="wt-card wt-product" key={p.title}>
                      <span className={`wt-tag wt-tag--${p.tag.toLowerCase()}`}>{p.tag}</span>
                      <span className="wt-product__num">{String(i + 1).padStart(2, "0")}</span>
                      <h3>{p.title}</h3>
                      <ArrowUpRight className="wt-product__arrow" size={20} />
                    </Link>
                  ))}
                </div>
                <div className="wt-industries">
                  <span className="wt-industries__label">Industries we serve</span>
                  <ul>
                    {industries.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* ---------- Testimonials ---------- */}
            <section className="wt-section wt-section--tint">
              <div className="container">
                <SectionHead center eyebrow="Testimonials" title="Hear from our happy customers" />
              </div>
              <Marquee speed={35} gradient={false} pauseOnHover>
                {testimonials.map((t) => (
                  <figure className="wt-card wt-quote" key={t.name}>
                    <div className="wt-quote__rating">
                      <span className="wt-quote__stars">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </span>
                      {t.rating} · {t.source}
                    </div>
                    <blockquote>“{t.content}”</blockquote>
                    <figcaption>
                      <img src={t.avatar} alt={t.name} />
                      <span>
                        <strong>{t.name}</strong>
                        {t.designation}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </Marquee>
            </section>

            {/* ---------- Blog ---------- */}
            <section className="wt-section">
              <div className="container">
                <SectionHead
                  eyebrow="From our blog"
                  title="Insights for growing online"
                  action={<Btn to="/blog" ghost>All articles</Btn>}
                />
                <div className="wt-blog">
                  {blogPosts.map((post) => (
                    <Link to="/blog-details" className="wt-card wt-post" key={post.id}>
                      <div className="wt-post__img">
                        <img src={post.image} alt={post.title} loading="lazy" />
                      </div>
                      <div className="wt-post__body">
                        <span className="wt-post__meta">
                          {post.category} · {post.date}
                        </span>
                        <h3>{post.title}</h3>
                        <span className="wt-post__more">
                          Read article <ArrowUpRight size={16} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* ---------- Contact ---------- */}
            <section className="wt-section wt-contact">
              <div className="container">
                <div className="wt-contact__grid">
                  <div className="wt-contact__copy">
                    <span className="wt-eyebrow">Let's talk</span>
                    <h2 className="wt-h2">Ready to start your project?</h2>
                    <p className="wt-lead">
                      Tell us what you're building. We'll reply promptly with ideas, a timeline and
                      a clear quote.
                    </p>
                    <ul className="wt-contact__list">
                      <li>
                        <Phone size={20} />
                        <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>
                      </li>
                      <li>
                        <Mail size={20} />
                        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                      </li>
                      <li>
                        <MapPin size={20} />
                        <span>{CONTACT_ADDRESS}</span>
                      </li>
                    </ul>
                  </div>
                  <div className="xb-contact-form xb-border wt-contact__form">
                    <ContactForm />
                  </div>
                </div>
              </div>
            </section>
          </main>
          <Footer />
          <Scrollbar />
        </div>
      </div>
    </Fragment>
  );
};

export default HomePage;

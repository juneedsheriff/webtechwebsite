import React, { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Gauge,
  Handshake,
  Layers,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Header from "../../components/Header/Header";
import Footer from "../../components/footer/Footer";
import Scrollbar from "../../components/scrollbar/scrollbar";
import ContactForm from "../../components/ContactFrom/ContactForm";
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
} from "../../config/contact";
import { Btn, SectionHead } from "../HomePage/ui";
import {
  defaultLayout,
  serviceImages,
  serviceLayouts,
  serviceLinks,
  ServiceLayout,
} from "./serviceLinks";
import type { ServiceItem, ServicePageData } from "./types";
import "../HomePage/home.css";
import "./service-page.css";

const reasonIcons = [BadgeCheck, Gauge, ShieldCheck, Handshake, Layers, Sparkles];
const pad = (n: number) => String(n).padStart(2, "0");

/* =========================== Hero =========================== */

const HeroCopy: React.FC<{ data: ServicePageData; center?: boolean }> = ({ data, center }) => (
  <div className={`wt-hero__copy ${center ? "is-center" : ""}`}>
    <span className="wt-pill">
      <span className="wt-pill__dot" /> {data.name} · Bangalore
    </span>
    <h1 className="wt-hero__title">
      {data.hero.title} <em>{data.hero.highlight}</em>
    </h1>
    <p className="wt-hero__text">{data.hero.text}</p>
    <div className="wt-hero__actions">
      <Btn to="/contact">Get a free quote</Btn>
      <Btn to="/project" ghost>
        See our work
      </Btn>
    </div>
    <ul className="wt-svc-points">
      {data.hero.points.map((p) => (
        <li key={p}>
          <Check size={16} /> {p}
        </li>
      ))}
    </ul>
  </div>
);

const IncludedPanel: React.FC<{ items: ServiceItem[] }> = ({ items }) => (
  <div className="wt-card wt-svc-hero__panel">
    <span className="wt-eyebrow">What's included</span>
    <ul>
      {items.slice(0, 5).map((s, i) => (
        <li key={s.title}>
          <span>{pad(i + 1)}</span>
          {s.title}
        </li>
      ))}
    </ul>
  </div>
);

const Crumbs: React.FC<{ name: string }> = ({ name }) => (
  <nav className="wt-crumbs" aria-label="Breadcrumb">
    <Link to="/">Home</Link>
    <span aria-hidden="true">/</span>
    <Link to="/service">Services</Link>
    <span aria-hidden="true">/</span>
    <span aria-current="page">{name}</span>
  </nav>
);

const Hero: React.FC<{ data: ServicePageData; layout: ServiceLayout; image?: string }> = ({
  data,
  layout,
  image,
}) => {
  const variant = layout.hero === "banner" && !image ? "split" : layout.hero;

  if (variant === "banner") {
    return (
      <section className="wt-hero wt-svc-hero wt-svc-hero--banner">
        <div className="wt-svc-hero__bg" style={{ backgroundImage: `url(${image})` }} />
        <div className="container">
          <Crumbs name={data.name} />
          <HeroCopy data={data} />
        </div>
      </section>
    );
  }

  if (variant === "centered") {
    return (
      <section className="wt-hero wt-svc-hero wt-svc-hero--centered">
        <div className="container">
          <Crumbs name={data.name} />
          <HeroCopy data={data} center />
          {image ? (
            <div className="wt-svc-hero__wide">
              <img src={image} alt={data.name} />
            </div>
          ) : (
            <ul className="wt-svc-hero__strip">
              {data.services.items.slice(0, 4).map((s, i) => (
                <li className="wt-card" key={s.title}>
                  <span>{pad(i + 1)}</span>
                  {s.title}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className={`wt-hero wt-svc-hero ${variant === "reverse" ? "wt-svc-hero--reverse" : ""}`}>
      <div className="container">
        <Crumbs name={data.name} />
        <div className="wt-hero__grid">
          <HeroCopy data={data} />
          {image ? (
            <div className="wt-svc-hero__media">
              <img src={image} alt={data.name} />
            </div>
          ) : (
            <IncludedPanel items={data.services.items} />
          )}
        </div>
      </div>
    </section>
  );
};

/* ========================= Services ========================= */

const ServicesTabs: React.FC<{ items: ServiceItem[] }> = ({ items }) => {
  const [active, setActive] = useState(0);
  return (
    <div className="wt-svc-tabs">
      <div className="wt-svc-tabs__nav" role="tablist" aria-orientation="vertical">
        {items.map((s, i) => (
          <button
            type="button"
            role="tab"
            aria-selected={active === i}
            className={active === i ? "is-active" : ""}
            key={s.title}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
          >
            <span>{pad(i + 1)}</span>
            {s.title}
          </button>
        ))}
      </div>
      <div className="wt-card wt-svc-tabs__panels">
        {items.map((s, i) => (
          <div
            role="tabpanel"
            className={`wt-svc-tabs__panel ${active === i ? "is-active" : ""}`}
            key={s.title}
          >
            <span className="wt-svc-tabs__big">{pad(i + 1)}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <Link to="/contact" className="wt-svc-tabs__cta">
              Discuss this service <ArrowUpRight size={16} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

const Services: React.FC<{ data: ServicePageData; layout: ServiceLayout }> = ({ data, layout }) => {
  const { services } = data;
  let body: React.ReactNode;

  if (layout.services === "tabs") {
    body = <ServicesTabs items={services.items} />;
  } else if (layout.services === "list") {
    body = (
      <ol className="wt-svc-list">
        {services.items.map((s, i) => (
          <li key={s.title}>
            <span className="wt-svc-list__num">{pad(i + 1)}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </li>
        ))}
      </ol>
    );
  } else {
    body = (
      <div className={`wt-svc-grid ${layout.services === "bento" ? "wt-svc-grid--bento" : ""}`}>
        {services.items.map((s, i) => (
          <div className="wt-card wt-svc-card" key={s.title}>
            <span className="wt-svc-card__num">{pad(i + 1)}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <section className="wt-section wt-section--tint">
      <div className="container">
        <SectionHead eyebrow="What we offer" title={services.heading} text={services.text} />
        {body}
      </div>
    </section>
  );
};

/* ========================= Process ========================== */

const Process: React.FC<{ data: ServicePageData; layout: ServiceLayout }> = ({ data, layout }) => {
  const { process } = data;

  if (layout.process === "vertical") {
    return (
      <section className="wt-section">
        <div className="container">
          <div className="wt-svc-vproc">
            <div className="wt-svc-vproc__head">
              <SectionHead eyebrow="How we work" title={process.heading} />
              <Btn to="/contact" ghost>
                Start a project
              </Btn>
            </div>
            <ol className="wt-svc-vproc__steps">
              {process.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="wt-svc-process__num">{pad(i + 1)}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    );
  }

  if (layout.process === "cards") {
    return (
      <section className="wt-section">
        <div className="container">
          <SectionHead center eyebrow="How we work" title={process.heading} />
          <ol className="wt-svc-pcards">
            {process.steps.map((s, i) => (
              <li className="wt-card" key={s.title}>
                <span className="wt-svc-pcards__num">{pad(i + 1)}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section className="wt-section">
      <div className="container">
        <SectionHead eyebrow="How we work" title={process.heading} />
        <ol
          className="wt-svc-process"
          style={{ "--steps": process.steps.length } as React.CSSProperties}
        >
          {process.steps.map((s, i) => (
            <li key={s.title}>
              <span className="wt-svc-process__num">{pad(i + 1)}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

/* ========================= Reasons ========================== */

const Reasons: React.FC<{ data: ServicePageData; layout: ServiceLayout }> = ({ data, layout }) => {
  const { reasons } = data;

  if (layout.reasons === "split") {
    return (
      <section className="wt-section wt-section--tint">
        <div className="container">
          <div className="wt-svc-rsplit">
            <div className="wt-svc-rsplit__head">
              <SectionHead eyebrow="Why WebTech" title={reasons.heading} />
            </div>
            <ul className="wt-svc-rsplit__list">
              {reasons.items.map((r, i) => {
                const Icon = reasonIcons[i % reasonIcons.length];
                return (
                  <li key={r.title}>
                    <span className="wt-reason__icon">
                      <Icon size={22} />
                    </span>
                    <div>
                      <h3>{r.title}</h3>
                      <p>{r.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    );
  }

  if (layout.reasons === "numbers") {
    return (
      <section className="wt-section wt-section--tint">
        <div className="container">
          <SectionHead eyebrow="Why WebTech" title={reasons.heading} />
          <div className="wt-svc-rnum">
            {reasons.items.map((r, i) => (
              <div key={r.title}>
                <span className="wt-svc-rnum__num">{pad(i + 1)}</span>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="wt-section wt-section--tint">
      <div className="container">
        <SectionHead center eyebrow="Why WebTech" title={reasons.heading} />
        <div className="wt-reasons">
          {reasons.items.map((r, i) => {
            const Icon = reasonIcons[i % reasonIcons.length];
            return (
              <div className="wt-card wt-reason" key={r.title}>
                <span className="wt-reason__icon">
                  <Icon size={22} />
                </span>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ========================== Page ============================ */

const ServicePageTemplate: React.FC<{ data: ServicePageData }> = ({ data }) => {
  const { overview, tech, industries, faqs } = data;
  const layout = serviceLayouts[data.path] ?? defaultLayout;
  const heroImage = serviceImages[data.path];
  const related = serviceLinks.filter((s) => s.path !== data.path);

  useEffect(() => {
    document.title = data.metaTitle;
    window.scrollTo(0, 0);
  }, [data.metaTitle]);

  return (
    <Fragment>
      <div className="ai-agency">
        <div className="body_wrap o-clip">
          <Header />
          <main className={`wt-home wt-svc wt-accent--${layout.accent}`}>
            <Hero data={data} layout={layout} image={heroImage} />

            {/* ---------- Overview ---------- */}
            <section className="wt-section">
              <div className="container">
                <div className={`wt-svc-overview ${layout.flipOverview ? "is-flipped" : ""}`}>
                  <div>
                    <span className="wt-eyebrow">Overview</span>
                    <h2 className="wt-h2">{overview.heading}</h2>
                    {overview.paragraphs.map((p, i) => (
                      <p className="wt-lead" key={i}>
                        {p}
                      </p>
                    ))}
                  </div>
                  <ul className="wt-card wt-svc-checks">
                    {overview.points.map((p) => (
                      <li key={p}>
                        <span className="wt-svc-checks__icon">
                          <Check size={16} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <Services data={data} layout={layout} />
            <Process data={data} layout={layout} />
            <Reasons data={data} layout={layout} />

            {/* ---------- Tech + industries ---------- */}
            {(tech || industries) && (
              <section className="wt-section wt-svc-stack">
                <div className="container">
                  <div className={`wt-svc-stack__grid ${tech && industries ? "is-split" : ""}`}>
                    {tech && (
                      <div>
                        <span className="wt-eyebrow">Tools & technology</span>
                        <h2 className="wt-h3">{tech.heading}</h2>
                        <ul className="wt-chips">
                          {tech.items.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {industries && (
                      <div>
                        <span className="wt-eyebrow">Industries</span>
                        <h2 className="wt-h3">Industries we serve</h2>
                        <ul className="wt-chips">
                          {industries.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}

            {/* ---------- FAQ ---------- */}
            {faqs && faqs.length > 0 && (
              <section className={`wt-section ${tech || industries ? "wt-section--tint" : ""}`}>
                <div className="container">
                  <div className="wt-svc-faq">
                    <SectionHead eyebrow="FAQ" title="Common questions" />
                    <div className="wt-svc-faq__list">
                      {faqs.map((f, i) => (
                        <details className="wt-card" key={f.q} open={i === 0}>
                          <summary>
                            {f.q}
                            <ChevronDown size={20} />
                          </summary>
                          <p>{f.a}</p>
                        </details>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* ---------- Related services ---------- */}
            <section className="wt-section wt-svc-related">
              <div className="container">
                <SectionHead
                  eyebrow="Explore more"
                  title="Other services"
                  action={<Btn to="/service" ghost>All services</Btn>}
                />
                <div className="wt-svc-related__grid">
                  {related.map((s) => (
                    <Link to={s.path} className="wt-card wt-svc-related__item" key={s.path}>
                      {s.name}
                      <ArrowUpRight size={18} />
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
                    <h2 className="wt-h2">Planning a {data.name.toLowerCase()} project?</h2>
                    <p className="wt-lead">
                      Tell us what you need. We'll reply promptly with ideas, a timeline and a
                      clear quote.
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

export default ServicePageTemplate;

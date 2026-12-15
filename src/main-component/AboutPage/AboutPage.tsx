import React, { Fragment, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BadgeCheck,
  Check,
  Code2,
  Compass,
  GraduationCap,
  Handshake,
  Layers,
  Target,
  Users,
} from "lucide-react";
import Header from "../../components/Header/Header";
import Footer from "../../components/footer/Footer";
import Scrollbar from "../../components/scrollbar/scrollbar";
import headOfficeImg from "../../images/webtechhome/trifecta-adatto.jpg";
import branchOfficeImg from "../../images/webtechhome/branchoffice.png";
import { Btn, SectionHead } from "../HomePage/ui";
import ContactBlock from "../ServicePages/ContactBlock";
import "../HomePage/home.css";
import "../ServicePages/service-page.css";
import "./about.css";

const pillars = [
  {
    icon: GraduationCap,
    title: "Software training & skill development",
    desc: "Industry-focused training built on practical learning, live projects and career readiness.",
    features: [
      "Latest software technologies",
      "Hands-on, real-time projects",
      "Mock interviews and evaluations",
      "Career and placement guidance",
    ],
  },
  {
    icon: Users,
    title: "Human resources consulting",
    desc: "Customised HR solutions aligned with your business goals and the way your teams work.",
    features: [
      "Talent acquisition and recruitment",
      "HR process and policy setup",
      "Performance management systems",
      "Workforce planning and advisory",
    ],
  },
  {
    icon: Code2,
    title: "Website design & development",
    desc: "Modern, scalable and user-friendly websites and apps that strengthen your brand online.",
    features: [
      "Custom website design and development",
      "Corporate, educational and business sites",
      "Mobile-responsive, SEO-friendly builds",
      "Maintenance, support and mobile apps",
    ],
  },
];

const reasons = [
  {
    icon: Layers,
    title: "Multiple specialisms, one partner",
    desc: "Training, HR and technology expertise under one roof, so you deal with a single team.",
  },
  {
    icon: BadgeCheck,
    title: "Industry-experienced people",
    desc: "Our trainers, HR professionals and developers bring real working experience to every engagement.",
  },
  {
    icon: Target,
    title: "Practical and result-oriented",
    desc: "We focus on outcomes you can measure, whether that is a placed candidate, a hire or a launched site.",
  },
  {
    icon: Compass,
    title: "Tailored to you",
    desc: "Solutions shaped around each individual or business rather than one-size-fits-all packages.",
  },
  {
    icon: Handshake,
    title: "Quality, transparency, long-term support",
    desc: "Clear communication throughout, and we stay on hand long after the project or programme ends.",
  },
];

const team = [
  { name: "Aditya Verma", role: "Python Full Stack" },
  { name: "Sudha Rani", role: "Embedded Systems" },
  { name: "Sudharshan", role: "Data Analyst" },
  { name: "Rithika Kumari", role: "Automation Testing" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

const AboutPage: React.FC = () => {
  useEffect(() => {
    document.title = "About Us | WebTech Software Solutions, Bangalore";
    window.scrollTo(0, 0);
  }, []);

  return (
    <Fragment>
      <div className="ai-agency">
        <div className="body_wrap o-clip">
          <Header />
          <main className="wt-home wt-svc wt-accent--cyan wt-about">
            {/* ---------- Hero ---------- */}
            <section className="wt-hero wt-svc-hero">
              <div className="container">
                <nav className="wt-crumbs" aria-label="Breadcrumb">
                  <Link to="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">About us</span>
                </nav>
                <div className="wt-hero__grid">
                  <div className="wt-hero__copy">
                    <span className="wt-pill">
                      <span className="wt-pill__dot" /> About WebTech · Bangalore
                    </span>
                    <h1 className="wt-hero__title">
                      Skills, people and technology <em>under one roof</em>
                    </h1>
                    <p className="wt-hero__text">
                      WebTech Software Solutions is a multi-service professional organisation
                      offering end-to-end software training, HR consulting and website development.
                    </p>
                    <div className="wt-hero__actions">
                      <Btn to="/contact">Talk to us</Btn>
                      <Btn to="/service" ghost>
                        Our services
                      </Btn>
                    </div>
                  </div>
                  <div className="wt-about-hero__media" aria-hidden="true">
                    <figure className="wt-about-hero__img wt-about-hero__img--a">
                      <img src={headOfficeImg} alt="" />
                      <figcaption>Head office · Trifecta Adatto, ITPL Main Rd</figcaption>
                    </figure>
                    <figure className="wt-about-hero__img wt-about-hero__img--b">
                      <img src={branchOfficeImg} alt="" />
                      <figcaption>Branch office · Whitefield Main Rd</figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            </section>

            {/* ---------- Who we are ---------- */}
            <section className="wt-section">
              <div className="container">
                <div className="wt-svc-overview">
                  <div>
                    <span className="wt-eyebrow">Who we are</span>
                    <h2 className="wt-h2">One integrated team for careers, companies and brands</h2>
                    <p className="wt-lead">
                      We look at industry needs through three lenses: the skills people need, the
                      teams organisations build, and the technology that connects them to their
                      customers.
                    </p>
                    <p className="wt-lead">
                      That integrated approach helps individuals and organisations reach measurable
                      success, without juggling separate providers.
                    </p>
                  </div>
                  <ul className="wt-card wt-svc-checks">
                    {[
                      "Learn from real-time working professionals",
                      "Hands-on training with live projects",
                      "Dedicated placement support",
                      "HR solutions aligned with business goals",
                      "Websites and apps built to grow your brand",
                    ].map((p) => (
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

            {/* ---------- What we do ---------- */}
            <section className="wt-section wt-section--tint">
              <div className="container">
                <SectionHead
                  center
                  eyebrow="What we do"
                  title="Three practices, one partner"
                  text="Each practice is run by specialists, and they work together when your goals cross over."
                />
                <div className="wt-about-pillars">
                  {pillars.map(({ icon: Icon, title, desc, features }) => (
                    <div className="wt-card wt-about-pillar" key={title}>
                      <span className="wt-reason__icon">
                        <Icon size={22} />
                      </span>
                      <h3>{title}</h3>
                      <p>{desc}</p>
                      <ul className="wt-svc-features">
                        {features.map((f) => (
                          <li key={f}>
                            <Check size={14} /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ---------- Mission & vision ---------- */}
            <section className="wt-section">
              <div className="container">
                <div className="wt-about-mv">
                  <div className="wt-card wt-about-mv__card">
                    <span className="wt-eyebrow">Our mission</span>
                    <p>
                      To empower careers, strengthen organisations and enable digital success
                      through skill development, HR excellence and innovative technology
                      solutions.
                    </p>
                  </div>
                  <div className="wt-card wt-about-mv__card wt-about-mv__card--alt">
                    <span className="wt-eyebrow">Our vision</span>
                    <p>
                      To be a trusted partner known for integrated training, HR and digital
                      services that create real impact.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ---------- Why us ---------- */}
            <section className="wt-section wt-section--tint">
              <div className="container">
                <div className="wt-svc-rsplit">
                  <div className="wt-svc-rsplit__head">
                    <SectionHead eyebrow="Why WebTech" title="Why people and businesses choose us" />
                  </div>
                  <ul className="wt-svc-rsplit__list">
                    {reasons.map(({ icon: Icon, title, desc }) => (
                      <li key={title}>
                        <span className="wt-reason__icon">
                          <Icon size={22} />
                        </span>
                        <div>
                          <h3>{title}</h3>
                          <p>{desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* ---------- Team ---------- */}
            <section className="wt-section">
              <div className="container">
                <SectionHead
                  eyebrow="Our team"
                  title="Meet our expert instructors"
                  text="Industry professionals with years of hands-on experience in their fields."
                />
                <div className="wt-about-team">
                  {team.map((m, i) => (
                    <div className="wt-card wt-about-member" key={m.name}>
                      <span className={`wt-about-member__avatar ${i % 2 ? "is-warm" : ""}`}>
                        {initials(m.name)}
                      </span>
                      <h3>{m.name}</h3>
                      <span>{m.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <ContactBlock
              title="Let's build what's next together"
              text="Whether you're starting a career, growing a team or launching a website, tell us where you want to go."
            />
          </main>
          <Footer />
          <Scrollbar />
        </div>
      </div>
    </Fragment>
  );
};

export default AboutPage;

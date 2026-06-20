import React from "react";

interface IndustryCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const RocketIcon = () => (
  <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4C24 4 14 14 14 28C14 32 16 36 20 38L18 44H30L28 38C32 36 34 32 34 28C34 14 24 4 24 4Z" />
    <circle cx="24" cy="24" r="4" />
    <path d="M14 28L8 32M34 28L40 32" />
  </svg>
);

const StoreIcon = () => (
  <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 18L10 8H38L42 18" />
    <path d="M6 18V40H42V18" />
    <path d="M6 18H42" />
    <rect x="18" y="28" width="12" height="12" />
    <path d="M10 18C10 14 14 12 18 12M38 18C38 14 34 12 30 12" />
  </svg>
);

const BuildingIcon = () => (
  <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="8" width="28" height="36" />
    <rect x="16" y="14" width="6" height="6" />
    <rect x="26" y="14" width="6" height="6" />
    <rect x="16" y="24" width="6" height="6" />
    <rect x="26" y="24" width="6" height="6" />
    <rect x="20" y="34" width="8" height="10" />
  </svg>
);

const industryCards: IndustryCard[] = [
  {
    title: "eCommerce For Startups",
    description:
      "Being a start-up, it takes a lot to make things right in your favour. Web or mobile application for your start-up business can help you fulfill the desired business objective. Our developers' expertise enables you to choose the best eCommerce platform suitable for start-ups and develop compelling and interactive applications.",
    icon: <RocketIcon />,
  },
  {
    title: "eCommerce for Small Business",
    description:
      "Being a trusted partner for so many years, we know what will be the best eCommerce solutions for small business. Our developers prepare a highly scalable and responsive application that is cost-effective and require low maintenance.",
    icon: <StoreIcon />,
  },
  {
    title: "eCommerce for Enterprises",
    description:
      "Are you confused regarding the selection of right enterprise eCommerce platforms and application for your business? WebTech brings you guaranteed long-term solutions. Our experienced developers help you choose the right platforms and get a highly customized application that earns maximum business profits for years to come.",
    icon: <BuildingIcon />,
  },
];

const ECommerceIndustriesSection: React.FC = () => {
  return (
    <section className="ec-section ec-section--light">
      <div className="container">
        <div className="ec-header">
          <span className="ec-subtitle">
            We Serve All, from Startup to Enterprises...
          </span>
          <h2 className="ec-title">Integrating eCommerce to Industries</h2>
        </div>

        <div className="ec-industry-cards">
          {industryCards.map((card) => (
            <article className="ec-industry-card wow fadeInUp" key={card.title}>
              <div className="ec-industry-card__icon">{card.icon}</div>
              <h3 className="ec-industry-card__title">{card.title}</h3>
              <p className="ec-industry-card__desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ECommerceIndustriesSection;

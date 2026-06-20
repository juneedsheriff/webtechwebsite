import React from "react";
import ECommerceBulletList from "./ECommerceBulletList";
import solutionsImg from "../../images/e-commerce-development/ecommerce-solutions.png";

const solutions = [
  "B2B eCommerce Solutions",
  "B2C eCommerce Solutions",
  "C2C eCommerce Solutions",
  "C2B eCommerce Solutions",
  "Custom eCommerce Solutions",
  "eCommerce Mobile App Development",
  "M-commerce App Development",
  "eCommerce Website Development",
  "Retail eCommerce Solutions",
  "Multi-vendor eCommerce Solutions",
  "eCommerce Inventory Management Solutions",
  "eCommerce Module Development",
  "eCommerce Applications Support & Maintenance",
  "eCommerce Marketing Solutions",
];

const ECommerceSolutionsSection: React.FC = () => {
  return (
    <section className="ec-section ec-section--light">
      <div className="container">
        <div className="ec-header">
          <span className="ec-subtitle">Offering Wide Array of</span>
          <h2 className="ec-title">eCommerce Solutions</h2>
          <p className="ec-desc">
            WebTech offers comprehensive eCommerce development solutions for
            start-ups, entrepreneurs, small businesses to MNC. Find the list of
            the solutions we provide.
          </p>
        </div>

        <div className="row align-items-center mt-none-30">
          <div className="col-lg-6 mt-30">
            <ECommerceBulletList items={solutions} />
          </div>
          <div className="col-lg-6 mt-30">
            <div className="ec-illustration wow fadeInUp">
              <img
                src={solutionsImg}
                alt="eCommerce solutions illustration with online shopping and mobile storefront"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ECommerceSolutionsSection;

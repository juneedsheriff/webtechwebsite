import React from "react";
import ECommerceBulletList from "./ECommerceBulletList";

const column1 = [
  "eCommerce for Photographers",
  "eCommerce for Service industry",
  "eCommerce for Healthcare",
  "eCommerce for Clothing",
  "eCommerce for B2B / B2C",
  "eCommerce for Fashion",
];

const column2 = [
  "eCommerce for Artists",
  "eCommerce for Restaurants",
  "eCommerce for Grocery",
  "eCommerce for Distributors",
  "eCommerce for Packaging",
  "eCommerce for Retailers",
];

const column3 = [
  "eCommerce for Nonprofits",
  "eCommerce for SME",
  "eCommerce for Jewellery",
  "eCommerce for Sale",
  "eCommerce for Electronics",
  "eCommerce for Automotive",
];

const ECommerceForEveryoneSection: React.FC = () => {
  return (
    <section className="ec-section ec-section--light">
      <div className="container">
        <div className="ec-header">
          <span className="ec-subtitle">
            Get Solutions Suitable to your own Business
          </span>
          <h2 className="ec-title">
            We Deliver eCommerce Solution for Everyone
          </h2>
          <p className="ec-desc">
            With advancements in technology ecommerce is now subject to all
            industries. Serve your customers online while improving your
            reachability. Boost your business whatever domain you are in.
          </p>
        </div>

        <div className="ec-columns">
          <ECommerceBulletList items={column1} />
          <ECommerceBulletList items={column2} />
          <ECommerceBulletList items={column3} />
        </div>
      </div>
    </section>
  );
};

export default ECommerceForEveryoneSection;

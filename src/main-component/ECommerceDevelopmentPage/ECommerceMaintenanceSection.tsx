import React from "react";
import { Link } from "react-router-dom";

const ECommerceMaintenanceSection: React.FC = () => {
  return (
    <section className="ec-section">
      <div className="container">
        <div className="ec-content-block">
          <h2 className="ec-content-block__title">
            Ecommerce website development, maintenance &amp; optimization
          </h2>
          <p>
            We are at WebTech, providing eCommerce maintenance, eCommerce SEO and
            end to end digital marketing services for eCommerce websites. We can
            also assist in choosing a domain name, domain registration with your
            email id ownership, secured and high speed hosting with SSL
            certification for e-commerce websites. Order now, and just provide
            your logo or brand design and we modify the eCommerce website layout
            according to logo colour theme and make it live within 48 hrs.
          </p>
        </div>

        <div className="ec-content-block">
          <h2 className="ec-content-block__title">Ready to use ecommerce website</h2>
          <p>
            If you start developing a ecommerce website from the scratch,
            definitely it takes minimum 6 months to complete with testing and
            trial run. We have developed customizable ecommerce engine to suit
            any storefront UI and product details page designs — it is easy to
            build customized ecommerce website with unique storefront UI design
            using our ready ecommerce website engine. Our ready ecommerce website
            script is mobile view ready for major browsers like Chrome, Mozilla
            and Safari. Our ecommerce website was developed to cater small and
            medium companies with less knowledge for ecommerce website
            managements — we have designed ecommerce website to manage
            efficiently with less experience.
          </p>
        </div>

        <div className="ec-cta-wrap">
          <Link className="ec-cta-btn thm-btn agency-btn" to="/contact">
            Get Your eCommerce Website Today
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ECommerceMaintenanceSection;

import React from "react";
import { Link } from "react-router-dom";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
} from "../../config/contact";

const ECommerceDevelopmentIntro: React.FC = () => {
  return (
    <section className="service-details ec-intro pos-rel">
      <div className="container">
        <h2 className="details-content-title mb-15">
          Choose the Best E-Commerce Development Company in Bangalore
        </h2>

        <p className="ec-intro__lead">
          WebTech Software Solutions, one of the best custom-built eCommerce
          website development companies in Bangalore, India. We provide only our
          custom eCommerce development services — we don&apos;t provide any
          third-party eCommerce website developments like Shopify. We strongly
          believe in custom-built eCommerce websites only, which gives you more
          flexibility to modify the PHP scripts according to the client&apos;s
          unique eCommerce requirements. Every business is unique, so the
          eCommerce website should be alike — and here we provide eCommerce
          website development with PHP script customization at an affordable
          price.
        </p>

        <div className="ec-intro__contact">
          <span>Contact Us now to Get Started:</span>
          <a href={`tel:${CONTACT_PHONE_TEL}`}>
            <span aria-hidden="true">☎</span> {CONTACT_PHONE}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>
            <span aria-hidden="true">✉</span> {CONTACT_EMAIL}
          </a>
        </div>

        <div className="ec-cta-wrap">
          <Link className="ec-cta-btn thm-btn agency-btn" to="/contact">
            Order Now — Go Live in 48 Hours
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ECommerceDevelopmentIntro;

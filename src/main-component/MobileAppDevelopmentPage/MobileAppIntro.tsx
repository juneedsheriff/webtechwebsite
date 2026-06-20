import React from "react";
import { Link } from "react-router-dom";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
} from "../../config/contact";

const MobileAppIntro: React.FC = () => {
  return (
    <section className="service-details mad-intro pos-rel">
      <div className="container">
        <h2 className="details-content-title mb-15">
          WebTech — Best App Development Company in Bangalore
        </h2>

        <p className="mad-intro__lead">
          Today, we use so many apps to make our life easier and access all
          kinds of services — cabs, bill payments, and much more. With new apps
          launching every day, don&apos;t you think it&apos;s a good idea to get
          your business noticed using tried and tested ways? What would give you
          an edge over your competitors? That will be us! We, the WebTech team,
          are here to bring you smooth-running, visually pleasing apps that will
          increase your profits far beyond your investment.
        </p>

        <div className="mad-intro__contact">
          <span>Contact Us now to Get Started:</span>
          <a href={`tel:${CONTACT_PHONE_TEL}`}>
            <span aria-hidden="true">☎</span> {CONTACT_PHONE}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>
            <span aria-hidden="true">✉</span> {CONTACT_EMAIL}
          </a>
        </div>

        <p className="mt-30">
          WebTech offers mobile application services that are robust, highly
          scalable, easily functional, user-friendly, visually pleasing, and
          creative. The procedures work similar to our custom software
          development and our principles remain the same too. Whether you need a
          custom native iOS, Android, or Windows app or a cross-platform
          responsive web app, we can do it all for you — at unbelievable prices
          too!
        </p>

        <p className="mt-30">
          As apps connect everything around us — from restaurants to cabs,
          entertainment, and people — the day is not far when people will use
          apps for even the smallest of things. But not everyone carries the
          same device or uses the same apps. That is why a well-built mobile
          application tailored to your audience matters more than ever.
        </p>

        <div className="mad-cta-wrap">
          <Link className="mad-cta-btn thm-btn agency-btn" to="/contact">
            Get Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MobileAppIntro;

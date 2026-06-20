import React from "react";

const industriesCol1 = [
  "Automotive",
  "ECommerce",
  "Real Estate",
  "Education",
  "Healthcare & Fitness",
  "Transport & Logistics",
];

const industriesCol2 = [
  "Finance & Banking",
  "Food & Restaurant",
  "Media & Entertainment",
  "Travel",
  "Sports",
  "Enterprise",
];

const whyWebTechBenefits = [
  "Maintained coding standards",
  "Secured deployment infrastructure",
  "On-time delivery assurance",
  "Agile development process",
  "Cost-effective rates",
  "Flexible hiring model",
];

const IndustriesWhySection: React.FC = () => {
  return (
    <section className="mad-industries-why pos-rel">
      <div className="container">
        <div className="row align-items-stretch mt-none-30">
          <div className="col-lg-6 mt-30">
            <div className="mad-industries-panel wow fadeInUp">
              <h2 className="mad-industries-panel__title">
                Industries, We Build Mobile App Solutions For!
              </h2>
              <p className="mad-industries-panel__desc">
                Being the renowned Mobile App Development company in India,
                WebTech had worked on lots of challenging projects utilizing the
                majority of the latest mobile app development tools and
                technologies. Checkout some of the industries we had worked with.
              </p>

              <div className="row mad-industries-panel__lists">
                <div className="col-sm-6">
                  <ul className="mad-bullet-list list-unstyled">
                    {industriesCol1.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="col-sm-6">
                  <ul className="mad-bullet-list list-unstyled">
                    {industriesCol2.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 mt-30">
            <div className="mad-why-webtech-panel wow fadeInUp">
              <h2 className="mad-why-webtech-panel__title">
                Why WebTech – The Best{" "}
                <span>Mobile App Development</span> Company
              </h2>
              <p className="mad-why-webtech-panel__desc">
                WebTech holds a strong work portfolio in delivering
                high-performance, robust &amp; scalable mobile applications to
                start-ups, small business, entrepreneurs and enterprises. Here
                are some additional benefits you will get on hiring the best
                mobile app development company.
              </p>

              <ul className="mad-bullet-list mad-bullet-list--light list-unstyled">
                {whyWebTechBenefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesWhySection;

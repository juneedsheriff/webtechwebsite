import React from "react";

const highlights = [
  "We can modify the eCommerce website as per your requirements at an affordable price",
  "Hosting support for eCommerce website",
  "We can help you to launch your e-commerce website within a week time frame",
  "Unique eCommerce website design for small and medium-sized businesses",
  "User-friendly admin panel — within 2 hours training anyone can use our e-commerce website admin. Users can manage the website just like using WhatsApp",
  "Simple training videos available",
];

const ECommerceHighlightsSection: React.FC = () => {
  return (
    <section className="ec-highlights">
      <div className="container">
        <div className="sec-title sec-title-center text-center mb-40">
          <h2 className="title">Our Highlights</h2>
        </div>

        <div className="ec-highlights__grid">
          {highlights.map((item, index) => (
            <div className="ec-highlight-item wow fadeInUp" key={item}>
              <span className="ec-highlight-item__icon" aria-hidden="true">
                {index + 1}
              </span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ECommerceHighlightsSection;

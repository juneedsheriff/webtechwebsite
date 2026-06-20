import React from "react";
import ECommerceBulletList from "./ECommerceBulletList";
import integrationImg from "../../images/e-commerce-development/custom-integration.png";

const integrations = [
  "Payment Gateway Integration",
  "Shipping & Logistics Module Integration",
  "Inventory Management Integration",
  "CRM Integration",
  "Chatbot Integration",
  "Cloud Integration",
  "CMS Integration",
  "Inventory & ERP Integration",
];

const CustomIntegrationSection: React.FC = () => {
  return (
    <section className="ec-section ec-section--light">
      <div className="container">
        <div className="ec-header">
          <span className="ec-subtitle">Manage your business with ease</span>
          <h2 className="ec-title">
            Custom eCommerce Integration for your Website
          </h2>
          <p className="ec-desc">
            Connect your online store with required ecommerce integration. We
            work seamlessly with a number of customized marketplace integrations
            that help you streamline your business.
          </p>
        </div>

        <div className="row align-items-center mt-none-30">
          <div className="col-lg-6 mt-30">
            <ECommerceBulletList items={integrations} />
          </div>
          <div className="col-lg-6 mt-30">
            <div className="ec-illustration wow fadeInUp">
              <img
                src={integrationImg}
                alt="Custom eCommerce integration illustration with payment and shipping modules"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomIntegrationSection;

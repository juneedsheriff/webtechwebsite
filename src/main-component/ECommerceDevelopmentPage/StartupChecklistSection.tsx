import React from "react";

interface ChecklistItem {
  title: string;
  description: string;
}

const checklistItems: ChecklistItem[] = [
  {
    title: "Domain resembling your Business",
    description:
      "Be very choosy and precise when it comes to selecting the domain name for your startup ecommerce website — the domain name must be very attractive and at the same time must highly resemble your product category and business goal. Viewing your domain name must create an immediate synchronization with the customers and induce them to buy your products. Being the top ecommerce development company in Bangalore, we help you to get the best domain name that highly resembles the taste of your customers and also found to be highly competitive.",
  },
  {
    title: "Go for a minimalist design",
    description:
      "While creating design for startup ecommerce website, it is always important to stay low and stick with the basic designs that synchronize with your website theme. 53% of the ecommerce websites placed their call-to-action buttons in a non-approachable way for the customers that decimates their business — hence it is also important to keep the right call-to-action button at the right place. Top ecommerce development company in Bangalore, with the best team of designers who can maintain the subtlety in your ecommerce website to make sure that your customers stay clear in their visit and take a strong and immediate decision of buying.",
  },
  {
    title: "Menu Bar",
    description:
      "Similar to design, staying simple and minimalist with the menu bar is also essential to keep your website crispy and clumsy-less. Since we are practicing the MVP model here, it is essential to maintain simplicity in the menu bar and avoid confusing your customers. For example: instead of showcasing T-shirts and Pants according to various categories like necked, round-necked t-shirt, half-pant and full-pants, it is better to mention them as external wears and then showcase the entire product into the inner-page. Being the best ecommerce development company in Bangalore, India we offer speculative service with a clean and structured menu bar for your website.",
  },
  {
    title: "Shipping Integration",
    description:
      "Being a budding player in the industry, you would certainly target your closest locality and the nearby regions to send home the purchased product via online. This doesn't require a huge shipping assistant but it would definitely be worth it if you provide the delivery charges for free or at a minimal cost. By adopting our seamless ecommerce website development services in Bangalore, India you can now have the best shipping module integrated into your online store.",
  },
  {
    title: "New Product Email Alert",
    description:
      "Whenever you have a new product arrived at your Startup ecommerce company make sure you let your customers get notified about it. This notification can be sent through email alert notifications that remind the targeted customers about the timely arrival of new product. Specific emails were sent to these customers based on their previous purchase history. Being the leading ecommerce website development company in Bangalore, India we provide the necessary alerting functionalities into your website to make you a customer friendly player.",
  },
  {
    title: "Online Payment Gateway",
    description:
      "Your customers buy online and hence they would expect to have the facility of paying the bills online too. Already 40% of the ecommerce customers are regular online buyers and the other 15% of them are in the stage of conversion — hence majority of the online customers uses online payment mode frequently. We are experts in fixing trustable online payment gateways and as an experienced ecommerce development service provider in Bangalore, India we take the initiative in providing you the best payment gateway support.",
  },
  {
    title: "Cash on Delivery",
    description:
      "Still there is a notable set of customers who strongly prefer cash on delivery mode to pay for their purchased product via your startup ecommerce website. Leaving the remaining 45% of the customers unnoticed is the dumpiest approach, and hence you can definitely include the cash on delivery method.",
  },
  {
    title: "Stock Availability Alerts",
    description:
      "Be transparent with your available stock so that your customers would know about the exact numbers according to product category and make their purchase decision accordingly. This approach also helps to improve your entire inventory management and optimize the stock maintenance process in a better way.",
  },
  {
    title: "SMS Integration",
    description:
      "Getting your startup ecommerce website integrated with SMS facility is the primary and important element to keep your customer stick in with your website. Let them know about your newest arrival, upcoming offers, freebies and discounts provided for a certain product category or exclusive product belongs to your website.",
  },
  {
    title: "Don't stock much",
    description:
      "Always maintain a minimal inventory with you in order to avoid the excess amount of stocked product under your startup ecommerce store. Analyse the customer buying pattern properly and then create an inventory management plan to avoid overstocking.",
  },
  {
    title: "Live Chat",
    description:
      "You cannot create a perfect startup ecommerce website where your customers won't get any queries — or even if they get one, it would get sorted just having a look at it. This is never going to happen and hence there arises the concept of FAQs and live chat which would certainly solve the practical difficulties faced by the customers. We are a proactive ecommerce development company in Bangalore who implement enhanced features like live-chat to your website to bring in more conversion rate.",
  },
  {
    title: "Email Integration",
    description:
      "If you are running any subscription or loyalty program for your startup ecommerce website to attract more number of customers, then email will be the best mode to communicate with your target base.",
  },
];

const StartupChecklistSection: React.FC = () => {
  return (
    <section className="ec-section">
      <div className="container">
        <div className="sec-title sec-title-center text-center mb-40">
          <h2 className="title">Startup Ecommerce Checklist</h2>
          <p className="ec-desc mt-20">
            Essential features and best practices every startup eCommerce store
            needs — from domain selection to live chat and email integration.
          </p>
        </div>

        <div className="ec-checklist">
          {checklistItems.map((item) => (
            <article className="ec-checklist-item wow fadeInUp" key={item.title}>
              <h3>
                <span className="ec-bullet" aria-hidden="true" />
                {item.title}
              </h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StartupChecklistSection;

import React from "react";
import whyChooseBg from "../../images/bg/service-gradient-bg.png";

interface WhyChooseItem {
  title: string;
  description: string;
}

const whyChooseItems: WhyChooseItem[] = [
  {
    title: "Commanding Portfolio",
    description:
      "Our experience in android app development speaks a lot with the most diversified set of client base in it. We are very well known for delivering industry-specific android apps.",
  },
  {
    title: "Zero-error App",
    description:
      "Android is the most flexible platform for both businesses and developers as well, at the same time creating a bug-free android app is a challenging task. We are here to help you out by delivering 100% error-free android app.",
  },
  {
    title: "Advanced Tools",
    description:
      "We use the most updated technology stack and tools in creating your android application. Implementing these tools in your business application gives higher competitive niche in your industry.",
  },
  {
    title: "Timely Delivery",
    description:
      "We carry out the most systemized approach in creating the best mobile app using the Android platform in the development industry. Hence we deliver your desired mobile app within the stipulated time.",
  },
  {
    title: "Fair Pricing",
    description:
      "We charge the fairest pricing in the entire industry and deliver better quality mobile apps at the same time, which help us to stand out as the most successful player in android app development.",
  },
  {
    title: "App Technocrats",
    description:
      "We have the best android app architects in our team, who are highly capable of converting any complex business ideation into a productive mobile application by implementing a hassle free working method within the stipulated time frame.",
  },
  {
    title: "Customized Development Model",
    description:
      "We are the rarest kind of development team, who keeps changing our development model according to our client requirement. Practicing this approach helps us to stay connected with our clients.",
  },
  {
    title: "Embracing New Versions",
    description:
      "We adopt the newest versions of Android platform sooner to provide the most future-focused mobile app that enhances your business.",
  },
];

const WhyChooseSection: React.FC = () => {
  return (
    <section
      className="mad-why-choose bg_img"
      style={{ backgroundImage: `url(${whyChooseBg})` }}
    >
      <div className="container">
        <div className="sec-title sec-title-center text-center mb-40">
          <h2 className="title text-white">Why choose WebTech for App Development?</h2>
          <p className="mad-why-choose__subtitle">
            Grab our expertise to avail the most extraordinary android app
            service ever
          </p>
          <p className="mad-why-choose__intro">
            We are a unique android app service provider, who got involved in
            sculpting the best mobile application for your business using the
            Android platform. Our existing and upcoming clients find strong
            reason in adopting our service and look at us as the most promising
            Android app development company in India.
          </p>
        </div>

        <div className="mad-why-choose__grid">
          {whyChooseItems.map((item) => (
            <div className="mad-why-card wow fadeInUp" key={item.title}>
              <h3 className="mad-why-card__title">{item.title}</h3>
              <p className="mad-why-card__desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;

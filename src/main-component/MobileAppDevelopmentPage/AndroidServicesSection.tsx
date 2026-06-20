import React from "react";
import { Link } from "react-router-dom";
import icon01 from "../../images/icon/service-icon01.svg";
import icon02 from "../../images/icon/service-icon02.svg";
import icon03 from "../../images/icon/service-icon03.svg";
import icon04 from "../../images/icon/service-icon04.svg";
import icon05 from "../../images/icon/service-icon05.svg";
import icon06 from "../../images/icon/service-icon06.svg";

interface AndroidService {
  title: string;
  description: string;
  icon: string;
}

const androidServices: AndroidService[] = [
  {
    title: "Business Apps",
    description:
      "Being the most seamless android app service provider, WebTech Software Solutions offers several benefits to your business by developing the perfect android application. Enabling our service brings in real individuality, flexibility, establishment and easy integration of your business protocols using our android based solutions.",
    icon: icon01,
  },
  {
    title: "Chat Apps",
    description:
      "We possess an extremely talented set of developers, who are highly capable of creating android based applications which have equal efficiency when compared with high-rated chat applications like WhatsApp. We implement updated technologies and development frameworks in creating the most fabulous chat app on the android platform.",
    icon: icon02,
  },
  {
    title: "Multimedia Apps",
    description:
      "Creating multimedia apps requires a lot of dedicated technical work hours to bring out the expected result. Our team of expert android app developers carry out the most successful practice in creating your desired multimedia app that nourishes your business with more downloads, more profits, and easy publishing.",
    icon: icon03,
  },
  {
    title: "AR/VR Apps",
    description:
      "With advancement in technologies, it has become mandatory for businesses to adopt the same to register continuous growth. We are the most innovative Android app development company, who dwell deep into the latest technologies and convert its beneficiaries in the app format by implementing AR/VR technology.",
    icon: icon04,
  },
  {
    title: "Utility Apps",
    description:
      "When it comes to creating any utility app, Android will be our first preference. This platform eases up our job, adds high commercial benefits and true value to the end user. We are highly capable of converting any complex business idealization into a real-time application in our innovative development app factory.",
    icon: icon05,
  },
  {
    title: "VoIP Apps",
    description:
      "In today's scenario, VoIP is the highly preferred application adopted by several industries. It helps companies interact with clients and staff without interruption. Having a custom VoIP app for your business brings a lot of benefits — we suggest you go with a VoIP purely based on the Android platform.",
    icon: icon06,
  },
];

const AndroidServicesSection: React.FC = () => {
  return (
    <section className="mad-android-services pos-rel">
      <div className="container">
        <div className="sec-title sec-title-center text-center">
          <h2 className="title mad-title-blue">Android App Services we deliver</h2>
          <p className="mad-subtitle-orange">
            Catering your desired requirement in a most accurate way
          </p>
          <p className="mad-android-services__intro">
            We are the top android and ios app development company in India who
            provide flawless android applications in a cost-effective way for
            your varied needs within the stipulated time frame. We are very well
            known for our precise service that we deliver for enterprise,
            startups or consumer-based applications using the Android platform.
          </p>
        </div>

        <div className="mad-android-services__grid">
          {androidServices.map((service) => (
            <div className="mad-service-card wow fadeInUp" key={service.title}>
              <div className="mad-service-card__icon">
                <img src={service.icon} alt="" />
              </div>
              <h3 className="mad-service-card__title">{service.title}</h3>
              <p className="mad-service-card__desc">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mad-cta-wrap">
          <Link className="mad-cta-btn" to="/contact">
            Get Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AndroidServicesSection;

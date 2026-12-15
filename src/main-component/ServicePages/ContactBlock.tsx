import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "../../components/ContactFrom/ContactForm";
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
} from "../../config/contact";

/** The "Let's talk" contact panel shared by service, product, about and blog pages. */
const ContactBlock: React.FC<{ title: string; text: string; eyebrow?: string }> = ({
  title,
  text,
  eyebrow = "Let's talk",
}) => (
  <section className="wt-section wt-contact">
    <div className="container">
      <div className="wt-contact__grid">
        <div className="wt-contact__copy">
          <span className="wt-eyebrow">{eyebrow}</span>
          <h2 className="wt-h2">{title}</h2>
          <p className="wt-lead">{text}</p>
          <ul className="wt-contact__list">
            <li>
              <Phone size={20} />
              <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>
            </li>
            <li>
              <Mail size={20} />
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </li>
            <li>
              <MapPin size={20} />
              <span>{CONTACT_ADDRESS}</span>
            </li>
          </ul>
        </div>
        <div className="xb-contact-form xb-border wt-contact__form">
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
);

export default ContactBlock;

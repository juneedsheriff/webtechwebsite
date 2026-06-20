import React, { useEffect } from "react";
import aboutBg from "../../images/bg/about-bg.png";
// Animated GIFs
import gif1 from "../../images/icon/original-66948a0d81d.gif";
import gif2 from "../../images/icon/0deec720000b2066289b.gif";
import gif3 from "../../images/icon/b10c3e43e836d32554bf.gif";

// About images (3–4 images)
import img01 from "../../images/webtechhome/about1.jpg";
import img02 from "../../images/webtechhome/about2.jpg";
import img03 from "../../images/webtechhome/about3.jpg";
import { Link } from "react-router-dom";


const AboutSection: React.FC = () => {
  useEffect(() => {
    const bgEl = document.querySelector<HTMLElement>(".xb-about-img-wrap");
    if (bgEl) bgEl.style.backgroundImage = `url(${aboutBg})`;
  }, []);

  const aboutImages = [img01, img02, img03];

  return (
    <section className="about pt-140">
      <div className="container">
        <div className="sec-title about-sec-title mb-75">
          <span className="sub-title">Who We Are</span>
          <h2 className="title">
            We help
            <span>
              <img src={gif1} alt="animation" />
            </span>{" "}
            businesses succeed online with
            <span>
              <img src={gif2} alt="animation" />
            </span>
            custom web design and development{" "}
            <span>
              <img src={gif3} alt="animation" />
            </span>
          </h2>
        </div>
      </div>

      <div className="xb-about-img-wrap bg_img wow">
        <div className="xb-about-img-row">
          {aboutImages.map((img, idx) => (
            <div key={idx} className="xb-about-img-item img-hove-effect">
              <div className="xb-img">
                <Link to="/service-details">
                  <img src={img} alt={`about-${idx + 1}`} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>    </section>
  );
};

export default AboutSection;

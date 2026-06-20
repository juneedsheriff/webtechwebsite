import React from "react";
import CheckIcon from "./CheckIcon";

interface TechCategory {
  title: string;
  items: string[];
}

const techCategories: TechCategory[] = [
  {
    title: "Languages",
    items: ["Java", "Kotlin", "C#", "Python", "Lua"],
  },
  {
    title: "Frameworks",
    items: [
      "Corona SDK",
      "AppsBuilder",
      "Dojo Mobile",
      "Appcelerator Titanium",
      "JQuery",
      "PhoneGap",
    ],
  },
  {
    title: "Database",
    items: ["SQLite", "Realm"],
  },
];

const TechStackSection: React.FC = () => {
  return (
    <section className="mad-tech-stack pos-rel">
      <div className="container">
        <div className="sec-title sec-title-center text-center mb-40">
          <h2 className="title mad-title-blue">Technology Stack we deploy</h2>
          <p className="mad-subtitle-orange">
            Re-innovating app development with trending technological stack
          </p>
          <p className="mad-tech-stack__intro">
            Our app developers carry out the most updated development methods in
            a meticulous way to bring in the real difference in the arena of
            mobile app development that adds real value to your app and
            business.
          </p>
        </div>

        <div className="row mad-tech-stack__grid">
          {techCategories.map((category) => (
            <div className="col-lg-4 col-md-6 mt-30" key={category.title}>
              <div className="mad-tech-column wow fadeInUp">
                <h3 className="mad-tech-column__title">{category.title}</h3>
                <ul className="mad-tech-column__list list-unstyled">
                  {category.items.map((item) => (
                    <li key={item}>
                      <span className="mad-tech-column__check">
                        <CheckIcon />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;

import React from "react";

interface ECommerceBulletListProps {
  items: string[];
  className?: string;
}

const ECommerceBulletList: React.FC<ECommerceBulletListProps> = ({
  items,
  className = "",
}) => {
  return (
    <ul className={`ec-bullet-list ${className}`.trim()}>
      {items.map((item) => (
        <li key={item}>
          <span className="ec-bullet" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};

export default ECommerceBulletList;

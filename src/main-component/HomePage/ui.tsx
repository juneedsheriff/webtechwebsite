import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

/** Shared building blocks for the home page and service pages (.wt-home scope). */
export const SectionHead: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  center?: boolean;
  action?: React.ReactNode;
}> = ({ eyebrow, title, text, center, action }) => (
  <div className={`wt-head ${center ? "wt-head--center" : ""}`}>
    <div>
      <span className="wt-eyebrow">{eyebrow}</span>
      <h2 className="wt-h2">{title}</h2>
      {text && <p className="wt-lead">{text}</p>}
    </div>
    {action}
  </div>
);

export const Btn: React.FC<{ to: string; children: React.ReactNode; ghost?: boolean }> = ({
  to,
  children,
  ghost,
}) => (
  <Link className={`wt-btn ${ghost ? "wt-btn--ghost" : ""}`} to={to}>
    <span>{children}</span>
    <ArrowUpRight size={18} />
  </Link>
);

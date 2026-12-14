import websiteDesignImg from "../../images/webtechhome/website-design.jpg";
import webDevelopmentImg from "../../images/webtechhome/web-development.jpg";
import mobileAppImg from "../../images/webtechhome/mobile-app-development.jpg";
import eCommerceImg from "../../images/webtechhome/ecommerce-development.jpg";
import uiUxImg from "../../images/webtechhome/uiuxdesigns.jpg";
import digitalMarketingImg from "../../images/webtechhome/digital-marketing.jpg";
import redesignImg from "../../images/webtechhome/websiteredesing.png";

/** The 11 service pages, in menu order. */
export const serviceLinks = [
  { name: "Website Design", path: "/website-design" },
  { name: "Mobile App Development", path: "/mobile-app-development" },
  { name: "Web Development", path: "/web-development" },
  { name: "UI/UX Design", path: "/ui-ux-design" },
  { name: "E-Commerce Development", path: "/e-commerce-development" },
  { name: "Chat Bot", path: "/chat-bot" },
  { name: "Software Testing", path: "/software-testing" },
  { name: "Website Redesigning", path: "/website-redesigning" },
  { name: "Website Maintenance", path: "/website-maintenance" },
  { name: "Digital Marketing", path: "/digital-marketing" },
  { name: "Data Analytics", path: "/data-analytics" },
];

export type HeroVariant = "split" | "reverse" | "centered" | "banner";
export type ServicesVariant = "grid" | "bento" | "list" | "tabs";
export type ProcessVariant = "line" | "vertical" | "cards";
export type ReasonsVariant = "cards" | "split" | "numbers";
export type Accent = "cyan" | "pink" | "blue";

export interface ServiceLayout {
  hero: HeroVariant;
  services: ServicesVariant;
  process: ProcessVariant;
  reasons: ReasonsVariant;
  accent: Accent;
  /** Put the overview checklist on the left instead of the right. */
  flipOverview?: boolean;
}

/**
 * Each service page gets its own combination of section layouts and a logo
 * accent colour, so no two pages look alike while sharing one theme.
 */
export const serviceLayouts: Record<string, ServiceLayout> = {
  "/website-design": { hero: "split", services: "bento", process: "line", reasons: "cards", accent: "cyan" },
  "/mobile-app-development": { hero: "centered", services: "list", process: "vertical", reasons: "split", accent: "pink", flipOverview: true },
  "/web-development": { hero: "banner", services: "grid", process: "cards", reasons: "numbers", accent: "blue" },
  "/ui-ux-design": { hero: "reverse", services: "tabs", process: "line", reasons: "split", accent: "pink", flipOverview: true },
  "/e-commerce-development": { hero: "split", services: "grid", process: "vertical", reasons: "numbers", accent: "cyan" },
  "/chat-bot": { hero: "centered", services: "bento", process: "cards", reasons: "cards", accent: "blue" },
  "/software-testing": { hero: "split", services: "list", process: "line", reasons: "numbers", accent: "pink" },
  "/website-redesigning": { hero: "banner", services: "tabs", process: "cards", reasons: "split", accent: "cyan", flipOverview: true },
  "/website-maintenance": { hero: "centered", services: "grid", process: "line", reasons: "split", accent: "cyan" },
  "/digital-marketing": { hero: "reverse", services: "list", process: "cards", reasons: "cards", accent: "pink" },
  "/data-analytics": { hero: "split", services: "tabs", process: "vertical", reasons: "cards", accent: "blue", flipOverview: true },
};

export const defaultLayout: ServiceLayout = {
  hero: "split",
  services: "grid",
  process: "line",
  reasons: "cards",
  accent: "cyan",
};

/** Hero images for services that have one; others show a "what's included" panel. */
export const serviceImages: Record<string, string> = {
  "/website-design": websiteDesignImg,
  "/web-development": webDevelopmentImg,
  "/mobile-app-development": mobileAppImg,
  "/e-commerce-development": eCommerceImg,
  "/ui-ux-design": uiUxImg,
  "/digital-marketing": digitalMarketingImg,
  "/website-redesigning": redesignImg,
};

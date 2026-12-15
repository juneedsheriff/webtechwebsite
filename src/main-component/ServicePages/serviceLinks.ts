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

/** The 9 product pages, in menu order. */
export const productLinks = [
  { name: "School Management System", path: "/school-management-system" },
  { name: "Hospital Management System", path: "/hospital-management-system" },
  { name: "Food Delivery Website & App", path: "/food-delivery-website-app" },
  { name: "Taxi Booking App", path: "/taxi-booking-app" },
  { name: "Grocery Delivery App", path: "/grocery-delivery-app" },
  { name: "University / College ERP", path: "/university-institution-college-erp" },
  { name: "E-Commerce App", path: "/e-commerce-app" },
  { name: "Online Exam Software", path: "/online-exam-software" },
  { name: "HRM Software", path: "/hrm" },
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

  /* products (no hero photos: split/reverse show the modules panel, centred shows a strip) */
  "/school-management-system": { hero: "split", services: "tabs", process: "line", reasons: "cards", accent: "cyan" },
  "/hospital-management-system": { hero: "centered", services: "grid", process: "vertical", reasons: "split", accent: "blue", flipOverview: true },
  "/food-delivery-website-app": { hero: "reverse", services: "bento", process: "cards", reasons: "numbers", accent: "pink" },
  "/taxi-booking-app": { hero: "split", services: "list", process: "vertical", reasons: "cards", accent: "blue", flipOverview: true },
  "/grocery-delivery-app": { hero: "centered", services: "bento", process: "line", reasons: "split", accent: "cyan" },
  "/university-institution-college-erp": { hero: "reverse", services: "grid", process: "cards", reasons: "cards", accent: "blue" },
  "/e-commerce-app": { hero: "split", services: "grid", process: "line", reasons: "numbers", accent: "pink", flipOverview: true },
  "/online-exam-software": { hero: "centered", services: "tabs", process: "cards", reasons: "numbers", accent: "cyan" },
  "/hrm": { hero: "reverse", services: "list", process: "line", reasons: "split", accent: "pink", flipOverview: true },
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

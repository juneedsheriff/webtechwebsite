import websiteDesignImg from "../../images/webtechhome/website-design.jpg";
import mobileAppDevelopmentImg from "../../images/webtechhome/mobile-app-development.jpg";
import webDevelopmentImg from "../../images/webtechhome/web-development.jpg";
import eCommerceDevelopmentImg from "../../images/webtechhome/ecommerce-development.jpg";
import uiUxDesignImg from "../../images/webtechhome/uiuxdesigns.jpg";
import digitalMarketingImg from "../../images/webtechhome/digital-marketing.jpg";
import avatar1 from "../../images/avatar/img01.jpg";
import avatar2 from "../../images/avatar/img02.jpg";
import avatar3 from "../../images/avatar/img03.jpg";
import avatar4 from "../../images/avatar/img04.jpg";
import avatar5 from "../../images/avatar/img05.jpg";
import logo01 from "../../images/brand/logo01.png";
import logo02 from "../../images/brand/logo02.png";
import logo03 from "../../images/brand/logo03.png";
import logo04 from "../../images/brand/logo04.png";
import logo05 from "../../images/brand/logo05.png";
import logo06 from "../../images/brand/logo06.png";

export const stats = [
  { value: 500, suffix: "+", label: "Websites & apps delivered" },
  { value: 120, suffix: "+", label: "Clients who trust us" },
  { value: 95, suffix: "%", label: "Client satisfaction" },
  { value: 2015, suffix: "", label: "Building since" },
];

export const brandLogos = [logo01, logo02, logo03, logo04, logo05, logo06];

export const services = [
  {
    title: "Website Design",
    desc: "Fast-loading, mobile-responsive websites tailored to your business goals, user behaviour, and SEO strategy.",
    img: websiteDesignImg,
    link: "/website-design",
  },
  {
    title: "Web Development",
    desc: "SEO-friendly builds with modern tools — from landing pages to complex business platforms.",
    img: webDevelopmentImg,
    link: "/web-development",
  },
  {
    title: "Mobile App Development",
    desc: "Native and cross-platform Android and iOS apps — robust, scalable, and user-friendly.",
    img: mobileAppDevelopmentImg,
    link: "/mobile-app-development",
  },
  {
    title: "E-Commerce Development",
    desc: "Custom online stores with payment gateways, easy admin panels, and go-live support within days.",
    img: eCommerceDevelopmentImg,
    link: "/e-commerce-development",
  },
  {
    title: "UI/UX Design",
    desc: "Intuitive interfaces crafted through research, wireframes, and user-centred design.",
    img: uiUxDesignImg,
    link: "/ui-ux-design",
  },
  {
    title: "Digital Marketing",
    desc: "SEO, content, and campaigns that drive traffic, leads, and measurable online growth.",
    img: digitalMarketingImg,
    link: "/digital-marketing",
  },
];

export type ReasonIcon = "zap" | "palette" | "rupee" | "users" | "clock" | "target";

export const reasons: { icon: ReasonIcon; title: string; desc: string }[] = [
  {
    icon: "zap",
    title: "Fast & mobile-ready",
    desc: "Google AMP and progressive web apps that load quickly on every device and keep visitors engaged.",
  },
  {
    icon: "palette",
    title: "Custom-built for you",
    desc: "No one-size-fits-all templates. Every business is unique, and your website should be too.",
  },
  {
    icon: "rupee",
    title: "Affordable, premium quality",
    desc: "Transparent pricing that fits startups and growing businesses, without cutting corners.",
  },
  {
    icon: "users",
    title: "Expert in-house team",
    desc: "Designers, developers, and marketers under one roof in Bangalore — one trusted partner.",
  },
  {
    icon: "clock",
    title: "On-time delivery",
    desc: "Clear milestones and regular updates, so every project ships when we said it would.",
  },
  {
    icon: "target",
    title: "Business-focused",
    desc: "From design to maintenance and marketing, everything we build is measured by your results.",
  },
];

export const products = [
  { tag: "ERP", title: "School Management System", link: "/school-management-system" },
  { tag: "ERP", title: "Hospital Management System", link: "/hospital-management-system" },
  { tag: "ERP", title: "University / College ERP", link: "/university-institution-college-erp" },
  { tag: "ERP", title: "HRM Software", link: "/hrm" },
  { tag: "APP", title: "Food Delivery Website & App", link: "/food-delivery-website-app" },
  { tag: "APP", title: "Grocery Delivery App", link: "/grocery-delivery-app" },
  { tag: "APP", title: "Taxi Booking App", link: "/taxi-booking-app" },
  { tag: "APP", title: "E-Commerce App", link: "/e-commerce-app" },
  { tag: "WEB", title: "Online Exam Software", link: "/online-exam-software" },
];

export const industries = [
  "Education",
  "Healthcare",
  "Retail",
  "E-Commerce",
  "Logistics",
  "Finance",
  "Food & Beverage",
];

export const testimonials = [
  {
    source: "GoodFirms",
    rating: "5.0",
    content:
      "WebTech delivered a fast, mobile-friendly website that perfectly matched our brand. Affordable pricing and on-time delivery — highly recommended.",
    name: "Rahul Sharma",
    designation: "Director - Retail Solutions",
    avatar: avatar1,
  },
  {
    source: "Clutch",
    rating: "4.9",
    content:
      "Our e-commerce store went live within a week. The admin panel is so easy to use — we manage products just like sending a message.",
    name: "Priya Nair",
    designation: "Founder - StyleCart",
    avatar: avatar2,
  },
  {
    source: "Clutch",
    rating: "5.0",
    content:
      "They built our Android app on time and within budget. Smooth performance, great UI, and excellent post-launch support from the WebTech team.",
    name: "Arjun Patel",
    designation: "CEO - LogiMove",
    avatar: avatar3,
  },
  {
    source: "GoodFirms",
    rating: "5.0",
    content:
      "Our school management software transformed how we handle admissions, fees, and parent communication. A complete digital solution under one roof.",
    name: "Meera Krishnan",
    designation: "Principal - Green Valley School",
    avatar: avatar4,
  },
  {
    source: "Clutch",
    rating: "4.8",
    content:
      "Professional web redesign that modernized our outdated site. Traffic and enquiries increased noticeably within the first month of launch.",
    name: "Vikram Reddy",
    designation: "Marketing Head - TechServe",
    avatar: avatar5,
  },
];

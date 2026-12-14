import type { ServicePageData } from "../types";

export const dataAnalytics: ServicePageData = {
  path: "/data-analytics",
  name: "Data Analytics",
  metaTitle: "Data Analytics Company in Bangalore | WebTech Software Solutions",

  hero: {
    title: "Turn raw data into",
    highlight: "actionable insights and smarter decisions",
    text: "From BI dashboards to predictive models and AI, we help organisations unlock the full value of their data.",
    points: [
      "BI dashboards and reporting",
      "Predictive analytics and ML",
      "Pipelines from every data source",
      "Secure, compliant data handling",
    ],
  },

  overview: {
    heading: "Clear intelligence from complex data",
    paragraphs: [
      "We turn complex datasets into clear intelligence that drives growth, efficiency and competitive advantage.",
      "Our team covers every layer of the analytics stack, from data engineering through to the dashboards your leaders use every day.",
    ],
    points: [
      "Live dashboards and alerts for critical business signals",
      "Connects CRMs, ERPs, databases, APIs and spreadsheets",
      "Multiple sources unified into one analytics-ready dataset",
      "Tools chosen to fit your infrastructure and budget",
    ],
  },

  services: {
    heading: "End-to-end data analytics services",
    text: "From raw data to strategic insight, tailored to your industry and goals.",
    items: [
      { title: "Business intelligence", desc: "Interactive dashboards and reports that give leaders real-time visibility into KPIs." },
      { title: "Data visualisation", desc: "Clear charts and visuals that make complex data easy to understand." },
      { title: "Predictive analytics", desc: "Forecast trends, demand and outcomes with machine learning and statistical models." },
      { title: "AI and machine learning", desc: "Custom ML models for classification, recommendation and anomaly detection." },
      { title: "Data warehousing", desc: "Centralise data from multiple sources in a scalable, well-organised warehouse." },
      { title: "ETL and data pipelines", desc: "Automated extraction, transformation and loading for clean, reliable datasets." },
      { title: "Performance analytics", desc: "Track marketing, sales and operational metrics to improve business performance." },
      { title: "Data governance", desc: "Consistent data quality, security, compliance and access across teams." },
    ],
  },

  process: {
    heading: "How we deliver data analytics",
    steps: [
      { title: "Discovery", desc: "We map your business goals, data sources and key metrics." },
      { title: "Data audit", desc: "We assess data quality, gaps and infrastructure readiness." },
      { title: "Architecture design", desc: "We plan the pipelines, warehouse and dashboard structure." },
      { title: "Build and integrate", desc: "We develop ETL pipelines, models and BI dashboards." },
      { title: "Deploy and train", desc: "We launch the solution and train your team on the tools and insights." },
      { title: "Optimise and scale", desc: "We refine models, add data sources and expand the scope of your analytics." },
    ],
  },

  reasons: {
    heading: "Why choose WebTech for data analytics",
    items: [
      { title: "Certified experts", desc: "Data scientists and BI specialists with deep industry experience." },
      { title: "Full-stack capability", desc: "One team handles data engineering, modelling and visualisation, with no hand-offs between vendors." },
      { title: "Ongoing support", desc: "Continuous monitoring, model tuning and dedicated analyst support after launch." },
      { title: "Security first", desc: "Encryption, role-based access, audit logging and compliance best practices on every project." },
      { title: "Fast delivery", desc: "Agile sprints deliver quick wins and iterative dashboard rollouts." },
      { title: "Cost-effective", desc: "Enterprise-grade analytics at competitive, transparent pricing." },
    ],
  },

  tech: {
    heading: "Tools and platforms",
    items: [
      "Power BI",
      "Tableau",
      "Looker",
      "Google BigQuery",
      "Snowflake",
      "AWS",
      "Azure",
      "Python",
      "R",
    ],
  },

  faqs: [
    {
      q: "How long does a typical analytics project take?",
      a: "A basic BI dashboard can be delivered in 2–4 weeks. Full data warehouse and ML projects typically take 8–16 weeks, depending on data complexity, integrations and scope.",
    },
    {
      q: "How is ongoing support billed?",
      a: "Managed analytics runs on monthly retainers covering dashboard maintenance, model retraining and new data source integration.",
    },
    {
      q: "Do you sign NDAs for data projects?",
      a: "Yes. NDAs and data processing agreements are standard for all enterprise engagements.",
    },
  ],
};

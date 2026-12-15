/**
 * Content for one service page rendered by ServicePageTemplate.
 * Every section appears once per page; no text should repeat across sections.
 */
export interface ServiceItem {
  title: string;
  desc: string;
  /** Optional short feature bullets (≤ 6, ≤ 6 words each). Used by product modules. */
  features?: string[];
}

export interface ServicePageData {
  /** Route path, e.g. "/website-design" (must match router). */
  path: string;
  /** Short service name, e.g. "Website Design". */
  name: string;
  /** Browser tab title. */
  metaTitle: string;

  hero: {
    /** Plain lead-in of the H1, e.g. "Websites that look great and". */
    title: string;
    /** Gradient-highlighted end of the H1, e.g. "convert visitors". */
    highlight: string;
    /** 1–2 sentence subtitle. */
    text: string;
    /** 3–4 short proof points (≤ 6 words each), shown as chips. */
    points: string[];
  };

  /** "What we do / why it matters" section. */
  overview: {
    heading: string;
    /** 1–3 short paragraphs. */
    paragraphs: string[];
    /** 4–6 short checklist items (unique — not repeated elsewhere). */
    points: string[];
  };

  /** "services" pages vs "products" pages (breadcrumb + related links). Default "services". */
  kind?: "services" | "products";

  /**
   * Products only: the apps / panels / user roles the product ships with
   * (e.g. Customer app, Admin panel, Driver app). 2–4 items, each with features.
   */
  apps?: {
    heading: string;
    text?: string;
    items: ServiceItem[];
  };

  /** Offerings grid (for products: core modules). 4–9 items. */
  services: {
    heading: string;
    text?: string;
    items: ServiceItem[];
  };

  /** How we work. 4–6 ordered steps. */
  process: {
    heading: string;
    steps: ServiceItem[];
  };

  /** Why choose WebTech for this service. Exactly 3 or 6 items. */
  reasons: {
    heading: string;
    items: ServiceItem[];
  };

  /** Technologies / tools / platforms as short names. Optional. */
  tech?: {
    heading: string;
    items: string[];
  };

  /** Industries served, short names. Optional. */
  industries?: string[];

  /** FAQs. Optional, max 6. */
  faqs?: { q: string; a: string }[];
}

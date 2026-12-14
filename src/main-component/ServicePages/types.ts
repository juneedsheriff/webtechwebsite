/**
 * Content for one service page rendered by ServicePageTemplate.
 * Every section appears once per page; no text should repeat across sections.
 */
export interface ServiceItem {
  title: string;
  desc: string;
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

  /** Offerings grid. 4–9 items. */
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

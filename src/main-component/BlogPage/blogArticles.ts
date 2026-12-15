/**
 * Full article bodies, keyed by post slug (see config/blogs.ts).
 * Posts without an entry show their excerpt on the details page.
 */
export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean };

export const blogArticles: Record<string, { tags: string[]; blocks: ArticleBlock[] }> = {
  "why-well-designed-website-essential-2025": {
    tags: ["Web design", "Business", "UX"],
    blocks: [
      { type: "h2", text: "Why your website is your most important business asset in 2025" },
      {
        type: "p",
        text: "In 2025, your website is often the first impression customers have of your business. A well-designed site builds trust, communicates your value clearly, and guides visitors toward action — whether that is a purchase, a booking, or a contact inquiry. Businesses that invest in professional design see stronger engagement, better conversion rates, and a more credible brand presence online.",
      },
      {
        type: "p",
        text: "Beyond aesthetics, a modern website must be fast, mobile-friendly, and easy to navigate. Search engines reward sites that load quickly and deliver a smooth experience across devices. Security, clear calls to action, and structured content all play a role in turning casual visitors into loyal customers.",
      },
      { type: "h2", text: "Key elements of a high-performing business website" },
      {
        type: "p",
        text: "A successful business website combines thoughtful design with practical functionality. Clear navigation helps users find what they need without frustration. Compelling copy explains your services and differentiators. Strong visuals reinforce your brand identity. Together, these elements create a digital storefront that works around the clock for your business.",
      },
      {
        type: "list",
        items: [
          "Mobile-responsive layout",
          "Fast page load speeds",
          "Clear calls to action",
          "SEO-friendly structure",
          "Secure hosting & SSL",
          "Easy content management",
        ],
      },
      { type: "h2", text: "3 reasons design drives business growth" },
      {
        type: "list",
        ordered: true,
        items: [
          "First impressions build trust instantly.",
          "Good UX keeps visitors engaged longer.",
          "A polished site supports higher conversions.",
        ],
      },
    ],
  },
};
